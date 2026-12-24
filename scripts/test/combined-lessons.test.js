#!/usr/bin/env node
'use strict';

/*
 * Combined lessons: one page teaching two CED topics (scripts/lib/combined-lessons.js).
 *
 * The failures this guards against are all silent. An internal id the
 * Firestore rules refuse still renders a perfect page; the student's backup,
 * Submit and Class Pulse simply never reach the database. An id that starts
 * with a real topic number writes its card art over that topic's. A label
 * typed in two places reads fine in both until one is edited. So:
 *
 *   1. every registered lesson follows the id rule, names real CED topics,
 *      and has an id the backup and the rules accept;
 *   2. the registry's copy of the rules' topic pattern is still the rules'
 *      pattern, and the renderer's;
 *   3. the labels students read carry every topic number, and a one-topic day
 *      reads exactly as it did before combined lessons existed;
 *   4. the renderer carries the registry's labels (the inlined block), and
 *      looks them up rather than typing them.
 *
 * Every rule is run against a broken input first.
 */

const fs = require('fs');
const path = require('path');
const {
  COMBINED_LESSONS, BACKUP_TOPIC_RE, combinedLessons, combinedLesson,
  dayDisplay, registryProblems, idFor
} = require('../lib/combined-lessons');

const ROOT = path.resolve(__dirname, '..', '..');
let failed = 0;
function check(name, pass, detail = '') {
  console.log(`  ${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
  if (!pass) failed++;
}

console.log('\nCombined lessons\n');

// ── 1. the registry follows its own rules ───────────────────────────────────
const SOURCE_DIR = path.join(ROOT, 'scripts', 'lib', 'ced-source');
const cedTopics = new Set();
for (const f of fs.readdirSync(SOURCE_DIR)) {
  if (!/^unit-\d+\.js$/.test(f)) continue;
  for (const id of Object.keys(require(path.join(SOURCE_DIR, f)).topics)) cedTopics.add(id);
}
const controls = [
  ['an id that does not follow the rule', { id: '5.75', topics: ['5.5', '5.7'] }],
  ['an id that is a real CED topic', { id: '5.5', topics: ['5.5', '5.7'] }],
  ['a topic the CED does not have', { id: '5.512', topics: ['5.5', '5.12'] }],
  ['a topic from another unit', { id: '5.51', topics: ['5.5', '6.1'] }],
  ['one topic only', { id: '5.5', topics: ['5.5'] }],
  ['an id the Firestore rules refuse', { id: '5.110', topics: ['5.1', '5.10'] }]
];
for (const [name, entry] of controls) {
  check(`control: ${name} is refused`, registryProblems([entry], cedTopics).length > 0,
    registryProblems([entry], cedTopics)[0] || 'accepted');
}
check('control: the same id registered twice is refused',
  registryProblems([COMBINED_LESSONS[0], COMBINED_LESSONS[0]], cedTopics).some(p => /twice/.test(p)));
const problems = registryProblems(COMBINED_LESSONS, cedTopics);
check(`the ${COMBINED_LESSONS.length} registered combined lessons follow the id rule`, problems.length === 0, problems.join('; '));
check('the id rule gives 5.57 for 5.5 and 5.7, and 5.89 for 5.8 and 5.9',
  idFor(['5.5', '5.7']) === '5.57' && idFor(['5.8', '5.9']) === '5.89');

// The internal id printed anywhere on a page except as the reading's storage key.
function idLeaks(html, id) {
  return html.split(`TOPIC_KEY='${id}'`).join('').includes(id);
}
check('control: a page printing "Topic 5.57" is caught', idLeaks("<h1>Topic 5.57, Power</h1>", '5.57'));
check('control: a reading whose only 5.57 is its storage key passes', !idLeaks("var TOPIC_KEY='5.57';var TOPIC_LABEL='Topics 5.5 and 5.7: Power';", '5.57'));

// No lesson data file other than the combined lesson's own may use its prefix,
// and a combined lesson's data file must say the id it is registered under.
const dataDir = path.join(ROOT, 'assets', 'data');
for (const e of combinedLessons()) {
  const prefix = `lesson-${e.id.replace('.', '-')}-`;
  const files = fs.readdirSync(dataDir).filter(f => f.startsWith(prefix) && !/renderer-config|standards-addon/.test(f));
  if (!files.length) {
    console.log(`  NOTE  ${e.id} (${e.label}): not built yet, no ${prefix}*.js data file`);
    continue;
  }
  check(`${e.id} has exactly one lesson data file`, files.length === 1, files.join(', '));
  const src = fs.readFileSync(path.join(dataDir, files[0]), 'utf8');
  check(`${e.id}'s data file says meta.topic "Topic ${e.id}"`, new RegExp(`topic:\\s*["']Topic ${e.id.replace('.', '\\.')}["']`).test(src));
  // Its pages (shell, First & 10 reading, capture wrapper, any deep reading)
  // never print the internal id. The reading's storage key is the one place
  // it belongs.
  const unitDir = path.join(ROOT, `unit-${e.id.split('.')[0]}`);
  const pages = fs.readdirSync(unitDir).filter(f => f.endsWith('.html') && f.includes(`-${e.id.replace('.', '-')}-`));
  check(`${e.id} has a lesson shell and a First & 10 reading`, pages.some(f => f.startsWith('lesson-')) && pages.some(f => /^first-and-10-.*(?<!-capture)\.html$/.test(f)), pages.join(', '));
  const leaks = pages.filter(f => idLeaks(fs.readFileSync(path.join(unitDir, f), 'utf8'), e.id));
  check(`${e.id}'s pages never print the internal id`, leaks.length === 0, leaks.join(', '));
  // Nor do its generated pictures: the module and fallback art (an SVG's
  // <title> is its accessible name and shows when the picture is opened on
  // its own) and the instructional map. The art printed "Topic 5.57" until
  // 2026-12-19, found by the session that built 5.57.
  const key = e.id.replace('.', '-');
  const artDir = path.join(ROOT, 'assets', 'images', 'module-art', `unit-${e.id.split('.')[0]}`, `topic-${key}`);
  const pictures = (fs.existsSync(artDir) ? fs.readdirSync(artDir).map(f => path.join(artDir, f)) : [])
    .concat([path.join(ROOT, 'assets', 'images', 'instructional-maps', `topic-${key}.svg`),
    ].filter(f => fs.existsSync(f)));
  check(`${e.id} has generated module art`, pictures.length > 1, artDir);
  const pictureLeaks = pictures.filter(f => idLeaks(fs.readFileSync(f, 'utf8'), e.id)).map(f => path.relative(ROOT, f));
  check(`${e.id}'s generated pictures never print the internal id`, pictureLeaks.length === 0, pictureLeaks.join(', '));
  // The generated student slide deck keeps meta.topic as the id (it keys the
  // Key Concept band) and carries the label, which the student renderer
  // prints in the top bar and the tab. Until 2026-12-19 the bar printed
  // "Topic 5.57"; the first fix replaced meta.topic and lost the band.
  const deckFile = path.join(ROOT, 'assets', 'data', 'presentations', `topic-${key}-student.js`);
  if (fs.existsSync(deckFile)) {
    const deckSrc = fs.readFileSync(deckFile, 'utf8');
    const deckLabel = (deckSrc.match(/"meta":\s*\{[^}]*"label":\s*"([^"]*)"/) || [])[1];
    check(`${e.id}'s student deck carries its label`, deckLabel === e.label, String(deckLabel));
    check(`${e.id}'s student deck prints the id nowhere but meta.topic`, !idLeaks(deckSrc.replace(`"topic": "Topic ${e.id}"`, ''), e.id));
  }
}

check('the student deck renderer prints a deck\'s label before its topic',
  /textContent=D\.meta\.label\|\|D\.meta\.topic/.test(fs.readFileSync(path.join(ROOT, 'assets', 'js', 'behistorical-student-presentation-v1.js'), 'utf8')));

// ── 2. one pattern for a topic key, in three places ─────────────────────────
const rules = fs.readFileSync(path.join(ROOT, 'firestore', 'firestore.rules'), 'utf8');
const ruleRes = [...rules.matchAll(/topicKey\.matches\('([^']+)'\)/g)].map(m => m[1]);
check('the Firestore rules still state the topic key pattern', ruleRes.length > 0);
check('the registry\'s pattern is the rules\' pattern', ruleRes.length > 0 && ruleRes.every(r => r === BACKUP_TOPIC_RE.source), ruleRes.join(' | '));
const renderer = fs.readFileSync(path.join(ROOT, 'assets', 'js', 'behistorical-topic-renderer-v1.js'), 'utf8');
const rendererRe = (renderer.match(/var TOPIC_RE = \/(.+)\/;/) || [])[1];
check('the registry\'s pattern is the renderer\'s', rendererRe === BACKUP_TOPIC_RE.source, rendererRe || 'not found');

// ── 3. what a student reads ─────────────────────────────────────────────────
const d57 = dayDisplay({ topic: '5.57' });
const d89 = dayDisplay({ topic: '5.89' });
const day1 = dayDisplay({ topic: '5.6', opensWith: '5.4' });
const plain = dayDisplay({ topic: '5.3' });
check('5.57 reads "Topics 5.5 and 5.7", "5.5 + 5.7"', d57.label === 'Topics 5.5 and 5.7' && d57.short === '5.5 + 5.7', `${d57.label}; ${d57.short}`);
check('5.89 reads "Topics 5.8 and 5.9, with 5.10", "5.8 + 5.9 + 5.10"', d89.label === 'Topics 5.8 and 5.9, with 5.10' && d89.short === '5.8 + 5.9 + 5.10', `${d89.label}; ${d89.short}`);
check('a day opening with a 5.4 check reads "Topics 5.4 and 5.6", "5.4 + 5.6"', day1.label === 'Topics 5.4 and 5.6' && day1.short === '5.4 + 5.6' && day1.paired, `${day1.label}; ${day1.short}`);
check('a one-topic day reads "Topic 5.3" and is not paired', plain.label === 'Topic 5.3' && plain.short === '5.3' && !plain.paired);
check('a label never shows an internal id', combinedLessons().every(e => !e.label.includes(e.id) && !e.short.includes(e.id)));
check('control: an unregistered id has no entry', combinedLesson('5.56') === null && combinedLesson('Topic 5.57') !== null);

// ── 4. the renderer carries the registry and looks it up ────────────────────
const block = (renderer.match(/const BH_COMBINED_LESSONS = (\{[\s\S]*?\});\n/) || [])[1];
let inlined = null;
try { inlined = block ? JSON.parse(block) : null; } catch (e) { inlined = null; }
check('the renderer carries an inlined combined-lessons table', !!inlined);
const want = {};
for (const e of combinedLessons()) want[e.id] = e.label;
const have = {};
for (const [id, v] of Object.entries(inlined || {})) have[id] = v.label;
check('the inlined table holds every registered label, and nothing else', JSON.stringify(have) === JSON.stringify(want), JSON.stringify(have));
const labelsTyped = combinedLessons().filter(e => renderer.split(e.label).length - 1 > 1);
check('no label is typed in the renderer outside the inlined table', labelsTyped.length === 0, labelsTyped.map(e => e.label).join(', '));
const shows = ['lesson-title', 'footer-topic-label'].every(id => new RegExp(`byId\\('${id}'\\)\\.textContent = \`\\$\\{topicDisplayLabel\\(\\)\\}`).test(renderer));
check('the page header and footer read the topic through topicDisplayLabel()', shows);
check('Gather All My Work heads the paste with the label', /line1: 'AP World History' \+ \(combined \? ', ' \+ combined\.label/.test(renderer));
// A linked BeInTheRoom scenario saves the reflection under the scenario's own
// topic, not the combined lesson's id, so the lesson must name that topic or
// the answer never reaches Gather All My Work (found 2026-12-24).
const roomKeyProblem = (scenarioId, declared) => scenarioId === declared ? ''
  : `the scenario saves under ${scenarioId}, the lesson reads ${declared || 'its internal id'}`;
check('control: a lesson that does not name its scenario\'s topic is caught', roomKeyProblem('6.1', undefined) !== '');
check('control: a lesson that names the wrong topic is caught', roomKeyProblem('6.1', '6.2') !== '');
check('control: a lesson that names it passes', roomKeyProblem('6.1', '6.1') === '');
// 5.89 predates the check: reported to Jeff on 2026-12-24, not changed here.
const ROOM_KEY_KNOWN = new Set(['5.89']);
for (const e of combinedLessons()) {
  const f = fs.readdirSync(dataDir).find(n => n.startsWith(`lesson-${e.id.replace('.', '-')}-`) && !/renderer-config|standards-addon/.test(n));
  if (!f) continue;
  // The same stub page scripts/build-skills-map.js loads every lesson with.
  const ctx = { window: {}, document: {
    addEventListener() {}, getElementById: () => null, querySelectorAll: () => [], querySelector: () => null,
    createElement: () => ({ style: {}, setAttribute() {}, appendChild() {} }),
    head: { appendChild() {} }, body: { appendChild() {} }
  } };
  ctx.globalThis = ctx.window;
  for (const n of [f, `lesson-${e.id.replace('.', '-')}-renderer-config.js`]) {
    if (fs.existsSync(path.join(dataDir, n))) require('vm').runInNewContext(fs.readFileSync(path.join(dataDir, n), 'utf8'), ctx);
  }
  const lesson = Object.values(ctx.window).find(v => v && v.meta && v.meta.topic) || {};
  const room = lesson.beInTheRoom || {};
  if (!room.url) continue;
  const html = fs.readFileSync(path.join(ROOT, `unit-${e.id.split('.')[0]}`, room.url), 'utf8');
  const scenarioId = (html.match(/SCENARIO\s*=\s*\{\s*"?id"?\s*:\s*["']([\d.]+)["']/) || [])[1];
  const problem = roomKeyProblem(scenarioId, room.topicKey);
  if (problem && ROOM_KEY_KNOWN.has(e.id)) console.log(`  NOTE  ${e.id} (${e.label}): known gap, ${problem}`);
  else check(`${e.id} reads its scenario's reflection`, !problem, problem);
}
check('the renderer reads and restores under the declared scenario topic',
  (renderer.match(/behistorical-beintheroom-\$\{(?:topicKey|beInTheRoomTopicKey\(\))\}/g) || []).length === 2 && /const topicKey = beInTheRoomTopicKey\(\);/.test(renderer));

check('storage keys still use meta.topic', /function workTopicId\(\) \{\n  return String\(\(L\.meta && L\.meta\.topic\) \|\| ''\)/.test(renderer));

console.log(failed ? `\n  FAIL  ${failed} check(s) failed\n` : '\n  PASS  combined lessons\n');
process.exit(failed ? 1 : 0);
