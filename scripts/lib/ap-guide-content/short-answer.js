'use strict';

/**
 * The AP Exam Guide, short-answer questions.
 *
 * Only what this page says that nothing else in the course says lives here: the
 * time plan, the practice prompt and its models, and the page's own mistakes.
 * The exam description, the timing, the scoring structure and the task verbs
 * come from scripts/lib/ced-source/free-response.js, and the moves come from
 * scripts/lib/writing-moves.js, both by reference. Never retype either here.
 *
 * The practice passage is written for this guide and says so on the page. It is
 * not by a real historian and must never be attributed to one. Its prompt is
 * practice only: scripts/test/ap-guide.test.js fails if it ever matches a
 * graded prompt, which is what keeps these models from becoming an answer key
 * (Jeff, 2026-10-19 and 2026-12-01).
 *
 * The private assessments in AndersonLogic-OS cannot be checked from this
 * public repository's tests, so check any new practice passage against them by
 * hand (docs/claude/ap-guide.md). Never describe their contents here: this
 * repository is public.
 */

module.exports = {
  id: 'short-answer',
  outputFile: 'ap-guide/short-answer.html',
  cedSection: 'shortAnswer',
  overviewPart: 'Short-answer questions',
  label: 'Short-Answer Questions',
  short: 'SAQ',
  docTitle: 'Short-Answer Questions · The AP Exam Guide · BeHistorical',
  titleHtml: 'Short-Answer <em>Questions</em>',
  deck: 'Three sources, three questions, three small parts each. The short-answer section rewards direct, specific answers more than long ones.',
  blurb: 'Three required questions, each built on a source. Every part, (a), (b) and (c), is read on its own.',

  intro: [
    'Each short-answer question gives you a source and three parts, (a), (b) and (c). Every part has its own verb, and a reader checks each part separately. A strong answer to one part cannot rescue a missing answer to another, and a weak part does not cost you the others.',
    'That makes this the most coachable section of the exam. You do not need an essay. You need three direct answers per question, each built around its verb and backed by one specific piece of evidence.',
    'Question 3 gives you a picture, a map, or a chart instead of writing. Read its title, labels, and dates first, and say what it shows changing or what it argues before you answer the parts.'
  ],

  moves: ['saq', 'secondary-source'],

  clock: {
    total: '40 minutes for all three questions',
    note: 'About 13 minutes a question. Watch the clock at each question, not just at the end.',
    steps: [
      { time: '2 min', text: 'Read the source line first: who made it, when, and where. For a historian, the date is when they wrote, not when the history happened. Then read the source and all three parts before you write anything.' },
      { time: '1 min', text: 'Circle the verb in each part (identify, describe, explain) and underline any limit, such as “one,” a date range, or “other than the one in the passage.”' },
      { time: '9 min', text: 'Write (a), (b) and (c) as three separate, labeled answers. Answer in your first sentence, add one specific piece of evidence, and for an explain part add the “because” sentence.' },
      { time: '1 min', text: 'Reread each part against its verb. Did a describe part give details? Did an explain part say how or why?' }
    ]
  },

  models: [
    {
      title: 'A historian’s argument',
      prompt: 'Practice passage, written for this guide (not by a real historian):',
      source: 'Japan’s rapid industrialization after 1868 was not simply the work of private businesses. The new Meiji government built the country’s first railroads and telegraph lines, sent officials abroad to study Western factories, schools, and armies, and opened state-run model factories, such as a silk mill at Tomioka, before selling many of them to private owners. A government determined to resist Western pressure made itself the engine, the main driving force, of Japan’s industrial growth.',
      parts: [
        {
          part: '(a) Describe the historian’s argument in the passage.',
          weak: 'The historian talks about Japan and factories.',
          strong: 'The historian argues that Japan industrialized quickly after 1868 mainly because the Meiji government led the effort, building railroads, studying Western technology, and opening model factories, so that Japan would be strong enough to resist Western pressure.',
          why: 'The verb is describe, so the answer has to give the argument’s important details, not its topic. The weaker one names the topic. The stronger one states the claim, what drove industrialization and why, in the student’s own words.'
        },
        {
          part: '(b) Explain how one piece of historical evidence not in the passage supports the historian’s argument.',
          weak: 'Japan hired foreigners.',
          strong: 'The Meiji government hired foreign engineers and teachers to train Japanese workers and help build railroads, factories, and schools, then replaced them with Japanese experts once they were trained. That supports the historian’s claim, because the government itself chose which Western skills Japan needed and paid to bring them in.',
          why: 'Explain needs the how or why. The weaker one is too vague to count as evidence and never connects to the argument. The stronger one describes the evidence, then says exactly which part of the claim it supports.'
        },
        {
          part: '(c) Explain one way that historical evidence could be used to challenge the historian’s argument.',
          weak: 'Not everything in Japan was done by the government.',
          strong: 'Japan’s biggest new industries, cotton spinning and silk reeling, were built mostly by private owners. Private investors founded the Osaka Spinning Company in 1882, and its large steam-powered mill succeeded where small government-backed spinning mills had struggled. That challenges the argument, because it suggests private businesses, not the government, drove much of Japan’s industrial growth.',
          why: 'The weaker one gestures at a challenge without any evidence. The stronger one uses a specific development and explains why it cuts against the claim that the government was the engine of growth.'
        }
      ]
    }
  ],

  mistakes: [
    'Writing one paragraph for all three parts. Label (a), (b) and (c) and keep them apart.',
    'Restating the source instead of answering the question about it.',
    'Using the passage’s own example when a part asks for evidence that is not in it.',
    'Spending half the section on the first question. Move on at about 13 minutes.'
  ],

  samplesNote: 'Released questions from 2025 and earlier were written for the older short-answer format, which let students choose between the last two questions. Each part is still scored the same way, so their scored samples are still good models of a part done well.',

  videos: []
};
