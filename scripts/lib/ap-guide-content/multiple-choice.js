'use strict';

/**
 * The AP Exam Guide, stimulus-based multiple choice.
 *
 * See short-answer.js for what belongs in these modules and what does not.
 * This page has no rubric. Its "how it is read" section is the CED's own list
 * of what multiple-choice questions assess (free-response.js
 * `multipleChoiceSkills`, p. 199).
 *
 * It carries ONE worked example, on the short-answer page's practice passage,
 * which is labeled on both pages as written for this guide. A bank of practice
 * questions is deliberately left out (plan of 2026-12-01): that would be an
 * assessment, and assessments live in AndersonLogic-OS, never here. The
 * example's stem is checked against every graded prompt by
 * scripts/test/ap-guide.test.js, and on 2026-12-01 against the Era 2 exam and
 * the Unit 3 quiz by hand.
 */

module.exports = {
  id: 'multiple-choice',
  outputFile: 'ap-guide/multiple-choice.html',
  cedSection: 'multipleChoice',
  overviewPart: 'Multiple-choice questions',
  label: 'Stimulus-Based Multiple Choice',
  short: 'MCQ',
  docTitle: 'Stimulus-Based Multiple Choice · The AP Exam Guide · BeHistorical',
  titleHtml: 'Stimulus-Based <em>Multiple</em> Choice',
  deck: 'Every question starts from a source. Read the source line first, ask what process it shows, and decide what you expect before you look at the choices.',
  blurb: 'Fifty-five questions in sets of three or four, each set built on a source: a text, an image, a map, or a chart.',

  intro: [
    'Every multiple-choice question on this exam is attached to a source, called a stimulus. The sets usually run three or four questions per source, and at least one set pairs two texts. The questions ask about the source itself and about the history around it.',
    'Many wrong choices are not false. They are true statements from the wrong time, the wrong place, or the wrong process. Your job is to find the one that fits this source and this question.'
  ],

  routine: {
    title: 'The four questions to ask a stimulus',
    steps: [
      { label: 'Who and what', text: 'Read the source line first: who made it, and what kind of source is it? A law, a letter, a cartoon, a historian’s argument?' },
      { label: 'When and where', text: 'Place it in the course. Which unit, which region? That rules out most wrong choices before you read them.' },
      { label: 'What process', text: 'Name the big development it shows: trade, state building, a revolution, industrialization, resistance. Questions are about processes more than details.' },
      { label: 'So what', text: 'Ask why the source was made and what it would be evidence for. Many questions ask exactly that.' }
    ]
  },

  clock: {
    total: '55 minutes for 55 questions',
    note: 'About a minute a question, and about four minutes a set. Do not let one hard question take three.',
    steps: [
      { time: '1 min a set', text: 'Read the source line and the source once, well, asking the four questions above. Do not reread it for every question.' },
      { time: '40 sec a question', text: 'Read the stem and predict the kind of answer. Cross out choices from the wrong time, the wrong place, or the wrong process, then choose the one that fits both the source and the stem.' },
      { time: 'Stuck?', text: 'Never leave a question blank. Choose your best remaining option, mark it, and move on. Come back if time is left.' }
    ]
  },

  example: {
    title: 'One worked question',
    stimulus: 'The practice passage from the short-answer page, written for this guide (not by a real historian):',
    // The passage itself is read from short-answer.js, so the two pages can
    // never show different versions of it.
    sourceFrom: 'short-answer',
    stem: 'Which of the following would best support the argument in the passage?',
    choices: [
      { letter: 'A', text: 'The spread of Buddhism from Korea to Japan in the 500s C.E.', note: 'True, and about Japan, but more than a thousand years before the Meiji era, and about religion rather than industry. Wrong time and wrong process.' },
      { letter: 'B', text: 'The Meiji government’s hiring of foreign engineers and teachers to train Japanese workers in the 1870s and 1880s', note: 'Right time, right place, and the government itself driving industrial change. This one fits the source and the stem.', best: true },
      { letter: 'C', text: 'British factory owners’ use of steam-powered textile machines in the late 1700s', note: 'About industrialization, but in Britain and almost a century earlier. Wrong place and time.' },
      { letter: 'D', text: 'The growth of privately founded cotton-spinning companies, such as the Osaka Spinning Company (1882), into one of Japan’s leading industries by the 1890s', note: 'Right time and place, but it shows private investors, not the government, building a leading industry, so it cuts against the argument instead of supporting it. Wrong for this stem.' }
    ],
    takeaway: 'All four choices are true statements. Each wrong one fails on time, place, process, or what it shows, which is exactly what the four questions train you to check.'
  },

  mistakes: [
    'Reading the choices before the source line. The source line tells you when and where.',
    'Choosing a true statement that does not answer this question.',
    'Rereading the whole passage for every question in a set. Read it well once, with the four questions.',
    'Spending three minutes on one question when the set has four.'
  ],

  samplesNote: 'The College Board does not publish past multiple-choice sections the way it publishes free-response questions. Its official sample questions are in the Course and Exam Description, and AP Classroom’s Progress Checks are the closest practice.',
  samples: 'ced',

  videos: []
};
