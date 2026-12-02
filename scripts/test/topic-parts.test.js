#!/usr/bin/env node
'use strict';

/* A topic taught over two class days (scripts/lib/topic-parts.js; Jeff,
 * 2026-12-01, Topic 5.2). The schedule marks each day with `part` and picks
 * that day's learning targets by number. Every failure here is silent on the
 * page: a board that drops a target, shows another day's, or a schedule with
 * a Day 2 and no Day 1, all build and look right.
 *
 * Checks the shared rules with negative controls, then the real schedule:
 * every split topic's days are numbered without a gap, the TODAY board shows
 * each day only its own targets and "Day N of M", and Canvas prints one event
 * per day and one assignment for the topic.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { partsOf, partLabel, pickNumbered, partProblems } = require('../lib/topic-parts');

const ROOT = path.resolve(__dirname, '..', '..');
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');
let failed = 0;
function check(name, pass, detail = '') {
  console.log(`  ${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
  if (!pass) failed++;
}

console.log('\nTopics taught over more than one class day\n');

// The rules, with controls that must fail.
const cal = [
  { date: '2026-01-05', cohort: 'green', topic: '9.9', part: 1 },
  { date: '2026-01-06', cohort: 'silver', topic: '9.9', part: 1 },
  { date: '2026-01-07', cohort: 'green', topic: '9.9', part: 2 },
  { date: '2026-01-08', cohort: 'silver', topic: '9.9', part: 2 },
  { date: '2026-01-09', cohort: 'green', topic: '9.8' }
];
check('a two-day topic has 2 parts; a one-day topic has 0', partsOf(cal, '9.9') === 2 && partsOf(cal, '9.8') === 0);
check('the label is "Day 2 of 2"', partLabel(cal[2], cal) === 'Day 2 of 2');
check('a one-day topic has no label', partLabel(cal[4], cal) === '');
check('a well-formed schedule has no part problems', partProblems(cal).length === 0, partProblems(cal).join('; '));
const gap = cal.filter(d => d.part !== 1);
check('control: a Day 2 with no Day 1 is refused', partProblems(gap).some(p => /no day is part 1/.test(p)));
const mixed = cal.map(d => Object.assign({}, d)); delete mixed[3].part;
check('control: a topic with some days unnumbered is refused', partProblems(mixed).some(p => /some days have a part/.test(p)));
const items = ['one', 'two', 'three'];
check('targets [3] picks the third', pickNumbered(items, [3]).join() === 'three');
check('no targets field keeps every target', pickNumbered(items, undefined).join() === 'one,two,three');
const said = [];
const picked = pickNumbered(items, [1, 4], m => said.push(m));
check('control: a target number with no target is reported, not dropped silently', picked.join() === 'one' && said.length === 1 && /target 4/.test(said[0]));

// The real schedule.
function load(rel, name) {
  const sandbox = { window: {} };
  const any = new Proxy(function () {}, { get: (t, p) => (p === 'then' ? undefined : any), set: () => true, apply: () => any, construct: () => any });
  sandbox.document = any; sandbox.location = any; sandbox.navigator = any;
  vm.createContext(sandbox);
  vm.runInContext(read(rel), sandbox, { filename: rel });
  return sandbox.window[name];
}
const schedule = load('assets/data/announcements-schedule.js', 'BEHISTORICAL_SCHEDULE');
const days = schedule.days || [];
const problems = partProblems(days);
check('the schedule\'s split topics are numbered with no gap', problems.length === 0, problems.join('; ') || 'ok');
const split = [...new Set(days.filter(d => d.part).map(d => d.topic))];
check('at least one topic is taught over two days (5.2, 2026-12-01)', split.includes('5.2'), split.join(', ') || 'none');

const board = load('assets/data/announcements.js', 'BEHISTORICAL_ANNOUNCEMENTS') || {};
const boardDays = board.days || [];
const events = read('docs/canvas/calendar-events.md');
const assignments = read('docs/canvas/assignments.md');
for (const topic of split) {
  const mine = days.filter(d => d.topic === topic);
  const n = partsOf(days, topic);
  for (const d of mine) {
    const b = boardDays.find(x => x.date === d.date && x.cohort === d.cohort);
    check(`${d.date} (${topic}) board says Day ${d.part} of ${n}`, !!b && new RegExp(`Day ${d.part} of ${n}$`).test(b.topic), b ? b.topic : 'no board day');
    if (b && Array.isArray(d.targets)) {
      check(`${d.date} (${topic}) board shows only targets ${d.targets.join(', ')}`, b.learningTargets.length === d.targets.length && b.successCriteria.length === d.targets.length,
        `${b.learningTargets.length} targets, ${b.successCriteria.length} criteria`);
    }
    if (b && Array.isArray(d.modules)) {
      check(`${d.date} (${topic}) board lists that day's modules`, b.modules.map(m => m.number).join() === d.modules.join(), b.modules.map(m => m.number).join());
    }
  }
  for (let k = 1; k <= n; k++) {
    check(`Canvas has an event for ${topic} Day ${k}`, events.includes(`\`APW - ${topic} Day ${k} - `));
  }
  const heads = assignments.split('\n').filter(l => new RegExp(`^## Topic ${topic.replace('.', '\\.')}[:,]`).test(l));
  check(`Canvas has one assignment for ${topic}, not one per day`, heads.length === 1 && !/Day \d/.test(heads[0] || ''), heads.join(' | ') || 'none');
}

console.log(failed ? `\n  ${failed} check(s) failed\n` : '\n  All topic-part checks passed.\n');
process.exit(failed ? 1 : 0);
