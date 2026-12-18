'use strict';

/**
 * Renders the story-day pilot: one student page per story, one teacher plan
 * page, and the Canvas drafts. Content is in scripts/lib/story-day-content.js;
 * scripts/build-story-days.js writes the files. See the content file's header
 * for what a story day is and where its facts come from.
 *
 * The College Board's words are never typed here or in the content file. Each
 * Key Concept and learning objective is read from scripts/lib/ced-source/,
 * so the page cannot quote the CED wrongly (the CED rule in CLAUDE.md).
 */

const path = require('path');
const { DAYS, REGULAR_MINUTES, WEDNESDAY_MINUTES } = require('./story-day-content');
const { cohort: lookupCohort } = require('./cohorts');

const ROOT = path.resolve(__dirname, '..', '..');
const BASE_URL = 'https://behistorical.com';
const STORAGE_PREFIX = 'behistorical-story-';

// ── The CED ──────────────────────────────────────────────────────────────────

const cedCache = {};
function cedUnit(unit) {
  if (!cedCache[unit]) cedCache[unit] = require(path.join(ROOT, 'scripts', 'lib', 'ced-source', `unit-${unit}.js`));
  return cedCache[unit];
}

function cedTopic(topic) {
  const unit = String(topic).split('.')[0];
  const t = cedUnit(unit).topics[topic];
  if (!t) throw new Error(`Topic ${topic} is not in scripts/lib/ced-source/unit-${unit}.js`);
  return t;
}

// The Key Concepts a day teaches, each with its topic and the CED's own words.
// A day teaches every Key Concept of its `topics`, plus any listed in
// `alsoTeaches` (a Key Concept of another topic that this story carries).
//
// A Key Concept that another day carries through its `alsoTeaches` is taught
// there, not here: it comes back with `taughtOn` set to that day's number, and
// the student page leaves it out so a student never sees it twice.
function taughtElsewhere(day, topic, code) {
  const other = DAYS.find((d) => d !== day && ((d.alsoTeaches || {})[topic] || []).includes(code));
  return other ? other.number : null;
}

function dayKeyConcepts(day) {
  const out = [];
  const seen = new Set();
  const add = (topic, code, own) => {
    const key = `${topic}|${code}`;
    if (seen.has(key)) return;
    const kc = cedTopic(topic).keyConcepts.find((k) => k.code === code);
    if (!kc) throw new Error(`Story Day ${day.number}: ${code} is not a Key Concept of Topic ${topic} in the CED source`);
    seen.add(key);
    out.push({
      topic, code, text: kc.text,
      taughtOn: own ? taughtElsewhere(day, topic, code) : null,
      sections: day.story.filter((s) => (s.kcs || []).includes(code)).map((s) => s.heading)
    });
  };
  for (const topic of day.topics) for (const kc of cedTopic(topic).keyConcepts) add(topic, kc.code, true);
  for (const [topic, codes] of Object.entries(day.alsoTeaches || {})) for (const code of codes) add(topic, code, false);
  return out;
}

// The reasoning process for the day, in the CED's words, topic by topic, so the
// teacher page can never name a reasoning move the CED does not give.
function dayReasoning(day) {
  return day.topics.map((t) => `${cedTopic(t).reasoningProcess} (${t})`).join(', ');
}

function dayTopicsAll(day) {
  return [...day.topics, ...Object.keys(day.alsoTeaches || {})];
}

// ── Small helpers ────────────────────────────────────────────────────────────

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function parseDate(iso) { const [y, m, d] = iso.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); }
function longDate(iso) { const d = parseDate(iso); return `${WEEKDAYS[d.getUTCDay()]}, ${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`; }
function isWednesday(iso) { return parseDate(iso).getUTCDay() === 3; }

function topicList(topics) {
  if (topics.length === 1) return `Topic ${topics[0]}`;
  if (topics.length === 2) return `Topics ${topics[0]} and ${topics[1]}`;
  return `Topics ${topics.slice(0, -1).join(', ')}, and ${topics[topics.length - 1]}`;
}

function pageFile(day) { return `${day.slug}.html`; }
function pageUrl(day, short) { return `${BASE_URL}/stories/${pageFile(day)}${short ? '?short=1' : ''}`; }

function sectionsById(day) {
  const map = {};
  day.story.forEach((s, i) => { map[s.id] = { ...s, num: String(i + 1).padStart(2, '0') }; });
  return map;
}

function wednesdayParts(day) { return day.response.parts.filter((p) => p.wednesday); }
function partNames(parts, kind) {
  const word = kind === 'argument' ? 'Step' : 'Part';
  const labels = parts.map((p) => p.label);
  const joined = labels.length === 1 ? labels[0]
    : labels.length === 2 ? `${labels[0]} and ${labels[1]}`
      : `${labels.slice(0, -1).join(', ')}, and ${labels[labels.length - 1]}`;
  return `${word}${parts.length > 1 ? 's' : ''} ${joined}`;
}

const FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&amp;family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&amp;family=Montserrat:wght@400;500;600;700&amp;display=swap" rel="stylesheet">';

// ── The student page ─────────────────────────────────────────────────────────

function todaySteps(day) {
  const steps = ['<li><b>Warm up.</b> Answer the Start Here question below.</li>'];
  if (day.miniLecture) steps.push('<li><b>Listen and take notes.</b> Your teacher gives a short talk that sets up today\'s story.</li>');
  if (day.jigsaw) {
    steps.push('<li><b>Read your half of the story.</b> Your teacher will tell you whether you are Partner A or Partner B.</li>');
    steps.push('<li><b>Teach your partner.</b> Trade your evidence so you both have all of it.</li>');
    steps.push('<li class="full-only"><b>With your class: read the last section and the source aloud.</b></li>');
    steps.push('<li class="short-only"><b>With your class: read the source aloud.</b> Read the last section on your own if there is time.</li>');
  } else {
    steps.push('<li><b>Read the story.</b> As you read, write down one detail from each section that helps answer the question.</li>');
    steps.push(`<li><b>With a partner: ${esc(day.partner.title.toLowerCase())}.</b></li>`);
    steps.push('<li class="full-only"><b>With a partner: read the source.</b></li>');
    steps.push('<li class="short-only"><b>With your class: read the source aloud.</b></li>');
  }
  steps.push(`<li><b>On your own: ${day.response.kind === 'argument' ? 'write your argument' : 'write your response'}.</b> This is the one thing you turn in today.</li>`);
  steps.push('<li><b>Submit.</b> Copy your work from this page and paste it into the Canvas assignment.</li>');
  return steps.join('\n        ');
}

function storySection(day, s, num) {
  let badge = '';
  if (day.jigsaw) {
    if (day.jigsaw.A.includes(s.id)) badge = '<span class="sd-badge">Partner A</span>';
    else if (day.jigsaw.B.includes(s.id)) badge = '<span class="sd-badge">Partner B</span>';
    else badge = '<span class="sd-badge sd-badge-all">Everyone</span>';
  }
  return `    <section class="sd-section" id="${esc(s.id)}">
      <div class="sd-section-head"><span class="sd-num">${num}</span><h3>${esc(s.heading)}</h3>${badge}</div>
${s.paragraphs.map((p) => `      <p>${esc(p)}</p>`).join('\n')}
    </section>`;
}

function partnerBlock(day) {
  const p = day.partner;
  let body = '';
  if (p.columns) {
    body = `      <div class="sd-table-wrap"><table class="sd-chart">
        <thead><tr><th scope="col">Question</th>${p.columns.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
        <tbody>
${p.rows.map((r) => `          <tr><th scope="row">${esc(r)}</th>${p.columns.map(() => '<td></td>').join('')}</tr>`).join('\n')}
        </tbody>
      </table></div>`;
    if (p.after) body += `\n      <p class="full-only">${esc(p.after)}</p>`;
  }
  // A step is a string, or { text, short } when the Wednesday version differs.
  const step = (s) => (typeof s === 'string' ? esc(s)
    : `<span class="full-only">${esc(s.text)}</span><span class="short-only">${esc(s.short)}</span>`);
  if (p.steps) body = `      <ol class="sd-steps">\n${p.steps.map((s) => `        <li>${step(s)}</li>`).join('\n')}\n      </ol>`;
  if (p.shortNote) body += `\n      <p class="sd-short-note short-only">${esc(p.shortNote)}</p>`;
  return `  <section class="sd-box sd-partner" id="partner" aria-labelledby="partner-h">
    <p class="sd-kicker">With a partner</p>
    <h2 id="partner-h">${esc(p.title)}</h2>
    <p>${esc(p.intro)}</p>
${body}
    <p class="sd-small">Partner work is not turned in. It prepares you to write on your own.</p>
  </section>`;
}

function sourceBlock(src) {
  return `  <section class="sd-box sd-source" id="source-${esc(src.id)}" aria-labelledby="source-${esc(src.id)}-h">
    <p class="sd-kicker">Primary source</p>
    <h2 id="source-${esc(src.id)}-h">${esc(src.title)}</h2>
    <p>${esc(src.intro)}</p>
${src.shortNote ? `    <p class="sd-short-note short-only">${esc(src.shortNote)}</p>\n` : ''}    <blockquote class="sd-quote">
${src.text.map((t) => `      <p>${esc(t)}</p>`).join('\n')}
    </blockquote>
    <p class="sd-words"><b>Words to know.</b> ${esc(src.words)}</p>
    <p class="sd-cite">${esc(src.attribution)}</p>
    <div class="sd-discuss">
      ${src.classRead ? '<p><b>Talk it through with your class.</b></p>' : '<p class="full-only"><b>Talk it through with your partner.</b></p>\n      <p class="short-only"><b>Talk it through with your class.</b></p>'}
      <ol>
${src.partnerQuestions.map((q, i) => `        <li${i === (src.shortQuestion || 0) ? '' : ' class="full-only"'}>${esc(q)}</li>`).join('\n')}
      </ol>
    </div>
  </section>`;
}

function responseBlock(day) {
  const r = day.response;
  const word = r.kind === 'argument' ? 'Step' : 'Part';
  const shortNote = `On a short Wednesday, answer ${partNames(wednesdayParts(day), r.kind)} only.`;
  const parts = r.parts.map((p) => {
    const id = `sd-answer-${p.label}`;
    const cls = p.wednesday ? 'sd-part' : 'sd-part full-only';
    const name = p.name ? `${word} ${p.label}: ${p.name}` : `${word} ${p.label}`;
    return `    <div class="${cls}" data-part="${esc(p.label)}">
      <label for="${id}"><span class="sd-part-label">${esc(name)}</span><span class="sd-part-prompt">${esc(p.prompt)}</span></label>
      <textarea id="${id}" rows="${r.kind === 'argument' ? 6 : 5}" spellcheck="true"></textarea>
    </div>`;
  }).join('\n');
  return `  <section class="sd-box sd-response" id="response" aria-labelledby="response-h">
    <p class="sd-kicker">On your own</p>
    <h2 id="response-h">${esc(r.heading)}</h2>
    ${r.prompt ? `<p class="sd-prompt">${esc(r.prompt)}</p>\n    ` : ''}<p>${esc(r.intro)}</p>
    <p class="sd-short-note short-only">${esc(shortNote)}</p>
    <form class="sd-form" data-story="${esc(day.slug)}" onsubmit="return false">
${parts}
    </form>
    <div class="sd-submit">
      <button type="button" class="sd-copy" id="sd-copy">Copy my ${r.kind === 'argument' ? 'argument' : 'response'} for Canvas</button>
      <p class="sd-status" id="sd-status" role="status" aria-live="polite">Your writing saves on this device as you type.</p>
    </div>
    <ol class="sd-how">
      <li>Press <b>Copy my ${r.kind === 'argument' ? 'argument' : 'response'} for Canvas</b>.</li>
      <li>In Canvas, open the assignment <b>${esc(day.canvasName)}</b> and choose <b>Text Entry</b>.</li>
      <li>Paste, check that every ${word.toLowerCase()} arrived, and press <b>Submit Assignment</b>.</li>
    </ol>
  </section>`;
}

function cbBlock(day) {
  // Only what today's story actually teaches: a Key Concept taught on another
  // day, or a capstone's review Key Concept that no section carries, stays on
  // the teacher page.
  const kcs = dayKeyConcepts(day).filter((kc) => !kc.taughtOn && kc.sections.length);
  const byTopic = {};
  for (const kc of kcs) (byTopic[kc.topic] = byTopic[kc.topic] || []).push(kc);
  const groups = Object.entries(byTopic).map(([topic, list]) => {
    const t = cedTopic(topic);
    return `      <h3>Topic ${esc(topic)}: ${esc(t.title)}</h3>
      <ul>
${list.map((kc) => `        <li><b>${esc(kc.code)}</b> ${esc(kc.text)}</li>`).join('\n')}
      </ul>`;
  }).join('\n');
  return `  <details class="sd-cb">
    <summary>What the College Board says (the Key Concepts in today's story)</summary>
    <div class="sd-cb-body">
${groups}
      <p class="sd-small">Quoted word for word from the AP World History: Modern Course and Exam Description, effective Fall 2026.</p>
    </div>
  </details>`;
}

function renderStudentPage(day) {
  const sections = sectionsById(day);
  const storyHtml = day.story.map((s) => storySection(day, s, sections[s.id].num)).join('\n');
  const topicsLabel = topicList(dayTopicsAll(day).filter((t) => day.topics.includes(t)));
  const extra = Object.keys(day.alsoTeaches || {});
  const extraNote = extra.length ? `, with part of ${topicList(extra)}` : '';
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>BeHistorical | Story Day ${day.number} | ${esc(day.title)}</title>
<meta name="description" content="${esc(day.question)}">
${FONTS}
<link rel="stylesheet" href="../assets/css/behistorical-story-day.css">
</head>
<body data-story="${esc(day.slug)}">
<a class="skip-link" href="#main">Skip to the story</a>
<header class="sd-masthead">
  <div class="sd-wrap">
    <p class="sd-eyebrow">Story Day ${day.number} &nbsp;&middot;&nbsp; ${esc(topicsLabel)}${esc(extraNote)} &nbsp;&middot;&nbsp; AP World History: Modern</p>
    <h1>${esc(day.title)}</h1>
    <div class="sd-question">
      <p class="sd-question-label">Today's question</p>
      <p class="sd-question-text">${esc(day.question)}</p>
    </div>
    <p class="sd-deck">${esc(day.deck)}</p>
    <p class="sd-short-banner short-only">Short Wednesday version. Some steps are shorter today, and you will answer ${esc(partNames(wednesdayParts(day), day.response.kind))} only.</p>
  </div>
</header>
<main id="main" class="sd-wrap">
  <section class="sd-box sd-today" aria-labelledby="today-h">
    <h2 id="today-h">Today</h2>
    <ol>
        ${todaySteps(day)}
    </ol>
  </section>

  <section class="sd-box sd-warmup" aria-labelledby="warmup-h">
    <p class="sd-kicker">Warm up</p>
    <h2 id="warmup-h">Start Here</h2>
    <p>${esc(day.warmup.prompt)}</p>
    <p class="sd-small">${esc(day.warmup.note)}</p>
  </section>

  <section class="sd-box sd-terms" aria-labelledby="terms-h">
    <h2 id="terms-h">Key Terms</h2>
    <dl>
${day.terms.map(([t, d]) => `      <div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('\n')}
    </dl>
  </section>

  <article class="sd-story" aria-labelledby="story-h">
    <h2 id="story-h" class="sd-story-title">The Story</h2>
${storyHtml}
  </article>

${partnerBlock(day)}

${day.sources.map(sourceBlock).join('\n\n')}

${responseBlock(day)}

  <section class="sd-box sd-deeper" aria-labelledby="deeper-h">
    <h2 id="deeper-h">Go Deeper</h2>
    <p>Each topic in today's story also has a full lesson page in BeHistorical, and the eBook tells the same history region by region.</p>
    <ul>
${day.goDeeper.map((g) => `      <li><a href="${esc(g.href)}">${esc(g.text)}</a></li>`).join('\n')}
    </ul>
  </section>

${cbBlock(day)}
</main>
<footer class="sd-footer"><div class="sd-wrap"><p>BeHistorical &middot; Story Day ${day.number} of the January 2027 pilot</p></div></footer>
<script src="../assets/js/behistorical-story-day.js"></script>
</body>
</html>
`;
}

// ── The teacher plan page ────────────────────────────────────────────────────

function clock(minutes) {
  return String(minutes);
}

function planTable(rows, total) {
  let t = 0;
  const body = rows.map((r) => {
    const start = t; t += r.minutes;
    return `          <tr${r.protected ? ' class="tp-protected"' : ''}><td class="tp-time">${clock(start)} to ${clock(t)}</td><td class="tp-min">${r.minutes}</td><td><b>${esc(r.label)}</b>${r.protected ? ' <span class="tp-flag">Protected</span>' : ''}<br>${esc(r.detail)}</td></tr>`;
  }).join('\n');
  return `        <div class="sd-table-wrap"><table class="tp-plan">
          <thead><tr><th scope="col">Minutes into class</th><th scope="col">Length</th><th scope="col">What happens</th></tr></thead>
          <tbody>
${body}
          </tbody>
          <tfoot><tr><td colspan="3">Total: ${t} of ${total} minutes</td></tr></tfoot>
        </table></div>`;
}

// The deck a mini-lecture slide comes from, as the teacher page links it.
function deckHref(topic) {
  return `../teacher/present-topic-${topic.replace('.', '-')}.html`;
}

function miniLectureBlock(day) {
  const m = day.miniLecture;
  if (!m) return '';
  const item = (x) => `      <li><b><a href="${esc(deckHref(x.topic))}">Topic ${esc(x.topic)} deck</a>, slide ${x.slide}: "${esc(x.title)}"</b>${x.short ? '' : ' <em>(Regular block only)</em>'}<br>${esc(x.say)}${x.ask ? `<br><b>Ask.</b> ${esc(x.ask)} <b>Listen for.</b> ${esc(x.listenFor)}` : ''}</li>`;
  return `    <h3>Mini-lecture, before the reading</h3>
    <p>${esc(m.purpose)}</p>
    <ol>
${m.slides.map(item).join('\n')}
      <li><b>Preview what to watch for</b> (no slide; point to the partner chart on the student page).<br>${esc(m.preview)}</li>
    </ol>

`;
}

function renderTeacherDay(day) {
  const kcs = dayKeyConcepts(day);
  const meetings = ['green', 'silver'].map((k) => ({ c: lookupCohort(k), date: day.dates[k] }));
  const loBlocks = dayTopicsAll(day).map((topic) => {
    const t = cedTopic(topic);
    const partial = day.topics.includes(topic) ? '' : ' (this story teaches only the Key Concept marked below)';
    return `        <div class="tp-topic">
          <h4>Topic ${esc(topic)}: ${esc(t.title)}${esc(partial)}</h4>
          <p><b>Learning objective.</b> ${t.learningObjectives.map((lo) => esc(lo.text)).join(' ')}</p>
          <p><b>Reasoning process.</b> ${esc(t.reasoningProcess)}. <b>Suggested skill.</b> ${esc(t.suggestedSkill.code)} ${esc(t.suggestedSkill.name)}: ${esc(t.suggestedSkill.text)}</p>
        </div>`;
  }).join('\n');
  const kcRows = kcs.map((kc) => `          <tr><td><b>${esc(kc.code)}</b><br>Topic ${esc(kc.topic)}</td><td>${esc(kc.text)}</td><td>${kc.taughtOn ? `<em>Taught on Day ${kc.taughtOn}</em>` : kc.sections.length ? kc.sections.map(esc).join('<br>') : '<em>Unit review only: not taught in this story</em>'}</td></tr>`).join('\n');
  const w = day.response.kind === 'argument' ? 'Step' : 'Part';
  const wedLine = `${partNames(wednesdayParts(day), day.response.kind)} only`;
  return `  <section class="tp-day" id="day-${day.number}">
    <h2>Story Day ${day.number}: ${esc(day.title)}</h2>
    <p class="tp-dates">${meetings.map((m) => `<span class="tp-seal tp-${m.c.key}">${m.c.letter}</span> ${esc(m.c.label)}, ${esc(longDate(m.date))}${isWednesday(m.date) ? ' (Wednesday: use the short version)' : ''}`).join(' &nbsp;&nbsp; ')}</p>
    <p class="tp-q"><b>Question.</b> ${esc(day.question)}</p>
    <p><b>Topics.</b> ${esc(topicList(day.topics))}${day.alsoTeaches ? `, plus ${Object.entries(day.alsoTeaches).map(([t, c]) => `${c.join(', ')} from Topic ${t}`).join('; ')}` : ''}. <b>CED reasoning process.</b> ${esc(dayReasoning(day))}.</p>
    <p><b>Student page.</b> <a href="${esc(pageFile(day))}">Regular block</a> &nbsp;&middot;&nbsp; <a href="${esc(pageFile(day))}?short=1">Wednesday short block</a> (Canvas links: ${esc(pageUrl(day))} and ${esc(pageUrl(day, true))})</p>

    <h3>From the CED</h3>
${loBlocks}

    <h3>Key Concepts taught, and where</h3>
    <div class="sd-table-wrap"><table class="tp-kc">
      <thead><tr><th scope="col">Code</th><th scope="col">The College Board's words</th><th scope="col">Story section</th></tr></thead>
      <tbody>
${kcRows}
      </tbody>
    </table></div>

    <h3>Evidence students use</h3>
    <ul>
${day.evidence.map((e) => `      <li>${esc(e)}</li>`).join('\n')}
    </ul>
    <p><b>Source.</b> ${day.sources.map((s) => `${esc(s.title)} (from ${esc(s.from)})`).join('; ')}.</p>

    <h3>The one submission</h3>
    ${day.response.prompt ? `<p><b>Prompt.</b> ${esc(day.response.prompt)}</p>\n    ` : ''}<ul>
${day.response.parts.map((p) => `      <li><b>${w} ${esc(p.label)}${p.name ? `: ${esc(p.name)}` : ''}${p.topic ? ` (Topic ${esc(p.topic)})` : ''}.</b> ${esc(p.prompt)}${p.wednesday ? '' : ' <em>(Regular block only)</em>'}</li>`).join('\n')}
    </ul>
    <p>Wednesday version: ${esc(wedLine)}. What a successful response sounds like is in AndersonLogic-OS, <code>04_PRODUCTS/BeHistorical/Assessments/Story-Days-Pilot-Model-Responses.md</code>, kept out of this public site.</p>

${miniLectureBlock(day)}    <h3>Model the move (on a parallel question)</h3>
    <p><b>The move.</b> ${esc(day.modelIt.move)}</p>
    <p><b>Parallel question.</b> ${esc(day.modelIt.prompt)}</p>
    <p><b>Think-aloud sample.</b> ${esc(day.modelIt.sample)}</p>

    <h3>Regular block, ${REGULAR_MINUTES} minutes</h3>
${planTable(day.plan.regular, REGULAR_MINUTES)}

    <h3>Wednesday short block, ${WEDNESDAY_MINUTES} minutes</h3>
${planTable(day.plan.wednesday, WEDNESDAY_MINUTES)}
  </section>`;
}

function renderTeacherPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>BeHistorical | Story Days Pilot | Teacher Plan</title>
${FONTS}
<link rel="stylesheet" href="../assets/css/behistorical-story-day.css">
</head>
<body class="tp">
<a class="skip-link" href="#main">Skip to the plans</a>
<header class="sd-masthead">
  <div class="sd-wrap">
    <p class="sd-eyebrow">Teacher plan &nbsp;&middot;&nbsp; Story days pilot, January 2027 &nbsp;&middot;&nbsp; AP World History: Modern</p>
    <h1>Story Days 1 to 3</h1>
    <p class="sd-deck">Three story days teach Topics 5.4 to 5.10 in three blocks, each around one historical question with one individual submission. The topic pages are unchanged. Each day below gives the CED's learning objectives and Key Concepts in the College Board's own words, the evidence students use, the submission, a think-aloud model, and timed plans for a regular block and a Wednesday short block. The Wednesday plans assume a ${WEDNESDAY_MINUTES}-minute block.</p>
    <nav class="tp-jump" aria-label="Days"><a href="#day-1">Day 1</a><a href="#day-2">Day 2</a><a href="#day-3">Day 3</a></nav>
  </div>
</header>
<main id="main" class="sd-wrap">
${DAYS.map(renderTeacherDay).join('\n\n')}
</main>
<footer class="sd-footer"><div class="sd-wrap"><p>Generated by scripts/build-story-days.js from scripts/lib/story-day-content.js. Do not edit by hand.</p></div></footer>
</body>
</html>
`;
}

// ── The Canvas drafts ────────────────────────────────────────────────────────

const STEEL = '#1a1c1d', INK = '#151718', PAPER = '#f5f0e7', CLEAN = '#fffdf7', GOLD = '#c9a46a', OXIDIZED = '#6b3e1f', RULE = '#ddd2be';
const DISPLAY = "Cinzel, 'Trajan Pro', Georgia, serif";
const BODY = "'Libre Baskerville', Georgia, 'Times New Roman', serif";
const UI = 'Montserrat, Arial, Helvetica, sans-serif';
const WORDMARK = `${BASE_URL}/assets/logos/behistorical-wordmark-light.png`;

function seal(c) {
  const fill = c.filled ? c.mark : 'transparent';
  const letterColor = c.filled ? STEEL : c.mark;
  return `<span style="display: inline-block; width: 22px; height: 22px; line-height: 20px; text-align: center; border: 2px solid ${c.mark}; border-radius: 50%; background-color: ${fill}; color: ${letterColor}; font-family: ${UI}; font-weight: bold; font-size: 12px; vertical-align: middle;">${c.letter}</span>`;
}

function band(day, subtitle, meetings) {
  return [
    `<div style="background-color: ${STEEL}; border-top: 4px solid ${GOLD}; padding: 14px 18px; color: ${PAPER};">`,
    `    <img src="${WORDMARK}" alt="BeHistorical" style="display: block; height: 30px; width: auto; max-width: 100%; border: 0;">`,
    `    <div style="font-family: ${UI}; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: ${GOLD}; padding-top: 4px;">AP World History &middot; Story Day ${day.number} &middot; ${esc(topicList(day.topics))}</div>`,
    `    <div style="font-family: ${DISPLAY}; font-size: 17px; font-weight: bold; color: ${PAPER}; padding-top: 6px;">${esc(day.title)}${subtitle ? ` (${esc(subtitle)})` : ''}</div>`,
    ...(meetings.length ? [
      `    <div style="padding-top: 10px; font-family: ${UI}; font-size: 13px; color: ${PAPER};">`,
      ...meetings.map((m) => `        <span style="display: inline-block; padding-right: 22px;">${seal(m.c)}<span style="padding-left: 8px; font-weight: bold; letter-spacing: 0.12em; text-transform: uppercase; color: ${m.c.onDark};">${esc(m.c.label)}</span><span style="padding-left: 8px; color: ${PAPER};">${esc(longDate(m.date))}</span></span>`),
      '    </div>'
    ] : []),
    '</div>'
  ].join('\n');
}

function row(label, content) {
  return [
    '        <tr>',
    `            <td style="width: 22%; vertical-align: top; background-color: ${PAPER}; border-left: 5px solid ${OXIDIZED};">`,
    `                <h3 style="font-family: ${UI}; font-size: 13px; font-weight: bold; letter-spacing: 0.12em; text-transform: uppercase; color: ${OXIDIZED}; margin: 0;">${label}</h3>`,
    '            </td>',
    `            <td style="vertical-align: top; background-color: ${CLEAN};">`,
    content,
    '            </td>',
    '        </tr>'
  ].join('\n');
}

function para(html, last) {
  return `                <p style="font-family: ${BODY}; font-size: 15px; line-height: 1.55; color: ${INK}; margin: 0${last ? '' : ' 0 10px'};">${html}</p>`;
}
function list(items, ordered) {
  const tag = ordered ? 'ol' : 'ul';
  return [
    `                <${tag} style="margin: 0 0 0 18px; padding: 0; font-family: ${BODY}; font-size: 15px; line-height: 1.5; color: ${INK};">`,
    ...items.map((i) => `                    <li style="margin: 0 0 6px 0;">${i}</li>`),
    `                </${tag}>`
  ].join('\n');
}

const CRITERIA = {
  saq: [
    'Each part does exactly what its verb asks, such as describe or explain.',
    'Each part includes at least one specific historical detail, such as a person, place, law, event, or date.',
    'An "explain" answer shows how or why, not only what happened.',
    'Complete sentences in your own words, written without help.'
  ],
  argument: [
    'The claim answers "to what extent" and says how much, and for whom.',
    'The evidence of change and the evidence of continuity are specific and accurate.',
    // Step 4, the reasoning, is not in the Wednesday version.
    { text: 'The reasoning explains why the evidence supports the claim.', wednesdayDrops: true },
    { text: 'The reasoning names one response to industrialization from today\'s story and explains what caused it.', wednesdayDrops: true },
    'Complete sentences in your own words, written without help.'
  ]
};

// version: 'main' (each cohort told which parts, from its own date) or
// 'wednesday' (the short version, for any section whose class falls on a Wednesday).
function canvasBody(day, version) {
  const meetings = ['green', 'silver'].map((k) => ({ c: lookupCohort(k), date: day.dates[k] }));
  const r = day.response;
  const all = r.parts;
  const wed = wednesdayParts(day);
  const word = r.kind === 'argument' ? 'argument' : 'response';
  const pw = r.kind === 'argument' ? 'Step' : 'Part';
  const link = (short, label) => `<a href="${esc(pageUrl(day, short))}">${esc(label || 'today\'s story page')}</a>`;
  const anyWednesday = meetings.some((m) => isWednesday(m.date));

  let partsHtml;
  if (version === 'wednesday') {
    partsHtml = [para(`Short Wednesday version. Answer <strong>${esc(partNames(wed, r.kind))}</strong> only.`), list(wed.map((p) => `<strong>${pw} ${esc(p.label)}${p.name ? `: ${esc(p.name)}` : ''}.</strong> ${esc(p.prompt)}`))].join('\n');
  } else {
    const lines = meetings.map((m) => {
      const short = isWednesday(m.date);
      return `<strong>${esc(m.c.label)}, ${esc(longDate(m.date))}:</strong> ${short ? `short Wednesday block. Open ${link(true, 'the short version of the story page')} and answer ${esc(partNames(wed, r.kind))}.` : `open ${link(false, 'the story page')} and answer ${esc(partNames(all, r.kind))}.`}`;
    });
    partsHtml = [list(lines), list(all.map((p) => `<strong>${pw} ${esc(p.label)}${p.name ? `: ${esc(p.name)}` : ''}.</strong> ${esc(p.prompt)}${p.wednesday || !anyWednesday ? '' : ' <em>(Not on a short Wednesday.)</em>'}`))].join('\n');
  }

  const required = list([
    version === 'wednesday' ? `Open ${link(true, 'the short version of today\'s story page')}.` : `Open today's story page using the link for your class day in the ${r.kind === 'argument' ? 'Your Argument' : 'Your Response'} row below.`,
    'Complete the warm-up, the reading, and the partner work in class. These are not turned in.',
    `Write your ${word} on the story page, on your own.`,
    `Press <strong>Copy my ${word} for Canvas</strong>, paste it into the Text Entry box below, check that every ${r.kind === 'argument' ? 'step' : 'part'} arrived, and submit.`
  ], true);

  const table = [
    `<table style="border-collapse: collapse; width: 100%; border-color: ${RULE}; border-style: solid;" border="1" cellpadding="10">`,
    '    <tbody>',
    row('OVERVIEW', para(esc(day.deck), true)),
    row('THE QUESTION', para(`<strong>${esc(day.question)}</strong>`, true)),
    row('REQUIRED WORK', [para('This is the one assignment you submit today.'), required].join('\n')),
    row(r.kind === 'argument' ? 'YOUR ARGUMENT' : 'YOUR RESPONSE', [r.prompt ? para(`<strong>${esc(r.prompt)}</strong>`) : '', partsHtml].filter(Boolean).join('\n')),
    row('SUCCESS CRITERIA', list(CRITERIA[r.kind].filter((c) => !(version === 'wednesday' && c.wednesdayDrops)).map((c) => (typeof c === 'string' ? c : c.text)))),
    '    </tbody>',
    '</table>'
  ].join('\n');

  // The Wednesday version is a fallback for a date that moved, so its band
  // names no dates rather than dates that may no longer be true.
  return [band(day, version === 'wednesday' ? 'Wednesday version' : '', version === 'wednesday' ? [] : meetings), table].join('\n');
}

function nextMeeting(key, date) {
  // The cohort's next story day in the pilot, or the next meeting on the
  // district calendar after the last one (Green January 13, Silver January 14).
  const dates = DAYS.map((d) => d.dates[key]).filter((d) => d > date).sort();
  if (dates.length) return dates[0];
  return key === 'green' ? '2027-01-13' : '2027-01-14';
}

function renderCanvasDrafts() {
  const out = [
    '# Story Days Pilot: Canvas Assignment Drafts',
    '',
    '**Generated by `scripts/build-story-days.js` from `scripts/lib/story-day-content.js`. Do not hand-edit.**',
    '',
    'Drafts for the January 2027 story-day pilot. Each story day is **one assignment**, with one',
    'Text Entry submission. Nothing here has been created in Canvas.',
    '',
    '- **Main body.** Paste this one. It tells each cohort which version to use, from its own date:',
    '  a section whose class falls on a Wednesday gets the short version.',
    '- **Wednesday version.** The short version on its own. Use it only if a section\'s class moves',
    '  onto a Wednesday after the main body is posted.',
    '',
    'How to paste: Canvas, Assignments, **+ Assignment**, then in the Rich Content Editor click the',
    '**`</>`** icon and paste the whole block (the masthead `<div>` and the `<table>` together).',
    'Never paste into the visual editor. Submission type: **Online, Text Entry**. Set **Assign to**',
    'with one row per section from the table printed with each draft, and remove the Everyone row.',
    '',
    '**The names are proposals.** An assignment name must be identical in Canvas and PowerSchool,',
    'ASCII only, and labeled by content (`CANVAS-BUILD-GUIDE.md`, Section 2). Points are not set here.',
    '',
    '---',
    ''
  ];
  for (const day of DAYS) {
    out.push(`## Story Day ${day.number}: ${day.title}`, '');
    out.push(`**Proposed name:** \`${day.canvasName}\`  **Topics:** ${topicList(day.topics)}  **Submission:** Text Entry`, '');
    out.push('| Section | Taught | Version | Due |', '| --- | --- | --- | --- |');
    for (const key of ['green', 'silver']) {
      const c = lookupCohort(key);
      const date = day.dates[key];
      out.push(`| ${c.label} | ${longDate(date)} | ${isWednesday(date) ? 'Wednesday (short)' : 'Regular'} | ${longDate(nextMeeting(key, date))} |`);
    }
    out.push('', '### Main body', '', '```html', canvasBody(day, 'main'), '```', '');
    out.push('### Wednesday version', '', '```html', canvasBody(day, 'wednesday'), '```', '', '---', '');
  }
  return out.join('\n');
}

module.exports = {
  DAYS, REGULAR_MINUTES, WEDNESDAY_MINUTES, STORAGE_PREFIX,
  cedTopic, dayKeyConcepts, dayTopicsAll, wednesdayParts, isWednesday, longDate,
  pageFile, pageUrl, partNames, renderStudentPage, renderTeacherPage, renderCanvasDrafts
};
