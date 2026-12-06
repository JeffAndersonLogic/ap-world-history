#!/usr/bin/env node
/**
 * slide-steps.browser.test.js
 *
 * A slide that builds one piece per click (a journey slide with
 * animate: 'click', Jeff, 2026-12-06) only works if every way a teacher moves
 * forward reaches it, and if the projector, a second window that follows the
 * teacher by slide number alone, follows the clicks too. Each of those fails
 * silently: the slide still draws, it just jumps straight to the next slide
 * or leaves the projector a step behind. So this drives the real 5.3 teacher
 * page with its projection window beside it, and the real student deck, and
 * asserts:
 *
 *   1. The slide opens on its first stop alone.
 *   2. The arrow key, the space bar, the next button pressed in code (which is
 *      how the iPad remote presses it) each add one stop without changing slide.
 *   3. The back arrow takes one away.
 *   4. The projector shows the same stops after every press.
 *   5. After the last stop and the result, the next press moves to the next slide.
 *   6. With the Briefing drawer open, an arrow does not step the hidden slide.
 *   7. The student deck steps the same way.
 *
 * Negative controls serve a library with the stepper never installed, and one
 * whose projector listener is gone; each must be caught.
 *
 *   npm i playwright-core
 *   node scripts/test/slide-steps.browser.test.js
 *
 * Exits 2 when playwright-core is absent, which run-tests.js reads as SKIP
 * unless --strict.
 */

'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');

let chromium;
try { ({ chromium } = require('playwright-core')); }
catch (e) {
  console.error('This test needs playwright-core. Install it first:\n  npm i playwright-core');
  process.exit(2);
}

const ROOT = path.resolve(__dirname, '..', '..');
const LIB = 'assets/js/behistorical-slide-templates.js';
const TEACHER = 'teacher/topic-5-3-story-os.html';
const STUDENT = 'unit-5/presentation-topic-5-3-student.html';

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
  '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const rel = decodeURIComponent(req.url.split(/[?#]/)[0]).replace(/^\/+/, '');
  const file = path.join(ROOT, rel);
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end('nope'); return; }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
  res.end(fs.readFileSync(file));
});

let failed = 0;
function check(name, pass, detail = '') {
  console.log(`  ${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
  if (!pass) failed++;
}

async function newContext(browser, origin, overrides = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.route('**/*', route => {
    const url = route.request().url();
    if (!url.startsWith(origin)) return route.abort();
    const rel = decodeURIComponent(new URL(url).pathname).replace(/^\/+/, '');
    if (overrides[rel] != null) return route.fulfill({ status: 200, contentType: TYPES[path.extname(rel)] || 'text/html', body: overrides[rel] });
    return route.continue();
  });
  return ctx;
}

/* Where a page is: its slide counter, and how much of the stepped slide shows. */
const where = page => page.evaluate(() => {
  const j = document.querySelector('#stage .bht-jy.steps');
  const count = ((document.getElementById('count') || {}).textContent || '').trim();
  return {
    slide: parseInt(count, 10),
    stops: j ? j.querySelectorAll(':scope > .st.on').length : 0,
    result: !!document.querySelector('#stage .bht-jy-res.steps.on'),
  };
});
const tag = w => `${w.slide}:${w.stops}${w.result ? '+r' : ''}`;
const pause = page => page.waitForTimeout(150);

/* The 5.3 teacher page and its projector, walked through slide 6. */
async function teacherRun(browser, origin, overrides) {
  const ctx = await newContext(browser, origin, overrides);
  const errors = [];
  const t = await ctx.newPage();
  t.on('pageerror', e => errors.push(e.message));
  await t.goto(`${origin}/${TEACHER}`, { waitUntil: 'load' });
  await t.evaluate(() => { try { localStorage.clear(); } catch (e) {} });
  await t.reload({ waitUntil: 'load' });
  const [p] = await Promise.all([ctx.waitForEvent('page'), t.click('#openProjection')]);
  p.on('pageerror', e => errors.push(e.message));
  await p.waitForLoadState('load');
  await t.bringToFront();
  await t.evaluate(() => { const r = document.getElementById('rail'); r && r.children[5] && r.children[5].click(); });
  await pause(t); await pause(p);
  const log = [];
  const snap = async label => log.push({ label, t: await where(t), p: await where(p) });
  await snap('arrive');
  await t.keyboard.press('ArrowRight'); await pause(t); await snap('arrow');
  await t.evaluate(() => document.getElementById('next').click()); await pause(t); await snap('next, pressed in code');
  await t.keyboard.press(' '); await pause(t); await snap('space');
  await t.keyboard.press('ArrowLeft'); await pause(t); await snap('back');
  for (let k = 0; k < 3; k++) await t.keyboard.press('ArrowRight');
  await pause(t); await pause(p); await snap('to the result');
  await t.keyboard.press('ArrowRight'); await pause(t); await snap('one more');

  /* Briefing open: the arrow belongs to nobody. */
  await t.evaluate(() => { const r = document.getElementById('rail'); r && r.children[5] && r.children[5].click(); });
  await pause(t);
  await t.keyboard.press('b'); await pause(t);
  const drawerOpen = await t.evaluate(() => !!document.querySelector('#drawer.open,#bhbDrawer.open'));
  await t.keyboard.press('ArrowRight'); await pause(t);
  await t.keyboard.press('Escape'); await pause(t);
  const afterDrawer = await where(t);
  await ctx.close();
  return { log, drawerOpen, afterDrawer, errors };
}

async function studentRun(browser, origin, overrides) {
  const ctx = await newContext(browser, origin, overrides);
  const errors = [];
  const s = await ctx.newPage();
  s.on('pageerror', e => errors.push(e.message));
  await s.goto(`${origin}/${STUDENT}`, { waitUntil: 'load' });
  await pause(s);
  /* The student deck has no Teacher Preflight, so the stepped slide is 5. */
  for (let k = 0; k < 4; k++) await s.keyboard.press('ArrowRight');
  await pause(s);
  const arrive = await where(s);
  await s.keyboard.press('ArrowRight'); await pause(s);
  const one = await where(s);
  await s.click('#next'); await pause(s);
  const two = await where(s);
  await ctx.close();
  return { arrive, one, two, errors };
}

async function main() {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });

  console.log('\n  Topic 5.3, slide 6: one stop per click\n');
  const r = await teacherRun(browser, origin);
  const at = label => r.log.find(x => x.label === label);
  const want = { arrive: '6:1', arrow: '6:2', 'next, pressed in code': '6:3', space: '6:4', back: '6:3', 'to the result': '6:5+r', 'one more': '7:0' };
  for (const [label, expect] of Object.entries(want)) {
    const x = at(label);
    check(`teacher: ${label} shows ${expect}`, tag(x.t) === expect, tag(x.t));
    if (label !== 'one more') check(`projector: ${label} matches the teacher`, tag(x.p) === tag(x.t), `${tag(x.t)} -> ${tag(x.p)}`);
  }
  check('with the Briefing open, an arrow does not step the slide under it', r.drawerOpen && tag(r.afterDrawer) === '6:1', `${r.drawerOpen ? 'open' : 'never opened'}, ${tag(r.afterDrawer)}`);
  check('teacher and projector: no page errors', r.errors.length === 0, r.errors.join(' | '));

  console.log('\n  Student deck\n');
  const s = await studentRun(browser, origin);
  check('student deck: the slide opens on its first stop', tag(s.arrive) === '5:1', tag(s.arrive));
  check('student deck: the arrow adds a stop', tag(s.one) === '5:2', tag(s.one));
  check('student deck: the next button adds a stop', tag(s.two) === '5:3', tag(s.two));
  check('student deck: no page errors', s.errors.length === 0, s.errors.join(' | '));

  console.log('\n  Negative controls, each must be caught\n');
  const lib = fs.readFileSync(path.join(ROOT, LIB), 'utf8');
  const noStepper = lib.replace('installCss();installStepper();}', 'installCss();}');
  check('control mutation applies (no stepper)', noStepper !== lib);
  const c1 = await teacherRun(browser, origin, { [LIB]: noStepper });
  const a1 = c1.log.find(x => x.label === 'arrow');
  check('caught: without the stepper the arrow skips the build', tag(a1.t) !== '6:2', tag(a1.t));
  const noFollow = lib.replace("if(j&&m&&stepSig(j)===m.sig)stepTo(j,Number(m.k)||1);", '');
  check('control mutation applies (projector deaf)', noFollow !== lib);
  const c2 = await teacherRun(browser, origin, { [LIB]: noFollow });
  const a2 = c2.log.find(x => x.label === 'arrow');
  check('caught: without the listener the projector falls behind', tag(a2.p) !== tag(a2.t), `${tag(a2.t)} -> ${tag(a2.p)}`);

  await browser.close();
  server.close();
  console.log(`\n  ${failed ? 'FAIL' : 'PASS'}  ${failed} failed\n`);
  process.exit(failed ? 1 : 0);
}

main().catch(e => { console.error(e); server.close(); process.exit(1); });
