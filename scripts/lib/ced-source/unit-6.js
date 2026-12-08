'use strict';

/**
 * The College Board's own words for Unit 6, copied from the CED itself.
 *
 * Source: AP World History: Modern Course and Exam Description, effective
 * Fall 2026, Course Framework V.1, pages 111 to 124 (the November 2026
 * revision of the PDF, "v2", modified 2026-11-09):
 * https://apcentral.collegeboard.org/media/pdf/ap-world-history-modern-course-and-exam-description-effective-fall-2026.pdf
 * Transcribed 2026-12-08 from the PDF, not from any file in this repository.
 * The PDF's text layer drops the spaces between some words
 * ("conceptofthecivilizingmission"); those spaces were restored by reading
 * the page, and nothing else was changed. Em dashes and curly quotation marks
 * are kept as the CED prints them. Square bullets inside a skill or an
 * activity are written as ▪, as in unit-5.js.
 *
 * Each topic's reasoning process comes from the Unit at a Glance table
 * (pp. 113 to 114); everything else comes from the topic's own page.
 *
 * THIS FILE IS WHERE A UNIT 6 STORY STARTS. Not the lesson data, not a story
 * map, not UNIT-6-DEEP-AUDIT.md and not memory: every one of those is a copy.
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
 *   - On pp. 117 (6.2) and 120 (6.5) the skill-category label above skill
 *     4.B reads "Sourcing and Situation". Skill 4.B is a Contextualization
 *     skill (the label the same skill carries on 6.1, p. 116, and in the
 *     CED's skills table), so `name` here is Contextualization; the code and
 *     wording are as printed.
 *   - The Unit at a Glance table (p. 113) prints 6.4's skill as "2.B Explain
 *     the point of view, purpose, historical situation, and/or audience of a
 *     source might affect its interpretation." The topic page (p. 119) prints
 *     "2.B Explain the point of view, purpose, historical situation, and/or
 *     audience of a source." The topic page's wording is used.
 *   - The ECN thematic focus is printed "Economics Systems" (pp. 120, 122), as
 *     in Unit 5.
 *   - KC-5.4.II.B (p. 122) is printed "including enslavement Chinese and
 *     Indian indentured servitude", with no comma after "enslavement".
 *   - The 6.2 example (p. 117) is printed "to the Belgium government".
 *   - KC-5.1 and KC-5.3, reviewed on the 6.8 page, are also Unit 5 Key
 *     Concepts; unit-5.js holds the same wording.
 */

const SKILL_4B = { code: '4.B', name: 'Contextualization', text: 'Explain how a specific historical development or process is situated within a broader historical context.' };
const SKILL_5B = { code: '5.B', name: 'Making Connections', text: 'Explain how a historical development or process relates to another historical development or process.' };

module.exports = {
  edition: 'AP World History: Modern CED, effective Fall 2026',
  url: 'https://apcentral.collegeboard.org/media/pdf/ap-world-history-modern-course-and-exam-description-effective-fall-2026.pdf',
  unit: '6',
  title: 'Consequences of Industrialization',
  period: 'c. 1750 to c. 1900',
  examWeighting: '12–15%',
  classPeriods: '~12–15',
  topics: {
    '6.1': {
      title: 'Rationales for Imperialism from 1750 to 1900',
      page: 116,
      reasoningProcess: 'Causation',
      suggestedSkill: SKILL_4B,
      thematicFocus: 'Cultural Developments and Interactions (CDI)',
      learningObjectives: [
        { code: 'Unit 6: Learning Objective A', theme: 'Cultural Developments and Interactions (CDI)', text: 'Explain how ideologies contributed to the development of imperialism from 1750 to 1900.' }
      ],
      keyConcepts: [
        { lo: 'A', code: 'KC-5.2.III', text: 'A range of cultural, religious, and racial ideologies were used to justify imperialism, including Social Darwinism, nationalism, the concept of the civilizing mission, and the desire to religiously convert indigenous populations.' }
      ],
      illustrativeExamples: {}
    },
    '6.2': {
      title: 'State Expansion from 1750 to 1900',
      page: 117,
      reasoningProcess: 'Comparison',
      // Printed under the label "Sourcing and Situation"; see the header.
      suggestedSkill: SKILL_4B,
      thematicFocus: 'Governance (GOV)',
      learningObjectives: [
        { code: 'Unit 6: Learning Objective B', theme: 'Governance (GOV)', text: 'Compare processes by which state power shifted in various parts of the world from 1750 to 1900.' }
      ],
      keyConcepts: [
        { lo: 'B', code: 'KC-5.2.I.A', text: 'Some states with existing colonies strengthened their control over those colonies and in some cases assumed direct control over colonies previously held by non-state entities.' },
        { lo: 'B', code: 'KC-5.2.I.B', text: 'European states as well as the United States and Japan acquired territories throughout Asia and the Pacific, while Spanish and Portuguese influence declined.' },
        { lo: 'B', code: 'KC-5.2.I.C', text: 'Many European states used both warfare and diplomacy to expand their empires in Africa.' },
        { lo: 'B', code: 'KC-5.2.I.D', text: 'Europeans established settler colonies in some parts of their empires.' },
        { lo: 'B', code: 'KC-5.2.II.B', text: 'The United States, Russia, and Japan expanded their land holdings by conquering and settling neighboring territories.' }
      ],
      illustrativeExamples: {
        'Non-state to state colonial control': ['Shift from the private ownership of the Congo by King Leopold II to the Belgium government', 'Shift from the Dutch East India Company to Dutch government control in Indonesia and Southeast Asia'],
        'European states that expanded empires in Africa': ['Britain in West Africa', 'Belgium in the Congo', 'French in West Africa'],
        'Settler colonies established in empires': ['New Zealand']
      }
    },
    '6.3': {
      title: 'Indigenous Responses to State Expansion from 1750 to 1900',
      page: 118,
      reasoningProcess: 'Causation',
      suggestedSkill: { code: '2.C', name: 'Sourcing and Situation', text: 'Explain the significance of a source’s point of view, purpose, historical situation, and/or audience, including how these might limit the use(s) of a source.' },
      thematicFocus: 'Governance (GOV)',
      learningObjectives: [
        { code: 'Unit 6: Learning Objective C', theme: 'Governance (GOV)', text: 'Explain how and why internal and external factors have influenced the process of state building from 1750 to 1900.' }
      ],
      keyConcepts: [
        { lo: 'C', code: 'KC-5.3.III.D', text: 'Increasing questions about political authority and growing nationalism contributed to anticolonial movements.' },
        { lo: 'C', code: 'KC-5.2.II.C', text: 'Anti-imperial resistance took various forms, including direct resistance within empires and the creation of new states on the peripheries.' },
        { lo: 'C', code: 'KC-5.3.III.E', text: 'Increasing discontent with imperial rule led to rebellions, some of which were influenced by religious ideas.' }
      ],
      illustrativeExamples: {
        'Direct resistance': ['Túpac Amaru II’s rebellion in Peru', 'Samory Touré’s military battles in West Africa', 'Yaa Asantewaa War in West Africa', '1857 rebellion in India'],
        'New states': ['Establishment of independent states in the Balkans', 'Sokoto Caliphate in modern-day Nigeria', 'Cherokee Nation', 'Zulu Kingdom'],
        'Rebellions': ['Ghost Dance in the U.S.', 'Xhosa Cattle-Killing Movement in Southern Africa', 'Mahdist wars in Sudan']
      },
      // p. 115, Activity 1. Optional, like everything on that page.
      sampleActivity: 'Discussion Groups: Divide the class into groups of eight. Provide each group member with the documents from the 2009 AP Exam document-based question on imperialism in Africa. Model how to explain the historical significance of purpose for document 1. Assign each student one of the remaining documents. Ask students to read their document and write a paragraph explaining the relative historical significance of the source’s point of view, purpose, historical situation, or audience. Then have them take turns leading a group discussion about the significance of their document’s point of view, purpose, situation, or audience.'
    },
    '6.4': {
      title: 'Global Economic Development from 1750 to 1900',
      page: 119,
      reasoningProcess: 'Continuity and Change',
      // The topic page's wording; the Unit at a Glance prints it differently (see the header).
      suggestedSkill: { code: '2.B', name: 'Sourcing and Situation', text: 'Explain the point of view, purpose, historical situation, and/or audience of a source.' },
      thematicFocus: 'Humans and the Environments (ENV)',
      learningObjectives: [
        { code: 'Unit 6: Learning Objective D', theme: 'Humans and the Environments (ENV)', text: 'Explain how various environmental factors contributed to the development of the global economy from 1750 to 1900.' }
      ],
      keyConcepts: [
        { lo: 'D', code: 'KC-5.1.II.A', text: 'The need for raw materials for factories and increased food supplies for the growing population in urban centers led to the growth of export economies around the world that specialized in commercial extraction of natural resources and the production of food and industrial crops. The profits from these raw materials were used to purchase finished goods.' }
      ],
      illustrativeExamples: {
        'Resource export economies': ['Cotton production in Egypt', 'Rubber extraction in the Amazon and the Congo basin', 'The palm oil trade in West Africa', 'The guano industries in Peru and Chile', 'Meat from Argentina and Uruguay', 'Diamonds from Africa']
      }
    },
    '6.5': {
      title: 'Economic Imperialism from 1750 to 1900',
      page: 120,
      reasoningProcess: 'Causation',
      // Printed under the label "Sourcing and Situation"; see the header.
      suggestedSkill: SKILL_4B,
      thematicFocus: 'Economics Systems (ECN)',
      learningObjectives: [
        { code: 'Unit 6: Learning Objective E', theme: 'Economics Systems (ECN)', text: 'Explain how various economic factors contributed to the development of the global economy from 1750 to 1900.' }
      ],
      keyConcepts: [
        { lo: 'E', code: 'KC-5.2.I.E', text: 'Industrialized states and businesses within those states practiced economic imperialism primarily in Asia and Latin America.' },
        { lo: 'E', code: 'KC-5.1.II.C', text: 'Trade in some commodities was organized in a way that gave merchants and companies based in Europe and the U.S. a distinct economic advantage.' }
      ],
      illustrativeExamples: {
        'Industrialized states practicing economic imperialism': ['Britain and France expanding their influence in China through the Opium Wars', 'The construction of the Port of Buenos Aires with the support of British firms'],
        'Commodities that contributed to European and American economic advantage': ['Opium produced in the Middle East or South Asia and exported to China', 'Cotton grown in South Asia and Egypt and exported to Great Britain and other European countries', 'Palm oil produced in sub-Saharan Africa and exported to European countries', 'Copper extracted in Chile']
      }
    },
    '6.6': {
      title: 'Causes of Migration in an Interconnected World',
      page: 121,
      pages: [121, 122],
      reasoningProcess: 'Causation',
      suggestedSkill: SKILL_5B,
      thematicFocus: 'Humans and the Environments (ENV); Economics Systems (ECN)',
      learningObjectives: [
        { code: 'Unit 6: Learning Objective F', theme: 'Humans and the Environments (ENV)', text: 'Explain how various environmental factors contributed to the development of varied patterns of migration from 1750 to 1900.' },
        { code: 'Unit 6: Learning Objective G', theme: 'Economics Systems (ECN)', text: 'Explain how various economic factors contributed to the development of varied patterns of migration from 1750 to 1900.' }
      ],
      keyConcepts: [
        { lo: 'F', code: 'KC-5.4.I', text: 'Migration in many cases was influenced by changes in demographics in both industrialized and unindustrialized societies that presented challenges to existing patterns of living.' },
        { lo: 'F', code: 'KC-5.4.I.B', text: 'Because of the nature of new modes of transportation, both internal and external migrants increasingly relocated to cities. This pattern contributed to the significant global urbanization of the 19th century. The new methods of transportation also allowed for many migrants to return, periodically or permanently, to their home societies.' },
        { lo: 'G', code: 'KC-5.4.II.A', text: 'Many individuals chose freely to relocate, often in search of work.' },
        { lo: 'G', code: 'KC-5.4.II.B', text: 'The new global capitalist economy continued to rely on coerced and semicoerced labor migration, including enslavement Chinese and Indian indentured servitude, and convict labor.' }
      ],
      // pp. 121 and 122, in the side column.
      illustrativeExamples: {
        'Return of migrants': ['Japanese agricultural workers in the Pacific', 'Lebanese merchants in the Americas', 'Italian industrial workers in Argentina'],
        'Migrants': ['Irish to the United States', 'British engineers and geologists to South Asia and Africa']
      },
      // p. 115, Activity 2. Optional.
      sampleActivity: 'Quickwrite: After a lesson or reading on Topic 6.6, ask students to write a few paragraphs responding to the following question: How do economic, environmental, and technological factors converge to cause migration? Ask students to peer review a classmate’s work to ensure that they have accurately connected the economy, environment, technology, and migration. Have students discuss possible revisions to improve their work.'
    },
    '6.7': {
      title: 'Effects of Migration',
      page: 123,
      reasoningProcess: 'Causation',
      suggestedSkill: SKILL_5B,
      thematicFocus: 'Social Interactions and Organization (SIO)',
      learningObjectives: [
        { code: 'Unit 6: Learning Objective H', theme: 'Social Interactions and Organization (SIO)', text: 'Explain how and why new patterns of migration affected society from 1750 to 1900.' }
      ],
      keyConcepts: [
        { lo: 'H', code: 'KC-5.4.III.A', text: 'Migrants tended to be male, leaving women to take on new roles in the home society that had been formerly occupied by men.' },
        { lo: 'H', code: 'KC-5.4.III.B', text: 'Migrants often created ethnic enclaves in different parts of the world that helped transplant their culture into new environments.' },
        { lo: 'H', code: 'KC-5.4.III.C', text: 'Receiving societies did not always embrace immigrants, as seen in the various degrees of ethnic and racial prejudice and the ways states attempted to regulate the increased flow of people across their borders.' }
      ],
      illustrativeExamples: {
        'Migrant ethnic enclaves': ['Chinese in Southeast Asia, the Caribbean, South America, and North America', 'Indians in East and Southern Africa, the Caribbean, and Southeast Asia', 'Irish in North America', 'Italians in North and South America'],
        'Regulation of immigrants': ['Chinese Exclusion Act', 'White Australia policy']
      }
    },
    '6.8': {
      title: 'Causation in the Imperial Age',
      page: 124,
      reasoningProcess: 'Causation',
      suggestedSkill: { code: '6.D', name: 'Argumentation', text: 'Corroborate, qualify, or modify an argument using diverse and alternative evidence in order to develop a complex argument. This argument might: ▪ Explain nuance of an issue by analyzing multiple variables. ▪ Explain relevant and insightful connections within and across periods. ▪ Explain the relative historical significance of a source’s credibility and limitations. ▪ Explain how or why a historical claim or argument is or is not effective.' },
      thematicFocus: null,
      learningObjectives: [
        { code: 'Unit 6: Learning Objective I', theme: null, text: 'Explain the relative significance of the effects of imperialism from 1750 to 1900.' }
      ],
      // The 6.8 page lists these as "Review: Unit 6 Key Concepts".
      keyConcepts: [
        { lo: 'I', code: 'KC-5.1', text: 'The development of industrial capitalism led to increased standards of living for some, and to continued improvement in manufacturing methods that increased the availability, affordability, and variety of consumer goods.' },
        { lo: 'I', code: 'KC-5.2', text: 'As states industrialized, they also expanded existing overseas empires and established new colonies and transoceanic relationships.' },
        { lo: 'I', code: 'KC-5.3', text: 'The 18th century marked the beginning of an intense period of revolution and rebellion against existing governments, leading to the establishment of new nation-states around the world.' },
        { lo: 'I', code: 'KC-5.4', text: 'As a result of the emergence of transoceanic empires and a global capitalist economy, migration patterns changed dramatically, and the numbers of migrants increased significantly.' }
      ],
      illustrativeExamples: {},
      // p. 115, Activity 3. Optional. The blanks of the sentence frame are written ____.
      sampleActivity: 'Guided Discussion: Have students work in groups to list four effects of imperialism across the top of a sheet of paper. Under each effect, have students list as many things that they can think of that changed as a result. Ask them to rank the effects from most significant to least based on the amount of change each caused. Then, have the groups circle the three changes that they believe are most important and then revise their ranking to take this into account. Individually, have students complete the following sentence frame: While imperialism in the 19th century had many effects, including ____, the most significant was ____ because ____.'
    }
  }
};
