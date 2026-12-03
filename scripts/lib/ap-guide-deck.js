'use strict';

/**
 * The AP Exam Guide's teacher decks: one Teaching OS projector deck per
 * question type, generated from the same three sources as the student page
 * (the CED file, the writing moves, and that page's content module).
 *
 * Plan of 2026-12-01: the guide page IS the student version, so these decks
 * have no student copy and are not in DECKS. They follow the non-topic deck
 * precedent, teacher/topic-4-1-4-2-os.html: the cockpit shell is that page's,
 * with its topic wiring taken out (scripts/lib/ap-guide-deck-shell.html), and
 * every slide carries short MUST LAND keys like Jeff's other decks.
 *
 * Nothing here adds content. A slide that says something the student page does
 * not is a bug: write it in the content module, and both surfaces get it.
 */

const fs = require('fs');
const path = require('path');
const CED = require('./ced-source/free-response');
const { byId: MOVES } = require('./writing-moves');
const { totalPoints, overviewPart, shownSkillText, exampleSource, moveName } = require('./ap-guide-page');

const SHELL = fs.readFileSync(path.join(__dirname, 'ap-guide-deck-shell.html'), 'utf8');

const strip = html => String(html || '').replace(/<[^>]+>/g, '');
const pointsLabel = n => (n === 1 ? '1 point' : `Up to ${n} points`);

/** Where a page's deck and its data file live, relative to teacher/. */
function deckFiles(page) {
  return { html: `ap-guide-${page.id}-os.html`, data: `ap-guide-${page.id}-deck.js` };
}

function slidesFor(page) {
  const S = [];
  const add = (slide, minutes, teacher, students) => S.push({ slide, minutes, teacher, students });
  const part = overviewPart(page);
  const total = totalPoints(page);
  const eyebrow = `The AP Exam Guide · ${page.short}`;

  add({
    phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight · Read Before Class',
    title: page.label,
    subtitle: 'Every slide is drawn from the student guide page, which has the full text. Point students there afterward.',
    notes: {
      keys: ['Not projected', 'Student guide page has every slide', 'Rubric wording is the College Board’s'],
      land: ['Generated from the guide’s content module, the CED source file and the writing moves. Edit those, never this deck.']
    }
  }, 0.5, 'What this deck is.', 'Not projected.');

  add({
    phase: 'question', kind: 'question', eyebrow, title: page.label, subtitle: page.deck,
    notes: { keys: ['Read the line aloud', 'Ask what students already know'], ask: 'What do you already know about this part of the exam?' }
  }, 1, 'The one-line idea.', 'Say what they know.');

  add({
    phase: 'exam', kind: 'grid', eyebrow, title: 'On the exam',
    cards: [
      { title: 'Questions', text: String(part.questions) },
      { title: 'Time', text: part.timing },
      { title: 'Share of the score', text: part.weighting },
      total ? { title: 'Scored out of', text: `${total} points` } : { title: 'Scored', text: 'One best answer each' }
    ],
    footer: `Course and Exam Description, p. ${CED.overview.page}`,
    notes: { keys: [`${part.weighting} of the exam`, part.timing.split(' (')[0]], land: [CED.overview.text] }
  }, 1, 'Time and weight.', 'Note the time.');

  if (page.rubric) {
    add({
      phase: 'rubric', kind: 'grid', eyebrow, title: `How it is read: ${total} points`,
      cards: CED[page.rubric].map(r => ({ title: `${r.category} · ${pointsLabel(r.points)}`, text: r.criterion })),
      footer: `Course and Exam Description, pp. ${CED[page.rubric][0].page} to ${CED[page.rubric][CED[page.rubric].length - 1].page}`,
      notes: {
        keys: ['Each row scored on its own', 'Read the row names aloud'],
        land: CED.rubricNotes.notes,
        avoid: 'Do not paraphrase the criteria on the slide: the wording is the College Board’s.'
      }
    }, 2, 'The rubric, row by row.', 'Name the rows.');
  } else if (page.id === 'short-answer') {
    add({
      phase: 'rubric', kind: 'grid', eyebrow, title: `How it is read: ${total} points a question`,
      cards: ['(a)', '(b)', '(c)'].map(p => ({ title: `Part ${p} · ${pointsLabel(CED.shortAnswerNotes.pointsPerPart)}`, text: 'Scored on its own, on whether it does what its verb asks.' })),
      footer: `Course and Exam Description, p. ${CED.shortAnswerNotes.page}`,
      notes: { keys: ['One point per part', 'Each part scored separately'], land: CED.shortAnswerNotes.notes }
    }, 1, 'One point a part.', 'Say why parts stay separate.');
    add({
      phase: 'verbs', kind: 'grid', eyebrow, title: 'The verb is the job',
      cards: ['Identify', 'Describe', 'Explain', 'Compare'].map(v => ({ title: v, text: CED.taskVerbs[v] })),
      footer: `Course and Exam Description, p. ${CED.taskVerbs.page}`,
      notes: { keys: ['Identify names', 'Describe gives details', 'Explain says how or why'], ask: 'Which verb asks for the most?' }
    }, 1.5, 'The task verbs.', 'Match verb to job.');
  } else {
    const names = Object.fromEntries(CED.skills.map(s => [s.code, s.name]));
    add({
      phase: 'tests', kind: 'grid', eyebrow, title: 'What the questions test',
      cards: CED.multipleChoiceSkills.rows.filter(r => r.skill !== '6').map(r => ({ title: `Skill ${r.skill}: ${names[r.skill]}`, text: shownSkillText(r).split('. ')[0] + '.' })),
      footer: `Course and Exam Description, p. ${CED.multipleChoiceSkills.page}`,
      notes: { keys: ['Five skills tested', 'Argumentation is not tested here'], land: CED.multipleChoiceSkills.rows.map(shownSkillText) }
    }, 1.5, 'What is tested.', 'Name the skills.');
  }

  if (page.routine) {
    add({
      phase: 'routine', kind: 'process', eyebrow, title: page.routine.title,
      steps: page.routine.steps.map(s => ({ label: s.label, text: s.text })),
      footer: 'Ask all four before reading the choices',
      notes: { keys: page.routine.steps.map(s => s.label), ask: 'Which of the four questions rules out the most choices?' }
    }, 2, 'The stimulus routine.', 'Rehearse the four questions.');
  }

  (page.moves || []).forEach((id, n, all) => {
    const m = MOVES[id];
    const name = moveName(page, m);
    add({
      phase: `move-${id}`, kind: 'process', eyebrow: `The moves · ${n + 1} of ${all.length}`,
      title: name, subtitle: strip(m.what),
      steps: m.steps.slice(0, 4).map((s, k) => ({ label: `Step ${k + 1}`, text: strip(s) })),
      footer: strip(m.onTheExam),
      notes: {
        keys: [`${name}: ${m.steps.length} steps`, 'Same words as the Writing Move box'],
        avoid: m.avoid.map(strip).join(' ')
      }
    }, 2, name, 'Walk the steps.');
  });

  add({
    phase: 'clock', kind: 'grid', eyebrow, title: `On the clock: ${page.clock.total}`,
    cards: page.clock.steps.map(s => ({ title: s.time, text: s.text })),
    footer: page.clock.note,
    notes: { keys: [page.clock.total.split(',')[0], 'Watch the clock at each step'] }
  }, 1.5, 'The time plan.', 'Copy the plan.');

  (page.models || []).forEach((model, n) => {
    add({
      phase: `model-${n + 1}`, kind: 'question', eyebrow: `Weak and strong · ${model.title}`,
      title: model.prompt, subtitle: model.source || '',
      notes: { keys: ['Practice prompt, never graded', 'Read it twice'], ask: 'What would a strong answer have to do?' }
    }, 1, model.title, 'Read the prompt.');
    model.parts.forEach((p, k) => {
      add({
        phase: `model-${n + 1}-${k + 1}`, kind: 'grid', eyebrow: `Weak and strong · ${model.title}`,
        title: p.part || model.title,
        cards: [{ title: 'Falls short', text: p.weak }, { title: 'Works', text: p.strong }],
        footer: 'Decide what the weaker one is missing before reading why',
        notes: { keys: ['Students judge before you explain', 'Then read the Why'], story: p.why, ask: 'What is the weaker answer missing?' }
      }, 2, `${model.title}${p.part ? ` ${p.part.slice(0, 3)}` : ''}`, 'Judge weak against strong.');
    });
  });

  if (page.example) {
    const ex = page.example;
    add({
      phase: 'stimulus', kind: 'question', eyebrow: `Worked question · ${page.short}`,
      title: 'Read the source first', subtitle: exampleSource(ex),
      footer: 'Practice passage written for this guide',
      notes: { keys: ['Who, when, what process, so what', 'Practice passage, not a real historian'], ask: 'What process does this source show?' }
    }, 1, 'The stimulus.', 'Ask the four questions.');
    add({
      phase: 'example', kind: 'grid', eyebrow: `Worked question · ${page.short}`, title: ex.stem,
      cards: ex.choices.map(c => ({ title: c.letter, text: c.text })),
      footer: 'Practice passage written for this guide',
      notes: { keys: ['Predict before the choices', 'Cross out by time, place, process'], story: ex.stimulus, ask: 'Which choices are true but wrong here?' }
    }, 2, 'The worked question.', 'Choose and justify.');
    add({
      phase: 'reveal', kind: 'grid', eyebrow: `Worked question · ${page.short}`, title: 'Why three true choices are wrong',
      cards: ex.choices.map(c => ({ title: c.best ? `${c.letter} · best answer` : c.letter, text: c.note })),
      footer: ex.takeaway,
      notes: { keys: ['Three of four are true', 'Each fails on time, place, or process'], story: ex.takeaway }
    }, 1.5, 'The reveal.', 'Name each wrong choice’s flaw.');
  }

  add({
    phase: 'mistakes', kind: 'grid', eyebrow, title: 'Common mistakes',
    cards: page.mistakes.map((m, k) => ({ title: `Mistake ${k + 1}`, text: m })),
    notes: { keys: ['Ask which one they make'], ask: 'Which of these have you done?' }
  }, 1, 'Mistakes to avoid.', 'Pick their own.');

  add({
    phase: 'close', kind: 'question', eyebrow, title: 'Everything on these slides is on the guide page',
    subtitle: `BeHistorical · The AP Exam Guide · ${page.label}. Real scored samples are linked from the College Board at the bottom of that page.`,
    notes: { keys: ['Send students to the guide page', 'College Board samples are linked there'] }
  }, 0.5, 'Hand off to the guide.', 'Open the guide.');

  return S;
}

function clock(min) {
  const s = Math.round(min * 60);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** The window.BEHISTORICAL_TEACHING object for one page's deck. */
function buildDeck(page, hub) {
  const entries = slidesFor(page);
  let t = 0;
  const flow = entries.map((e, n) => {
    const range = e.slide.phase === 'preflight' ? 'Before class' : `${clock(t)}-${clock(t + e.minutes)}`;
    if (e.slide.phase !== 'preflight') t += e.minutes;
    return { id: e.slide.phase, label: e.teacher, range, minutes: e.minutes, teacher: e.teacher, students: e.students, slide: n + 1 };
  });
  const files = deckFiles(page);
  return {
    meta: {
      topic: `AP Guide: ${page.short}`,
      minutes: Math.round(t),
      title: page.label,
      subtitle: page.deck,
      essentialQuestion: page.deck,
      apFocus: `The AP Exam Guide · ${page.short}`,
      endTarget: `Students can say how the ${page.short} is read and work one on the clock.`
    },
    priorities: {
      must: [
        page.rubric || page.id === 'short-answer'
          ? 'Every rubric row, in the College Board’s words, with its points.'
          : 'What the multiple-choice questions test, and the four questions to ask a stimulus.',
        'The time plan, step by step.',
        page.models ? 'At least one weak and strong pair, with students judging first.' : 'The worked question, with students choosing before the reveal.'
      ],
      should: ['Point students to the guide page, which has every slide in full.'],
      could: ['Open the College Board’s scored samples from the bottom of the guide page.']
    },
    flow,
    quickLaunch: [
      { label: 'Student guide page', url: `../${page.outputFile}` },
      { label: 'Guide home', url: `../${hub.outputFile}` }
    ],
    projection: {
      storageKey: `behistorical-ap-guide-${page.id}-slide`,
      title: page.label,
      file: `${files.html}?mode=project`
    },
    slides: entries.map(e => e.slide)
  };
}

function renderDeckData(page, hub) {
  const T = buildDeck(page, hub);
  return (
    `// GENERATED by scripts/build-ap-guide.js from scripts/lib/ap-guide-content/${page.id}.js,\n` +
    `// scripts/lib/ced-source/free-response.js and scripts/lib/writing-moves.js.\n` +
    `// Do not hand-edit: edit those and run npm run build:ap-guide.\n` +
    `window.BEHISTORICAL_TEACHING = ${JSON.stringify(T, null, 2)};\n`
  );
}

function renderDeckPage(page) {
  const T = buildDeck(page, { outputFile: '' });
  const files = deckFiles(page);
  const fill = { TITLE: page.label, SHORT: page.short, MINUTES: String(T.meta.minutes), GUIDE_HREF: `../${page.outputFile}`, ID: page.id, DATA: files.data };
  return SHELL.replace(/\{\{([A-Z_]+)\}\}/g, (_, k) => {
    if (!(k in fill)) throw new Error(`deck shell placeholder {{${k}}} has no value`);
    return String(fill[k]).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  });
}

module.exports = { deckFiles, buildDeck, renderDeckData, renderDeckPage };
