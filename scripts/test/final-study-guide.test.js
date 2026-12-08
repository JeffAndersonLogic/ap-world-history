#!/usr/bin/env node
'use strict';

/**
 * The Semester 1 Final Study Guide is assembled from the two era guides plus
 * scripts/lib/final-study-guide-content.js. This proves:
 *   1. the committed guide is exactly what the builder writes (no hand edits);
 *   2. every Unit 1 to 4 card is byte-identical to its era guide's card, so the
 *      three guides cannot teach a topic two ways;
 *   3. the guide has all 29 cards (1.1 to 5.3), five unit banners, six
 *      comparisons, and one Teach Me activity per card and comparison;
 * and, with negative controls, that each of those checks can fail.
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { build, extractCards, OUT } = require('../build-final-study-guide');

const ROOT = path.resolve(__dirname, '..', '..');
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');
let failures = 0;
function ok(name, fn) {
  try { fn(); console.log(`  PASS  ${name}`); }
  catch (e) { failures++; console.log(`  FAIL  ${name}\n        ${e.message.split('\n')[0]}`); }
}

const built = build();
const committed = read(OUT);
const era = { ...extractCards(read('study-guides/era-2-exam-study-guide.html'), 'Era 2'),
  ...extractCards(read('study-guides/era-3-exam-study-guide.html'), 'Era 3') };
const finalCards = extractCards(committed, 'Final');

function cardsMatch(guideCards) {
  for (const [t, html] of Object.entries(era)) {
    if (guideCards[t] !== html) throw new Error(`Topic ${t} card differs from its era guide`);
  }
}
function structure(html) {
  const cards = Object.keys(extractCards(html, 'Final')).sort();
  const want = ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '2.7',
    '3.1', '3.2', '3.3', '3.4', '4.1', '4.2', '4.3', '4.4', '4.5', '4.6', '4.7', '4.8', '5.1', '5.2', '5.3'];
  assert.deepStrictEqual(cards, want, `cards are ${cards.join(',')}`);
  const banners = html.match(/<section class="unit-banner/g) || [];
  assert.strictEqual(banners.length, 5, `${banners.length} unit banners`);
  const compare = html.slice(html.indexOf('<h2 id="compare">'), html.indexOf('<h2 id="selfcheck">'));
  const rows = compare.match(/<tr><td>/g) || [];
  assert.strictEqual(rows.length, 6, `${rows.length} comparisons`);
  const acts = html.slice(html.indexOf('var ACTIVITIES = ['), html.indexOf('];', html.indexOf('var ACTIVITIES = [')));
  const ids = [...acts.matchAll(/\{id:'([^']+)'/g)].map(m => m[1]);
  assert.strictEqual(ids.length, 35, `${ids.length} Teach Me activities`);
  assert.strictEqual(new Set(ids).size, 35, 'Teach Me activity ids repeat');
  for (const t of want) assert.ok(ids.includes(`topic-${t.replace('.', '-')}`), `no Teach Me activity for ${t}`);
  assert.ok(html.includes('"bh-s1-final-selfcheck-v1"'), 'self-check shares an era guide\'s storage key');
  assert.ok(!html.includes('bh-era3-selfcheck'), 'the Era 3 self-check key leaked in');
}

console.log('\nSemester 1 Final Study Guide');
ok('the committed guide is exactly what the builder writes', () => assert.strictEqual(committed, built, `${OUT} is stale; run node scripts/build-final-study-guide.js`));
ok('every Unit 1 to 4 card is byte-identical to its era guide', () => cardsMatch(finalCards));
ok('29 cards, five banners, six comparisons, 35 Teach Me activities', () => structure(committed));

console.log('\nNegative controls');
ok('a hand edit to the committed guide is caught', () => {
  const edited = committed.replace('Champa rice', 'Champa wheat');
  assert.notStrictEqual(edited, committed, 'control did not change anything');
  assert.throws(() => assert.strictEqual(edited, built));
});
ok('a card that drifted from its era guide is caught', () => {
  const drifted = { ...finalCards, '2.3': finalCards['2.3'].replace('monsoon', 'trade') };
  assert.throws(() => cardsMatch(drifted));
});
ok('a missing card is caught', () => {
  const start = committed.indexOf('<div class="topic" id="topic-4-6">');
  const end = committed.indexOf('<div class="topic" id="topic-4-7">');
  assert.throws(() => structure(committed.slice(0, start) + committed.slice(end)));
});
ok('a missing Teach Me activity is caught', () => {
  assert.throws(() => structure(committed.replace(/\n    \{id:'topic-5-2'[^\n]*/, '')));
});

if (failures) { console.log(`\n${failures} failed`); process.exit(1); }
console.log('\nall passed');
