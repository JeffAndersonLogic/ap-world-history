#!/usr/bin/env node
'use strict';
// One layout helper reaches Unit and Foundations modules without editing all
// lesson shells. --check holds both inlined copies to the shared source.
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const OPEN = '// BEGIN INLINED MODULE READING';
const CLOSE = '// END INLINED MODULE READING';
const source = fs.readFileSync(path.join(ROOT, 'assets/js/behistorical-module-reading.js'), 'utf8').trimEnd();
const block = OPEN + '\n' + source + '\n' + CLOSE;
let drift = false;
for (const file of ['assets/js/behistorical-topic-renderer-v1.js', 'foundations/foundations-topic-renderer.js']) {
  const full = path.join(ROOT, file);
  const before = fs.readFileSync(full, 'utf8');
  const start = before.indexOf(OPEN), end = before.indexOf(CLOSE);
  if ((start < 0) !== (end < 0) || (start >= 0 && end < start)) throw new Error('Invalid module-reading sentinels: ' + file);
  const after = start < 0 ? block + '\n\n' + before : before.slice(0, start) + block + before.slice(end + CLOSE.length);
  if (before === after) continue;
  if (process.argv.includes('--check')) { console.error('DRIFT ' + file); drift = true; }
  else { fs.writeFileSync(full, after); console.log('Wrote ' + file); }
}
if (drift) process.exitCode = 1;
