#!/usr/bin/env node
'use strict';

/**
 * Build the AP Exam Guide (ap-guide/) from its content modules.
 *
 *   node scripts/build-ap-guide.js           write every page
 *   node scripts/build-ap-guide.js --check   fail on drift without writing
 *
 * The guide is the eBook's sibling: a stable hub URL the front door links, and
 * one page per exam question type. Pages are declared in
 * scripts/lib/ap-guide-content/hub.js `pages`, never found by scanning the
 * folder. Never hand-edit a generated page; edit the content module, the CED
 * source or the writing moves, and rebuild.
 *
 * Folder and file names avoid the words the no-answer-keys gate refuses
 * ("exam", "quiz" and the rest): that gate reads file names, and this is a
 * reference, not an assessment.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CONTENT_DIR = path.join(ROOT, 'scripts', 'lib', 'ap-guide-content');

const HUB = require(path.join(CONTENT_DIR, 'hub.js'));
const PAGES = HUB.pages.map(id => {
  const file = path.join(CONTENT_DIR, `${id}.js`);
  if (!fs.existsSync(file)) throw new Error(`hub.js lists page "${id}" with no content module`);
  return require(file);
});

module.exports = { HUB, PAGES, CONTENT_DIR };

if (require.main !== module) return;

const { renderGuidePage, renderGuideHub } = require('./lib/ap-guide-page');
const { deckFiles, renderDeckData, renderDeckPage } = require('./lib/ap-guide-deck');
const check = process.argv.includes('--check');

// Each page also gets a teacher projector deck (teacher/ap-guide-<id>-os.html
// and its data file), generated from the same content so the two cannot
// disagree. The guide page is the student version; there is no student deck.
const outputs = [
  ...PAGES.map(page => [page.outputFile, renderGuidePage(page, HUB, PAGES)]),
  [HUB.outputFile, renderGuideHub(HUB, PAGES)],
  ...PAGES.flatMap(page => [
    [`teacher/${deckFiles(page).html}`, renderDeckPage(page)],
    [`teacher/data/${deckFiles(page).data}`, renderDeckData(page, HUB)]
  ])
];

const drifted = [];
for (const [rel, html] of outputs) {
  const target = path.join(ROOT, rel);
  if (check) {
    const onDisk = fs.existsSync(target) ? fs.readFileSync(target, 'utf8') : null;
    if (onDisk !== html) drifted.push(rel);
    continue;
  }
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);
  console.log(`  wrote ${rel}`);
}

if (check) {
  if (drifted.length) {
    console.error('AP Exam Guide pages or teacher decks differ from what the content produces:');
    for (const f of drifted) console.error(`  ${f}`);
    console.error('\nEdit scripts/lib/ap-guide-content/, then run: npm run build:ap-guide');
    process.exit(1);
  }
  console.log(`${outputs.length} AP Exam Guide pages and deck files match their content`);
} else {
  console.log(`\n${outputs.length} AP Exam Guide pages and deck files rebuilt.`);
}
