#!/usr/bin/env node
'use strict';

/**
 * The AP Exam Guide (ap-guide/), checked offline.
 *
 * The guide is the one student surface that prints rubric point values (Jeff,
 * 2026-12-01), and it carries weak-and-strong models. Both are safe only under
 * conditions nothing on screen shows, so each is a check here:
 *
 *   1. Every rubric row on a page is the CED's own wording and point value, read
 *      from scripts/lib/ced-source/free-response.js, and the page's total is the
 *      CED's total. A retyped or drifted row is the failure.
 *   2. Every writing move on a page is the writing-moves.js text, so the guide
 *      and the lessons' Writing Move boxes cannot teach different words.
 *   3. No practice prompt or model on the guide shares a run of words with any
 *      graded prompt in assets/data/skills-map.js. That is what keeps a model
 *      answer from becoming an answer key (Jeff, 2026-10-19).
 *   4. Outbound links go only to collegeboard.org, or to a clip a content module
 *      declares. Nothing is hotlinked from anywhere else.
 *   5. The page shell keeps the eBook's accessibility contract (skip link first,
 *      one main landmark, footer outside it), loads no script, and every page in
 *      hub.js is linked from the hub and the hub from the front door.
 *   6. No content module puts an em or en dash in a sentence (the house rule).
 *   7. A practice source is always labeled as written for this guide.
 *
 * Each check is a function run once against a deliberately broken input first,
 * so its green result means something.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..', '..');
const CED = require('../lib/ced-source/free-response');
const { byId: MOVES } = require('../lib/writing-moves');
const { escapeText: esc } = require('../lib/deep-reading-page');
const { HUB, PAGES } = require('../build-ap-guide');
const { totalPoints } = require('../lib/ap-guide-page');

let failed = 0;
function check(name, ok, detail) {
  console.log(`  ${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
  if (!ok) failed++;
}
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');

// ── 1. rubric rows ───────────────────────────────────────────────────────────

function rubricProblems(page, html) {
  const problems = [];
  if (!page.rubric) return problems;
  for (const row of CED[page.rubric]) {
    const label = row.points === 1 ? '1 point' : `up to ${row.points} points`;
    const expected = `<span class="ag-row-cat">${esc(row.category)}</span><span class="ag-pts">${esc(label)}</span></div>\n        <p>${esc(row.criterion)}</p>`;
    if (!html.includes(expected)) problems.push(`${page.id}: row "${row.category}" is not the CED's wording and points`);
    if (!html.includes(esc(row.decisionRules))) problems.push(`${page.id}: row "${row.category}" lost its decision rules`);
  }
  const sum = CED[page.rubric].reduce((n, r) => n + r.points, 0);
  if (!html.includes(`out of <strong>${sum} points</strong>`)) problems.push(`${page.id}: total is not the CED's ${sum}`);
  return problems;
}

// ── 2. moves ─────────────────────────────────────────────────────────────────

function moveProblems(page, html) {
  const problems = [];
  for (const id of page.moves || []) {
    const m = MOVES[id];
    if (!m) { problems.push(`${page.id}: no writing move "${id}"`); continue; }
    for (const text of [m.what, ...m.steps, ...m.avoid]) {
      if (!html.includes(text)) problems.push(`${page.id}: move "${id}" text differs from writing-moves.js`);
    }
  }
  return problems;
}

// ── 3. no model answers a graded prompt ──────────────────────────────────────

const RUN = 8;
const words = s => String(s || '').toLowerCase().replace(/<[^>]+>/g, ' ').replace(/[^a-z0-9’' ]+/g, ' ').split(/\s+/).filter(Boolean);
function runs(s) {
  const w = words(s), out = new Set();
  for (let i = 0; i + RUN <= w.length; i++) out.add(w.slice(i, i + RUN).join(' '));
  return out;
}
function gradedPrompts() {
  const src = read('assets/data/skills-map.js');
  const ctx = { window: {} };
  vm.runInNewContext(src, ctx);
  const map = ctx.window.BEHISTORICAL_SKILLS_MAP;
  const out = [];
  for (const topic of Object.values(map.topics)) {
    for (const [slot, s] of Object.entries(topic.slots || {})) {
      if (s && s.prompt) out.push({ where: `${topic.id} ${slot}`, text: s.prompt });
    }
  }
  return out;
}
function practiceTexts(page) {
  const out = [];
  for (const model of page.models || []) {
    out.push(model.prompt, model.source);
    for (const p of model.parts) out.push(p.part, p.weak, p.strong);
  }
  if (page.example) out.push(page.example.stem, ...page.example.choices.map(c => c.text));
  return out.filter(Boolean);
}
function overlapProblems(page, graded) {
  const problems = [];
  for (const text of practiceTexts(page)) {
    const mine = runs(text);
    for (const g of graded) {
      for (const r of runs(g.text)) {
        if (mine.has(r)) { problems.push(`${page.id} shares "${r}" with graded ${g.where}`); break; }
      }
    }
  }
  return problems;
}

// ── 4. outbound links ────────────────────────────────────────────────────────

function linkProblems(page, html) {
  const allowed = new Set((page.videos || []).map(v => v.url));
  const problems = [];
  // <a> only: the <link> tags are the brand fonts every eBook page loads.
  for (const m of html.matchAll(/<a\b[^>]*\bhref="(https?:[^"]+)"/g)) {
    const href = m[1].replace(/&amp;/g, '&');
    const host = new URL(href).hostname;
    if (!(host === 'collegeboard.org' || host.endsWith('.collegeboard.org')) && !allowed.has(href)) {
      problems.push(`${page.id || 'hub'}: outbound link to ${host}`);
    }
  }
  return problems;
}

// ── 5. page shell ────────────────────────────────────────────────────────────

const SKIP = '<a class="skip-link" href="#main-content">Skip to main content</a>';
function shellProblems(label, html) {
  const problems = [];
  if (!html.includes('<html lang="en">')) problems.push(`${label}: no <html lang="en">`);
  const afterBody = html.slice(html.indexOf('>', html.indexOf('<body')) + 1).trimStart();
  if (!afterBody.startsWith(SKIP)) problems.push(`${label}: skip link is not first in <body>`);
  if ((html.match(/<main /g) || []).length !== 1 || !html.includes('<main id="main-content"')) problems.push(`${label}: not exactly one <main id="main-content">`);
  if (html.indexOf('<footer') < html.indexOf('</main>')) problems.push(`${label}: footer inside <main>`);
  if (/<script\b/i.test(html)) problems.push(`${label}: loads a script`);
  return problems;
}

// ── 6. no em or en dashes in prose ───────────────────────────────────────────

function dashProblems(label, obj) {
  const problems = [];
  (function walk(v, at) {
    if (typeof v === 'string') { if (/[–—]/.test(v)) problems.push(`${label} ${at}`); }
    else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${at}[${i}]`));
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, `${at}.${k}`);
  })(obj, '');
  return problems;
}

// ── 7. practice sources are labeled ──────────────────────────────────────────

function labelProblems(page) {
  const problems = [];
  for (const m of page.models || []) {
    if (m.source && !/written for this guide/i.test(m.prompt)) problems.push(`${page.id}: model "${m.title}" source is not labeled as written for this guide`);
  }
  if (page.example && !/written for this guide/i.test(page.example.stimulus)) problems.push(`${page.id}: worked example stimulus is not labeled`);
  return problems;
}

// ── negative controls ────────────────────────────────────────────────────────

console.log('\nNegative controls: each check can fail\n');
const dbq = PAGES.find(p => p.id === 'document-based');
const dbqHtml = read(dbq.outputFile);
const graded = gradedPrompts();

check('control: a retyped rubric criterion is caught',
  rubricProblems(dbq, dbqHtml.replace(esc(CED.dbqRubric[0].criterion), 'Has a thesis.')).length > 0);
check('control: a wrong total is caught',
  rubricProblems(dbq, dbqHtml.replace('out of <strong>7 points</strong>', 'out of <strong>8 points</strong>')).length > 0);
check('control: a move that drifted from writing-moves.js is caught',
  moveProblems(dbq, dbqHtml.replace(MOVES.thesis.steps[0], 'Write a thesis.')).length > 0);
check('control: a model copied from a graded prompt is caught',
  graded.length > 0 && overlapProblems({ id: 'x', models: [{ prompt: graded[0].text, parts: [] }] }, graded).length > 0,
  graded.length ? `against ${graded[0].where}` : 'no graded prompts found');
check('control: a link off collegeboard.org is caught',
  linkProblems({ id: 'x' }, '<a href="https://example.com/samples">x</a>').length === 1);
check('control: a lookalike host is caught',
  linkProblems({ id: 'x' }, '<a href="https://collegeboard.org.example.com/">x</a>').length === 1);
check('control: a skip link that is not first is caught',
  shellProblems('x', dbqHtml.replace(SKIP, '').replace('</header>', `</header>\n${SKIP}`)).length > 0);
check('control: a script tag is caught',
  shellProblems('x', dbqHtml.replace('</body>', '<script src="x.js"></script></body>')).length > 0);
check('control: an em dash in a sentence is caught',
  dashProblems('x', { intro: ['One thing — another.'] }).length === 1);
check('control: an unlabeled practice source is caught',
  labelProblems({ id: 'x', models: [{ title: 't', prompt: 'A passage:', source: 'text', parts: [] }] }).length === 1);

// ── the real guide ───────────────────────────────────────────────────────────

console.log('\nThe AP Exam Guide\n');
check(`found ${graded.length} graded prompts to compare against`, graded.length > 50);

const all = { rubric: [], moves: [], overlap: [], links: [], shell: [], dash: [], label: [] };
for (const page of PAGES) {
  const html = read(page.outputFile);
  all.rubric.push(...rubricProblems(page, html));
  all.moves.push(...moveProblems(page, html));
  all.overlap.push(...overlapProblems(page, graded));
  all.links.push(...linkProblems(page, html));
  all.shell.push(...shellProblems(page.id, html));
  all.dash.push(...dashProblems(page.id, page));
  all.label.push(...labelProblems(page));
}
const hubHtml = read(HUB.outputFile);
all.links.push(...linkProblems({ id: 'hub' }, hubHtml));
all.shell.push(...shellProblems('hub', hubHtml));
all.dash.push(...dashProblems('hub', HUB));

check('every rubric row is the CED’s wording, points and decision rules, and every total is the CED’s', all.rubric.length === 0, all.rubric.join('; '));
check('every short-answer total is the CED’s points per part times three',
  totalPoints(PAGES.find(p => p.id === 'short-answer')) === 3 * CED.shortAnswerNotes.pointsPerPart);
check('every move on the guide is the writing-moves.js text', all.moves.length === 0, all.moves.join('; '));
check(`no practice prompt or model shares ${RUN} words in a row with a graded prompt`, all.overlap.length === 0, all.overlap.join('; '));
check('outbound links go only to collegeboard.org or a declared clip', all.links.length === 0, all.links.join('; '));
check('every page keeps the accessibility shell and loads no script', all.shell.length === 0, all.shell.join('; '));
check('no content module puts an em or en dash in a sentence', all.dash.length === 0, all.dash.join('; '));
check('every practice source is labeled as written for this guide', all.label.length === 0, all.label.join('; '));

const unlinked = PAGES.filter(p => !hubHtml.includes(`href="${path.basename(p.outputFile)}"`)).map(p => p.id);
check('the hub links every page hub.js declares', unlinked.length === 0, unlinked.join(', '));
check('the front door links the hub', read('index.html').includes(`href="${HUB.outputFile}"`));
const hubless = Array.from({ length: 9 }, (_, i) => `unit-${i + 1}/index.html`)
  .filter(f => !read(f).includes('href="../ap-guide/index.html"'));
check('every unit hub links the guide', hubless.length === 0, hubless.join(', '));

// ── 8. the teacher decks ─────────────────────────────────────────────────────
// Same rules as Jeff's other decks (teaching-os-architecture.test.js): every
// slide has MUST LAND keys of ten words or fewer, the cockpit shows them on
// top with LAND in a drop-down, and the run of show points at the right slide.
// Plus: Teacher Preflight is first, and the command center links every deck.

const { deckFiles } = require('../lib/ap-guide-deck');
const KEY_MAX_WORDS = 10;
function deckProblems(T) {
  const out = [];
  T.slides.forEach((sl, n) => {
    const k = sl.notes && sl.notes.keys;
    if (!Array.isArray(k) || !k.length) out.push(`slide ${n + 1} has no keys`);
    else for (const x of k) if (String(x).trim().split(/\s+/).length > KEY_MAX_WORDS) out.push(`slide ${n + 1}: "${x}" is not a short key`);
  });
  if (!T.slides.length || T.slides[0].phase !== 'preflight') out.push('first slide is not Teacher Preflight');
  if (!T.flow.every(f => T.slides[f.slide - 1] && T.slides[f.slide - 1].phase === f.id)) out.push('run of show points at the wrong slide');
  if (new Set(T.slides.map(x => x.phase)).size !== T.slides.length) out.push('two slides share a phase id');
  return out;
}
function loadDeck(rel) {
  const box = { window: {} };
  vm.runInNewContext(read(rel), box, { filename: rel });
  return box.window.BEHISTORICAL_TEACHING;
}
const keyPage = src => /n\.keys/.test(src) && /MUST LAND/.test(src) && /land-detail/.test(src);

console.log('\nTeacher decks\n');
check('control: a slide with no keys is caught', deckProblems({ slides: [{ phase: 'preflight', notes: {} }], flow: [] }).length === 1);
check('control: a sentence-length key is caught',
  deckProblems({ slides: [{ phase: 'preflight', notes: { keys: ['This key has grown back into a full sentence of eleven words or more'] } }], flow: [] }).length === 1);
check('control: a run of show pointing at the wrong slide is caught',
  deckProblems({ slides: [{ phase: 'preflight', notes: { keys: ['a'] } }], flow: [{ id: 'other', slide: 1 }] }).length === 1);

const teacherIndex = read('teacher/index.html');
for (const page of PAGES) {
  const f = deckFiles(page);
  const T = loadDeck(`teacher/data/${f.data}`);
  const problems = deckProblems(T);
  check(`${page.id} deck: keys, preflight first, run of show`, problems.length === 0, problems.slice(0, 3).join('; ') || `${T.slides.length} slides`);
  check(`${page.id} deck: cockpit shows keys on top and LAND in a drop-down, and loads its own data`,
    keyPage(read(`teacher/${f.html}`)) && read(`teacher/${f.html}`).includes(`src="data/${f.data}"`));
  check(`${page.id} deck: the teacher command center links it`, teacherIndex.includes(`href="${f.html}"`));
}

console.log(failed ? `\n${failed} check(s) failed.` : '\nAll AP Exam Guide checks passed.');
process.exit(failed ? 1 : 0);
