#!/usr/bin/env node
/**
 * slide-templates.browser.test.js
 *
 * Draws every slide template in Chromium and asserts what only a laid-out page
 * knows. The offline contract (slide-templates.test.js) proves the wiring is in
 * the source; this proves it works on the pages a class actually sees.
 *
 *   1. On the catalog, teacher/slide-templates.html, every example keeps all of
 *      its text inside the board, at a 1280x720 board and inside a 4:3
 *      projector stage, where the board has to letterbox rather than stretch.
 *   2. Every AI-generated picture's label is painted, on the board, and legible
 *      in size, and it is the house label.
 *   3. The real student presentation renderer draws every template, when a
 *      deck made of the catalog examples is served in place of a topic's
 *      generated deck.
 *   4. Every Teaching OS teacher page draws a template slide through its own
 *      renderer, which is only true if the page both loads the library and
 *      carries the hook.
 *
 * Remote requests are blocked, so the run is hermetic and measures the
 * fallback fonts. Cinzel runs wider than Georgia, so a pass here is a floor:
 * a template close to the edge in Georgia can still overflow in Cinzel. The
 * catalog text was written to leave room, and the check that would catch the
 * rest is the same font-loaded reflow pass the eBook test runs, which cannot
 * run from a sandbox that cannot reach the font host.
 *
 *   5. Nothing collides inside a board: a template's middle region does not
 *      spill into its heading or footer, no step in a story list runs out of
 *      its own box, and no text is painted over other text. All are invisible to the edge check in 1, since everything stays
 *      on the board. Checked on the catalog, on every real deck, and again in
 *      the brand webfonts (see 5 in the body), where Topic 2.5's first draft
 *      broke and the fallbacks did not.
 *
 * Negative controls at the end make one example's title far too long, run a
 * word out of its box, cut off an AI label and a credit, collide text in both
 * ways, and replay three broken first-draft slides; each must fail, so the
 * greens are evidence.
 *
 *   npm i playwright-core
 *   node scripts/test/slide-templates.browser.test.js
 *
 * Exits 2 when playwright-core is absent, which run-tests.js reads as SKIP
 * unless --strict.
 */

'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

let chromium;
try { ({ chromium } = require('playwright-core')); }
catch (e) {
  console.error('This test needs playwright-core. Install it first:\n  npm i playwright-core');
  process.exit(2);
}

const ROOT = path.resolve(__dirname, '..', '..');
const { DECKS } = require('../build-teaching-os-student-decks.js');
const T = require('../../assets/js/behistorical-slide-templates.js');

const EXE = process.env.PW_CHROME || (function () {
  const base = process.env.PLAYWRIGHT_BROWSERS_PATH || '/opt/pw-browsers';
  const builds = (fs.existsSync(base) ? fs.readdirSync(base) : [])
    .filter(d => /^chromium-\d+$/.test(d))
    .sort((a, b) => Number(a.split('-')[1]) - Number(b.split('-')[1]))
    .reverse();
  for (const build of builds) {
    for (const layout of ['chrome-linux64', 'chrome-linux']) {
      const exe = path.join(base, build, layout, 'chrome');
      if (fs.existsSync(exe)) return exe;
    }
  }
  return 'chromium';
})();

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };

let override = null;
const server = http.createServer((req, res) => {
  const rel = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '');
  if (override && rel === override.path) {
    res.writeHead(200, { 'Content-Type': 'text/javascript' }); res.end(override.body); return;
  }
  const file = path.join(ROOT, rel);
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end('nope'); return; }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
  res.end(fs.readFileSync(file));
});


/* Three slides from the first draft of the Topic 2.5 deck, 2026-09-25, kept as
   negative controls for the collision check. Each kept every letter on its
   board, so the edge check passed it, and each was visibly broken on the
   projector in the real fonts: the matrix printed its column headers under its
   title and its last row across its footer, the staircase ran its footer across
   its bars, and a fourth traveler pushed the span chart onto its own axis. Only
   the staircase also collides in the narrower fallback fonts, which is why the
   webfont pass below exists and why it carries the other two. */
/* The staircase layout before the Topic 7.2 fix (2026-12-15): the bars kept their
   full height and stood at the grid's foot, so a tall title or long step text
   pushed them down through the footer. The fixed template lets the bars shrink,
   so the 2.5 draft slide no longer collides in it; the control puts these rules
   back to prove the collision check still catches what the old layout did, and
   a separate check proves the fixed template draws the same slide cleanly. */
const PRE_FIX_STAIRS_CSS = '.bht-st{align-items:end!important;flex:none!important}.bht-st-col i{flex-shrink:0!important;min-height:0!important}';
function withPreFixStairs(slide) { return slide.kind === 'compounding-stairs'; }
/* The span chart before the Topic 7.4 fix (2026-12-27): with four or five spans
   the last one sat at 330 of 370 units, on the row of year labels, and its bar
   hid two years. The fixed template ends the last bar above that row. This puts
   the last label back where the old layout drew it, (330 - 8) / 370. */
const PRE_FIX_SPANS_CSS = '.bht-sp-lab:last-child{top:87.03%!important}';
/* The story rows before the 2026-12-31 fix: every row the same height, however long its
   text, so a long step ran out of its own box. It stayed inside the middle region and
   touched no other text, so neither collision check saw it on 14 slides in 11 decks. */
const PRE_FIX_ROWS_CSS = '.bht-ss{grid-auto-rows:minmax(0,1fr)!important}';
function preFixCss(slide) {
  if (slide.kind === 'story-steps' || slide.kind === 'story-scene') return PRE_FIX_ROWS_CSS;
  if (withPreFixStairs(slide)) return PRE_FIX_STAIRS_CSS;
  return slide.kind === 'timeline-spans' ? PRE_FIX_SPANS_CSS : null;
}
const BROKEN = [
      { name: 'a story step out of its box', slide: { kind: 'story-steps', eyebrow: 'Resistance', title: "The Stono Rebellion, and the colony's answer.",
        template: { steps: [{ label: '9 September 1739', text: 'About twenty enslaved people seize guns from a store near the Stono River.' },
          { label: 'The march', text: 'They head south for Spanish Florida, which promised freedom; the group grows to as many as a hundred.' },
          { label: 'That afternoon', text: 'Militia break the march and hunt survivors for months; 20 to 40 colonists and dozens of rebels die.' },
          { label: '1740', key: true, text: 'The Negro Act tightens control over every enslaved person in the colony.' }] } } },
      { name: 'matrix headers under the title', slide: { kind: 'split-matrix', eyebrow: 'The Whole Topic', title: 'One chain, four kinds of change.', footer: 'Read each column top to bottom: that is the chain. Retell the whole topic from this slide.',
        template: { columns: [{ name: 'Beliefs' }, { name: 'Technologies' }, { name: 'Cities' }, { name: 'Travelers' }], rows: [
          { label: 'Contact', cells: ['Merchants, monks, and scholars', 'Traders and armies on Mongol roads', 'Traffic meets where routes cross', 'Merchants, pilgrims, and envoys'] },
          { label: 'Diffusion + adaptation', cells: ['Buddhism, Hinduism, and Islam take root and blend', 'Paper and gunpowder reshaped for new uses', 'Wealth and people gather, or war scatters them', 'What they saw is written for readers at home'] },
          { label: 'Change', cells: ['New faiths shape Asia and West Africa', 'Books and libraries; cannons and new warfare', 'Hangzhou and Samarkand rise; Baghdad falls', 'Societies know more about distant places'] }],
          result: { label: 'Spine', text: 'Connectivity changes what societies know, and what they **become**.' } } } },
      { name: 'staircase footer across the bars', slide: { kind: 'compounding-stairs', eyebrow: 'Name the Carrier · Islam', title: 'In West Africa and Malacca, Islam came with the traders.', footer: 'Name the carrier: **who** brought it, along **which route**, and **why** people took it up.',
        template: { steps: [{ label: 'Traders', text: 'Muslim merchants settle in Saharan trading towns and Indian Ocean ports.' }, { label: 'Rulers', text: 'Kings in Mali and Malacca convert, gaining Muslim partners, law, and learning.' }, { label: 'Scholars', text: 'Mosques, schools, and books follow, as in Timbuktu.' }, { label: 'Adaptation', text: 'Islam blends with local custom, which Ibn Battuta noticed in Mali.' }] } } },
      { name: 'four spans on the axis', slide: { kind: 'timeline-spans', eyebrow: 'Travelers', title: 'More people traveled, so more people wrote it down.', footer: 'Each account is evidence twice: of distant places, and of a **more connected world**.',
        template: { range: [1250, 1450], tick: 50, spans: [{ name: 'Marco Polo', note: 'Venice to Yuan China and back', start: 1271, end: 1295 }, { name: 'Rabban Bar Sauma', note: 'Mongol China to Persia, Rome, and Paris', start: 1275, end: 1288 }, { name: 'Ibn Battuta', note: 'Morocco across Dar al-Islam to India and China', start: 1325, end: 1354 }, { name: 'Margery Kempe', note: 'England to Jerusalem, Rome, and Santiago', start: 1413, end: 1417 }] } } }
    ];

const results = [];
function check(name, pass, detail) {
  results.push({ name, pass });
  console.log(`  ${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? '  (' + detail + ')' : ''}`);
}

const sandbox = { window: {}, encodeURIComponent };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'teacher/data/slide-template-examples.js'), 'utf8'), sandbox);
const EX = sandbox.window.BH_SLIDE_TEMPLATE_EXAMPLES;

/* Runs in the page. For every rendered board, find text painted outside it,
   measured on the text itself: a word that overflows its own box leaves the
   box inside the board and still runs off the slide, which is how the first
   Equation layout printed NETWOR and hid the K. Pictures are not measured;
   they are cropped on purpose, inside frames that clip them. An AI label is
   also measured against the frame it sits in, because a label cut off by its
   own picture is a label nobody can read. A photo credit is held to the same
   rule: a credit cut off at the frame edge names nobody. */
function measureBoards(label) {
  const out = [];
  const range = document.createRange();
  for (const slide of document.querySelectorAll('.bht-slide')) {
    const board = slide.querySelector('.bht').getBoundingClientRect();
    const scale = board.width / 1280;
    let worst = 0, what = '';
    const walker = document.createTreeWalker(slide.querySelector('.bht-in'), NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!node.textContent.trim()) continue;
      const host = node.parentElement;
      const cs = getComputedStyle(host);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      range.selectNodeContents(node);
      for (const r of range.getClientRects()) {
        if (!r.width || !r.height) continue;
        const over = Math.max(board.top - r.top, r.bottom - board.bottom, board.left - r.left, r.right - board.right) / scale;
        if (over > worst) { worst = over; what = node.textContent.trim().slice(0, 40); }
      }
    }
    const tags = [...slide.querySelectorAll('.bht-ai')].map(t => {
      const r = t.getBoundingClientRect();
      const clip = t.closest('.bht-frame');
      const c = clip ? clip.getBoundingClientRect() : board;
      const within = box => r.top >= box.top - 1 && r.bottom <= box.bottom + 1 && r.left >= box.left - 1 && r.right <= box.right + 1;
      return { text: t.textContent.trim(), inside: within(board) && within(c), px: parseFloat(getComputedStyle(t).fontSize) / scale };
    });
    const credits = [...slide.querySelectorAll('.bht-src')].map(t => {
      const r = t.getBoundingClientRect();
      const clip = t.closest('.bht-frame');
      const c = clip ? clip.getBoundingClientRect() : board;
      const within = box => r.top >= box.top - 1 && r.bottom <= box.bottom + 1 && r.left >= box.left - 1 && r.right <= box.right + 1;
      return { text: t.textContent.trim(), inside: within(board) && within(c) };
    });
    /* Collisions inside the board, which the edge check above cannot see: a
       slide can keep every letter on the board and still print its column
       headers under its title, or its footer across a chart. Two kinds.
       Spill: a template's middle region (.bht-grow) centers its content and
       may shrink to nothing, so content taller than the room left for it
       spills up into the heading and down into the footer, still on the board.
       Overlap: two different pieces of text painted on top of each other. */
    let collide = 0, collideWhat = '';
    for (const g of slide.querySelectorAll('.bht-grow')) {
      const box = g.getBoundingClientRect();
      for (const el of g.querySelectorAll('*')) {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height || getComputedStyle(el).visibility === 'hidden') continue;
        // A rule drawn on the region's edge (the staircase's baseline) sits a
        // few pixels outside it by design; content that spills is far past that.
        const o = Math.max(box.top - r.top, r.bottom - box.bottom) / scale;
        if (o > 6 && o > collide) { collide = o; collideWhat = `spill: ${(el.textContent || el.className.baseVal || el.className || el.tagName).toString().trim().slice(0, 36)}`; }
      }
    }
    /* A step in a story list, out of its own box: still inside the middle region, and
       touching no other text, so neither check around this one sees it. */
    for (const row of slide.querySelectorAll('.bht-ss-row')) {
      const box = row.getBoundingClientRect();
      for (const el of row.children) {
        const r = el.getBoundingClientRect();
        const o = Math.max(box.top - r.top, r.bottom - box.bottom) / scale;
        if (o > 2 && o > collide) { collide = o; collideWhat = `out of its box: ${el.textContent.trim().slice(0, 36)}`; }
      }
    }
    const lines = [];
    const tw = document.createTreeWalker(slide.querySelector('.bht-in'), NodeFilter.SHOW_TEXT);
    for (let node = tw.nextNode(); node; node = tw.nextNode()) {
      if (!node.textContent.trim()) continue;
      const cs = getComputedStyle(node.parentElement);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      range.selectNodeContents(node);
      // A line box is taller than its ink, most of all for a giant display
      // glyph (the source slide's quotation mark, a big number), so compare the
      // middle band of each line, where the letters actually are.
      for (const q of range.getClientRects()) if (q.width > 1 && q.height > 1) {
        const inset = q.height * 0.2;
        lines.push({ node, r: { left: q.left, right: q.right, top: q.top + inset, bottom: q.bottom - inset, height: q.height - 2 * inset } });
      }
    }
    for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) {
      const a = lines[i], b = lines[j];
      if (a.node === b.node) continue;
      const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
      const h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
      // Stacked lines touch at their line boxes; a real collision covers most
      // of the shorter line's height.
      if (w > 4 * scale && h > 0.5 * Math.min(a.r.height, b.r.height)) {
        const o = h / scale;
        if (o > collide) { collide = o; collideWhat = `overlap: "${a.node.textContent.trim().slice(0, 18)}" / "${b.node.textContent.trim().slice(0, 18)}"`; }
      }
    }
    const ratio = board.width / board.height;
    out.push({ kind: slide.dataset.template, worst: Math.round(worst), what, collide: Math.round(collide), collideWhat, tags, credits, ratio, label });
  }
  return out;
}

/* Runs in the page. Every line of text in a Venn has to sit inside its own
   region: a left-only line inside the left circle and clear of the right one,
   a shared line inside both, and the circle names and the Both label where
   they belong. Measured per rendered line, on the real circles, so a line that
   only clips the stroke is caught. Returns one entry per offending line. */
function measureVenn(label) {
  const bad = [];
  const range = document.createRange();
  for (const vn of document.querySelectorAll('.bht-vn')) {
    const circ = [...vn.querySelectorAll('svg circle')].map(c => { const b = c.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2, r: b.width / 2 }; });
    if (circ.length !== 2) { bad.push(`${label}: ${circ.length} circles`); continue; }
    const scale = vn.getBoundingClientRect().width / 1128;
    const pad = 1.5 * scale + 1; // half the 3-unit stroke, plus a pixel
    const [L, R] = circ;
    const inside = (c, x, y) => Math.hypot(x - c.x, y - c.y) <= c.r - pad;
    const outside = (c, x, y) => Math.hypot(x - c.x, y - c.y) >= c.r + pad;
    const rule = { l: (x, y) => inside(L, x, y) && outside(R, x, y), r: (x, y) => inside(R, x, y) && outside(L, x, y), m: (x, y) => inside(L, x, y) && inside(R, x, y), name: (x, y) => outside(L, x, y) && outside(R, x, y) };
    const groups = [
      ...[...vn.querySelectorAll('.bht-vn-list')].map(el => [el, ['l', 'r', 'm'].find(k => el.classList.contains(k))]),
      ...[...vn.querySelectorAll('.bht-vn-name')].map(el => [el, 'name']),
      ...[...vn.querySelectorAll('.bht-vn-both')].map(el => [el, 'm'])
    ];
    for (const [el, k] of groups) {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let node; (node = walker.nextNode());) {
        if (!node.textContent.trim()) continue;
        range.selectNodeContents(node);
        for (const q of range.getClientRects()) {
          if (q.width < 1) continue;
          const ins = q.height * 0.18; // the glyph box carries leading above and below the letters
          const pts = [[q.left, q.top + ins], [q.right, q.top + ins], [q.left, q.bottom - ins], [q.right, q.bottom - ins]];
          if (!pts.every(([x, y]) => rule[k](x, y))) bad.push(`${label} [${k}] "${node.textContent.trim().slice(0, 28)}"`);
        }
      }
    }
  }
  return bad;
}

/* Runs in the page. An annotated picture that gives its `ratio` must be drawn
   in a frame of that shape, or `cover` cuts the picture to fit: Topic 4.1's
   three ships lost their mastheads and hulls in a 2.85:1 frame for a 2.11:1
   picture. Each pin must sit on the picture and each leader start on its pin.
   Returns one entry per fault. */
function measureAnnotatedFit({ label, ratio }) {
  const bad = [];
  const f = document.querySelector('.bht-an-img');
  if (!f) return [`${label}: no frame`];
  const fr = f.getBoundingClientRect();
  const shape = fr.width / fr.height;
  if (Math.abs(shape / ratio - 1) > 0.02) bad.push(`${label}: frame ${shape.toFixed(3)}:1 for a ${Number(ratio).toFixed(3)}:1 picture`);
  const pins = [...document.querySelectorAll('.bht-an-pin')].map(e => { const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
  pins.forEach((p, i) => { if (p.x < fr.left || p.x > fr.right || p.y < fr.top || p.y > fr.bottom) bad.push(`${label}: pin ${i + 1} off the picture`); });
  const lds = [...document.querySelectorAll('.bht-an-ld')];
  if (lds.length !== pins.length) bad.push(`${label}: ${lds.length} leader(s) for ${pins.length} pin(s)`);
  lds.forEach((e, i) => {
    const c = getComputedStyle(e), r = e.offsetParent.getBoundingClientRect();
    const x = r.left + e.offsetLeft, y = r.top + e.offsetTop + parseFloat(c.borderTopWidth) / 2;
    if (!(parseFloat(c.width) > 0)) bad.push(`${label}: leader ${i + 1} has no length`);
    if (pins[i] && Math.hypot(x - pins[i].x, y - pins[i].y) > 2) bad.push(`${label}: leader ${i + 1} starts off its pin`);
  });
  return bad;
}

(async () => {
  await new Promise(r => server.listen(0, r));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  const hermetic = async page => page.route('**/*', route => route.request().url().startsWith(origin) ? route.continue() : route.abort());

  console.log(`\nSlide templates in Chromium  (${T.kinds.length} templates, ${EX.length} examples, ${DECKS.length} decks)\n`);

  /* 1 and 2: the catalog, at a full-size board and in a 4:3 stage. */
  const STAGES = [
    { label: '1280x720 board', css: 'width:1280px;height:720px;aspect-ratio:auto' },
    { label: '1024x768 projector stage', css: 'width:1024px;height:768px;aspect-ratio:auto' }
  ];
  for (const st of STAGES) {
    const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await hermetic(page);
    await page.goto(`${origin}/teacher/slide-templates.html`, { waitUntil: 'load' });
    await page.addStyleTag({ content: `.grid{display:block!important}.card{margin-bottom:20px}.stage{${st.css}}` });
    await page.waitForTimeout(300);
    const boards = await page.evaluate(measureBoards, st.label);
    check(`${st.label}: every example rendered`, boards.length === EX.length, `${boards.length} of ${EX.length}`);
    const over = boards.filter(b => b.worst > 2);
    check(`${st.label}: no text is painted outside its board`, over.length === 0, over.map(b => `${b.kind} +${b.worst}px [${b.what}]`).join(' | ') || 'clean');
    const hit = boards.filter(b => b.collide > 2);
    check(`${st.label}: nothing collides inside its board`, hit.length === 0, hit.map(b => `${b.kind} ${b.collide}px [${b.collideWhat}]`).join(' | ') || 'clean');
    const venn = await page.evaluate(measureVenn, st.label);
    check(`${st.label}: every Venn line sits inside its own region of the circles`, venn.length === 0, venn.join(' | ') || 'clean');
    const skewed = boards.filter(b => Math.abs(b.ratio - 16 / 9) > 0.01);
    check(`${st.label}: every board keeps 16:9`, skewed.length === 0, skewed.map(b => b.kind).join(', ') || 'clean');
    const tags = boards.flatMap(b => b.tags.map(t => ({ ...t, kind: b.kind })));
    const aiKinds = EX.filter(e => JSON.stringify(e.slide).includes('"ai":true')).length;
    check(`${st.label}: AI labels are painted`, tags.length >= aiKinds, `${tags.length} label(s) on ${aiKinds} example(s) with AI images`);
    const badTags = tags.filter(t => t.text !== T.LABEL || !t.inside || t.px < 9);
    check(`${st.label}: every AI label is the house label, fully visible, at least 9 design px`, badTags.length === 0, badTags.map(t => `${t.kind}: "${t.text}" inside=${t.inside} ${t.px.toFixed(1)}px`).join(' | ') || 'clean');
    const cut = boards.flatMap(b => b.credits.filter(c => !c.inside).map(c => `${b.kind}: "${c.text}"`));
    check(`${st.label}: every photo credit is fully visible`, cut.length === 0, cut.join(' | ') || 'clean');
    const decoded = await page.evaluate(() => [...document.querySelectorAll('.bht-img')].filter(i => i.naturalWidth > 0).length);
    check(`${st.label}: local pictures really decoded`, decoded > 0, `${decoded} decoded`);
    check(`${st.label}: no page errors`, errors.length === 0, errors.slice(0, 2).join(' | ') || 'clean');
    await page.close();
  }

  /* 2b: every template slide a real deck ships, not only the catalog. The
     catalog examples are written to fit; a deck's own titles, credits and
     pictures are not, and Topic 2.4 shipped a credit clipped at its frame
     edge and a Compounding bar that inherited the student shell's toolbar. */
  {
    const real = [];
    for (const deck of DECKS) {
      const file = path.join(ROOT, `assets/data/presentations/topic-${deck.key.replace('.', '-')}-student.js`);
      if (!fs.existsSync(file)) continue;
      const box = { window: {} };
      vm.runInNewContext(fs.readFileSync(file, 'utf8'), box);
      const d = box.window.BEHISTORICAL_STUDENT_DECK;
      for (const sl of (d && d.slides) || []) if (T.has(sl.kind)) real.push({ deck: deck.key, slide: sl });
    }
    const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
    await hermetic(page);
    // Rendered from the student shell's folder so a deck's relative image
    // paths resolve, and inside that shell's own CSS, which is the host a
    // generic class name collides with.
    await page.goto(`${origin}/unit-2/presentation-topic-2-4-student.html`, { waitUntil: 'load' });
    await page.waitForSelector('#stage .slide', { timeout: 15000 });
    const boards = [], vennBad = [], fitBad = [];
    let vennSeen = 0, fitSeen = 0;
    for (const r of real) {
      const b = await page.evaluate(sl => {
        const stage = document.querySelector('#stage');
        stage.style.cssText = 'width:1280px;height:720px;aspect-ratio:auto';
        stage.innerHTML = window.BHSlideTemplates.render(sl);
        return new Promise(res => requestAnimationFrame(() => requestAnimationFrame(res)));
      }, r.slide);
      const m = await page.evaluate(measureBoards, r.deck);
      boards.push(...m.map(x => ({ ...x, id: `${r.deck} ${r.slide.id || x.kind}` })));
      if (r.slide.kind === 'split-venn') { vennSeen++; vennBad.push(...await page.evaluate(measureVenn, `${r.deck} ${r.slide.title || ''}`)); }
      if (r.slide.kind === 'annotated' && r.slide.template && r.slide.template.ratio != null) {
        fitSeen++;
        fitBad.push(...await page.evaluate(measureAnnotatedFit, { label: `${r.deck} ${r.slide.title || ''}`, ratio: r.slide.template.ratio }));
      }
    }
    check('real decks: every Venn line sits inside its own region of the circles', vennBad.length === 0, vennBad.join(' | ') || `${vennSeen} Venn slide(s)`);
    check('real decks: an annotated picture with a ratio is drawn whole, its pins and leaders on it', fitBad.length === 0, fitBad.join(' | ') || `${fitSeen} slide(s)`);
    check('real decks: template slides measured', boards.length === real.length && real.length > 0, `${boards.length} of ${real.length}`);
    const over = boards.filter(b => b.worst > 2);
    check('real decks: no text is painted outside its board', over.length === 0, over.map(b => `${b.id} +${b.worst}px [${b.what}]`).join(' | ') || 'clean');
    const hit = boards.filter(b => b.collide > 2);
    check('real decks: nothing collides inside its board', hit.length === 0, hit.map(b => `${b.id} ${b.collide}px [${b.collideWhat}]`).join(' | ') || 'clean');
    const cut = boards.flatMap(b => b.credits.filter(c => !c.inside).map(c => `${b.id}: "${c.text}"`));
    check('real decks: every photo credit is fully visible', cut.length === 0, cut.join(' | ') || 'clean');
    const badTags = boards.flatMap(b => b.tags.filter(t => t.text !== T.LABEL || !t.inside).map(t => `${b.id}: "${t.text}"`));
    check('real decks: every AI label is the house label and fully visible', badTags.length === 0, badTags.join(' | ') || 'clean');
    const bars = await page.evaluate(sl => {
      document.querySelector('#stage').innerHTML = window.BHSlideTemplates.render(sl);
      const b = document.querySelector('.bht-cp-row > :last-child');
      return b ? getComputedStyle(b).position : 'missing';
    }, EX.find(e => e.slide.kind === 'compounding').slide);
    check('real decks: a Compounding bar keeps its own styling inside the student shell', bars === 'static', `position:${bars}`);
    await page.close();
  }

  /* 3: the real student renderer, fed a deck made of every example. */
  {
    const key = DECKS[0].key.replace('.', '-');
    const unit = DECKS[0].key.split('.')[0];
    override = { path: `assets/data/presentations/topic-${key}-student.js`,
      body: `window.BEHISTORICAL_STUDENT_DECK=${JSON.stringify({ meta: { topic: 'Templates', title: 'Template walk', backUrl: '../index.html' }, slides: EX.map(e => e.slide) })};` };
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await hermetic(page);
    await page.goto(`${origin}/unit-${unit}/presentation-topic-${key}-student.html`, { waitUntil: 'load' });
    await page.waitForSelector('#stage .slide', { timeout: 15000 });
    const seen = [];
    for (let i = 0; i < EX.length; i++) {
      seen.push(await page.evaluate(() => { const s = document.querySelector('#stage .bht-slide'); return s ? s.dataset.template : null; }));
      if (i < EX.length - 1) { await page.click('#next'); await page.waitForTimeout(40); }
    }
    const missed = EX.map((e, i) => seen[i] === e.slide.kind ? null : `${e.slide.kind} drew ${seen[i]}`).filter(Boolean);
    check('student renderer draws every template', missed.length === 0, missed.join(' | ') || `${seen.length} slides`);
    check('student renderer: no page errors', errors.length === 0, errors.slice(0, 2).join(' | ') || 'clean');
    override = null;
    await page.close();
  }

  /* 4: every teacher page, through its own renderer. */
  const sample = EX.find(e => e.slide.kind === 'equation').slide;
  for (const deck of DECKS) {
    const key = deck.key.replace('.', '-');
    const pages = [`teacher/topic-${key}-os.html`, `teacher/topic-${key}-story-os.html`]
      .filter(p => fs.existsSync(path.join(ROOT, p)) && /function (render|renderSlide)\(s\)\{/.test(fs.readFileSync(path.join(ROOT, p), 'utf8')));
    for (const rel of pages) {
      const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
      await hermetic(page);
      // The renderers are private to each page, and some pages copy their slide
      // list once at start-up, so the sample goes in as the teaching data
      // arrives: every slide the page will ever see is the template sample,
      // and the page then draws it through its own renderSlide.
      await page.addInitScript(sampleJson => {
        let held;
        Object.defineProperty(window, 'BEHISTORICAL_TEACHING', { configurable: true,
          get() { return held; },
          set(v) { held = v; if (v && Array.isArray(v.slides)) v.slides = v.slides.map(() => JSON.parse(sampleJson)); } });
      }, JSON.stringify(sample));
      await page.goto(`${origin}/${rel}`, { waitUntil: 'load' });
      await page.waitForTimeout(250);
      // A page that rebuilds its list after start-up still holds the teaching
      // data's own slide objects, so turn those into the sample too, in place.
      const html = await page.evaluate(sampleJson => {
        const T = window.BEHISTORICAL_TEACHING;
        if (!T || !Array.isArray(T.slides)) return '(no teaching data)';
        for (const slide of T.slides) { for (const k of Object.keys(slide)) delete slide[k]; Object.assign(slide, JSON.parse(sampleJson)); }
        return 'ok';
      }, JSON.stringify(sample)).catch(e => `(threw: ${e.message})`);
      for (const key of ['ArrowRight', 'ArrowLeft', 'ArrowRight']) { await page.keyboard.press(key); await page.waitForTimeout(120); }
      const drawn = await page.evaluate(() => !!document.querySelector('.bht-slide[data-template="equation"]'));
      check(`${deck.key} ${path.basename(rel)} draws a template through its own renderer`, html === 'ok' && drawn, html === 'ok' ? (drawn ? '' : 'nothing drawn') : html);
      await page.close();
    }
  }

  /* Collision control in the fallback fonts: the staircase collides in any face. */
  {
    const b = BROKEN.find(x => x.slide.kind === 'compounding-stairs');
    const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
    await hermetic(page);
    await page.goto(`${origin}/teacher/slide-templates.html`, { waitUntil: 'load' });
    await page.evaluate(sl => {
      const stage = document.querySelector('.stage');
      stage.style.cssText = 'width:1280px;height:720px;aspect-ratio:auto';
      stage.innerHTML = window.BHSlideTemplates.render(sl);
      document.querySelectorAll('.stage').forEach((el, i) => { if (i) el.innerHTML = ''; });
    }, b.slide);
    const fixed = (await page.evaluate(measureBoards, 'fixed'))[0] || {};
    check(`the fixed staircase draws the old 2.5 draft slide without a collision`, fixed.collide <= 2 && fixed.worst <= 2, `${fixed.collide}px [${fixed.collideWhat}], edge +${fixed.worst}px`);
    await page.addStyleTag({ content: PRE_FIX_STAIRS_CSS });
    const m = (await page.evaluate(measureBoards, 'control'))[0] || {};
    check(`control: a collision is caught (${b.name}, pre-fix staircase layout)`, m.collide > 2 && m.worst <= 2, `${m.collide}px [${m.collideWhat}], edge +${m.worst}px`);
    await page.close();
  }

  /* Collision control for the other path: two pieces of text painted on top of
     each other, with no region spilling. The strong claim on a sharpen slide is
     shifted up onto the weak one. */
  {
    const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
    await hermetic(page);
    await page.goto(`${origin}/teacher/slide-templates.html`, { waitUntil: 'load' });
    await page.evaluate(() => {
      const stage = document.querySelector('.stage');
      stage.style.cssText = 'width:1280px;height:720px;aspect-ratio:auto';
      stage.innerHTML = window.BHSlideTemplates.render(window.BH_SLIDE_TEMPLATE_EXAMPLES.find(e => e.slide.kind === 'sharpen').slide);
      document.querySelectorAll('.stage').forEach((el, i) => { if (i) el.innerHTML = ''; });
      const weak = stage.querySelector('.bht-sh-weak span').getBoundingClientRect();
      const strong = stage.querySelector('.bht-sh-strong');
      strong.style.transform = `translateY(${weak.top - strong.getBoundingClientRect().top}px)`;
    });
    const m = (await page.evaluate(measureBoards, 'control'))[0] || {};
    check('control: text painted over other text is caught', m.collide > 2 && /^overlap/.test(m.collideWhat || ''), `${m.collide}px [${m.collideWhat}]`);
    await page.close();
  }

  /* Negative control: an overflowing title must fail the overflow check. */
  {
    const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
    await hermetic(page);
    await page.goto(`${origin}/teacher/slide-templates.html`, { waitUntil: 'load' });
    await page.evaluate(() => {
      const stage = document.querySelector('.stage');
      const s = JSON.parse(JSON.stringify(window.BH_SLIDE_TEMPLATE_EXAMPLES.find(e => e.slide.kind === 'frame-subtitle').slide));
      s.template.line = 'An overflowing line. '.repeat(60);
      stage.style.cssText = 'width:1280px;height:720px;aspect-ratio:auto';
      stage.innerHTML = window.BHSlideTemplates.render(s);
      document.querySelectorAll('.stage').forEach((el, i) => { if (i) el.innerHTML = ''; });
    });
    const boards = await page.evaluate(measureBoards, 'control');
    check('control: an overflowing slide is caught', boards.length === 1 && boards[0].worst > 2, boards[0] ? `+${boards[0].worst}px` : 'nothing measured');
    await page.close();
  }
  {
    // A word wider than its own box: the box stays on the board, the letters do not.
    const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
    await hermetic(page);
    await page.goto(`${origin}/teacher/slide-templates.html`, { waitUntil: 'load' });
    await page.evaluate(() => {
      const stage = document.querySelector('.stage');
      stage.style.cssText = 'width:1280px;height:720px;aspect-ratio:auto';
      stage.innerHTML = window.BHSlideTemplates.render({ kind: 'equation', title: 't', template: { terms: [{ word: 'Caravanserai'.repeat(9) }, { word: 'Oasis' }], result: { word: 'x' } } });
      document.querySelectorAll('.stage').forEach((el, i) => { if (i) el.innerHTML = ''; });
    });
    const boards = await page.evaluate(measureBoards, 'control');
    check('control: a word running out of its own box is caught', boards.length === 1 && boards[0].worst > 2, boards[0] ? `+${boards[0].worst}px` : 'nothing measured');
    await page.close();
  }
  {
    // An AI label squeezed by a frame too narrow for it.
    const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
    await hermetic(page);
    await page.goto(`${origin}/teacher/slide-templates.html`, { waitUntil: 'load' });
    await page.evaluate(() => {
      const stage = document.querySelector('.stage');
      stage.style.cssText = 'width:1280px;height:720px;aspect-ratio:auto';
      const s = window.BH_SLIDE_TEMPLATE_EXAMPLES.find(e => e.slide.kind === 'frame-triptych').slide;
      stage.innerHTML = window.BHSlideTemplates.render(s);
      const st = document.createElement('style'); st.textContent = '.bht-slide .bht-tp{grid-template-columns:70px 1fr 1fr!important}'; document.head.appendChild(st);
      document.querySelectorAll('.stage').forEach((el, i) => { if (i) el.innerHTML = ''; });
    });
    const boards = await page.evaluate(measureBoards, 'control');
    const clipped = boards.length === 1 && boards[0].tags.some(t => !t.inside);
    check('control: an AI label cut off by its frame is caught', clipped);
    await page.close();
  }

  {
    // A photo credit too long for a narrow side frame, with the wrap turned off.
    const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
    await hermetic(page);
    await page.goto(`${origin}/teacher/slide-templates.html`, { waitUntil: 'load' });
    await page.evaluate(() => {
      const stage = document.querySelector('.stage');
      stage.style.cssText = 'width:1280px;height:720px;aspect-ratio:auto';
      stage.innerHTML = window.BHSlideTemplates.render({ kind: 'source-quote', title: 't', template: { quote: 'q', visual: { url: '', credit: 'Modern photograph · a credit far too long for a three hundred unit frame' } } });
      const st = document.createElement('style'); st.textContent = '.bht-slide .bht-src{white-space:nowrap!important;max-width:none!important}'; document.head.appendChild(st);
      document.querySelectorAll('.stage').forEach((el, i) => { if (i) el.innerHTML = ''; });
    });
    const boards = await page.evaluate(measureBoards, 'control');
    const cut = boards.length === 1 && boards[0].credits.length > 0 && boards[0].credits.some(c => !c.inside);
    check('control: a photo credit cut off by its frame is caught', cut, boards[0] ? `${boards[0].credits.length} credit(s)` : 'nothing measured');
    await page.close();
  }

  {
    // Topic 4.1's three ships, once with the frame squashed back to the
    // shape that cropped them and once with the leaders pulled off their pins.
    const box = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/data/presentations/topic-4-1-student.js'), 'utf8'), box);
    const ships = box.window.BEHISTORICAL_STUDENT_DECK.slides.find(sl => sl.kind === 'annotated' && sl.template && sl.template.ratio != null);
    const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
    await hermetic(page);
    await page.goto(`${origin}/unit-4/presentation-topic-4-1-student.html`, { waitUntil: 'load' });
    await page.waitForSelector('#stage .slide', { timeout: 15000 });
    const broken = [];
    for (const css of ['.bht-slide .bht-an-img{height:30%!important}', '.bht-slide .bht-an-ld{left:0!important}']) {
      await page.evaluate(([sl, css]) => {
        const stage = document.querySelector('#stage');
        stage.style.cssText = 'width:1280px;height:720px;aspect-ratio:auto';
        stage.innerHTML = window.BHSlideTemplates.render(sl);
        const st = document.createElement('style'); st.className = 'control'; st.textContent = css; document.head.appendChild(st);
        return new Promise(res => requestAnimationFrame(() => requestAnimationFrame(res)));
      }, [ships, css]);
      broken.push((await page.evaluate(measureAnnotatedFit, { label: 'control', ratio: ships.template.ratio })).length);
      await page.evaluate(() => document.querySelectorAll('style.control').forEach(s => s.remove()));
    }
    check('control: a cropped annotated picture and a leader off its pin are each caught', !!ships && broken.every(n => n > 0), `faults found: ${broken.join(', ')}`);
    await page.close();
  }

  /* A lane label sits above its lane, however many lines it takes: a three-line
     one once ran into the line. The control pins labels by the top again. */
  {
    const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
    await hermetic(page);
    await page.goto(`${origin}/teacher/slide-templates.html`, { waitUntil: 'load' });
    const lanes = await page.evaluate(() => {
      const stage = document.querySelector('.stage');
      stage.style.cssText = 'width:1280px;height:720px;aspect-ratio:auto';
      stage.innerHTML = window.BHSlideTemplates.render({ kind: 'timeline-lanes', title: 't', template: { range: [1860, 1910], tick: 10, lanes: [
        { name: 'A', events: [{ year: 1870, label: '1870', text: 'Short' }, { year: 1890, label: '1890', text: 'Socialist meetings banned' }] },
        { name: 'B', events: [{ year: 1886, label: '1886', text: 'International Confederation Representatives' }] }] } });
      const measure = () => {
        const dots = [...stage.querySelectorAll('.bht-ln circle')].map(c => c.getBoundingClientRect().top);
        return [...stage.querySelectorAll('.bht-ln-ev')].map((ev, i) => {
          const span = ev.querySelector('span').getBoundingClientRect();
          return { lines: Math.round(span.height / parseFloat(getComputedStyle(ev.querySelector('span')).lineHeight)), clear: span.bottom <= dots[i] + 0.5 };
        });
      };
      const now = measure();
      stage.querySelectorAll('.bht-ln-ev').forEach(ev => {
        const box = ev.parentElement.getBoundingClientRect(), y = ev.getBoundingClientRect().bottom - box.top;
        ev.style.bottom = 'auto'; ev.style.top = `${y - box.height * 0.15}px`;
      });
      return { now, control: measure() };
    });
    check('a three-line lane label stays above its lane', lanes.now.some(l => l.lines >= 3) && lanes.now.every(l => l.clear), JSON.stringify(lanes.now));
    check('control: a lane label pinned by its top is caught running into the lane', lanes.control.some(l => !l.clear), JSON.stringify(lanes.control));
    await page.close();
  }

  /* Negative control: a Venn whose left list is pushed across the right
     circle's edge, which is the shape the 3.2 first draft shipped, must be
     caught; so must a name dropped onto a circle. */
  {
    const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
    await hermetic(page);
    await page.goto(`${origin}/teacher/slide-templates.html`, { waitUntil: 'load' });
    const caught = await page.evaluate(src => {
      const measure = new Function(`return (${src})`)();
      const stage = document.querySelector('.stage');
      const s = JSON.parse(JSON.stringify(window.BH_SLIDE_TEMPLATE_EXAMPLES.find(e => e.slide.kind === 'split-venn').slide));
      stage.style.cssText = 'width:1280px;height:720px;aspect-ratio:auto';
      document.querySelectorAll('.stage').forEach((el, i) => { if (i) el.innerHTML = ''; });
      stage.innerHTML = window.BHSlideTemplates.render(s);
      const clean = measure('clean').length;
      stage.querySelector('.bht-vn-list.l').style.left = '33%';
      const list = measure('list').length;
      stage.querySelector('.bht-vn-list.l').style.left = '';
      stage.querySelector('.bht-vn-name.r').style.top = '30%';
      const name = measure('name').length;
      return { clean, list, name };
    }, measureVenn.toString());
    check('control: a Venn line crossing a circle edge is caught', caught.clean === 0 && caught.list > 0 && caught.name > 0, JSON.stringify(caught));
    await page.close();
  }

  /* 5: the real decks again, in the brand webfonts. Cinzel runs wider than
     Georgia, so a deck that fits in the fallbacks can still collide or overflow
     in the face the room sees; two of the three Topic 2.5 first-draft slides
     above did exactly that. This pass lets the two Google font hosts through
     (or, where a sandbox's browser cannot reach them but curl can, serves the
     woff2 files from BHT_FONT_DIR, holding the files that
     fonts.googleapis.com's css2 response names, saved with their path's
     slashes turned into underscores, plus that response as fonts.css). It
     SKIPS, visibly, when the faces do not apply, measured by width rather than
     document.fonts.check(), which says yes for a fallback. A skip is not a
     pass: CI can reach the font host and normally runs this. */
  {
    const dir = process.env.BHT_FONT_DIR;
    const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
    await page.route('**/*', route => {
      const url = route.request().url();
      if (url.startsWith(origin)) return route.continue();
      if (dir && url.startsWith('https://fonts.googleapis.com/css2')) return route.fulfill({ contentType: 'text/css', body: fs.readFileSync(path.join(dir, 'fonts.css')) });
      if (dir && url.startsWith('https://fonts.gstatic.com/')) {
        const f = path.join(dir, url.replace('https://fonts.gstatic.com/', '').replace(/\//g, '_'));
        return fs.existsSync(f) ? route.fulfill({ contentType: 'font/woff2', body: fs.readFileSync(f) }) : route.abort();
      }
      if (/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(url)) return route.continue();
      return route.abort();
    });
    let loaded = false;
    try {
      await page.goto(`${origin}/unit-2/presentation-topic-2-4-student.html`, { waitUntil: 'load', timeout: 20000 });
      await page.waitForSelector('#stage .slide', { timeout: 15000 });
      loaded = await page.evaluate(async () => {
        await Promise.all(['700 40px Cinzel', '400 20px "Libre Baskerville"', '700 20px Montserrat'].map(f => document.fonts.load(f).catch(() => null)));
        const width = family => {
          const el = document.createElement('span');
          el.textContent = 'Connectivity Changes What Societies Know';
          el.style.cssText = `position:absolute;visibility:hidden;white-space:nowrap;font:700 40px ${family}`;
          document.body.appendChild(el); const w = el.getBoundingClientRect().width; el.remove(); return w;
        };
        const fb = width('Georgia,serif');
        return Math.abs(width('Cinzel,Georgia,serif') - fb) > 1 && Math.abs(width('"Libre Baskerville",Georgia,serif') - fb) > 1;
      });
    } catch (e) { loaded = false; }
    if (!loaded) {
      console.log('  SKIP  webfont pass: the brand webfonts did not load, so real decks were measured in fallback fonts only');
    } else {
      const draw = sl => page.evaluate(x => {
        const stage = document.querySelector('#stage');
        stage.style.cssText = 'width:1280px;height:720px;aspect-ratio:auto';
        stage.innerHTML = window.BHSlideTemplates.render(x);
        return new Promise(res => requestAnimationFrame(() => requestAnimationFrame(res)));
      }, sl);
      const boards = [], vennBad = [];
      // Unused catalog layouts still need to fit in the real brand fonts.
      // The overflow/collision controls below exercise this same measurement.
      for (const e of EX.filter(e => e.round >= 9)) {
        await draw(e.slide);
        for (const size of [[1280,720],[1024,768]]) {
          await page.evaluate(([w,h]) => { document.querySelector('#stage').style.cssText = `width:${w}px;height:${h}px;aspect-ratio:auto`; },size);
          boards.push(...(await page.evaluate(measureBoards, 'new catalog')).map(x => ({...x,id:`${e.slide.kind} ${size.join('x')}`})));
        }
      }
      for (const deck of DECKS) {
        const file = path.join(ROOT, `assets/data/presentations/topic-${deck.key.replace('.', '-')}-student.js`);
        if (!fs.existsSync(file)) continue;
        const box = { window: {} };
        vm.runInNewContext(fs.readFileSync(file, 'utf8'), box);
        for (const sl of ((box.window.BEHISTORICAL_STUDENT_DECK || {}).slides || []).filter(x => T.has(x.kind))) {
          await draw(sl);
          boards.push(...(await page.evaluate(measureBoards, deck.key)).map(x => ({ ...x, id: `${deck.key} ${x.kind}` })));
          if (sl.kind === 'split-venn') vennBad.push(...await page.evaluate(measureVenn, `${deck.key} ${sl.title || ''}`));
        }
      }
      check('webfonts: every Venn line sits inside its own region of the circles', vennBad.length === 0, vennBad.join(' | ') || 'clean');
      const over = boards.filter(b => b.worst > 2);
      check('webfonts: real decks keep all text on the board', over.length === 0, over.map(b => `${b.id} +${b.worst}px [${b.what}]`).join(' | ') || `${boards.length} slides`);
      const hit = boards.filter(b => b.collide > 2);
      check('webfonts: nothing collides inside a real deck slide', hit.length === 0, hit.map(b => `${b.id} ${b.collide}px [${b.collideWhat}]`).join(' | ') || `${boards.length} slides`);
      for (const b of BROKEN) {
        await draw(b.slide);
        if (b.slide.kind === 'timeline-spans' || b.slide.kind === 'story-steps') {
          const fixed = (await page.evaluate(measureBoards, 'control'))[0] || {};
          check(`webfonts: the fixed template draws the same slide cleanly (${b.name})`, fixed.collide <= 2 && fixed.worst <= 2, `${fixed.collide}px [${fixed.collideWhat}], edge +${fixed.worst}px`);
        }
        const css = preFixCss(b.slide), restore = css ? await page.addStyleTag({ content: css }) : null;
        const m = (await page.evaluate(measureBoards, 'control'))[0] || {};
        if (restore) await restore.evaluate(el => el.remove());
        check(`webfonts control: a collision is caught (${b.name})`, m.collide > 2 && m.worst <= 2, `${m.collide}px [${m.collideWhat}], edge +${m.worst}px`);
      }
    }
    await page.close();
  }

  await browser.close();
  server.close();
  const failed = results.filter(r => !r.pass);
  console.log(`\n  ${failed.length ? 'FAIL' : 'PASS'}  ${results.length} assertion(s), ${failed.length} failed`);
  process.exit(failed.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

