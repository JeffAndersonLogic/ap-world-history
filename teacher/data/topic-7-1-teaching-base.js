/*
 * Topic 7.1 canonical Teaching OS source.
 * CED: Fall 2026 p. 130 (scripts/lib/ced-source/unit-7.js). Learning
 * objective A: explain how internal and external factors contributed to
 * change in various states after 1900. Key Concepts KC-6.2.I, KC-6.2.I.A and
 * KC-6.2.II.D. Reasoning process: Continuity and Change. Suggested skill:
 * 4.B Contextualization. The CED gives no illustrative examples for 7.1, so
 * every case is either in a Key Concept (the Ottoman, Russian and Qing
 * empires; Russia's communist revolution; the Mexican Revolution) or chosen
 * by the story as evidence inside a claim.
 * Story: docs/TOPIC-7-1-STORY-DRAFT.md, approval delegated to the independent
 * reviewer loop (Jeff's standing rule of 2026-10-12). First & 10 "Pressure
 * Inside, Pressure Outside" is written from the same story, and this deck
 * retells it.
 * Spine: squeezed from inside and outside, the old orders broke. New states
 * took their place, but much kept going, and the West still sat on top, for
 * now.
 * Wall version: Pressure inside. Pressure outside. The old orders broke. Much
 * kept going.
 * Retelling slide: the succession board (phase 'retell').
 *
 * Built in the lesson shape (docs/PRESENTATION-AUTHORING.md section 7), with
 * Topics 4.4 and 6.6 as the models: `outline` is the teaching outline the
 * briefing opens on; a road map before the First & 10 shows the same section
 * headers; every story slide's eyebrow names its section; no projected slide
 * carries a minute count; the myths live in `outline.watch` and the retelling
 * notes; one Work Time launch pad follows the retelling slide.
 *
 * 4.B is modeled on Russia inside the First World War (phase 'context'): why
 * the tsar fell in 1917 and not in 1905. The Skill Builder asks students to
 * contextualize one fall themselves.
 *
 * Five slide templates were made for this topic (round 16 of the library,
 * 2026-12-15, Jeff's request): century-bookends (phase 'bookends'),
 * pressure-vise ('china'), shockwave ('context'), promise-check ('promise')
 * and succession-board ('retell').
 *
 * Class dates: none on the schedule yet (it ends at the Semester 1 Final,
 * 2026-12-18). Required modules (story draft call 2): 02 First & 10, 05
 * Skill Builder, 06 Checkpoint 1, 07 Evidence Lab and 10 Checkpoint 2; the
 * Primary Source (Lenin's April Theses) and the BeInTheRoom (The Petrograd
 * Order) are optional. When the schedule lists 7.1, its modules must match
 * outline.required and the Work Time pad.
 *
 * Pictures: six AI reconstructions are planned
 * (docs/TOPIC-7-1-IMAGE-PROMPTS.md) but were not generated, because the image
 * generator was down on 2026-12-15. Until they are, the question, Mexico,
 * revolution and landing slides use real pictures already mirrored for the
 * course, each credited; the other slides carry their meaning in words.
 * Pictures and credits: topic-7-1-presentation-assets.js. The Armenian
 * genocide belongs to 7.8; the Ottoman notes name it so a question can be
 * answered and sent there.
 */
window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '7.1',
    minutes: 90,
    title: 'Shifting Power After 1900',
    subtitle: 'Pressure inside. Pressure outside. The old orders broke. Much kept going.',
    essentialQuestion: 'Why did the old empires fall after 1900, and what changed when they did?',
    apFocus: 'Continuity and Change, with Contextualization 4.B',
    endTarget: 'Students can explain that the West dominated the global political order in 1900 and that empires gave way to new states over the century (KC-6.2.I). They can explain how a combination of internal and external factors brought down the Qing, Russian and Ottoman empires, and how the changes in Russia led to communist revolution (KC-6.2.I.A). They can explain how a political crisis in Mexico became a revolution that challenged the existing political and social order (KC-6.2.II.D). For each fall they can say what changed and what kept going (Continuity and Change), and they can explain the tsar\'s fall in 1917 inside the context of the First World War (4.B).'
  },

  priorities: {
    must: [
      'Answer the objective with both kinds of factor for every fall: pressure from inside AND pressure from outside, and how they worked together.',
      'Teach KC-6.2.I.A\'s "eventually": two Russian revolutions in 1917, the tsar in February and the Bolsheviks in October.',
      'Teach KC-6.2.II.D with both halves: a political crisis (the 1910 election) and a challenge to the social order (the Constitution of 1917).',
      'Ask the continuity question every time: what changed, and what kept going?',
      'Land the spine with the succession board: pressure inside, pressure outside, the old orders broke, much kept going.'
    ],
    should: [
      'Model 4.B once on Russia: the First World War is the context that explains why the tsar fell in 1917 and not in 1905.',
      'Check the Bolsheviks\' promise, "Peace, Land, and Bread," against what came after.',
      'Correct the myths on the retelling slide: "the empires fell because of the First World War alone"; "one revolution in Russia"; "the new states were democracies"; "Mexico was one of the empires"; "after 1923 the West was finished".'
    ],
    could: [
      'Point students who want more depth to the deep reading on Topic 7.1.',
      'Offer the Primary Source (Lenin\'s April Theses) or the BeInTheRoom, The Petrograd Order, as early-finisher options.'
    ]
  },

  outline: {
    required: ['02 First & 10', '05 Skill Builder', '06 Checkpoint 1', '07 Evidence Lab', '10 Checkpoint 2'],
    sections: [
      { label: 'I', title: 'On top of the world', kc: 'KC-6.2.I', points: [
        '1900: the West on top; four old orders beside it',
        'Between 1911 and 1923 all four fell',
        'Pressure inside (internal) plus pressure outside (external)'
      ] },
      { label: 'II', title: 'China: reform too late', kc: 'KC-6.2.I.A', points: [
        'Outside: defeats, the Boxer War, 450 million taels',
        'Inside: the New Army, schools, assemblies the court created',
        'Wuchang, 10 October 1911; Puyi gives up the throne, 12 February 1912',
        'Kept going: Yuan Shikai, then warlords; foreign privileges'
      ] },
      { label: 'III', title: 'Mexico: a political crisis', kc: 'KC-6.2.II.D', points: [
        'Díaz since 1876: railways, foreign money, landless villages',
        'The 1910 election: Madero arrested, Díaz declared the winner',
        'Zapata and Villa; more than 800,000 fewer people by 1921',
        'The Constitution of 1917: land, oil, workers, Church'
      ] },
      { label: 'IV', title: 'Russia: war breaks the tsar', kc: 'KC-6.2.I.A', points: [
        '1905: defeat by Japan, Bloody Sunday, a Duma with little power',
        'Contextualize it (4.B): the First World War',
        'February 1917: bread, strikes, soldiers; the tsar gives up the throne',
        'October 1917: the Bolsheviks; "Peace, Land, and Bread" checked'
      ] },
      { label: 'V', title: 'The Ottomans: an empire becomes a nation', kc: 'KC-6.2.I.A', points: [
        'Debt (1875, 1881) and lost lands (1911 to 1913)',
        'The Young Turks, 1908; on Germany\'s side in 1914; defeat in 1918',
        'Mustafa Kemal; the sultanate ends 1922; the Republic of Turkey 1923'
      ] },
      { label: 'VI', title: 'What changed, what kept going', kc: 'Unit 7: Learning Objective A', points: [
        'Changed: who the state claimed to rule for',
        'Kept going: strong rulers, armies, foreign pressure, the West on top',
        'Retell it on the succession board'
      ] }
    ],
    wrap: {
      title: 'Put it together',
      columns: ['What changed', 'What kept going'],
      rows: [
        { label: 'Qing China', cells: ['A republic, 1912', 'Generals with armies; foreign privileges'] },
        { label: 'Díaz\'s Mexico', cells: ['The Constitution of 1917', 'Generals in power; big estates into the 1930s'] },
        { label: 'Romanov Russia', cells: ['A communist state, the Soviet Union', 'Rulers no one could vote out; a secret police'] },
        { label: 'Ottoman Empire', cells: ['The Republic of Turkey, 1923', 'Officers in charge; most Arab lands under Britain and France'] }
      ]
    },
    vocabulary: [
      { term: 'Internal Factor', def: 'A pressure from inside a state, like poor farmers who want land or rulers who will not share power.' },
      { term: 'External Factor', def: 'A pressure from outside a state, like defeat in war, foreign armies or money owed to foreign lenders.' },
      { term: 'Dynasty', def: 'A family of rulers who pass the throne from one generation to the next.' },
      { term: 'Boxers', def: 'A Chinese peasant movement that attacked foreigners and Chinese Christians in 1900.' },
      { term: 'New Army', def: 'The modern army the Qing built after 1901, whose soldiers rebelled in 1911.' },
      { term: 'Republic', def: 'A state with no king or emperor, whose leaders claim to rule for the people.' },
      { term: 'Warlord', def: 'A general who ruled his own region with his own army, as in China after 1916.' },
      { term: 'Political Crisis', def: 'A moment when people stop accepting the government\'s right to rule.' },
      { term: 'Constitution of 1917', def: 'Mexico\'s revolutionary constitution, which gave the nation first claim to land and oil and gave workers rights.' },
      { term: 'Provisional Government', def: 'The temporary government that ruled Russia from March to October 1917.' },
      { term: 'Bolsheviks', def: 'Lenin\'s party, which seized power in Russia in October 1917.' },
      { term: 'Communism', def: 'The idea that workers should own the factories and land together, with no rich owners.' },
      { term: 'Young Turks', def: 'Ottoman officers and officials who forced the sultan to restore the constitution in 1908.' },
      { term: 'Mandate', def: 'A territory the League of Nations gave a power such as Britain or France to rule after the First World War.' }
    ],
    watch: [
      { myth: '"The empires fell because of the First World War."', fix: 'The war finished two of them, but the pressure from inside and outside was there first: the Qing fell in 1912, before the war, and Russia nearly broke in 1905.' },
      { myth: '"Russia had one revolution, the communist one."', fix: 'Two, in 1917. In February a crowd and the army forced the tsar out; in October the Bolsheviks took power from the Provisional Government. That is the CED\'s "eventually."' },
      { myth: '"The new states were democracies."', fix: 'They claimed to rule for the people, the nation or the workers. Most were ruled by generals, a single party or a strongman.' },
      { myth: '"Mexico was one of the empires."', fix: 'It was a republic ruled for decades by one man. It is in this topic because a political crisis there turned into a revolution against the existing order.' },
      { myth: '"After 1923 the West was finished."', fix: 'Britain and France ruled more land after the war than before it, through the mandates. The maritime empires gave way only later in the century.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the objective, the three Key Concepts, the myths.', students: 'Not projected.', slide: 1 },
    { id: 'beready', label: 'BeReady', range: '0-4', minutes: 4, teacher: 'Retrieve 6.5 and 6.2. Bridge: the old empires were about to break.', students: 'Answer from memory.', slide: 2 },
    { id: 'question', label: 'The Question', range: '4-5', minutes: 1, teacher: 'Pose the topic question over the fighting in China in 1900.', students: 'Guess what brings an old empire down.', slide: 3 },
    { id: 'roadmap', label: 'Road Map', range: '5-6', minutes: 1, teacher: 'Show the six sections before the reading.', students: 'See where the story is going.', slide: 4 },
    { id: 'first10', label: 'First & 10', range: '6-20', minutes: 14, teacher: 'Module 02: students read "Pressure Inside, Pressure Outside" in class.', students: 'Build the four-row table.', slide: 5 },
    { id: 'bookends', label: '1900 and 1923', range: '20-22', minutes: 2, teacher: 'Four old orders in 1900, none by 1923.', students: 'Which fell first?', slide: 6 },
    { id: 'squeeze', label: 'The Squeeze', range: '22-24', minutes: 2, teacher: 'Internal plus external factors.', students: 'Sort a pressure: inside or outside?', slide: 7 },
    { id: 'china', label: 'China', range: '24-27', minutes: 3, teacher: 'The vise on the Qing.', students: 'Which side squeezed first?', slide: 8 },
    { id: 'chinafall', label: 'The Qing Fall', range: '27-29', minutes: 2, teacher: 'Railways to Wuchang to abdication.', students: 'What kept going?', slide: 9 },
    { id: 'mexico', label: 'Mexico', range: '29-32', minutes: 3, teacher: 'A stolen election becomes a revolution.', students: 'What was the political crisis?', slide: 10 },
    { id: 'mexicocc', label: 'The Constitution', range: '32-34', minutes: 2, teacher: 'What changed, what kept going.', students: 'Which change challenged the social order?', slide: 11 },
    { id: 'context', label: 'Contextualize It', range: '34-37', minutes: 3, teacher: 'Model 4.B: why 1917 and not 1905.', students: 'Say the context in one sentence.', slide: 12 },
    { id: 'revolutions', label: 'Two Revolutions', range: '37-40', minutes: 3, teacher: 'February, then October.', students: 'Which revolution was communist?', slide: 13 },
    { id: 'promise', label: 'Promise Check', range: '40-42', minutes: 2, teacher: 'Peace, Land, and Bread, checked.', students: 'Kept, partly or not kept?', slide: 14 },
    { id: 'ottomans', label: 'The Ottomans', range: '42-45', minutes: 3, teacher: 'Debt, lost lands, war, a republic.', students: 'Which pressure was oldest?', slide: 15 },
    { id: 'whole', label: 'What Kept Going', range: '45-47', minutes: 2, teacher: 'Change and continuity for the whole topic.', students: 'Name one thing that kept going.', slide: 16 },
    { id: 'retell', label: 'Succession Board', range: '47-52', minutes: 5, teacher: 'Students redraw the board from memory; correct the myths here.', students: 'Retell the whole topic.', slide: 17 },
    { id: 'worktime', label: 'Work Time', range: '52-88', minutes: 36, teacher: 'Modules 05, 06, 07 and 10, in that order. Checkpoint 1 with no coach. Checkpoint 2 finishes at home if needed.', students: 'Skill Builder, Checkpoint 1, Evidence Lab, Checkpoint 2.', slide: 18 },
    { id: 'close', label: 'Landing Sentence', range: '88-90', minutes: 2, teacher: 'Land the answer and leave the 7.2 question open.', students: 'Say the topic in one sentence.', slide: 19 }
  ],

  quickLaunch: [
    { label: 'Student Lesson 7.1', url: '../unit-7/lesson-7-1-shifting-power.html' },
    { label: 'First & 10', url: '../unit-7/first-and-10-topic-7-1-shifting-power-capture.html' },
    { label: 'BeInTheRoom: The Petrograd Order', url: '../beintheroom/unit-7/the-petrograd-order.html' },
    { label: 'Deep Reading', url: '../unit-7/deep-reading-topic-7-1-shifting-power.html' }
  ],

  projection: {
    storageKey: 'behistorical-topic-7-1-slide',
    title: 'Topic 7.1 Presentation',
    file: 'present-topic-7-1.html'
  },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'Pressure inside. Pressure outside. The old orders broke. Much kept going.',
      subtitle: 'Continuity and Change, with Contextualization 4.B. One objective, three Key Concepts, and two questions for every fall: what changed, and what kept going?',
      notes: {
        minutes: 2,
        keys: [
          'Spine: squeezed from both sides, the old orders broke',
          'LO A: internal and external factors, change in states',
          'KC-6.2.I: the West on top in 1900',
          'KC-6.2.I.A: Qing, Russia, Ottomans; then communist revolution',
          'KC-6.2.II.D: Mexico, a political crisis',
          'Model 4.B on Russia inside the war',
          'Why the war began is 7.2\'s'
        ],
        land: [
          'CED p. 130. Learning objective A (Governance): explain how internal and external factors contributed to change in various states after 1900.',
          'KC-6.2.I: the West dominated the global political order at the beginning of the 20th century, but both land-based and maritime empires gave way to new states by the century\'s end. KC-6.2.I.A: the older, land-based Ottoman, Russian, and Qing empires collapsed due to a combination of internal and external factors; these changes in Russia eventually led to communist revolution. KC-6.2.II.D: states around the world challenged the existing political and social order, including the Mexican Revolution that arose as a result of political crisis.',
          'The reasoning process is Continuity and Change. For every fall ask two questions: what changed, and what kept going? The mechanism of the change is the objective\'s own words: pressure from inside (internal factors) and pressure from outside (external factors), working together. The suggested skill is 4.B, Contextualization, modeled once on Russia inside the First World War.',
          'The CED gives no illustrative examples for 7.1. The four cases are the three empires the Key Concept names and the Mexican Revolution it names.',
          'Owns: all three Key Concepts. Bridge only: why the First World War began (7.2) and how it was fought (7.3), named only as the war that broke Russia and the Ottomans; the mandates (7.5); the Five-Year Plans and Mexico\'s oil (7.4); unequal treaties (6.5), retrieved, not retold. The Armenian genocide is 7.8\'s: if a student raises it in the Ottoman section, say it is real, that it happened in this war, and that the course studies it in 7.8.',
          'Myths, corrected on the retelling slide: "the empires fell because of the First World War"; "Russia had one revolution"; "the new states were democracies"; "Mexico was one of the empires"; "after 1923 the West was finished."',
          'Pictures: six AI reconstructions were planned (docs/TOPIC-7-1-IMAGE-PROMPTS.md) but could not be made on build day, so the slides use real pictures already in the course, each credited: a print of the fighting in China in 1900, a photograph of Emiliano Zapata, a photograph of Petrograd in July 1917 and a portrait of Mustafa Kemal.'
        ],
        ask: 'What is the one sentence I want every student to leave with?',
        listenFor: 'Squeezed from inside and outside, the old orders broke between 1911 and 1923; new states took their place, but much kept going, and the West still sat on top.',
        avoid: 'Avoid explaining why the First World War started (7.2). Name it as the war that broke Russia and the Ottomans and move on.'
      }
    },
    {
      phase: 'beready', kind: 'beready-recall', eyebrow: 'BeReady · No Notes',
      title: 'Pull the last unit back from memory.',
      template: {
        questions: [
          { label: 'Topic 6.5', text: 'Name one way industrial powers forced their terms on Qing China without ruling it.' },
          { label: 'Topic 6.2', text: 'In 1895 Japan took a colony from China. Which one, and how?' },
          { label: 'Unit 6', text: 'Name two industrial powers that ruled colonies on more than one continent in 1900.' }
        ],
        turn: 'In 1900 the industrial powers sat on top of the world. Today: **the old empires beside them break.**'
      },
      notes: {
        minutes: 4,
        keys: [
          'Fast answers, no reteaching',
          '6.5: unequal treaties, spheres of influence, loans',
          '6.2: Taiwan, by treaty after a war',
          'Unit 6: Britain, France, the Netherlands, others',
          'Bridge: the old empires are about to break'
        ],
        land: [
          'No notes. Take fast answers and do not reteach.',
          'Accept: unequal treaties, treaty ports, spheres of influence, special rights for foreigners, loans (6.5); Taiwan, given to Japan by treaty after China lost the war of 1894 to 1895 (6.2); Britain, France, the Netherlands, Germany, the United States (Unit 6).',
          'Prompt 1 sets up the pressure from outside on the Qing. Prompt 2 sets up the defeat that came before the Boxer War. Prompt 3 is KC-6.2.I\'s starting point.'
        ],
        ask: 'If foreign powers could force their terms on China, what did that do to the Qing court\'s standing with its own people?',
        listenFor: 'It made the court look weak. That is the pressure from inside that section II adds.',
        ap: 'Retrieval plus bridge: Unit 6 explained how the industrial powers rose; 7.1 explains what their pressure, and pressure from inside, did to the old orders.'
      }
    },
    {
      phase: 'question', kind: 'frame-subtitle',
      title: 'Why did the old empires fall after 1900, and what changed when they did?',
      subtitle: 'China, 1900: foreign armies fight Chinese forces, in a colored print.',
      notes: {
        minutes: 1,
        keys: [
          'A print of the fighting in China, 1900',
          'Foreign armies inside the oldest old order',
          'Ask what brings an old empire down'
        ],
        land: [
          'The picture is a colored print of a battle in 1900 between the foreign armies and Chinese forces, probably the fighting at Tianjin. Its artist and the date it was printed are not recorded, so treat it as a picture of the war, not a record of a battle.',
          'Let students guess what could bring down an empire that had ruled for more than 250 years. Keep the guesses: some will be inside pressures, some outside. Section I sorts them.',
          'Do not answer yet.'
        ],
        ask: 'What could bring down an empire that had ruled for more than 250 years?',
        listenFor: 'Any guess: war, foreign armies, rebels, money, a weak ruler. Keep the list for the squeeze slide.'
      }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Today\'s Road Map',
      title: 'Where we are going today.',
      template: {
        question: 'Why did the old empires fall after 1900, and what changed when they did?',
        stops: [
          { label: 'I', text: 'On top of the world' },
          { label: 'II', text: 'China: reform too late' },
          { label: 'III', text: 'Mexico: a political crisis' },
          { label: 'IV', text: 'Russia: war breaks the tsar' },
          { label: 'V', text: 'The Ottomans: an empire becomes a nation' },
          { label: 'VI', text: 'What changed, what kept going' },
          { label: '✓', text: 'Pressure inside. Pressure outside. The old orders broke. Much kept going.', key: true }
        ],
        thenLabel: 'Then',
        then: 'Skill Builder · Checkpoint 1 · Evidence Lab · Checkpoint 2'
      },
      notes: {
        minutes: 1,
        keys: [
          'The whole day before the reading',
          'Four falls: China, Mexico, Russia, the Ottomans',
          'Every fall: inside, outside, changed, kept going',
          'Same headers as the reading and your outline'
        ],
        land: [
          'Read the six headers aloud before the First & 10, so students know the story\'s shape before they meet its details. Every story slide\'s eyebrow names its section (I to VI).',
          'Section I is KC-6.2.I. Sections II, IV and V are KC-6.2.I.A (the three empires, with Russia\'s communist revolution in IV). Section III is KC-6.2.II.D (Mexico). Section VI answers the learning objective.'
        ],
        ask: 'Which do you think breaks an old order faster, pressure from inside or pressure from outside?',
        listenFor: 'Any reasoned guess; the answer the topic gives is "both, together."'
      }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10',
      title: 'Read for four falls.',
      subtitle: 'For each old order: what pushed from inside, what pushed from outside, what changed, and what kept going?',
      action: { label: 'Open First & 10', url: '../unit-7/first-and-10-topic-7-1-shifting-power-capture.html' },
      notes: {
        minutes: 14,
        keys: [
          'Read "Pressure Inside, Pressure Outside" in class',
          'Students build the four-row table as they read',
          'Q1 and Q3 Continuity and Change; Q2 Contextualization',
          'Answers reach Canvas via Gather'
        ],
        land: [
          'Students read "Pressure Inside, Pressure Outside" in class. The slides that follow retell it with evidence, so they are retrieval, not a first telling.',
          'Circulate for students who build the table the reading asks for: one row each for China, Mexico, Russia and the Ottomans, with columns for the pressure from inside, the pressure from outside, what changed and what kept going.',
          'Questions 01 and 03 are Continuity and Change (one fall with both kinds of pressure; one change and one continuity, with facts). Question 02 is Contextualization: why the tsar fell in 1917 and not in 1905. The answers reach Canvas through Gather All My Work.'
        ],
        ask: 'Which column of your table is hardest to fill, and why?',
        listenFor: 'Often "what kept going": the reading has to be read closely for it. That is the column this topic cares most about.'
      }
    },
    {
      phase: 'bookends', kind: 'century-bookends', eyebrow: 'I · On Top of the World · 1900 and 1923',
      kc: 'KC-6.2.I', title: 'Four old orders in 1900. None of them by 1923.',
      template: {
        from: { year: '1900', name: 'Old orders standing', items: ['The **West** on top: colonies, warships, banks', 'Beside it: the Qing, the tsars, the sultans and **Díaz**'] },
        to: { year: '1923', name: 'New states in their place', items: ['A Chinese **republic**, a **Soviet** state, a Turkish **republic**', 'A new Mexican **constitution**'] },
        trackLabel: 'What fell on the way',
        marks: [
          { year: '1911', text: 'Díaz resigns and leaves Mexico' },
          { year: '1912', text: 'The Qing give up the throne' },
          { year: '1917', text: 'The tsar gives up the throne', key: true },
          { year: '1922', text: 'The Ottoman sultanate is abolished' },
          { year: '1923', text: 'The Republic of Turkey' }
        ],
        result: { label: 'And yet', text: 'The **West** still sat on top. The empires at sea gave way only later in the century.' }
      },
      notes: {
        minutes: 2,
        keys: [
          'KC-6.2.I: the West dominated in 1900',
          'Four old orders, all gone between 1911 and 1923',
          'Land empires first; sea empires later (Unit 8)',
          'The West stayed on top, for now'
        ],
        land: [
          'KC-6.2.I sets the frame for the whole century: the West dominated the global political order in 1900, and both land-based and maritime empires gave way to new states by the century\'s end. This topic is the first part of that story: the old land-based orders broke between 1911 and 1923.',
          'Read the track: Díaz resigned in May 1911; the Qing gave up the throne on 12 February 1912; Nicholas II gave up the throne in March 1917; the Ottoman sultanate was abolished on 1 November 1922; the Republic of Turkey was declared on 29 October 1923.',
          'The result band is the continuity. Britain and France came out of the war ruling more land, not less, and the empires at sea gave way only after the next war (Unit 8). Mexico was not an empire, and it was not ruled by a dynasty: it is here because the CED names its revolution, a political crisis that challenged the existing political and social order.'
        ],
        ask: 'Which of the four fell first, and does that surprise you?',
        listenFor: 'Díaz in Mexico (1911), then the Qing (1912). Both fell before the First World War, so the war cannot be the whole explanation.',
        ap: 'Continuity and Change: four new states (change) inside a world the West still led (continuity).'
      }
    },
    {
      phase: 'squeeze', kind: 'equation', eyebrow: 'I · On Top of the World · The Squeeze',
      kc: 'KC-6.2.I.A', title: 'Neither kind of pressure alone brought down an empire.',
      footer: 'The College Board\'s words: "a **combination** of internal and external factors."',
      template: {
        terms: [
          { word: 'Inside', note: 'Land-hungry farmers, peoples who wanted a nation, rulers who would not share power' },
          { word: 'Outside', note: 'Defeat in war, foreign armies, money owed to foreign lenders' }
        ],
        result: { word: 'An old order breaks', note: 'Inside and outside working together' }
      },
      notes: {
        minutes: 2,
        keys: [
          'Internal factor: pressure from inside',
          'External factor: pressure from outside',
          '"A combination": both, working together',
          'Sort the question slide\'s guesses'
        ],
        land: [
          'An internal factor is a pressure from inside a state: farmers who want land, peoples who want a nation of their own, rulers who will not share power. An external factor is a pressure from outside: defeat in war, foreign armies, money owed to foreign lenders.',
          'The Key Concept says the empires collapsed "due to a combination" of the two. Not a list of causes, and not one kind or the other: the two worked together. Every fall today is told with both.',
          'Go back to the guesses from the question slide and sort them: which came from inside, which from outside?'
        ],
        ask: 'One of your guesses was war. Is that inside or outside, and what would it do inside the state?',
        listenFor: 'Outside. A lost war costs money and lives and makes the ruler look weak, which feeds the anger inside.',
        ap: 'Continuity and Change: this is the mechanism of the change the objective asks about.'
      }
    },
    {
      phase: 'china', kind: 'pressure-vise', eyebrow: 'II · China: Reform Too Late · The Squeeze',
      kc: 'KC-6.2.I.A', title: 'The court reformed to survive, and the reforms turned on it.',
      template: {
        insideLabel: 'Pressure inside',
        inside: [
          'A modern **New Army**, trained in new ideas',
          'New schools; students sent to Japan',
          'Provincial **assemblies**, elected from 1909',
          'Anger at railway loans from foreign banks, 1911'
        ],
        outsideLabel: 'Pressure outside',
        outside: [
          '**Unequal treaties** since the 1840s (Topic 6.5)',
          'Defeat by **Japan**, 1895',
          'The Boxer War: eight foreign armies in Beijing, 1900',
          '**450 million taels** of silver owed, with interest'
        ],
        state: { tag: 'The old order', name: 'The Qing dynasty', note: 'Emperors in Beijing since 1644', fell: { date: '12 February 1912', text: 'The court gives up the throne for Puyi, aged six' } },
        alone: 'The defeats made the court reform. The reforms trained the **officers, students and provincial leaders** who brought it down.'
      },
      notes: {
        minutes: 3,
        keys: [
          'Outside: treaties, 1895, the Boxer War, the indemnity',
          '450 million taels over 39 years, with interest',
          'Inside: the reforms the court itself created',
          'From 1901: New Army, schools; exams ended 1905',
          'Inside and outside fed each other'
        ],
        land: [
          'Outside first. For sixty years foreign powers had beaten the Qing in war and forced unequal treaties on China (6.5). Japan beat China in 1895. In 1900 the Boxers, a peasant movement, attacked foreigners and Chinese Christians in northern China, and the court backed them. Eight foreign nations sent an army that took Beijing. The settlement of 1901 made China pay 450 million taels of silver, with interest, over 39 years.',
          'Then the court tried to save itself by changing. From 1901 it built a modern army, the New Army, opened new schools and sent students to Japan. In 1905 it ended the examinations that had chosen officials for centuries, and in 1909 it let the provinces elect assemblies.',
          'Here is how the two kinds of pressure worked together: the defeats from outside drove the reforms, and the reforms created the people inside who turned on the court: officers with new ideas, students who wanted a stronger China, provincial leaders who wanted a say.'
        ],
        ask: 'How did pressure from outside create pressure from inside?',
        listenFor: 'The defeats forced the court to reform, and the reforms trained the officers, students and provincial leaders who rebelled.',
        ap: 'The objective\'s "combination": the external factor produced the internal one.'
      }
    },
    {
      phase: 'chinafall', kind: 'story-steps', eyebrow: 'II · China: Reform Too Late · The Fall',
      kc: 'KC-6.2.I.A', title: 'From a railway quarrel to the end of the emperors.',
      footer: '**Kept going:** a general, Yuan Shikai, took power; after 1916 China split among **warlords**. Foreign powers kept their special rights.',
      template: {
        steps: [
          { label: '1911', text: 'The court takes over provincial **railways**, to be built with foreign loans. Protests follow.' },
          { label: '10 Oct.', text: '**New Army** soldiers rebel in Wuchang. Province after province breaks away.' },
          { label: '12 Feb. 1912', text: 'The court gives up the throne. China becomes a **republic**.', key: true },
          { label: 'Changed', text: 'More than **two thousand years** of rule by emperors are over.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Railway loans: inside and outside in one quarrel',
          'Wuchang, 10 October 1911: the New Army rebels',
          'Abdication, 12 February 1912',
          'Changed: no emperor. Kept: generals, warlords, foreign privileges'
        ],
        land: [
          'In 1911 the court took over plans for provincial railways, to be built with loans from foreign banks. The protests that followed joined the two pressures in one quarrel: provincial leaders inside, foreign lenders outside.',
          'On 10 October 1911 New Army soldiers in Wuchang rebelled, and province after province broke away from the Qing. On 12 February 1912 the court gave up the throne on behalf of the six-year-old emperor, Puyi. China became a republic, and more than two thousand years of rule by emperors were over.',
          'What kept going is in the footer. A general, Yuan Shikai, took power and in 1915 tried to make himself emperor. After he died in 1916, China split among warlords, generals who ruled their own regions with their own armies. Foreign powers kept their special rights in China\'s port cities.',
          'If students ask about Sun Yat-sen: he was the best-known revolutionary leader and briefly the republic\'s provisional president, but the rising at Wuchang was the soldiers\' own, and Yuan Shikai held the real power.'
        ],
        ask: 'China became a republic in 1912. Name one thing that changed and one that kept going.',
        listenFor: 'Changed: no emperor, a republic. Kept going: generals with armies held power; foreign powers kept their privileges.',
        ap: 'Continuity and Change: a new name for the state, old patterns of power.'
      }
    },
    {
      phase: 'mexico', kind: 'story-scene', eyebrow: 'III · Mexico: A Political Crisis',
      kc: 'KC-6.2.II.D', title: 'A stolen election became a revolution.',
      footer: 'Mexico was not an empire. Its old order broke mostly from **inside**; foreign owners of its railways, mines and oil were part of the anger.',
      template: {
        steps: [
          { label: 'Díaz', text: 'In power since 1876. Railways and **foreign money**; village land swallowed by estates.' },
          { label: '1910', text: 'Díaz, nearly eighty, has his challenger **Madero** arrested and declares himself the winner. Madero calls a revolt.', key: true },
          { label: '1911', text: 'Rebels win in the north. In May **Díaz resigns** and leaves Mexico.' },
          { label: 'A decade', text: '**Zapata** fights for village land; **Villa** raises armies in the north. Leaders fight each other.' }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'KC-6.2.II.D: revolution from a political crisis',
          'Outside: well over a billion dollars of foreign investment',
          'Inside: most rural families owned no land',
          'The crisis: the 1910 election',
          'Zapata: "Land and Liberty"; Villa in the north'
        ],
        land: [
          'Porfirio Díaz had held power, with one four-year break, since 1876. He brought order and railways. Foreign investors, many from the United States and Britain, put well over a billion dollars into Mexico\'s railways, mines and oil. The gains went to a few. Huge estates called haciendas swallowed village land, and by 1910 most rural families owned no land of their own.',
          'The political crisis is the Key Concept\'s phrase: a moment when people stop accepting the government\'s right to rule. In 1910 Díaz was eighty. When Francisco Madero, a wealthy reformer, ran against him, Díaz had him arrested and declared himself the winner again. Madero escaped to Texas and called for a revolt to begin on 20 November 1910. By May 1911 Díaz had resigned and left Mexico.',
          'The revolution did not stop with a new president. In the south Emiliano Zapata led villagers who wanted their land back, under the cry "Land and Liberty." In the north Pancho Villa raised armies of ranch hands, miners and farmers. Leaders fought each other for most of a decade, and the census of 1921 counted more than 800,000 fewer Mexicans than the census of 1910.',
          'The photograph is a posed studio portrait of Zapata, said to date from 1914. Ask how it presents him, and whether we can know who chose it: what does the picture want the viewer to see?'
        ],
        ask: 'What was the political crisis, and why did it start a revolution rather than just a change of president?',
        listenFor: 'The stolen election of 1910. It became a revolution because the anger underneath was about land and who got the gains, so the fighting went on after Díaz left.',
        ap: 'KC-6.2.II.D in two halves: the political crisis (this slide) and the challenge to the social order (the next).'
      }
    },
    {
      phase: 'mexicocc', kind: 'continuity-change', eyebrow: 'III · Mexico: A Political Crisis · The Constitution',
      kc: 'KC-6.2.II.D', title: 'The Constitution of 1917 challenged the old order.',
      template: {
        theme: 'dark',
        date: '1917',
        before: { tag: 'Under Díaz', items: ['Great estates held most of the land', 'Foreign companies owned mines and oil', 'Workers with few rights'] },
        after: { tag: 'The Constitution of 1917', items: ['Land and what lies beneath it belong **first to the nation**', 'Estates can be broken up for **villages**', 'An **eight-hour day**, the right to strike; the Church\'s power limited'] },
        continued: { tag: 'Kept going', items: ['**Generals** still ran the country', 'The first big handouts of land came only in the **1930s**', 'Foreign companies kept drilling for oil'] }
      },
      notes: {
        minutes: 2,
        keys: [
          '"Challenged the existing political and social order"',
          'Land and subsoil to the nation first (Article 27)',
          'Workers: eight-hour day, right to strike (Article 123)',
          'Kept going: generals; land reform mostly in the 1930s'
        ],
        land: [
          'Out of the fighting came the Constitution of 1917. It said that the land, and the minerals and oil beneath it, belonged first to the nation (Article 27). It allowed great estates to be broken up and given to villages. It gave workers an eight-hour day and the right to strike (Article 123), and it limited the power of the Catholic Church. That is the Key Concept\'s "challenged the existing political and social order": who owned the land, who owned the oil, and who had rights at work.',
          'What kept going is the band. Generals still ran the country. The first big handouts of land came only in the 1930s, under President Lázaro Cárdenas, who gave out about twice as much land as all of his predecessors together. Foreign companies kept drilling for oil until the government took the oil fields in 1938, which is 7.4\'s story.'
        ],
        ask: 'Which change in the constitution challenged the social order, not just the government?',
        listenFor: 'Land for villages, the nation\'s claim to oil, or workers\' rights: each changes who owns and who works, not just who rules.',
        ap: 'Continuity and Change: a document that promised a new order, checked against what happened.'
      }
    },
    {
      phase: 'context', kind: 'shockwave', eyebrow: 'IV · Russia: War Breaks the Tsar · Contextualize It',
      kc: 'KC-6.2.I.A', title: 'Why did the tsar fall in 1917 and not in 1905?',
      template: {
        event: { label: 'The bigger story', name: 'The First World War', date: '1914 to 1918', text: 'A total war: millions of soldiers, and whole economies run for the front.' },
        hits: [
          { name: 'Russia', text: 'Millions killed, wounded or captured; trains for the front, not bread for the cities.', outcome: 'Tsar falls, 1917', key: true },
          { name: 'Ottomans', text: 'On the losing side; Allied warships off Istanbul, 1918.', outcome: 'Sultan gone, 1922' },
          { name: 'Germany', text: 'Defeated; the Kaiser gives up the throne.', outcome: 'Kaiser gone, 1918' },
          { name: 'Austria-Hungary', text: 'Defeated; its peoples break away into new states.', outcome: 'Breaks up, 1918' }
        ],
        so: { label: 'So', text: 'Russia\'s troubles were old. The **war** is the context that explains why the tsar fell in 1917.' }
      },
      notes: {
        minutes: 3,
        keys: [
          'Model 4.B: put one event inside a bigger story',
          '1905: defeat by Japan, Bloody Sunday; the tsar survived',
          'Same tsar, same grievances in 1917',
          'The difference: the war broke army and food supply',
          'Why the war began is 7.2\'s'
        ],
        land: [
          'Model the skill out loud. Contextualization means placing one development inside the bigger story that explains it. The development: the tsar fell in February 1917. The question that makes it a skill: why then, and not in 1905?',
          'In 1904 and 1905 Russia lost a war to Japan. In January 1905 troops fired on workers marching peacefully to the tsar\'s palace with a petition, a day remembered as Bloody Sunday. Strikes and revolts spread, and Nicholas II agreed to an elected parliament, the Duma, but kept the final say. He survived: the army stayed loyal.',
          'By 1917 the grievances were the same: a tsar who ruled alone, peasants who wanted land. What was new was the war. Russia mobilized about 15 million men; by 1917 millions had been killed, wounded or captured. Trains carried soldiers and shells instead of food, and prices in the cities soared. The war broke the army that had saved the tsar in 1905.',
          'The other rows show the same war hitting other old orders: the Ottoman sultanate, the German Kaiser, the Habsburg empire. Why the war started is 7.2\'s question; here it is only the context.'
        ],
        ask: 'Say it in one sentence: why 1917 and not 1905?',
        listenFor: 'Because the First World War broke the army and emptied the bread shops, so the soldiers who had saved the tsar in 1905 joined the crowds in 1917.',
        ap: 'Contextualization (4.B), modeled: the event, the bigger story, and how the bigger story explains the timing.'
      }
    },
    {
      phase: 'revolutions', kind: 'story-scene', eyebrow: 'IV · Russia: War Breaks the Tsar · Two Revolutions',
      kc: 'KC-6.2.I.A', title: 'Two revolutions in one year.',
      footer: 'The CED\'s word is "**eventually**": the tsar fell first, and the communist revolution came after.',
      template: {
        steps: [
          { label: 'February', text: 'Women workers in Petrograd march for **bread**. Soldiers join the crowds. The tsar gives up the throne.' },
          { label: 'Spring', text: 'A **Provisional Government** keeps Russia in the war and puts off giving land to the peasants.' },
          { label: 'October', text: 'Lenin\'s **Bolsheviks** seize power: a communist revolution.', key: true },
          { label: 'After', text: 'Peace with Germany, 1918; a civil war; the **Soviet Union**, 1922.' }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'February 1917 (March by our calendar): bread, strikes, soldiers',
          'Nicholas II gives up the throne; Romanov rule ends',
          'Provisional Government: war goes on, land waits',
          'October 1917 (November by our calendar): the Bolsheviks',
          'The photograph is July 1917, between the two'
        ],
        land: [
          'In February 1917 by Russia\'s old calendar (March by ours), women workers in Petrograd marched for bread. Strikes spread, and soldiers sent to stop the crowds joined them instead. Within days Nicholas II gave up the throne, and more than three hundred years of Romanov rule were over. That revolution was not communist.',
          'A Provisional Government, meant to rule until an elected assembly could meet, took over. It kept Russia in the war and put off giving land to the peasants. Lenin\'s Bolsheviks promised "Peace, Land, and Bread." In October 1917 (November by our calendar) they seized power in Petrograd: the communist revolution of the Key Concept.',
          'In March 1918 Lenin made peace with Germany and gave up huge lands to get it. The Bolsheviks then won a long civil war, and by the end of 1922 most of the old empire\'s land was back under one government in Moscow, the Soviet Union.',
          'The photograph, by Viktor Bulla, is Nevsky Prospekt in Petrograd on 4 July 1917 (17 July by our calendar): a crowd scatters under fire, between the two revolutions. It shows how unstable the months of the Provisional Government were. Name what it shows and do not dwell on it.'
        ],
        ask: 'Which of the two revolutions was communist, and what happened between them?',
        listenFor: 'October. Between them the Provisional Government kept fighting the war and put off land reform, which gave the Bolsheviks their promise.',
        ap: 'Continuity and Change: two turning points in order, the CED\'s "eventually led to communist revolution."'
      }
    },
    {
      phase: 'promise', kind: 'promise-check', eyebrow: 'IV · Russia: War Breaks the Tsar · Promise Check',
      kc: 'KC-6.2.I.A', title: 'What the Bolsheviks promised, and what came.',
      template: {
        promise: { label: 'The promise', quoted: true, text: 'Peace, Land, and Bread.', who: 'The Bolsheviks\' slogan', when: '1917' },
        rows: [
          { item: 'Peace', result: 'partly', text: 'Peace with Germany in **March 1918**, at the cost of huge lands, then **civil war** for years.' },
          { item: 'Land', result: 'partly', text: 'Peasants took the great estates in **1917 and 1918**. Later the state took the land back (Topic 7.4).' },
          { item: 'Bread', result: 'broken', text: 'Soldiers took grain from the villages in the civil war, and **famine** in 1921 and 1922 killed millions.' }
        ],
        verdict: { label: 'Verdict', text: 'The Bolsheviks kept **power**. They kept only part of the promise.' }
      },
      notes: {
        minutes: 2,
        keys: [
          'Peace: Brest-Litovsk, March 1918; then civil war',
          'Land: seized 1917 to 1918; later taken back (7.4)',
          'Bread: grain seized; famine 1921 to 1922',
          'Changed: no tsar. Kept: one-party rule, secret police'
        ],
        land: [
          'Check the promise against what came. Peace: the treaty of Brest-Litovsk with Germany in March 1918, which gave up huge lands, and then a civil war that lasted into the early 1920s. Land: the Bolsheviks\' decree of October 1917 abolished the landlords\' ownership, and peasants took the great estates; from 1929 the state forced them into collective farms (7.4). Bread: in the civil war soldiers took grain from the villages, and famine in 1921 and 1922 killed millions.',
          'The verdict is the continuity. The new government said it ruled for workers and peasants, not for a tsar. But much kept going: rulers no one could vote out, a secret police and no free elections. What was new was one party holding all power.'
        ],
        ask: 'Which stamp would you change, and what fact would you use to change it?',
        listenFor: 'Any stamp backed by a fact from the rows. Students who argue "partly" for bread, or "not kept" for land once the state took it back, are doing the skill.',
        ap: 'Continuity and Change: what a revolution changed, checked against what it kept.'
      }
    },
    {
      phase: 'ottomans', kind: 'timeline', eyebrow: 'V · The Ottomans: An Empire Becomes a Nation',
      kc: 'KC-6.2.I.A', title: 'Decades of losing, then a republic.',
      footer: '**Kept going:** Ottoman officers led the new state, and most of the Arab lands went to **Britain and France** as mandates (Topic 7.5).',
      template: {
        range: [1870, 1930], tick: 10,
        events: [
          { year: 1881, label: '1881', text: 'Foreign lenders collect some taxes.' },
          { year: 1908, label: '1908', text: 'Young Turks restore the constitution.' },
          { year: 1914, label: '1914', text: 'War on Germany\'s side; defeated, 1918.' },
          { year: 1923, label: '1922 to 1923', text: 'Sultanate ends, 1922; Republic of Turkey, 1923.', key: true }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'Outside: debt (1875 default; 1881 council), lost wars',
          'Inside: nationalist movements; the Young Turks, 1908',
          '1914: on Germany\'s side; 1918: defeat',
          'Kemal\'s national army; Republic, 29 October 1923',
          'Kept: officers in charge; most Arab lands as mandates'
        ],
        land: [
          'Outside: the empire defaulted on its debts in 1875, and from 1881 a council run for its European lenders collected some of its taxes. Inside: nationalist movements had already turned much of the Balkans into new states. In 1908 the Young Turks, officers and officials who wanted to save the empire by making it modern, forced the sultan to restore the constitution.',
          'It kept losing anyway: Libya to Italy in 1911 and 1912, and nearly all of its European land in the Balkan Wars of 1912 and 1913. In 1914 it entered the First World War on Germany\'s side. In 1918 it lost: British and French forces held its Arab lands, and Allied warships anchored off Istanbul.',
          'The peace treaty of 1920 would have carved up even Anatolia, the Turkish heartland. Mustafa Kemal, an Ottoman officer, led a national army from Ankara and won. The sultanate was abolished in 1922, and on 29 October 1923 the Republic of Turkey was declared, with Kemal as its president.',
          'If a student asks about the Armenians: the Ottoman government\'s killing and deportation of Armenians during this war was a genocide. It is real and it belongs to this period; the course studies it in Topic 7.8.'
        ],
        ask: 'Which pressure on the Ottomans came first, the one from inside or the one from outside?',
        listenFor: 'Both were old: Balkan nationalism inside and debt and lost wars outside, long before 1914. The war finished what they started.',
        ap: 'Continuity and Change: a dynasty became a nation-state, led by men the old empire had trained.'
      }
    },
    {
      phase: 'whole', kind: 'continuity-change', eyebrow: 'VI · What Changed, What Kept Going',
      kc: 'Unit 7: Learning Objective A', title: 'New states, and much that kept going.',
      template: {
        theme: 'dark',
        date: '1911 to 1923',
        before: { tag: '1900', items: ['Three **dynasties** and a strongman in power for decades', 'Rule by a family or by one man'] },
        after: { tag: 'By 1923', items: ['A republic, a constitution, a Soviet state, a nation-state', 'Rule in the name of **the people, the nation or the workers**'] },
        continued: { tag: 'Kept going', items: ['**Strong rulers** and armies', '**Foreign pressure**', 'The **West** on top, for now'] }
      },
      notes: {
        minutes: 2,
        keys: [
          'Changed: who the state claimed to rule for',
          'Kept: strong rulers, armies, foreign pressure',
          'The West still on top, for now',
          'Answers the learning objective'
        ],
        land: [
          'This is the objective\'s answer in one picture. The change: four old orders, three of them dynasties, gave way to states that claimed to rule for the people, the nation or the workers instead of for a ruling family or one strongman.',
          'The continuity: strong rulers and armies held power in all four; foreign pressure went on (foreign privileges in China, foreign oil companies in Mexico, mandates over most of the Arab lands); and Britain and France ruled more land after the war than before it.'
        ],
        ask: 'Name one thing that kept going in all four.',
        listenFor: 'Rule by generals, a strongman or a single party; or foreign pressure.',
        ap: 'Continuity and Change: the whole topic, both halves.'
      }
    },
    {
      retelling: true, phase: 'retell', kind: 'succession-board', eyebrow: 'Put It Together · The Whole Topic',
      title: 'Four old orders, and what took their place.',
      footer: 'Pressure inside. Pressure outside. The old orders broke. **Much kept going.**',
      template: {
        rows: [
          { name: 'Qing China', years: '1644 to 1912', inside: 'Reforms trained the rebels; railway protests', outside: 'Unequal treaties; the Boxer **indemnity**', fell: '1912', next: 'A **republic**, then warlords', kept: 'Generals with armies; foreign privileges' },
          { name: 'Díaz\'s Mexico', years: '1876 to 1911', inside: 'Landless villagers; a **stolen election**', outside: 'Foreign money in railways, mines, oil fed the anger', fell: '1911', next: 'Revolution; the **Constitution of 1917**', kept: 'Generals in power; big estates into the 1930s' },
          { name: 'Romanov Russia', years: '1613 to 1917', inside: 'A tsar who ruled alone; land-hungry peasants', outside: 'Defeat by Japan; the **First World War**', fell: '1917', next: 'The **Bolsheviks**; the Soviet Union', kept: 'Rulers no one could vote out; a secret police' },
          { name: 'Ottoman Empire', years: 'about 1300 to 1922', inside: 'Peoples who wanted nations; the **Young Turks**', outside: 'Foreign control of its debt; lost wars', fell: '1922', next: 'The Republic of **Turkey**; most Arab lands as mandates', kept: 'Ottoman officers in charge; foreign rule in Arab lands' }
        ]
      },
      notes: {
        minutes: 5,
        keys: [
          'Show it, hide it, redraw from memory',
          'Four rows: the four falls',
          'Columns: inside, outside, fell, next, kept going',
          'Cells are labels; students explain the links',
          'Correct the myths from these rows'
        ],
        land: [
          'This is the slide the lesson drives toward. Show it, then hide it and have students redraw the four rows from memory.',
          'The columns are the reasoning move: the pressure inside and the pressure outside (the objective\'s internal and external factors), the year it fell, what came next (the change) and what kept going (the continuity). The rows are the Key Concepts: the Qing, the Romanovs and the Ottomans are KC-6.2.I.A; Mexico is KC-6.2.II.D.',
          'The cells stay short labels on purpose. Checkpoint 2 asks students to explain the links; the board does not do that for them.',
          'Myths, corrected from these rows. "The empires fell because of the First World War": the Qing and Díaz fell before it began. "Russia had one revolution": the next column says the Bolsheviks, who came after the tsar. "The new states were democracies": read the last column. "Mexico was one of the empires": it was a republic ruled by one man, here because its crisis broke the old order. "After 1923 the West was finished": the mandates in the Ottoman row.'
        ],
        ask: 'Which column is most alike across all four rows, and what does that tell you?',
        listenFor: 'What kept going: generals, one party, foreign pressure. The names of the states changed more than the way they were ruled.'
      }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Work Time · Modules 05, 06, 07, 10',
      title: 'Now you do the history.',
      footer: 'In this order. Checkpoint 2 not finished in class? It is homework.',
      template: {
        modules: [
          { code: 'Module 05', name: 'Skill Builder', note: 'Put one fall inside its bigger story.', url: '../unit-7/lesson-7-1-shifting-power.html#modules' },
          { code: 'Module 06', name: 'Checkpoint 1', note: 'On your own, no coach.', url: '../unit-7/lesson-7-1-shifting-power.html#modules' },
          { code: 'Module 07', name: 'Evidence Lab', note: 'Pictures and documents from China, Russia and Mexico.', url: '../unit-7/lesson-7-1-shifting-power.html#modules' },
          { code: 'Module 10', name: 'Checkpoint 2', note: 'Draft, work with Socrates, revise.', url: '../unit-7/lesson-7-1-shifting-power.html#modules' }
        ]
      },
      notes: {
        minutes: 36,
        keys: [
          'All four required today, in order',
          'Skill Builder: contextualize one fall (4.B)',
          'Checkpoint 1: no coach',
          'Evidence Lab: changed or kept going, from the sources',
          'Checkpoint 2 unfinished = homework',
          'Early finishers: Primary Source or BeInTheRoom'
        ],
        land: [
          'Modules 05, 06, 07 and 10 are required today, with the First & 10 (the build\'s call, story draft call 2). Each button opens the lesson page.',
          'The Skill Builder (Module 05) teaches 4.B on an everyday example, then asks students to contextualize one fall the deck did not model: the Qing inside Unit 6\'s imperialism, or Díaz inside the foreign investment of the export economies.',
          'Checkpoint 1 (Module 06), with no coach, asks for one old order\'s pressure from inside and from outside and how they worked together. Give feedback in the room.',
          'The Evidence Lab (Module 07) holds the world map of 1898, a print of the Boxer War, the July 1917 photograph from Petrograd, Zapata\'s portrait, and two documents quoted in their own words: the Bolsheviks\' land decree and Mexico\'s Constitution of 1917.',
          'Checkpoint 2 (Module 10) asks how a political crisis became a revolution in Russia or Mexico, and what changed and what kept going. Socrates is told the skill is Continuity and Change. The revised answer in the box is what goes to Canvas.',
          'Early finishers, optional: the Primary Source (Module 08), Lenin\'s April Theses, or the BeInTheRoom, The Petrograd Order, set in the Petrograd Soviet in March 1917.'
        ],
        ask: 'Does your answer name a pressure from inside, a pressure from outside, and what kept going?',
        listenFor: 'Skill Builder: the event, the bigger story, and how one explains the other. Checkpoint 1: a specific fact on each side. Checkpoint 2: a change and a continuity, each with a fact.'
      }
    },
    {
      phase: 'close', kind: 'frame-subtitle',
      title: 'Pressure inside. Pressure outside. The old orders broke. Much kept going.',
      subtitle: 'Next: two of the four old orders were finished off by one war. Why did the great powers go to war in 1914?',
      notes: {
        minutes: 2,
        keys: [
          'Mustafa Kemal, the Republic of Turkey\'s first president',
          'An Ottoman officer leads the new nation',
          'The sentence answers the objective',
          'Hand off to 7.2: why war in 1914?'
        ],
        land: [
          'The picture is a portrait of Mustafa Kemal, the Ottoman officer who led the national army from Ankara and became the first president of the Republic of Turkey in 1923. He is the topic in one face: a new state (change), led by a man the old empire trained (continuity).',
          'The sentence answers the learning objective: internal and external factors working together broke the old orders, new states took their place, and much kept going.',
          'Leave the 7.2 question open: the First World War finished the tsar and the sultan. Why did it start? Do not answer it.'
        ],
        ask: 'What is the one-sentence answer to Topic 7.1?',
        listenFor: 'Squeezed by pressure from inside and outside, the old orders broke between 1911 and 1923; new states took their place, but much kept going.'
      }
    }
  ]
};
