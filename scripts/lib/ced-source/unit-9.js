'use strict';

/**
 * The College Board's own words for Unit 9, copied from the CED itself.
 *
 * Source: AP World History: Modern Course and Exam Description, effective
 * Fall 2026, Course Framework V.1, pages 155 to 169 (the November 2026
 * revision of the PDF, "v2", modified 2026-11-09):
 * https://apcentral.collegeboard.org/media/pdf/ap-world-history-modern-course-and-exam-description-effective-fall-2026.pdf
 * Transcribed 2026-12-08 from the PDF, not from any file in this repository.
 * The PDF's text layer stores some spaces as a control character, so they
 * read as missing ("Newmodesofcommunication"); those spaces were restored by
 * reading the page, and nothing else was changed. Em dashes and curly
 * quotation marks are kept as the CED prints them. Square bullets inside a
 * skill are written as ▪, as in unit-5.js.
 *
 * Each topic's reasoning process comes from the Unit at a Glance table
 * (pp. 157 to 158); everything else comes from the topic's own page.
 *
 * THIS FILE IS WHERE A UNIT 9 STORY STARTS. Not the lesson data, not a story
 * map, not UNIT-9-DEEP-AUDIT.md and not memory: every one of those is a copy.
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
 *   - The 9.5 example "The U.S. Civil Rights Act of 1965" (p. 164) is printed
 *     with the year 1965. The Civil Rights Act was signed in 1964 (the Voting
 *     Rights Act in 1965). A story should not repeat the printed date as fact.
 *   - The ECN thematic focus is printed "Economics Systems" (p. 163), as in
 *     Units 5 to 8.
 *   - KC-6.1.I.A to KC-6.1.I.D and KC-6.1.III.B are printed on the 9.1 page
 *     and again, with the same wording, as Review Key Concepts on the 9.9
 *     pages; so are KC-6.3.III.i, KC-6.3.III.ii and KC-6.3.IV.i to iii from
 *     the 9.5 and 9.6 pages.
 */

const SKILL_4B = { code: '4.B', name: 'Contextualization', text: 'Explain how a specific historical development or process is situated within a broader historical context.' };
const SKILL_2C = { code: '2.C', name: 'Sourcing and Situation', text: 'Explain the significance of a source’s point of view, purpose, historical situation, and/or audience, including how these might limit the use(s) of a source.' };
const KC = {
  '6.1.I.A': 'New modes of communication—including radio communication, cellular communication, and the internet—as well as transportation, including air travel and shipping containers, reduced the problem of geographic distance.',
  '6.1.I.D': 'Energy technologies, including the use of petroleum and nuclear power, raised productivity and increased the production of material goods.',
  '6.1.III.B': 'More effective forms of birth control gave women greater control over fertility, transformed reproductive practices, and contributed to declining rates of fertility in much of the world.',
  '6.1.I.B': 'The Green Revolution and commercial agriculture increased productivity and sustained the earth’s growing population as it spread chemically and genetically modified forms of agriculture.',
  '6.1.I.C': 'Medical innovations, including vaccines and antibiotics, increased the ability of humans to survive and live longer lives.',
  '6.3.III.i': 'Rights-based discourses challenged old assumptions about race, class, gender, and religion.',
  '6.3.III.ii': 'In much of the world, access to education as well as participation in new political and professional roles became more inclusive in terms of race, class, gender, and religion.',
  '6.3.IV.i': 'Political and social changes of the 20th century led to changes in the arts and in the second half of the century, popular and consumer culture became more global.',
  '6.3.IV.ii': 'Arts, entertainment, and popular culture increasingly reflected the influence of a globalized society.',
  '6.3.IV.iii': 'Consumer culture became globalized and transcended national borders.'
};
const kc = (lo, id) => ({ lo, code: `KC-${id}`, text: KC[id] });

module.exports = {
  edition: 'AP World History: Modern CED, effective Fall 2026',
  url: 'https://apcentral.collegeboard.org/media/pdf/ap-world-history-modern-course-and-exam-description-effective-fall-2026.pdf',
  unit: '9',
  title: 'Globalization',
  period: 'c. 1900 to the present',
  examWeighting: '8–10%',
  classPeriods: '~8–11',
  topics: {
    '9.1': {
      title: 'Advances in Technology and Exchange After 1900',
      page: 160,
      reasoningProcess: 'Continuity and Change',
      suggestedSkill: { code: '5.A', name: 'Making Connections', text: 'Identify patterns among or connections between historical developments and processes.' },
      thematicFocus: 'Technology and Innovation (TEC)',
      learningObjectives: [
        { code: 'Unit 9: Learning Objective A', theme: 'Technology and Innovation (TEC)', text: 'Explain how the development of new technologies changed the world from 1900 to present.' }
      ],
      keyConcepts: [kc('A', '6.1.I.A'), kc('A', '6.1.I.D'), kc('A', '6.1.III.B'), kc('A', '6.1.I.B'), kc('A', '6.1.I.C')],
      illustrativeExamples: {}
    },
    '9.2': {
      title: 'Technological Advances and Limitations After 1900: Disease',
      page: 161,
      reasoningProcess: 'Continuity and Change',
      suggestedSkill: { code: '5.B', name: 'Making Connections', text: 'Explain how a historical development or process relates to another historical development or process.' },
      thematicFocus: 'Humans and the Environments (ENV)',
      learningObjectives: [
        { code: 'Unit 9: Learning Objective B', theme: 'Humans and the Environments (ENV)', text: 'Explain how environmental factors affected human populations over time.' }
      ],
      keyConcepts: [
        { lo: 'B', code: 'KC-6.1.III', text: 'Diseases, as well as medical and scientific developments, had significant effects on populations around the world.' },
        { lo: 'B', code: 'KC-6.1.III.A', text: 'Diseases associated with poverty persisted while other diseases emerged as new epidemics and threats to human populations, in some cases leading to social disruption. These outbreaks spurred technological and medical advances. Some diseases occurred at higher incidence merely because of increased longevity.' }
      ],
      illustrativeExamples: {
        'Diseases associated with poverty': ['Malaria', 'Tuberculosis', 'Cholera'],
        'Emergent epidemic diseases': ['1918 influenza pandemic', 'Ebola', 'HIV/AIDS'],
        'Diseases associated with increased longevity': ['Heart disease', 'Alzheimer’s disease']
      },
      // p. 159, Activity 1. Optional, like everything on that page.
      sampleActivity: 'Making Connections: Display photographs from the 1918 influenza pandemic. Ask students to think about the technological, geopolitical, and environmental continuities and changes they studied in previous units. Have students create a list of continuities and changes that help us understand the developments depicted in the photo. Next, have students work with a partner to create a concept web that explains the connections between the 1918 influenza pandemic and at least two other major changes or continuities in the early part of the 20th century.'
    },
    '9.3': {
      title: 'Technological Advances: Debates About the Environment After 1900',
      page: 162,
      reasoningProcess: 'Causation',
      suggestedSkill: SKILL_4B,
      thematicFocus: 'Humans and the Environments (ENV)',
      learningObjectives: [
        { code: 'Unit 9: Learning Objective C', theme: 'Humans and the Environments (ENV)', text: 'Explain the causes and effects of environmental changes in the period from 1900 to present.' }
      ],
      keyConcepts: [
        { lo: 'C', code: 'KC-6.1.II.A', text: 'As human activity contributed to deforestation, desertification, a decline in air quality, and increased consumption of the world’s supply of fresh water, humans competed over these and other resources more intensely than ever before.' },
        { lo: 'C', code: 'KC-6.1.II.B', text: 'The release of greenhouse gases and pollutants into the atmosphere contributed to debates about the nature and causes of climate change.' }
      ],
      illustrativeExamples: {}
    },
    '9.4': {
      title: 'Economics in the Global Age',
      page: 163,
      reasoningProcess: 'Continuity and Change',
      suggestedSkill: SKILL_2C,
      thematicFocus: 'Economics Systems (ECN)',
      learningObjectives: [
        { code: 'Unit 9: Learning Objective D', theme: 'Economics Systems (ECN)', text: 'Explain the continuities and changes in the global economy from 1900 to present.' }
      ],
      keyConcepts: [
        { lo: 'D', code: 'KC-6.3.I.D', text: 'In a trend accelerated by the end of the Cold War, many governments encouraged free-market economic policies and promoted economic liberalization in the late 20th century.' },
        { lo: 'D', code: 'KC-6.3.I.E', text: 'In the late 20th century, revolutions in information and communications technology led to the growth of knowledge economies in some regions, while industrial production and manufacturing were increasingly situated in Asia and Latin America.' },
        { lo: 'D', code: 'KC-6.3.II.B', text: 'Changing economic institutions, multinational corporations, and regional trade agreements reflected the spread of principles and practices associated with free-market economics throughout the world.' }
      ],
      illustrativeExamples: {
        'Governments’ increased encouragement of free-market policies': ['The United States under Ronald Reagan', 'Britain under Margaret Thatcher', 'China under Deng Xiaoping', 'Chile under Augusto Pinochet'],
        'Knowledge economies': ['Finland', 'Japan', 'U.S.'],
        'Asian production and manufacturing economies': ['Vietnam', 'Bangladesh'],
        'Latin American production and manufacturing economies': ['Mexico', 'Honduras'],
        'Economic institutions and regional trade agreements': ['World Trade Organization (WTO)', 'North American Free Trade Agreement (NAFTA)', 'Association of Southeast Asian Nations (ASEAN)'],
        'Multinational corporations': ['Nestlé', 'Nissan', 'Mahindra and Mahindra']
      },
      // p. 159, Activity 2. Optional.
      sampleActivity: 'Critique Reasoning: Give students the “Pinochet’s Achievements” section of Margaret Thatcher’s speech on Pinochet at the Conservative Party Conference (1999). Ask students to fact-check Thatcher by conducting research on each of the claims she makes about Pinochet in the document. Have students rate the accuracy of Thatcher’s speech and write a brief report justifying their rating.'
    },
    '9.5': {
      title: 'Calls for Reform and Responses After 1900',
      page: 164,
      reasoningProcess: 'Continuity and Change',
      suggestedSkill: SKILL_4B,
      thematicFocus: 'Social Interactions and Organization (SIO)',
      learningObjectives: [
        { code: 'Unit 9: Learning Objective E', theme: 'Social Interactions and Organization (SIO)', text: 'Explain how social categories, roles, and practices have been maintained and challenged over time.' }
      ],
      keyConcepts: [
        kc('E', '6.3.III.i'),
        kc('E', '6.3.III.ii'),
        { lo: 'E', code: 'KC-6.3.II.C', text: 'Movements throughout the world protested the inequality of the environmental and economic consequences of global integration.' }
      ],
      illustrativeExamples: {
        'Challenges to assumptions about race, class, gender, and religion': ['The U.N. Universal Declaration of Human Rights, especially as it sought to protect the rights of children, women, and refugees', 'Global feminism movements', 'Negritude movement', 'Liberation theology in Latin America'],
        // "of 1965" as printed; see the header.
        'Increased access to education and political and professional roles': ['The right to vote and/or to hold public office granted to women in the United States (1920), Brazil (1932), Turkey (1934), Japan (1945), India (1947), and Morocco (1963)', 'The rising rate of female literacy and the increasing numbers of women in higher education, in most parts of the world', 'The U.S. Civil Rights Act of 1965', 'The end of apartheid', 'Caste reservation in India'],
        'Environmental movements': ['Greenpeace', 'Professor Wangari Maathai’s Green Belt Movement in Kenya'],
        'Economic movements': ['World Fair Trade Organization']
      }
    },
    '9.6': {
      title: 'Globalized Culture After 1900',
      page: 165,
      reasoningProcess: 'Continuity and Change',
      suggestedSkill: SKILL_4B,
      thematicFocus: 'Cultural Developments and Interactions (CDI)',
      learningObjectives: [
        { code: 'Unit 9: Learning Objective F', theme: 'Cultural Developments and Interactions (CDI)', text: 'Explain how and why globalization changed culture over time.' }
      ],
      keyConcepts: [kc('F', '6.3.IV.i'), kc('F', '6.3.IV.ii'), kc('F', '6.3.IV.iii')],
      illustrativeExamples: {
        'Global culture': ['Music: Reggae', 'Movies: Bollywood', 'Social media: Facebook, Twitter', 'Television: BBC', 'Sports: World Cup soccer, the Olympics'],
        'Global consumerism': ['Online commerce: Alibaba, eBay', 'Global brands: Toyota, Coca-Cola']
      }
    },
    '9.7': {
      title: 'Resistance to Globalization After 1900',
      page: 166,
      reasoningProcess: 'Causation',
      suggestedSkill: SKILL_2C,
      thematicFocus: 'Cultural Developments and Interactions (CDI)',
      learningObjectives: [
        { code: 'Unit 9: Learning Objective G', theme: 'Cultural Developments and Interactions (CDI)', text: 'Explain the various responses to increasing globalization from 1900 to present.' }
      ],
      keyConcepts: [
        { lo: 'G', code: 'KC-6.3.IV.iv', text: 'Responses to rising cultural and economic globalization took a variety of forms.' }
      ],
      illustrativeExamples: {
        'Responses to economic globalization': ['Anti-IMF and anti-World Bank activism', 'Advent of locally developed social media (Weibo in China)']
      }
    },
    '9.8': {
      title: 'Institutions Developing in a Globalized World',
      page: 167,
      reasoningProcess: 'Causation',
      suggestedSkill: { code: '3.C', name: 'Claims and Evidence in Sources', text: 'Compare the arguments or main ideas of two sources.' },
      thematicFocus: 'Governance (GOV)',
      learningObjectives: [
        { code: 'Unit 9: Learning Objective H', theme: 'Governance (GOV)', text: 'Explain how and why globalization changed international interactions among states.' }
      ],
      keyConcepts: [
        { lo: 'H', code: 'KC-6.3.II.A', text: 'New international organizations, including the United Nations, formed with the stated goal of maintaining world peace and facilitating international cooperation.' }
      ],
      illustrativeExamples: {}
    },
    '9.9': {
      title: 'Continuity and Change in a Globalized World',
      page: 168,
      pages: [168, 169],
      reasoningProcess: 'Continuity and Change',
      suggestedSkill: { code: '6.D', name: 'Argumentation', text: 'Corroborate, qualify, or modify an argument using diverse and alternative evidence in order to develop a complex argument. This argument might: ▪ Explain nuance of an issue by analyzing multiple variables. ▪ Explain relevant and insightful connections within and across periods. ▪ Explain the relative historical significance of a source’s credibility and limitations. ▪ Explain how or why a historical claim or argument is or is not effective.' },
      thematicFocus: null,
      learningObjectives: [
        { code: 'Unit 9: Learning Objective I', theme: null, text: 'Explain the extent to which science and technology brought change in the period from 1900 to the present.' }
      ],
      // The 9.9 pages list these as "Review: Unit 9 Key Concepts".
      keyConcepts: [
        { lo: 'I', code: 'KC-6.1', text: 'Rapid advances in science and technology altered the understanding of the universe and the natural world and led to advances in communication, transportation, industry, agriculture, and medicine.' },
        kc('I', '6.1.I.A'), kc('I', '6.1.I.D'), kc('I', '6.1.III.B'), kc('I', '6.1.I.B'), kc('I', '6.1.I.C'),
        { lo: 'I', code: 'KC-6.3.I', text: 'States responded in a variety of ways to the economic challenges of the 20th century.' },
        kc('I', '6.3.III.i'), kc('I', '6.3.III.ii'), kc('I', '6.3.IV.i'), kc('I', '6.3.IV.ii'), kc('I', '6.3.IV.iii')
      ],
      illustrativeExamples: {},
      // p. 159, Activity 3. Optional. The blanks of the sentence frame are written ____.
      sampleActivity: 'Self/Peer Revision: Organize students into small groups. Display the learning objective for Topic 9.9. Ask students to write a claim supported by a paragraph with specific historical evidence that argues for a change but qualifies the argument by acknowledging continuity. To help students get started, provide a sentence frame for the topic sentence such as the following: Science and technology led to profound changes like ____; however, this change did have limits, for example ____ remained constant. When students finish, have them share their paragraphs and discuss the strengths and areas for improvement.'
    }
  }
};
