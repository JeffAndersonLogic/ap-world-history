'use strict';

/**
 * The AP Exam Guide, the document-based question.
 *
 * See short-answer.js for what belongs in these modules and what does not.
 * The rubric rows are rendered from free-response.js `dbqRubric`; each row's
 * "Learn the move" link is found through writing-moves.js `ced.rows`, so a row
 * is never paired with a move by hand here.
 *
 * The models use one practice prompt and documents that are DESCRIBED, never
 * quoted: no real document is invented, and no student reads a sentence on this
 * page as something a real person wrote. A full seven-document practice set is
 * deliberately left out (plan of 2026-12-01): that is class and AP Classroom
 * work, with its own sourcing and copyright checks.
 */

module.exports = {
  id: 'document-based',
  outputFile: 'ap-guide/document-based.html',
  cedSection: 'documentBased',
  overviewPart: 'Document-based',
  rubric: 'dbqRubric',
  rubricPrefix: 'dbq',
  label: 'The Document-Based Question',
  short: 'DBQ',
  docTitle: 'The Document-Based Question · The AP Exam Guide · BeHistorical',
  titleHtml: 'The Document-<em>Based</em> Question',
  deck: 'Seven documents, one argument. The documents are your evidence, not your outline: you decide what you are proving, then make them prove it.',
  blurb: 'One essay built from seven documents. It is worth more than any other single question on the exam, and it has a 15-minute reading period built in.',

  intro: [
    'The document-based question gives you a prompt and seven documents: letters, laws, images, charts, accounts. You write one argument that answers the prompt, using the documents as evidence and adding at least one piece of evidence of your own.',
    'Students lose ground on this essay in two predictable ways: summarizing the documents one by one instead of arguing, and naming who wrote a document without explaining why that matters. The moves below fix both.'
  ],

  moves: ['thesis', 'contextualization', 'document-evidence', 'evidence-beyond', 'sourcing', 'reasoning', 'complexity'],

  clock: {
    total: '60 minutes, including a 15-minute reading period',
    note: 'The reading period is for planning. A plan written then saves more time than it costs. The step times are suggestions; the total is the College Board’s.',
    steps: [
      { time: '2 min', text: 'Read the prompt. Circle the reasoning it asks for (causes, effects, comparison, change and continuity) and the dates and places it covers.' },
      { time: '10 min', text: 'Read every document. Beside each one, write a few words on what it says and one sourcing note: who made it, why, for whom, or in what situation.' },
      { time: '3 min', text: 'Sort the documents into two or three groups by the reason each one supports. Each group is a body paragraph. Draft your thesis from those reasons.' },
      { time: '8 min', text: 'Write contextualization and your thesis: what was happening before or around the prompt’s time, connected to the question, then your claim and reasons.' },
      { time: '30 min', text: 'Write one body paragraph per group. Describe each document in your own words, say how it supports your reason, and source at least two of them as you go. Add your evidence beyond the documents where it fits.' },
      { time: '7 min', text: 'Check: four or more documents used, two sourced, one piece of outside evidence, and a thesis that still matches what your paragraphs proved.' }
    ]
  },

  models: [
    {
      title: 'Thesis',
      prompt: 'Practice prompt: Evaluate the extent to which silver from the Americas transformed the global economy in the period 1500 to 1750.',
      parts: [
        {
          weak: 'Silver from the Americas transformed the global economy in many ways from 1500 to 1750.',
          strong: 'Silver from the Americas transformed the global economy to a great extent, because it gave merchants in the Americas, Europe, and Asia one currency they all accepted, and because China’s demand for it tied those three regions into a single trade that crossed both the Atlantic and the Pacific. However, the silver mostly paid for Asian goods, so older Asian centers of production stayed at the heart of the trade.',
          why: 'The weaker one repeats the prompt. The stronger one answers “to what extent” (to a great extent) and gives two reasons a reader can follow through the essay. Its last sentence admits a limit to the claim. That limit is a start toward complex understanding, but it only counts if the essay explains it with evidence.'
        }
      ]
    },
    {
      title: 'Contextualization',
      prompt: 'Same practice prompt.',
      parts: [
        {
          weak: 'Throughout history, people have always traded with each other.',
          strong: 'Before 1500, the busiest trade networks, the Indian Ocean routes and the Silk Roads, connected Asia, Africa, and Europe but not the Americas. After 1492, Spain conquered the Aztec and Inca empires and took control of rich silver deposits in Mexico and the Andes. At the same time, Ming China was shifting more of its taxes to payment in silver, which raised demand for the metal. Together, these developments set the stage for silver to move around the whole globe.',
          why: 'The weaker one could open any essay ever written. The stronger one describes specific developments before and during the prompt’s period and ends by connecting them to the question.'
        }
      ]
    },
    {
      title: 'Using a document as evidence',
      prompt: 'Suppose Document 5 is a report from a Chinese official in the late 1500s, worried that the empire’s taxes are now paid in silver that Chinese merchants bring home from Manila, where Spanish ships unload it from the Americas. (A described document, for practice. No real report is quoted here.)',
      parts: [
        {
          weak: 'Document 5 says that silver comes from Manila.',
          strong: 'In Document 5, a Chinese official worries that the empire now depends on silver from the Americas, traded through Manila, to pay its taxes. That supports my claim that American silver transformed economies far from the mines, because even China’s own government came to rely on it.',
          why: 'The weaker one repeats the document and stops, so a reader cannot tell what it proves. The stronger one describes what the document says in the student’s own words and then says which part of the argument it supports. The rubric’s higher level asks for that with at least four documents.'
        }
      ]
    },
    {
      title: 'Sourcing',
      prompt: 'Suppose Document 3 is a letter from the owner of a silver mine in Spanish Peru to the king of Spain, asking for more Indigenous laborers under the mita, a labor system the Spanish adapted from the Inca that forced Indigenous villages to send workers to the mines. (A described document, for practice. No real letter is quoted here.)',
      parts: [
        {
          weak: 'Document 3 is biased because it was written by a mine owner.',
          strong: 'Because the writer owns a silver mine and is asking the king for more workers, he has strong reasons to present forced labor as necessary for the empire’s wealth and to leave out what the mita cost the people forced into it. That purpose is itself evidence for my claim: the request shows how much the global demand for silver drove Spanish colonial policy, reaching all the way to the villages forced to supply the mines.',
          why: '“Biased” names a problem and stops. The stronger one names the purpose specifically, explains how it shapes what the letter says and leaves out, and ties it back to the argument.'
        }
      ]
    }
  ],

  mistakes: [
    'Walking through the documents in order, one paragraph each. Group them by the reason they support.',
    'Quoting a document instead of describing it in your own words.',
    'Sourcing by labeling: “Document 2 is biased.” Say how and why the source’s situation matters to your argument.',
    'Using your contextualization again as your evidence beyond the documents. They need to be different.',
    'Forgetting to write a thesis because the documents felt like enough.'
  ],

  samplesNote: 'The document-based question’s rubric did not change for May 2027, so scored samples from 2025 and earlier are direct models.',

  videos: []
};
