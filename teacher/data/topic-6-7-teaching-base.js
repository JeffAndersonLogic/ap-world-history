/*
 * Topic 6.7 canonical Teaching OS source.
 * CED: Fall 2026 p. 123 (scripts/lib/ced-source/unit-6.js). Learning
 * objective H (Social Interactions and Organization): explain how and why new
 * patterns of migration affected society from 1750 to 1900. Key Concepts
 * KC-5.4.III.A, KC-5.4.III.B and KC-5.4.III.C. Reasoning process: Causation
 * (Unit at a Glance, pp. 113 and 114). Suggested skill: 5.B Making
 * Connections.
 * Illustrative examples (optional, "not in any way ... required"): migrant
 * ethnic enclaves (Chinese in Southeast Asia, the Caribbean, South America and
 * North America; Indians in East and Southern Africa, the Caribbean and
 * Southeast Asia; Irish in North America; Italians in North and South
 * America) and regulation of immigrants (Chinese Exclusion Act; White
 * Australia policy). The story uses the Chinese in Singapore and San
 * Francisco, Indians in Trinidad and Natal, the Irish and Italians in the
 * Americas, and both regulation examples, each inside a claim.
 * Story: docs/TOPIC-6-7-STORY-DRAFT.md, approval delegated to the independent
 * reviewer loop (Jeff's standing rule of 2026-10-12). First & 10 "Both Ends
 * of the Journey" is written from the same story, and this deck retells it.
 * Spine: migration changed both ends of the journey. Most migrants were young
 * men, so women at home took on work and decisions men had held; migrants
 * built ethnic enclaves that carried their culture; many receiving societies
 * met them with prejudice and with laws. The two ends were tied.
 * Wall version: Women took over at home. Migrants built home away from home.
 * Many hosts built walls.
 * Retelling slide: both ends (phase 'retell').
 *
 * Built in the lesson shape (docs/PRESENTATION-AUTHORING.md section 7), with
 * Topics 4.4 and 6.6 as the models: `outline` is the teaching outline the
 * briefing opens on; a road map before the First & 10 shows the same section
 * headers; every story slide's eyebrow names its section; no projected slide
 * carries a minute count; the myths live in `outline.watch` and the retelling
 * notes; one Work Time launch pad follows the retelling slide.
 *
 * 5.B is modeled on the topic's own Key Concepts (phase 'connect'): exclusion
 * kept Chinese wives in Taishan, so Chinatown stayed mostly men, and a House
 * committee in 1892 used that as a reason to renew exclusion. The Skill
 * Builder asks students to make a connection of their own.
 *
 * Five slide templates were made for this topic (round 16 of the library,
 * 2026-12-15, Jeff's request): role-swap (phase 'jobs'), main-street
 * ('needs'), brick-wall ('walls'), feedback-loop ('connect') and both-ends
 * ('retell').
 *
 * Class dates: none on the schedule yet (it ends at the Semester 1 Final,
 * 2026-12-18). Required modules (story draft call 11): 02 First & 10, 05
 * Skill Builder, 06 Checkpoint 1, 07 Evidence Lab and 10 Checkpoint 2; the
 * Primary Source (the Chinese Exclusion Act) and the BeInTheRoom (The
 * Return Certificate) are optional. When the schedule lists 6.7, its modules
 * must match outline.required and the Work Time pad.
 *
 * Pictures: five AI reconstructions and one real photograph (Hosay, 1885),
 * each AI picture a different place and light
 * (docs/TOPIC-6-7-IMAGE-PROMPTS.md), labeled by the renderer exactly
 * "Historical Reconstruction - AI Generated", never in the Evidence Lab and
 * never called evidence. The Evidence Lab keeps the real documents. Pictures:
 * topic-6-7-presentation-assets.js.
 */
window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '6.7',
    minutes: 90,
    title: 'Effects of Migration',
    subtitle: 'Women took over at home. Migrants built home away from home. Many hosts built walls.',
    essentialQuestion: 'When millions of people moved between 1750 and 1900, what changed in the places they left and the places they reached?',
    apFocus: 'Causation, with Making Connections 5.B',
    endTarget: 'Students can explain how mostly male migration left women at home to take on roles men had held (KC-5.4.III.A), with Sicily or Taishan. They can explain how migrants built ethnic enclaves that carried their culture into new places (KC-5.4.III.B), with San Francisco, Singapore, Trinidad or an Irish or Italian example. They can explain how receiving societies met immigrants with degrees of prejudice and with laws that regulated who came in (KC-5.4.III.C), with the Chinese Exclusion Act or the White Australia policy. They can answer the learning objective with effects at both ends of the journey, and connect two of them (5.B).'
  },

  priorities: {
    must: [
      'Answer the objective at both ends: what changed in the home society and what changed in the receiving society.',
      'Teach KC-5.4.III.A with its two easy-to-drop words: migrants "tended to be" male (the Irish were one exception), and the new roles were "in the home society."',
      'Teach KC-5.4.III.B as culture carried: every enclave met a need and carried a piece of home.',
      'Teach KC-5.4.III.C with both halves: "various degrees" of prejudice, and "states" regulating who crossed their borders.',
      'Land the spine with the both-ends slide: Women took over at home. Migrants built home away from home. Many hosts built walls.'
    ],
    should: [
      'Model 5.B once on the loop: exclusion, the wives in Taishan, the mostly male Chinatown, and the 1892 report.',
      'Read the Chinese Exclusion Act in its own words, then what it leaves out.',
      'Correct the myths on the retelling slide: "all migrants were men"; "migration changed only the place migrants reached"; "women were freed by migration"; "enclaves were just slums"; "prejudice was the same for everyone"; "immigration laws treated everyone the same."'
    ],
    could: [
      'Point students who want more depth to the deep reading, "Two Societies, Both Changed."',
      'Offer the Primary Source (the Chinese Exclusion Act) or the BeInTheRoom, The Return Certificate, as early-finisher options.'
    ]
  },

  outline: {
    required: ['02 First & 10', '05 Skill Builder', '06 Checkpoint 1', '07 Evidence Lab', '10 Checkpoint 2'],
    sections: [
      { label: 'I', title: 'Who left: mostly young men', kc: 'KC-5.4.III.A', points: [
        'More than 25 Chinese men for every Chinese woman in the United States (1890)',
        'Indian indenture: a rule of 40 women for every 100 men, and often fewer',
        'More than a million Sicilians, 1880 to 1914, most of them men',
        'The exception: Irish women went in about equal numbers'
      ] },
      { label: 'II', title: 'Who stayed, and what they took on', kc: 'KC-5.4.III.A', points: [
        'Sutera, Sicily: wives managed money, houses and officials',
        'Taishan: Gold Mountain wives raised children without their husbands, often for decades',
        'New roles, with limits'
      ] },
      { label: 'III', title: 'A home away from home', kc: 'KC-5.4.III.B', points: [
        'Why enclaves formed: a bed, a job, a loan, a language, a temple',
        'San Francisco: district associations and the Six Companies',
        'Singapore, Trinidad and Natal, Irish parishes, Italian mutual aid',
        'Hosay: a festival carried from India'
      ] },
      { label: 'IV', title: 'Not always welcome', kc: 'KC-5.4.III.C', points: [
        'Degrees: words, riots, killings, laws',
        'Philadelphia 1844; San Fernando 1884; Rock Springs 1885; New Orleans 1891',
        'Europeans could become citizens; the Chinese could not'
      ] },
      { label: 'V', title: 'Walls of law', kc: 'KC-5.4.III.C', points: [
        'Victoria 1855, Page Act 1875, Exclusion Act 1882, Canada 1885, Natal 1897, Australia 1901',
        'The Chinese Exclusion Act in its own words',
        'The dictation test: 52 of 1,359 passed (1902 to 1909)'
      ] },
      { label: 'VI', title: 'Both ends, tied together', kc: 'Unit 6: Learning Objective H', points: [
        'Make the connection (5.B): exclusion, the wives, the mostly male enclave',
        'Women took over at home. Migrants built home away from home. Many hosts built walls.',
        'Retell it on two shores'
      ] }
    ],
    wrap: {
      title: 'Put it together',
      columns: ['At home', 'Abroad'],
      rows: [
        { label: 'Chinese', cells: ['Gold Mountain wives raised children without their husbands', 'Chinatown and the Six Companies; exclusion, 1882'] },
        { label: 'Italians', cells: ['Sicilian wives managed money and land', 'Mutual aid (Buenos Aires, 1858); New Orleans, 1891'] },
        { label: 'Indians', cells: ['Mostly men left', 'Hosay in Trinidad; Natal\'s test, 1897'] },
        { label: 'Irish', cells: ['Women left too', 'Catholic parishes; Philadelphia, 1844'] }
      ]
    },
    vocabulary: [
      { term: 'Home Society', def: 'The place a migrant left, and the family and village still living there.' },
      { term: 'Receiving Society', def: 'The country or city where migrants arrived and settled.' },
      { term: 'Remittance', def: 'Money a migrant sends home to family.' },
      { term: 'Ethnic Enclave', def: 'A neighborhood where people from the same homeland live together and keep their language and customs.' },
      { term: 'Mutual Aid Society', def: 'A group whose members pay in so that any of them can get a doctor\'s care when sick and help with a funeral.' },
      { term: 'Prejudice', def: 'A dislike or judgment of people because of their group, made before knowing them.' },
      { term: 'Naturalization', def: 'The legal process by which an immigrant becomes a citizen.' },
      { term: 'Chinese Exclusion Act', def: 'The United States law of 1882 that stopped Chinese laborers from coming in and barred Chinese immigrants from citizenship.' },
      { term: 'Head Tax', def: 'A fee charged on each person who enters a country.' },
      { term: 'Dictation Test', def: 'A test in which an officer reads out a passage for an arriving migrant to write down, used to keep people out.' }
    ],
    watch: [
      { myth: '"All migrants were men."', fix: 'The CED says migrants "tended to be" male. Most Chinese, Indian and Sicilian migrants were men, but Irish women left in about the same numbers as Irish men, many to work as servants.' },
      { myth: '"Migration only changed the place migrants reached."', fix: 'It changed the place they left too: in Sicily and Taishan, wives took over money, land and households.' },
      { myth: '"Migration freed women."', fix: 'Women took on new roles, but the money still came from the men abroad, and in Taishan most still lived inside their husbands\' families.' },
      { myth: '"Enclaves were just slums."', fix: 'Many were crowded and poor, but they were also how migrants carried their language, faith, food and associations into a new place.' },
      { myth: '"Prejudice was the same for every group."', fix: 'It came in degrees, from words to riots to killings to laws. And it was racial as well as religious: Europeans could become citizens; the Chinese could not.' },
      { myth: '"Immigration laws treated everyone the same."', fix: 'Many of the best-known walls named or aimed at Asian migrants: a tax on Chinese arrivals, a law against Chinese laborers, a test meant to keep out Indians.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the objective, the three Key Concepts, the myths.', students: 'Not projected.', slide: 1 },
    { id: 'beready', label: 'BeReady', range: '0-4', minutes: 4, teacher: 'Retrieve 6.6. Bridge: millions arrived, millions were left behind.', students: 'Answer from memory.', slide: 2 },
    { id: 'question', label: 'The Question', range: '4-5', minutes: 1, teacher: 'Pose the topic question over the Singapore River.', students: 'Guess what changed there.', slide: 3 },
    { id: 'roadmap', label: 'Road Map', range: '5-6', minutes: 1, teacher: 'Show the six sections before the reading.', students: 'See where the story is going.', slide: 4 },
    { id: 'first10', label: 'First & 10', range: '6-19', minutes: 13, teacher: 'Module 02: students read "Both Ends of the Journey" in class.', students: 'Build the two-column table.', slide: 5 },
    { id: 'wholeft', label: 'Who Left', range: '19-21', minutes: 2, teacher: 'Mostly young men, and the Irish exception.', students: 'Why "tended to be"?', slide: 6 },
    { id: 'jobs', label: 'Who Did His Jobs', range: '21-23', minutes: 2, teacher: 'The role swap in Sutera.', students: 'Which job changed most?', slide: 7 },
    { id: 'sicily', label: 'Sicily', range: '23-25', minutes: 2, teacher: 'A million Sicilians gone; the village still here.', students: 'Who runs the house now?', slide: 8 },
    { id: 'taishan', label: 'Gold Mountain Wives', range: '25-27', minutes: 2, teacher: 'Sicily and Taishan: new roles, with limits.', students: 'What changed, and what did not?', slide: 9 },
    { id: 'needs', label: 'Main Street', range: '27-29', minutes: 2, teacher: 'Each storefront met a need and carried a piece of home.', students: 'Which need comes first?', slide: 10 },
    { id: 'chinatown', label: 'Chinatown', range: '29-31', minutes: 2, teacher: 'District associations and the Six Companies.', students: 'Why did the associations matter so much?', slide: 11 },
    { id: 'world', label: 'Enclaves Everywhere', range: '31-33', minutes: 2, teacher: 'Singapore, Trinidad and Natal, the Irish, the Italians.', students: 'What did each carry?', slide: 12 },
    { id: 'hosay', label: 'Hosay', range: '33-35', minutes: 2, teacher: 'A festival carried from India, and 1884.', students: 'Why ban a procession?', slide: 13 },
    { id: 'degrees', label: 'Degrees', range: '35-37', minutes: 2, teacher: 'Words, riots, killings, laws.', students: 'Which step is worst for a whole people?', slide: 14 },
    { id: 'walls', label: 'Walls of Law', range: '37-39', minutes: 2, teacher: 'The laws, oldest at the bottom.', students: 'Who were the walls built against?', slide: 15 },
    { id: 'exclusion', label: 'The Act\'s Words', range: '39-42', minutes: 3, teacher: 'Read the Exclusion Act, and what it leaves out.', students: 'What does it not say?', slide: 16 },
    { id: 'dictation', label: 'Dictation Test', range: '42-44', minutes: 2, teacher: 'A test built to keep people out.', students: 'What was the test for?', slide: 17 },
    { id: 'connect', label: 'Make the Connection', range: '44-47', minutes: 3, teacher: 'Model 5.B on the loop.', students: 'Say how one step led to the next.', slide: 18 },
    { id: 'retell', label: 'Both Ends', range: '47-52', minutes: 5, teacher: 'Students redraw the two shores from memory; correct the myths here.', students: 'Retell the whole topic.', slide: 19 },
    { id: 'worktime', label: 'Work Time', range: '52-87', minutes: 35, teacher: 'Modules 05, 06, 07 and 10, in that order. Checkpoint 1 with no coach. Checkpoint 2 finishes at home if needed.', students: 'Skill Builder, Checkpoint 1, Evidence Lab, Checkpoint 2.', slide: 20 },
    { id: 'close', label: 'Landing Sentence', range: '87-89', minutes: 2, teacher: 'Land the answer and leave the 6.8 question open.', students: 'Say the topic in one sentence.', slide: 21 }
  ],

  quickLaunch: [
    { label: 'Student Lesson 6.7', url: '../unit-6/lesson-6-7-effects-of-migration.html' },
    { label: 'First & 10', url: '../unit-6/first-and-10-topic-6-7-effects-of-migration-capture.html' },
    { label: 'BeInTheRoom: The Return Certificate', url: '../beintheroom/unit-6/the-exclusion-hearing.html' },
    { label: 'Deep Reading', url: '../unit-6/deep-reading-topic-6-7-effects-of-migration.html' }
  ],

  projection: {
    storageKey: 'behistorical-topic-6-7-slide',
    title: 'Topic 6.7 Presentation',
    file: 'present-topic-6-7.html'
  },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'Women took over at home. Migrants built home away from home. Many hosts built walls.',
      subtitle: 'Causation, with Making Connections 5.B. One objective (how and why migration affected society), three Key Concepts, and four questions for every migration.',
      notes: {
        minutes: 2,
        keys: [
          'Spine: migration changed both ends of the journey',
          'LO H: how AND why migration affected society',
          'III.A: "tended to be" male; "in the home society"',
          'III.B: enclaves "helped transplant their culture"',
          'III.C: "various degrees"; "states attempted to regulate"',
          'Model 5.B on the exclusion loop',
          'Why migrants left is 6.6\'s; bridge only'
        ],
        land: [
          'CED p. 123. Learning objective H (Social Interactions and Organization): explain how and why new patterns of migration affected society from 1750 to 1900.',
          'KC-5.4.III.A: migrants tended to be male, leaving women to take on new roles in the home society that had been formerly occupied by men. KC-5.4.III.B: migrants often created ethnic enclaves in different parts of the world that helped transplant their culture into new environments. KC-5.4.III.C: receiving societies did not always embrace immigrants, as seen in the various degrees of ethnic and racial prejudice and the ways states attempted to regulate the increased flow of people across their borders.',
          'The reasoning process is Causation. For every migration ask four questions: who left, who stayed, what did the newcomers build, and how were they met? The suggested skill is 5.B, Making Connections, modeled once on the loop that ties the two ends together.',
          'The CED\'s illustrative examples are optional; the story uses the Chinese in Singapore and San Francisco, Indians in Trinidad and Natal, the Irish and Italians in the Americas, and both regulation examples (the Chinese Exclusion Act and the White Australia policy).',
          'Owns: all three Key Concepts. Bridge only: why migrants left and how they traveled (6.6); indenture as the way Indians reached Trinidad and Natal; anything after 1900 as a date in a clause (the 1901 Australian act is just past the period; the Exclusion Act\'s repeal in 1943).',
          'Myths, corrected on the retelling slide: "all migrants were men"; "migration changed only the place migrants reached"; "migration freed women"; "enclaves were just slums"; "prejudice was the same for every group"; "immigration laws treated everyone the same." Do not use "No Irish need apply" signs as evidence: how common they were is disputed.',
          'Five pictures are AI reconstructions, each labeled on the slide, each a different place: Singapore, Sicily, San Francisco, Western Australia and Taishan. They are scenes, never evidence. The Hosay slide shows a real photograph from the late 1800s; its exact date is uncertain. The Evidence Lab keeps the real documents. No picture shows violence.'
        ],
        ask: 'What is the one sentence I want every student to leave with?',
        listenFor: 'Migration changed both ends of the journey: most migrants were men, so women at home took on their roles; migrants built enclaves that carried their culture; and many receiving societies met them with prejudice and with laws to keep them out.',
        avoid: 'Avoid re-teaching why people left (6.6). Name it in one clause and move on.'
      }
    },
    {
      phase: 'beready', kind: 'beready-recall', eyebrow: 'BeReady · No Notes',
      title: 'Pull Topic 6.6 back from memory.',
      template: {
        questions: [
          { label: 'Topic 6.6', text: 'Name one reason people left home between 1750 and 1900.' },
          { label: 'Topic 6.6', text: 'Name one kind of migrant who did not choose freely to go.' },
          { label: 'Topic 6.6', text: 'Steamships made the trip faster. What else did they make possible?' }
        ],
        turn: 'Millions arrived somewhere new, and millions of families were left behind. Today: **what changed for both?**'
      },
      notes: {
        minutes: 4,
        keys: [
          'Fast answers, no reteaching',
          '1: famine, too little land, war, work abroad',
          '2: enslaved, indentured, convict',
          '3: coming home again',
          'Bridge: 6.6\'s hand-off'
        ],
        land: [
          'No notes. Take fast answers and do not reteach.',
          'Accept: famine, too little land, war, low prices, work abroad (1); enslaved Africans, indentured Indians or Chinese, convicts (2); going home again, once or many times, which 6.6 called return migration (3).',
          'Prompt 3 matters today: because many men planned to come home, they left their families behind. That is section II.',
          'The bridge is 6.6\'s hand-off: "Millions arrived somewhere new, and millions of families were left behind. What changed for both?"'
        ],
        ask: 'If the young men of a village leave for years, who does their work?',
        listenFor: 'Whoever stayed: wives, mothers, older men, children. That is section II.',
        ap: 'Retrieval plus bridge: 6.6 explained why people moved; 6.7 explains what their moving changed.'
      }
    },
    {
      phase: 'question', kind: 'frame-subtitle',
      title: 'When millions of people moved between 1750 and 1900, what changed in the places they left and the places they reached?',
      subtitle: 'The Singapore River about 1890: Chinese porters carry cargo from the lighters to the warehouses.',
      notes: {
        minutes: 1,
        keys: [
          'An AI reconstruction, labeled on the slide',
          'Singapore River, about 1890',
          'A British port where most people were Chinese',
          'Ask what changed here, and back home'
        ],
        land: [
          'The picture is an AI reconstruction, not a photograph: Chinese porters carrying sacks from wooden cargo lighters to the shophouses and warehouses on the Singapore River about 1890. It is labeled on the slide, and it is a scene, not evidence.',
          'Singapore was a British port that drew so many Chinese migrants that by the late 1800s most of its people were Chinese. Ask what migration changed here, and then what it changed in the villages these men came from. Keep the guesses: the lesson sorts them.',
          'Do not answer yet. Section III returns to Singapore as an enclave.'
        ],
        ask: 'What do you think changed here when so many migrants arrived, and what changed in the villages they left?',
        listenFor: 'Any guess: new neighborhoods, new languages and temples, fights over jobs; at home, families without their men.'
      }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Today\'s Road Map',
      title: 'Where we are going today.',
      template: {
        question: 'When millions of people moved between 1750 and 1900, what changed in the places they left and the places they reached?',
        stops: [
          { label: 'I', text: 'Who left: mostly young men' },
          { label: 'II', text: 'Who stayed, and what they took on' },
          { label: 'III', text: 'A home away from home' },
          { label: 'IV', text: 'Not always welcome' },
          { label: 'V', text: 'Walls of law' },
          { label: 'VI', text: 'Both ends, tied together' },
          { label: '✓', text: 'Women took over at home. Migrants built home away from home. Many hosts built walls.', key: true }
        ],
        thenLabel: 'Then',
        then: 'Skill Builder · Checkpoint 1 · Evidence Lab · Checkpoint 2'
      },
      notes: {
        minutes: 1,
        keys: [
          'The whole day before the reading',
          'I and II: the home end',
          'III to V: the receiving end',
          'Same headers as the reading and your outline'
        ],
        land: [
          'Read the six headers aloud before the First & 10, so students know the story\'s shape before they meet its details. Every story slide\'s eyebrow names its section (I to VI).',
          'Sections I and II are KC-5.4.III.A (the home end). Section III is KC-5.4.III.B (enclaves). Sections IV and V are KC-5.4.III.C (prejudice and laws). Section VI ties the two ends together and answers the objective.'
        ],
        ask: 'Which end do you think changed more, the place migrants left or the place they reached?',
        listenFor: 'Any reasoned guess; return to it on the both-ends slide.'
      }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10',
      title: 'Read for both ends.',
      subtitle: 'For every migration: who left, who stayed, what did the newcomers build, and how were they met?',
      action: { label: 'Open First & 10', url: '../unit-6/first-and-10-topic-6-7-effects-of-migration-capture.html' },
      notes: {
        minutes: 13,
        keys: [
          'Read "Both Ends of the Journey" in class',
          'Students build a two-column table as they read',
          'Q1 and Q2 Causation; Q3 Making Connections',
          'Answers reach Canvas via Gather'
        ],
        land: [
          'Students read "Both Ends of the Journey" in class. The slides that follow retell it with evidence, so they are retrieval, not a first telling.',
          'Circulate for students who keep two columns, The place they left and The place they reached, and add to both as they read.',
          'Questions 01 and 02 are Causation (how migration changed women\'s lives in Sicily or Taishan; one enclave\'s need and the culture it carried); question 03 is Making Connections, on the Chinese Exclusion Act and the Gold Mountain wives. The answers reach Canvas through Gather All My Work.'
        ],
        ask: 'Which section of the reading surprised you?',
        listenFor: 'Any section, with a reason. Many students are surprised by the home end.'
      }
    },
    {
      phase: 'wholeft', kind: 'perspective-bands', eyebrow: 'I · Who Left: Mostly Young Men',
      kc: 'KC-5.4.III.A', title: 'Most who crossed were young men.',
      footer: 'The exception: **Irish women** left in about equal numbers, many to work as **servants**.',
      template: {
        voices: [
          { name: 'Chinese', label: 'Who left', priority: 'Mostly young men, many planning to come home', responseLabel: 'The evidence', response: 'More than **25** Chinese men for every Chinese woman in the United States, 1890' },
          { name: 'Indians', label: 'Who left', priority: 'Mostly men, on indenture contracts', responseLabel: 'The evidence', response: 'A rule of **40 women for every 100 men**: few had been going' },
          { name: 'Sicilians', label: 'Who left', priority: 'Mostly men, many planning to come home', responseLabel: 'The evidence', response: 'More than **a million** left, 1880 to 1914' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Chinese in the US, 1890: more than 25 men per woman',
          'Indian indenture: 40 women per 100 men, often fewer',
          'Sicily: more than a million, 1880 to 1914, mostly men',
          'The Irish: women about equal; many servants',
          '"Tended to be": a pattern with an exception'
        ],
        land: [
          'Most of the people who crossed oceans for work were young men, and many planned to come home. The 1890 United States census counted more than 25 Chinese men for every Chinese woman (about 27 to 1 in its own tables).',
          'Indian indentured workers were mostly men too. From 1868 the Government of India required recruiters to send 40 women for every 100 men, a rule made because so few women had been going.',
          'More than a million Sicilians left their island between 1880 and 1914, most of them men.',
          'The CED says migrants "tended to be" male, and it means tended. Irish women left in about the same numbers as Irish men, and many went alone, to work as servants in American cities. A pattern with an exception is still a pattern.'
        ],
        ask: 'Why does the CED say migrants "tended to be" male, and not that they were all men?',
        listenFor: 'Because most were men but not all: the Irish sent women and men in about equal numbers.'
      }
    },
    {
      phase: 'jobs', kind: 'role-swap', eyebrow: 'II · Who Stayed, and What They Took On',
      kc: 'KC-5.4.III.A', title: 'When the husband went to America, who did his jobs?',
      template: {
        place: 'Sutera, Sicily, 1880 to 1920',
        before: { label: 'Before he left', who: 'The husband' },
        after: { label: 'While he was away', who: 'The wife' },
        jobsLabel: 'The job',
        jobs: [
          { job: 'Big purchases', before: 'Husband and wife decided together', after: 'She decided **alone**, with the **remittances**' },
          { job: 'Houses', before: 'Land, not houses, showed a man\'s wealth', after: 'A house **she bought or built** showed her standing' },
          { job: 'Officials', before: 'He dealt with the town and the landlord', after: 'She went to the **town officials** herself' }
        ],
        keptLabel: 'What did not change',
        kept: 'The money still came from **him**, and the family depended on whether he kept sending it.'
      },
      notes: {
        minutes: 2,
        keys: [
          'KC-5.4.III.A: "in the home society"',
          'Sutera: one Sicilian town a historian studied',
          'Purchases, houses, officials',
          'New roles, but the money still came from him'
        ],
        land: [
          'KC-5.4.III.A is about the place migrants left, not the place they reached. The women in it are the wives, mothers and daughters who stayed.',
          'A historian who studied one Sicilian town, Sutera, found that wives had always handled the family\'s everyday money; with their husbands in America they also made the big decisions alone, bought or built houses, and went to the town officials themselves.',
          'The bottom line matters as much as the swap: these were new roles, but the money still came from the men abroad, and in Taishan most wives also lived inside their husbands\' families.'
        ],
        ask: 'Which of these jobs do you think changed a wife\'s life the most, and why?',
        listenFor: 'Any job with a reason. Money and dealing with officials took women into public life they had not been part of before.'
      }
    },
    {
      phase: 'sicily', kind: 'cine-lower', eyebrow: 'II · Who Stayed · Sicily',
      kc: 'KC-5.4.III.A', title: 'The men were in America. The village was still here.',
      footer: 'Most came home. Some stopped sending money. **A few never returned.**',
      template: {
        beats: [
          { label: '1880 to 1914', text: 'More than **a million** Sicilians leave, most of them men.' },
          { label: 'Letters', text: 'Letters and **money** come back across the ocean.' },
          { label: 'At home', text: 'Wives make big decisions **alone** and face the officials.' },
          { label: 'Years', key: true, text: 'A husband\'s absence could last **years**, or for good.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'An AI reconstruction: a Sicilian hill town, about 1900',
          'More than a million Sicilians left, 1880 to 1914',
          'Remittances: money sent home',
          'Some husbands came back; some never did'
        ],
        land: [
          'The picture is an AI reconstruction: a woman in a Sicilian hill town about 1900 reading a letter, with her child and an older woman in black in the doorway, a donkey loaded with baskets, and no man of working age in sight. It is a scene, not evidence.',
          'More than a million Sicilians left between 1880 and 1914, most of them men, and many planned to come back. Money they sent home, called remittances, paid for land and houses.',
          'In Sutera, the historian found, most migrants came home again, some stopped writing or sending money, and a few never returned. For the women at home, the new roles could last for years, or for good.'
        ],
        ask: 'If you were the wife in this picture, what would you have to decide this week that you and your husband used to decide together?',
        listenFor: 'What to buy or sell, how to spend the money, what to tell the landlord or the town, what to do about the children.'
      }
    },
    {
      phase: 'taishan', kind: 'balance', eyebrow: 'II · Who Stayed · Gold Mountain Wives',
      kc: 'KC-5.4.III.A', title: 'Two places, new work for wives.',
      template: {
        jobLabel: 'New role', job: 'More on her own',
        left: { tag: 'Italy', name: 'Sutera, Sicily', when: '1880 to 1920', text: 'Wives bought or built houses on their own and faced officials while men were away.' },
        right: { tag: 'China', name: 'Taishan, Guangdong', when: '1880s on', text: '"Gold Mountain wives" raised the children without their husbands, often for decades. Some ran the whole household.' },
        claimLabel: 'New roles, with limits',
        claim: 'Wives did more on their own, on money sent from **abroad**; most Taishan wives still lived in the **husband\'s family**.'
      },
      notes: {
        minutes: 2,
        keys: [
          'Taishan: a county near Canton that sent many men to California',
          '"Gold Mountain": what villagers called California',
          'Visits home every few years; wives stayed',
          'American law kept many wives from joining',
          'New roles, with limits'
        ],
        land: [
          'Taishan (then called Xinning), a county in Guangdong near Canton, sent many of the Chinese who went to California. Villagers called California "Gold Mountain", and the wives who stayed behind "Gold Mountain wives."',
          'A man might come home for a visit every few years, father a child, and leave again. His wife raised the children without him, often for decades, on money he sent home, and some wives ran the whole household; a review of Madeline Hsu\'s study says these were often the wives who had outlived their husband\'s parents. Many families chose to keep wives in the village, and after 1875 American law also kept most of them from joining their husbands: that is section V, and the connection on slide 18.',
          'Put the two places side by side: new work, done by women in two societies with almost nothing else in common. And the same limit: these were new roles paid for with money from abroad. In Taishan most wives also lived with their husbands\' parents and answered to them.'
        ],
        ask: 'What changed for these women, and what did not?',
        listenFor: 'In Sutera they made big decisions alone and faced officials, and some bought or built houses; in Taishan they raised children without their husbands, and some ran the whole household. They still depended on his money, and in Taishan most lived in the husband\'s family.'
      }
    },
    {
      phase: 'needs', kind: 'main-street', eyebrow: 'III · A Home Away from Home',
      kc: 'KC-5.4.III.B', title: 'What a newcomer found in Chinatown.',
      template: {
        street: 'Dupont Street',
        place: 'San Francisco, 1880s',
        needLabel: 'The need',
        carriedLabel: 'Carried from home',
        fronts: [
          { name: 'District association', need: 'A bed, a loan, help with legal trouble', carried: 'People from the same home districts' },
          { name: 'Temple', need: 'A place to pray and to mark festivals', carried: 'Chinese gods and holidays' },
          { name: 'Store', need: 'Food from home', carried: 'Rice, tea, dried goods' },
          { name: 'Theater', need: 'Something to do on a day off', carried: 'Cantonese opera' },
          { name: 'Newspaper', need: 'News in his own language', carried: 'Written Chinese' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'KC-5.4.III.B: "helped transplant their culture"',
          'Each front: a need met, a piece of home carried',
          'Enclave = ethnic enclave, in the vocabulary',
          'Dupont Street: Chinatown\'s main street then'
        ],
        land: [
          'A migrant who arrived in a strange city needed a bed, a job, someone who spoke his language, food he knew, a place to worship and someone to lend him money or settle a quarrel. The fastest place to find all of that was a neighborhood of people from home: an ethnic enclave.',
          'Read the street from left to right. Each front met a need, and each carried a piece of home: the CED\'s words are that enclaves "helped transplant their culture into new environments."',
          'Dupont Street was the main street of San Francisco\'s Chinatown in the 1880s (today Grant Avenue). Ask students which need a newcomer would have had first.'
        ],
        ask: 'Which of these would a newcomer need on his first day, and which would matter more after a year?',
        listenFor: 'A bed and a job first; the temple, the theater and the newspaper are how a place starts to feel like home.'
      }
    },
    {
      phase: 'chinatown', kind: 'cine-lower', eyebrow: 'III · A Home Away from Home · San Francisco',
      kc: 'KC-5.4.III.B', title: 'The associations did a family\'s work.',
      footer: 'Chinatown carried **Chinese life** to California, not only Chinese workers.',
      template: {
        beats: [
          { label: 'District', text: 'Men from the same home **districts** form associations.' },
          { label: 'Help', text: 'They **house** newcomers, **lend** money and help with legal trouble.' },
          { label: 'Six Companies', text: 'Joined together, they **settle disputes** and speak for the community.' },
          { label: 'Mostly men', key: true, text: 'For men whose wives were in China, the association was the nearest thing to **family**.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'An AI reconstruction: Chinatown, about 1885',
          'District associations, by home district',
          'The Six Companies: disputes, a voice to the city',
          'A mostly male enclave leaned on them'
        ],
        land: [
          'The picture is an AI reconstruction of a Chinatown street in San Francisco about 1885 on a foggy morning: shops with dried fish and vegetables, lanterns, men with queues, a man with baskets on a shoulder pole. It is a scene, not evidence. A real picture of Chinatown, from Harper\'s Weekly in 1880, is in the Evidence Lab.',
          'District associations, formed by men from the same home districts in Guangdong, housed newcomers, lent money and helped with legal trouble. Joined together as the Chinese Six Companies, they settled disputes and spoke for the community to the city and the public.',
          'Remember the ratio from section I: across the United States, more than 25 Chinese men for every woman. For men whose wives were in China, the associations did much of what a family would have done. Keep that thought: it comes back on slide 18.'
        ],
        ask: 'Why might the associations have mattered even more in a neighborhood that was almost all men?',
        listenFor: 'With no wives or families nearby, men needed someone else to help, lend, house and speak for them.'
      }
    },
    {
      phase: 'world', kind: 'ledger', eyebrow: 'III · A Home Away from Home · Around the World',
      kc: 'KC-5.4.III.B', title: 'Enclaves everywhere migrants went.',
      template: {
        rows: [
          { mark: 'S', name: 'Chinese', tool: 'Singapore: clan associations, temples, shophouses', result: 'Chinese life, not only work.' },
          { mark: 'T', name: 'Indians', tool: 'Trinidad and Natal: their languages, religions, festivals', result: 'India carried into sugar colonies.' },
          { mark: 'B', name: 'Irish', tool: 'Boston and New York: Catholic parishes and schools', result: 'help in hard times.' },
          { mark: 'BA', name: 'Italians', tool: 'Buenos Aires and New York: mutual aid societies, saints\' festivals', result: 'help when members fell sick.' }
        ],
        payoffLabel: 'Every enclave',
        payoff: 'carried culture into a new place'
      },
      notes: {
        minutes: 2,
        keys: [
          'Singapore: mostly Chinese by the late 1800s',
          'Indians to Trinidad from 1845, Natal from 1860',
          'Irish parishes: church, school, help',
          'Unione e Benevolenza, Buenos Aires, 1858',
          'Four of the CED\'s optional examples'
        ],
        land: [
          'Singapore was a British port that drew Chinese migrants until most of its people were Chinese. Clan and dialect associations, temples and shophouses on the river made Chinese life there, not only Chinese work.',
          'Indian indentured workers reached Trinidad from 1845 and Natal, in southern Africa, from 1860. They brought their languages, their religions and their festivals. The next slide is one of those festivals.',
          'Irish Catholic parishes in Boston, New York and Philadelphia were churches, schools and help in hard times. Italians built mutual aid societies, whose members paid in so any of them could get a doctor\'s care when sick and help with a funeral; in Buenos Aires, Unione e Benevolenza dates from 1858. In New York, Italian neighborhoods held their own saints\' festivals.',
          'These are the CED\'s optional examples of migrant ethnic enclaves. Students need one or two, used well, not all of them.'
        ],
        ask: 'What did every one of these enclaves have in common?',
        listenFor: 'Each met newcomers\' needs and carried a piece of home: language, faith, food or festivals.'
      }
    },
    {
      phase: 'hosay', kind: 'cine-lower', eyebrow: 'III · A Home Away from Home · Hosay in Trinidad',
      kc: 'KC-5.4.III.B', title: 'A festival carried from India.',
      footer: 'A festival brought from India became **Trinidad\'s**. In **1884** the colony\'s police fired on it.',
      template: {
        beats: [
          { label: '1845', text: 'The first Indian indentured workers reach **Trinidad**.' },
          { label: 'Muharram', text: 'Each year, processions carry decorated **tomb models** to tassa drums.' },
          { label: 'Shared', text: 'Indians of different faiths, and some **Afro-Trinidadians**, take part.' },
          { label: '30 Oct. 1884', key: true, text: 'Processions are banned from San Fernando; police fire, and at least **9** are killed (one count: 22).' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'A real photograph: Hosay in Trinidad, late 1800s',
          'Muharram: mourning for Husayn, grandson of Muhammad',
          'Tadjahs: decorated tomb models; tassa drums',
          'Shared beyond one faith',
          '1884: a ban, then gunfire; the bridge to section IV'
        ],
        land: [
          'The picture is a real photograph of Hosay in Trinidad. The copy online dates it March 1885, but Muharram fell in October that year, so treat the date as uncertain. It shows three tall decorated models of Husayn\'s tomb on wheeled carts in front of a cane field, and a large crowd around them. The same photograph is in the Evidence Lab.',
          'In India, Muharram processions mourn Husayn, the grandson of the Prophet Muhammad, who was killed at Karbala in 680. Indian workers carried the procession to Trinidad, where it was called Hosay, and it became a yearly festival that Indians of different faiths, and some Afro-Trinidadians, took part in. That is an enclave transplanting its culture.',
          'In 1884 the colonial government banned the processions from entering the town of San Fernando. On 30 October, when the processions came on, police fired: at least nine people were killed (one historian counts 22) and about a hundred were wounded. A festival carried from home met a government that did not want it: that is the bridge to section IV.'
        ],
        ask: 'Why might a colonial government be afraid of a festival like this?',
        listenFor: 'Large crowds of workers in the streets; a community showing its own strength and culture; fear of disorder.'
      }
    },
    {
      phase: 'degrees', kind: 'compounding-stairs', eyebrow: 'IV · Not Always Welcome',
      kc: 'KC-5.4.III.C', title: 'Prejudice came in degrees.',
      footer: 'Europeans could become **citizens**. The Chinese **could not**.',
      template: {
        steps: [
          { label: 'Words', text: 'San Francisco, 1877: "The Chinese must go!"' },
          { label: 'Riots', text: 'Philadelphia, 1844: mobs burn two **Catholic churches**.' },
          { label: 'Killings', text: 'Rock Springs, 1885: at least **28** Chinese miners. New Orleans, 1891: **11** Italians.' },
          { label: 'Laws', text: 'A law names one people: 1882.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'KC-5.4.III.C: "various degrees"',
          'Kearney: himself an immigrant from Ireland',
          'Philadelphia 1844: St. Michael\'s and St. Augustine\'s',
          'Rock Springs 1885: no one convicted',
          'New Orleans 1891: eleven men held after a murder',
          'Racial as well as religious'
        ],
        land: [
          'Receiving societies wanted migrant labor, but many did not want the migrants. The CED says prejudice came in "various degrees", and the stairs show the range.',
          'Words: in San Francisco, a party led by Denis Kearney, himself an immigrant from Ireland, made "The Chinese must go!" its slogan. Riots: in Philadelphia in 1844, anti-Catholic mobs burned two Catholic churches, St. Michael\'s and St. Augustine\'s, and people were killed in the street fighting. Killings: at Rock Springs, Wyoming, in 1885, white miners killed at least 28 Chinese miners, and no one was convicted; in New Orleans in 1891, a mob killed eleven Italian men who had been held in jail after the murder of the city\'s police chief. The Hosay killings of 1884 on the Hosay slide were a government\'s own police.',
          'The top step is worst for a whole people: a law that names them. Prejudice was racial as well as religious. European migrants who had lived in the United States long enough could become citizens. The Chinese could not: the Exclusion Act said so (slide 16).',
          'Do not use "No Irish need apply" signs as evidence: how common they were is disputed.'
        ],
        ask: 'Why is a law worse for a whole people than a riot, even though a riot is more violent?',
        listenFor: 'A riot ends; a law lasts for years and applies to everyone in the group, everywhere in the country.'
      }
    },
    {
      phase: 'walls', kind: 'brick-wall', eyebrow: 'V · Walls of Law',
      kc: 'KC-5.4.III.C', title: 'States built walls against migrants from Asia, one law at a time.',
      template: {
        bricks: [
          { year: '1855', place: 'Victoria', law: 'Chinese immigration act', did: 'A **£10** tax on each Chinese man who came' },
          { year: '1875', place: 'United States', law: 'Page Act', did: 'Kept most **Chinese women** from coming' },
          { year: '1882', place: 'United States', law: 'Chinese Exclusion Act', did: 'No Chinese **laborers** for ten years', key: true },
          { year: '1885', place: 'Canada', law: 'Chinese Immigration Act', did: 'A **$50** head tax' },
          { year: '1897', place: 'Natal', law: 'Immigration Restriction Act', did: 'A **European-language** test, aimed at Indians' },
          { year: '1901', place: 'Australia', law: 'Immigration Restriction Act', did: 'A **dictation test**: 50 words' }
        ],
        againstLabel: 'Built against',
        against: 'Migrants from **China** and **India**',
        arrow: 'Lawmakers studied and copied the laws of other countries.',
        ground: 'Oldest at the bottom'
      },
      notes: {
        minutes: 2,
        keys: [
          'KC-5.4.III.C: "states attempted to regulate"',
          'Victoria 1855: £10 a head, a limit per ship',
          'Page Act 1875; Exclusion Act 1882',
          'Canada 1885: $50, raised later',
          'Natal 1897 and Australia 1901: tests, not names',
          'The CED\'s examples: Exclusion Act, White Australia'
        ],
        land: [
          'States began to control who could cross their borders, and many of the best-known walls were built against Asian migrants. Read the wall from the bottom up.',
          '1855, the colony of Victoria in Australia: a £10 tax on each Chinese man who arrived, and a limit on how many a ship could carry. 1875, the United States: the Page Act barred women brought in for prostitution and had American consuls in Asia check women before they sailed, and officials screened Chinese women so hard, before they sailed and again when they landed, that few Chinese women came after 1875. 1882: the Chinese Exclusion Act (next slide). 1885, Canada: a $50 head tax on most Chinese immigrants (merchants and students were exempt), raised later.',
          '1897, Natal: a test in a European language that let officials keep out Indians without naming them. 1901, Australia, just past the period: the same idea as a dictation test, on which the White Australia policy was built (slide 17).',
          'The later laws copied the earlier ones: Natal\'s test was taken up in Australia. The CED\'s two examples of regulation, the Chinese Exclusion Act and the White Australia policy, are both on this wall.'
        ],
        ask: 'Natal and Australia never named Indians or Chinese in their tests. Why use a test instead?',
        listenFor: 'A test kept the same people out without saying so; the officer decided who took it and in what language.'
      }
    },
    {
      phase: 'exclusion', kind: 'fine-print', eyebrow: 'V · Walls of Law · The Chinese Exclusion Act',
      kc: 'KC-5.4.III.C', title: 'The law, in its own words.',
      footer: 'Renewed in **1892**, made permanent in **1902**, not repealed until **1943**.',
      template: {
        docTitle: 'An Act to Execute Certain Treaty Stipulations Relating to Chinese',
        quoted: true,
        notesLabel: 'What it means',
        clauses: [
          { n: 'Preamble', text: 'Whereas, in the opinion of the Government ... the coming of Chinese laborers to this country endangers the good order of certain localities ...', note: 'The reason given: Chinese **laborers** are a danger.' },
          { n: 'Sec. 1', text: '... until the expiration of ten years ... the coming of Chinese laborers to the United States be, and the same is hereby, suspended ...', note: 'No Chinese laborers for **ten years**.', key: true },
          { n: 'Sec. 14', text: 'That hereafter no State court or court of the United States shall admit Chinese to citizenship ...', note: 'No Chinese immigrant could become a **citizen**.' },
          { n: 'Sec. 15', text: '... "Chinese laborers," wherever used in this act, shall be construed to mean both skilled and unskilled laborers and Chinese employed in mining.', note: 'Skilled or not, a **worker** was shut out.' }
        ],
        missing: { text: 'None of these clauses names women.', note: 'The **Page Act** of 1875 had already kept most Chinese women out. Together, the laws kept wives in China.' },
        source: 'Chinese Exclusion Act, 1882, as printed by the Avalon Project, Yale Law School.'
      },
      notes: {
        minutes: 3,
        keys: [
          'A document, quoted word for word',
          'The reason: "endangers the good order"',
          'Sec. 1: laborers suspended for ten years',
          'Sec. 14: no citizenship',
          'Others, such as merchants, could still come',
          'What it leaves out: women'
        ],
        land: [
          'This slide quotes the act itself, cut with ellipses but not reworded. Read the left column aloud, then the notes.',
          'The preamble gives the reason: the coming of Chinese laborers "endangers the good order of certain localities." Section 1 suspended their coming for ten years. Section 14 said no court could admit Chinese to citizenship, which is the racial line on the degrees slide: Europeans could be naturalized; the Chinese could not. Section 15 made "laborers" mean skilled and unskilled workers and miners.',
          'Chinese who were not laborers, such as merchants, teachers, students and travelers, could still come, under the 1880 treaty the act carried out.',
          'What it leaves out: the act does not name women. It did not need to. The Page Act of 1875 had already kept most Chinese women out, and with laborers barred, few wives could join their husbands. That is the thread to slide 18.',
          'The act was renewed in 1892, made permanent in 1902, and not repealed until 1943. It is the Primary Source in Module 08.'
        ],
        ask: 'The act never mentions wives. How could it still keep Chinese families apart?',
        listenFor: 'Laborers could not come in, the Page Act had already kept women out, and the cost and risk of going back and forth kept families apart; so wives stayed in China.'
      }
    },
    {
      phase: 'dictation', kind: 'cine-lower', eyebrow: 'V · Walls of Law · The Dictation Test',
      kc: 'KC-5.4.III.C', title: 'A test built to keep people out.',
      footer: 'The **White Australia policy** was built on this test.',
      template: {
        beats: [
          { label: '1901', text: 'Australia\'s new parliament passes the **Immigration Restriction Act**.' },
          { label: '50 words', text: 'An officer reads **50 words** for the traveler to write down.' },
          { label: 'Any language', text: 'In **any European language** the officer chose.' },
          { label: '1902 to 1909', key: true, text: 'Only **52** of **1,359** people who took it passed.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'An AI reconstruction: a West Australian wharf, about 1902',
          '1901: just past the period, the CED\'s White Australia example',
          'The idea copied from Natal, 1897',
          'The officer chose the language',
          '52 of 1,359 passed, 1902 to 1909'
        ],
        land: [
          'The picture is an AI reconstruction of a customs officer on a wharf in Western Australia about 1902, reading to an arriving passenger. It is a scene, not evidence, and it shows no real person.',
          'The Immigration Restriction Act of 1901, passed by Australia\'s first federal parliament, let an officer give any arriving person a dictation test of 50 words in any European language the officer chose. Because the officer chose who took it and in what language, the test could keep out anyone the officer wished to keep out, without the law naming them.',
          'Between 1902 and 1909, only 52 of the 1,359 people who took the test passed it. The White Australia policy, one of the CED\'s two examples of regulation, was built on it.',
          '1901 is just past the period of the Key Concept. It belongs here because it is the same idea as Natal\'s test of 1897, and because the CED names the policy.'
        ],
        ask: 'If the officer could choose any European language, what was the test really testing?',
        listenFor: 'Not reading or writing: whether the officer wanted the person in the country.'
      }
    },
    {
      phase: 'connect', kind: 'feedback-loop', eyebrow: 'VI · Both Ends, Tied Together · Make the Connection',
      kc: 'Unit 6: Learning Objective H', title: 'Make the connection: how one law tied both ends together.',
      template: {
        centerLabel: 'The connection',
        center: 'Each step fed the next, and the last fed the first.',
        nodes: [
          { tag: 'United States', name: 'Exclusion laws', text: 'The Page Act and the 1882 act kept Chinese wives out', key: true },
          { tag: 'Taishan', name: 'Wives at home', text: 'Gold Mountain wives raised children without their husbands, often for decades' },
          { tag: 'San Francisco', name: 'Chinatown of men', text: 'Mostly men: 25 to 1 across the U.S., 1890' },
          { tag: 'Washington, 1892', name: 'Prejudice grows', text: 'A House report: they "have no families here"; exclusion renewed' }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          '5.B: how one development relates to another',
          'Laws kept wives out (III.C)',
          'So wives raised children without their husbands in Taishan (III.A)',
          'So Chinatown stayed mostly men (III.B)',
          '1892: a House report used it to renew exclusion',
          'Both ends tied together'
        ],
        land: [
          'Model the skill: name two developments, say how one led to the other, and give a fact for each link. 5.B asks students to explain how a historical development relates to another.',
          'Go around the loop. The exclusion laws kept Chinese wives out of the United States (KC-5.4.III.C). So many wives stayed in Taishan and raised children without their husbands for decades (KC-5.4.III.A). So Chinatown stayed a community mostly of men (across the United States, more than 25 Chinese men for every woman in 1890), who leaned even harder on the district associations (KC-5.4.III.B).',
          'And the loop closed. In 1892, the year Congress renewed exclusion, a House committee report said of the Chinese: "They, as a rule, have no families here", and used that as a reason to keep them out. The laws made the community mostly men, and the mostly male community was then used to defend the laws.',
          'That is why the slide is a loop and not a line: each development made the next one stronger.'
        ],
        ask: 'Pick one arrow. What is the cause, what is the effect, and what fact proves the link?',
        listenFor: 'For example: exclusion kept wives in China, so women in Taishan raised children without their husbands for decades; or a community of men was used in 1892 to argue for renewing exclusion.'
      }
    },
    {
      retelling: true, phase: 'retell', kind: 'both-ends', eyebrow: 'Put It Together · The Whole Topic',
      title: 'Migration changed both ends of the journey.',
      footer: 'Women took over at home. Migrants built home away from home. **Many hosts built walls.**',
      template: {
        seaLabel: 'Between them',
        left: { label: 'The place they left', name: 'Home society', items: ['Mostly **men** left', 'Wives ran **money, land and households**', 'The family was still **his**'] },
        right: { label: 'The place they reached', name: 'Receiving society', items: ['Migrants built **ethnic enclaves**', 'Enclaves carried **language, faith, festivals**', '**Prejudice**, from riots to killings', '**Laws** taxed, tested or shut them out'] },
        crossings: [
          { dir: 'out', text: 'Young men went out for work' },
          { dir: 'back', text: 'Letters and **remittances** came back' },
          { dir: 'blocked', text: 'Laws kept **wives** from joining' }
        ]
      },
      notes: {
        minutes: 5,
        keys: [
          'Show it, hide it, redraw from memory',
          'Left shore: KC-5.4.III.A',
          'Right shore: KC-5.4.III.B and C',
          'The middle: what tied the two ends',
          'Cells are labels; students explain the links',
          'Correct the myths from these shores'
        ],
        land: [
          'This is the slide the lesson drives toward. Show it, then hide it and have students redraw the two shores and the water between them from memory.',
          'The left shore is the home society (KC-5.4.III.A). The right shore is the receiving society: enclaves (KC-5.4.III.B), and prejudice and laws (KC-5.4.III.C). The middle is what tied them: men going out, money coming back, and laws that kept families apart. Together they answer learning objective H: how and why migration affected society.',
          'The cells stay short labels on purpose. The slide shows the First & 10\'s example of a connection; Checkpoint 2 lets students use it or make their own, and asks them to explain each link in their own words.',
          'Myths, corrected from these shores. "All migrants were men": the left shore says mostly; the Irish sent women too. "Migration changed only the place migrants reached": there is a whole left shore. "Migration freed women": the family was still his. "Enclaves were just slums": they carried language, faith and festivals. "Prejudice was the same for everyone": from riots to killings to laws. "Immigration laws treated everyone the same": they were aimed at Chinese and Indian migrants.'
        ],
        ask: 'Which arrow in the middle connects the two shores most strongly, and why?',
        listenFor: 'Any arrow with a reason. The blocked arrow ties the most together: laws on one shore kept wives on the other.'
      }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Work Time · Modules 05, 06, 07, 10',
      title: 'Now you do the history.',
      footer: 'In this order. Checkpoint 2 not finished in class? It is homework.',
      template: {
        modules: [
          { code: 'Module 05', name: 'Skill Builder', note: 'Make a connection of your own.', url: '../unit-6/lesson-6-7-effects-of-migration.html#modules' },
          { code: 'Module 06', name: 'Checkpoint 1', note: 'On your own, no coach.', url: '../unit-6/lesson-6-7-effects-of-migration.html#modules' },
          { code: 'Module 07', name: 'Evidence Lab', note: 'The 1882 law, a cartoon, two pictures, a report and the map.', url: '../unit-6/lesson-6-7-effects-of-migration.html#modules' },
          { code: 'Module 10', name: 'Checkpoint 2', note: 'Draft, work with Socrates, revise.', url: '../unit-6/lesson-6-7-effects-of-migration.html#modules' }
        ]
      },
      notes: {
        minutes: 35,
        keys: [
          'All four required today, in order',
          'Skill Builder: a connection of their own (5.B)',
          'Checkpoint 1: no coach',
          'Evidence Lab: the documents and the map',
          'Checkpoint 2 unfinished = homework',
          'Early finishers: Primary Source or BeInTheRoom'
        ],
        land: [
          'Modules 05, 06, 07 and 10 are required today, with the First & 10 (the build\'s call, story draft call 11). Each button opens the lesson page.',
          'The Skill Builder (Module 05) teaches 5.B, then asks students to make a connection the deck did not model: mostly male migration and the women at home, or an enclave and the prejudice it met.',
          'Checkpoint 1 (Module 06), with no coach, asks for one effect at home, one enclave and what it carried, and one degree of prejudice and one law. Give feedback in the room.',
          'The Evidence Lab (Module 07) holds the real documents: the Exclusion Act, the Harper\'s Weekly picture of Chinatown (1880), and the map of enclaves and laws.',
          'Checkpoint 2 (Module 10) is the objective: how and why migration affected society at both ends, with a connection between them. Socrates is told the skill is Causation. The revised answer in the box is what goes to Canvas.',
          'Early finishers, optional: the Primary Source (Module 08), the Chinese Exclusion Act, or the BeInTheRoom, The Return Certificate.'
        ],
        ask: 'Does your answer name a change at home and a change abroad, and say how one relates to the other?',
        listenFor: 'Skill Builder: both developments named and how one made the other more likely. Checkpoint 1: a specific example for each Key Concept. Checkpoint 2: both ends, with causes and evidence.'
      }
    },
    {
      phase: 'close', kind: 'frame-subtitle',
      title: 'Women took over at home. Migrants built home away from home. Many hosts built walls.',
      subtitle: 'Next, in 6.8: ideas, conquest, resistance, trade and migration. Which change mattered most?',
      notes: {
        minutes: 2,
        keys: [
          'A Taishan village in the 1890s',
          'The wife who stayed',
          'The sentence answers the objective',
          'Hand off to 6.8'
        ],
        land: [
          'The picture is an AI reconstruction: a village in Taishan, Guangdong, in the 1890s, with a woman at work in front of grey brick houses and rice fields. It is a scene, not evidence. It ends the story where the 5.B loop began: with a wife who stayed.',
          'This sentence answers learning objective H at both ends: migration changed the place migrants left (women took on new roles) and the place they reached (enclaves, prejudice and laws).',
          'Leave the 6.8 question open: of all the changes in Unit 6 (ideas, conquest, resistance, trade and migration), which mattered most? Do not answer it.'
        ],
        ask: 'What is the one-sentence answer to Topic 6.7?',
        listenFor: 'Migration changed both ends of the journey: women at home took on men\'s roles, migrants built enclaves that carried their culture, and many receiving societies met them with prejudice and laws.'
      }
    }
  ]
};
