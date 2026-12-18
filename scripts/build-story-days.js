#!/usr/bin/env node
'use strict';

/**
 * Builds the story-day pilot from scripts/lib/story-day-content.js:
 *
 *   stories/<slug>.html            one student page per story day
 *   stories/teacher-plan.html      the timed plans, Key Concepts and evidence
 *   docs/canvas/story-days-pilot.md  the Canvas assignment drafts
 *
 *   node scripts/build-story-days.js           write
 *   node scripts/build-story-days.js --check   fail on drift, write nothing
 */

const path = require('path');
const out = require('./lib/generated-output').create();
const { DAYS, pageFile, renderStudentPage, renderTeacherPage, renderCanvasDrafts } = require('./lib/story-day-page');

const ROOT = path.resolve(__dirname, '..');

for (const day of DAYS) out.write(path.join(ROOT, 'stories', pageFile(day)), renderStudentPage(day));
out.write(path.join(ROOT, 'stories', 'teacher-plan.html'), renderTeacherPage());
out.write(path.join(ROOT, 'docs', 'canvas', 'story-days-pilot.md'), renderCanvasDrafts());
out.finish('story-day pilot pages and Canvas drafts');
