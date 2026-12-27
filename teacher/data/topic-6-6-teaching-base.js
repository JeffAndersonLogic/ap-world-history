/*
 * Topic 6.6 canonical Teaching OS source.
 * CED: Fall 2026 pp. 121 and 122 (scripts/lib/ced-source/unit-6.js). Two
 * learning objectives: F, explain how various environmental factors
 * contributed to the development of varied patterns of migration from 1750
 * to 1900; G, the same for various economic factors. Key Concepts KC-5.4.I,
 * KC-5.4.I.B, KC-5.4.II.A and KC-5.4.II.B. Reasoning process: Causation.
 * Suggested skill: 5.B Making Connections.
 * Illustrative examples (optional, "not in any way ... required"): return of
 * migrants (Japanese agricultural workers in the Pacific; Lebanese merchants
 * in the Americas; Italian industrial workers in Argentina) and migrants
 * (Irish to the United States; British engineers and geologists to South
 * Asia and Africa). The story uses all five, each inside a claim. Chinese
 * and Indian indenture, enslavement and convict labor are in the Key Concept
 * itself, so they are required.
 * Story: docs/TOPIC-6-6-STORY-DRAFT.md, approval delegated to the independent
 * reviewer loop (Jeff's standing rule of 2026-10-12). First & 10 "A Reason
 * to Leave, a Way to Go" is written from the same story, and this deck
 * retells it.
 * Spine: more people moved, and moved farther, because a reason to leave
 * (more people than the land could feed, crop failure and war), a way to go
 * (steamships and railways, fast, regular and two-way, to cities) and work at
 * the other end came together; who decided was not the same for everyone.
 * Wall version: A reason to leave, a way to go, and work at the other end.
 * Many chose. Many did not.
 * Retelling slide: the departure board (phase 'retell').
 *
 * Built in the lesson shape (docs/PRESENTATION-AUTHORING.md section 7), with
 * Topics 4.4 and 6.5 as the models: `outline` is the teaching outline the
 * briefing opens on; a road map before the First & 10 shows the same section
 * headers; every story slide's eyebrow names its section; no projected slide
 * carries a minute count; the myths live in `outline.watch` and the retelling
 * notes; one Work Time launch pad follows the retelling slide.
 *
 * 5.B is modeled on abolition and Indian indenture (phase 'connect'), the
 * connection the Key Concept itself implies; the Skill Builder asks students
 * to connect the steamship to return migration themselves.
 *
 * Five slide templates were made for this topic (round 15 of the library,
 * 2026-12-14, Jeff's request): flow-ribbons (phase 'streams'), push-pull
 * ('ireland'), round-trip ('return'), fine-print ('fineprint') and
 * departure-board ('retell').
 *
 * Class dates: none on the schedule yet (it ends at the Semester 1 Final,
 * 2026-12-18). Required modules (story draft call 11): 02 First & 10, 05
 * Skill Builder, 06 Checkpoint 1, 07 Evidence Lab and 10 Checkpoint 2; the
 * Primary Source (the 1912 indenture agreement) and the BeInTheRoom (The
 * Passage Contract) are optional. When the schedule lists 6.6, its modules
 * must match outline.required and the Work Time pad.
 *
 * Pictures: six AI reconstructions, each a different place and kind of work
 * (docs/TOPIC-6-6-IMAGE-PROMPTS.md), labeled by the renderer exactly
 * "Historical Reconstruction - AI Generated", never in the Evidence Lab and
 * never called evidence. The Evidence Lab keeps the real documents. Pictures
 * and credits: topic-6-6-presentation-assets.js.
 */
window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '6.6',
    minutes: 90,
    title: 'Causes of Migration',
    subtitle: 'A reason to leave, a way to go, and work at the other end. Many chose. Many did not.',
    essentialQuestion: 'Why did more people move between 1750 and 1900 than ever before, and why did some of them have no choice?',
    apFocus: 'Causation, with Making Connections 5.B',
    endTarget: 'Students can explain how changes in population and the land pushed people to leave, in industrial and unindustrial societies alike (KC-5.4.I), with the Irish famine and a society with few factories. They can explain how steamships and railways carried migrants to cities and let many come home (KC-5.4.I.B), with Buenos Aires and Italian, Japanese or Lebanese migrants. They can explain why many chose freely to go, often for work (KC-5.4.II.A), and how the world economy continued to rely on enslaved, indentured and convict labor (KC-5.4.II.B). They can answer both learning objectives, environmental and economic factors, with a causal chain that ends in who decided (Causation). And they can explain how one development relates to another (5.B).'
  },

  priorities: {
    must: [
      'Answer both objectives with one causal chain for every migration: why they left, how they went, what pulled them, and who decided.',
      'Teach KC-5.4.I with "both industrialized and unindustrialized societies": Ireland, and southern China, Mount Lebanon or rural Japan.',
      'Teach KC-5.4.I.B with both of its halves: migrants went to cities (Buenos Aires), and many could come home (Italians, Japanese, Lebanese).',
      'Teach KC-5.4.II.A and B together: many chose, often for work; the economy "continued" to rely on enslavement, Chinese and Indian indenture and convict labor.',
      'Land the spine with the departure board: a reason to leave, a way to go, and work at the other end. Many chose. Many did not.'
    ],
    should: [
      'Model 5.B once on abolition and Indian indenture: name both developments, say how one made the other likely, and give a fact.',
      'Read the 1912 agreement\'s own clauses, then what it leaves out: the penalties.',
      'Correct the myths on the retelling slide: "migrants were all poor"; "migration was one way"; "most migrants were forced"; "indenture was slavery under another name" or "a free contract"; "the potato blight alone caused the Irish migration"; "the Atlantic was the whole story."'
    ],
    could: [
      'Point students who want more depth to the deep reading, "Why People Could Go."',
      'Offer the Primary Source (the 1912 indenture agreement) or the BeInTheRoom, The Passage Contract, as early-finisher options.'
    ]
  },

  outline: {
    required: ['02 First & 10', '05 Skill Builder', '06 Checkpoint 1', '07 Evidence Lab', '10 Checkpoint 2'],
    sections: [
      { label: 'I', title: 'More people on the move', kc: 'Unit 6: Learning Objectives F and G', points: [
        'Four questions: why did they leave, how did they go, what pulled them, who decided?',
        'Three great streams, about 50 million journeys each (1846 to 1940)',
        'The Atlantic was one stream of three'
      ] },
      { label: 'II', title: 'Too many people, not enough land', kc: 'KC-5.4.I', points: [
        'Europe about 190 million (1800) to over 400 million (1900); China about 300 million by 1800',
        'More children, smaller plots, then one bad harvest',
        'Ireland 1845 to 1852: blight, about a million dead, more than a million gone',
        'Societies with few factories: southern China, Mount Lebanon, rural Japan'
      ] },
      { label: 'III', title: 'Steam and rails: faster and two-way', kc: 'KC-5.4.I.B', points: [
        'Liverpool to New York: about 40 days (1850s, sail) to about 14 (late 1860s, steam)',
        'To the cities: Buenos Aires, about 180,000 (1869) to well over 600,000 (1895)',
        'There and back: Italians from Argentina, Japanese from Hawaii, Lebanese from the Americas'
      ] },
      { label: 'IV', title: 'Going for work', kc: 'KC-5.4.II.A', points: [
        'Japanese to Hawaii, 1885 to 1894: about 29,000, three-year contracts',
        'Irish railway, dock and household work; tickets sent by relatives',
        'Not only the poor: Lebanese merchants, British engineers and geologists'
      ] },
      { label: 'V', title: 'Many did not choose', kc: 'KC-5.4.II.B', points: [
        'Enslavement continued: about 2.8 million landed after 1807 and 1808',
        'Make the connection (5.B): abolition (1834 to 1838) and Indian indenture',
        'The contract: five years, one employer; penalties the form leaves out',
        'Chinese to Cuba and Peru, 1847 to 1874: eight years, often tricked',
        'Convicts: more than 162,000 to Australia, 1788 to 1868'
      ] },
      { label: 'VI', title: 'Many chose. Many did not.', kc: 'Unit 6: Learning Objectives F and G', points: [
        'How free was the choice? From chose freely to enslaved',
        'A reason to leave, a way to go, and work at the other end',
        'Retell it on the departure board'
      ] }
    ],
    wrap: {
      title: 'Put it together',
      columns: ['Why they left', 'Who decided'],
      rows: [
        { label: 'Irish', cells: ['Famine and tiny farms', 'Chose, under pressure'] },
        { label: 'Italians', cells: ['Small plots and cheap wheat', 'Chose; many came home'] },
        { label: 'Japanese', cells: ['Prices and land taxes', 'A three-year contract'] },
        { label: 'Indians', cells: ['Debt, drought and famine', 'A five-year contract, with penalties'] },
        { label: 'Chinese', cells: ['Land and war', 'An eight-year contract, often tricked'] },
        { label: 'Convicts', cells: ['A court\'s sentence', 'Sentenced'] }
      ]
    },
    vocabulary: [
      { term: 'Migration', def: 'Moving from one place to live in another, inside a country or across a border.' },
      { term: 'Push Factor', def: 'Something that drives people to leave home, like hunger, too little land or war.' },
      { term: 'Pull Factor', def: 'Something that draws people to a new place, like work, wages or family already there.' },
      { term: 'Potato Blight', def: 'A plant disease that rotted Ireland\'s potato crop from 1845 and caused the Great Famine.' },
      { term: 'Steamship', def: 'A ship driven by a steam engine, faster than sail and able to keep a timetable.' },
      { term: 'Urbanization', def: 'A growing share of people living in towns and cities.' },
      { term: 'Return Migration', def: 'Migrants going back home, once or again and again, often with their savings.' },
      { term: 'Indentured Servitude', def: 'Working for one employer for a set number of years under a contract, with penalties for leaving.' },
      { term: 'Coerced Labor', def: 'Work people are forced to do: by enslavement, by a sentence, or by trickery.' },
      { term: 'Convict Labor', def: 'Work done by people sentenced by a court and sent away as punishment.' }
    ],
    watch: [
      { myth: '"Migrants were all poor."', fix: 'Lebanese merchants peddled goods across the Americas, and British engineers and geologists went to India and southern Africa. Many chose to go, and not only the poor.' },
      { myth: '"Migration was one way."', fix: 'Steam made the trip short enough to repeat. Many Italians went home from Argentina, many Japanese from Hawaii, many Lebanese from the Americas.' },
      { myth: '"Most migrants were forced."', fix: 'The CED says many chose freely to go, often for work. Many others did not: the slide on the spectrum shows both.' },
      { myth: '"Indenture was slavery under another name," or "it was a free contract."', fix: 'It was neither. A worker signed, could not be sold, and had a term that ended; but for five years he was bound to one employer, and leaving or refusing work could mean a fine or jail.' },
      { myth: '"The potato blight alone caused the Irish migration."', fix: 'The blight was the environment. Families died and left because they rented tiny plots that only potatoes could feed.' },
      { myth: '"The Atlantic was the great migration."', fix: 'From 1846 to 1940 there were three great streams of about the same size; the Atlantic was one of them.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the two objectives, the four Key Concepts, the myths.', students: 'Not projected.', slide: 1 },
    { id: 'beready', label: 'BeReady', range: '0-4', minutes: 4, teacher: 'Retrieve 6.5, 6.4 and 5.1. Bridge: steamships carried people too.', students: 'Answer from memory.', slide: 2 },
    { id: 'question', label: 'The Question', range: '4-5', minutes: 1, teacher: 'Pose the topic question over the quay at Genoa.', students: 'Guess why they are leaving.', slide: 3 },
    { id: 'roadmap', label: 'Road Map', range: '5-6', minutes: 1, teacher: 'Show the six sections before the reading.', students: 'See where the story is going.', slide: 4 },
    { id: 'first10', label: 'First & 10', range: '6-19', minutes: 13, teacher: 'Module 02: students read "A Reason to Leave, a Way to Go" in class.', students: 'Build the five-column table.', slide: 5 },
    { id: 'streams', label: 'Three Streams', range: '19-21', minutes: 2, teacher: 'The scale: three streams of about the same size.', students: 'Which stream did you expect?', slide: 6 },
    { id: 'population', label: 'More People', range: '21-23', minutes: 2, teacher: 'More people, the same land.', students: 'Where does the chain break?', slide: 7 },
    { id: 'ireland', label: 'Ireland', range: '23-26', minutes: 3, teacher: 'Push, way and pull for one migration.', students: 'Which push is the environment?', slide: 8 },
    { id: 'nofactories', label: 'Without Factories', range: '26-28', minutes: 2, teacher: 'Southern China, Mount Lebanon, rural Japan.', students: 'Which push is economic?', slide: 9 },
    { id: 'steam', label: 'Sail to Steam', range: '28-30', minutes: 2, teacher: 'Forty days to fourteen.', students: 'What else changes?', slide: 10 },
    { id: 'cities', label: 'To the Cities', range: '30-32', minutes: 2, teacher: 'Internal and external migrants; Buenos Aires.', students: 'Why cities?', slide: 11 },
    { id: 'return', label: 'There and Back', range: '32-34', minutes: 2, teacher: 'Return migration.', students: 'What made coming home possible?', slide: 12 },
    { id: 'hawaii', label: 'Hawaii', range: '34-36', minutes: 2, teacher: 'Chose to go, on a contract.', students: 'Did they choose?', slide: 13 },
    { id: 'whochose', label: 'Who Chose', range: '36-38', minutes: 2, teacher: 'Workers, merchants, experts.', students: 'What pulled each?', slide: 14 },
    { id: 'enslaved', label: 'Enslavement Continued', range: '38-40', minutes: 2, teacher: 'Bans in 1807 and 1808; the trade went on.', students: 'Why "continued"?', slide: 15 },
    { id: 'connect', label: 'Make the Connection', range: '40-43', minutes: 3, teacher: 'Model 5.B: abolition and indenture.', students: 'Say how one led to the other.', slide: 16 },
    { id: 'fineprint', label: 'The Fine Print', range: '43-46', minutes: 3, teacher: 'Read the 1912 agreement, and what it leaves out.', students: 'What is missing?', slide: 17 },
    { id: 'chinese', label: 'Cuba and Peru', range: '46-48', minutes: 2, teacher: 'A contract that slid toward force.', students: 'Was it a choice?', slide: 18 },
    { id: 'convicts', label: 'Convicts', range: '48-49', minutes: 1, teacher: 'Sentenced, not chosen.', students: 'Who decided?', slide: 19 },
    { id: 'spectrum', label: 'How Free?', range: '49-51', minutes: 2, teacher: 'Place each group on the line.', students: 'Where does each group go?', slide: 20 },
    { id: 'converge', label: 'Three Factors', range: '51-53', minutes: 2, teacher: 'The CED\'s sample question: how the factors converge.', students: 'Which factor is environmental?', slide: 21 },
    { id: 'retell', label: 'Departure Board', range: '53-58', minutes: 5, teacher: 'Students redraw the board from memory; correct the myths here.', students: 'Retell the whole topic.', slide: 22 },
    { id: 'worktime', label: 'Work Time', range: '58-87', minutes: 29, teacher: 'Modules 05, 06, 07 and 10, in that order. Checkpoint 1 with no coach. Checkpoint 2 finishes at home if needed.', students: 'Skill Builder, Checkpoint 1, Evidence Lab, Checkpoint 2.', slide: 23 },
    { id: 'close', label: 'Landing Sentence', range: '87-89', minutes: 2, teacher: 'Land the answer and leave the 6.7 question open.', students: 'Say the topic in one sentence.', slide: 24 }
  ],

  quickLaunch: [
    { label: 'Student Lesson 6.6', url: '../unit-6/lesson-6-6-causes-of-migration.html' },
    { label: 'First & 10', url: '../unit-6/first-and-10-topic-6-6-causes-of-migration-capture.html' },
    { label: 'BeInTheRoom: The Passage Contract', url: '../beintheroom/unit-6/the-passage-contract.html' },
    { label: 'Deep Reading', url: '../unit-6/deep-reading-topic-6-6-causes-of-migration.html' }
  ],

  projection: {
    storageKey: 'behistorical-topic-6-6-slide',
    title: 'Topic 6.6 Presentation',
    file: 'present-topic-6-6.html'
  },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'A reason to leave, a way to go, and work at the other end. Many chose. Many did not.',
      subtitle: 'Causation, with Making Connections 5.B. Two objectives (environmental and economic factors), four Key Concepts, and four questions for every migration.',
      notes: {
        minutes: 2,
        keys: [
          'Spine: three causes came together; who decided sorted the patterns',
          'LO F: environmental factors; LO G: economic factors',
          'KC-5.4.I: industrialized AND unindustrialized societies',
          'KC-5.4.I.B: to cities, and back home',
          'KC-5.4.II.A: many chose, often for work',
          'KC-5.4.II.B: "continued": enslaved, indentured, convict',
          'Model 5.B on abolition and indenture',
          'What migrants met when they arrived is 6.7\'s'
        ],
        land: [
          'CED pp. 121 and 122. Learning objective F (Humans and the Environments): explain how various environmental factors contributed to the development of varied patterns of migration from 1750 to 1900. Learning objective G (Economics Systems): the same for various economic factors.',
          'KC-5.4.I: migration in many cases was influenced by changes in demographics in both industrialized and unindustrialized societies that presented challenges to existing patterns of living. KC-5.4.I.B: because of the nature of new modes of transportation, both internal and external migrants increasingly relocated to cities, which contributed to the significant global urbanization of the 19th century; the new methods of transportation also allowed many migrants to return, periodically or permanently. KC-5.4.II.A: many individuals chose freely to relocate, often in search of work. KC-5.4.II.B: the new global capitalist economy continued to rely on coerced and semicoerced labor migration, including enslavement, Chinese and Indian indentured servitude, and convict labor.',
          'The reasoning process is Causation. For every migration ask four questions: why did they leave, how did they go, what pulled them, and who decided? The answers are the "varied patterns" both objectives name: to cities or to farms, for good or there and back, freely or not. The suggested skill is 5.B, Making Connections, modeled once on abolition and indenture.',
          'The CED\'s five illustrative examples are optional; the story uses all five (Irish to the United States; Italians in Argentina, Japanese in the Pacific and Lebanese merchants returning; British engineers and geologists). Enslavement, Chinese and Indian indenture and convict labor are in the Key Concept itself, so they are required.',
          'Owns: all four Key Concepts. Bridge only: urbanization as a fact of industrial society (5.9), the abolition of slavery (5.1), the Taiping Rebellion (5.8), export economies (6.4), economic imperialism (6.5, the hand-off). Not taught: what migrants built and met when they arrived (enclaves, exclusion laws, changing roles at home), which is 6.7\'s.',
          'Myths, corrected on the retelling slide: "migrants were all poor"; "migration was one way"; "most migrants were forced"; "indenture was slavery under another name" or "a free contract"; "the potato blight alone caused the Irish migration"; "the Atlantic was the whole story."',
          'The six pictures are AI reconstructions, each labeled on the slide, each a different place: Ireland, Genoa, Hawaii, Port Louis, the Chincha Islands and the Argentine pampa. They are scenes, never evidence. The Evidence Lab keeps the real documents. No picture shows violence, chains or a dead body.'
        ],
        ask: 'What is the one sentence I want every student to leave with?',
        listenFor: 'More people moved between 1750 and 1900 because a reason to leave (more people than the land could feed, crop failure and war), a way to go (steamships and railways) and work at the other end came together; many chose to go, and many others were indentured, sentenced or enslaved.',
        avoid: 'Avoid telling what happened to migrants after they arrived (6.7). Name it and move on.'
      }
    },
    {
      phase: 'beready', kind: 'beready-recall', eyebrow: 'BeReady · No Notes',
      title: 'Pull the last topics back from memory.',
      template: {
        questions: [
          { label: 'Topic 6.5', text: 'Name one tool industrial countries used to set the terms of trade in places they did not rule.' },
          { label: 'Topic 6.4', text: 'Name one export economy and one thing it needed a lot of to produce it.' },
          { label: 'Topic 5.1', text: 'What did Britain end in its colonies in the 1830s?' }
        ],
        turn: 'Goods were not the only thing the new steamships carried. Today: **who moved, and who decided?**'
      },
      notes: {
        minutes: 4,
        keys: [
          'Fast answers, no reteaching',
          '6.5: warships and treaties, loans, control of ships and credit',
          '6.4: sugar, guano, palm oil: land and workers',
          '5.1: slavery, 1834 (apprenticeship ended 1838)',
          'Bridge: 6.5\'s hand-off'
        ],
        land: [
          'No notes. Take fast answers and do not reteach.',
          'Accept: warships and unequal treaties, loans and investment, control of the ships, credit and markets (6.5); sugar, guano, palm oil, cotton, rubber, each needing land and many workers (6.4); slavery, which Britain ended in most of its colonies in 1834, with apprenticeship ending in 1838 (5.1).',
          'Prompt 2 sets up the pull (export economies wanted workers). Prompt 3 sets up section V: when slavery ended, planters looked for new workers.',
          'The bridge is 6.5\'s hand-off: "Goods were not the only thing the new steamships carried."'
        ],
        ask: 'If a sugar plantation lost the people it had enslaved, where would its owners look for workers?',
        listenFor: 'Somewhere else: workers brought from far away. That is section V.',
        ap: 'Retrieval plus bridge: 6.4 and 6.5 explained what the world economy traded; 6.6 explains the people it moved.'
      }
    },
    {
      phase: 'question', kind: 'frame-subtitle',
      title: 'Why did more people move between 1750 and 1900 than ever before, and why did some of them have no choice?',
      subtitle: 'Genoa, Italy, in the 1890s: emigrant families wait on the quay to board a steamship.',
      notes: {
        minutes: 1,
        keys: [
          'An AI reconstruction, labeled on the slide',
          'Italian emigrants, Genoa, 1890s',
          'A steamship with masts and one funnel',
          'Ask why they are leaving, and if they chose'
        ],
        land: [
          'The picture is an AI reconstruction, not a photograph: Italian emigrant families with bundles, baskets and trunks on a stone quay at Genoa in the 1890s, beside a steamship of the period that still carries masts for sail. It is labeled on the slide, and it is a scene, not evidence.',
          'Genoa was one of the main ports for Italian emigrants to South America. Let students guess why these families are leaving and whether they chose to. Keep the guesses: the lesson sorts them.',
          'Do not answer yet. Section III follows Italians to Argentina and back, and the close returns to them at the harvest.'
        ],
        ask: 'Why might these families be leaving, and do you think all of them chose to?',
        listenFor: 'Any guess: work, hunger, family already there. Some will say they had no choice; keep that for section V.'
      }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Today\'s Road Map',
      title: 'Where we are going today.',
      template: {
        question: 'Why did more people move between 1750 and 1900 than ever before, and why did some of them have no choice?',
        stops: [
          { label: 'I', text: 'More people on the move' },
          { label: 'II', text: 'Too many people, not enough land' },
          { label: 'III', text: 'Steam and rails: faster and two-way' },
          { label: 'IV', text: 'Going for work' },
          { label: 'V', text: 'Many did not choose' },
          { label: 'VI', text: 'Many chose. Many did not.' },
          { label: '✓', text: 'A reason to leave, a way to go, and work at the other end.', key: true }
        ],
        thenLabel: 'Then',
        then: 'Skill Builder · Checkpoint 1 · Evidence Lab · Checkpoint 2'
      },
      notes: {
        minutes: 1,
        keys: [
          'The whole day before the reading',
          'II is the push; III is the way',
          'IV and V: who chose, and who did not',
          'Same headers as the reading and your outline'
        ],
        land: [
          'Read the six headers aloud before the First & 10, so students know the story\'s shape before they meet its details. Every story slide\'s eyebrow names its section (I to VI).',
          'Section II is KC-5.4.I (the push, and learning objective F\'s environmental factors). Section III is KC-5.4.I.B (the way: cities and return). Section IV is KC-5.4.II.A (chose to go), section V is KC-5.4.II.B (did not choose), and together they are learning objective G\'s economic factors. Section VI answers both objectives.'
        ],
        ask: 'Which do you think mattered more, the reason to leave or the way to go?',
        listenFor: 'Any reasoned guess; return to it on the three-factors slide.'
      }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10',
      title: 'Read for four answers.',
      subtitle: 'For every group: why did they leave, how did they go, what pulled them, and who decided?',
      action: { label: 'Open First & 10', url: '../unit-6/first-and-10-topic-6-6-causes-of-migration-capture.html' },
      notes: {
        minutes: 13,
        keys: [
          'Read "A Reason to Leave, a Way to Go" in class',
          'Students build the five-column table as they read',
          'Q1 and Q2 Causation; Q3 Making Connections',
          'Answers reach Canvas via Gather'
        ],
        land: [
          'Students read "A Reason to Leave, a Way to Go" in class. The slides that follow retell it with evidence, so they are retrieval, not a first telling.',
          'Circulate for students who build the five-column table the reading asks for: Who moved, Why did they leave?, How did they go?, What pulled them?, Who decided? One row each for the Irish, the Italians, the Japanese, the Lebanese, Indian and Chinese workers, and convicts.',
          'Questions 01 and 02 are Causation (one group\'s push and pull; two things steam changed); question 03 is Making Connections, on abolition and Indian indenture. The answers reach Canvas through Gather All My Work.'
        ],
        ask: 'What did the reading say destroyed Ireland\'s main food, and when?',
        listenFor: 'The potato blight, a plant disease, from 1845.'
      }
    },
    {
      phase: 'streams', kind: 'flow-ribbons', eyebrow: 'I · More People on the Move · Three Streams',
      title: 'Three great streams, 1846 to 1940, each about 50 million journeys.',
      footer: 'Totals for **1846 to 1940**, so they run past this unit. The **Atlantic** was one stream of three.',
      template: {
        flows: [
          { from: 'Europeans', note: 'about 55 to 58 million', to: 'The Americas', weight: 56, tone: 'mixed' },
          { from: 'Indians, southern Chinese', note: 'about 48 to 52 million', to: 'Southeast Asia', weight: 50, tone: 'mixed' },
          { from: 'Northern Chinese, Russians', note: 'with Koreans and Japanese: about 46 to 51 million', to: 'North Asia', weight: 48, tone: 'mixed' }
        ],
        destinations: {
          'The Americas': 'North and South America',
          'Southeast Asia': 'and the shores of the Indian Ocean and South Pacific',
          'North Asia': 'Manchuria, Siberia and Central Asia'
        },
        tones: { mixed: 'Chose and bound, together' },
        scaleNote: 'Width shows how many went. The three were about the same size.'
      },
      notes: {
        minutes: 2,
        keys: [
          'Three streams of about the same size',
          'Europe to the Americas: one of three',
          'India and south China to Southeast Asia and the Indian Ocean',
          'North China and Russia to Manchuria and Siberia',
          'Totals run 1846 to 1940'
        ],
        land: [
          'In the 1800s people crossed oceans and moved into cities in numbers the world had never seen. The historian Adam McKeown added up the long-distance migrations from 1846 to 1940 and found three great streams of roughly the same size: about 55 to 58 million Europeans to the Americas; about 48 to 52 million Indians and southern Chinese to Southeast Asia and the shores of the Indian Ocean and the South Pacific; and about 46 to 51 million northern Chinese, Russians, Koreans and Japanese to Manchuria, Siberia and Central Asia.',
          'The totals run past 1900 (the unit ends in 1900), and the footer says so. What matters here is the shape: the Atlantic was one stream of three, not the whole story.',
          'All three ribbons carry both kinds of migrant, those who chose and those who were bound, which is why they are one color. Sections IV and V sort them.'
        ],
        ask: 'Which of the three streams had you heard of before today?',
        listenFor: 'Most students know only the Atlantic. That is the point: the other two were as large.',
        avoid: 'Avoid "the greatest migration in history" or any other superlative. Say what the numbers say.'
      }
    },
    {
      phase: 'population', kind: 'compounding-stairs', eyebrow: 'II · Too Many People, Not Enough Land',
      kc: 'KC-5.4.I', title: 'More people, the same land.',
      footer: 'In countries full of factories, **and** in countries with almost none.',
      template: {
        steps: [
          { label: 'More people', text: 'Europe: about 190 million (1800), over 400 million (1900). China: about 300 million by 1800.' },
          { label: 'Smaller plots', text: 'Family land split among more and more children.' },
          { label: 'Not enough', text: 'A plot too small to feed a family.' },
          { label: 'A crisis', text: 'Bad harvest, war or low prices.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Population grew faster than ever',
          'Europe about 190 million to over 400 million',
          'China doubled in the 1700s, to about 300 million',
          'Farm villages: plots split smaller each generation',
          'Then one crisis turned hardship into leaving',
          'Factory countries AND unindustrialized ones (the KC)'
        ],
        land: [
          'Between 1750 and 1900 the number of people in the world grew faster than ever before. Europe had about 190 million people in 1800 and over 400 million by 1900. China\'s population about doubled in the 1700s, to about 300 million.',
          'In farming villages, more children meant the family land was split into smaller and smaller pieces, until a piece could not feed a family. Then one bad harvest, a war or a fall in prices could turn a hard life into a crisis.',
          'This is KC-5.4.I: changes in demographics "presented challenges to existing patterns of living." The Key Concept says it happened in "both industrialized and unindustrialized societies", and the next two slides show both.'
        ],
        ask: 'At which step on the stairs does leaving start to make sense?',
        listenFor: 'When the land can no longer feed the family, and a crisis comes on top of it.',
        ap: 'Causation: a long-term cause (population growth) and a short-term trigger (a crisis).'
      }
    },
    {
      phase: 'ireland', kind: 'push-pull', eyebrow: 'II · Too Many People, Not Enough Land · Ireland',
      kc: 'KC-5.4.I', title: 'A reason to leave, and a reason to go there.',
      footer: 'Ireland had **8.2 million** people in 1841 and **6.6 million** in 1851.',
      template: {
        from: 'Ireland, 1845 to 1852',
        to: 'The United States',
        push: [
          '**Potato blight** rotted the crop most poor families lived on',
          'Families rented **tiny plots** that only potatoes could feed',
          'About **a million** people died'
        ],
        way: { label: 'The way', text: 'Sailing ships across the Atlantic', chips: ['Tickets sent by relatives', 'Canada too'] },
        pull: [
          'Men: work on **railways**, docks and in factories',
          'Women: work as **household servants**',
          'Relatives who had already gone'
        ],
        who: '**They chose**, but hunger pressed the choice on many.'
      },
      notes: {
        minutes: 3,
        keys: [
          '1845: a plant disease, the blight, rots the potatoes',
          'Poor families rented tiny plots of potatoes',
          'About a million died; more than a million left',
          '8.2 million (1841) to 6.6 million (1851)',
          'Most went to the United States, Britain, Canada',
          'Blight = the environment; tiny plots = why it killed'
        ],
        land: [
          'From 1845 a disease of the potato, the blight, destroyed the crop that most poor Irish families lived on. They rented tiny plots, and grew potatoes because a small plot of potatoes could feed a family when nothing else could. About a million people died, and more than a million left, most of them for the United States, Britain and Canada. Ireland had 8.2 million people in 1841 and 6.6 million in 1851.',
          'The blight was the environment: learning objective F\'s environmental factor. But the blight alone does not explain the deaths: the way poor families lived on the land made the blight deadly. That is the myth to correct.',
          'The pull was work. Irish men built railways and worked on docks and in factories in the United States; Irish women worked as servants in its cities. Relatives who had gone first often sent the money for the next ticket.',
          'The picture is an AI reconstruction: a family leaving a stone cabin whose thatch has fallen in, past blackened potato ridges. It is a scene, not evidence.'
        ],
        ask: 'Which push is environmental, and which is about how people lived on the land?',
        listenFor: 'The blight is environmental; the tiny rented plots and the dependence on potatoes are about the land system.',
        avoid: 'Avoid "the potato blight caused the Irish migration" as the whole answer.'
      }
    },
    {
      phase: 'nofactories', kind: 'branch-tree', eyebrow: 'II · Too Many People, Not Enough Land · Without Factories',
      kc: 'KC-5.4.I', title: 'Pushes from places with few factories.',
      footer: 'The Key Concept says **both** industrialized and unindustrialized societies.',
      template: {
        claimLabel: 'The push',
        claim: 'Too many people, too little land, and then **a crisis**.',
        branches: [
          { tag: '1', label: 'Southern China', note: 'Too little land, and war: the **Taiping Rebellion** and clan wars' },
          { tag: '2', label: 'Mount Lebanon', note: 'Families raised **silk** for French mills; prices fell in the **1890s**' },
          { tag: '3', label: 'Rural Japan', note: 'Crop prices fell in the 1880s; **land taxes** did not' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Southern China: land, the Taiping war, clan wars',
          'Mount Lebanon (Ottoman): silk prices fell, 1890s',
          'Rural Japan, 1880s: prices fell, land taxes stayed',
          'Few factories in any of the three',
          'Taiping is 5.8\'s: name it, do not tell it'
        ],
        land: [
          'Southern China: too little land for too many people, and war (the Taiping Rebellion, Topic 5.8, and clan wars in Guangdong) pushed men from the coast of Guangdong and Fujian overseas.',
          'Mount Lebanon, then part of the Ottoman Empire: families lived by raising silk for French mills. When silk prices fell in the 1890s, people left.',
          'Rural Japan in the 1880s: crop prices fell and the land tax, paid in money, did not, so many farmers lost their land. Most of the Japanese who went to Hawaii under the government\'s program came from Hiroshima and Yamaguchi.',
          'None of these was an industrial society. That is the Key Concept\'s "both industrialized and unindustrialized societies."'
        ],
        ask: 'Which of these pushes is about the environment and land, and which is about prices and money?',
        listenFor: 'Southern China is land and war; Lebanon and Japan are prices and taxes: economic factors.'
      }
    },
    {
      phase: 'steam', kind: 'split-diagonal', eyebrow: 'III · Steam and Rails · Liverpool to New York',
      kc: 'KC-5.4.I.B', title: 'Liverpool to New York.',
      footer: 'Railways carried people from villages to the ports, and from the ports to the cities.',
      template: {
        date: 'Steam',
        before: { tag: '1850s · Sail', title: 'About 40 days.', text: 'A sailing ship left when the wind and the cargo allowed, and the passage was long and dangerous.' },
        after: { tag: 'Late 1860s · Steam', title: 'About 14 days.', text: 'Steamships crossed faster and sailed on a timetable, so a migrant could plan the trip.' }
      },
      notes: {
        minutes: 2,
        keys: [
          'Liverpool to New York: about 40 days under sail (1850s)',
          'About 14 days by steam (late 1860s)',
          'Steamers kept a timetable',
          'Railways: village to port, port to city',
          'Faster, and possible to repeat'
        ],
        land: [
          'On the Liverpool to New York crossing, an emigrant voyage took about 40 days in the 1850s, under sail. By the late 1860s, on steamships, it took about 14 days, and the steamers sailed on a timetable (the economic historian Timothy Hatton\'s averages of emigrant voyages).',
          'Railways carried people from villages to ports and from ports to cities. The steamship ticket was not cheaper than a sailing ticket (Hatton finds average fares did not fall), but the trip was shorter and safer, so it cost a worker far fewer weeks without wages.',
          'Two things followed, and they are KC-5.4.I.B\'s two halves: migrants went to cities, and migrants could come home. The next two slides take them in turn.'
        ],
        ask: 'If a crossing takes 14 days instead of 40, what becomes possible that was not before?',
        listenFor: 'Going for a season or a few years and coming back; making the trip more than once.'
      }
    },
    {
      phase: 'cities', kind: 'scale-ladder', eyebrow: 'III · Steam and Rails · To the Cities',
      kc: 'KC-5.4.I.B', title: 'Migrants went to the cities.',
      footer: 'Migration fed the great growth of the world\'s cities in the 1800s: **urbanization**.',
      template: {
        levels: [
          { label: 'Inside a country', change: 'Farm to factory town', connection: 'Millions moved inside their own countries, from farms to factory towns and cities.' },
          { label: 'Across an ocean', change: 'Italy and Spain to Buenos Aires', connection: 'About 180,000 people in 1869; well over 600,000 in 1895, nearly half born in Europe.' },
          { label: 'Around the world', change: 'Cities grew', connection: 'Internal and external migrants together made the 1800s a century of urbanization.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Internal migrants: farm to city in their own country',
          'External migrants: across borders and oceans',
          'Buenos Aires: about 180,000 (1869), well over 600,000 (1895)',
          'Nearly half born in Europe, mostly Italy and Spain',
          'Urbanization itself is 5.9\'s; here, one of its causes'
        ],
        land: [
          'The Key Concept says "both internal and external migrants increasingly relocated to cities." Internal migrants moved inside their own countries, from farms to factory towns. External migrants crossed borders and oceans.',
          'Buenos Aires grew from about 180,000 people in 1869 to well over 600,000 in 1895 (Argentina\'s censuses), and nearly half of its people in 1895 had been born in Europe, most of them in Italy or Spain. Italians worked in its factories, workshops and port.',
          'Migration fed the great growth of the world\'s cities in the 1800s, which historians call urbanization. Topic 5.9 told urbanization as a fact of industrial society; here it is one of migration\'s results.'
        ],
        ask: 'Why would a migrant from a farm go to a city rather than to another farm?',
        listenFor: 'The jobs were in the cities: factories, ports, workshops; and steamships and railways ended there.'
      }
    },
    {
      phase: 'return', kind: 'round-trip', eyebrow: 'III · Steam and Rails · There and Back',
      kc: 'KC-5.4.I.B', title: 'Some migrants crossed the ocean every year.',
      footer: 'Argentina\'s harvest comes in **Italy\'s winter**.',
      template: {
        home: { tag: 'Home', name: 'Italy', note: 'Family, land, and a house built with savings' },
        away: { tag: 'Work', name: 'Argentina', note: 'Cities, docks and wheat fields' },
        out: { label: 'Out', text: 'Cross for work in the cities, the docks and the **wheat harvest**. Argentines called seasonal workers golondrinas, swallows.' },
        back: { label: 'Home', text: 'Return with the **savings**. A steamship made the crossing short enough to repeat.' },
        chips: ['Japanese from Hawaii', 'Lebanese from the Americas']
      },
      notes: {
        minutes: 2,
        keys: [
          'Return migration: KC-5.4.I.B\'s second half',
          'Many Italians in Argentina went home with savings',
          'Some crossed every year: the golondrinas',
          'Many Japanese went home from Hawaii',
          'Many Lebanese merchants built houses back home',
          'Say "some", not "most", for the swallows'
        ],
        land: [
          'A trip that could be made quickly and cheaply could be made more than once. Many Italians who worked in Argentina\'s cities, ports and wheat fields went home to Italy with their savings; in some decades about half of those who arrived went back.',
          'Some crossed every year, for Argentina\'s harvest, which comes in Italy\'s winter. Argentines called them golondrinas, swallows. Historians warn the image is easy to exaggerate: estimates of how many did it run from a few thousand to tens of thousands a year, so say "some".',
          'Many Japanese workers went home from Hawaii at the end of their contracts, and many Lebanese merchants went home from the Americas and built houses with what they had earned. All three are the CED\'s own examples of return.'
        ],
        ask: 'What did steam make possible that sail did not?',
        listenFor: 'Going for a season or a few years, and coming home; migration that ran both ways.',
        avoid: 'Avoid "most Italians were swallows." Many went home; some went every year.'
      }
    },
    {
      phase: 'hawaii', kind: 'cine-lower', eyebrow: 'IV · Going for Work · Hawaii',
      kc: 'KC-5.4.II.A', title: 'Chose to go, on a contract.',
      footer: 'They chose to sign, and the contract **bound them for three years**.',
      template: {
        beats: [
          { label: '1885', text: 'The first ship of Japanese contract workers reaches **Honolulu**.' },
          { label: '1886', text: 'A **labor convention** between Japan\'s and Hawaii\'s governments sets the terms.' },
          { label: '3 years', text: 'Each worker signs a **three-year contract** for a sugar plantation.' },
          { label: '1885 to 1894', key: true, text: 'About **29,000** go. Many **go home** with their wages.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Government-sponsored: Japan and Hawaii agreed the terms',
          'About 29,000 people, 1885 to 1894',
          'Three-year contracts on sugar plantations',
          'Most from Hiroshima and Yamaguchi',
          'Many went home: the CED\'s "Japanese agricultural workers"',
          'Chose to sign; then bound by the contract'
        ],
        land: [
          'From 1885 to 1894 about 29,000 Japanese went to Hawaii\'s sugar plantations under an agreement between Japan\'s and Hawaii\'s governments, on three-year contracts. The first ship reached Honolulu in February 1885; a labor convention between the two governments followed in 1886.',
          'They chose to go, and they chose to sign. But once signed, the contract decided where they worked and for how long. That is why the next sections ask not only "did they choose?" but "how free was the choice?"',
          'Many went home to Japan at the end of their contracts: the CED\'s example of Japanese agricultural workers in the Pacific who returned.',
          'The picture is an AI reconstruction: Japanese men and women cutting cane in a Hawaiian field, with an ox cart and a mill chimney. Women as well as men worked in the fields. It is a scene, not evidence.'
        ],
        ask: 'Did these workers choose to go? What does the contract change about the choice?',
        listenFor: 'They chose to go and to sign, but for three years the contract decided where they worked.'
      }
    },
    {
      phase: 'whochose', kind: 'perspective-bands', eyebrow: 'IV · Going for Work · Who Chose',
      kc: 'KC-5.4.II.A', title: 'Not only the poor chose to go.',
      footer: 'Many chose freely to go, **often** for work.',
      template: {
        voices: [
          { name: 'Workers', label: 'Who', priority: 'Irish railway and dock workers in the United States; Italians in the workshops of Buenos Aires', responseLabel: 'Pulled by', response: 'Wages, and tickets sent home by relatives' },
          { name: 'Merchants', label: 'Who', priority: 'Lebanese peddlers in Brazil, Argentina, the United States and Mexico', responseLabel: 'Pulled by', response: 'Goods to sell from town to town, and savings to send home' },
          { name: 'Experts', label: 'Who', priority: 'British engineers and geologists in India and southern Africa', responseLabel: 'Pulled by', response: 'Railways to build, coal and minerals to map, mines to run' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'KC-5.4.II.A: "many," "chose freely," "often in search of work"',
          'Workers: Irish, Italians',
          'Merchants: Lebanese peddlers across the Americas',
          'Experts: British engineers and geologists (CED example)',
          'Not only the poor moved'
        ],
        land: [
          'Many people chose to go, often for work. Irish men built railways and worked on docks and in factories in the United States, and Irish women worked as servants in its cities; relatives who had gone first often sent the money for the next ticket. Italians worked in the factories, workshops and port of Buenos Aires.',
          'Lebanese merchants crossed to Brazil, Argentina, the United States and Mexico and peddled goods from town to town.',
          'And not only the poor moved: British engineers went to India to build its railways and British geologists went to map its coal and minerals, and others went to the mines of southern Africa. That is the CED\'s example, and it corrects the myth that migrants were all poor.',
          'The Key Concept says "often" in search of work, not always: merchants went to trade.'
        ],
        ask: 'What did a British engineer and an Irish dockworker have in common as migrants?',
        listenFor: 'Both chose to go, and both went for work; the work was very different.',
        avoid: 'Avoid "migrants were all poor."'
      }
    },
    {
      phase: 'enslaved', kind: 'timeline', eyebrow: 'V · Many Did Not Choose · Enslavement Continued',
      kc: 'KC-5.4.II.B', title: 'Banned in 1807. Still going in the 1860s.',
      footer: 'After the bans, about **2.8 million** more enslaved Africans were landed in the Americas, most in **Brazil and Cuba**.',
      template: {
        range: [1800, 1890], tick: 10,
        events: [
          { year: 1807, label: '1807 and 1808', text: 'Britain bans its slave trade; the U.S. bans importing enslaved people.' },
          { year: 1836, label: '1834 to 1838', text: 'Britain ends slavery in most of its colonies.' },
          { year: 1866, label: '1860s', text: 'The last known slave ships reach Cuba.' },
          { year: 1887, label: '1886 and 1888', text: 'Slavery ends in Cuba, then Brazil.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'The Key Concept\'s word: "continued"',
          'Bans: Britain 1807; U.S. imports 1808',
          'About 2.8 million more landed, mostly Brazil and Cuba',
          'Last known voyages reached Cuba in the 1860s',
          'Slavery: Cuba to 1886, Brazil to 1888',
          'Abolition itself is 5.1\'s: a bridge only'
        ],
        land: [
          'The new world economy, the CED says, continued to rely on people who did not choose. Britain banned its slave trade in 1807. From 1808 the United States banned importing enslaved people, but the trade inside the country went on, and it moved about a million people. About 2.8 million more enslaved Africans were landed in the Americas before the trade ended in the 1860s, most of them in Brazil and Cuba (the Trans-Atlantic Slave Trade Database).',
          'Slavery itself lasted in Cuba until 1886 and Brazil until 1888, on plantations producing sugar and coffee for the world market.',
          'This is the first of KC-5.4.II.B\'s four kinds of coerced migration. No one on this ribbon chose to go.'
        ],
        ask: 'Why does the Key Concept say "continued" rather than "began"?',
        listenFor: 'Forced migration was not new; the slave trade had run for centuries, and it went on after the bans.'
      }
    },
    {
      phase: 'connect', kind: 'cine-chain', eyebrow: 'V · Many Did Not Choose · Make the Connection',
      kc: 'KC-5.4.II.B', title: 'Make the connection: the end of slavery and indenture.',
      footer: '**Making Connections (5.B):** one development made the other likely.',
      template: {
        steps: [
          { label: '1834 to 1838', text: 'Britain ends **slavery** in most of its colonies.' },
          { label: 'Planters', text: 'Sugar estates in **Mauritius**, British Guiana and Trinidad want workers.' },
          { label: 'Recruiters', text: 'Agents in India sign up poor **men and women**.' },
          { label: 'Indenture', key: true, text: '**More than a million** Indians go, 1834 to 1917.' }
        ],
        links: ['so', 'so', 'so']
      },
      notes: {
        minutes: 3,
        keys: [
          'Model 5.B: name both developments, say how they relate, give a fact',
          'Britain ends slavery: 1834; apprenticeship ends 1838 (5.1)',
          'Planters still wanted cheap labor',
          'Indenture: Mauritius 1834, British Guiana 1838, Trinidad 1845',
          'More than a million Indians, 1834 to 1917',
          'Almost half a million to Mauritius alone',
          'Not the only cause: Natal and Fiji had no slavery to replace'
        ],
        land: [
          'Model the skill aloud. First development: Britain ended slavery in most of its colonies in 1834, and apprenticeship ended in 1838 (Topic 5.1). Second development: Indian indentured labor grew. How they relate: sugar planters in Mauritius, British Guiana and Trinidad who could no longer hold people as property still wanted cheap labor, and recruiters in India signed up poor men and women to go. The fact: indentured workers reached Mauritius from 1834, British Guiana from 1838 and Trinidad from 1845.',
          'More than a million Indians went as indentured workers between 1834 and 1917; almost half a million landed in Mauritius alone. Some went home when they could; most stayed.',
          'Say it as a link, not as the only cause: indenture also went to Natal and Fiji, which had no slavery to replace.',
          'The picture is an AI reconstruction of an immigration depot at Port Louis, Mauritius, about 1855: arrivals from India walking up basalt steps while a clerk records names. It is drawn, not copied from the real Aapravasi Ghat, and it is a scene, not evidence.'
        ],
        ask: 'Say the connection in one sentence: how does the end of slavery relate to the growth of indenture?',
        listenFor: 'After Britain ended slavery in its colonies, planters still wanted cheap workers, so recruiters signed up Indians under indenture contracts, as the more than a million who went shows.',
        ap: 'Making Connections (5.B): explain how one development relates to another. The Skill Builder asks students to make their own.'
      }
    },
    {
      phase: 'fineprint', kind: 'fine-print', eyebrow: 'V · Many Did Not Choose · The Fine Print',
      kc: 'KC-5.4.II.B', title: 'The contract, in its own words.',
      footer: 'Fiji\'s form, as offered in Madras. Other colonies\' terms were much the same, though not identical.',
      template: {
        docTitle: 'Agreement for emigrants to Fiji, Madras, 1912',
        quoted: true,
        notesLabel: 'What it means',
        clauses: [
          { n: '1.', text: 'Period of Service. - Five years from Date of Arrival in the Colony.', note: 'Five years, for **one** employer.' },
          { n: '4.', text: 'Nine hours on each of five consecutive days ... and five hours on the Saturday ...', note: 'A long week, set by the contract.' },
          { n: '9.', text: 'Emigrants may return to India at their own expense after completing five years\' industrial residence ...', note: 'After five years, home only **if you pay**.', key: true },
          { n: '10.', text: 'After ten years\' continuous residence ... a free return passage ...', note: 'A free ticket home takes **ten** years.' }
        ],
        missing: { text: 'None of these clauses names a penalty.', note: 'Colonial law could **fine or jail** a worker who left or refused work. The form does not say so.' },
        source: 'K. L. Gillion, A History of Indian Immigration and Settlement in Fiji (1958), Appendix F.'
      },
      notes: {
        minutes: 3,
        keys: [
          'Indentured servant: one employer, a set term',
          'Five years; nine hours, five days, five on Saturday',
          'Home at your own cost after five; free after ten',
          'The penalties: fines or jail for leaving or refusing work',
          'The form recruits signed did not mention them',
          'Semicoerced: neither slavery nor a free contract'
        ],
        land: [
          'An indentured servant signed a contract to work for one employer for a set number of years, usually five, in return for the passage, a wage, a place to live and, after ten years, the right to a free passage home. These are clauses from the form a recruiter offered intending emigrants in Madras in 1912, for Fiji, printed in K. L. Gillion\'s history of Indian migration to Fiji. Read them aloud; the ellipses mark cuts.',
          'Then read what the form leaves out. Under colonial law a worker who left the estate without a pass or refused work could be fined or jailed. Gillion shows these penal sanctions "were not mentioned in the agreements the emigrants signed in India."',
          'That is what "semicoerced" means: not enslaved (the worker signed, could not be sold, and the term ended), and not free (for five years, leaving was a crime).',
          'The Primary Source module (08) holds a longer extract of the same form, for students who want it.'
        ],
        ask: 'What is missing from the agreement, and why would it matter to the person signing?',
        listenFor: 'The penalties. A person who did not know that leaving the estate could mean jail could not really weigh the choice.',
        avoid: 'Avoid "indenture was just slavery" and "indenture was a free job." It was neither.'
      }
    },
    {
      phase: 'chinese', kind: 'cine-banner', eyebrow: 'V · Many Did Not Choose · Cuba and Peru',
      kc: 'KC-5.4.II.B', title: 'A contract that slid toward force.',
      footer: 'The trade ended in **1874**, the year a Chinese commission questioned workers in Cuba.',
      template: {
        left: { name: 'Cuba' },
        right: { name: 'Peru' },
        rows: [
          { label: 'How many', left: 'About **125,000**, 1847 to 1874', right: 'About **100,000**, 1849 to 1874' },
          { label: 'The contract', left: '**Eight** years', right: '**Eight** years' },
          { label: 'The work', left: 'Sugar plantations', right: 'Plantations, railways and the **guano** islands' },
          { label: 'How they came', left: 'Most shipped through **Macao**; many tricked or kidnapped; many died on the voyage', right: 'Most shipped through **Macao**; many tricked or kidnapped; many died on the voyage' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Cuba about 125,000 (1847 to 1874); Peru about 100,000 (1849 to 1874)',
          'Eight-year contracts; most shipped through Macao',
          'Many tricked or kidnapped; many died at sea',
          'Peru: guano, the fertilizer of 6.4',
          'Ended 1874; a Chinese commission took testimony in Cuba',
          'A contract on paper, force in practice'
        ],
        land: [
          'From 1847 to 1874, roughly 125,000 Chinese indentured workers reached Cuba, and about 100,000 reached Peru from 1849 to 1874, on contracts of eight years, most of them shipped through Macao. Many were tricked or kidnapped, and many died on the voyage.',
          'In Peru some were sent to dig guano, the dried bird droppings Peru sold as fertilizer (Topic 6.4), on islands off its coast; others worked on plantations and railways.',
          'The trade ended in 1874, the year a Chinese government commission went to Cuba, questioned the workers and wrote down what had been done to them; about four in five of those who gave testimony said they had been kidnapped or deceived. Say the two happened in the same year; do not say the commission alone ended it.',
          'The picture is an AI reconstruction of Chinese workers digging guano on the Chincha Islands in the 1860s. It is a scene, not evidence.'
        ],
        ask: 'These workers had contracts. Why does the slide say the contract "slid toward force"?',
        listenFor: 'Many never chose: they were tricked or kidnapped into signing, and the contract then bound them for eight years.'
      }
    },
    {
      phase: 'convicts', kind: 'equation', eyebrow: 'V · Many Did Not Choose · Convicts',
      kc: 'KC-5.4.II.B', title: 'Sentenced, not chosen.',
      footer: 'Britain shipped more than **162,000** convicts to Australia between **1788** and **1868**.',
      template: {
        terms: [
          { word: 'A sentence', note: 'A court, not the worker, decided.' },
          { word: 'A ship', note: 'Britain to Australia; British India to the Andaman Islands.' },
          { word: 'A colony', note: 'Land to clear, and roads and towns to build.' }
        ],
        result: { word: 'Convict labor', note: 'The fourth kind of coerced migration in the Key Concept.' }
      },
      notes: {
        minutes: 1,
        keys: [
          'More than 162,000 convicts to Australia, 1788 to 1868',
          'British India: the Andaman Islands from 1858',
          'Russia: exiles to Siberia',
          'A court decided, not the migrant'
        ],
        land: [
          'Britain shipped more than 162,000 convicts to Australia between 1788 and 1868 to work and to settle a colony (the National Museum of Australia). India\'s British rulers sent convicts to the Andaman Islands from 1858. Russia sent exiles to Siberia, many of them to forced labor.',
          'Convict labor is the last of the Key Concept\'s list. The question "who decided?" has the plainest answer here: a court.'
        ],
        ask: 'Who decided whether a convict migrated?',
        listenFor: 'A court and a government, not the convict.'
      }
    },
    {
      phase: 'spectrum', kind: 'spectrum', eyebrow: 'VI · Many Chose. Many Did Not. · How Free?',
      kc: 'Unit 6: Learning Objective G', title: 'How free was the choice?',
      footer: 'The economy wanted workers. **Who decided** sorted how they came.',
      template: {
        valuesLabel: 'What it meant',
        positions: [
          { place: 'Free', name: 'Chose freely', wants: 'Italians in Argentina, Lebanese merchants, British engineers: they went for work and could come home.', values: ['Their own decision', 'Could change jobs'] },
          { place: 'Pressed', name: 'Chose under pressure', wants: 'Irish families in the Famine: free to go, but hunger pressed the choice.', values: ['Chose to go', 'Hunger pressed the choice'] },
          { place: 'Bound', name: 'Signed a contract', wants: 'Japanese in Hawaii, Indians in Mauritius and the Caribbean: most chose to sign, some after being misled; then the contract decided.', values: ['Chose to sign', 'Bound for years'] },
          { place: 'Tricked', name: 'Tricked or kidnapped', wants: 'Many Chinese shipped to Cuba and Peru: a contract on paper, force in practice.', values: ['A contract on paper', 'No real choice'] },
          { place: 'Forced', name: 'Sentenced or enslaved', wants: 'Convicts sent to Australia; enslaved Africans landed in Brazil and Cuba.', values: ['Someone else decided'] }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Learning objective G: the economic factors',
          'The pull: an economy that wanted workers',
          'Who decided sorted the patterns',
          'Free, pressed, bound, tricked, forced',
          'Many chose; many did not: both are true'
        ],
        land: [
          'Learning objective G asks for economic factors. The biggest is the pull: factories, mines, plantations and growing cities wanted workers. Who decided how those workers came sorted migration into its varied patterns.',
          'Read the line left to right. Free: Italians, Lebanese merchants, British engineers. Pressed: the Irish in the Famine, who chose, but under hunger. Bound: Japanese in Hawaii and Indians in Mauritius and the Caribbean, who chose to sign, after which the contract decided. Tricked: many Chinese sent to Cuba and Peru. Forced: convicts and the enslaved.',
          'Have students place a group they read about before you reveal it. Some will argue that the Irish belong further right, or that indentured Indians belong further right; that argument is the skill.'
        ],
        ask: 'Where would you put Indian indentured workers, and why?',
        listenFor: 'Bound: they chose to sign (though recruiters often misled them), and the contract, with its penalties, decided for five years.',
        ap: 'Causation: the economy\'s demand for workers is the cause; who decided explains why the results varied.'
      }
    },
    {
      phase: 'converge', kind: 'convergence', eyebrow: 'VI · Many Chose. Many Did Not. · Three Factors',
      kc: 'Unit 6: Learning Objective F', title: 'Three factors came together.',
      footer: 'The College Board\'s own question: how do **economic, environmental and technological** factors converge to cause migration?',
      template: {
        drivers: [
          { label: 'A reason to leave', text: 'More people than the land could feed, and crop failure (**environmental**). War and falling prices pushed too.' },
          { label: 'A way to go', text: 'Steamships and railways: fast, regular and two-way (**technological**).' },
          { label: 'Work at the other end', text: 'Factories, mines, plantations and cities wanted workers (**economic**).' }
        ],
        result: 'Mass migration, 1750 to 1900',
        link: 'Who decided sorted the patterns: chose, signed, sentenced or enslaved.'
      },
      notes: {
        minutes: 2,
        keys: [
          'Learning objective F: the environmental factors',
          'The CED sample activity: how factors converge',
          'Reason to leave: population, land, blight, war',
          'Way to go: steamships, railways',
          'Work at the other end: an economy that wanted workers',
          'Take one away and the migration shrinks'
        ],
        land: [
          'Mass migration happened when three things came together: a reason to leave (more people than the land could feed, and crop failure and war), a way to go (steamships and railways that made the trip fast, regular and two-way), and someone who wanted the worker (factories, mines, plantations and cities). That is the College Board\'s own sample question for this topic: economic, environmental and technological factors converge.',
          'The environmental factor is learning objective F\'s answer: the land and the number of people it had to feed, and a crop disease like the blight. The economic factor is learning objective G\'s: the work at the other end.',
          'Ask what happens if you remove one. Without the steamship, the Irish still starve but fewer can leave; without the jobs, the ships have no one to carry.'
        ],
        ask: 'Take away one of the three. What happens to migration?',
        listenFor: 'It shrinks: people with a reason to leave but no way to go stay; a way to go with no work at the other end draws few.',
        ap: 'Causation: several causes working together, which Checkpoint 2 asks for.'
      }
    },
    {
      retelling: true, phase: 'retell', kind: 'departure-board', eyebrow: 'Put It Together · The Whole Topic',
      title: 'Who went, why, and who decided?',
      footer: 'A reason to leave, a way to go, and work at the other end. **Many chose. Many did not.**',
      template: {
        board: 'Departures · 1788 to 1917',
        rows: [
          { who: 'Irish', from: 'Ireland', to: 'United States', push: 'Famine and tiny farms', pull: 'Railway, dock and city work', status: 'chose', statusText: 'Chose, pressed', home: 'Few' },
          { who: 'Italians', from: 'Italy', to: 'Argentina', push: 'Small plots, cheap wheat', pull: 'City jobs and the harvest', status: 'chose', home: 'Many' },
          { who: 'Japanese', from: 'Japan', to: 'Hawaii', push: 'Prices and land taxes', pull: 'Sugar plantations', status: 'contract', statusText: '3-year contract', home: 'Many' },
          { who: 'Indians', from: 'India', to: 'Mauritius', push: 'Debt and famine', pull: 'Sugar estates after slavery', status: 'contract', statusText: '5-year contract', home: 'Some' },
          { who: 'Chinese', from: 'China', to: 'Cuba, Peru', push: 'Land and war', pull: 'Sugar, guano and railways', status: 'contract', statusText: '8 years, tricked', home: 'Few' },
          { who: 'Convicts', from: 'Britain', to: 'Australia', push: 'A court\'s sentence', pull: 'A colony to build', status: 'sentenced', home: 'Few' }
        ]
      },
      notes: {
        minutes: 5,
        keys: [
          'Show it, hide it, redraw from memory',
          'Six departures: the topic\'s groups',
          'Columns: the four questions, plus return',
          'Enslaved Africans: the board\'s missing row',
          'Cells are labels; students explain the links',
          'Correct the myths from these rows'
        ],
        land: [
          'This is the slide the lesson drives toward. Show it, then hide it and have students redraw the six rows from memory.',
          'The columns are the reasoning move: the push (learning objective F\'s environmental factors, and some economic ones), the pull (learning objective G\'s economic factors), who decided (the variable that sorts the patterns), and came home (KC-5.4.I.B\'s return). The rows are the Key Concepts: the Irish and Italians chose (KC-5.4.II.A); the Japanese, Indians, Chinese and convicts are KC-5.4.II.B\'s semicoerced and coerced labor.',
          'Ask which row is missing: enslaved Africans, about 2.8 million landed in the Americas after the bans of 1807 and 1808, most in Brazil and Cuba. None chose, and none came home. They belong on any honest board.',
          'The cells stay short labels on purpose. Checkpoint 2 asks students to explain the chain; the board does not do that for them.',
          'Myths, corrected from these rows. "Migrants were all poor": the merchants and engineers on the spectrum. "Migration was one way": the "came home" column. "Most were forced": two of six rows chose, and the three streams were full of people who chose. "Indenture was slavery" or "a free contract": it had a term and a wage, and penalties for leaving. "The blight alone caused the Irish migration": the push cell says famine and tiny farms. "The Atlantic was the whole story": three rows cross other oceans.'
        ],
        ask: 'Which column changes most from row to row, and what does that tell you?',
        listenFor: 'Who decided. The reasons to leave and the pull of work are much alike; who decided is what makes the patterns vary.'
      }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Work Time · Modules 05, 06, 07, 10',
      title: 'Now you do the history.',
      footer: 'In this order. Checkpoint 2 not finished in class? It is homework.',
      template: {
        modules: [
          { code: 'Module 05', name: 'Skill Builder', note: 'Connect the steamship to return migration.', url: '../unit-6/lesson-6-6-causes-of-migration.html#modules' },
          { code: 'Module 06', name: 'Checkpoint 1', note: 'On your own, no coach.', url: '../unit-6/lesson-6-6-causes-of-migration.html#modules' },
          { code: 'Module 07', name: 'Evidence Lab', note: 'A contract, a ship\'s register, a census and the map.', url: '../unit-6/lesson-6-6-causes-of-migration.html#modules' },
          { code: 'Module 10', name: 'Checkpoint 2', note: 'Draft, work with Socrates, revise.', url: '../unit-6/lesson-6-6-causes-of-migration.html#modules' }
        ]
      },
      notes: {
        minutes: 29,
        keys: [
          'All four required today, in order',
          'Skill Builder: connect steam and return (5.B)',
          'Checkpoint 1: no coach',
          'Evidence Lab: who decided, from the documents',
          'Checkpoint 2 unfinished = homework',
          'Early finishers: Primary Source or BeInTheRoom'
        ],
        land: [
          'Modules 05, 06, 07 and 10 are required today, with the First & 10 (the build\'s call, story draft call 11). Each button opens the lesson page.',
          'The Skill Builder (Module 05) teaches 5.B on an everyday example, then asks students to connect the steamship to return migration, using the crossing times and one group that came home. The challenge is a new connection the deck does not model: cheap wheat from the Americas and southern Italian emigration.',
          'Checkpoint 1 (Module 06), with no coach, asks for the push (Ireland and one society with few factories), the way (Buenos Aires and one group that came home), one group that chose to go, and what an indentured servant agreed to. Give feedback in the room.',
          'The Evidence Lab (Module 07) holds the indenture agreement, the register of the Fatel Razack (1845), a photograph of Indian workers in Trinidad, the census of Ireland for 1841 and 1851, and the map of who moved and who decided.',
          'Checkpoint 2 (Module 10) is both objectives: one migration\'s environmental push, its economic pull, how steam made it possible and whether many came home, who decided, and a second migration with a different pattern. Socrates is told the skill is Causation. The revised answer in the box is what goes to Canvas.',
          'Early finishers, optional: the Primary Source (Module 08), the 1912 indenture agreement, or the BeInTheRoom, The Passage Contract, set at a registering officer\'s court in south India.'
        ],
        ask: 'Does your answer say why they left, how they went, what pulled them, and who decided?',
        listenFor: 'Skill Builder: both developments named and how one made the other possible. Checkpoint 1: a specific example for each step. Checkpoint 2: an environmental and an economic factor, and two different patterns.'
      }
    },
    {
      phase: 'close', kind: 'frame-subtitle',
      title: 'A reason to leave, a way to go, and work at the other end. Many chose. Many did not.',
      subtitle: 'Next: millions arrived somewhere new, and millions of families were left behind. What changed for both?',
      notes: {
        minutes: 2,
        keys: [
          'Italian harvest workers on the pampa, about 1895',
          'They chose, worked, and many went home',
          'The sentence answers both objectives',
          'Hand off to 6.7: what changed, there and at home'
        ],
        land: [
          'The picture is an AI reconstruction: a wheat harvest on the Argentine pampa near Rosario about 1895, with a portable steam engine driving a threshing machine and workers pitching sheaves. Many such crews were Italians who had crossed for the harvest. It closes the story the opening quay at Genoa began.',
          'This sentence answers both learning objectives: environmental factors (more people than the land could feed, and crises like the blight) and economic factors (an economy that wanted workers), carried by steamships and railways, and sorted by who decided.',
          'Leave the 6.7 question open: what changed for the places migrants arrived in, and for the families they left? Do not answer it.'
        ],
        ask: 'What is the one-sentence answer to Topic 6.6?',
        listenFor: 'More people moved because a reason to leave, a way to go and work at the other end came together; many chose to go, and many others were indentured, sentenced or enslaved.'
      }
    }
  ]
};
