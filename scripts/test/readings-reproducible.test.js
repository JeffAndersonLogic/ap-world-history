#!/usr/bin/env node
'use strict';

/**
 * Generated readings and derived classroom artifacts must match the content
 * model that produces them.
 *
 *   node scripts/test/readings-reproducible.test.js
 *
 * A generated file that someone hand-edited is the worst of both worlds: the
 * edit looks like it worked, and the next rebuild silently reverts it. This is
 * what makes the content model actually the source of truth rather than merely
 * the intended one.
 *
 * Offline and dependency-free, so it runs in the push gate.
 */

const { spawnSync } = require('child_process');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const G = '\x1b[32m', R = '\x1b[31m', W = '\x1b[1m', D = '\x1b[2m', X = '\x1b[0m';

const SUITES = [
  ['scripts/build-classroom-config.js', 'classroom config vs scripts/lib/classroom-config.js'],
  ['scripts/build-combined-lessons.js', 'combined-lesson labels inlined in the renderer vs scripts/lib/combined-lessons.js'],
  ['scripts/build-save-health.js', 'inlined save health vs assets/js/behistorical-save-health.js'],
  ['scripts/build-sync.js', 'inlined backup engine and its switch vs assets/js/behistorical-sync.js and scripts/lib/sync-config.js'],
  ['scripts/build-foundations-readings.js', 'Foundations readings vs foundations-f10-content.js'],
  ['scripts/build-unit-readings.js', 'unit readings vs scripts/lib/reading-content/*'],
  ['scripts/build-unit6.js', 'Unit 6 readings, data, shells and rooms'],
  ['scripts/build-unit9.js', 'Unit 9 readings, data, shells and rooms'],
  ['scripts/build-deep-readings.js', 'deep readings vs scripts/lib/deep-reading-content/*'],
  ['scripts/build-ebook.js', 'eBook volumes vs the same chapter modules'],
  ['scripts/build-ap-guide.js', 'AP Exam Guide pages vs the CED source, the writing moves and ap-guide-content/*'],
  ['scripts/build-student-decks.js', 'legacy Teach Mode student decks vs their teacher decks, notes stripped'],
  ['scripts/build-teaching-os-student-decks.js', 'Teaching OS student decks vs canonical teacher presentation data'],
  ['scripts/build-key-concepts.js', 'Key Concept band data vs each lesson\'s collegeBoardKeyConcepts'],
  ['scripts/build-run-of-show.js', 'Run of Show pacing pages vs each topic\'s runOfShow block'],
  ['scripts/build-teacher-index.js', 'teacher command center vs its declared tools and Run of Show topics'],
  ['scripts/build-day-plans.js', 'paired-day plans page vs scripts/lib/day-plans.js, the schedule and the decks'],
  // These six ignored --check, and rewrote their files instead, until 2026-12-03.
  // scripts/test/builder-check.test.js proves each one can fail.
  ['scripts/build-unit3-rooms.js', 'Unit 3 BeInTheRoom pages vs their scenarios'],
  ['scripts/build-unit4-rooms.js', 'Unit 4 BeInTheRoom pages vs their scenarios'],
  ['scripts/build-unit5-rooms.js', 'Unit 5 BeInTheRoom pages vs their scenarios'],
  ['scripts/build-unit7-rooms.js', 'Unit 7 BeInTheRoom pages vs their scenarios'],
  ['scripts/build-skills-map.js', 'skills map and its copy inlined in the Skills Lens vs the lesson data'],
  ['scripts/build-instructional-maps.js', 'Map & Geography SVGs vs scripts/lib/instructional-map-specs.js'],
  // Since 2026-12-04, after Unit 5's art was found stale and 11 slots had none.
  ['scripts/build-module-art.js', 'module card and fallback art vs each lesson\'s modules, lecture and evidence slots']
];

let failed = 0;
console.log(`\n${W}Generated artifacts match their content model${X}\n`);

for (const [script, label] of SUITES) {
  const run = spawnSync(process.execPath, [script, '--check'], { cwd: ROOT, encoding: 'utf8' });
  const ok = run.status === 0;
  if (ok) {
    console.log(`  ${G}✓${X} ${label}  ${D}${(run.stdout || '').trim()}${X}`);
  } else {
    failed++;
    console.log(`  ${R}✗${X} ${W}${label}${X}`);
    for (const line of `${run.stdout || ''}${run.stderr || ''}`.trim().split('\n')) {
      console.log(`      ${line}`);
    }
  }
}

console.log(`\n${'─'.repeat(60)}`);
if (failed) {
  console.log(`${R}${W}${failed} generated set(s) drifted from the content model.${X}`);
  process.exit(1);
}
console.log(`${G}${W}All generated artifacts match the content model.${X}`);
