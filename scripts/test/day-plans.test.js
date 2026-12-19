#!/usr/bin/env node
'use strict';

/*
 * Paired-day plans (scripts/lib/day-plans.js, built into teacher/day-plans.html).
 *
 * A plan that is wrong still renders: a Silver plan that quietly cuts the
 * students' writing time, a Work Time that forgets the Primary Source, an
 * opener pointing at a slide the deck no longer has, or a plan for a day the
 * schedule moved. So every rule in planProblems is run against a plan broken
 * in exactly that way first, then against the real plans. The page must be
 * reachable from the command center and from nowhere a student goes.
 */

const fs = require('fs');
const path = require('path');
const { planProblems, context, DAY_PLANS, OUT } = require('../build-day-plans');

const ROOT = path.resolve(__dirname, '..', '..');
let failed = 0;
function check(name, pass, detail = '') {
  console.log(`  ${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
  if (!pass) failed++;
}

console.log('\nPaired-day plans\n');
const ctx = context();
const clone = x => JSON.parse(JSON.stringify(x));
const base = DAY_PLANS[0];
const step = (p, c, a) => p.plans[c].steps.find(s => s.activity === a);

const controls = [
  ['a room whose steps do not fill its block', p => { step(p, 'silver', 'lecture').minutes += 3; }],
  ['Silver writing time cut below Green\'s', p => { step(p, 'silver', 'worktime').minutes -= 4; step(p, 'silver', 'lecture').minutes += 4; }],
  ['Silver reading time cut below Green\'s', p => { step(p, 'silver', 'first10').minutes -= 2; step(p, 'silver', 'lecture').minutes += 2; }],
  ['a room that drops an activity', p => { const s = p.plans.silver.steps; const r = s.findIndex(x => x.activity === 'retell'); step(p, 'silver', 'lecture').minutes += s[r].minutes; s.splice(r, 1); }],
  ['a Work Time that leaves out a required module', p => { step(p, 'green', 'worktime').label = 'Work Time: 05, 06, 10'; }],
  ['a plan for a day the schedule does not have', p => { p.days.green = '2027-01-04'; }],
  ['a plan whose lesson the schedule does not teach that day', p => { p.lesson.opensWith = '5.3'; }],
  ['an opener slide the deck does not have', p => { p.opener.slides[0].phase = 'no-such-slide'; }],
  ['a dash in the prose', p => { p.notes.push('Open the deck \u2014 then ask.'); }]
];
for (const [name, mutate] of controls) {
  const p = clone(base);
  mutate(p);
  const found = planProblems(p, ctx);
  check(`control: ${name} is refused`, found.length > 0, found[0] || 'accepted');
}
for (const plan of DAY_PLANS) {
  const problems = planProblems(plan, ctx);
  check(`${plan.id} plan agrees with the schedule, the decks and the block lengths`, problems.length === 0, problems.join('; '));
}

// Built, and reachable only by the teacher.
const page = path.join(ROOT, 'teacher', OUT);
check(`teacher/${OUT} exists`, fs.existsSync(page));
const index = fs.readFileSync(path.join(ROOT, 'teacher', 'index.html'), 'utf8');
check('the command center links the plans', index.includes(`href="${OUT}"`));
check('the Today panel carries each plan\'s dates', DAY_PLANS.every(p => Object.values(p.days).every(d => index.includes(`"${d}":{`))));
const studentDirs = ['unit-1', 'unit-2', 'unit-3', 'unit-4', 'unit-5', 'unit-6', 'unit-7', 'unit-8', 'unit-9', 'foundations', 'ebook', 'study-guides', 'ap-guide'];
const leaks = [];
for (const d of studentDirs.concat('.')) {
  const dir = path.join(ROOT, d);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.html')) continue;
    if (fs.readFileSync(path.join(dir, f), 'utf8').includes(OUT)) leaks.push(path.join(d, f));
  }
}
for (const f of ['assets/data/announcements.js', 'docs/canvas/calendar-events.md', 'docs/canvas/assignments.md']) {
  if (fs.readFileSync(path.join(ROOT, f), 'utf8').includes(OUT)) leaks.push(f);
}
check('no student page, board or Canvas file links the plans', leaks.length === 0, leaks.join(', '));

console.log(failed ? `\n  FAIL  ${failed} check(s) failed\n` : '\n  PASS  paired-day plans\n');
process.exit(failed ? 1 : 0);
