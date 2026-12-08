#!/usr/bin/env node
'use strict';
const assert = require('assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { spawnSync } = require('child_process');
const { segments } = require('../../assets/js/behistorical-module-reading');
const ROOT = path.resolve(__dirname, '../..');

function lossless(text, parts) {
  assert.equal(parts.map(part => text.slice(part.start, part.end)).join(''), text);
  assert.ok(parts.every((part, i) => part.start === (i ? parts[i - 1].end : 0) && part.end > part.start));
}
const example = 'Choose TWO sources. (1) Rousseau wrote about freedom. (2) Kant urged independent thinking. (3) Abolitionists asked a question. For EACH source, explain its claim. Then write your own thesis.';
const parts = segments(example);
assert.throws(() => lossless(example, parts.slice(1)), 'control: missing text must fail');
lossless(example, parts);
assert.equal(parts.filter(part => part.kind === 'choice').length, 3);
assert.ok(!example.slice(parts[3].start, parts[3].end).includes('For EACH'));
assert.ok(parts.some(part => example.slice(part.start, part.end).trim().startsWith('For EACH')));
for (const text of [
  'The writer lived from 1762 to 1784. Use Topic 5.1 and explain ONE change.',
  'Read the excerpt (1885) carefully. Explain why this date matters.',
  'Read (2) without assuming there is a first source.',
  'The value (1.5) is not a numbered choice.',
  'Explain (a) one cause, (b) one effect, and (c) one continuity.',
  'First paragraph.\n\nSecond paragraph with an important detail.',
  'Mr. Anderson asks a question. ' + 'A complete historical explanation uses specific evidence. '.repeat(18)
]) lossless(text, segments(text));
assert.equal(segments('The editorial (1885) shaped debates.').some(part => part.kind === 'choice'), false);

// Run every authored lesson string through the range contract. The browser
// additionally proves HTML emphasis survives when those ranges clone the DOM.
let fields = 0;
function inspect(value) {
  if (typeof value === 'string') { lossless(value, segments(value)); fields++; }
  else if (value && typeof value === 'object') Object.values(value).forEach(inspect);
}
for (const [dir, pattern] of [['assets/data', /^lesson-\d-\d+-.*\.js$/], ['foundations', /-data\.js$/]]) {
  for (const file of fs.readdirSync(path.join(ROOT, dir)).filter(name => pattern.test(name) && !/renderer-config|standards-addon/.test(name))) {
    const context = vm.createContext({ window: {}, document: {
      addEventListener() {}, getElementById() { return null; }, querySelector() { return null; },
      createElement() { return { setAttribute() {} }; }, head: { appendChild() {} }
    }, console: { log() {}, warn() {} } });
    vm.runInContext(fs.readFileSync(path.join(ROOT, dir, file), 'utf8'), context);
    inspect(context.window);
  }
}
const build = spawnSync(process.execPath, [path.join(ROOT, 'scripts/build-module-reading.js'), '--check'], { encoding: 'utf8' });
assert.equal(build.status, 0, build.stderr || build.stdout);
for (const file of ['assets/js/behistorical-topic-renderer-v1.js', 'foundations/foundations-topic-renderer.js']) {
  const renderer = fs.readFileSync(path.join(ROOT, file), 'utf8');
  assert.ok(renderer.includes("window.BH_MODULE_READING.enhance(byId('pop-body'))"), file + ' uses the shared layout');
}
console.log('PASS lossless paragraph/list ranges, false-number cases, authored course fields (' + fields + ') and generated renderer copies');
