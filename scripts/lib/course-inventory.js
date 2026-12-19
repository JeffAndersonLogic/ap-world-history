'use strict';

/**
 * How many lessons the course has, read off the files, for the checks that
 * need a denominator.
 *
 * Several tests used to hold the number itself (77 readings, 77 coach topics,
 * 71 unit lessons). Each one was right when it was typed and became a fight
 * the day a lesson was added: a combined lesson (scripts/lib/combined-lessons.js)
 * is a real lesson page with its own First & 10 reading, so it adds one to all
 * three, and every hard-coded figure would fail until somebody found it. The
 * figure now comes from the same files the course is built from, so a missing
 * reading or a missing coach entry still fails, because the count of lessons
 * did not move with it.
 *
 * A lesson is a unit lesson data file (assets/data/lesson-N-M-<slug>.js, not a
 * renderer config or a standards addon) or a Foundations data file
 * (foundations/*-data.js).
 */

const fs = require('fs');
const path = require('path');
const { combinedLesson } = require('./combined-lessons');

const ROOT = path.resolve(__dirname, '..', '..');

function unitLessonDataFiles() {
  return fs.readdirSync(path.join(ROOT, 'assets', 'data'))
    .filter(f => /^lesson-\d+-\d+-[a-z][\w-]*\.js$/.test(f) && !/renderer-config|standards-addon/.test(f))
    .sort();
}

function foundationsDataFiles() {
  return fs.readdirSync(path.join(ROOT, 'foundations')).filter(f => /-data\.js$/.test(f)).sort();
}

/** The internal id a unit lesson data file's name gives: lesson-5-57-x.js is 5.57. */
function idOfDataFile(file) {
  const m = String(file).match(/^lesson-(\d+)-(\d+)-/);
  return m ? `${m[1]}.${m[2]}` : '';
}

/** Unit lesson data files split into CED topic pages and combined lessons. */
function unitLessons() {
  const all = unitLessonDataFiles();
  const combined = all.filter(f => combinedLesson(idOfDataFile(f)));
  return { all, topics: all.filter(f => !combined.includes(f)), combined };
}

module.exports = {
  unitLessonDataFiles,
  foundationsDataFiles,
  idOfDataFile,
  unitLessons,
  /** Every lesson page: unit lessons (combined ones included) and Foundations. */
  courseLessonCount: () => unitLessonDataFiles().length + foundationsDataFiles().length,
  unitLessonCount: () => unitLessonDataFiles().length
};
