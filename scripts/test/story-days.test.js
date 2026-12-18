#!/usr/bin/env node
'use strict';

/**
 * The story-day pilot holds to the CED, to its own plan, and to the rules for a
 * student page.
 *
 *   node scripts/test/story-days.test.js
 *
 * Content: scripts/lib/story-day-content.js. Pages: scripts/build-story-days.js
 * writes stories/<slug>.html, stories/teacher-plan.html and
 * docs/canvas/story-days-pilot.md (its --check is in readings-reproducible and
 * builder-check). This test proves:
 *
 *   1. Every Key Concept a story section claims is a real Key Concept of a topic
 *      that day teaches, and every Key Concept of Topics 5.4 to 5.9 is taught by
 *      some section on some day (the CED rule in CLAUDE.md).
 *   2. Every Key Concept on a page is the CED's text, character for character.
 *   3. Each student page has exactly one submission form, with one box per part.
 *   4. Every regular plan fills the 90-minute block and every Wednesday plan the
 *      Wednesday block, and Day 3 protects at least 30 minutes, in both plans,
 *      for the individual continuity-and-change argument.
 *   5. Every Wednesday version keeps at least one part and drops at least one,
 *      and on a short-answer day both versions assess every topic of the day.
 *   6. No dash in a student page's own prose (quoted sources keep theirs), and
 *      no minute count anywhere a student reads.
 *   7. Every Go Deeper link lands on a file that exists, at an id that exists.
 *   8. Canvas names are ASCII, distinct, and match the student page and drafts.
 *   9. A day with a mini-lecture names slides that are really in its topic
 *      decks, and both of its plans give the mini-lecture time.
 *
 * Each check is a function that returns its problems, run once on the real
 * pilot and once on a damaged copy that it must catch (the negative controls).
 *
 * Offline and dependency-free, so it runs in the push gate.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const G = '\x1b[32m', R = '\x1b[31m', W = '\x1b[1m', X = '\x1b[0m';

const page = require('../lib/story-day-page');
const { DAYS, REGULAR_MINUTES, WEDNESDAY_MINUTES } = page;

let failed = 0;
function check(label, ok, detail) {
  if (ok) console.log(`  ${G}✓${X} ${label}`);
  else { failed++; console.log(`  ${R}✗${X} ${W}${label}${X}${detail ? `\n      ${detail}` : ''}`); }
}
const clone = (o) => JSON.parse(JSON.stringify(o));
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const studentFile = (day) => `stories/${page.pageFile(day)}`;

function decode(s) {
  return s.replace(/&nbsp;/g, ' ').replace(/&middot;/g, '·').replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}
function visibleText(html) {
  return decode(html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<head[\s\S]*?<\/head>/, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
}

// ── 1. Key Concepts: real, and all taught ────────────────────────────────────

function kcClaimProblems(days) {
  const out = [];
  for (const day of days) {
    const allowed = new Map();
    for (const t of day.topics) for (const kc of page.cedTopic(t).keyConcepts) allowed.set(kc.code, t);
    for (const [t, codes] of Object.entries(day.alsoTeaches || {})) {
      for (const code of codes) {
        if (!page.cedTopic(t).keyConcepts.some((k) => k.code === code)) out.push(`Day ${day.number}: alsoTeaches ${code} is not a Key Concept of ${t}`);
        allowed.set(code, t);
      }
    }
    for (const s of day.story) {
      for (const code of s.kcs || []) {
        if (!allowed.has(code)) out.push(`Day ${day.number}, section "${s.id}": ${code} is not a Key Concept of any topic this day teaches`);
      }
    }
  }
  return out;
}

const CORE_TOPICS = ['5.4', '5.5', '5.6', '5.7', '5.8', '5.9'];
function coverageProblems(days) {
  const out = [];
  for (const topic of CORE_TOPICS) {
    for (const kc of page.cedTopic(topic).keyConcepts) {
      const taught = days.some((d) => {
        const owns = d.topics.includes(topic) || ((d.alsoTeaches || {})[topic] || []).includes(kc.code);
        return owns && d.story.some((s) => (s.kcs || []).includes(kc.code));
      });
      if (!taught) out.push(`${kc.code} (Topic ${topic}) is taught by no story section on any day`);
    }
  }
  return out;
}

// ── 2. Key Concept text is the CED's ─────────────────────────────────────────

function verbatimProblems(day, studentHtml, teacherHtml) {
  const out = [];
  const st = decode(studentHtml), tt = decode(teacherHtml);
  for (const kc of page.dayKeyConcepts(day)) {
    if (!tt.includes(kc.text)) out.push(`teacher plan, Day ${day.number}: ${kc.code} is not the CED's text`);
    const onStudent = !kc.taughtOn && kc.sections.length;
    if (onStudent && !st.includes(kc.text)) out.push(`${studentFile(day)}: ${kc.code} is not the CED's text`);
    if (!onStudent && st.includes(kc.text)) out.push(`${studentFile(day)}: ${kc.code} appears though today's story does not teach it`);
  }
  return out;
}

// ── 3. One submission ────────────────────────────────────────────────────────

function submissionProblems(day, html) {
  const out = [];
  const forms = (html.match(/<form\b/g) || []).length;
  if (forms !== 1) out.push(`${studentFile(day)}: ${forms} forms, expected exactly 1`);
  const boxes = (html.match(/<textarea\b/g) || []).length;
  if (boxes !== day.response.parts.length) out.push(`${studentFile(day)}: ${boxes} answer boxes for ${day.response.parts.length} parts`);
  if ((html.match(/id="sd-copy"/g) || []).length !== 1) out.push(`${studentFile(day)}: needs exactly one copy button`);
  return out;
}

// ── 4. Plans ─────────────────────────────────────────────────────────────────

const sum = (rows) => rows.reduce((n, r) => n + r.minutes, 0);
function planProblems(days) {
  const out = [];
  for (const day of days) {
    if (sum(day.plan.regular) !== REGULAR_MINUTES) out.push(`Day ${day.number}: regular plan is ${sum(day.plan.regular)} minutes, not ${REGULAR_MINUTES}`);
    if (sum(day.plan.wednesday) !== WEDNESDAY_MINUTES) out.push(`Day ${day.number}: Wednesday plan is ${sum(day.plan.wednesday)} minutes, not ${WEDNESDAY_MINUTES}`);
    for (const r of [...day.plan.regular, ...day.plan.wednesday]) {
      if (!(r.minutes > 0) || !r.label || !r.detail) out.push(`Day ${day.number}: a plan row needs minutes, a label and a detail`);
    }
  }
  return out;
}

function protectedArgumentProblems(days) {
  const out = [];
  const argDays = days.filter((d) => d.response.kind === 'argument');
  if (argDays.length !== 1 || argDays[0].number !== 3) out.push('the continuity-and-change argument must be Day 3\'s submission');
  for (const day of argDays) {
    for (const which of ['regular', 'wednesday']) {
      const prot = day.plan[which].filter((r) => r.protected).reduce((n, r) => n + r.minutes, 0);
      if (prot < 30) out.push(`Day ${day.number} ${which} plan protects ${prot} minutes for the argument, fewer than 30`);
    }
  }
  return out;
}

// ── 5. Wednesday versions ────────────────────────────────────────────────────

function wednesdayProblems(days) {
  const out = [];
  for (const day of days) {
    const n = page.wednesdayParts(day).length;
    if (n < 1) out.push(`Day ${day.number}: the Wednesday version has no parts`);
    if (n === day.response.parts.length) out.push(`Day ${day.number}: the Wednesday version is no shorter than the regular one`);
  }
  return out;
}

// Each short-answer part names the topic it assesses. Both versions of the
// submission must assess every topic the day teaches; the argument (Day 3)
// draws on all of its topics at once, so it is exempt.
function topicAssessmentProblems(days) {
  const out = [];
  for (const day of days) {
    if (day.response.kind !== 'saq') continue;
    for (const [which, parts] of [['regular', day.response.parts], ['Wednesday', page.wednesdayParts(day)]]) {
      for (const t of day.topics) {
        if (!parts.some((p) => p.topic === t)) out.push(`Day ${day.number}: the ${which} submission assesses nothing from Topic ${t}`);
      }
    }
  }
  return out;
}

// ── 6. Prose rules ───────────────────────────────────────────────────────────

const DASH = /[\u2013\u2014]/;
function dashProblems(day, html) {
  // A quoted source keeps its own punctuation, so blockquotes are left out.
  const text = visibleText(html.replace(/<blockquote[\s\S]*?<\/blockquote>/g, ' '));
  const m = text.match(new RegExp(`.{0,40}${DASH.source}.{0,40}`));
  return m ? [`${studentFile(day)}: a dash in the page's own prose: "${m[0]}"`] : [];
}

const MINUTES = /\b\d+\s*(?:-|to)?\s*\d*\s*(?:minutes?|mins?)\b/i;
function minuteProblems(day, html) {
  const m = visibleText(html).match(MINUTES);
  return m ? [`${studentFile(day)}: a minute count a student can read: "${m[0]}"`] : [];
}

// ── 7. Go Deeper links ───────────────────────────────────────────────────────

function linkProblems(day) {
  const out = [];
  for (const g of day.goDeeper) {
    const [file, anchor] = g.href.split('#');
    const abs = path.resolve(ROOT, 'stories', file);
    if (!fs.existsSync(abs)) { out.push(`Day ${day.number}: ${g.href} names a file that does not exist`); continue; }
    if (anchor && !new RegExp(`id=["']${anchor}["']`).test(fs.readFileSync(abs, 'utf8'))) out.push(`Day ${day.number}: ${g.href} names an id that is not on the page`);
  }
  return out;
}

// ── 8. Canvas names ──────────────────────────────────────────────────────────

function canvasProblems(days, drafts) {
  const out = [];
  const names = days.map((d) => d.canvasName);
  if (new Set(names).size !== names.length) out.push('two story days share a Canvas name');
  for (const day of days) {
    if (!/^[\x20-\x7e]+$/.test(day.canvasName)) out.push(`Day ${day.number}: Canvas name "${day.canvasName}" is not plain ASCII`);
    if (!drafts.includes(`\`${day.canvasName}\``)) out.push(`Day ${day.number}: the Canvas drafts do not propose "${day.canvasName}"`);
  }
  return out;
}

// ── 9. Mini-lecture ─────────────────────────────────────────────────────────

// The deck's slides live in teacher/data/topic-N-N-teaching*.js; a slide's
// title must appear there as written, so a renamed or removed slide fails.
function miniLectureProblems(day) {
  const m = day.miniLecture;
  if (!m) return [];
  const out = [];
  for (const x of m.slides) {
    const id = x.topic.replace('.', '-');
    if (!fs.existsSync(path.join(ROOT, 'teacher', `present-topic-${id}.html`))) { out.push(`Day ${day.number}: there is no Topic ${x.topic} deck`); continue; }
    const data = fs.readdirSync(path.join(ROOT, 'teacher', 'data')).filter((f) => f.startsWith(`topic-${id}-teaching`))
      .map((f) => fs.readFileSync(path.join(ROOT, 'teacher', 'data', f), 'utf8')).join('\n');
    const js = JSON.stringify(x.title).slice(1, -1);
    if (!data.includes(x.title) && !data.includes(js) && !data.includes(x.title.replace(/'/g, "\\'"))) out.push(`Day ${day.number}: the Topic ${x.topic} deck has no slide titled "${x.title}"`);
  }
  if (!m.slides.some((x) => x.short)) out.push(`Day ${day.number}: the Wednesday mini-lecture has no slides`);
  for (const which of ['regular', 'wednesday']) {
    if (!day.plan[which].some((r) => r.label === 'Mini-lecture')) out.push(`Day ${day.number}: the ${which} plan has no Mini-lecture row`);
  }
  return out;
}

// ── run ──────────────────────────────────────────────────────────────────────

function expectClean(label, problems) { check(label, problems.length === 0, problems.join('\n      ')); }
function expectCaught(label, problems) { check(`control: ${label}`, problems.length > 0, 'the damaged copy passed, so this check cannot fail'); }

console.log(`\n${W}Story days: the CED, the plan, and the student page rules${X}\n`);

const teacherHtml = read('stories/teacher-plan.html');
const drafts = read('docs/canvas/story-days-pilot.md');
const html = Object.fromEntries(DAYS.map((d) => [d.number, read(studentFile(d))]));

expectClean('every Key Concept a section claims belongs to a topic that day teaches', kcClaimProblems(DAYS));
{
  const bad = clone(DAYS); bad[0].story[0].kcs = ['KC-5.1.VI.A'];
  expectCaught('a section claiming another day\'s Key Concept is caught', kcClaimProblems(bad));
}

expectClean('every Key Concept of Topics 5.4 to 5.9 is taught on some day', coverageProblems(DAYS));
{
  const bad = clone(DAYS); for (const s of bad[1].story) s.kcs = (s.kcs || []).filter((c) => c !== 'KC-5.1.I.E');
  expectCaught('a Key Concept no section teaches is caught', coverageProblems(bad));
}

for (const day of DAYS) expectClean(`Day ${day.number}: every Key Concept on its pages is the CED's text`, verbatimProblems(day, html[day.number], teacherHtml));
{
  const kc = page.dayKeyConcepts(DAYS[0]).find((k) => k.sections.length);
  const damaged = html[1].replace(kc.text.slice(0, 30), kc.text.slice(0, 29) + 'x');
  if (damaged === html[1]) throw new Error('the Key Concept control changed nothing');
  expectCaught('a Key Concept one character off the CED is caught', verbatimProblems(DAYS[0], damaged, teacherHtml));
}
{
  const elsewhere = page.dayKeyConcepts(DAYS[2]).find((k) => k.taughtOn);
  check('Day 3 lists KC-5.1.V.B as taught on Day 1, not twice', elsewhere && elsewhere.code === 'KC-5.1.V.B' && elsewhere.taughtOn === 1);
  const damaged = html[3].replace('</main>', `<p>${elsewhere.text}</p></main>`);
  expectCaught('a Key Concept taught on another day, shown again, is caught', verbatimProblems(DAYS[2], damaged, teacherHtml));
}

for (const day of DAYS) expectClean(`Day ${day.number}: one submission form, one box per part, one copy button`, submissionProblems(day, html[day.number]));
expectCaught('a second form is caught', submissionProblems(DAYS[0], html[1].replace('</main>', '<form></form></main>')));

expectClean(`every plan fills its block (${REGULAR_MINUTES} regular, ${WEDNESDAY_MINUTES} Wednesday)`, planProblems(DAYS));
{
  const bad = clone(DAYS); bad[1].plan.wednesday[0].minutes += 5;
  expectCaught('a plan that overruns its block is caught', planProblems(bad));
}

expectClean('Day 3 protects at least 30 minutes for the argument in both plans', protectedArgumentProblems(DAYS));
{
  const bad = clone(DAYS); for (const r of bad[2].plan.wednesday) r.protected = false;
  expectCaught('a Wednesday plan with no protected writing time is caught', protectedArgumentProblems(bad));
}

expectClean('every Wednesday version keeps at least one part and drops at least one', wednesdayProblems(DAYS));
{
  const bad = clone(DAYS); for (const p of bad[0].response.parts) p.wednesday = false;
  expectCaught('a Wednesday version with no parts is caught', wednesdayProblems(bad));
}

expectClean('each short-answer day assesses every one of its topics, in both versions', topicAssessmentProblems(DAYS));
{
  const bad = clone(DAYS); bad[0].response.parts.find((p) => p.topic === '5.4').wednesday = false;
  expectCaught('a Wednesday version that drops a topic is caught', topicAssessmentProblems(bad));
}

for (const day of DAYS) {
  expectClean(`Day ${day.number}: no dash in the page's own prose`, dashProblems(day, html[day.number]));
  expectClean(`Day ${day.number}: no minute count a student can read`, minuteProblems(day, html[day.number]));
}
expectCaught('a dash in prose is caught', dashProblems(DAYS[0], html[1].replace('</main>', '<p>Steam \u2014 and coal</p></main>')));
check('control: a dash inside a quoted source is allowed', dashProblems(DAYS[0], html[1].replace('</main>', '<blockquote><p>Steam \u2014 and coal</p></blockquote></main>')).length === 0);
expectCaught('a minute count is caught', minuteProblems(DAYS[0], html[1].replace('</main>', '<p>Read for 15 minutes.</p></main>')));

for (const day of DAYS) expectClean(`Day ${day.number}: every Go Deeper link lands`, linkProblems(day));
{
  const bad = clone(DAYS[0]); bad.goDeeper.push({ text: 'x', href: '../ebook/unit-5.html#no-such-section' });
  expectCaught('a link to a missing id is caught', linkProblems(bad));
}

expectClean('Canvas names are ASCII, distinct, and in the drafts', canvasProblems(DAYS, drafts));
{
  const bad = clone(DAYS); bad[0].canvasName = '5.4 and 5.6 \u2013 Building';
  expectCaught('a Canvas name with a non-ASCII dash is caught', canvasProblems(bad, drafts));
}
for (const day of DAYS) check(`Day ${day.number}: the student page names its Canvas assignment`, html[day.number].includes(`<b>${day.canvasName}</b>`));

check('Day 1 has a mini-lecture', Boolean(DAYS[0].miniLecture));
for (const day of DAYS) expectClean(`Day ${day.number}: every mini-lecture slide is in its deck, and both plans give it time`, miniLectureProblems(day));
{
  const bad = clone(DAYS[0]); bad.miniLecture.slides[0].title = 'A slide that is not in the deck.';
  expectCaught('a mini-lecture slide missing from its deck is caught', miniLectureProblems(bad));
  const bad2 = clone(DAYS[0]); bad2.plan.wednesday = bad2.plan.wednesday.filter((r) => r.label !== 'Mini-lecture');
  expectCaught('a plan with no time for the mini-lecture is caught', miniLectureProblems(bad2));
}

console.log(`\n${'─'.repeat(60)}`);
if (failed) {
  console.log(`${R}${W}${failed} check(s) failed.${X}`);
  process.exit(1);
}
console.log(`${G}${W}The story-day pilot matches the CED, fills its blocks, and keeps the student page rules.${X}`);
