'use strict';

/**
 * The College Board's own words for Unit 8, copied from the CED itself.
 *
 * Source: AP World History: Modern Course and Exam Description, effective
 * Fall 2026, Course Framework V.1, pages 139 to 153 (the November 2026
 * revision of the PDF, "v2", modified 2026-11-09):
 * https://apcentral.collegeboard.org/media/pdf/ap-world-history-modern-course-and-exam-description-effective-fall-2026.pdf
 * Transcribed 2026-12-08 from the PDF, not from any file in this repository.
 * The PDF's text layer stores some spaces as a control character, so they
 * read as missing ("Hopesforgreaterself-government"); those spaces were
 * restored by reading the page, and nothing else was changed. Em dashes, en
 * dashes and curly quotation marks are kept as the CED prints them. Square
 * bullets inside a skill are written as ▪, as in unit-5.js.
 *
 * Each topic's reasoning process comes from the Unit at a Glance table
 * (pp. 141 to 142); everything else comes from the topic's own page.
 *
 * THIS FILE IS WHERE A UNIT 8 STORY STARTS. Not the lesson data, not a story
 * map, not UNIT-8-DEEP-AUDIT.md and not memory: every one of those is a copy.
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
 *   - KC-6.2.II is printed two ways. The 8.1 page (p. 144) reads "following
 *     World War I ... following World War II"; the 8.9 review (p. 153) reads
 *     "following the World War I ... following the World War II". Each page
 *     keeps its own wording here, and a copy matches if it matches either
 *     (scripts/test/ced-source.test.js reads a code's wording from every page).
 *   - The ECN thematic focus is printed "Economics Systems" (pp. 147, 150), as
 *     in Units 5 to 7.
 *   - The 8.6 example "Indira Gandhi's economic policies in India" (p. 150) is
 *     printed with a straight apostrophe, unlike every other possessive on
 *     these pages.
 *   - The 8.9 review lists KC-6.2.IV.C, the parent of the KC-6.2.IV.C.i and
 *     KC-6.2.IV.C.ii statements on the 8.1 and 8.2 pages.
 */

const SKILL_2B = { code: '2.B', name: 'Sourcing and Situation', text: 'Explain the point of view, purpose, historical situation, and/or audience of a source.' };
const SKILL_5B = { code: '5.B', name: 'Making Connections', text: 'Explain how a historical development or process relates to another historical development or process.' };

module.exports = {
  edition: 'AP World History: Modern CED, effective Fall 2026',
  url: 'https://apcentral.collegeboard.org/media/pdf/ap-world-history-modern-course-and-exam-description-effective-fall-2026.pdf',
  unit: '8',
  title: 'Cold War and Decolonization',
  period: 'c. 1900 to the present',
  examWeighting: '8–10%',
  classPeriods: '~14–17',
  topics: {
    '8.1': {
      title: 'Setting the Stage for the Cold War and Decolonization',
      page: 144,
      reasoningProcess: 'Continuity and Change',
      suggestedSkill: { code: '4.B', name: 'Contextualization', text: 'Explain how a specific historical development or process is situated within a broader historical context.' },
      thematicFocus: 'Governance (GOV)',
      learningObjectives: [
        { code: 'Unit 8: Learning Objective A', theme: 'Governance (GOV)', text: 'Explain the historical context of the Cold War after 1945.' }
      ],
      keyConcepts: [
        { lo: 'A', code: 'KC-6.2.II', text: 'Hopes for greater self-government were largely unfulfilled following World War I; however, in the years following World War II, increasing anti-imperialist sentiment contributed to the dissolution of empires and the restructuring of states.' },
        { lo: 'A', code: 'KC-6.2.IV.C.i', text: 'Technological and economic gains experienced during World War II by the victorious nations shifted the global balance of power.' }
      ],
      illustrativeExamples: {},
      // p. 143, Activity 1. Optional, like everything on that page.
      sampleActivity: 'Quickwrite and Debriefing: Display Paul Plaschke’s cartoon of the Yalta Conference (1945). Ask students to write a quick reply to the following prompt: Predict how this cartoon might provide context for understanding Unit 8. Ask a few students to share, and debrief by discussing how the events of World War II provide essential context for understanding the Cold War.'
    },
    '8.2': {
      title: 'The Cold War',
      page: 145,
      reasoningProcess: 'Causation',
      suggestedSkill: SKILL_2B,
      thematicFocus: 'Cultural Developments and Interactions (CDI)',
      learningObjectives: [
        { code: 'Unit 8: Learning Objective B', theme: 'Cultural Developments and Interactions (CDI)', text: 'Explain the causes and effects of the ideological struggle of the Cold War.' }
      ],
      keyConcepts: [
        { lo: 'B', code: 'KC-6.2.IV.C.ii', text: 'The global balance of economic and political power shifted during and after World War II and rapidly evolved into the Cold War. The democracy of the United States and the authoritarian communist Soviet Union emerged as superpowers, which led to ideological conflict and a power struggle between capitalism and communism across the globe.' },
        { lo: 'B', code: 'KC-6.2.V.B', text: 'Groups and individuals, including the Non-Aligned Movement, opposed and promoted alternatives to the existing economic, political, and social orders.' }
      ],
      illustrativeExamples: {
        'Non-Aligned Movement': ['Sukarno in Indonesia', 'Kwame Nkrumah in Ghana']
      },
      // p. 143, Activity 2. Optional.
      sampleActivity: 'Self/Peer Revision: Provide excerpts from John Foster Dulles’s “Dynamic Peace” speech (1957), V. M. Molotov’s “The Task of Our Time: Unite Against the Enslavement of the People” (1947), and President Sukarno’s speech at the opening of the Bandung Conference (1955). Have students use the documents to respond to the learning objective for this topic with a claim/thesis statement and then practice writing explanations on how or why the document’s point of view, purpose, situation, or audience is relevant to that argument. As students work, ask them to seek feedback and suggestions from classmates.'
    },
    '8.3': {
      title: 'Effects of the Cold War',
      page: 146,
      reasoningProcess: 'Comparison',
      suggestedSkill: SKILL_5B,
      thematicFocus: 'Governance (GOV)',
      learningObjectives: [
        { code: 'Unit 8: Learning Objective C', theme: 'Governance (GOV)', text: 'Compare the ways in which the United States and the Soviet Union sought to maintain influence over the course of the Cold War.' }
      ],
      keyConcepts: [
        { lo: 'C', code: 'KC-6.2.IV.D', text: 'The Cold War produced new military alliances, including NATO and the Warsaw Pact, and led to nuclear proliferation and proxy wars between and within postcolonial states in Latin America, Africa, and Asia.' }
      ],
      illustrativeExamples: {
        'Proxy wars': ['Korean War', 'Angolan Civil War', 'Sandinista-Contras conflict in Nicaragua']
      }
    },
    '8.4': {
      title: 'Spread of Communism After 1900',
      page: 147,
      reasoningProcess: 'Causation',
      suggestedSkill: { code: '2.C', name: 'Sourcing and Situation', text: 'Explain the significance of a source’s point of view, purpose, historical situation, and/or audience, including how these might limit the use(s) of a source.' },
      thematicFocus: 'Economics Systems (ECN); Social Interactions and Organization (SIO)',
      learningObjectives: [
        { code: 'Unit 8: Learning Objective D', theme: 'Economics Systems (ECN)', text: 'Explain the causes and consequences of China’s adoption of communism.' },
        { code: 'Unit 8: Learning Objective E', theme: 'Social Interactions and Organization (SIO)', text: 'Explain the causes and effects of movements to redistribute economic resources.' }
      ],
      keyConcepts: [
        { lo: 'D', code: 'KC-6.2.I.i', text: 'As a result of internal tension and Japanese aggression, Chinese communists seized power. These changes in China eventually led to communist revolution.' },
        { lo: 'D', code: 'KC-6.3.I.A.ii', text: 'In communist China, the government controlled the national economy through the Great Leap Forward, often implementing repressive policies, with negative repercussions for the population.' },
        { lo: 'E', code: 'KC-6.2.II.D.i', text: 'Movements to redistribute land and resources developed within states in Africa, Asia, and Latin America, sometimes advocating communism or socialism.' }
      ],
      illustrativeExamples: {
        'Land and resource redistribution': ['Communist Revolution for Vietnamese independence', 'Mengistu Haile Mariam in Ethiopia', 'Land reform in Kerala and other states within India', 'White Revolution in Iran']
      }
    },
    '8.5': {
      title: 'Decolonization After 1900',
      page: 148,
      reasoningProcess: 'Comparison',
      suggestedSkill: SKILL_5B,
      thematicFocus: 'Governance (GOV)',
      learningObjectives: [
        { code: 'Unit 8: Learning Objective F', theme: 'Governance (GOV)', text: 'Compare the processes by which various peoples pursued independence after 1900.' }
      ],
      keyConcepts: [
        { lo: 'F', code: 'KC-6.2.II.A', text: 'Nationalist leaders and parties in Asia and Africa sought varying degrees of autonomy within or independence from imperial rule.' },
        { lo: 'F', code: 'KC-6.2.I.C', text: 'After the end of World War II, some colonies negotiated their independence, while others achieved independence through armed struggle.' },
        { lo: 'F', code: 'KC-6.2.II.B', text: 'Regional, religious, and ethnic movements challenged colonial rule and inherited imperial boundaries. Some of these movements advocated for autonomy.' }
      ],
      illustrativeExamples: {
        'Nationalist leaders and parties': ['Indian National Congress', 'Ho Chi Minh in French Indochina (Vietnam)', 'Kwame Nkrumah in British Gold Coast (Ghana)', 'Gamal Abdel Nasser in Egypt'],
        'Negotiated independence': ['India from the British Empire', 'The Gold Coast from the British Empire', 'French West Africa'],
        'Independence through armed struggle': ['Algeria from the French empire', 'Angola from the Portuguese empire', 'Vietnam from the French empire'],
        'Regional, religious, and ethnic movements': ['Muslim League in British India', 'Québécois separatist movement in Canada', 'Biafra secessionist movement in Nigeria']
      }
    },
    '8.6': {
      title: 'Newly Independent States',
      page: 149,
      pages: [149, 150],
      reasoningProcess: 'Continuity and Change',
      suggestedSkill: { code: '3.D', name: 'Claims and Evidence in Sources', text: 'Explain how claims or evidence support, modify, or refute a source’s argument.' },
      thematicFocus: 'Governance (GOV); Economics Systems (ECN)',
      learningObjectives: [
        { code: 'Unit 8: Learning Objective G', theme: 'Governance (GOV)', text: 'Explain how political changes in the period from c. 1900 to the present led to territorial, demographic, and nationalist developments.' },
        { code: 'Unit 8: Learning Objective H', theme: 'Economics Systems (ECN)', text: 'Explain the economic changes and continuities resulting from the process of decolonization.' }
      ],
      keyConcepts: [
        { lo: 'G', code: 'KC-6.2.III.A.i', text: 'The redrawing of political boundaries after the withdrawal of former colonial authorities led to the creation of new states.' },
        { lo: 'G', code: 'KC-6.2.III.A.ii', text: 'The redrawing of political boundaries in some cases led to conflict as well as population displacement and/or resettlements, including those related to the Partition of India and the creation of the state of Israel.' },
        { lo: 'H', code: 'KC-6.3.I.C', text: 'In newly independent states after World War II, governments often took on a strong role in guiding economic life to promote development.' },
        { lo: 'H', code: 'KC-6.2.III.B', text: 'The migration of former colonial subjects to imperial metropoles (the former colonizing country), usually in the major cities, maintained cultural and economic ties between the colony and the metropole even after the dissolution of empires.' }
      ],
      // pp. 149 and 150, in the side column.
      illustrativeExamples: {
        'States created by redrawing of political boundaries': ['Israel', 'Cambodia', 'Pakistan'],
        'Governments guiding economic life': ['Gamal Abdel Nasser’s promotion of economic development in Egypt', 'Indira Gandhi\'s economic policies in India', 'Julius Nyerere’s modernization in Tanzania', 'Sirimavo Bandaranaike’s economic policies in Sri Lanka'],
        'Migrations': ['South Asians to Britain', 'Algerians to France', 'Filipinos to the United States']
      }
    },
    '8.7': {
      title: 'Global Resistance to Established Power Structures After 1900',
      page: 151,
      reasoningProcess: 'Causation',
      suggestedSkill: SKILL_2B,
      thematicFocus: 'Cultural Developments and Interactions (CDI)',
      learningObjectives: [
        { code: 'Unit 8: Learning Objective I', theme: 'Cultural Developments and Interactions (CDI)', text: 'Explain various reactions to existing power structures in the period after 1900.' }
      ],
      keyConcepts: [
        { lo: 'I', code: 'KC-6.2.V', text: 'Although conflict dominated much of the 20th century, many individuals and groups—including states—opposed this trend. Some individuals and groups, however, intensified the conflicts.' },
        { lo: 'I', code: 'KC-6.2.V.A', text: 'Groups and individuals challenged the many wars of the century, and some, such as Mohandas Gandhi, Martin Luther King Jr., and Nelson Mandela, promoted the practice of nonviolence as a way to bring about political change.' },
        { lo: 'I', code: 'KC-6.2.V.C', text: 'Militaries and militarized states often responded to the proliferation of conflicts in ways that further intensified conflict.' },
        { lo: 'I', code: 'KC-6.2.V.D', text: 'Some movements used violence against civilians in an effort to achieve political aims.' }
      ],
      illustrativeExamples: {
        'Responses that intensified conflict': ['Chile under Augusto Pinochet', 'Spain under Francisco Franco', 'Uganda under Idi Amin', 'The buildup of the military–industrial complex and weapons trading'],
        'Movements that used violence': ['Shining Path', 'Al-Qaeda']
      }
    },
    '8.8': {
      title: 'End of the Cold War',
      page: 152,
      reasoningProcess: 'Causation',
      suggestedSkill: { code: '1.B', name: 'Developments and Processes', text: 'Explain a historical concept, development, or process.' },
      thematicFocus: 'Governance (GOV)',
      learningObjectives: [
        { code: 'Unit 8: Learning Objective J', theme: 'Governance (GOV)', text: 'Explain the causes of the end of the Cold War.' }
      ],
      keyConcepts: [
        { lo: 'J', code: 'KC-6.2.IV.E', text: 'Advances in U.S. military and technological development, the Soviet Union’s costly and ultimately failed invasion of Afghanistan, and public discontent and economic weakness in communist countries led to the end of the Cold War and the collapse of the Soviet Union.' }
      ],
      illustrativeExamples: {},
      // p. 143, Activity 3. Optional.
      sampleActivity: 'Create Representation: Have students read and annotate “The Events of 1989–1992” section of “1789–1792 and 1989–1992: Global Interaction of Social Movements” by Patrick Manning (available on World History Connected) before class. In small groups, have students discuss the author’s argument and then create a political cartoon that summarizes and explains the social movements discussed.'
    },
    '8.9': {
      title: 'Causation in the Age of the Cold War and Decolonization',
      page: 153,
      reasoningProcess: 'Causation',
      suggestedSkill: { code: '6.D', name: 'Argumentation', text: 'Corroborate, qualify, or modify an argument using diverse and alternative evidence in order to develop a complex argument. This argument might: ▪ Explain nuance of an issue by analyzing multiple variables. ▪ Explain relevant and insightful connections within and across periods. ▪ Explain the relative historical significance of a source’s credibility and limitations. ▪ Explain how or why a historical claim or argument is or is not effective.' },
      thematicFocus: null,
      learningObjectives: [
        { code: 'Unit 8: Learning Objective K', theme: null, text: 'Explain the extent to which the effects of the Cold War were similar in the Eastern and Western Hemispheres.' }
      ],
      // The 8.9 page lists these as "Review: Unit 8 Key Concepts".
      keyConcepts: [
        { lo: 'K', code: 'KC-6.2', text: 'Peoples and states around the world challenged the existing political and social order in varying ways, leading to unprecedented worldwide conflicts.' },
        { lo: 'K', code: 'KC-6.2.II', text: 'Hopes for greater self-government were largely unfulfilled following the World War I; however, in the years following the World War II, increasing anti-imperialist sentiment contributed to the dissolution of empires and the restructuring of states.' },
        { lo: 'K', code: 'KC-6.2.IV.C', text: 'The Cold War conflict extended beyond its basic ideological origins to have profound effects on economic, political, social, and cultural aspects of global events.' },
        { lo: 'K', code: 'KC-6.3', text: 'The role of the state in the domestic economy varied, and new institutions of global association emerged and continued to develop throughout the century.' },
        { lo: 'K', code: 'KC-6.3.I', text: 'States responded in a variety of ways to the economic challenges of the 20th century.' }
      ],
      illustrativeExamples: {},
      // p. 143, Activity 4. Optional.
      sampleActivity: 'Guided Discussion: Provide students with the following claim: The Cold War increased the influence of the United States in the world but ultimately weakened the influence of Russia. Lead a discussion about how to develop a complex argument that supports a claim like this as well as acknowledges and discusses evidence that contradicts it.'
    }
  }
};
