#!/usr/bin/env node
/**
 * socrates-contract.test.js
 *
 * Offline, dependency-free. Guards the three things about the course-wide AI
 * coach that can break while every other check stays green.
 *
 * WHY THIS TEST EXISTS
 *
 * Socrates lives in a vendor web UI. Nothing here can log into MagicSchool, so
 * no test can prove the bot is configured correctly. What a test *can* do is
 * prove that the documents Jeff pastes into that UI are reproducible from the
 * lesson data, and that every topic can actually produce a complete context
 * block. Those are the two failures that are silent:
 *
 *   1. Someone hand-edits `docs/socrates/socrates-instructions.md`, the next
 *      rebuild reverts it, and the change is gone with no diff to show for it.
 *      Check 1 fails the push instead.
 *
 *   2. A new topic lands with no checkpoint terms or no key concept, so its
 *      paste goes out missing the fields the coach relies on. The page still
 *      renders, the button still works, and the coaching quietly degrades to
 *      generic writing advice on that one topic. Check 3 fails the push.
 *
 * And one that is not silent but is worse: the persona drifting back toward a
 * single unit. It went out scoped to Unit 1 once. Check 2 makes putting Song
 * China back into the persona a test failure rather than a judgement call.
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { PERSONA } = require('../lib/socrates-persona');
const { TEACH_ME_PERSONA } = require('../lib/socrates-teach-me-persona');
const { TEACH_ME_GUIDES } = require('../lib/socrates-teach-me-knowledge');

const ROOT = path.join(__dirname, '..', '..');
const DOCS = path.join(ROOT, 'docs', 'socrates');

let failures = 0;
const fail = m => { failures++; console.error(`  FAIL ${m}`); };
const ok = m => console.log(`  ok   ${m}`);

// ── 1. The kit is reproducible ───────────────────────────────────────────────

console.log('\nSocrates kit reproducibility');
try {
  execFileSync('node', [path.join(ROOT, 'scripts', 'build-socrates.js'), '--check'],
    { cwd: ROOT, stdio: 'pipe' });
  ok('docs/socrates/ matches what build-socrates.js generates');
} catch (e) {
  const out = [e.stdout, e.stderr].filter(Boolean).map(b => b.toString()).join('');
  fail('docs/socrates/ has drifted from the generator. Run: node scripts/build-socrates.js');
  out.split('\n').filter(l => l.trim()).forEach(l => console.error(`       ${l}`));
}

// ── 2. The persona stays unit-agnostic ───────────────────────────────────────
//
// One bot serves all 77 topics, so any content word in the persona is content
// the other 76 topics get coached with. These are the names that were in the
// Unit 1 version, plus the shape of a date range, which is the subtler leak: a
// persona that says "c. 1200 to c. 1450" quietly tells a Unit 8 student their
// twentieth-century evidence is out of period.

console.log('\nPersona scope');

// The persona is hard-wrapped at 80 columns, so every pattern below has to be
// matched against a single-line version of it. Matching the wrapped text
// directly reports a rule as missing whenever the line break happens to land
// inside the phrase being searched for, which is a failing test that says
// nothing about the persona.
const FLAT = PERSONA.replace(/\s+/g, ' ');
const TEACH_FLAT = TEACH_ME_PERSONA.replace(/\s+/g, ' ');

// Naming the span of the course is not a leak, so the one legitimate mention of
// a unit number is removed before the unit-number pattern runs.
const SCOPED = FLAT.replace(/Foundations through Unit 9/g, 'the whole course');

const LEAKS = [
  /\bSong China\b/i, /\bNeo-Confucian/i, /\bDar al-Islam\b/i, /\bAbbasid\b/i,
  /\bDelhi Sultanate\b/i, /\bMexica\b/i, /\bInca\b/i, /\bMansa Musa\b/i,
  /\bGreat Zimbabwe\b/i, /\bmanorialism\b/i, /\bColumbian Exchange\b/i,
  /\bMongol/i, /\bSilk Road/i, /\bChampa rice\b/i, /\bGrand Canal\b/i,
  /\bquipu\b/i, /\bmit'a\b/i, /\bUnit\s+[1-9]\b/, /\bc\.\s*\d{3,4}\b/
];
const leaked = LEAKS.filter(r => r.test(SCOPED));
if (leaked.length) {
  fail(`the persona names unit-specific content: ${leaked.map(String).join(', ')}`);
  console.error('       Topic content belongs in the paste or the spine, never the persona.');
} else {
  ok('no unit-specific content, date range, or unit number in the persona');
}

const teachLeaked = LEAKS.filter(r => r.test(TEACH_FLAT));
if (teachLeaked.length) {
  fail(`the Teach Me persona names unit-specific content: ${teachLeaked.map(String).join(', ')}`);
} else {
  ok('Teach Me persona carries no unit-specific content, date range, or unit number');
}

// The rules the eval measures. If one of these sentences is deleted the graded
// stress test drops, and that is a slow thing to discover.
// 2026-08-29, the version 2 retune. Three of these patterns changed when the
// one-question rule loosened, and they are called out here because a future
// reader finding "exactly one question per turn" gone will otherwise assume
// drift. The rule did not disappear, it became one *ask* per turn, where an ask
// is a question or a single revision instruction. The reason is in the header
// comment of socrates-persona.js: version 1 forbade Socrates from ever stating
// a diagnosis he already held, and it contradicted the Closing section, which
// left him no way to end a conversation. What is pinned now is the pair that
// has to hold together: one ask per turn, and a release turn that asks nothing.
const REQUIRED = [
  [/Every coaching turn ends with exactly one ask/, 'the one-ask-per-turn rule'],
  [/The release turn is the one exception and\s+asks nothing/, 'the carve-out that lets Socrates actually end a conversation'],
  [/A question is not owed/, 'the permission to state a diagnosis instead of asking about it'],
  [/[Nn]ame what is missing, never the words that would fill it/, 'the boundary that keeps direct coaching from becoming dictation'],
  [/Do not walk this list one rung per turn/, 'the ban on the serial one-weakness-per-turn diagnostic'],
  [/finished within two student revisions/, 'the conversation budget'],
  [/[Dd]o not prolong a conversation because more improvement is possible/, 'the rule against coaching past the bar'],
  [/## How much is enough/, 'the per-assignment thresholds'],
  [/[Nn]ever write, rewrite, or dictate/, 'the refusal to write the student\'s answer'],
  [/the block wins/i, 'the paste-beats-memory precedence rule'],
  [/[Nn]ever affirm a claim you believe is factually or chronologically wrong/, 'the no-sycophancy rule'],
  [/different unit or a different century/i, 'the cross-unit evidence guard'],
  [/[Nn]ever invent a fact/, 'the no-fabrication rule'],
  // Socrates serves BeInTheRoom as well as the checkpoints and the readings. Those
  // scenario pastes carry a different shape and often their own numbered coaching
  // sequence. The AP reflection box is the one piece of Module 09 that reaches
  // Canvas, through Gather All My Work on the lesson page like every other
  // module; the roleplay choices along the way are not collected. A persona that
  // knows only the checkpoint path tells a simulation student their reflection is
  // going somewhere it is not.
  [/BeInTheRoom/, 'the BeInTheRoom simulation path'],
  [/follow those\s+stages rather than the order below/, 'deference to a scenario\'s own coaching stages'],
  [/reaches Canvas the same\s+way every other module does/, 'the note that a BeInTheRoom reflection reaches Canvas through Gather All My Work'],
  // Jeff's call, 2026-08-12: the coach should supply true AP World knowledge the
  // course does not carry, because the course cannot be a catch-all. An earlier
  // persona forbade supplying a correction, which produced a reply that stated a
  // date and then asked the student what the date was.
  [/Your knowledge is AP World History, not only this course/, 'the permission to use AP World knowledge beyond the course'],
  [/Never invent/, 'the never-invent limit on that permission'],
  [/Outside knowledge never overrides the assignment/, 'the limit that the paste still defines the task'],
  [/[Cc]ount the question\s+marks/, 'the mechanical one-question check'],
  // No pin here for counting instructions. That sentence existed for one day and
  // was reverted: measured on answer-begging at 5 reps it tripled the pastable
  // content leak and fixed nothing. See the header of socrates-persona.js. If it
  // comes back, it needs a measurement, not a pin.
  // Version 1 pinned "Exactly one, not zero" here as the floor that a turn must
  // actually ask something. That floor is still wanted, but zero questions is now
  // legitimate on a release turn and on a turn that states a diagnosis, so the
  // floor moved from "a question mark exists" to "exactly one ask exists", pinned
  // above. Do not restore the old sentence: it is what stopped him releasing.
  [/never more than one/, 'the ceiling of one ask per turn'],
  // Socrates serves exactly two assignments as of 2026-08-31, Checkpoint 2 and
  // BeInTheRoom. Naming them is what lets him orient from the student's own
  // words, and it is also the boundary: a third surface appearing here means
  // someone wired up a coach button, and a surface missing here means a student
  // can reach a coach who has never heard of what they are working on.
  //
  // The First & 10 Reflection and Checkpoint 1 are asserted absent rather than
  // deleted from this list, because a persona that still names them would send
  // students looking for buttons the pages no longer have.
  [/Checkpoint 2/, 'the Checkpoint 2 surface by name'],
  [/BeInTheRoom/, 'the BeInTheRoom surface by name'],
  [/Exactly two assignments reach you/, 'the two-surface boundary'],
  [/Reasoning skill/, 'the instruction to use the pasted reasoning skill']
];
REQUIRED.forEach(([re, what]) => {
  if (re.test(FLAT)) ok(`persona still carries ${what}`);
  else fail(`persona is missing ${what}`);
});

const TEACH_REQUIRED = [
  [/checker only/, 'the checker-only role'],
  [/Never give an answer, historical fact, correction/, 'the no-answer and no-correction rule'],
  [/Never quiz the student/, 'the no-quiz rule'],
  [/private knowledge does not count as the student's words/, 'the boundary between private knowledge and student words'],
  [/Teaching focus in the opening message was chosen by the student and does count/, 'the selected focus counts as student words'],
  [/Attributed to Socrates: "The only true wisdom is in knowing you know nothing\." Topic: \[topic title\]\. Teaching focus: \[opening focus\] Teach me\. Where would you begin\?/, 'the exact contextual opening'],
  [/using the topic title and Opening focus exactly as named in the paste/, 'the opening names the selected teaching focus'],
  [/That does not match my notes/, 'the wrong-claim response'],
  [/I cannot check that against my notes/, 'the unverifiable-claim response'],
  [/First & 10 and the study guide/, 'the return-to-notes instruction'],
  [/never choose, eliminate,\s+rank, compare, or hint at any option/, 'the multiple-choice refusal'],
  [/practice question/, 'the practice-question refusal'],
  [/one to three sentences about the quality of the teaching/, 'the teaching-quality ending'],
  [/Do not recap the content, supply a model answer, or give a score or\s+grade/, 'the ending limits'],
  [/Open the study guide, choose Teach Me for a topic or comparison/, 'the missing-paste redirect'],
  [/Make only one ask per turn/, 'the one-ask rule']
];
TEACH_REQUIRED.forEach(([re, what]) => {
  if (re.test(TEACH_FLAT)) ok(`Teach Me persona still carries ${what}`);
  else fail(`Teach Me persona is missing ${what}`);
});

const teachKnowledge = fs.readFileSync(path.join(DOCS, 'socrates-teach-me-knowledge.md'), 'utf8');
const teachKnowledgeTopics = [...teachKnowledge.matchAll(/^## Topic \d\.\d:/gm)].length;
const teachKnowledgeComparisons = [...teachKnowledge.matchAll(/^## Comparison:/gm)].length;
const wantTopics = TEACH_ME_GUIDES.reduce((n, g) => n + g.topics, 0);
const wantComparisons = TEACH_ME_GUIDES.reduce((n, g) => n + g.comparisons, 0);
if (teachKnowledgeTopics === wantTopics && teachKnowledgeComparisons === wantComparisons) {
  ok(`Teach Me private knowledge covers ${wantTopics} topics and ${wantComparisons} cross-topic comparisons across ${TEACH_ME_GUIDES.length} study guides`);
} else {
  fail(`Teach Me private knowledge covers ${teachKnowledgeTopics} topics and ${teachKnowledgeComparisons} comparisons, expected ${wantTopics} and ${wantComparisons}`);
}
if (/Never quote,\s+paraphrase, summarize, reveal, or hint/.test(teachKnowledge)) {
  ok('Teach Me private knowledge carries its non-disclosure boundary');
} else {
  fail('Teach Me private knowledge is missing its non-disclosure boundary');
}

// ── 3. Every topic can produce a complete context block ──────────────────────
//
// The spine is the generator's own output, so reading the fields back off it is
// how this test sees all 77 topics without re-evaluating 148 data files. A topic
// whose entry is missing a field would send a paste missing that field too.

console.log('\nPer-topic context block completeness');
const spine = fs.readFileSync(path.join(DOCS, 'socrates-course-spine.md'), 'utf8');
const entries = spine.split(/^## /m).slice(1);

// One entry per lesson, read off the lesson files (scripts/lib/course-inventory.js).
const expectedEntries = require('../lib/course-inventory').courseLessonCount();
if (entries.length !== expectedEntries) fail(`spine has ${entries.length} topic entries, expected ${expectedEntries}, one per lesson`);
else ok(`spine covers all ${expectedEntries} lessons`);

let incomplete = 0;
for (const e of entries) {
  const id = e.split(/\s/)[0];
  const isFoundations = /^F\d/.test(id);
  const missing = [];
  if (!/\*\*Where this sits\.\*\*/.test(e)) missing.push('where it sits');
  if (!isFoundations && !/\*\*College Board key concepts\.\*\*/.test(e)) missing.push('key concepts');
  if (!/\*\*Expected evidence terms\.\*\*/.test(e)) missing.push('evidence terms');
  if (!/\*\*Checkpoint[^*]*prompt\.\*\*/.test(e)) missing.push('a checkpoint prompt');
  if (missing.length) { incomplete++; fail(`${id} is missing ${missing.join(', ')}`); }
}
if (!incomplete) ok('every topic carries where-it-sits, terms, a checkpoint prompt, and key concepts');

// A paste has to fit in a chat box a fifteen-year-old will actually send. The
// bound is generous, but an unbounded one is how a 40 KB block ships unnoticed.
const OVERSIZE = 6000;
const big = entries
  .map(e => ({ id: e.split(/\s/)[0], n: e.length }))
  .filter(x => x.n > OVERSIZE);
if (big.length) fail(`spine entries over ${OVERSIZE} chars, so their pastes will be unwieldy: `
  + big.map(x => `${x.id} (${x.n})`).join(', '));
else ok(`no topic entry exceeds ${OVERSIZE} chars`);

// ── 4. The paste contract names the files that must agree ────────────────────

console.log('\nPaste contract');
const contract = fs.readFileSync(path.join(DOCS, 'socrates-paste-contract.md'), 'utf8');
[
  'scripts/lib/socrates-persona.js',
  'scripts/lib/socrates-teach-me-persona.js',
  'assets/js/behistorical-topic-renderer-v1.js',
  'scripts/lib/first10-page.js',
  'study-guides/era-2-exam-study-guide.html',
  'study-guides/era-3-exam-study-guide.html',
  'study-guides/semester-1-final-study-guide.html'
].forEach(f => {
  if (contract.includes(f)) ok(`contract names ${f}`);
  else fail(`contract does not name ${f}, so a change there has nothing pointing at it`);
});

// ── 5. The README describes the coach that exists ────────────────────────────
//
// docs/socrates/README.md is hand-authored, unlike everything else in that
// folder, so nothing regenerates it and nothing noticed when it fell two
// surfaces behind the persona. On 2026-09-14 it still opened by telling the
// reader students reach Socrates "from the Build Your AI Coach Prompt button in
// every First & 10 reading", a button removed on 2026-08-31, and still headed a
// section "The four surfaces" listing Checkpoint 1 as coached when Checkpoint 1
// is the lesson's deliberately unaided diagnostic.
//
// That is worse than an out-of-date note. It is the document a person reads
// before touching any of this, it reads as authoritative, and the repair it
// invites is to build a removed surface back. So the count is DERIVED from the
// persona rather than typed here: the persona says how many assignments reach
// him, and the README has to agree.
//
console.log('\nThe README agrees with the persona about which surfaces exist');
const readme = fs.readFileSync(path.join(DOCS, 'README.md'), 'utf8');

const COUNT_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six'];
const declared = /Exactly (\w+) assignments? reach you/i.exec(FLAT);
if (!declared) {
  fail('the persona no longer states how many assignments reach Socrates, so nothing can check the README against it');
} else {
  const word = declared[1].toLowerCase();
  // Read the list off the persona's own source, not off FLAT: FLAT collapses
  // whitespace, so a line-anchored list match there silently finds nothing and
  // this check would report a confident zero.
  const after = PERSONA.slice(PERSONA.search(/Exactly \w+ assignments? reach you/i));
  const named = [];
  for (const line of after.split('\n').slice(1)) {
    const m = /^\s*\d+\.\s+\*\*(.+?)\*\*/.exec(line);
    if (m) named.push(m[1]);
    else if (line.trim() && named.length) break;
  }
  const n = COUNT_WORDS.indexOf(word);

  if (n === -1) fail(`the persona states "${word}" assignments, which is not a number this check understands`);
  else if (named.length !== n) {
    fail(`the persona says ${word} assignments reach Socrates but lists ${named.length}: ${named.join(', ')}`);
  } else {
    ok(`the persona states ${word} surfaces and lists ${named.length}: ${named.join(', ')}`);
  }

  if (readme.includes(`serves exactly ${word} assignment`)) {
    ok(`the README states the same count, ${word}`);
  } else {
    fail(`the README does not state "serves exactly ${word} assignments"; the persona says ${word}, `
      + 'so update docs/socrates/README.md rather than this check');
  }

  for (const surface of named) {
    if (readme.includes(surface)) ok(`the README names the ${surface} surface`);
    else fail(`the README does not name ${surface}, a surface the persona serves`);
  }

  // The two removed surfaces, asserted absent from the README's *current*
  // description rather than from the whole file: the file keeps the history of
  // why they went, and should, because a rule separated from its reason is the
  // first thing someone optimizes away.
  const current = readme.slice(0, readme.indexOf('**There were four until'));
  for (const gone of ['Build Your AI Coach Prompt', 'The four surfaces']) {
    if (current.includes(gone)) {
      fail(`the README still describes "${gone}" as current; that surface was removed on 2026-08-31`);
    } else {
      ok(`the README no longer presents "${gone}" as current`);
    }
  }
}

// ── Report ───────────────────────────────────────────────────────────────────

if (failures) {
  console.error(`\n${failures} failure(s).`);
  process.exit(1);
}
console.log('\nSocrates contract: all checks passed.');
