'use strict';

/**
 * COMBINED LESSONS: one lesson page that teaches two CED topics together.
 *
 * Why this exists. Spring 2027 condenses Units 5 to 9 by pairing related
 * topics inside the routine students already know (Jeff, 2026-12-19). A
 * combined lesson is a standard ten-module lesson page whose story covers
 * two CED topics, and sometimes closes with a third, the unit's synthesis
 * topic. The original topic pages, and their data, are never edited.
 *
 * This file is the one place a combined lesson is declared. Everything that
 * has to know about one reads it: the lesson renderer (through the block
 * scripts/build-combined-lessons.js inlines into it), the classroom board,
 * the Canvas events, the CED check and the course counts. Nothing types a
 * combined lesson's label anywhere else.
 *
 * THE INTERNAL ID. The site assumes one topic per page in many places: the
 * page's meta.topic is its identity, every saved draft's storage key derives
 * from it, the data file is paired with its renderer config by the filename
 * prefix lesson-N-M-, the response backup turns it into a key the Firestore
 * rules accept only in the shape ^[a-z0-9]{1,4}-?[0-9]{0,2}$, and card art is
 * keyed on the first N.M in it. So a combined lesson gets an internal id in
 * N.M form that no CED topic can ever have: the unit, a point, then the topic
 * numbers run together. 5.5 and 5.7 is 5.57; 5.8 and 5.9 (closing with 5.10)
 * is 5.89. Two topic numbers run together are at least 12, and no unit has a
 * twelfth topic, so the id can never collide with a real topic. Its files are
 * lesson-5-57-<slug>.js, lesson-5-57-renderer-config.js and
 * unit-5/lesson-5-57-<slug>.html, which every existing filename pattern
 * accepts and which pair with nothing else.
 *
 * NEVER CHANGE AN ID ONCE STUDENTS HAVE USED THE PAGE. A student's saved
 * drafts and backup are keyed on it; a changed id strands that work.
 *
 * THE LABEL. Students never see the internal id. Wherever a student or Canvas
 * reads the topic, a combined lesson shows its label with every topic number
 * in it: "Topics 5.5 and 5.7", or "Topics 5.8 and 5.9, with 5.10" when the
 * lesson closes with a synthesis topic. The label and the short form
 * ("5.5 + 5.7") are derived below from `topics` and `closing`, so they cannot
 * be typed two ways. The lesson's title is its data file's meta.title, as for
 * any lesson; the board shows "5.5 + 5.7 · <title>".
 *
 * TO ADD ONE: add an entry here, then build the page (see
 * docs/claude/combined-lessons.md). Until its data file exists the CED check
 * reports it as "not built yet", and a schedule day naming it fails the
 * board and Canvas builds, so an unbuilt lesson cannot reach students.
 */

const COMBINED_LESSONS = [
  // Day 2 of the January 2027 pilot (Green Thursday January 7, Silver Friday
  // January 8). Built by its own session.
  { id: '5.57', topics: ['5.5', '5.7'] },
  // Day 3 of the pilot (Green Monday January 11, Silver Tuesday January 12),
  // closing with the unit's synthesis topic, 5.10. Built by its own session.
  { id: '5.89', topics: ['5.8', '5.9'], closing: '5.10' },
  // Unit 6 (Jeff, 2026-12-24): three pairings, built without class dates.
  { id: '6.12', topics: ['6.1', '6.2'] },
  { id: '6.45', topics: ['6.4', '6.5'] },
  { id: '6.67', topics: ['6.6', '6.7'], closing: '6.8' },
  // Unit 7 (Jeff, 2026-12-25): three pairings, built without class dates; 7.3
  // and 7.8 are taught alone. The second pairing was held for the January pilot
  // until Jeff asked for the next Unit 7 topics on 2026-12-26.
  { id: '7.12', topics: ['7.1', '7.2'] },
  { id: '7.45', topics: ['7.4', '7.5'] },
  { id: '7.67', topics: ['7.6', '7.7'] }
];

// The shape firestore/firestore.rules accepts for a topic key, after the
// backup has lowercased it and turned the point into a hyphen. Repeated here
// so an id the rules would refuse fails the push instead of failing silently
// on a student's Chromebook. scripts/test/combined-lessons.test.js checks
// this copy still matches the rules and the renderer.
const BACKUP_TOPIC_RE = /^[a-z0-9]{1,4}-?[0-9]{0,2}$/;

const unitOf = id => String(id).split('.')[0];
const numOf = id => String(id).split('.')[1];

/** The id the rule gives a list of topics: '5.5', '5.7' gives '5.57'. */
function idFor(topics) {
  return `${unitOf(topics[0])}.${topics.map(numOf).join('')}`;
}

/** Every topic number the lesson covers, in order, the closing topic last. */
function allTopics(entry) {
  return entry.topics.concat(entry.closing ? [entry.closing] : []);
}

/** 'Topics 5.5 and 5.7', or 'Topics 5.8 and 5.9, with 5.10'. */
function labelFor(entry) {
  const t = entry.topics;
  const main = t.length === 2 ? t.join(' and ') : `${t.slice(0, -1).join(', ')}, and ${t[t.length - 1]}`;
  return `Topics ${main}${entry.closing ? `, with ${entry.closing}` : ''}`;
}

/** '5.5 + 5.7', or '5.8 + 5.9 + 5.10'. */
function shortFor(entry) {
  return allTopics(entry).join(' + ');
}

const BY_ID = new Map(COMBINED_LESSONS.map(e => [e.id, Object.assign({}, e, {
  closing: e.closing || null,
  label: labelFor(e),
  short: shortFor(e)
})]));

/** The registry entry for an internal id ('5.57' or 'Topic 5.57'), or null. */
function combinedLesson(id) {
  return BY_ID.get(String(id == null ? '' : id).replace(/^Topic\s+/i, '').trim()) || null;
}

/**
 * The topic numbers one schedule day teaches, in the order students meet
 * them. A combined lesson gives its topics and closing topic. A day that
 * opens with a brief check on another topic (`opensWith`, Day 1 of the pilot:
 * the existing 5.6 page, opened by a 5.4 check) gives that topic first. Any
 * other day gives its one topic, or nothing.
 */
function dayTopics(entry) {
  const topic = String((entry && entry.topic) || '').trim();
  if (!topic) return [];
  const combined = combinedLesson(topic);
  const own = combined ? allTopics(combined) : [topic];
  const opens = [].concat((entry && entry.opensWith) || []).map(t => String(t).trim()).filter(Boolean);
  return opens.concat(own);
}

/**
 * How a day names its topics. `numbers` is dayTopics(); `label` reads
 * "Topic 5.3", "Topics 5.4 and 5.6" or a combined lesson's own label; `short`
 * reads "5.3", "5.4 + 5.6" or "5.5 + 5.7". `paired` is true whenever the day
 * names more than one topic number, which is when the board and Canvas print
 * the numbers in front of the title.
 */
function dayDisplay(entry) {
  const numbers = dayTopics(entry);
  const combined = combinedLesson(entry && entry.topic);
  if (combined && !(entry && entry.opensWith)) {
    return { numbers, label: combined.label, short: combined.short, paired: true };
  }
  if (!numbers.length) return { numbers, label: '', short: '', paired: false };
  if (numbers.length === 1) return { numbers, label: `Topic ${numbers[0]}`, short: numbers[0], paired: false };
  const label = labelFor({ topics: numbers });
  return { numbers, label, short: numbers.join(' + '), paired: true };
}

/**
 * Problems with the registry itself, as sentences. `cedTopics` is the set of
 * real CED topic ids (from scripts/lib/ced-source/unit-N.js). Empty means
 * every entry follows the rules above.
 */
function registryProblems(entries, cedTopics) {
  const out = [];
  const seen = new Set();
  for (const e of entries) {
    const name = `combined lesson ${e && e.id}`;
    if (!e || !/^\d+\.\d+$/.test(String(e.id))) { out.push(`${name}: the id must be N.M`); continue; }
    if (seen.has(e.id)) out.push(`${name}: registered twice`);
    seen.add(e.id);
    if (!Array.isArray(e.topics) || e.topics.length < 2) { out.push(`${name}: needs at least two topics`); continue; }
    const all = allTopics(e);
    for (const t of all) {
      if (!/^\d+\.\d+$/.test(t)) out.push(`${name}: "${t}" is not a topic number`);
      else if (cedTopics && !cedTopics.has(t)) out.push(`${name}: ${t} is not a topic in the CED source`);
      if (unitOf(t) !== unitOf(e.id)) out.push(`${name}: ${t} is not in Unit ${unitOf(e.id)}`);
    }
    if (new Set(all).size !== all.length) out.push(`${name}: a topic is listed twice`);
    if (idFor(e.topics) !== e.id) out.push(`${name}: the id rule gives ${idFor(e.topics)} for ${e.topics.join(' and ')}`);
    if (cedTopics && cedTopics.has(e.id)) out.push(`${name}: the id is a real CED topic`);
    const key = String(e.id).toLowerCase().replace(/\./g, '-');
    if (!BACKUP_TOPIC_RE.test(key)) out.push(`${name}: the backup key "${key}" is refused by the Firestore rules`);
  }
  return out;
}

module.exports = {
  COMBINED_LESSONS,
  BACKUP_TOPIC_RE,
  idFor,
  allTopics,
  labelFor,
  shortFor,
  combinedLesson,
  combinedLessons: () => [...BY_ID.values()],
  dayTopics,
  dayDisplay,
  registryProblems
};
