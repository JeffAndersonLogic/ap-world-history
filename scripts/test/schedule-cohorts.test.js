#!/usr/bin/env node
'use strict';
/* =========================================================
   THE ALTERNATING BLOCK CONTRACT

   Green and Silver are different students. A topic is taught
   twice, to two rooms, and homework assigned to one cohort is
   due at THAT cohort's next meeting, which is two school days
   later, not tomorrow.

   Every failure this file checks for is silent. The old schedule
   posted one homework entry per topic pair on the last day of the
   pair, which reads perfectly on the page and meant Green went
   into Topic 1.2 with no reading assigned while Silver's said due
   Friday, a day Silver is never in the building. Nothing was red.
   The board rendered, the events pasted, and one room in two had
   the wrong date.

   So: the generated files must still match their sources, every
   day must name a cohort, cohorts must alternate, and every due
   date must be the assigning cohort's own next meeting.
   ========================================================= */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');
const { dayDisplay } = require('../lib/combined-lessons');

const ROOT = path.resolve(__dirname, '..', '..');
let failures = 0;
let checks = 0;

function ok(msg) { checks++; console.log('  ok   ' + msg); }
function fail(msg) { checks++; failures++; console.log('  FAIL ' + msg); }

function load(file, globalName) {
  const sandbox = { window: {} };
  const any = new Proxy(function () {}, {
    get: (t, p) => (p === 'then' ? undefined : any),
    set: () => true, apply: () => any, construct: () => any
  });
  sandbox.document = any; sandbox.location = any; sandbox.navigator = any;
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: path.basename(file) });
  return sandbox.window[globalName];
}

/* ---- 1. the generated files still match their sources ---- */
for (const [script, label] of [
  ['scripts/build-announcements.js', 'assets/data/announcements.js'],
  ['scripts/build-canvas-events.js', 'docs/canvas/calendar-events and assignments, .md and .html']
]) {
  try {
    execFileSync('node', [path.join(ROOT, script), '--check'], { cwd: ROOT, stdio: 'pipe' });
    ok(`${label} matches its sources`);
  } catch (err) {
    fail(`${label} is out of date. Run: node ${script}`);
  }
}

/* ---- 2. the schedule itself ---- */
const schedule = load(path.join(ROOT, 'assets', 'data', 'announcements-schedule.js'),
  'BEHISTORICAL_SCHEDULE');
const days = (schedule.days || []).filter((d) => d && d.date)
  .slice().sort((a, b) => String(a.date).localeCompare(String(b.date)));

const VALID = ['green', 'silver'];
const missing = days.filter((d) => !VALID.includes(String(d.cohort || '').toLowerCase()));
if (missing.length) {
  fail(`${missing.length} day(s) with no valid cohort: ` +
    missing.map((d) => d.date).join(', '));
} else {
  ok(`all ${days.length} class days name a cohort`);
}

// School days alternate. Two of the same in a row puts a whole block in front
// of the wrong room, and the page it renders looks completely normal.
// The one exception is a repeat the school made on purpose (finals week, when
// PowerSchool forced two Silver days in a row), and it has to say so on the
// day itself in `repeatsCohort`. A reason on a day that alternates normally
// is stale and fails too, so the exception cannot outlive the repeat.
const runs = [];
const excused = [];
const staleExcuse = [];
for (let i = 1; i < days.length; i++) {
  const repeat = days[i].cohort && days[i].cohort === days[i - 1].cohort;
  const reason = String(days[i].repeatsCohort || '').trim();
  if (repeat && reason) excused.push(days[i].date);
  else if (repeat) runs.push(`${days[i - 1].date} and ${days[i].date} are both ${days[i].cohort}`);
  else if (days[i].repeatsCohort !== undefined) staleExcuse.push(days[i].date);
}
if (days.length && days[0].repeatsCohort !== undefined) staleExcuse.push(days[0].date);
if (runs.length) fail('cohorts do not alternate: ' + runs.join('; '));
else ok('cohorts alternate across every consecutive pair of school days' +
  (excused.length ? ` (school-made repeats, each with a reason: ${excused.join(', ')})` : ''));
if (staleExcuse.length) fail('repeatsCohort on a day that does not repeat its cohort: ' + staleExcuse.join(', '));
else ok('every repeatsCohort reason sits on a day that really repeats');

// Every topic is taught to both cohorts, or it is taught to half the course.
const byTopic = new Map();
for (const d of days) {
  const key = d.topic || d.topicTitle;
  if (!key) continue;
  if (!byTopic.has(key)) byTopic.set(key, new Set());
  byTopic.get(key).add(d.cohort);
}
const halfTaught = [...byTopic.entries()].filter(([, set]) => set.size < 2);
if (halfTaught.length) {
  fail('taught to one cohort only: ' + halfTaught.map(([k]) => k).join(', '));
} else {
  ok(`all ${byTopic.size} topics are scheduled for both cohorts`);
}

/* ---- 3. every due date is the assigning cohort's next meeting ---- */
const announcements = load(path.join(ROOT, 'assets', 'data', 'announcements.js'),
  'BEHISTORICAL_ANNOUNCEMENTS');

function nextMeeting(date, cohort) {
  for (const d of days) {
    if (d.cohort === cohort && String(d.date) > String(date)) return d.date;
  }
  return '';
}

const wrong = [];
const undated = [];
for (const day of announcements.days || []) {
  if (!day.homework || !day.homework.length) continue;
  const expected = nextMeeting(day.date, day.cohort);
  const scheduled = (schedule.days || []).find((d) => d.date === day.date);
  if (scheduled && scheduled.homeworkDue) continue;   // an explicit override
  if (!expected) { undated.push(day.date); continue; }
  if (day.dueDate !== expected) {
    wrong.push(`${day.date} (${day.cohort}) due ${day.dueDate || 'nothing'}, expected ${expected}`);
  }
}
if (wrong.length) fail('homework due on a day its cohort is not in the building: ' + wrong.join('; '));
else ok('every derived due date is that cohort\'s own next meeting');

if (undated.length) {
  console.log('  note homework with no later meeting in the schedule: ' + undated.join(', '));
}

/* An override that says what the derivation would say anyway is a stale
   override waiting to happen: the next schedule change moves the derived date
   and leaves the typed one behind. It is allowed only while it says something
   the schedule cannot, such as a due date at a meeting not added yet.
   Written 2026-12-19; the four Semester 1 overrides older than the rule (the
   Eras 2 Exam and the Unit 3 Quiz) are left as the records they are, the same
   way ced-source.test.js grandfathers drafts older than its rule. */
const OVERRIDE_RULE_DATE = '2026-12-19';
const WEEKDAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December'];
function longDateOf(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
  if (!m) return '';
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12);
  return WEEKDAY_NAMES[d.getDay()] + ', ' + MONTH_NAMES[d.getMonth()] + ' ' + d.getDate();
}
function redundantOverrides(list) {
  const sorted = list.filter((d) => d && d.date).slice().sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const out = [];
  for (const d of sorted) {
    if (!d.homeworkDue || String(d.date) < OVERRIDE_RULE_DATE) continue;
    const next = sorted.find((x) => x.cohort === d.cohort && String(x.date) > String(d.date));
    if (next && longDateOf(next.date) === d.homeworkDue) {
      out.push(`${d.date}: homeworkDue '${d.homeworkDue}' is now the derived date; delete the override`);
    }
  }
  return out;
}
{
  const control = [
    { date: '2027-01-05', cohort: 'green', homeworkDue: 'Thursday, January 7' },
    { date: '2027-01-06', cohort: 'silver' },
    { date: '2027-01-07', cohort: 'green' }
  ];
  if (redundantOverrides(control).length !== 1) fail('control: an override equal to the derived date was not caught');
  else if (redundantOverrides(control.slice(0, 2)).length !== 0) fail('control: an override with no later meeting was refused');
  const stale = redundantOverrides(days);
  if (stale.length) fail(stale.join('; '));
  else ok('no homeworkDue override repeats the date the schedule already derives (control caught one)');
}

/* A day that opens with a check on another topic (`opensWith`, Day 1 of the
   January 2027 pilot) names that topic on the board and in Canvas. Both rooms
   get the same lesson, so both must open the same way. */
{
  const opens = new Map();
  for (const d of days) {
    const topic = String(d.topic || '').trim();
    if (!topic) continue;
    const key = d.part ? `${topic}|${d.part}` : topic;
    const val = [].concat(d.opensWith || []).join(',');
    if (!opens.has(key)) opens.set(key, new Set());
    opens.get(key).add(val);
  }
  const split = [...opens].filter(([, v]) => v.size > 1).map(([k]) => k);
  if (split.length) fail('a topic opens with a different check in the two rooms: ' + split.join(', '));
  else ok('every topic opens the same way in both rooms');
}

/* ---- 4. readings are structured, not packed into a sentence ---- */
// A reading written as one long string still renders, and still reads as one
// line a student skims. The bullets are the point.
const packed = [];
for (const day of announcements.days || []) {
  for (const h of day.homework || []) {
    if (h.kind === 'reading' && !(h.items && h.items.length)) {
      packed.push(day.date);
    }
  }
}
if (packed.length) fail('reading assignments with no sections to bullet: ' + packed.join(', '));
else ok('every reading assignment carries its sections as separate items');

/* ---- 5. the board and the Canvas events agree ---- */
// Canvas creates one event per topic and splits the dates with its own
// Assign to feature, so the generator prints one row per section under each
// event. That row is the join between what the projector says tonight and
// what a student sees in Canvas, and the two disagreeing is silent on both.
const events = fs.readFileSync(path.join(ROOT, 'docs', 'canvas', 'calendar-events.md'), 'utf8');

const COHORT_LABEL = { green: 'Green Day', silver: 'Silver Day' };
const WEEKDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December'];
function longDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
  if (!m) return '';
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0);
  return `${WEEKDAY[d.getDay()]}, ${MONTH[d.getMonth()]} ${d.getDate()}`;
}

// A day with `canvasEventIn` has its event in another file, split by class
// period. The join for it is weaker but still real: that file must exist and
// name the day's date, or the board is pointing at an event nobody wrote.
const elsewhereMissing = [];
let elsewhereCount = 0;
for (const d of days) {
  if (!d.canvasEventIn) continue;
  elsewhereCount++;
  const file = path.join(ROOT, String(d.canvasEventIn));
  if (!fs.existsSync(file)) { elsewhereMissing.push(`${d.date}: ${d.canvasEventIn} does not exist`); continue; }
  if (!fs.readFileSync(file, 'utf8').includes(longDate(d.date))) {
    elsewhereMissing.push(`${d.date}: ${d.canvasEventIn} never names ${longDate(d.date)}`);
  }
  if (!events.includes(`${longDate(d.date)}, ${COHORT_LABEL[d.cohort]}:`)) {
    elsewhereMissing.push(`${d.date}: calendar-events.md does not list it as built elsewhere`);
  }
}
if (elsewhereMissing.length) fail(elsewhereMissing.join('; '));
else if (elsewhereCount) ok(`all ${elsewhereCount} days with an event in another file are named there and listed`);

const mismatched = [];
for (const day of announcements.days || []) {
  if (!day.homework || !day.homework.length) continue;
  const sched = days.find((d) => d.date === day.date);
  if (sched && sched.canvasEventIn) continue;   // checked above
  const label = COHORT_LABEL[day.cohort];
  const taught = longDate(day.date);
  // The last day on the schedule has no later meeting to derive a due date
  // from, and none is invented: Canvas prints "no later meeting" (Day 3 of the
  // January 2027 pilot, before Day 4's dates were set).
  const due = day.homeworkDue || (undated.includes(day.date) ? 'no later meeting' : day.homeworkDue);
  const wanted = `| ${label} | ${taught} | ${due} |`;
  if (!events.includes(wanted)) {
    mismatched.push(`${day.date}: no Canvas Assign to row "${wanted.trim()}"`);
  }
}
if (mismatched.length) fail(mismatched.join('; '));
else ok('every board due date has a matching Canvas Assign to row for its section');

/* ---- 6. one Canvas event per topic, not one per cohort ---- */
// Canvas has one event and one assignment for the whole course. Two events
// for one topic would be two objects where the course has one, two places
// for the text to drift, and a student in the wrong one reading the wrong
// date. A per-cohort heading is what that regression would look like.
const headings = events.match(/^## .*$/gm) || [];
const perCohort = headings.filter((h) => /Green Day|Silver Day/.test(h));
if (perCohort.length) {
  fail('Canvas events are split per cohort: ' + perCohort.join(', '));
} else {
  // Section headings that introduce a group of events rather than naming one.
  const STRUCTURAL = ['## Green and Silver', '## How to paste one of these', '## Quizzes and Exams'];
  const eventHeadings = headings.filter((h) => !STRUCTURAL.includes(h.trim()));
  ok(`${eventHeadings.length} Canvas events, one per topic, none split by cohort`);
}

// Every topic's event must carry a row for both sections, or one room is
// pasting an event that never names its own date.
const topicHeadings = headings.filter((h) => !/^## (Green and Silver|How to paste)/.test(h));
const missingRows = [];
for (const h of topicHeadings) {
  const block = events.slice(events.indexOf(h), events.indexOf('```html', events.indexOf(h)));
  for (const label of Object.values(COHORT_LABEL)) {
    if (!block.includes(`| ${label} |`)) missingRows.push(`${h.slice(3)} has no ${label} row`);
  }
}
if (missingRows.length) fail(missingRows.join('; '));
else ok('every event names both sections in its Assign to table');

/* ---- 8. the required module list, board against Canvas assignment ----

   A topic runs ten module cards and its assignment collects a subset. That
   subset is the `modules` field on the schedule day, and it is read by two
   generators: the announcements board prints it on the wall as "Today's
   Required Modules", and the Canvas assignment prints it as DO THESE N.

   The failure this catches is the one that shipped: no day carried the field
   at all, so the board listed all ten while the assignment in Canvas asked
   for six. Nothing was red. The board was naming modules the lesson page
   really does show, just not the ones due. */
const assignments = fs.readFileSync(path.join(ROOT, 'docs', 'canvas', 'assignments.md'), 'utf8');

// Both rooms sit the same assignment, because Canvas has one per topic. A
// topic whose two days name different modules cannot be expressed as one
// object, and the assignment would silently print the first room's list.
// A topic taught over two days (`part`, scripts/lib/topic-parts.js) names its
// modules per day, so the rooms are compared day by day: both cohorts' Day 1
// must agree, and both cohorts' Day 2. Its one assignment then shows the
// days' lists together, in day order.
const requiredByTopic = new Map();
for (const d of days) {
  const topic = String(d.topic || '').trim();
  if (!topic) continue;
  const key = d.part ? `${topic}|${d.part}` : topic;
  const list = d.modules ? [].concat(d.modules).map((m) => String(m).trim().padStart(2, '0')).join(',') : '';
  if (!requiredByTopic.has(key)) requiredByTopic.set(key, []);
  requiredByTopic.get(key).push({ date: d.date, list });
}
const listDisagree = [];
for (const [key, entries] of requiredByTopic) {
  const first = entries[0].list;
  for (const e of entries) {
    if (e.list !== first) listDisagree.push(`${key} (${e.date} lists ${e.list || 'all'}, ${entries[0].date} lists ${first || 'all'})`);
  }
}
if (listDisagree.length) {
  fail('a topic names different required modules on its two days: ' + listDisagree.join('; '));
} else {
  ok(`all ${requiredByTopic.size} scheduled topics name the same required modules to both cohorts`);
}

// Every topic with a required list must have an assignment printed, and every
// module it names must appear in that assignment's DO THESE row. A list the
// generator silently dropped is a student told to do less than is graded.
const byAssignment = new Map();
for (const [key, entries] of requiredByTopic) {
  const [topic, part] = key.split('|');
  if (!byAssignment.has(topic)) byAssignment.set(topic, []);
  byAssignment.get(topic).push({ part: Number(part || 0), entries });
}
const topicsWithList = [...byAssignment].map(([topic, parts]) => {
  parts.sort((a, b) => a.part - b.part);
  const seen = [];
  for (const p of parts) for (const m of (p.entries[0].list ? p.entries[0].list.split(',') : [])) if (!seen.includes(m)) seen.push(m);
  return [topic, [{ date: parts[0].entries[0].date, list: seen.join(',') }]];
}).filter(([, e]) => e[0].list);
const listNotPrinted = [];
for (const [key, entries] of topicsWithList) {
  // A day naming two topic numbers is headed with both (scripts/lib/combined-lessons.js).
  const firstDay = days.find((d) => String(d.topic || '').trim() === key && !d.canvasEventIn) || { topic: key };
  const heading = `## ${dayDisplay(firstDay).label || `Topic ${key}`}`;
  const alt = `## Foundations ${key.replace(/^F/i, '')}`;
  const at = assignments.includes(heading) ? assignments.indexOf(heading)
    : assignments.indexOf(alt);
  if (at < 0) { listNotPrinted.push(`${key} has a required list but no assignment block`); continue; }
  const block = assignments.slice(at, assignments.indexOf('```\n', assignments.indexOf('```html', at)));
  // The assignment also prints an Optional Support list with the same
  // numbered-module markup, so the required row has to be isolated from it,
  // or every optional module reads as an extra required one.
  const reqStart = block.indexOf('REQUIRED WORK');
  const reqBoundary = ['OPTIONAL SUPPORT', 'LEARNING TARGETS']
    .map((h) => block.indexOf(h, reqStart < 0 ? 0 : reqStart))
    .filter((i) => i >= 0)
    .sort((a, b) => a - b)[0];
  const requiredBlock = reqStart >= 0
    ? block.slice(reqStart, reqBoundary >= 0 ? reqBoundary : block.length)
    : block;
  const wanted = entries[0].list.split(',');
  const shown = [];
  const numRe = /<strong style="font-family: Montserrat[^"]*">(\d\d)<\/strong>/g;
  let hit;
  while ((hit = numRe.exec(requiredBlock))) shown.push(hit[1]);
  if (shown.join(',') !== wanted.join(',')) {
    listNotPrinted.push(`${key} schedules ${wanted.join(',')} but its assignment shows ${shown.join(',') || 'nothing'}`);
  }
}
if (listNotPrinted.length) fail(listNotPrinted.join('; '));
else ok(`all ${topicsWithList.length} topics with a required list print exactly that list in Canvas`);

// The board and the assignment have to agree, which is the whole point of
// sharing one field. Read it back out of the generated board rather than
// trusting that both generators read the same thing.
const board = load(path.join(ROOT, 'assets', 'data', 'announcements.js'), 'BEHISTORICAL_ANNOUNCEMENTS');
const boardListMismatch = [];
for (const day of (board && board.days) || []) {
  const sched = days.find((d) => d.date === day.date);
  if (!sched || !sched.modules) continue;
  const wanted = [].concat(sched.modules).map((m) => String(m).trim().padStart(2, '0')).join(',');
  const shown = (day.modules || []).map((m) => m.number).join(',');
  if (shown !== wanted) boardListMismatch.push(`${day.date} board shows ${shown}, schedule says ${wanted}`);
}
if (boardListMismatch.length) fail(boardListMismatch.join('; '));
else ok('the announcements board prints the same required modules the schedule names');

// Jeff's corrected Unit 4 calendar (2026-10-14). Pin both cohorts so a
// one-day shift cannot pass merely because the generators agree with it.
const unit4Dates = [
  ['4.1', '2026-10-28', '2026-10-29'],
  ['4.2', '2026-10-30', '2026-11-02'],
  ['4.3', '2026-11-03', '2026-11-04'],
  ['4.4', '2026-11-05', '2026-11-06'],
  ['4.5', '2026-11-09', '2026-11-10'],
  ['4.6', '2026-11-11', '2026-11-12'],
  ['4.7', '2026-11-13', '2026-11-16'],
  ['4.8', '2026-11-17', '2026-11-18']
];
for (const [topic, green, silver] of unit4Dates) {
  for (const [cohort, date] of [['green', green], ['silver', silver]]) {
    const actual = days.filter((d) => d.topic === topic && d.cohort === cohort);
    if (actual.length === 1 && actual[0].date === date) ok(`${topic} ${cohort}: ${date}`);
    else fail(`${topic} ${cohort} must meet ${date}`);
  }
}
for (const [cohort, date] of [['green', '2026-11-19'], ['silver', '2026-11-20']]) {
  const actual = days.find((d) => d.date === date && d.cohort === cohort);
  if (actual && actual.topicTitle === 'Era 3 Study Guide Work Day') ok(`${cohort} study guide work day: ${date}`);
  else fail(`${cohort} study guide work day must be ${date}`);
}

const era3 = schedule.assessments.find((a) => a.title === 'Era 3 Exam, c. 1450 to c. 1750');
if (era3 && era3.greenDate === '2026-11-23' && era3.silverDate === '2026-11-24') ok('Era 3 exam: Green November 23, Silver November 24');
else fail('Era 3 exam must be November 23 for Green and November 24 for Silver');

// Semester 1 finals week, from the school's Finals Week Schedule Adjustment
// memo and Jeff (2026-11-02): December 14 became Silver and December 15
// Green; G4 reviews December 10 and sits its final December 15; Silver
// reviews December 11 and 14, then S1 and S2 sit theirs December 17 and S3
// and S4 December 18.
const finalsWeek = [
  ['2026-12-10', 'green', 'Semester 1 Final Review'],
  ['2026-12-11', 'silver', 'Semester 1 Final Review'],
  ['2026-12-14', 'silver', 'Semester 1 Final Review'],
  ['2026-12-15', 'green', 'Semester 1 Final Exam'],
  ['2026-12-17', 'silver', 'Semester 1 Final Exam'],
  ['2026-12-18', 'silver', 'Semester 1 Final Exam']
];
for (const [date, cohort, title] of finalsWeek) {
  const actual = days.find((d) => d.date === date);
  if (actual && actual.cohort === cohort && actual.topicTitle === title) ok(`finals week ${date}: ${cohort}, ${title}`);
  else fail(`finals week ${date} must be ${cohort}, ${title}`);
}
if (days.some((d) => d.date === '2026-12-16')) fail('December 16 is G1 and G3 finals; AP World has no class that day');
else ok('finals week: no AP World class on December 16');

console.log('');
if (failures) {
  console.log(`Alternating block: ${failures} of ${checks} checks failed.`);
  process.exit(1);
}
console.log(`Alternating block: all ${checks} checks passed.`);
