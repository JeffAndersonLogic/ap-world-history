'use strict';

/**
 * The AP Exam Guide, the long essay question.
 *
 * See short-answer.js for what belongs in these modules and what does not.
 * The rubric rows are rendered from free-response.js `leqRubric`, and the CED's
 * own note that a response need not cover the whole period is shown from
 * `sections.longEssay.note`.
 */

module.exports = {
  id: 'long-essay',
  outputFile: 'ap-guide/long-essay.html',
  cedSection: 'longEssay',
  overviewPart: 'Long essay',
  rubric: 'leqRubric',
  rubricPrefix: 'leq',
  label: 'The Long Essay Question',
  short: 'LEQ',
  docTitle: 'The Long Essay Question · The AP Exam Guide · BeHistorical',
  titleHtml: 'The Long <em>Essay</em> Question',
  deck: 'No documents this time. The evidence is what you know, so the essay is won by choosing a few specific examples and making each one prove something.',
  blurb: 'One required essay, no documents. Your own evidence, organized by the historical reasoning the prompt asks for.',

  intro: [
    'The long essay question gives you a short introduction and a prompt, and nothing else. You write one argument, with your own evidence, organized by the reasoning the prompt asks for: causation, comparison, or continuity and change.',
    'The prompt covers about half the course’s time span, but you do not have to cover all of it. Choose the developments you know best, and go deep on a few rather than thin on many.'
  ],

  moves: ['thesis', 'contextualization', 'evidence-beyond', 'reasoning', 'complexity'],

  clock: {
    total: '40 minutes',
    note: 'Start writing by minute 8. A plan is worth having only if it leaves time to write.',
    steps: [
      { time: '3 min', text: 'Read the introduction and the prompt. Circle the reasoning (causes, effects, compare, change, continuity), the dates, and the places.' },
      { time: '4 min', text: 'List every specific piece of evidence you know for the prompt. Keep the strongest three or four and decide what each one proves. That is your line of reasoning.' },
      { time: '6 min', text: 'Write contextualization connected to the question, then your thesis: your claim and its reasons.' },
      { time: '22 min', text: 'Write one body paragraph per reason. In each, describe at least one specific piece of evidence and say how it shows the cause, the similarity or difference, or the change.' },
      { time: '5 min', text: 'Add or sharpen your complex point, then check the thesis still matches the paragraphs.' }
    ]
  },

  models: [
    {
      title: 'Thesis',
      prompt: 'Practice prompt: In the period 1450 to 1750, rulers of land-based empires governed large and diverse populations. Develop an argument that evaluates the extent to which these rulers used similar methods to keep power.',
      parts: [
        {
          weak: 'Rulers of land-based empires used many methods to keep power.',
          strong: 'Rulers of land-based empires used similar methods to a large extent, because most of them built armies and bureaucracies loyal to the ruler alone and used religion to make their rule seem legitimate; they differed most in how they treated religious diversity, since the Mughal emperor Akbar welcomed other faiths while the Safavid shahs imposed Shia Islam.',
          why: 'The weaker one restates the prompt. The stronger one takes a position on “to what extent,” gives two similarities to prove, and names a difference, which shows the comparison reasoning the prompt asks for.'
        }
      ]
    },
    {
      title: 'Evidence',
      prompt: 'Same practice prompt.',
      parts: [
        {
          weak: 'The Ottomans had a strong army.',
          strong: 'The Ottoman sultans used the devshirme, taking Christian boys from the Balkans, converting them to Islam, and training them as Janissary soldiers or government officials. Because these men owed everything to the sultan rather than to a noble family, they were meant to form an army and a bureaucracy loyal to the ruler alone, which is exactly the method my thesis says many empires shared.',
          why: 'The weaker one is a vague statement, not evidence. The stronger one describes a specific practice clearly enough that a reader knows exactly what it was, then says how it supports the claim.'
        }
      ]
    },
    {
      title: 'Complex understanding',
      prompt: 'Same practice prompt.',
      parts: [
        {
          weak: 'However, not all empires were exactly the same.',
          strong: 'Similar methods did not bring similar results. Akbar’s tolerance, including ending the tax on non-Muslims, helped a Muslim dynasty govern a mostly Hindu population, while the Safavids’ insistence on Shia Islam deepened their rivalry with the Sunni Ottomans. How a ruler used religion mattered as much as whether he used it.',
          why: 'A single “however” sentence is not complexity. The stronger one builds a real qualification into the argument, supports it with evidence from two empires, and says why it matters.'
        }
      ]
    }
  ],

  mistakes: [
    'Telling the story in order instead of arguing. Every paragraph should prove part of your thesis.',
    'Covering the whole period thinly. A few developments, explained well, beat a list.',
    'Naming evidence without describing it: “the Janissaries” is a name; what they were and why they mattered is evidence.',
    'Ignoring the reasoning in the prompt. A comparison prompt needs both cases.'
  ],

  samplesNote: 'For May 2027 the College Board reorganized this question: one required prompt with a short introduction, with the choice now inside the question. The rubric did not change, so scored samples from 2025 and earlier still show what each rubric row looks like when it is done well.',

  videos: []
};
