'use strict';

/**
 * One place for a builder's "write, or with --check only compare" step.
 *
 *   const out = require('./lib/generated-output').create();
 *   out.write(file, content);   // writes, or with --check records any difference
 *   out.finish();               // with --check: prints the result, exit 1 on drift
 *
 * CLAUDE.md promises that `--check` on any builder "fails on drift without
 * writing". On 2026-12-03 six builders were found to ignore the flag: the four
 * BeInTheRoom room builders (Units 3, 4, 5 and 7), the skills map and the
 * instructional maps. Asked to check, each one rewrote its files and exited 0,
 * so a hand edit to a generated page could never be caught, only silently
 * reverted by the next rebuild. They now share this, so the promise is kept in
 * one place instead of six.
 *
 * Offline and dependency-free.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');

function create(options = {}) {
  const check = options.check != null ? Boolean(options.check) : process.argv.includes('--check');
  const drifted = [];
  const written = [];

  // Returns true when the file on disk did not already hold `content`.
  function write(file, content, encoding = 'utf8') {
    const onDisk = fs.existsSync(file) ? fs.readFileSync(file, encoding) : null;
    const same = onDisk === content;
    if (check) {
      if (!same) drifted.push(path.relative(ROOT, file));
      return !same;
    }
    if (!same) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, content, encoding);
      written.push(path.relative(ROOT, file));
    }
    return !same;
  }

  // `what` names the set in the one-line result, e.g. "Unit 5 BeInTheRoom pages".
  function finish(what) {
    if (!check) return;
    if (drifted.length) {
      console.error(`${drifted.length} generated file(s) differ from what this script produces (${what}):`);
      for (const d of drifted) console.error(`  ${d}`);
      console.error('\nEdit the source, then rerun this script without --check. Nothing was written.');
      process.exitCode = 1;
      return;
    }
    console.log(`all generated files match this script (${what})`);
  }

  return { check, write, finish, drifted, written };
}

module.exports = { create };
