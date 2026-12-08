'use strict';

/**
 * The College Board's own words for Unit 7, copied from the CED itself.
 *
 * Source: AP World History: Modern Course and Exam Description, effective
 * Fall 2026, Course Framework V.1, pages 125 to 138 (the November 2026
 * revision of the PDF, "v2", modified 2026-11-09):
 * https://apcentral.collegeboard.org/media/pdf/ap-world-history-modern-course-and-exam-description-effective-fall-2026.pdf
 * Transcribed 2026-12-08 from the PDF, not from any file in this repository.
 * The PDF's text layer stores some spaces as a control character, so they
 * read as missing ("Theolder,land-basedOttoman"); those spaces were restored
 * by reading the page, and nothing else was changed. Em dashes and curly
 * quotation marks are kept as the CED prints them. Square bullets inside a
 * skill or an activity are written as ▪, as in unit-5.js.
 *
 * Each topic's reasoning process comes from the Unit at a Glance table
 * (pp. 127 to 128); everything else comes from the topic's own page.
 *
 * THIS FILE IS WHERE A UNIT 7 STORY STARTS. Not the lesson data, not a story
 * map, not UNIT-7-DEEP-AUDIT.md and not memory: every one of those is a copy.
 * When a copy disagrees with this file, the copy is wrong.
 * scripts/test/ced-source.test.js fails the push when the lesson data, the
 * story map or a story draft drifts from it.
 *
 * Edit this file only to match a new CED, and say which edition in the
 * header. Never edit it to match the course.
 *
 * Illustrative examples are optional. The CED says they "are provided as
 * additional resources, should teachers choose to use them ... and do not in
 * any way constitute additional, preferred, or required information.
 * Historical development statements comprise the knowledge required to
 * demonstrate mastery of the learning objective." (The CED's guide to reading
 * a topic page; scripts/lib/ced-source/unit-3.js cites the same passage.)
 * `illustrativeExamples` keeps the CED's heading for each group.
 *
 * Things printed in the CED that are recorded here rather than silently
 * corrected, because this file copies the CED and does not edit it:
 *   - The ECN thematic focus is printed "Economics Systems" (p. 133), as in
 *     Units 5 and 6.
 *   - KC-6.2.IV.A.ii (p. 136) is printed "including fascism and communism to
 *     mobilize", with no comma after "communism".
 *   - KC-6.2.I, KC-6.2.I.A and KC-6.2.II.D are printed on the 7.1 page and
 *     again, with the same wording, as Review Key Concepts on the 7.9 page.
 */

const SKILL_2C = { code: '2.C', name: 'Sourcing and Situation', text: 'Explain the significance of a source’s point of view, purpose, historical situation, and/or audience, including how these might limit the use(s) of a source.' };
const KC_6_2_I = 'The West dominated the global political order at the beginning of the 20th century, but both land-based and maritime empires gave way to new states by the century’s end.';
const KC_6_2_I_A = 'The older, land-based Ottoman, Russian, and Qing empires collapsed due to a combination of internal and external factors. These changes in Russia eventually led to communist revolution.';
const KC_6_2_II_D = 'States around the world challenged the existing political and social order, including the Mexican Revolution that arose as a result of political crisis.';

module.exports = {
  edition: 'AP World History: Modern CED, effective Fall 2026',
  url: 'https://apcentral.collegeboard.org/media/pdf/ap-world-history-modern-course-and-exam-description-effective-fall-2026.pdf',
  unit: '7',
  title: 'Global Conflict',
  period: 'c. 1900 to the present',
  examWeighting: '8–10%',
  classPeriods: '~9–12',
  topics: {
    '7.1': {
      title: 'Shifting Power After 1900',
      page: 130,
      reasoningProcess: 'Continuity and Change',
      suggestedSkill: { code: '4.B', name: 'Contextualization', text: 'Explain how a specific historical development or process is situated within a broader historical context.' },
      thematicFocus: 'Governance (GOV)',
      learningObjectives: [
        { code: 'Unit 7: Learning Objective A', theme: 'Governance (GOV)', text: 'Explain how internal and external factors contributed to change in various states after 1900.' }
      ],
      keyConcepts: [
        { lo: 'A', code: 'KC-6.2.I', text: KC_6_2_I },
        { lo: 'A', code: 'KC-6.2.I.A', text: KC_6_2_I_A },
        { lo: 'A', code: 'KC-6.2.II.D', text: KC_6_2_II_D }
      ],
      illustrativeExamples: {}
    },
    '7.2': {
      title: 'Causes of World War I',
      page: 131,
      reasoningProcess: 'Causation',
      suggestedSkill: { code: '1.B', name: 'Developments and Processes', text: 'Explain a historical concept, development, or process.' },
      thematicFocus: 'Governance (GOV)',
      learningObjectives: [
        { code: 'Unit 7: Learning Objective B', theme: 'Governance (GOV)', text: 'Explain the causes and consequences of World War I.' }
      ],
      keyConcepts: [
        { lo: 'B', code: 'KC-6.2.IV.B.i', text: 'The causes of World War I included imperialist expansion and competition for resources. In addition, territorial and regional conflicts combined with a flawed alliance system and intense nationalism to escalate the tensions into global conflict.' }
      ],
      illustrativeExamples: {}
    },
    '7.3': {
      title: 'Conducting World War I',
      page: 132,
      reasoningProcess: 'Continuity and Change',
      suggestedSkill: { code: '3.B', name: 'Claims and Evidence in Sources', text: 'Identify the evidence used in a source to support an argument.' },
      thematicFocus: 'Technology and Innovation (TEC)',
      learningObjectives: [
        { code: 'Unit 7: Learning Objective C', theme: 'Technology and Innovation (TEC)', text: 'Explain how governments used a variety of methods to conduct war.' }
      ],
      keyConcepts: [
        { lo: 'C', code: 'KC-6.2.IV.A.i', text: 'World War I was the first total war. Governments used a variety of strategies, including political propaganda, art, media, and intensified forms of nationalism, to mobilize populations (both in the home countries and the colonies) for the purpose of waging war.' },
        { lo: 'C', code: 'KC-6.1.III.C.i', text: 'New military technology led to increased levels of wartime casualties.' }
      ],
      illustrativeExamples: {}
    },
    '7.4': {
      title: 'Economy in the Interwar Period',
      page: 133,
      reasoningProcess: 'Comparison',
      suggestedSkill: SKILL_2C,
      thematicFocus: 'Economics Systems (ECN)',
      learningObjectives: [
        { code: 'Unit 7: Learning Objective D', theme: 'Economics Systems (ECN)', text: 'Explain how different governments responded to economic crisis after 1900.' }
      ],
      keyConcepts: [
        { lo: 'D', code: 'KC-6.3.I.B', text: 'Following World War I and the onset of the Great Depression, governments began to take a more active role in economic life.' },
        { lo: 'D', code: 'KC-6.3.I.A.i', text: 'In the Soviet Union, the government controlled the national economy through the Five Year Plans, often implementing repressive policies, with negative repercussions for the population.' }
      ],
      illustrativeExamples: {
        'Government intervention in the economy': ['The New Deal', 'The fascist corporatist economy', 'Governments with strong popular support in Brazil and Mexico']
      },
      // p. 129, Activity 1. Optional, like everything on that page.
      sampleActivity: 'Shared Inquiry: Assign extended excerpts of Lázaro Cárdenas’s “Speech to the Nation” (1938) and Joseph Stalin’s “Industrialization of the Country and the Right Deviation in the C.P.S.U.(B.)” (1928) before class. In small groups, ask students to reread the documents and discuss the following questions: ▪ What is each author’s purpose and audience? ▪ How are they similar and different? ▪ Discuss the changes and continuities associated with the Mexican and Russian revolutions (Topic 7.1). How does the historical situation in each country help you understand the similarities and differences? ▪ Discuss the economic changes that you studied in Units 5 and 6. How does this help you understand the historical significance of each author’s point of view? Support your response with examples.'
    },
    '7.5': {
      title: 'Unresolved Tensions After World War I',
      page: 134,
      reasoningProcess: 'Continuity and Change',
      suggestedSkill: SKILL_2C,
      thematicFocus: 'Governance (GOV)',
      learningObjectives: [
        { code: 'Unit 7: Learning Objective E', theme: 'Governance (GOV)', text: 'Explain the continuities and changes in territorial holdings from 1900 to the present.' }
      ],
      keyConcepts: [
        { lo: 'E', code: 'KC-6.2.I.B', text: 'Between the two world wars, Western and Japanese imperial states predominantly maintained control over colonial holdings; in some cases, they gained additional territories through conquest or treaty settlement and in other cases faced anti-imperial resistance.' }
      ],
      illustrativeExamples: {
        'Territorial gains': ['Transfer of former German colonies to Great Britain and France under the system of League of Nations mandates', 'Manchukuo/Greater East Asia Co-Prosperity Sphere'],
        'Anti-imperial resistance': ['Indian National Congress', 'West African resistance (strikes/congresses) to French rule']
      },
      // p. 129, Activity 2. Optional.
      sampleActivity: 'Quickwrite: Assign a short excerpt from Georges Clemenceau’s “Letter of Reply to the Objections of the German Peace Delegation” (May 1919). Ask students to review their notes from Topic 7.2 and respond to the following prompt in a paragraph: Based on what you learned about the causes of World War I, what are the weaknesses in Clemenceau’s argument?'
    },
    '7.6': {
      title: 'Causes of World War II',
      page: 135,
      reasoningProcess: 'Causation',
      suggestedSkill: SKILL_2C,
      thematicFocus: 'Governance (GOV)',
      learningObjectives: [
        { code: 'Unit 7: Learning Objective F', theme: 'Governance (GOV)', text: 'Explain the causes and consequences of World War II.' }
      ],
      keyConcepts: [
        { lo: 'F', code: 'KC-6.2.IV.B.ii', text: 'The causes of World War II included the unsustainable peace settlement after World War I, the global economic crisis engendered by the Great Depression, continued imperialist aspirations, and especially the rise to power of fascist and totalitarian regimes that resulted in the aggressive militarism of Nazi Germany under Adolf Hitler.' }
      ],
      illustrativeExamples: {}
    },
    '7.7': {
      title: 'Conducting World War II',
      page: 136,
      reasoningProcess: 'Comparison',
      suggestedSkill: { code: '3.D', name: 'Claims and Evidence in Sources', text: 'Explain how claims or evidence support, modify, or refute a source’s argument.' },
      thematicFocus: 'Governance (GOV)',
      learningObjectives: [
        { code: 'Unit 7: Learning Objective G', theme: 'Governance (GOV)', text: 'Explain similarities and differences in how governments used a variety of methods to conduct war.' }
      ],
      keyConcepts: [
        { lo: 'G', code: 'KC-6.2.IV.A.ii', text: 'World War II was a total war. Governments used a variety of strategies, including political propaganda, art, media, and intensified forms of nationalism, to mobilize populations (both in the home countries and the colonies or former colonies) for the purpose of waging war. Governments used ideologies, including fascism and communism to mobilize all of their state’s resources for war and, in the case of totalitarian states, to repress basic freedoms and dominate many aspects of daily life during the course of the conflicts and beyond.' },
        { lo: 'G', code: 'KC-6.1.III.C.ii', text: 'New military technology and new tactics, including the atomic bomb, fire-bombing, and the waging of “total war” led to increased levels of wartime casualties.' }
      ],
      illustrativeExamples: {
        'Western democracies mobilizing for war': ['Great Britain under Winston Churchill', 'United States under Franklin Roosevelt'],
        'Totalitarian states mobilizing for war': ['Germany under Adolf Hitler', 'USSR under Joseph Stalin']
      },
      // p. 129, Activity 3. Optional.
      sampleActivity: 'Socratic Seminar: Ask students to read and annotate “The Century of Total War” section of “War and the Environment” by Richard P. Tucker (available on World History Connected) before class. Facilitate a student discussion of the following questions: ▪ What is the author’s argument? ▪ What evidence does he use to support his argument? ▪ Is there additional evidence from before or during this time period that would support or refute the author’s argument? ▪ Do you agree with the author’s argument? Why or why not?'
    },
    '7.8': {
      title: 'Mass Atrocities After 1900',
      page: 137,
      reasoningProcess: 'Causation',
      suggestedSkill: { code: '5.B', name: 'Making Connections', text: 'Explain how a historical development or process relates to another historical development or process.' },
      thematicFocus: 'Social Interactions and Organization (SIO)',
      learningObjectives: [
        { code: 'Unit 7: Learning Objective H', theme: 'Social Interactions and Organization (SIO)', text: 'Explain the various causes and consequences of mass atrocities in the period from 1900 to the present.' }
      ],
      keyConcepts: [
        { lo: 'H', code: 'KC-6.2.III.C', text: 'The rise of extremist groups in power led to the attempted destruction of specific populations, notably the Nazi killing of the Jews in the Holocaust during World War II, and to other atrocities, acts of genocide, or ethnic violence.' }
      ],
      illustrativeExamples: {
        'Genocide, ethnic violence, or attempted destruction of specific populations': ['Armenians in the Ottoman Empire during and after World War I', 'Cambodia during the late 1970s', 'Tutsi in Rwanda in the 1990s', 'Ukraine in the Soviet Union in the 1920s and 1930s']
      }
    },
    '7.9': {
      title: 'Causation in Global Conflict',
      page: 138,
      reasoningProcess: 'Causation',
      suggestedSkill: { code: '6.D', name: 'Argumentation', text: 'Corroborate, qualify, or modify an argument using diverse and alternative evidence in order to develop a complex argument. This argument might: ▪ Explain nuance of an issue by analyzing multiple variables. ▪ Explain relevant and insightful connections within and across periods. ▪ Explain the relative historical significance of a source’s credibility and limitations. ▪ Explain how or why a historical claim or argument is or is not effective.' },
      thematicFocus: null,
      learningObjectives: [
        { code: 'Unit 7: Learning Objective I', theme: null, text: 'Explain the relative significance of the causes of global conflict in the period 1900 to the present.' }
      ],
      // The 7.9 page lists these as "Review: Unit 7 Key Concepts".
      keyConcepts: [
        { lo: 'I', code: 'KC-6.1', text: 'Rapid advances in science and technology altered the understanding of the universe and the natural world and led to advances in communication, transportation, industry, agriculture, and medicine.' },
        { lo: 'I', code: 'KC-6.2', text: 'Peoples and states around the world challenged the existing political and social order in varying ways, leading to unprecedented worldwide conflicts.' },
        { lo: 'I', code: 'KC-6.2.I', text: KC_6_2_I },
        { lo: 'I', code: 'KC-6.2.I.A', text: KC_6_2_I_A },
        { lo: 'I', code: 'KC-6.2.II.D', text: KC_6_2_II_D }
      ],
      illustrativeExamples: {}
    }
  }
};
