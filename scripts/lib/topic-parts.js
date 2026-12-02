'use strict';

/* A topic taught over more than one class day (Jeff, 2026-12-01: Topic 5.2
 * was "WAY too much content to cover in one class period").
 *
 * The schedule marks each of those days with `part` (1, 2, ...) and may pick,
 * by number, which of the lesson's learning targets and success criteria that
 * day shows: `targets: [1, 2]`. The targets themselves stay written once, in
 * the lesson data, so the board, the Canvas event and the lesson page cannot
 * disagree about their wording; the schedule only says which ones are today's.
 *
 * Read by scripts/build-announcements.js (the TODAY board) and
 * scripts/build-canvas-events.js (Canvas), so the two surfaces split a topic
 * the same way. scripts/test/topic-parts.test.js holds the rules.
 */

/** How many class days the schedule gives this topic (0 when it has no parts). */
function partsOf(calendar, topic) {
  let most = 0;
  for (const d of calendar || []) {
    if (d && d.topic === topic && Number(d.part) > most) most = Number(d.part);
  }
  return most;
}

/** "Day 1 of 2", or '' for a one-day topic. */
function partLabel(entry, calendar) {
  if (!entry || !entry.part) return '';
  return `Day ${entry.part} of ${partsOf(calendar, entry.topic)}`;
}

/**
 * The items a day shows: every item, or the numbered ones (1-based) in the
 * order the schedule lists them. A number with no item is reported through
 * `problem` rather than silently dropped, because a board that quietly shows
 * fewer targets than the schedule asked for looks right.
 */
function pickNumbered(items, numbers, problem) {
  if (!Array.isArray(numbers) || !numbers.length) return items;
  const out = [];
  for (const n of numbers) {
    const item = items[Number(n) - 1];
    if (item === undefined) {
      if (problem) problem(`target ${n} does not exist; the lesson has ${items.length}`);
      continue;
    }
    out.push(item);
  }
  return out;
}

/** The problems with a topic's parts: each part numbered from 1 with no gap,
 *  and every day of the topic carrying a part once any does. */
function partProblems(calendar) {
  const out = [];
  const topics = new Map();
  for (const d of calendar || []) {
    if (!d || !d.topic) continue;
    if (!topics.has(d.topic)) topics.set(d.topic, []);
    topics.get(d.topic).push(d);
  }
  for (const [topic, days] of topics) {
    const withPart = days.filter(d => d.part);
    if (!withPart.length) continue;
    if (withPart.length !== days.length) out.push(`Topic ${topic}: some days have a part and some do not`);
    const most = partsOf(days, topic);
    for (let k = 1; k <= most; k++) {
      if (!days.some(d => Number(d.part) === k)) out.push(`Topic ${topic}: no day is part ${k} of ${most}`);
    }
    for (const d of withPart) {
      if (!Number.isInteger(Number(d.part)) || Number(d.part) < 1) out.push(`${d.date}: part must be a whole number from 1`);
    }
  }
  return out;
}

module.exports = { partsOf, partLabel, pickNumbered, partProblems };
