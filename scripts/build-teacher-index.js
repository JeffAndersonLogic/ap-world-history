#!/usr/bin/env node
/*
 * Build the teacher command center: one page linking every teacher-only
 * tool BeHistorical has, plus a Today panel that surfaces the best available
 * teacher surface for whatever topic is being taught right now.
 *
 *   node scripts/build-teacher-index.js            write teacher/index.html
 *   node scripts/build-teacher-index.js --check    fail on drift, write nothing
 *
 * TOOLS is the one declared registry for the teacher landing page. Lesson
 * entries drive both the visible Teaching OS library and the Today router, so
 * those two surfaces cannot drift apart. The Today panel reads the schedule
 * live in the browser and falls back to a standalone Run of Show only when a
 * topic does not yet have an integrated Teaching OS.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { renderTeacherIndex, renderTeacherTodayManifest } = require('./lib/teacher-index-page');
const { TOPICS: ROS_TOPICS, INDEX_OUT: ROS_INDEX_OUT } = require('./build-run-of-show.js');
const { COHORTS } = require('./lib/cohorts.js');

const ROOT = path.join(__dirname, '..');
const CHECK = process.argv.includes('--check');

const TOOLS = [
  { kind: 'lesson', unit: '1', key: '1.7', title: 'Comparison in the Period c. 1200 to c. 1450', href: 'command-center-topic-1-7.html' },
  { kind: 'lesson', unit: '2', key: '2.1', title: 'The Silk Roads', href: 'topic-2-1-os.html', aliases: ['command-center-topic-2-1.html'] },
  { kind: 'lesson', unit: '2', key: '2.2', title: 'The Mongol Empire', href: 'topic-2-2-os.html' },
  { kind: 'lesson', unit: '2', key: '2.3', title: 'Exchange in the Indian Ocean', href: 'topic-2-3-os.html' },
  { kind: 'lesson', unit: '2', key: '2.4', title: 'Trans-Saharan Trade Routes', href: 'topic-2-4-os.html' },
  { kind: 'lesson', unit: '2', key: '2.5', title: 'Cultural Consequences of Connectivity', href: 'topic-2-5-os.html', aliases: ['command-center-topic-2-5.html'] },
  { kind: 'lesson', unit: '2', key: '2.6', title: 'Environmental Consequences of Connectivity', href: 'topic-2-6-os.html', aliases: ['command-center-topic-2-6.html'] },
  { kind: 'lesson', unit: '2', key: '2.7', title: 'Comparison of Economic Exchange', href: 'topic-2-7-os.html', aliases: ['command-center-topic-2-7.html'] },
  { kind: 'lesson', unit: '3', key: '3.1', title: 'Empires Expand', href: 'topic-3-1-os.html' },
  { kind: 'lesson', unit: '3', key: '3.2', title: 'Empires: Administration', href: 'topic-3-2-os.html' },
  { kind: 'lesson', unit: '3', key: '3.3', title: 'Empires: Belief Systems', href: 'topic-3-3-os.html' },
  { kind: 'lesson', unit: '3', key: '3.4', title: 'Comparison in Land-Based Empires', href: 'topic-3-4-os.html' },
  { kind: 'lesson', unit: '4', key: '4.1', title: 'Technological Innovations', href: 'topic-4-1-os.html' },
  { kind: 'lesson', unit: '4', key: '4.2', title: 'Exploration: Causes and Events', href: 'topic-4-2-os.html' },
  { kind: 'lesson', unit: '4', key: '4.3', title: 'Columbian Exchange', href: 'topic-4-3-os.html' },
  { kind: 'lesson', unit: '4', key: '4.4', title: 'Maritime Empires Established', href: 'topic-4-4-os.html' },
  { kind: 'lesson', unit: '4', key: '4.5', title: 'Maritime Empires Maintained and Developed', href: 'topic-4-5-os.html' },
  { kind: 'lesson', unit: '4', key: '4.6', title: 'Internal and External Challenges to State Power', href: 'topic-4-6-os.html' },
  { kind: 'lesson', unit: '4', key: '4.7', title: 'Changing Social Hierarchies', href: 'topic-4-7-os.html' },
  { kind: 'lesson', unit: '4', key: '4.8', title: 'Continuity and Change from 1450 to 1750', href: 'topic-4-8-os.html' },
  // A teacher-only overview, not a lesson: Jeff could not teach 4.1 or 4.2
  // (2026-11-03) and asked for one short deck touching the must-haves of both.
  // `overview` puts it in its unit's list without entering INTERACTIVE_TOPICS,
  // so the Today panel keeps routing real topics only.
  { kind: 'overview', unit: '4', label: 'Topics 4.1 and 4.2 overview', pill: '4.1 + 4.2', title: 'Overview: Technology and Exploration', note: '14-minute catch-up', href: 'topic-4-1-4-2-os.html' },
  // Unit 5. Jeff asked on 2026-11-02 for every built Unit 5 deck to be in the
  // library now, not only the dated ones. 5.1 to 5.3 have class dates (Green
  // Nov 30 to Silver Dec 9), so Today routes to them. 5.4 to 5.8 are built and
  // carry `undated: true`: listed and openable, with no Today routing until
  // their January dates are added. teacher-today.test.js fails an `undated`
  // entry that has gained dates, so the flag cannot outlive the reason for it.
  { kind: 'lesson', unit: '5', key: '5.1', title: 'The Enlightenment', href: 'topic-5-1-os.html' },
  { kind: 'lesson', unit: '5', key: '5.2', title: 'Nationalism and Revolutions', href: 'topic-5-2-os.html' },
  // 5.3 kept its place this semester (Jeff, 2026-12-02): with 5.2 over two
  // class days it moved to Green Dec 8 and Silver Dec 9.
  { kind: 'lesson', unit: '5', key: '5.3', title: 'The Industrial Revolution Begins', href: 'topic-5-3-os.html' },
  { kind: 'lesson', unit: '5', key: '5.4', title: 'Industrialization Spreads in the Period from 1750 to 1900', href: 'topic-5-4-os.html', undated: true },
  { kind: 'lesson', unit: '5', key: '5.5', title: 'Technology of the Industrial Age', href: 'topic-5-5-os.html', undated: true },
  { kind: 'lesson', unit: '5', key: '5.6', title: "Industrialization: Government's Role from 1750 to 1900", href: 'topic-5-6-os.html' },
  { kind: 'lesson', unit: '5', key: '5.7', title: 'Economic Developments and Innovations in the Industrial Age', href: 'topic-5-7-os.html', undated: true },
  { kind: 'lesson', unit: '5', key: '5.57', title: 'Topics 5.5 and 5.7: Power, Money, and Markets', href: 'topic-5-57-os.html' },
  { kind: 'lesson', unit: '5', key: '5.8', title: 'Reactions to the Industrial Economy from 1750 to 1900', href: 'topic-5-8-os.html', undated: true },
  { kind: 'lesson', unit: '5', key: '5.9', title: 'Society and the Industrial Age', href: 'topic-5-9-os.html', undated: true },
  { kind: 'lesson', unit: '5', key: '5.10', title: 'Continuity and Change in the Industrial Age', href: 'topic-5-10-os.html', undated: true },
  { kind: 'lesson', unit: '5', key: '5.89', title: 'Topics 5.8 and 5.9, with 5.10: Industrial Society and Calls for Change', href: 'topic-5-89-os.html' },
  { kind: 'lesson', unit: '6', key: '6.1', title: 'Rationales for Imperialism', href: 'topic-6-1-os.html', undated: true },
  { kind: 'lesson', unit: '6', key: '6.2', title: 'State Expansion', href: 'topic-6-2-os.html', undated: true },
  { kind: 'lesson', unit: '6', key: '6.12', title: 'Topics 6.1 and 6.2: Reasons and Roads to Empire', href: 'topic-6-12-os.html', undated: true },
  { kind: 'lesson', unit: '6', key: '6.45', title: 'Topics 6.4 and 6.5: What the Land Gave, Who Set the Terms', href: 'topic-6-45-os.html', undated: true },
  { kind: 'lesson', unit: '6', key: '6.67', title: 'Topics 6.6 and 6.7, with 6.8: People on the Move, and What Mattered Most', href: 'topic-6-67-os.html', undated: true },
  { kind: 'lesson', unit: '6', key: '6.3', title: 'Indigenous Responses to State Expansion', href: 'topic-6-3-os.html', undated: true },
  { kind: 'lesson', unit: '6', key: '6.4', title: 'Global Economic Development', href: 'topic-6-4-os.html', undated: true },
  { kind: 'lesson', unit: '6', key: '6.5', title: 'Economic Imperialism', href: 'topic-6-5-os.html', undated: true },
  { kind: 'lesson', unit: '6', key: '6.6', title: 'Causes of Migration', href: 'topic-6-6-os.html', undated: true },
  { kind: 'lesson', unit: '6', key: '6.7', title: 'Effects of Migration', href: 'topic-6-7-os.html', undated: true },
  { kind: 'lesson', unit: '6', key: '6.8', title: 'Causation in the Imperial Age', href: 'topic-6-8-os.html', undated: true },
  { kind: 'lesson', unit: '7', key: '7.1', title: 'Shifting Power After 1900', href: 'topic-7-1-os.html', undated: true },
  { kind: 'lesson', unit: '7', key: '7.2', title: 'Causes of World War I', href: 'topic-7-2-os.html', undated: true },
  { kind: 'lesson', unit: '7', key: '7.3', title: 'Conducting World War I', href: 'topic-7-3-os.html', undated: true },
  { kind: 'lesson', unit: '7', key: '7.4', title: 'Economy in the Interwar Period', href: 'topic-7-4-os.html', undated: true },
  { kind: 'lesson', unit: '7', key: '7.12', title: 'Topics 7.1 and 7.2: Old Orders and Rival Powers', href: 'topic-7-12-os.html', undated: true },
  { kind: 'lesson', unit: '7', key: '7.45', title: 'Topics 7.4 and 7.5: Crisis and Control Between the Wars', href: 'topic-7-45-os.html', undated: true },
  { kind: 'lesson', unit: '7', key: '7.5', title: 'Unresolved Tensions After World War I', href: 'topic-7-5-os.html', undated: true },
  { kind: 'lesson', unit: '7', key: '7.67', title: 'Topics 7.6 and 7.7: A Broken Peace and a Total War', href: 'topic-7-67-os.html', undated: true },
  { kind: 'lesson', unit: '7', key: '7.8', title: 'Mass Atrocities After 1900', href: 'topic-7-8-os.html' },
  { kind: 'lesson', unit: '7', key: '7.9', title: 'Causation in Global Conflict', href: 'topic-7-9-os.html', undated: true },
  { kind: 'lesson', unit: '8', key: '8.1', title: 'Setting the Stage for the Cold War and Decolonization', href: 'topic-8-1-os.html', undated: true },
  { kind: 'lesson', unit: '8', key: '8.2', title: 'The Cold War', href: 'topic-8-2-os.html', undated: true },
  { kind: 'lesson', unit: '8', key: '8.3', title: 'Effects of the Cold War', href: 'topic-8-3-os.html', undated: true },
  { kind: 'lesson', unit: '8', key: '8.4', title: 'Spread of Communism After 1900', href: 'topic-8-4-os.html', undated: true },
  { kind: 'lesson', unit: '8', key: '8.5', title: 'Decolonization After 1900', href: 'topic-8-5-os.html', undated: true },
  { kind: 'lesson', unit: '8', key: '8.6', title: 'Newly Independent States', href: 'topic-8-6-os.html', undated: true },
  { kind: 'lesson', unit: '8', key: '8.7', title: 'Global Resistance After 1900', href: 'topic-8-7-os.html', undated: true },
  // The AP Exam Guide's teacher decks, one per question type, read off the
  // guide's own page list so a new page reaches the command center by itself.
  ...require('./build-ap-guide.js').PAGES.map(page => ({
    kind: 'guide', pill: page.short, title: page.label, note: 'projector deck',
    href: require('./lib/ap-guide-deck').deckFiles(page).html
  })),
  { kind: 'primary', label: 'Skills Lens', desc: 'Analyze Canvas submissions for completion, response quality, and AP skill trends across the year.', href: 'skills-lens.html' },
  { kind: 'primary', label: 'Paired-Day Plans', desc: 'The January 2027 pilot days that pair topics: each day\'s opener and a timed plan for Green\'s 90 minutes and Silver\'s 80.', href: 'day-plans.html' },
  { kind: 'primary', label: 'Class Pulse', desc: 'A formative read of submitted Checkpoint 1 and 2 answers, by criterion, for your own class only. Never used for grades.', href: 'class-pulse.html' },
  { kind: 'authoring', label: 'Slide Templates', desc: 'Explore every Teaching OS layout, including 5 new migration templates (flow ribbons, push and pull, round trip, fine print, departure board), with examples and slide data to copy.', href: 'slide-templates.html' },
  { kind: 'legacy', label: 'Run of Show', desc: 'Standalone pacing pages for Topics 1.4–1.6, before those lessons move into the integrated Teaching OS.', href: ROS_INDEX_OUT },
];

/* The Today router is derived from the same lesson registry the page renders.
   One registry means a lesson cannot appear in the library but disappear from
   Today, or vice versa. */
const INTERACTIVE_TOPICS = TOOLS
  .filter(tool => tool.kind === 'lesson')
  .map(({ key, href }) => ({ key, out: href }));

const MANIFEST_OUT = 'teacher-today-manifest.js';
module.exports = { TOOLS, INTERACTIVE_TOPICS, MANIFEST_OUT };
if (require.main !== module) return;

function sandbox() {
  return { window: {}, console: { log() {}, warn() {}, error() {} } };
}
function loadLesson(dataFile) {
  const file = path.join(ROOT, 'assets', 'data', dataFile);
  const box = sandbox();
  vm.runInContext(fs.readFileSync(file, 'utf8'), vm.createContext(box), { filename: dataFile });
  return box.window.BEHISTORICAL_LESSON;
}

const rosTopics = ROS_TOPICS.map(topic => {
  const L = loadLesson(topic.dataFile);
  const key = (L.meta.topic || '').replace(/^Topic\s+/i, '').trim();
  return { key, out: topic.out };
});

const titles = Object.fromEntries(TOOLS.filter(t => t.kind === 'lesson').map(t => [t.key, t.title || '']));
const outputs = [
  ['index.html', renderTeacherIndex(TOOLS, rosTopics, COHORTS, INTERACTIVE_TOPICS, require('./build-day-plans.js').todayEntries())],
  [MANIFEST_OUT, renderTeacherTodayManifest(rosTopics, COHORTS, INTERACTIVE_TOPICS, titles)],
];
let drift = false;
for (const [name, text] of outputs) {
  const outPath = path.join(ROOT, 'teacher', name);
  if (CHECK) {
    const existing = fs.existsSync(outPath) ? fs.readFileSync(outPath, 'utf8') : null;
    if (existing !== text) {
      console.error(`DRIFT: teacher/${name} does not match declared teacher tools/topic surfaces. Run: node scripts/build-teacher-index.js`);
      drift = true;
    } else {
      console.log(`OK: teacher/${name}`);
    }
  } else {
    fs.writeFileSync(outPath, text);
    console.log(`Wrote teacher/${name}`);
  }
}
if (drift) process.exit(1);
