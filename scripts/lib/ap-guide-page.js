'use strict';

/**
 * Render the AP Exam Guide: a hub page and one page per question type.
 *
 * This file renders; it does not author. Three sources feed it, and each one
 * is the only place its words live:
 *
 *   scripts/lib/ced-source/free-response.js   the College Board's own wording:
 *                                              exam overview, section
 *                                              descriptions, rubrics, task verbs
 *   scripts/lib/writing-moves.js               the plain-language moves, the
 *                                              same text the lessons' Writing
 *                                              Move boxes and Yukichi use
 *   scripts/lib/ap-guide-content/*.js          what only the guide says: time
 *                                              plans, practice models, mistakes
 *
 * If you find yourself typing a rubric criterion or a move's steps here, it
 * belongs in one of those files.
 *
 * Point values ARE printed here, and only here among student pages (Jeff,
 * 2026-12-01: the guide shows the rubric as published so students can plan
 * their time; lessons stay point-free). scripts/test/ap-guide.test.js checks
 * every printed rubric row against the CED file.
 *
 * The page shell follows the eBook's accessibility contract
 * (docs/claude/deep-readings-and-ebook.md): skip link first in <body>,
 * <main id="main-content" tabindex="-1">, footer outside <main>, and only the
 * shared stylesheets. The guide loads no script at all.
 */

const { escapeText: esc, FONT_LINKS_ASYNC: FONT_LINKS } = require('./deep-reading-page');
const CED = require('./ced-source/free-response');
const { byId: MOVES } = require('./writing-moves');

const SKIP_LINK = `<a class="skip-link" href="#main-content">Skip to main content</a>\n`;
const MAIN_OPEN = '<main id="main-content" class="dr-wrap ag-main" tabindex="-1">';

const STYLES =
  `  <link rel="stylesheet" href="../assets/css/behistorical-deep-reading.css">\n` +
  `  <link rel="stylesheet" href="../assets/css/behistorical-ebook.css">\n` +
  `  <link rel="stylesheet" href="../assets/css/behistorical-ap-guide.css">\n`;

/** The CED's exam overview row for a page, by its question type. */
function overviewPart(page) {
  const part = CED.overview.parts.find(p => p.type === page.overviewPart);
  if (!part) throw new Error(`${page.id}: no CED overview row "${page.overviewPart}"`);
  return part;
}

/** The rubric a page is scored against, or null (multiple choice has none). */
function rubricRows(page) {
  return page.rubric ? CED[page.rubric] : null;
}

/** Total points for a page's question, from the CED, never typed. */
function totalPoints(page) {
  if (page.id === 'short-answer') return 3 * CED.shortAnswerNotes.pointsPerPart;
  const rows = rubricRows(page);
  return rows ? rows.reduce((sum, r) => sum + r.points, 0) : null;
}

/** The moves that teach a rubric row, found through each move's own CED
 *  citations, so no row is paired with a move by hand. */
function movesForRow(page, row) {
  const key = `${page.rubricPrefix}:${row.category}`;
  return page.moves.map(id => MOVES[id]).filter(m => m && m.ced.rows.includes(key));
}

/** A move's heading on this page. A page may rename a move's heading (the long
 *  essay calls "Evidence Beyond the Documents" "Specific Evidence", having no
 *  documents) but never its text. */
function moveName(page, m) {
  return (page.moveNames && page.moveNames[m.id]) || m.name;
}

function pointsLabel(n) {
  return n === 1 ? '1 point' : `up to ${n} points`;
}

function head(title) {
  return (
`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
${FONT_LINKS}${STYLES}</head>
`);
}

function footer(pages, current) {
  const links = pages
    .filter(p => p.id !== current)
    .map(p => `      <a href="${esc(basename(p.outputFile))}">${esc(p.label)}</a>\n`)
    .join('');
  return (
    `<div class="dr-wrap">\n` +
    `  <footer class="dr-footer">\n` +
    `    <span class="dr-footer-note">BeHistorical &nbsp;·&nbsp; The AP Exam Guide &nbsp;·&nbsp; Rubric wording from the College Board’s Course and Exam Description, effective Fall 2026</span>\n` +
    `    <nav class="dr-nav" aria-label="Guide navigation">\n` +
    `      <a href="../index.html">Course Home</a>\n` +
    (current ? `      <a href="index.html">Guide Home</a>\n` : '') +
    links +
    `    </nav>\n` +
    `  </footer>\n` +
    `</div>\n`
  );
}

function sectionHead(num, title) {
  return `    <div class="ag-shead"><span class="ag-snum">${esc(num)}</span><h2>${esc(title)}</h2></div>\n`;
}

function outbound(link) {
  return `<a href="${esc(link.href)}" rel="noopener noreferrer" target="_blank">${esc(link.label)}</a>`;
}

// ── page sections ──────────────────────────────────────────────────────────

function renderWhat(page, num) {
  const sec = CED.sections[page.cedSection];
  const part = overviewPart(page);
  const intro = page.intro.map(p => `    <p>${esc(p)}</p>\n`).join('');
  const detail = (part.detail || []).map(d => `        <li>${esc(d)}</li>\n`).join('');
  const requires = (sec.requires || []).map(r => `        <li>${esc(r)}</li>\n`).join('');
  const quote =
    (sec.text ? `      <p>${esc(sec.text)}</p>\n` : '') +
    (requires ? `      <p>${page.cedSection === 'longEssay' ? 'The long essay question' : 'The question'} requires students to do the following:</p>\n      <ul>\n${requires}      </ul>\n` : '');
  return (
    `  <section class="ag-section" id="what">\n` +
    sectionHead(num, 'What it is') +
    intro +
    `    <dl class="ag-facts">\n` +
    `      <div><dt>On the exam</dt><dd>${esc(part.questions === 1 ? '1 question' : `${part.questions} questions`)}</dd></div>\n` +
    `      <div><dt>Time</dt><dd>${esc(part.timing)}</dd></div>\n` +
    `      <div><dt>Share of your score</dt><dd>${esc(part.weighting)}</dd></div>\n` +
    `    </dl>\n` +
    (detail ? `    <ul class="ag-detail">\n${detail}    </ul>\n` : '') +
    `    <blockquote class="ag-ced">\n` +
    `      <b>In the College Board’s words</b>\n` +
    quote +
    (sec.scope ? `      <p>${esc(sec.scope)}</p>\n` : '') +
    (sec.note ? `      <p>${esc(sec.note)}</p>\n` : '') +
    `      <cite>Course and Exam Description, p. ${esc(sec.page)}</cite>\n` +
    `    </blockquote>\n` +
    `  </section>\n`
  );
}

function renderRubric(page, num) {
  const rows = rubricRows(page);
  const total = totalPoints(page);
  const body = rows.map(row => {
    const moves = movesForRow(page, row)
      .map(m => `<a href="#move-${esc(m.id)}">${esc(moveName(page, m))}</a>`).join(', ');
    return (
      `      <div class="ag-row">\n` +
      `        <div class="ag-row-head"><span class="ag-row-cat">${esc(row.category)}</span><span class="ag-pts">${esc(pointsLabel(row.points))}</span></div>\n` +
      `        <p>${esc(row.criterion)}</p>\n` +
      (moves ? `        <p class="ag-row-move">Learn the move: ${moves}</p>\n` : '') +
      `        <details><summary>The College Board’s decision rules</summary><p>${esc(row.decisionRules)}</p></details>\n` +
      `      </div>\n`
    );
  }).join('');
  const notes = CED.rubricNotes.notes.map(n => `      <li>${esc(n)}</li>\n`).join('');
  return (
    `  <section class="ag-section" id="read">\n` +
    sectionHead(num, 'How it is read') +
    `    <p>A reader scores the essay against this rubric, out of <strong>${esc(total)} points</strong>. Each row is scored on its own, so an essay can earn a row even if it misses another. The wording below is the College Board’s, from pp. ${esc(rows[0].page)} to ${esc(rows[rows.length - 1].page)} of the Course and Exam Description.</p>\n` +
    `    <div class="ag-rubric">\n${body}    </div>\n` +
    `    <details class="ag-notes"><summary>The rubric’s own notes on accuracy and clarity</summary><ul>\n${notes}    </ul></details>\n` +
    `  </section>\n`
  );
}

function renderShortAnswerRead(page, num) {
  const notes = CED.shortAnswerNotes;
  const verbs = Object.entries(CED.taskVerbs)
    .filter(([k]) => k !== 'page')
    .map(([verb, text]) => `      <div><dt>${esc(verb)}</dt><dd>${esc(text)}</dd></div>\n`).join('');
  const parts = ['(a)', '(b)', '(c)'].map(p =>
    `      <div class="ag-row"><div class="ag-row-head"><span class="ag-row-cat">Part ${esc(p)}</span><span class="ag-pts">${esc(pointsLabel(notes.pointsPerPart))}</span></div></div>\n`
  ).join('');
  return (
    `  <section class="ag-section" id="read">\n` +
    sectionHead(num, 'How it is read') +
    `    <p>Each question is out of <strong>${esc(totalPoints(page))} points</strong>, one for each part. A part is scored only on whether it does what its verb asks.</p>\n` +
    `    <div class="ag-rubric ag-rubric-parts">\n${parts}    </div>\n` +
    `    <blockquote class="ag-ced">\n` +
    `      <b>In the College Board’s words</b>\n` +
    notes.notes.map(n => `      <p>${esc(n)}</p>\n`).join('') +
    `      <cite>Course and Exam Description, p. ${esc(notes.page)}</cite>\n` +
    `    </blockquote>\n` +
    `    <h3 class="ag-h3">The task verbs</h3>\n` +
    `    <p>Every part starts with one of these verbs. The verb is the job.</p>\n` +
    `    <dl class="ag-verbs">\n${verbs}    </dl>\n` +
    `    <p class="ag-cite-line">Course and Exam Description, p. ${esc(CED.taskVerbs.page)}</p>\n` +
    `  </section>\n`
  );
}

/**
 * The CED's p. 199 row for Skill 3 prints "students’ ability arguments": the
 * words "to analyze" are missing in the PDF itself. The source file keeps it as
 * printed; the page shows the gap filled in brackets, the editorial convention
 * for a word added to a quotation, so a student is never shown a broken
 * sentence and never shown words the College Board did not print as theirs.
 */
function shownSkillText(row) {
  return row.text.replace('ability arguments', 'ability [to analyze] arguments');
}

function renderMultipleChoiceRead(page, num) {
  const names = Object.fromEntries(CED.skills.map(s => [s.code, s.name]));
  const rows = CED.multipleChoiceSkills.rows.map(r =>
    `      <div class="ag-row">\n` +
    `        <div class="ag-row-head"><span class="ag-row-cat">Skill ${esc(r.skill)}: ${esc(names[r.skill])}</span></div>\n` +
    `        <p>${esc(shownSkillText(r))}</p>\n` +
    `      </div>\n`
  ).join('');
  return (
    `  <section class="ag-section" id="read">\n` +
    sectionHead(num, 'What it tests') +
    `    <p>There is no rubric: each question has one best answer. The College Board lists what the questions assess, skill by skill.</p>\n` +
    `    <div class="ag-rubric">\n${rows}    </div>\n` +
    `    <p class="ag-cite-line">Course and Exam Description, p. ${esc(CED.multipleChoiceSkills.page)}</p>\n` +
    `  </section>\n`
  );
}

function renderMoves(page, num) {
  const cards = page.moves.map(id => {
    const m = MOVES[id];
    if (!m) throw new Error(`${page.id}: no writing move "${id}"`);
    return (
      `    <article class="ag-move" id="move-${esc(m.id)}">\n` +
      `      <h3>${esc(moveName(page, m))}</h3>\n` +
      `      <p>${m.what}</p>\n` +
      `      <div class="ag-move-cols">\n` +
      `        <div><b>Do this</b><ol>\n${m.steps.map(s => `          <li>${s}</li>\n`).join('')}        </ol></div>\n` +
      `        <div><b>Avoid</b><ul>\n${m.avoid.map(s => `          <li>${s}</li>\n`).join('')}        </ul></div>\n` +
      `      </div>\n` +
      `    </article>\n`
    );
  }).join('');
  return (
    `  <section class="ag-section" id="moves">\n` +
    sectionHead(num, 'The moves') +
    `    <p>The same moves your lessons teach in their Writing Move boxes, word for word.</p>\n` +
    cards +
    `  </section>\n`
  );
}

function renderRoutine(page, num) {
  const r = page.routine;
  const steps = r.steps.map(s => `      <li><b>${esc(s.label)}</b>${esc(s.text)}</li>\n`).join('');
  return (
    `  <section class="ag-section" id="routine">\n` +
    sectionHead(num, r.title) +
    `    <ol class="ag-routine">\n${steps}    </ol>\n` +
    `  </section>\n`
  );
}

function renderClock(page, num) {
  const c = page.clock;
  const steps = c.steps.map(s =>
    `      <li><span class="ag-time">${esc(s.time)}</span><span>${esc(s.text)}</span></li>\n`
  ).join('');
  return (
    `  <section class="ag-section" id="clock">\n` +
    sectionHead(num, 'Step by step, on the clock') +
    `    <p class="ag-clock-total"><strong>${esc(c.total)}.</strong> ${esc(c.note)}</p>\n` +
    `    <ol class="ag-clock">\n${steps}    </ol>\n` +
    `  </section>\n`
  );
}

function renderModels(page, num) {
  const models = page.models.map(model => {
    const parts = model.parts.map(p =>
      `      <div class="ag-pair">\n` +
      (p.part ? `        <h4>${esc(p.part)}</h4>\n` : '') +
      `        <div class="ag-pair-grid">\n` +
      `          <div class="ag-weak"><b>Falls short</b><p>${esc(p.weak)}</p></div>\n` +
      `          <div class="ag-strong"><b>Works</b><p>${esc(p.strong)}</p></div>\n` +
      `        </div>\n` +
      `        <p class="ag-why"><b>Why</b>${esc(p.why)}</p>\n` +
      `      </div>\n`
    ).join('');
    return (
      `    <article class="ag-model">\n` +
      `      <h3>${esc(model.title)}</h3>\n` +
      `      <p class="ag-prompt">${esc(model.prompt)}</p>\n` +
      (model.source ? `      <blockquote class="ag-source"><p>${esc(model.source)}</p></blockquote>\n` : '') +
      parts +
      `    </article>\n`
    );
  }).join('');
  return (
    `  <section class="ag-section" id="models">\n` +
    sectionHead(num, 'Weak and strong') +
    `    <p>Practice prompts written for this guide, never used for a grade. Read the weaker answer first and decide what it is missing before you read why.</p>\n` +
    models +
    `  </section>\n`
  );
}

/** The worked example's stimulus, read from the page that owns it. */
function exampleSource(ex) {
  if (ex.source) return ex.source;
  const owner = require(`./ap-guide-content/${ex.sourceFrom}`);
  const model = (owner.models || []).find(m => m.source);
  if (!model) throw new Error(`worked example names ${ex.sourceFrom}, which has no practice source`);
  return model.source;
}

function renderExample(page, num) {
  const ex = page.example;
  const choices = ex.choices.map(c =>
    `      <li class="${c.best ? 'ag-choice ag-choice-best' : 'ag-choice'}">\n` +
    `        <span class="ag-letter">${esc(c.letter)}</span>\n` +
    `        <div><p>${esc(c.text)}</p><p class="ag-choice-note">${c.best ? '<b>Best answer.</b> ' : ''}${esc(c.note)}</p></div>\n` +
    `      </li>\n`
  ).join('');
  return (
    `  <section class="ag-section" id="example">\n` +
    sectionHead(num, ex.title) +
    `    <p class="ag-prompt">${esc(ex.stimulus)}</p>\n` +
    `    <blockquote class="ag-source"><p>${esc(exampleSource(ex))}</p></blockquote>\n` +
    `    <p class="ag-stem">${esc(ex.stem)}</p>\n` +
    `    <ol class="ag-choices">\n${choices}    </ol>\n` +
    `    <p class="ag-why"><b>The pattern</b>${esc(ex.takeaway)}</p>\n` +
    `  </section>\n`
  );
}

function renderMistakes(page, num) {
  return (
    `  <section class="ag-section" id="mistakes">\n` +
    sectionHead(num, 'Common mistakes') +
    `    <ul class="ag-mistakes">\n${page.mistakes.map(m => `      <li>${esc(m)}</li>\n`).join('')}    </ul>\n` +
    `  </section>\n`
  );
}

function renderVideos(page) {
  // Hidden entirely until a real clip is supplied: an empty container reads as
  // something failing to load, and no clip is ever invented to fill one.
  if (!page.videos || !page.videos.length) return '';
  const cards = page.videos.map(v =>
    `      <li><a href="${esc(v.url)}" rel="noopener noreferrer" target="_blank">${esc(v.title)}</a>` +
    `${v.prompt ? `<p>${esc(v.prompt)}</p>` : ''}</li>\n`
  ).join('');
  return `    <h3 class="ag-h3">Watch</h3>\n    <ul class="ag-links">\n${cards}    </ul>\n`;
}

function renderSamples(page, num, hub) {
  const link = page.samples === 'ced' ? hub.links.ced : hub.links.pastQuestions;
  return (
    `  <section class="ag-section" id="samples">\n` +
    sectionHead(num, 'See the real thing') +
    `    <p>${esc(page.samplesNote)}</p>\n` +
    `    <ul class="ag-links">\n` +
    `      <li>${outbound(link)}</li>\n` +
    `      <li>${outbound(hub.links.updates)}</li>\n` +
    `    </ul>\n` +
    renderVideos(page) +
    `  </section>\n`
  );
}

/** The ordered sections of a page. Multiple choice swaps the rubric, the moves
 *  and the models for what the questions test, a reading routine and one
 *  worked question. */
function sectionsFor(page) {
  if (page.id === 'multiple-choice') {
    return [
      ['what', 'What it is', renderWhat],
      ['read', 'What it tests', renderMultipleChoiceRead],
      ['routine', 'Four questions', renderRoutine],
      ['clock', 'On the clock', renderClock],
      ['example', 'Worked question', renderExample],
      ['mistakes', 'Mistakes', renderMistakes],
      ['samples', 'Real samples', renderSamples]
    ];
  }
  return [
    ['what', 'What it is', renderWhat],
    ['read', 'How it is read', page.id === 'short-answer' ? renderShortAnswerRead : renderRubric],
    ['moves', 'The moves', renderMoves],
    ['clock', 'On the clock', renderClock],
    ['models', 'Weak and strong', renderModels],
    ['mistakes', 'Mistakes', renderMistakes],
    ['samples', 'Real samples', renderSamples]
  ];
}

/**
 * One question-type page.
 *
 * @param {object} page   a module from scripts/lib/ap-guide-content/
 * @param {object} hub    scripts/lib/ap-guide-content/hub.js
 * @param {object[]} pages every page module, in hub order, for the footer
 */
function renderGuidePage(page, hub, pages) {
  const part = overviewPart(page);
  const total = totalPoints(page);
  const sections = sectionsFor(page);
  const jump = sections.map(([id, label], i) =>
    `      <li><a href="#${id}"><span class="n">${String(i + 1).padStart(2, '0')}</span>${esc(label)}</a></li>\n`
  ).join('');
  const body = sections.map(([, , fn], i) => fn(page, String(i + 1).padStart(2, '0'), hub)).join('');
  const meta = [part.weighting + ' of the exam', part.timing, total ? `${total} points${page.id === 'short-answer' ? ' a question' : ''}` : `${part.questions} questions`]
    .map(m => `      <span>${esc(m)}</span>\n`).join('');

  return (
    head(page.docTitle) +
    `<body class="eb-body ag-body">\n` +
    SKIP_LINK +
    `<header class="dr-masthead">\n` +
    `  <div class="dr-wrap">\n` +
    `    <div class="dr-eyebrow"><a href="index.html">The AP Exam Guide</a> &nbsp;·&nbsp; ${esc(page.short)}</div>\n` +
    `    <h1>${page.titleHtml}</h1>\n` +
    `    <p class="dr-deck">${esc(page.deck)}</p>\n` +
    `    <div class="dr-meta">\n${meta}    </div>\n` +
    `  </div>\n` +
    `</header>\n` +
    `<nav class="dr-jump" aria-label="Jump to section">\n  <ul>\n${jump}  </ul>\n</nav>\n` +
    `${MAIN_OPEN}\n` +
    body +
    `</main>\n` +
    footer(pages, page.id) +
    `</body>\n</html>\n`
  );
}

/** The hub: the exam at a glance and one door per question type. */
function renderGuideHub(hub, pages) {
  const rows = CED.overview.parts.map(p => {
    const page = pages.find(g => g.overviewPart === p.type);
    const name = page ? `<a href="${esc(basename(page.outputFile))}">${esc(p.type)}</a>` : esc(p.type);
    return `        <tr><td>${esc(`Section ${p.section}, ${p.part}`)}</td><th scope="row">${name}</th><td>${esc(p.questions)}</td><td>${esc(p.weighting)}</td><td>${esc(p.timing)}</td></tr>\n`;
  }).join('');
  const doors = pages.map(page => {
    const part = overviewPart(page);
    return (
      `      <a class="ag-door" href="${esc(basename(page.outputFile))}">\n` +
      `        <span class="ag-door-short">${esc(page.short)}</span>\n` +
      `        <h3>${esc(page.label)}</h3>\n` +
      `        <p>${esc(page.blurb)}</p>\n` +
      `        <span class="ag-door-meta">${esc(part.weighting)} &nbsp;·&nbsp; ${esc(part.timing)}</span>\n` +
      `      </a>\n`
    );
  }).join('');
  return (
    head(hub.docTitle) +
    `<body class="eb-body ag-body">\n` +
    SKIP_LINK +
    `<header class="eb-cover">\n` +
    `  <div class="dr-wrap">\n` +
    `    <div class="dr-eyebrow">${hub.eyebrow}</div>\n` +
    `    <h1>${hub.titleHtml}</h1>\n` +
    `    <p class="eb-cover-deck">${esc(hub.deck)}</p>\n` +
    `  </div>\n` +
    `</header>\n` +
    `${MAIN_OPEN}\n` +
    `  <section class="ag-section" id="doors">\n` +
    `    <h2 class="ag-h2">Choose a question type</h2>\n` +
    `    <div class="ag-doors">\n${doors}    </div>\n` +
    `  </section>\n` +
    `  <section class="ag-section" id="glance">\n` +
    `    <h2 class="ag-h2">The exam at a glance</h2>\n` +
    `    <p>${esc(CED.overview.text)}</p>\n` +
    `    <div class="ag-table-wrap">\n` +
    `      <table class="ag-table">\n` +
    `        <caption>The AP World History: Modern exam, from the Course and Exam Description, p. ${esc(CED.overview.page)}</caption>\n` +
    `        <thead><tr><th scope="col">Section</th><th scope="col">Question type</th><th scope="col">Questions</th><th scope="col">Weighting</th><th scope="col">Time</th></tr></thead>\n` +
    `        <tbody>\n${rows}        </tbody>\n` +
    `      </table>\n` +
    `    </div>\n` +
    `  </section>\n` +
    `  <section class="ag-section" id="how">\n` +
    `    <h2 class="ag-h2">How to use this guide</h2>\n` +
    `    <ul class="ag-mistakes">\n${hub.howTo.map(h => `      <li>${esc(h)}</li>\n`).join('')}    </ul>\n` +
    `    <ul class="ag-links">\n` +
    Object.values(hub.links).map(l => `      <li>${outbound(l)}</li>\n`).join('') +
    `    </ul>\n` +
    `  </section>\n` +
    `</main>\n` +
    footer(pages, null) +
    `</body>\n</html>\n`
  );
}

function basename(p) { return String(p).split('/').pop(); }

module.exports = { moveName, renderGuidePage, renderGuideHub, totalPoints, movesForRow, overviewPart, shownSkillText, exampleSource };
