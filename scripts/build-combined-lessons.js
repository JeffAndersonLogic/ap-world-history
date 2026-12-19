#!/usr/bin/env node
/**
 * build-combined-lessons.js
 *
 * Inlines the combined-lesson labels from scripts/lib/combined-lessons.js
 * into the unit lesson renderer, between sentinels, the same way
 * build-classroom-config.js inlines the classroom config. The renderer is
 * loaded by every unit lesson shell, so inlining reaches a combined page with
 * no extra <script src> to forget, and a page whose topic is not registered
 * looks the label up, finds nothing, and renders exactly as before.
 *
 * Only the display fields travel: the label and short form students read,
 * and the topic numbers. The internal id stays the key, because every saved
 * draft and the response backup are keyed on it.
 *
 * Usage: node scripts/build-combined-lessons.js [--check]
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { combinedLessons } = require('./lib/combined-lessons');

const ROOT = path.join(__dirname, '..');
const TARGET = path.join(ROOT, 'assets', 'js', 'behistorical-topic-renderer-v1.js');
const CHECK = process.argv.includes('--check');

const OPEN = '// ── BEGIN INLINED COMBINED LESSONS ──────────────────────────────────────────';
const CLOSE = '// ── END INLINED COMBINED LESSONS ────────────────────────────────────────────';

function inlinedBlock() {
  const table = {};
  for (const e of combinedLessons()) {
    table[e.id] = { label: e.label, short: e.short, topics: e.topics, closing: e.closing };
  }
  return [
    OPEN,
    '//',
    '// Derived from scripts/lib/combined-lessons.js by',
    '// scripts/build-combined-lessons.js. Do not hand-edit: the offline suite',
    '// re-derives this block and fails the push on drift. Register a combined',
    '// lesson there and rebuild.',
    `const BH_COMBINED_LESSONS = ${JSON.stringify(table, null, 2)};`,
    CLOSE
  ].join('\n');
}

function replaceBlock(src, block) {
  const a = src.indexOf(OPEN);
  const b = src.indexOf(CLOSE);
  if (a < 0 || b < a) return null;
  return src.slice(0, a) + block + src.slice(b + CLOSE.length);
}

const current = fs.readFileSync(TARGET, 'utf8');
const next = replaceBlock(current, inlinedBlock());
const rel = path.relative(ROOT, TARGET);
if (next == null) {
  console.error(`FAIL ${rel} has no ${OPEN.slice(3, 40).trim()} sentinels.`);
  process.exit(1);
}
if (CHECK) {
  if (next !== current) {
    console.error(`DRIFT ${rel}: its inlined combined lessons no longer match scripts/lib/combined-lessons.js.`);
    console.error('      Run: node scripts/build-combined-lessons.js');
    process.exit(1);
  }
  console.log(`OK  ${rel} carries the combined lessons registered in scripts/lib/combined-lessons.js.`);
} else if (next !== current) {
  fs.writeFileSync(TARGET, next);
  console.log(`wrote ${rel}`);
} else {
  console.log(`${rel} already current.`);
}
