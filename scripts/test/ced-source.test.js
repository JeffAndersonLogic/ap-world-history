#!/usr/bin/env node
'use strict';

/*
 * The story starts from the CED, and nothing downstream may drift from it.
 *
 * scripts/lib/ced-source/unit-N.js is the College Board's own wording for a
 * unit, transcribed from the CED PDF. Every other place this repository states
 * what the CED says is a copy, and this test fails the push when a copy
 * disagrees with the source:
 *
 *   1. the lesson data (collegeBoardKeyConcepts, read through the same loader
 *      the Key Concept band and the Socrates Kit use): the learning objective,
 *      every Key Concept code and sentence, and the illustrative examples;
 *   2. the unit's CED contract (scripts/lib/ced-unitN-contract.js);
 *   3. the unit story map (docs/UNIT-N-STORY-MAP.md): each topic's reasoning
 *      move must be the CED's reasoning process;
 *   4. every topic story draft (docs/TOPIC-N-*-STORY-DRAFT.md): it must quote
 *      the learning objective verbatim, name every Key Concept code, give the
 *      CED's reasoning process as its reasoning move, and cite the source file.
 *
 * Why this exists: on 2026-10-06 the 3.2 story was drafted from the repo's
 * copies instead of the CED. The story map had given 3.2 the reasoning move
 * "causation" where the CED says "Comparison", and the contract and story map
 * had both dropped a named example. Every check was green. A story built from
 * a copy inherits the copy's mistakes.
 *
 * Only units with a source file are checked. Adding scripts/lib/ced-source/
 * unit-N.js is how a unit comes under this rule, and it must exist before
 * that unit's first story is drafted.
 *
 * COMBINED LESSONS (scripts/lib/combined-lessons.js, 2026-12-19). A combined
 * lesson teaches two CED topics on one page, and sometimes closes with the
 * unit's synthesis topic, under an internal id (5.57) that is not a CED topic,
 * so the per-topic loop above never sees it. It is checked here against the
 * union of its topics' CED pages: every learning objective, every Key Concept
 * code and every illustrative example of every topic it names, the closing
 * topic included (5.10's page lists its "Review: Unit 5 Key Concepts" as its
 * Key Concepts, so they are in the union), each quoted as the CED prints it,
 * and nothing from any other topic. A registered lesson whose page is not
 * built yet is reported by name as not built yet, never passed in silence.
 */

const fs = require('fs');
const path = require('path');
const { loadCourse } = require('../lib/socrates-course');
const { combinedLessons, allTopics: combinedTopicsOf } = require('../lib/combined-lessons');

const ROOT = path.resolve(__dirname, '..', '..');
const SOURCE_DIR = path.join(ROOT, 'scripts', 'lib', 'ced-source');
const SOURCE_REL = unit => `scripts/lib/ced-source/unit-${unit}.js`;
// The day the CED rule was made iron-clad. See checkDraft.
const RULE_DATE = '2026-10-06';

// An em dash between words reads as a comma: the house style replaces em
// dashes in prose with commas, which is how the lesson data quotes the two
// Unit 4 Key Concepts the CED prints with one (KC-4.1.II.A and
// KC-4.1.IV.D.ii). An en dash in a range or a pairing stays a hyphen.
const norm = s => String(s == null ? '' : s)
  .replace(/<[^>]+>/g, ' ')
  .replace(/[‘’]/g, "'")
  .replace(/\s*—\s*/g, ', ')
  .replace(/[–—]/g, '-')
  .replace(/\*\*/g, '')
  .replace(/\s+/g, ' ')
  .trim();
const low = s => norm(s).toLowerCase();
const sameSet = (a, b) => a.length === b.length && a.every(x => b.includes(x));
// Unit 3 topics carry one learning objective; several Unit 4 topics carry two
// to four, each under its own thematic focus. Both shapes are read the same way.
const losOf = topic => topic.learningObjectives || [topic.learningObjective];

// A code's CED wording. The CED itself prints one Key Concept slightly
// differently on two pages (KC-4.3.II.B with and without "the" on pp. 69 and
// 72), so a copy matches if it matches the wording on any page of the source.
function cedTexts(source) {
  const byCode = {};
  for (const t of Object.values(source.topics)) {
    for (const k of t.keyConcepts) (byCode[k.code] = byCode[k.code] || new Set()).add(norm(k.text));
  }
  return byCode;
}

function examplesOf(topic) {
  return Object.values(topic.illustrativeExamples || {}).flat().map(norm);
}

function checkLesson(id, ced, lesson, texts) {
  const fails = [];
  if (!lesson) return [`${id}: no lesson data found`];
  const kcs = lesson.kcs || [];
  const lessonLos = kcs.filter(k => /Learning Objective/i.test(k.code));
  const cedLos = losOf(ced);
  if (!lessonLos.length) fails.push(`${id} lesson: no learning objective in collegeBoardKeyConcepts`);
  else {
    for (const want of cedLos) {
      const lo = lessonLos.find(k => norm(k.code) === norm(want.code));
      if (!lo) fails.push(`${id} lesson: ${want.code} is in the CED and missing from collegeBoardKeyConcepts`);
      else if (norm(lo.text) !== norm(want.text)) fails.push(`${id} lesson: ${want.code} wording differs from the CED`);
    }
    for (const lo of lessonLos) {
      if (!cedLos.some(w => norm(w.code) === norm(lo.code))) fails.push(`${id} lesson: learning objective code "${lo.code}" is not on this topic's CED page`);
    }
  }
  const lessonKcs = kcs.filter(k => !/Learning Objective/i.test(k.code));
  const want = ced.keyConcepts.map(k => k.code);
  const have = lessonKcs.map(k => norm(k.code));
  for (const c of want) if (!have.includes(c)) fails.push(`${id} lesson: Key Concept ${c} is in the CED and missing from the lesson`);
  for (const c of have) if (!want.includes(c)) fails.push(`${id} lesson: Key Concept ${c} is not on this topic's CED page`);
  for (const k of lessonKcs) {
    const ok = texts[norm(k.code)];
    if (ok && !ok.has(norm(k.text))) fails.push(`${id} lesson: ${k.code} wording differs from the CED`);
  }
  const lessonEx = lessonKcs.flatMap(k => k.examples || []).map(norm);
  const cedEx = examplesOf(ced);
  for (const e of cedEx) if (!lessonEx.includes(e)) fails.push(`${id} lesson: CED illustrative example "${e}" is missing from collegeBoardKeyConcepts`);
  for (const e of lessonEx) if (!cedEx.includes(e)) fails.push(`${id} lesson: "${e}" is listed as a CED illustrative example and the CED does not list it`);
  return fails;
}

function checkContract(id, ced, entry) {
  const fails = [];
  if (!entry) return fails;
  const los = (entry.learningObjectives || []).map(norm);
  if (!sameSet(los, losOf(ced).map(lo => norm(lo.text)))) fails.push(`${id} contract: learningObjectives differ from the CED`);
  if (!sameSet((entry.keyConcepts || []).map(norm), ced.keyConcepts.map(k => k.code))) fails.push(`${id} contract: keyConcepts differ from the CED (${(entry.keyConcepts || []).join(', ')})`);
  const cedEx = examplesOf(ced);
  const have = (entry.illustrativeExamples || []).map(norm);
  for (const e of cedEx) if (!have.includes(e)) fails.push(`${id} contract: CED illustrative example "${e}" is missing`);
  for (const e of have) if (!cedEx.includes(e)) fails.push(`${id} contract: "${e}" is not a CED illustrative example for this topic`);
  return fails;
}

// The block of a story map under "### 3.2 ...", up to the next heading.
function mapSection(md, id) {
  const re = new RegExp(`^###\\s+${id.replace('.', '\\.')}\\b[\\s\\S]*?(?=^#{2,3}\\s)`, 'm');
  const m = md.match(re);
  return m ? m[0] : null;
}

function reasoningMove(text) {
  const m = text.match(/\*\*Reasoning move:\*\*\s*([^\n]+)/i);
  return m ? m[1].trim() : null;
}

function checkMap(id, ced, md) {
  if (md == null) return [];
  const sec = mapSection(md, id);
  if (!sec) return [`${id} story map: no "### ${id}" section`];
  const move = reasoningMove(sec);
  if (!move) return [`${id} story map: no "**Reasoning move:**" line`];
  if (!low(move).startsWith(low(ced.reasoningProcess))) {
    return [`${id} story map: reasoning move "${move.slice(0, 40)}", the CED's reasoning process is ${ced.reasoningProcess}`];
  }
  return [];
}

function checkDraft(id, unit, ced, md, file) {
  const fails = [];
  const text = norm(md);
  for (const lo of losOf(ced)) if (!text.includes(norm(lo.text))) fails.push(`${file}: does not quote ${lo.code} verbatim`);
  for (const k of ced.keyConcepts) if (!text.includes(k.code)) fails.push(`${file}: does not name ${k.code}`);
  const move = reasoningMove(md);
  if (!move) fails.push(`${file}: no "**Reasoning move:**" line`);
  else if (!low(move).startsWith(low(ced.reasoningProcess))) fails.push(`${file}: reasoning move "${move.slice(0, 40)}", the CED's reasoning process is ${ced.reasoningProcess}`);
  // A draft Jeff approved before this rule existed (2026-10-06) is a record of
  // what he approved and is not edited after the fact: editing it would also mark
  // the topic stale in the audit index. Its content is still checked above.
  const approved = md.match(/\*\*Status: Approved by Jeff, (\d{4}-\d{2}-\d{2})/);
  const grandfathered = approved && approved[1] < RULE_DATE;
  if (!grandfathered && !md.includes(SOURCE_REL(unit))) fails.push(`${file}: does not cite ${SOURCE_REL(unit)} as its CED source`);
  return fails;
}

// One CED "topic" built from the pages a combined lesson covers, in order:
// every learning objective, Key Concept and illustrative example group, each
// once (KC-5.1 is printed on both the 5.7 and the 5.10 page).
function unionTopic(source, ids) {
  const out = { learningObjectives: [], keyConcepts: [], illustrativeExamples: {}, reasoningProcesses: [], missing: [] };
  for (const t of ids) {
    const ced = source.topics[t];
    if (!ced) { out.missing.push(t); continue; }
    for (const lo of losOf(ced)) if (!out.learningObjectives.some(x => x.code === lo.code)) out.learningObjectives.push(lo);
    for (const k of ced.keyConcepts) if (!out.keyConcepts.some(x => x.code === k.code)) out.keyConcepts.push(k);
    for (const [head, list] of Object.entries(ced.illustrativeExamples || {})) {
      const have = out.illustrativeExamples[head] = out.illustrativeExamples[head] || [];
      for (const e of list) if (!have.includes(e)) have.push(e);
    }
    if (ced.reasoningProcess && !out.reasoningProcesses.includes(ced.reasoningProcess)) out.reasoningProcesses.push(ced.reasoningProcess);
  }
  return out;
}

// A combined lesson's story draft quotes every learning objective, names every
// Key Concept, cites the source file, and gives each topic's CED reasoning
// process on its "**Reasoning move:**" line.
function checkCombinedDraft(unit, union, md, file) {
  const fails = [];
  const text = norm(md);
  for (const lo of union.learningObjectives) if (!text.includes(norm(lo.text))) fails.push(`${file}: does not quote ${lo.code} verbatim`);
  for (const k of union.keyConcepts) if (!text.includes(k.code)) fails.push(`${file}: does not name ${k.code}`);
  const move = reasoningMove(md);
  if (!move) fails.push(`${file}: no "**Reasoning move:**" line`);
  else for (const r of union.reasoningProcesses) if (!low(move).includes(low(r))) fails.push(`${file}: reasoning move does not name ${r}, a CED reasoning process of a topic it combines`);
  if (!md.includes(SOURCE_REL(unit))) fails.push(`${file}: does not cite ${SOURCE_REL(unit)} as its CED source`);
  return fails;
}

// Returns { fails, notBuilt }. `combined` is [{ entry, unit, source, lesson, draft }].
function runCombined(combined) {
  const fails = [];
  const notBuilt = [];
  for (const { entry, unit, source, lesson, draft } of combined) {
    if (!source) { fails.push(`${entry.id}: no CED source file for Unit ${unit}`); continue; }
    const union = unionTopic(source, combinedTopicsOf(entry));
    for (const t of union.missing) fails.push(`${entry.id}: ${t} is not a topic in ${SOURCE_REL(unit)}`);
    if (!lesson) { notBuilt.push(`${entry.id} (${entry.label})`); continue; }
    fails.push(...checkLesson(`${entry.id} (${entry.label})`, union, lesson, cedTexts(source)));
    if (draft) fails.push(...checkCombinedDraft(unit, union, draft.md, draft.file));
  }
  return { fails, notBuilt };
}

function run(inputs) {
  const fails = [];
  for (const { unit, source, lessons, contract, storyMap, drafts } of inputs) {
    const texts = cedTexts(source);
    for (const [id, ced] of Object.entries(source.topics)) {
      fails.push(...checkLesson(id, ced, lessons[id], texts));
      fails.push(...checkContract(id, ced, contract && contract.topics && contract.topics[id]));
      fails.push(...checkMap(id, ced, storyMap));
      const d = drafts[id];
      if (d) fails.push(...checkDraft(id, unit, ced, d.md, d.file));
    }
  }
  return fails;
}

function gather() {
  const course = loadCourse();
  const topics = course.topics || course;
  const units = fs.existsSync(SOURCE_DIR)
    ? fs.readdirSync(SOURCE_DIR).map(f => (f.match(/^unit-(\d+)\.js$/) || [])[1]).filter(Boolean)
    : [];
  return units.map(unit => {
    const source = require(path.join(SOURCE_DIR, `unit-${unit}.js`));
    const lessons = {};
    for (const id of Object.keys(source.topics)) lessons[id] = topics.find(t => t.id === id);
    const contractPath = path.join(ROOT, 'scripts', 'lib', `ced-unit${unit}-contract.js`);
    const contract = fs.existsSync(contractPath) ? require(contractPath) : null;
    const mapPath = path.join(ROOT, 'docs', `UNIT-${unit}-STORY-MAP.md`);
    const storyMap = fs.existsSync(mapPath) ? fs.readFileSync(mapPath, 'utf8') : null;
    const drafts = {};
    for (const f of fs.readdirSync(path.join(ROOT, 'docs'))) {
      const m = f.match(new RegExp(`^TOPIC-(${unit})-(\\d+)-STORY-DRAFT\\.md$`));
      if (m) drafts[`${m[1]}.${m[2]}`] = { file: `docs/${f}`, md: fs.readFileSync(path.join(ROOT, 'docs', f), 'utf8') };
    }
    return { unit, source, lessons, contract, storyMap, drafts };
  });
}

const clone = x => JSON.parse(JSON.stringify(x));

function negativeControls(inputs) {
  // Each mutation is a real way a copy has drifted, or could. Each must turn
  // the check red, or the green above proves nothing.
  const base = inputs.find(i => i.source.topics['3.2']) || inputs[0];
  if (!base) return ['no CED source file found, so nothing was checked'];
  const id = base.source.topics['3.2'] ? '3.2' : Object.keys(base.source.topics)[0];
  const controls = [
    ['story map gives the wrong reasoning move', b => { b.storyMap = b.storyMap.replace(mapSection(b.storyMap, id), mapSection(b.storyMap, id).replace(/\*\*Reasoning move:\*\*\s*\S+/, '**Reasoning move:** narration')); }],
    ['lesson drops a Key Concept', b => { b.lessons[id].kcs = b.lessons[id].kcs.filter(k => k.code !== b.source.topics[id].keyConcepts[0].code); }],
    ['lesson rewords a Key Concept', b => { const k = b.lessons[id].kcs.find(x => x.code === b.source.topics[id].keyConcepts[0].code); k.text += ' Mostly.'; }],
    ['lesson rewords the learning objective', b => { b.lessons[id].kcs[0].text = 'Explain how empires were run.'; }],
    ['contract drops an illustrative example', b => { const c = b.contract.topics[id]; c.illustrativeExamples = c.illustrativeExamples.slice(1); }],
    ['contract adds an example the CED does not list', b => { b.contract.topics[id].illustrativeExamples.push('Ottoman millet system'); }],
    ['draft paraphrases the learning objective', b => {
      const d = b.drafts[id];
      const words = losOf(b.source.topics[id])[0].text.split(/\s+/).map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
      const before = d.md;
      d.md = d.md.replace(new RegExp(words.join('\\s+'), 'g'), 'Explain how rulers ran empires.');
      if (d.md === before) throw new Error('learning objective not found in the draft');
    }],
    ['draft gives a reasoning move the CED does not', b => { const d = b.drafts[id]; d.md = d.md.replace(/\*\*Reasoning move:\*\*\s*\S+/, '**Reasoning move:** narration'); }],
    ['draft cites a copy instead of the CED source', b => { const d = b.drafts[id]; d.md = d.md.split(SOURCE_REL(b.unit)).join('scripts/lib/ced-unit3-contract.js'); }]
  ];
  // Unit 4 is where a topic first carried several learning objectives, and a
  // check written for one can pass a copy that keeps the first and drops the
  // rest. These two run against such a topic, when one exists.
  const multi = inputs.map(i => ({ i, id: Object.keys(i.source.topics).find(t => losOf(i.source.topics[t]).length > 1) })).find(x => x.id);
  if (multi) {
    const m = multi.id;
    const last = b => losOf(b.source.topics[m]).slice(-1)[0];
    controls.push(
      ['lesson drops one of a topic\'s several learning objectives', b => { b.lessons[m].kcs = b.lessons[m].kcs.filter(k => norm(k.code) !== norm(last(b).code)); }, multi.i],
      ['contract drops one of a topic\'s several learning objectives', b => { const c = b.contract.topics[m]; c.learningObjectives = c.learningObjectives.filter(t => norm(t) !== norm(last(b).text)); }, multi.i]
    );
  }
  const fails = [];
  for (const [name, mutate, own] of controls) {
    const src = own || base;
    const b = Object.assign({}, src, { lessons: clone(src.lessons), contract: clone(src.contract), drafts: clone(src.drafts) });
    try { mutate(b); } catch (e) { fails.push(`negative control "${name}" could not be applied: ${e.message}`); continue; }
    if (run([b]).length === 0) fails.push(`negative control "${name}" stayed green, so the check cannot see that failure`);
  }
  return { fails, count: controls.length };
}

function gatherCombined(inputs) {
  const course = loadCourse();
  const topics = course.topics || course;
  const docs = fs.readdirSync(path.join(ROOT, 'docs'));
  return combinedLessons().map(entry => {
    const unit = entry.id.split('.')[0];
    const input = inputs.find(i => i.unit === unit);
    const draftName = `TOPIC-${entry.id.replace('.', '-')}-STORY-DRAFT.md`;
    const draft = docs.includes(draftName)
      ? { file: `docs/${draftName}`, md: fs.readFileSync(path.join(ROOT, 'docs', draftName), 'utf8') }
      : null;
    return { entry, unit, source: input && input.source, lesson: topics.find(t => t.id === entry.id) || null, draft };
  });
}

// The combined check is proved on a lesson built in memory from the CED
// itself, so it runs whether or not a combined page exists yet. Each mutation
// is one way a combined page could drift; each must turn the check red.
function combinedControls(inputs) {
  const input = inputs.find(i => i.unit === '5') || inputs[0];
  const entry = { id: '5.57', label: 'Topics 5.5 and 5.7', topics: ['5.5', '5.7'], closing: null };
  const union = unionTopic(input.source, combinedTopicsOf(entry));
  const exact = () => ({
    id: entry.id,
    kcs: union.learningObjectives.map(lo => ({ code: lo.code, text: lo.text, examples: [] }))
      .concat(union.keyConcepts.map((k, i) => ({ code: k.code, text: k.text,
        examples: i === 0 ? Object.values(union.illustrativeExamples).flat() : [] })))
  });
  const lessonKc = (l, code) => l.kcs.find(k => k.code === code);
  const unrelated = input.source.topics['5.1'].keyConcepts[0];
  const controls = [
    ['a combined lesson drops a Key Concept of one of its topics', l => { l.kcs = l.kcs.filter(k => k.code !== input.source.topics['5.7'].keyConcepts[1].code); }],
    ['a combined lesson changes one character of a Key Concept', l => { const k = lessonKc(l, input.source.topics['5.5'].keyConcepts[0].code); k.text = k.text.replace('coal', 'coat'); }],
    ['a combined lesson adds a Key Concept from an unrelated topic', l => { l.kcs.push({ code: unrelated.code, text: unrelated.text, examples: [] }); }],
    ['a combined lesson drops the learning objective of its second topic', l => { l.kcs = l.kcs.filter(k => norm(k.code) !== norm(losOf(input.source.topics['5.7'])[0].code)); }]
  ];
  const fails = [];
  const clean = runCombined([{ entry, unit: '5', source: input.source, lesson: exact(), draft: null }]);
  if (clean.fails.length) fails.push(`control: a combined lesson quoting exactly its topics' CED pages was refused: ${clean.fails[0]}`);
  for (const [name, mutate] of controls) {
    const l = exact();
    mutate(l);
    if (runCombined([{ entry, unit: '5', source: input.source, lesson: l, draft: null }]).fails.length === 0) {
      fails.push(`negative control "${name}" stayed green, so the check cannot see that failure`);
    }
  }
  const unbuilt = runCombined([{ entry, unit: '5', source: input.source, lesson: null, draft: null }]);
  if (unbuilt.notBuilt.length !== 1) fails.push('control: an unbuilt combined lesson was not reported as not built yet');
  return { fails, count: controls.length + 1 };
}

const inputs = gather();
const fails = run(inputs);
const neg = negativeControls(inputs);
const combined = runCombined(gatherCombined(inputs));
const combinedNeg = combinedControls(inputs);
const all = fails.concat(neg.fails || neg, combined.fails, combinedNeg.fails);

const units = inputs.map(i => i.unit).join(', ') || 'none';
if (all.length) {
  console.error(`FAIL  CED source check (units ${units}): ${all.length} problem(s)`);
  for (const f of all) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(`PASS  units ${units}: lesson data, contract, story map and story drafts match the CED; ${neg.count} negative controls all failed as they should`);
const builtCombined = combinedLessons().length - combined.notBuilt.length;
console.log(`PASS  combined lessons: ${builtCombined} built and matching the union of their topics' CED pages; ${combinedNeg.count} controls all failed as they should`);
for (const n of combined.notBuilt) console.log(`NOT BUILT YET  combined lesson ${n}: no lesson data, so its CED check runs once the page is built`);
