#!/usr/bin/env node
'use strict';

/**
 * Writes study-guides/semester-1-final-study-guide.html, the Semester 1 Final
 * Study Guide (Topics 1.1 to 5.3), in the Era 2 and Era 3 guides' layout.
 *
 *   node scripts/build-final-study-guide.js           write the guide
 *   node scripts/build-final-study-guide.js --check   fail if the guide has drifted
 *
 * The page is assembled, not retyped:
 *   - the <head> and stylesheet are the Era 3 guide's own, with the title changed
 *     and three lines of banner colour added for five units;
 *   - every topic card for 1.1 to 4.8 is copied byte for byte from the Era 2 and
 *     Era 3 guides, so a fix to a card there reaches this guide on rebuild;
 *   - the self-check and Teach Me scripts are the Era 3 guide's own, with only the
 *     storage key and the activity list replaced;
 *   - everything else (Unit 5 cards, banners, comparisons, traps, self-check) comes
 *     from scripts/lib/final-study-guide-content.js.
 * The exam itself is never in this repository (scripts/test/no-answer-keys.test.js).
 */
const fs = require('fs');
const path = require('path');
const C = require('./lib/final-study-guide-content');

const ROOT = path.resolve(__dirname, '..');
const OUT = 'study-guides/semester-1-final-study-guide.html';
const ERA = {
  'era-2': 'study-guides/era-2-exam-study-guide.html',
  'era-3': 'study-guides/era-3-exam-study-guide.html'
};
// Review-topic scopes are the era guides' own (pinned by socrates-teach-me-guide.test.js).
const REVIEW_SCOPES = {
  '1.7': ['1.7', '1.1', '1.4', '1.5', '1.6'],
  '2.7': ['2.7', '2.1', '2.3', '2.4'],
  '3.4': ['3.4', '3.1', '3.2', '3.3'],
  '4.8': ['4.8', '4.1', '4.3', '4.4', '4.5', '4.7']
};

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function read(rel) { return fs.readFileSync(path.join(ROOT, rel), 'utf8'); }

function once(haystack, needle, label) {
  const first = haystack.indexOf(needle);
  if (first < 0 || haystack.indexOf(needle, first + 1) >= 0) {
    throw new Error(`${label}: expected exactly one match for ${JSON.stringify(needle.slice(0, 60))}`);
  }
  return first;
}

// Topic cards, keyed '1.1', each the exact HTML of its <div class="topic"> block.
function extractCards(html, label) {
  const cards = {};
  const re = /<div class="topic" id="topic-(\d)-(\d)">[\s\S]*?(?=<div class="topic" id="topic-|<section class="unit-banner|<h2 id="compare">)/g;
  let m;
  while ((m = re.exec(html))) cards[`${m[1]}.${m[2]}`] = m[0];
  if (!Object.keys(cards).length) throw new Error(`${label}: no topic cards found`);
  return cards;
}

function extractTerms(html) {
  const out = [];
  const re = /<span class="term">([\s\S]*?)<\/span>/g;
  let m;
  while ((m = re.exec(html))) out.push(m[1]);
  return out;
}

function unit5Card(c) {
  const id = c.topic.replace('.', '-');
  return `<div class="topic" id="topic-${id}"><div class="topic-head"><span class="tag">Topic ${c.topic}</span><h3>${esc(c.title)}</h3></div>`
    + `<div class="cols"><div><div class="label">Know</div><ul>${c.know.map(k => `<li>${esc(k)}</li>`).join('')}</ul></div>`
    + `<div><div class="label">Be able to explain</div><ul>${c.explain.map(k => `<li>${esc(k)}</li>`).join('')}</ul></div></div>`
    + `<div class="evidence"><strong>Evidence anchors:</strong> ${c.evidence.map(esc).join(' · ')}</div></div>`;
}

function banner(u) {
  return `<section class="unit-banner ${u.cls}" id="${u.id}" aria-labelledby="${u.id}-title"><div class="ub-left">`
    + `<p class="ub-eyebrow">Unit ${u.n} · Topics ${u.topics}</p><h2 id="${u.id}-title">${esc(u.name)}</h2>`
    + `<p class="ub-range">${u.range} · ${u.questions} questions</p><p class="ub-blurb">${esc(u.blurb)}</p></div>`
    + `<div class="ub-weight">On this exam<b>${u.questions * 2} pts</b></div></section>`;
}

function build() {
  const era = { 'era-2': read(ERA['era-2']), 'era-3': read(ERA['era-3']) };
  const cards = Object.assign({}, extractCards(era['era-2'], 'Era 2'), extractCards(era['era-3'], 'Era 3'));
  const want = { 1: 7, 2: 7, 3: 4, 4: 8 };
  for (const [u, n] of Object.entries(want)) {
    const got = Object.keys(cards).filter(k => k.startsWith(`${u}.`)).length;
    if (got !== n) throw new Error(`Unit ${u}: found ${got} cards in its era guide, expected ${n}`);
  }

  // Head: the Era 3 guide's, retitled, with banner colours for a third shade.
  const e3 = era['era-3'];
  let head = e3.slice(0, once(e3, '</head>', 'Era 3 head'));
  head = head.replace('<title>BeHistorical Era 3 Exam Study Guide</title>', '<title>BeHistorical Semester 1 Final Study Guide</title>');
  if (!head.includes('Semester 1 Final Study Guide')) throw new Error('could not retitle the Era 3 head');

  // Tail: the Era 3 guide's scripts, with its own storage key and activity list swapped.
  let tail = e3.slice(once(e3, '<script src="../assets/js/behistorical-coach-prompt.js"', 'Era 3 scripts'));
  once(tail, '"bh-era3-selfcheck-v1"', 'Era 3 self-check key');
  tail = tail.replace('"bh-era3-selfcheck-v1"', '"bh-s1-final-selfcheck-v1"');
  const actStart = once(tail, '  var ACTIVITIES = [', 'Era 3 activity list');
  const actEnd = tail.indexOf('\n  ];\n', actStart) + '\n  ];\n'.length;
  const activities = [];
  for (const u of [1, 2, 3, 4, 5]) {
    const nums = u === 5 ? C.UNIT5_CARDS.map(c => c.topic) : Object.keys(cards).filter(k => k.startsWith(`${u}.`)).sort();
    for (const t of nums) {
      const id = `topic-${t.replace('.', '-')}`;
      activities.push(`    {id:'${id}', card:'${id}', scope:[${(REVIEW_SCOPES[t] || [t]).map(s => `'${s}'`).join(',')}]}`);
    }
  }
  C.COMPARISONS.forEach((c, i) => {
    activities.push(`    {id:'${c.id}', row:${i}, title:'${c.title.replace(/'/g, '’')}', scope:[${c.scope.map(s => `'${s}'`).join(',')}]}`);
  });
  tail = tail.slice(0, actStart) + `  var ACTIVITIES = [\n${activities.join(',\n')}\n  ];\n` + tail.slice(actEnd);

  const jump = C.UNITS.map(u => {
    const nums = u.n === 5 ? C.UNIT5_CARDS.map(c => c.topic) : Object.keys(cards).filter(k => k.startsWith(`${u.n}.`)).sort();
    return `<div class="jump-group ${u.cls}"><div class="jump-label">Unit ${u.n} · ${esc(u.name)}</div><div class="jump-chips">`
      + nums.map(t => `<a href="#topic-${t.replace('.', '-')}">${t}</a>`).join('') + '</div></div>';
  }).join('');

  const terms = [];
  for (const t of [...extractTerms(era['era-2']), ...extractTerms(era['era-3']), ...C.UNIT5_TERMS.map(esc)]) {
    if (!terms.includes(t)) terms.push(t);
  }

  const body = [];
  body.push('<body>\n<div class="page"><header class="masthead"><img class="brand-logo" src="../assets/logos/behistorical-wordmark-dark.png" alt="BeHistorical - AP World History"></header><div class="inner">');
  body.push('<section class="hero"><div class="section-label">Semester 1 Final · Exam Preparation</div><h1>From Regional Worlds to Revolutions</h1><div class="subtitle">Study Guide · c. 1200–1900 · AP Topics 1.1–5.3</div></section>');
  body.push('<nav class="nav-strip" aria-label="Study guide sections"><a href="#study-smart">Study Smart</a>'
    + C.UNITS.map(u => `<a href="#${u.id}">Unit ${u.n}</a>`).join('') + '<a href="#compare">Compare</a><a href="#selfcheck">Self-Check</a></nav>');
  body.push('<div class="note"><strong>How to use this guide:</strong> The Semester 1 Final has <strong>55 multiple-choice questions in 75 minutes, and every question is based on a stimulus</strong>: a short passage, a table, or an excerpt from a document. It covers Topics 1.1 to 5.3. Do not study it as a list of names. For every topic below, be able to explain <em>why</em> a development mattered, connect evidence to a broader historical claim, and compare it with what came before and after.</div>');
  body.push('<section class="teach-me-launcher" aria-labelledby="teach-me-title"><div><h2 id="teach-me-title">Teach Socrates</h2><p>Choose one topic and explain it in your own words. Socrates will listen and check your teaching.</p></div><button type="button" class="teach-me-button" id="teach-me-start" aria-expanded="false" aria-controls="teach-me-workspace">Start Teach Me</button></section><div id="teach-me-workspace"></div>');
  body.push(`<nav class="jump" aria-label="Jump to a topic"><h3>Jump to a Topic</h3>${jump}</nav>`);
  body.push('<section id="study-smart"><div class="section-label">BeHistorical Study System</div><h2>Study for explanation, not recognition.</h2><div class="study-system">'
    + '<div class="system-card"><div class="system-num">01 · KNOW IT</div><h3>Name the evidence.</h3><p>For every topic, be able to identify at least <strong>2–3 specific historical examples</strong> without looking them up.</p></div>'
    + '<div class="system-card"><div class="system-num">02 · EXPLAIN IT</div><h3>Connect evidence to process.</h3><p>Be able to explain how the evidence shows state building, exchange, belief, labor, revolution, or industrialization, and what caused it.</p></div>'
    + '<div class="system-card"><div class="system-num">03 · COMPARE IT</div><h3>Connect the eras.</h3><p>Strong answers link a development to what came before and after, and explain <em>why</em> it changed or stayed the same.</p></div></div>'
    + '<div class="strategy"><div class="section-label">When You See a Stimulus</div><div class="stimulus-grid">'
    + '<div class="stim-step"><b>WHO / WHAT?</b><span>Identify the person, state, empire, document, or trade route the stimulus describes.</span></div>'
    + '<div class="stim-step"><b>WHEN / WHERE?</b><span>Place it in time and space. Eliminate any answer that belongs to a different period or region.</span></div>'
    + '<div class="stim-step"><b>WHAT PROCESS?</b><span>Ask whether the evidence is about state building, exchange, belief, labor, social hierarchy, revolution, or industry.</span></div>'
    + '<div class="stim-step"><b>SO WHAT?</b><span>Connect the evidence to cause and effect, continuity and change, or comparison before choosing an answer.</span></div></div></div>'
    + '<div class="section-label">Common Traps · Answer in Your Own Words</div><div class="traps">'
    + C.TRAPS.map(([h, p]) => `<div class="trap"><strong>${esc(h)}</strong><br>${esc(p)}</div>`).join('') + '</div></section>');
  // Banners and cards run together with nothing between them, as in the era
  // guides, so each copied card is byte-identical to its source.
  body.push(C.UNITS.map(u => banner(u) + (u.n === 5
    ? C.UNIT5_CARDS.map(unit5Card).join('')
    : Object.keys(cards).filter(k => k.startsWith(`${u.n}.`)).sort().map(k => cards[k]).join(''))).join('')
    + '<h2 id="compare">Must-Master Cross-Era Comparisons</h2><p class="lead-in">The final asks you to connect the eras. Answer each prompt aloud or on paper before you check your notes.</p>'
    + '<table><tr><th>Comparison</th><th>Your task</th></tr>'
    + C.COMPARISONS.map(c => `<tr><td>${esc(c.title)}</td><td>${esc(c.prompt)}</td></tr>`).join('') + '</table>');
  body.push('<h2 id="selfcheck">Final Self-Check</h2><p class="sc-count" id="sc-count" aria-live="polite"></p><div class="checklist">'
    + C.SELF_CHECK.map((s, i) => `<label class="check" for="sc-${i + 1}"><input type="checkbox" id="sc-${i + 1}" data-sc><span>${esc(s)}</span></label>`).join('') + '</div>');
  body.push(`<h2>Key Terms Worth Knowing</h2><div class="terms">${terms.map(t => `<span class="term">${t}</span>`).join('')}</div>`);
  body.push('<footer class="footer"><div class="footer-brand">BeHistorical</div><div>AP World History · Semester 1 Final Study Guide · c. 1200–1900</div><div class="footer-tag">Read evidence · Interpret change · Explain significance</div></footer>\n</div></div>');

  const extraCss = '<style>\n/* five unit banners: units alternate the Era 2 and Era 3 guides\' two shades */\n.jump-group.u1 .jump-label{color:var(--burnished-bronze)}\n</style>\n';
  return head + extraCss + '</head>\n' + body.join('\n') + '\n' + tail;
}

function main() {
  const html = build();
  const target = path.join(ROOT, OUT);
  if (process.argv.includes('--check')) {
    const now = fs.existsSync(target) ? fs.readFileSync(target, 'utf8') : '';
    if (now !== html) {
      console.error(`${OUT} is out of date. Run: node scripts/build-final-study-guide.js`);
      process.exit(1);
    }
    console.log(`${OUT} is up to date.`);
    return;
  }
  fs.writeFileSync(target, html);
  console.log(`wrote ${OUT}`);
}

if (require.main === module) main();
module.exports = { build, extractCards, OUT };
