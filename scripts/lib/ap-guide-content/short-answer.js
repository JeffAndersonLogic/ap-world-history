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
      source: 'The Mongol conquests were destructive, but once the empire was in place, it made long-distance travel across Eurasia safer than it had been for centuries. Mongol rulers protected merchants, kept up relay stations for official messengers, and moved skilled artisans from one part of their empire to another. In this way, an empire built by violence became a channel for the exchange of goods, ideas, and technologies.',
      parts: [
        {
          part: '(a) Describe the historian’s argument in the passage.',
          weak: 'The historian talks about the Mongols and trade.',
          strong: 'The historian argues that even though the Mongols conquered with great violence, their empire then made travel across Eurasia safer, which let goods, ideas, and technologies spread between regions.',
          why: 'The verb is describe, so the answer has to give the argument’s important details, not its topic. The weaker one names the topic. The stronger one states the claim, both halves of it, in the student’s own words.'
        },
        {
          part: '(b) Explain how one piece of historical evidence not in the passage supports the historian’s argument.',
          weak: 'Marco Polo went to China.',
          strong: 'Marco Polo, a merchant from Venice, traveled across Asia to the court of Kublai Khan in China in the late 1200s. He could make that long journey because Mongol rulers controlled most of the lands along his route, which supports the historian’s claim that Mongol rule made long-distance travel safer.',
          why: 'Explain needs the how or why. The weaker one drops a name with no description and never connects it to the argument. The stronger one describes the evidence, then says exactly which part of the claim it supports.'
        },
        {
          part: '(c) Explain one way that historical evidence could be used to challenge the historian’s argument.',
          weak: 'The Mongols were very violent.',
          strong: 'In 1258 Mongol armies sacked Baghdad, the Abbasid capital and a leading center of Islamic learning, and killed tens of thousands of its people. That challenges the argument, because the conquest did not just come before the exchange; in places like Baghdad it killed scholars and destroyed libraries that ideas would have traveled from.',
          why: 'The passage already admits the conquests were destructive, so repeating that does not challenge anything. The stronger one uses a specific event and explains why it cuts against the claim that the empire became a channel for ideas.'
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
