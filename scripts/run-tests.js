#!/usr/bin/env node
'use strict';

/**
 * One command that runs the checks, so nobody has to remember all of them.
 *
 *   node scripts/run-tests.js offline    validate.js + the dependency-free tests
 *   node scripts/run-tests.js browser    the Chromium tests
 *   node scripts/run-tests.js all        both suites
 *
 * The exit codes here are the point. Every browser test in this repo exits 2
 * when playwright-core is absent, which is a deliberate "skipped", not a
 * failure: validate.js has to stay runnable on a bare checkout, so the browser
 * dependency is never installed by default. This runner honours that. A skip
 * prints as SKIP and does not fail the run.
 *
 * That tolerance is exactly wrong in CI, where playwright IS installed and a
 * skip means the install broke. `--strict` turns every skip into a failure, so
 * a browser job cannot pass by quietly running nothing. Use it wherever the
 * dependency is supposed to be present.
 *
 *   node scripts/run-tests.js browser --strict
 */

const { spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const ROOT = path.resolve(__dirname, '..');

const R = '\x1b[31m', G = '\x1b[32m', Y = '\x1b[33m', C = '\x1b[36m';
const W = '\x1b[1m', D = '\x1b[2m', X = '\x1b[0m';

// Two suites, because they have different dependency stories. Offline runs on a
// bare checkout; browser needs playwright-core and a Chromium binary.
const SUITES = {
  offline: [
    ['scripts/test/unit45-atlases.test.js', 'Units 4–5 atlases: content, geography, hub integration, and negative controls'],
    ['scripts/test/unit3-atlas.test.js', 'Unit 3 atlas: reviewed evidence, geographic scope, and visual-only hub'],
    ['scripts/test/unit1-atlas.test.js', 'Unit 1 atlas: regional coverage and visual-only hub'],
    ['scripts/test/unit2-atlas.test.js', 'Unit 2 atlas: visual-only content, canonical sources, and hub integration'],
    ['scripts/validate.js', 'structure, capture wiring, image integrity'],
    ['scripts/test/besurreal-render.test.js', 'Module 04 BeSurreal renders a full scene on every unit lesson, no "undefined"'],
    ['scripts/check-module07-authored.js', 'Units converted to one authored Module 07 evidence pool'],
    ['scripts/test/no-hotlinked-commons.test.js', 'No student-facing picture is hotlinked from Wikimedia Commons'],
    ['scripts/check-firestore-rules.js', 'Firestore rules not loosened into the shape that leaks everything'],
    ['scripts/test/remote-firebase-config.test.js', 'the iPad remote uses the backup\'s Firebase project and defaults to it on both devices'],
    ['scripts/test/canvas-paragraphs.test.js', 'Canvas blank-line round trip'],
    ['scripts/test/canvas-rich-clipboard.test.js', 'Canvas rich hierarchy + HTML/plain clipboard contract'],
    ['scripts/test/canvas-zip.test.js', 'zip reader + CLI/browser CSV parity'],
    ['scripts/test/canvas-paste-page.test.js', 'Canvas paste pages carry the .md blocks byte for byte'],
    ['scripts/test/readings-reproducible.test.js', 'generated readings match the content model'],
    ['scripts/test/builder-check.test.js', 'builder --check catches a hand edit, names the file and writes nothing'],
    ['scripts/test/save-health.test.js', 'a failed draft save is counted, not lost'],
    ['scripts/test/sync-engine.test.js', 'backup engine: restore, never overwrite, never write empty, bounded writes, sign-in domains'],
    ['scripts/test/class-pulse-engine.test.js', 'Class Pulse reader: every topic\'s checkpoint contract verbatim, no identifiers sent, fail-closed replies'],
    ['scripts/test/class-pulse-roster.test.js', 'Class Pulse class-list setup: private file, students only, nothing written on a dry run'],
    ['scripts/test/backup-lookup.test.js', 'one-student backup lookup: read only, district accounts only, writing shown for one topic only when asked'],
    ['scripts/test/class-pulse-model-file.test.js', 'Class Pulse model answers file: one paragraph per criterion, notes never shown, nothing loaded silently'],
    ['scripts/test/class-pulse-reader-build.test.js', 'the Class Pulse Reader carries the current engine and handoff, and uses Claude only to read'],
    ['scripts/test/class-pulse-handoff.test.js', 'Class Pulse by copy and paste: off for real writing, nothing identifying copied, every pasted rating checked'],
    ['scripts/test/teaching-os-architecture.test.js', 'Teaching OS shared architecture and student-deck source of truth'],
    ['scripts/test/slide-templates.test.js', 'slide templates: one library, wired into every renderer, AI label enforced'],
    ['scripts/test/deck-key-concepts.test.js', 'Key Concept band: every deck tags its own topic\'s KCs, and every renderer draws the band'],
    ['scripts/test/asset-versions.test.js', 'deploy-time version stamp changes only tag values'],
    ['scripts/test/custom-domain.test.js', 'the site stays on behistorical.com: CNAME, Canvas links, no old-address links'],
    ['scripts/test/no-answer-keys.test.js', 'no exam, quiz or answer key is committed (everything here is public)'],
    ['scripts/test/foundations-golden.js', 'Foundations content vs the hand-authored originals'],
    ['scripts/test/readings-golden.js', 'the unit readings vs the hand-authored originals'],
    ['scripts/test/socrates-contract.test.js', 'AI coach kit reproducible, persona unit-agnostic'],
    ['scripts/test/final-study-guide.test.js', 'Semester 1 Final Study Guide: reproducible, era cards byte-identical, every topic has Teach Me'],
    ['scripts/test/writing-moves.test.js', 'Writing moves and Yukichi: generated files reproduce, CED citations resolve, no point language, pages load the data'],
    ['scripts/test/ap-guide.test.js', 'AP Exam Guide: CED rubric rows, shared writing moves, no model echoes a graded prompt, College Board links only'],
    ['scripts/test/module-reading.test.js', 'Module reading layout: lossless paragraph/list structure and shared renderer copies'],
    ['scripts/test/readings-parse.test.js', 'every reading\'s script block is valid JavaScript, one reading per lesson'],
    ['scripts/test/ap-practice-units12.test.js', 'Units 1-2 AP practice rigor and CED alignment'],
    ['scripts/test/ced-source.test.js', 'the story starts from the CED: lesson data, contracts, story maps and story drafts match the College Board source'],
    ['scripts/test/day-plans.test.js', 'paired-day plans: both rooms run every activity, Silver keeps its writing time, the opener points at real slides, teacher only'],
    ['scripts/test/combined-lessons.test.js', 'combined lessons: the id rule, the backup key shape, and both topic numbers wherever a student reads the topic'],
    ['scripts/test/evidence-text-card.test.js', 'Evidence Lab text cards draw every word of the excerpt they were given'],
    ['scripts/test/region-chapters.test.js', 'the eBook\'s By Region chapters retell the CED: real Key Concept codes, every one covered, links that land'],
    ['scripts/test/ced-unit2-contract.test.js', 'Unit 2 canonical CED coverage =100%'],
    ['scripts/test/unit2-instructional-coherence.test.js', 'Unit 2 cross-surface traceability + assessment alignment'],
    ['scripts/test/ced-unit3-contract.test.js', 'Unit 3 canonical/runtime CED coverage =100%'],
    ['scripts/test/unit3-instructional-coherence.test.js', 'Unit 3 cross-surface traceability + assessment alignment'],
    ['scripts/test/ced-unit4-contract.test.js', 'Unit 4 canonical/runtime CED coverage'],
    ['scripts/test/unit4-instructional-coherence.test.js', 'Unit 4 cross-surface traceability + assessment alignment'],
    ['scripts/check-style.js', 'American English, date form, note labels'],
    ['scripts/test/image-check-throttle.test.js', 'rate limiting is not reported as a broken image'],
    ['scripts/test/evidence-image-surgery.test.js', 'Module 07 image candidates splice the right bytes'],
    ['scripts/test/schedule-cohorts.test.js', 'green/silver alternation, due dates, generated board and Canvas events'],
    ['scripts/test/topic-parts.test.js', 'a topic taught over two class days: numbered days, each day\'s targets on the board, one Canvas event per day and one assignment'],
    ['scripts/test/teacher-today.test.js', 'the Today panel routes a date to the right teacher surface'],
    ['scripts/test/topic-audit-coverage.test.js', 'topic audit records, coverage index, and the freshness check going quiet']
  ],
  browser: [
    ['scripts/test/module-reading.browser.test.js', 'Module reading clarity: source choices, response labels, text preservation and mobile layout'],
    ['scripts/test/yukichi-bridge.browser.test.js', 'Yukichi: assignment and draft copy, source context, revision capture, and clipboard/popup fallbacks'],
    ['scripts/test/sync-page.test.js', 'backup on the real lesson pages: off by default, restore, typing, conflicts, Foundations'],
    ['scripts/test/class-pulse-submit.test.js', 'Class Pulse Submit: off as shipped, receipt fingerprint, kept out of Canvas, restored with the answer'],
    ['scripts/test/class-pulse-reader.test.js', 'Class Pulse Reader: one answer at a time, one retry, stops on a usage limit, keeps nothing'],
    ['scripts/test/class-pulse-page.test.js', 'Class Pulse teacher page: every topic\'s criteria, no network, projector safe, every student counted'],
    ['scripts/test/unit45-atlases.browser.test.js', 'Units 4–5 atlases: all views, keyboard, responsive hubs, and negative controls'],
    ['scripts/test/unit3-atlas.browser.test.js', 'Unit 3 atlas: direct clicks, keyboard, touch, and responsive hub'],
    ['scripts/test/unit1-atlas.browser.test.js', 'Unit 1 atlas: regional map interaction and responsive embed'],
    ['scripts/test/unit2-atlas.browser.test.js', 'Unit 2 atlas: direct map clicks, keyboard, touch, and responsive hub embed'],
    ['scripts/test/modal-focus.unit.js', 'unit lesson modal focus contract'],
    ['scripts/test/module-navigation.browser.test.js', 'every topic: module arrows, drafts, focus, endpoints and mobile layout'],
    ['scripts/test/module-grid.unit.browser.test.js', 'unit lesson module grid: ten modules, Module 09 BeInTheRoom or coming soon'],
    ['scripts/test/modal-focus.foundations.js', 'foundations modal focus contract'],
    ['scripts/test/canvas-rich-clipboard.browser.js', 'Canvas rich clipboard end-to-end on Topic 1.1'],
    ['scripts/test/lecture-deck.test.js', 'lecture deck flow, scroll lock, video block'],
    ['scripts/test/teaching-os-deck-overflow.test.js', 'Teaching OS student decks fit their frame'],
    ['scripts/test/slide-templates.browser.test.js', 'slide templates fit, label AI images, and draw on every Teaching OS page'],
    ['scripts/test/slide-steps.browser.test.js', 'a click-by-click slide steps on every press, the projector follows, and the next press moves on'],
    ['scripts/test/key-concept-band.browser.test.js', 'Key Concept band draws on every tagged slide, fits its wording, and covers nothing'],
    ['scripts/test/teaching-os-briefing.browser.test.js', 'Briefing opens, shares, and stays off the projector on every Teaching OS page'],
    ['scripts/test/teaching-os-projection.browser.test.js', 'projector follows the teacher, never shows Teacher Preflight, and the iPad Remote loads'],
    ['scripts/test/teaching-os-presenter.browser.test.js', 'native fullscreen, exit recovery, and readable teacher notes on every Teaching OS deck'],
    ['scripts/test/teaching-os-remote.browser.test.js', 'the backup ntfy relay (?relay=ntfy): two-device handshake, slide sync, relay fallbacks, and bounded network recovery'],
    ['scripts/test/teaching-os-remote-firebase.browser.test.js', 'the default Firebase remote: staff sign-in, QR session, slide sync both ways, merged writes, reload, quota message'],
    ['scripts/test/lightbox-sweep.js', 'enlargeable images operable on every lesson'],
    ['scripts/test/confidence.test.js', 'confidence scale'],
    ['scripts/test/skills-lens.test.js', 'Skills Lens panels'],
    ['scripts/test/skills-lens-zip.test.js', 'Skills Lens zip drop + CSP lock'],
    ['scripts/test/topic-1-7-five-questions.test.js', 'Topic 1.7 five-question path'],
    ['scripts/test/topic-2-2-os.test.js', 'Topic 2.2 cinematic teaching OS and projection contract'],
    ['scripts/test/coach-prompt.test.js', 'checkpoint paste matches the Node contract'],
    ['scripts/test/socrates-teach-me-guide.test.js', 'Teach Me pastes match the reviewed fixture for every exam study guide'],
    ['scripts/test/beintheroom-capture.test.js', 'BeInTheRoom reflection survives a reopen and reaches Gather All My Work'],
    ['scripts/test/room-v2-story.test.js', 'BeInTheRoom v2 story mode plays in order; standard v2 unchanged'],
    ['scripts/test/ebook-a11y.test.js', 'eBook landmarks, focus, reflow, contrast'],
    ['scripts/test/ebook-listen.test.js', 'eBook section narration, one section at a time'],
    ['scripts/test/announcements-refresh.test.js', 'board re-reads its file when the day rolls over']
  ],
  // A third suite, because the Firestore rules have a third dependency story:
  // not a bare checkout, not Chromium, but @firebase/rules-unit-testing plus a
  // Java runtime and a running emulator. It is its own suite rather than a line
  // in `browser` so that a Chromium job cannot report green having skipped it,
  // and so the command to run it says what it needs.
  //
  //   npx firebase emulators:exec --only firestore "node scripts/run-tests.js rules --strict"
  //
  // Neither CI workflow runs this yet. That is a gap and it is written down
  // rather than papered over: scripts/check-firestore-rules.js is what actually
  // gates a push today, and it is textual.
  rules: [
    ['scripts/test/firestore-rules.test.js', 'security rules against the real Firestore engine'],
    ['scripts/test/sync-transport.test.js', 'backup requests and engine against the real rules in the emulator'],
    ['scripts/test/class-pulse-live.test.js', 'Class Pulse live: class list, submitted answers and saved ratings against the real rules']
  ]
};

/**
 * Find the Chromium binary and hand it to the tests through PW_CHROME.
 *
 * Every browser test already accepts PW_CHROME as an override, and falls back to
 * scanning PLAYWRIGHT_BROWSERS_PATH for `chromium-<n>/chrome-linux/chrome`. That
 * fallback is version-locked: Playwright 1.53 renamed the directory to
 * `chrome-linux64`, so on any current install the fallback builds a path that
 * does not exist and the launch fails with a missing-executable error that reads
 * like a broken install rather than a stale path.
 *
 * Asking playwright-core where its own binary lives is correct by construction,
 * because it is the same module the tests import. The directory scan stays as a
 * second try, widened to both layouts, for the case where a browser was
 * installed by a different Playwright version than the one resolved here.
 *
 * Returns null when nothing is found, which leaves PW_CHROME unset and lets each
 * test print its own "install playwright-core" message and exit 2.
 */
function findChromium() {
  if (process.env.PW_CHROME) return process.env.PW_CHROME;

  try {
    const p = require('playwright-core').chromium.executablePath();
    if (p && fs.existsSync(p)) return p;
  } catch (_) { /* playwright-core absent; the tests report that themselves */ }

  const base = process.env.PLAYWRIGHT_BROWSERS_PATH || '/opt/pw-browsers';
  if (!fs.existsSync(base)) return null;

  const builds = fs.readdirSync(base)
    .filter(d => /^chromium-\d+$/.test(d))
    .sort((a, b) => Number(a.split('-')[1]) - Number(b.split('-')[1]))
    .reverse();

  for (const build of builds) {
    for (const layout of ['chrome-linux64', 'chrome-linux']) {
      const exe = path.join(base, build, layout, 'chrome');
      if (fs.existsSync(exe)) return exe;
    }
  }
  return null;
}

const args = process.argv.slice(2);
const strict = args.includes('--strict');
const which = args.find(a => !a.startsWith('-')) || 'offline';

// `all` stays offline + browser deliberately. `rules` needs the emulator wrapped
// around the whole command, not a package it can locate itself, so folding it in
// would make `npm run test:all` print a SKIP that nothing can act on.
const names = which === 'all' ? ['offline', 'browser'] : [which];
if (names.some(n => !SUITES[n])) {
  console.error(`Unknown suite "${which}". Expected: offline, browser, rules, all.`);
  process.exit(2);
}

const results = [];

// Resolved once, not per test, so the browser tests cannot disagree about
// which binary they are driving.
const childEnv = { ...process.env };
if (names.includes('browser')) {
  const exe = findChromium();
  if (exe) childEnv.PW_CHROME = exe;
}

for (const suite of names) {
  console.log(`\n${C}${W}── ${suite} ${X}${D}(${SUITES[suite].length} checks)${X}`);
  if (suite === 'browser') {
    console.log(`${D}chromium: ${childEnv.PW_CHROME || 'not found, tests will report it'}${X}`);
  }

  for (const [rel, blurb] of SUITES[suite]) {
    const started = Date.now();
    const run = spawnSync(process.execPath, [rel], { cwd: ROOT, stdio: 'inherit', env: childEnv });
    const secs = ((Date.now() - started) / 1000).toFixed(1);

    let code;
    if (run.error) code = 1;
    else if (run.status === null) code = 1;
    else code = run.status;

    const skipped = code === 2 && !strict;
    const state = code === 0 ? 'PASS' : skipped ? 'SKIP' : 'FAIL';
    results.push({ rel, blurb, state, code, secs });

    const tint = state === 'PASS' ? G : state === 'SKIP' ? Y : R;
    console.log(`${tint}${W}${state}${X} ${rel} ${D}${secs}s, ${blurb}${X}`);
  }
}

const failed = results.filter(r => r.state === 'FAIL');
const skipped = results.filter(r => r.state === 'SKIP');
const passed = results.filter(r => r.state === 'PASS');

console.log(`\n${'─'.repeat(60)}`);
console.log(
  `${W}Summary${X}  |  ${G}${passed.length} passed${X}` +
  (skipped.length ? `, ${Y}${skipped.length} skipped${X}` : '') +
  (failed.length ? `, ${R}${failed.length} failed${X}` : '')
);

if (skipped.length) {
  console.log(`${Y}Skipped checks needed a browser: npm i playwright-core${X}`);
  console.log(`${D}Run with --strict to make a missing browser a failure.${X}`);
}

if (failed.length) {
  for (const f of failed) console.log(`${R}  ✗ ${f.rel} (exit ${f.code})${X}`);
  process.exit(1);
}

console.log(`${G}${W}All checks passed.${X}`);

