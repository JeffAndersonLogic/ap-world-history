/*
 * Topic 6.2 canonical Teaching OS source.
 * CED: Fall 2026 p. 117 (scripts/lib/ced-source/unit-6.js). Learning objective
 * B: compare processes by which state power shifted in various parts of the
 * world from 1750 to 1900. KC-5.2.I.A, KC-5.2.I.B, KC-5.2.I.C, KC-5.2.I.D,
 * KC-5.2.II.B. Reasoning process: Comparison (pp. 113 and 114). Suggested
 * skill: 4.B Contextualization. Illustrative examples (optional): Leopold II's
 * Congo to the Belgian government; the Dutch East India Company to Dutch
 * government control; Britain, Belgium and France in Africa; New Zealand. No
 * sample activity is printed for 6.2.
 * Story: docs/TOPIC-6-2-STORY-DRAFT.md, approval delegated to the independent
 * reviewer loop (Jeff's standing rule of 2026-10-12). First & 10 "Five Roads to
 * Empire" is written from the same story, and this deck retells it.
 * Spine: different roads, one destination.
 * Wall version: Five roads to empire. Different roads, one destination: a
 * state ruling land that other people had ruled.
 * Retelling slide: the five-road comparison matrix (phase 'retell').
 *
 * Built new in the lesson shape (docs/PRESENTATION-AUTHORING.md section 7),
 * with Topics 4.4 and 6.1 as the model: `outline` below is the teaching
 * outline the briefing opens on; a road map before the First & 10 shows the
 * same section headers; every story slide's eyebrow names its section; no
 * projected slide carries a minute count; the myths live in `outline.watch`
 * and the retelling notes; and one Work Time launch pad follows the retelling
 * slide.
 *
 * 4.B is modeled on Japan's taking of Taiwan in 1895 (phase 'context'),
 * because the Skill Builder asks students to contextualize the Berlin
 * Conference themselves.
 *
 * Class dates: none on the schedule yet. Required modules (story draft call
 * 11): 02 First & 10, 05 Skill Builder, 06 Checkpoint 1, 07 Evidence Lab and
 * 10 Checkpoint 2; the Primary Source and the BeInTheRoom (the Congo
 * Annexation Vote) are optional. When the schedule lists 6.2, its modules must
 * match outline.required and the Work Time pad.
 *
 * Pictures (2026-12-11): three real historical objects (the Berlin
 * engraving, the Mulder print of the Dutch East India Company's ships and the
 * Kokunimasa print) and eight AI-generated historical reconstructions, each
 * labeled on the slide and never called evidence. Prompts and checks:
 * docs/TOPIC-6-2-IMAGE-PROMPTS.md. Pictures and credits:
 * topic-6-2-presentation-assets.js.
 */
window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '6.2',
    minutes: 90,
    title: 'State Expansion',
    subtitle: 'Different roads, one destination.',
    essentialQuestion: 'How did state power shift between 1750 and 1900, and how were the ways different?',
    apFocus: 'Comparison, with Contextualization 4.B',
    endTarget: 'Students can explain five processes by which state power shifted between 1750 and 1900, each with a specific example: a government taking over a colony a company or a king had held (KC-5.2.I.A: the Dutch East India Company, India 1858, the Congo 1908); new powers, including the United States and Japan, taking lands in Asia and the Pacific as Spain and Portugal faded (KC-5.2.I.B: Taiwan 1895, the Philippines 1898); European states using war and diplomacy in Africa (KC-5.2.I.C: the Berlin Conference set rules, not borders; French West Africa); settler colonies (KC-5.2.I.D: New Zealand); and the United States, Russia and Japan conquering and settling their neighbors (KC-5.2.II.B). They can compare two of the processes, one similarity and one difference and why (learning objective B), using three questions: who held power before, how did it change hands, who moved in. And they can place one specific event inside the bigger story it was part of (4.B).'
  },

  priorities: {
    must: [
      'Answer the objective as Comparison: compare the processes, not a list of empires. Give students the three questions (who held power before, how did it change hands, who moved in) and use them on every road.',
      'Teach all five Key Concepts, each with one specific example: the Dutch East India Company and India 1858 (and the Congo); Taiwan 1895 and the Philippines 1898; the Berlin Conference and the conquest of West Africa; New Zealand; the United States, Russia and Japan next door.',
      'Correct the Berlin myth: the conference set rules for claiming land; later treaties and conquest drew the borders.',
      'Land the spine with the matrix: different roads, one destination, a state ruling land that other people had ruled.'
    ],
    should: [
      'Model 4.B Contextualization once on Japan taking Taiwan in 1895, then let students contextualize the Berlin Conference in the Skill Builder.',
      'Use India and New Zealand side by side to show what a settler colony is: who moved in.',
      'Correct the myths on the retelling slide: "the Berlin Conference divided Africa"; "imperialism was only Europeans in Africa"; "growing next door is not empire"; "a new ruler ended the abuse."'
    ],
    could: [
      'Point students who want more depth to the deep reading, "What Conquest Started to Cost."',
      'Offer the Primary Source (the 1858 Proclamation) or the BeInTheRoom, the Congo Annexation Vote, as early-finisher options.'
    ]
  },

  outline: {
    required: ['02 First & 10', '05 Skill Builder', '06 Checkpoint 1', '07 Evidence Lab', '10 Checkpoint 2'],
    sections: [
      { label: 'I', title: 'From company to government', kc: 'KC-5.2.I.A', points: [
        'Three questions: who before, how, who moved in',
        'Companies ruled land with their own soldiers',
        'Dutch East India Company: charter ends 1799; the state takes over',
        'India: rebellion 1857; Parliament ends company rule 1858',
        'Proclamation read across India, 1 November 1858',
        'Royal Niger Company to the British government, 1900',
        'Congo: Leopold II\'s own state, 1885; Belgium annexes it, 1908'
      ] },
      { label: 'II', title: 'New flags over Asia and the Pacific', kc: 'KC-5.2.I.B', points: [
        'Spain and Portugal fade',
        'Britain: Burma; France: Vietnam, Cambodia, Laos; Germany: New Guinea, 1884',
        'Japan beats Qing China; Taiwan, 1895',
        'United States beats Spain; Philippines and Guam, $20 million, 1898',
        'Hawai\'i annexed, 1898; Spain sells most of its remaining islands, 1899',
        'Model 4.B: Taiwan inside Japan\'s industrialization'
      ] },
      { label: 'III', title: 'Africa: war and diplomacy', kc: 'KC-5.2.I.C', points: [
        'Berlin, 1884 to 1885: fourteen states, no African state invited',
        'Rules: notify the others; control the coast you claim',
        'Rules, not borders: later treaties drew them',
        'France inland from Senegal; French West Africa from 1895',
        'Britain against the Asante; Royal Niger Company lands',
        'Unit 5 tools: steamships, quinine, rifles',
        'By 1914 only Ethiopia and Liberia independent'
      ] },
      { label: 'IV', title: 'Settlers who came to stay', kc: 'KC-5.2.I.D', points: [
        'India around 1900: about 1,000 top officials, about 230 million people ruled directly',
        'Settler colony: people move in, take land, stay',
        'Treaty of Waitangi, 6 February 1840: two texts',
        'Settlers outnumber Māori by 1858',
        'Wars over authority and land, 1845 to 1872, most in the 1860s',
        'Land taken after 1863',
        'Algeria after 1830'
      ] },
      { label: 'V', title: 'Growing next door', kc: 'KC-5.2.II.B', points: [
        'United States: Louisiana 1803; Indian Removal 1830; Mexico 1848',
        'Russia: Tashkent 1865, Samarkand 1868, Kokand 1876',
        'Japan: Hokkaido 1869; Okinawa 1879',
        'Called "growth" at home; conquest for those who lived there'
      ] },
      { label: 'VI', title: 'Compare the roads', kc: 'Unit 6: Learning Objective B', points: [
        'Alike: one state ruling land others had ruled',
        'Different: who before, how, who moved in',
        'One place, more than one road: the Congo',
        'Say it: alike, different, and why'
      ] }
    ],
    wrap: {
      title: 'Put it together',
      columns: ['Who held power before', 'How it changed hands', 'Who moved in'],
      rows: [
        { label: 'Take over', cells: ['A company or a king', 'A law or proclamation (India, 1858; the Congo, 1908)', 'Officials'] },
        { label: 'Asia and Pacific', cells: ['Spain; Qing China', 'A treaty after a war (Taiwan, 1895; the Philippines, 1898)', 'Officials and soldiers'] },
        { label: 'War and diplomacy', cells: ['African states and peoples', 'Rules agreed in Berlin, with treaties and conquest', 'Officials and soldiers'] },
        { label: 'Settlers', cells: ['Māori chiefs', 'A treaty, then settlers, wars and land taken (New Zealand)', 'Settlers who stayed'] },
        { label: 'Next door', cells: ['Native nations, Mexico, khanates, the Ainu, the Ryukyu kingdom', 'Purchase, conquest, settlement', 'Settlers'] }
      ]
    },
    vocabulary: [
      { term: 'State expansion', def: 'A state taking control of more land and more people.' },
      { term: 'Joint-stock company', def: 'A business owned by many investors, which its government could let trade, fight and rule land.' },
      { term: 'Direct control', def: 'The state itself governing a place, not a company or a local ruler.' },
      { term: 'Proclamation', def: 'A formal public announcement by a ruler or government.' },
      { term: 'Congo Free State', def: 'King Leopold II\'s own state in Central Africa, 1885 to 1908.' },
      { term: 'Annex', def: 'To take over a territory and make it part of your own state or empire.' },
      { term: 'Berlin Conference', def: 'The meeting of fourteen states, 1884 to 1885, that set rules for claiming African land.' },
      { term: 'Effective occupation', def: 'The Berlin rule that a power claiming new land on the coast had to set up enough authority there to protect existing rights and trade.' },
      { term: 'Settler colony', def: 'A colony where people from the ruling country moved in, took land and stayed.' },
      { term: 'Treaty of Waitangi', def: 'The 1840 treaty between the British Crown and Māori chiefs in New Zealand.' },
      { term: 'Land empire', def: 'An empire built by conquering and settling neighboring land.' }
    ],
    watch: [
      { myth: '"The Berlin Conference divided Africa."', fix: 'It set rules for claiming land; later treaties and conquest drew the borders.' },
      { myth: '"Imperialism was Europeans in Africa."', fix: 'Japan and the United States took lands in Asia and the Pacific; Russia, the U.S. and Japan grew next door.' },
      { myth: '"Growing next door is not empire."', fix: 'The CED calls it conquering and settling neighboring territories; for those who lived there it looked the same.' },
      { myth: '"A new ruler ended the abuse."', fix: 'In the Congo, forced labor went on under Belgian rule too.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the objective\'s verb "compare," the five Key Concepts, the myths.', students: 'Not projected.', slide: 1 },
    { id: 'beready', label: 'BeReady', range: '0-4', minutes: 4, teacher: 'Retrieve 6.1 and Unit 4. Bridge: reasons given; now the roads taken.', students: 'Answer from memory.', slide: 2 },
    { id: 'question', label: 'The Question', range: '4-5', minutes: 1, teacher: 'Pose the topic question over the Berlin Conference engraving.', students: 'Predict one way a state gained land.', slide: 3 },
    { id: 'roadmap', label: 'Road Map', range: '5-6', minutes: 1, teacher: 'Show the six sections before the reading.', students: 'See where the story is going.', slide: 4 },
    { id: 'first10', label: 'First & 10', range: '6-18', minutes: 12, teacher: 'Module 02: students read "Five Roads to Empire" in class.', students: 'Three questions for each road.', slide: 5 },
    { id: 'questions', label: 'Three Questions', range: '18-19', minutes: 1, teacher: 'Who before, how, who moved in.', students: 'Copy the three questions.', slide: 6 },
    { id: 'company', label: 'Company to Government', range: '19-22', minutes: 3, teacher: 'The Dutch East India Company, India 1858, the Royal Niger Company.', students: 'Say what changed and what stayed.', slide: 7 },
    { id: 'congo', label: 'A King\'s Colony', range: '22-24', minutes: 2, teacher: 'The Congo, 1885 to 1908.', students: 'Who held it before 1908?', slide: 8 },
    { id: 'asia', label: 'New Flags', range: '24-27', minutes: 3, teacher: 'Who faded and who rose in Asia and the Pacific.', students: 'Name two new powers.', slide: 9 },
    { id: 'context', label: 'Contextualize It', range: '27-30', minutes: 3, teacher: 'Model 4.B on Japan taking Taiwan, 1895.', students: 'Say the bigger story.', slide: 10 },
    { id: 'berlin', label: 'Rules, Not Borders', range: '30-33', minutes: 3, teacher: 'The Berlin Conference as diplomacy.', students: 'What did it decide, and what not?', slide: 11 },
    { id: 'warfare', label: 'Claims into Control', range: '33-35', minutes: 2, teacher: 'Treaties and war in West Africa; Unit 5 tools.', students: 'How did a claim become control?', slide: 12 },
    { id: 'settlers', label: 'Settlers Who Stayed', range: '35-38', minutes: 3, teacher: 'India beside New Zealand.', students: 'Who moved in?', slide: 13 },
    { id: 'nextdoor', label: 'Growing Next Door', range: '38-41', minutes: 3, teacher: 'The United States, Russia, Japan.', students: 'Why call it "growth" at home?', slide: 14 },
    { id: 'compare', label: 'Say the Comparison', range: '41-43', minutes: 2, teacher: 'The comparison sentence.', students: 'Fill the frame aloud.', slide: 15 },
    { id: 'retell', label: 'Five Roads', range: '43-48', minutes: 5, teacher: 'Students redraw the matrix from memory; correct the myths here.', students: 'Retell the whole topic.', slide: 16 },
    { id: 'worktime', label: 'Work Time', range: '48-87', minutes: 39, teacher: 'Modules 05, 06, 07 and 10, in that order. Checkpoint 1 with no coach. Checkpoint 2 finishes at home if needed.', students: 'Skill Builder, Checkpoint 1, Evidence Lab, Checkpoint 2.', slide: 17 },
    { id: 'close', label: 'Landing Sentence', range: '87-89', minutes: 2, teacher: 'Land the answer and leave the 6.3 question open.', students: 'Say the topic in one sentence.', slide: 18 }
  ],

  quickLaunch: [
    { label: 'Student Lesson 6.2', url: '../unit-6/lesson-6-2-state-expansion.html' },
    { label: 'First & 10', url: '../unit-6/first-and-10-topic-6-2-state-expansion-capture.html' },
    { label: 'BeInTheRoom: The Congo Annexation Vote', url: '../beintheroom/unit-6/the-congo-annexation-vote.html' },
    { label: 'Deep Reading', url: '../unit-6/deep-reading-topic-6-2-state-expansion.html' }
  ],

  projection: {
    storageKey: 'behistorical-topic-6-2-slide',
    title: 'Topic 6.2 Presentation',
    file: 'present-topic-6-2.html'
  },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'Five roads to empire. Different roads, one destination: a state ruling land that other people had ruled.',
      subtitle: 'Comparison, with Contextualization 4.B. One objective: compare processes by which state power shifted. Five Key Concepts, five roads, three questions for each.',
      notes: {
        minutes: 2,
        keys: [
          'Spine: different roads, one destination',
          'The verb is "compare": processes, not empires',
          'Three questions for every road',
          'Five Key Concepts, five roads',
          'Berlin set rules, not borders',
          'Model 4.B on Taiwan, 1895',
          'Resistance is 6.3\'s: bridge only'
        ],
        land: [
          'CED p. 117. Learning objective B (Governance): compare processes by which state power shifted in various parts of the world from 1750 to 1900. KC-5.2.I.A (states took direct control of colonies held by non-state entities), KC-5.2.I.B (Europe, the United States and Japan in Asia and the Pacific, while Spain and Portugal declined), KC-5.2.I.C (warfare and diplomacy in Africa), KC-5.2.I.D (settler colonies), KC-5.2.II.B (the United States, Russia and Japan conquered and settled neighboring territories).',
          'The CED\'s optional examples are all used: Leopold II\'s Congo to the Belgian government; the Dutch East India Company to Dutch government control; Britain, Belgium and France in Africa; New Zealand. Every other example is the build\'s choice and is in the claim ledger.',
          'The reasoning process is Comparison. A comparison names one way two processes were alike and one way they were different, and says why. The three questions (who held power before, how did it change hands, who moved in) give the differences; the destination (a state ruling land others had ruled) is the similarity.',
          'Owns: the five Key Concepts. Bridge only: the reasons given (6.1); the 1857 rebellion, Samory Touré and the Asante as resisters (6.3); the Congo\'s rubber as an economy (6.4); Unit 5\'s tools; Japan\'s industrialization (5.6).',
          'Myths, corrected on the retelling slide: "the Berlin Conference divided Africa"; "imperialism was Europeans in Africa"; "growing next door is not empire"; "a new ruler ended the abuse."',
          'Three pictures are real historical objects: the Berlin Conference engraving, the Mulder print of Dutch East India Company ships and the Kokunimasa print. The other eight are AI-generated historical reconstructions, labeled on slides 6, 7, 8, 9, 12, 13, 14 and 16; they evoke a scene and are never evidence. The Congo slide shows the Belgian parliament voting, not the Congo: do not show atrocity photographs on the projector.'
        ],
        ask: 'What is the one sentence I want every student to leave with?',
        listenFor: 'States took and held land by different roads (taking over from a company or king, treaties after wars, war and diplomacy, settlers, conquering neighbors), and every road ended with one state ruling land that other people had ruled.',
        avoid: 'Avoid teaching resistance in detail (6.3) or the rubber economy (6.4). Name them and move on.'
      }
    },
    {
      phase: 'beready', kind: 'beready-recall', eyebrow: 'BeReady · No Notes',
      title: 'Pull the last topics back from memory.',
      template: {
        questions: [
          { label: 'Topic 6.1', text: 'Name two of the four ideas used to justify empire.' },
          { label: 'Unit 4', text: 'What was a joint-stock company like the Dutch East India Company, and what was it allowed to do?' },
          { label: 'Topic 6.1', text: 'Who at home did a government need to persuade before it built an empire?' }
        ],
        turn: 'Those were the reasons people gave. Today: **how did states actually take and hold the land, and how were the ways different?**'
      },
      notes: {
        minutes: 4,
        keys: [
          'Fast answers, no reteaching',
          '6.1: Social Darwinism, nationalism, civilizing mission, conversion',
          'Unit 4: investors; trade, fight, rule',
          '6.1: parliaments, voters, soldiers, churchgoers',
          'Bridge: reasons given, now roads taken'
        ],
        land: [
          'No notes. Take fast answers and do not reteach.',
          'Accept: any two of Social Darwinism, nationalism, the civilizing mission, the desire to convert people (6.1); a business owned by many investors who shared its risks and profits, which its government let trade, raise soldiers, make treaties and rule land (Unit 4); parliaments, voters, taxpayers, soldiers, churchgoers (6.1).',
          'Prompt 2 sets up section I: the companies that ruled land are the first thing a government took over.',
          'The bridge is 6.1\'s hand-off: "Those were the reasons people gave. How did states actually take and hold the land?"'
        ],
        ask: 'If a company already ruled a colony, why might its government want to take it over?',
        listenFor: 'Control, money, a scandal or a rebellion, national pride: today\'s section I.',
        ap: 'Retrieval plus bridge: 6.1 asked why; 6.2 compares how.'
      }
    },
    {
      phase: 'question', kind: 'frame-subtitle',
      title: 'How did state power shift between 1750 and 1900, and how were the ways different?',
      subtitle: 'The Berlin Conference, 1884, with a map of Africa on the wall.',
      notes: {
        minutes: 1,
        keys: [
          'Engraving after Roessler, 1884',
          'A map of Africa on the wall',
          'No African at the table',
          'Predict one way a state gained land'
        ],
        land: [
          'The picture is a wood engraving of the Berlin Conference after a drawing by the German artist Adalbert von Roessler, published in the magazine Über Land und Meer in 1884 or 1885. The delegates\' names are printed under it; Bismarck, who hosted the conference, is among them.',
          'It sets the question because it shows one road, diplomacy: Europeans deciding rules about a continent on the wall, with no African state invited.',
          'Sourcing caution: an engraving made for readers, not a photograph.'
        ],
        ask: 'Predict one way a state could gain land other than winning a war.',
        listenFor: 'Buying it, a treaty, taking it from a company, sending settlers.'
      }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Today\'s Road Map',
      title: 'Where we are going today.',
      template: {
        question: 'How did state power shift between 1750 and 1900, and how were the ways different?',
        stops: [
          { label: 'I', text: 'From company to government' },
          { label: 'II', text: 'New flags over Asia and the Pacific' },
          { label: 'III', text: 'Africa: war and diplomacy' },
          { label: 'IV', text: 'Settlers who came to stay' },
          { label: 'V', text: 'Growing next door' },
          { label: 'VI', text: 'Compare the roads' },
          { label: '✓', text: 'Put it together: different roads, one destination', key: true }
        ],
        thenLabel: 'Then',
        then: 'Skill Builder · Checkpoint 1 · Evidence Lab · Checkpoint 2'
      },
      notes: {
        minutes: 1,
        keys: [
          'The whole day before the reading',
          'Five roads, then compare',
          'Same headers as your outline',
          'Each story slide names its section'
        ],
        land: [
          'Read the six headers aloud before the First & 10, so students know the story\'s shape before they meet its details. Every story slide\'s eyebrow names its section (I to VI).',
          'Sections I to V are the five Key Concepts, one road each, in the order the reading tells them. Section VI answers the objective.'
        ],
        ask: 'Which road do you expect was the most common?',
        listenFor: 'Any reasoned guess; return to it at the matrix.'
      }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10',
      title: 'Read with three questions in mind.',
      subtitle: 'For each road: who held power before, how did it change hands, and who moved in?',
      action: { label: 'Open First & 10', url: '../unit-6/first-and-10-topic-6-2-state-expansion-capture.html' },
      notes: {
        minutes: 12,
        keys: [
          'Read "Five Roads to Empire" in class',
          'Five boxes, three questions each',
          'All three questions are comparison',
          'Answers reach Canvas via Gather'
        ],
        land: [
          'Students read "Five Roads to Empire" in class. The slides that follow retell it with evidence, so they are retrieval, not a first telling.',
          'Circulate for students who fill the five boxes with the three questions: who held power before, how did it change hands, who moved in.',
          'All three questions are comparison: question 01 on Road 1, question 02 on Roads 3 and 4, question 03 on any two roads. The answers reach Canvas through Gather All My Work.'
        ],
        ask: 'What did the reading say the Berlin Conference did not do?',
        listenFor: 'It did not draw Africa\'s borders; it set rules for claiming land.'
      }
    },
    {
      phase: 'questions', kind: 'cine-mosaic', eyebrow: 'I · From Company to Government · How to Compare',
      kc: 'Unit 6: Learning Objective B', title: 'Three questions for every road.',
      footer: 'A map shows **where** power ended up. These questions show **how** it got there.',
      template: {
        tiles: [
          { label: 'I · Take over' }, { label: 'II · Asia, Pacific' }, { label: 'III · War, diplomacy' },
          { label: 'IV · Settlers' }, { label: 'V · Next door' }
        ],
        lines: [
          { label: 'Before', text: 'Who held power **before**?' },
          { label: 'How', text: 'How did power **change hands**: a law, a treaty, a sale, a war?' },
          { label: 'Moved in', key: true, text: 'Who **moved in**: officials who would leave, or settlers who would stay?' }
        ]
      },
      notes: {
        minutes: 1,
        keys: [
          'Students copy the three questions',
          'They are the differences',
          'The destination is the similarity',
          'Use them on every road today',
          'The five scenes preview the roads'
        ],
        land: [
          'The objective asks students to compare processes. These three questions are the categories of comparison: every road can be described by who held power before, how it changed hands, and who moved in.',
          'Have students copy them at the top of their notes. Return to them on every road, and on the matrix.',
          'The five scenes are AI-generated reconstructions, one for each road the lesson visits (the Queen\'s proclamation in India, Japanese troops landing on Taiwan, a French column in West Africa, a settler farm in New Zealand, Russian troops at Tashkent). They are labeled on the slide; they help students picture each road and are not evidence of what any of those days looked like.'
        ],
        ask: 'Why compare how, and not just where?',
        listenFor: 'Because the same result on a map can come from very different processes.',
        ap: 'Comparison needs shared categories; these are today\'s.'
      }
    },
    {
      phase: 'company', kind: 'cine-lower', eyebrow: 'I · From Company to Government · 1',
      kc: 'KC-5.2.I.A', title: 'Same land, new ruler.',
      footer: 'Historians call it **direct control**: the state itself, not a business, now governed.',
      template: {
        inset: { caption: 'Before: a company\'s warehouse, Amsterdam' },
        beats: [
          { label: 'Companies', text: 'Companies ruled land with their **own soldiers**.' },
          { label: '1799', text: 'Dutch East India Company\'s charter ends; the **Dutch state** takes its lands.' },
          { label: '1858', text: 'After the 1857 rebellion, **Parliament** ends company rule in India.' },
          { label: '1 Nov. 1858', text: 'The Queen\'s **proclamation** is read across India.' },
          { label: '1900', key: true, text: 'Britain takes over the **Royal Niger Company**\'s lands in West Africa.' }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'Companies with soldiers and treaties',
          'Dutch charter ends 31 Dec. 1799',
          'India: rebellion 1857, Act 1858',
          'Proclamation, 1 November 1858',
          'Royal Niger Company, 1 Jan. 1900',
          'Border the same; ruler changed'
        ],
        land: [
          'Joint-stock companies (Unit 4) were allowed by their governments to trade, raise soldiers, make treaties and rule land. By 1800 the British East India Company governed millions of people in India.',
          'KC-5.2.I.A has two halves: states strengthened their control over colonies they already held, and in some cases took direct control from non-state rulers. The Dutch pushing their rule across Indonesia after 1800 is the first half; the takeovers on this slide and the next are the second.',
          'The Dutch East India Company went bankrupt. Its charter ran out on 31 December 1799 and the Dutch government took over its possessions and debts; over the 1800s the Dutch state pushed its rule across the islands that are now Indonesia. This is one of the CED\'s two examples.',
          'In India, after the rebellion of 1857 (6.3 tells that side), Parliament ended company rule with the Government of India Act (August 1858). On 1 November 1858 Queen Victoria\'s proclamation was read in the principal cities of India: she had "resolved ... to take upon Ourselves the Government of the territories in India, heretofore administered in trust for Us by the Honourable East India Company." It also kept the Company\'s treaties with India\'s princes and confirmed the Company\'s employees in their posts.',
          'On 1 January 1900 the British government took over the lands the Royal Niger Company had run under its charter of 1886.',
          'The large scene is an AI-generated reconstruction, labeled on the slide, of the proclamation being read outside a fort in India in November 1858. It evokes the moment; it is not evidence of what that day looked like, and the official is not a portrait of anyone.',
          'The small picture in the corner is a real source: the Dutch East India Company\'s warehouse and shipyard in Amsterdam, engraved by Joseph Mulder for Caspar Commelin\'s history of Amsterdam (first published 1693 to 1694, reissued 1726). The point: a company that ruled colonies was still a business.'
        ],
        ask: 'In India in 1858, what changed and what stayed the same?',
        listenFor: 'The ruler changed (company to Crown); the land, the border, the treaties and many of the people working for the government stayed.',
        ap: 'Ask the three questions: before, a company; how, an act of Parliament and a proclamation; who moved in, officials.'
      }
    },
    {
      phase: 'congo', kind: 'cine-handover', eyebrow: 'I · From Company to Government · 2',
      kc: 'KC-5.2.I.A', title: 'A king\'s colony becomes a country\'s.',
      template: {
        from: { tag: 'Before · from 1885', name: 'King Leopold II\'s own state', text: 'Not Belgium\'s. Agents forced people to collect **wild rubber**, with beatings, hostage-taking and killing.' },
        act: { date: '1904 to 1908', text: 'Missionaries and a British consul, **Roger Casement** (1904), report the abuses. In 1908 the Belgian Chamber (August) and Senate (September) vote to **annex** the Congo.' },
        to: { tag: 'After · 1908', name: 'The Belgian Congo', text: 'Ruled by **Belgium**, a country, through its parliament.' },
        provesLabel: 'What it shows',
        proves: 'A new ruler did not, by itself, end forced labor.'
      },
      notes: {
        minutes: 2,
        keys: [
          'Powers accepted Leopold\'s claim, 1884 to 1885',
          'His own state from 1885',
          'Forced rubber collection, violence',
          'Casement, 1904',
          'Belgian votes, August and September 1908',
          'Just after the period, on purpose'
        ],
        land: [
          'At the Berlin Conference the powers accepted the claims of King Leopold II\'s association to the Congo basin. From 1885 the Congo Free State was Leopold\'s own state, joined to Belgium only by having the same king. This is the CED\'s other example of KC-5.2.I.A.',
          'His agents and the state\'s army forced people to collect wild rubber, with beatings, hostage-taking, mutilation and killing. Violence, hunger and disease killed a great many people; historians still argue about how many, so give no number. The population also fell because fewer children were born and because people fled, so a figure for the fall in population is not a count of deaths.',
          'Missionaries and the British consul Roger Casement (report of 1904) exposed it; a commission Leopold appointed confirmed much of it in 1905. The Belgian Chamber voted to annex on 20 August 1908 (83 to 54) and the Senate on 9 September (63 to 24); Belgium took over on 15 November 1908, just after the unit\'s period.',
          'Forced labor continued under Belgian rule. A change of ruler is not a change of treatment.',
          'The picture is an AI-generated reconstruction, labeled on the slide, of a parliament chamber voting in 1908: men in frock coats, and nobody from the Congo in the room. It evokes the vote; it is not the real Belgian chamber or evidence of that day. The slide shows the vote, not the Congo, on purpose: do not project atrocity photographs.'
        ],
        ask: 'Who held the Congo before 1908, and how did power change hands?',
        listenFor: 'A king in his private capacity; a vote of the Belgian parliament, a law.',
        avoid: 'Avoid a death toll. The figures are disputed, and the slide does not need one.'
      }
    },
    {
      phase: 'asia', kind: 'cine-banner', eyebrow: 'II · New Flags over Asia and the Pacific',
      kc: 'KC-5.2.I.B', title: 'Old empires faded. New ones moved in.',
      footer: 'Here power often changed hands by a **treaty at the end of a war**. The islanders did not sign.',
      template: {
        left: { name: 'Giving up land' },
        right: { name: 'Taking land' },
        rows: [
          { label: 'Asia', left: 'Portugal keeps small footholds: Goa, Macau, part of Timor', right: 'Britain takes Burma; France takes Vietnam, Cambodia and Laos' },
          { label: 'Taiwan', left: 'Qing China gives up Taiwan, 1895', right: '**Japan** takes Taiwan from China' },
          { label: 'Pacific', left: 'Spain loses the Philippines and Guam, 1898, and sells most of its remaining islands, 1899', right: 'The **United States** takes the Philippines and Guam, and annexes Hawai\'i, 1898; Germany takes part of New Guinea, 1884' }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'Spain and Portugal fade',
          'Britain, France, Germany move in',
          'Two non-European powers: Japan, U.S.',
          'Taiwan: Shimonoseki, 1895',
          'Philippines: Treaty of Paris, $20 million',
          'Spain sells most of its remaining islands, 1899'
        ],
        land: [
          'In the 1500s Spain and Portugal built great empires across the oceans; by the 1800s they were fading. Portugal kept only small footholds in Asia, such as Goa, Macau and part of Timor.',
          'Newer industrial powers moved in: Britain took Burma (1885 to 1886); France built French Indochina from Vietnam, Cambodia and Laos (1860s to 1893); Germany proclaimed a protectorate over part of New Guinea in 1884.',
          'Japan beat Qing China in 1894 to 1895; by the Treaty of Shimonoseki (17 April 1895), "China cedes to Japan in perpetuity and full sovereignty" the island of Formosa (Taiwan). The United States beat Spain in 1898; by the Treaty of Paris (10 December 1898), Spain ceded the Philippines and Guam (and Puerto Rico, in the Caribbean), and the United States paid $20 million. The United States annexed Hawai\'i in July 1898, five years after its queen was overthrown.',
          'In 1899 Spain sold the Caroline and Northern Mariana Islands to Germany.',
          'Students see both treaties in the Evidence Lab.',
          'The banner is an AI-generated reconstruction, labeled on the slide, of Japanese troops landing near Keelung on Taiwan in late May 1895, after China had signed the island away: the treaty came first, and the island still had to be taken. It evokes the landing; it is not evidence of what that day looked like.'
        ],
        ask: 'Name the two new powers in this row that were not European.',
        listenFor: 'Japan and the United States.',
        ap: 'Three questions: before, Spain or Qing China; how, a treaty after a war, with a payment in 1898; who moved in, officials and soldiers.'
      }
    },
    {
      phase: 'context', kind: 'cine-context', eyebrow: 'II · New Flags · Contextualize It',
      kc: 'KC-5.2.I.B', title: 'Contextualize: put one event inside the bigger story.',
      footer: 'The skill is 4.B: one specific event, the bigger story it sits in, and how they connect.',
      template: {
        event: { label: 'The event', text: 'In 1895 China gives **Taiwan** to Japan after losing a war.' },
        bigger: { label: 'The bigger story', text: 'Japan had **industrialized quickly** after 1868 (Topic 5.6).' },
        connect: { label: 'Connect', text: 'A new industrial power had **ships, an army** and the wish to be treated as a great power.' },
        so: { label: 'So', text: 'Japan added an **overseas colony**, taken by treaty after a war, as European powers had done.' },
        caption: 'A Japanese print of the 1894 victory at Pyongyang, Korea, in that war. Not a picture of Taiwan.'
      },
      notes: {
        minutes: 3,
        keys: [
          'Model 4.B out loud',
          'Event: Taiwan to Japan, 1895',
          'Bigger story: Meiji industrialization (5.6)',
          'Link: new power, same goals',
          'Students do Berlin in the Skill Builder'
        ],
        land: [
          'Model the move out loud. Specific event: in the Treaty of Shimonoseki, 1895, China gave Japan Taiwan after losing the war of 1894 to 1895. Bigger story: Japan had industrialized quickly after 1868 (Topic 5.6), building railways, shipyards and a modern army and navy. Connection: a new industrial power had the tools and the wish to be treated as a great power, and in the 1890s great powers had colonies.',
          'The picture is a Japanese woodblock print of 1894 by Utagawa Kokunimasa celebrating a victory at Pyongyang in that war (Library of Congress). It was made to cheer readers at home, not as a neutral record.',
          'Context has to explain, not just come before. "In 1895 there was imperialism" is not yet contextualization.',
          'The Skill Builder (Module 05) asks students to contextualize the Berlin Conference themselves, so this model uses a different event on purpose.'
        ],
        ask: 'What makes context more than "what was happening at the time"?',
        listenFor: 'It has to explain why the specific event happened.'
      }
    },
    {
      phase: 'berlin', kind: 'story-scene', eyebrow: 'III · Africa: War and Diplomacy · 1',
      kc: 'KC-5.2.I.C', title: 'Diplomacy: rules, not borders.',
      footer: 'The claims became borders later, through **dozens of treaties** and through **conquest**.',
      template: {
        caption: 'The Berlin Conference, engraving after Adalbert von Roessler, 1884',
        steps: [
          { label: 'When', text: 'Berlin, **November 1884 to February 1885**.' },
          { label: 'Who', text: '**Fourteen states**. No African state was invited.' },
          { label: 'Rules', text: 'Tell the other powers about a new coastal claim, and **set up authority** there.' },
          { label: 'Congo', text: 'Side treaties accept **Leopold II\'s** claim.' },
          { label: 'Not', key: true, text: 'The conference **did not draw Africa\'s borders**.' }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          '15 Nov. 1884 to 26 Feb. 1885',
          'Fourteen states; no African state',
          'Art. 34: notify; Art. 35: authority',
          'Rules for new claims on the coast',
          'Did not draw the borders',
          'Myth: "Berlin divided Africa"'
        ],
        land: [
          'The conference met in Berlin from 15 November 1884 to 26 February 1885, when the General Act was signed. Fourteen states sent representatives; no African state was invited, and the Sultan of Zanzibar\'s request to send one was refused.',
          'In 1870, apart from French Algeria and Britain\'s Cape Colony and Natal in the south, European states held mostly trading posts on Africa\'s coasts.',
          'Article 34: a power taking new land on the African coast must notify the other signatories. Article 35: the signatories "recognize the obligation to insure the establishment of authority in the regions occupied by them on the coasts of the African Continent sufficient to protect existing rights, and, as the case may be, freedom of trade and of transit" (effective occupation). It does not say "control," and protectorates were outside it. Both apply to new coastal claims. Students read both in the Evidence Lab.',
          'The conference did not draw Africa\'s borders. Even the Congo association\'s borders were set in separate treaties signed alongside it, and later revised. The United States (April 1884), Germany (November 1884) and the other powers recognized Leopold\'s association in separate agreements before and during the conference, not in the General Act. Most borders were drawn over the next two decades in treaties between European powers.'
        ],
        ask: 'What did the Berlin Conference decide, and what did it not decide?',
        listenFor: 'It set rules for claiming land; it did not divide Africa or draw the borders.',
        avoid: 'Avoid "Europe divided Africa at Berlin." That is the myth this slide exists to correct.'
      }
    },
    {
      phase: 'warfare', kind: 'cine-chain', eyebrow: 'III · Africa: War and Diplomacy · 2',
      kc: 'KC-5.2.I.C', title: 'Warfare turned claims into control.',
      footer: 'By 1914 only **Ethiopia** and **Liberia** were still independent.',
      template: {
        steps: [
          { label: 'Rules', text: 'Claims agreed among the powers in **Europe**.' },
          { label: 'Treaties', text: 'Agents press **treaties** on African rulers.' },
          { label: 'Armies', text: '**France** moves inland from Senegal; **Britain** fights the Asante.' },
          { label: 'Tools', text: '**Unit 5** tools (steamships, quinine, rifles) make wars short.' },
          { label: 'Control', key: true, text: '**French West Africa** from 1895; Britain takes the Niger lands, 1900.' }
        ],
        links: ['and', 'and', 'helped by', 'so']
      },
      notes: {
        minutes: 2,
        keys: [
          'Diplomacy and war, together',
          'Treaties often not understood as giving land',
          'France inland from Senegal',
          'French West Africa from 1895',
          'Britain and the Asante; Niger lands 1900',
          'Unit 5 tools: bridge only'
        ],
        land: [
          'Diplomacy and war worked together: rules among the European powers, treaties pressed on African rulers (who often did not understand them as giving away their land), and armies. Wars and treaties had begun before Berlin (the Asante war of 1873 to 1874, France inland from Senegal from the late 1870s, Stanley\'s and Brazza\'s treaties from 1879, Britain in Egypt in 1882) and sped up after it.',
          'France sent armies inland from Senegal from the late 1870s and joined its conquests into the federation of French West Africa, begun in 1895. Samory Touré fought France until his capture on 29 September 1898 (6.3 tells his side). Britain fought the Asante kingdom more than once and took over the Royal Niger Company\'s lands on 1 January 1900. These are the CED\'s optional examples: Britain and France in West Africa.',
          'Industrial tools from Unit 5, steamships, quinine against malaria and faster-firing rifles, made many of these wars short and one-sided. Name them; do not reteach them.',
          'By 1914 only Ethiopia and Liberia were still independent.',
          'The scene is an AI-generated reconstruction, labeled on the slide, of a French column on the upper Niger around 1890: West African soldiers (tirailleurs sénégalais) in red caps, French officers on horseback, porters, and dugout canoes on the river. Point out that many of the soldiers who did the conquering were West Africans recruited into the French army, the tirailleurs sénégalais. It evokes the conquest; it is not evidence of a particular day.'
        ],
        ask: 'How did a claim made in Europe become control in Africa?',
        listenFor: 'Treaties with African rulers, then armies, made quicker by new tools.',
        ap: 'Three questions: before, African states and peoples; how, diplomacy and war together; who moved in, mostly officials and soldiers.'
      }
    },
    {
      phase: 'settlers', kind: 'cine-mirror', eyebrow: 'IV · Settlers Who Came to Stay',
      kc: 'KC-5.2.I.D', title: 'Ask "who moved in?" and the two colonies split apart.',
      footer: 'France did something similar in **Algeria** after 1830.',
      template: {
        left: { name: 'British India' },
        right: { name: 'New Zealand' },
        rows: [
          { label: 'Before', left: 'The East India Company', right: 'Māori chiefs' },
          { label: 'How', left: 'An act of Parliament, 1858', right: 'The **Treaty of Waitangi**, 1840, then settlers and wars, 1845 to 1872' },
          { label: 'Moved in', left: 'Around 1900, about **1,000** top officials, with Indian clerks and soldiers, for about 230 million people; most expected to go home', right: '**Settlers** who stayed: more than Māori by 1858' }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'Settler colony: people move in and stay',
          'India: ~1,000 top officials around 1900',
          'Waitangi, 6 February 1840: two texts',
          'Settlers outnumber Māori by 1858',
          'Wars 1845 to 1872, most in the 1860s',
          'Algeria after 1830'
        ],
        land: [
          'Around 1900 the Indian Civil Service had about a thousand British men, governing about 230 million people directly (about 294 million in the 1901 census counted the princely states, which Indian princes ruled under British oversight) with Indian clerks and an army of mostly Indian soldiers. Most British people in India expected to go home.',
          'A settler colony was different: large numbers of people from the ruling country moved in, took land and stayed. New Zealand is the CED\'s example.',
          'On 6 February 1840, British officials and Māori chiefs signed the Treaty of Waitangi at Waitangi. The English text says the chiefs "cede to Her Majesty the Queen of England absolutely and without reservation all the rights and powers of Sovereignty." Most chiefs signed the Māori text, which used kāwanatanga, closer to "governorship," and guaranteed the chiefs full authority (tino rangatiratanga) over their lands.',
          'Settlers outnumbered Māori by 1858. Wars over authority and land were fought from 1845 to 1872, most in the 1860s (the first, in the north, began on 11 March 1845, when Hōne Heke\'s men felled the British flagstaff at Kororāreka for the fourth time and the town was attacked), and under the New Zealand Settlements Act of 1863 the government took large areas of land from Māori it called rebels.',
          'France invaded Algeria in 1830, and European settlers followed. Students read the Treaty of Waitangi in the Evidence Lab.',
          'Both pictures are AI-generated reconstructions, labeled on the slide: the proclamation read in India in 1858, and a settler farm on New Zealand\'s North Island around 1860, cleared from burned forest, with a Māori village across the river. They evoke the two kinds of colony; neither is evidence of a real place or day.'
        ],
        ask: 'Which of the three questions makes India and New Zealand look most different?',
        listenFor: 'Who moved in: officials who would leave against settlers who stayed and took the land.',
        ap: 'A difference with a reason: settlers wanted land to live on, so the fight was over land and who had authority over it. Keep this reason in the room\'s talk rather than on the slide: it is half of a Checkpoint 2 answer.'
      }
    },
    {
      phase: 'nextdoor', kind: 'cine-trio', eyebrow: 'V · Growing Next Door',
      kc: 'KC-5.2.II.B', title: 'These empires also grew without crossing an ocean.',
      footer: 'At home this was often called growth, not empire. For the people who lived there, **conquest and settlers looked the same**.',
      template: {
        claimLabel: 'A land empire',
        claim: 'They **conquered and settled** the land next to them.',
        panels: [
          { label: 'United States', note: 'West to the Pacific', items: ['Louisiana, 1803', 'Indian Removal, 1830', 'Mexico, 1848', 'Railroads and settlers, 1860s'] },
          { label: 'Russia', note: 'South into Central Asia', items: ['Tashkent, 1865', 'Samarkand, 1868', 'Kokand, 1876'] },
          { label: 'Japan', note: 'North and south', items: ['Hokkaido, 1869', 'Okinawa, 1879'] }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'KC-5.2.II.B: conquer and settle neighbors',
          'U.S.: purchase, removal, war',
          'Russia: Central Asia, 1865 to 1876',
          'Japan: Hokkaido 1869, Okinawa 1879',
          'Called growth, not empire, at home'
        ],
        land: [
          'The United States bought Louisiana from France in 1803; after the Indian Removal Act of 1830 Native nations were forced west of the Mississippi; and in the war with Mexico that ended in 1848 it took California and the Southwest. Settlers and railroads followed.',
          'Russia pushed into Central Asia: it took Tashkent in 1865 and Samarkand in 1868, absorbed the khanate of Kokand in 1876, and made Bukhara and Khiva protectorates.',
          'Japan formally annexed all of the island of Ezo, just across the narrow Tsugaru Strait from its main island, in 1869 (its southern tip had been held through the Matsumae domain since the 1600s), renamed it Hokkaido and sent settlers onto the land of the Ainu people; in 1879 it ended the Ryukyu kingdom and made it Okinawa Prefecture.',
          'Because the land was next door, it was often called growth or expansion at home. The CED calls it what it was: conquering and settling neighboring territories.',
          'The three pictures are AI-generated reconstructions, labeled on the slide: a railroad crew and settlers\' wagons on the Great Plains in the late 1860s, Russian infantry outside Tashkent\'s walls in 1865, and Japanese settlers clearing forest on Hokkaido in the 1870s while two Ainu men look on from their own house. Each was checked against period dress and landscape; none is evidence of a particular day.'
        ],
        ask: 'Why might people at home not call this "empire"?',
        listenFor: 'Because the land was next door, so it looked like the country growing rather than ruling a colony.',
        avoid: 'Avoid treating this as a footnote. It is one of the five Key Concepts.'
      }
    },
    {
      phase: 'compare', kind: 'sentence-frame', eyebrow: 'VI · Compare the Roads',
      kc: 'Unit 6: Learning Objective B', title: 'Say the comparison in one sentence.',
      footer: 'Alike, different, and **why**: that is a comparison.',
      template: {
        frame: '{{Road A}} and {{Road B}} both ended with {{a state ruling others\' land}}, but they differed in {{one of the three questions}}, because {{a reason}}.',
        exampleLabel: 'Filled in, with Unit 4',
        example: 'From Unit 4: **Spain in the Americas** and **Portugal in the Indian Ocean** both ended with **European rule over land or trade others had controlled**, but they differed in **who moved in**: thousands of Spanish settlers, a few Portuguese at trading forts, because **Spain conquered land empires while Portugal mostly sought trade**.'
      },
      notes: {
        minutes: 2,
        keys: [
          'The frame is Checkpoint 2\'s shape',
          'Alike: the destination',
          'Different: one of the three questions',
          'Why: a reason, not a repeat'
        ],
        land: [
          'This is the shape Checkpoint 2 asks for: two roads, one similarity, one difference, and a reason. The filled-in example is from Unit 4 on purpose, so the slide models the move without answering Checkpoint 2.',
          'Have two or three students say a different pair aloud before Work Time: the Dutch East India Company and Taiwan; the Congo and New Zealand; Russia in Central Asia and France in West Africa.',
          'The "because" must be a reason, not a restatement. "Because they were different" is not a reason.'
        ],
        ask: 'Give me a different pair of roads and say the sentence.',
        listenFor: 'A specific example of each, the shared destination, a real difference, and a reason.',
        ap: 'Comparison: similarity, difference, and why.'
      }
    },
    {
      retelling: true, phase: 'retell', kind: 'cine-matrix', eyebrow: 'Put It Together · The Whole Topic',
      title: 'Five roads to empire.',
      template: {
        columns: [{ name: 'Example' }, { name: 'How power changed hands' }],
        rows: [
          { label: 'Take over', cells: ['India, 1858; the Congo, 1908', 'A law: company or king to government'] },
          { label: 'Asia and Pacific', cells: ['Taiwan, 1895; the Philippines, 1898', 'A treaty after a war'] },
          { label: 'War and diplomacy', cells: ['Berlin, 1884 to 1885; French West Africa', 'Rules in Europe, with conquest in Africa'] },
          { label: 'Settlers', cells: ['New Zealand, from 1840', 'A treaty, then settlers and wars'] },
          { label: 'Next door', cells: ['The U.S., Russia, Japan', 'Conquest, purchase, settlement'] }
        ],
        result: { label: 'Alike', text: '**Different roads, one destination:** a state ruling land that other people had ruled.' }
      },
      notes: {
        minutes: 5,
        keys: [
          'Show it, hide it, redraw from memory',
          'Five rows: five Key Concepts',
          'The result row is the similarity',
          'The columns are the differences',
          'Correct the myths from these rows'
        ],
        land: [
          'This is the slide the lesson drives toward. Show it, then hide it and have students redraw the five rows from memory, adding who moved in for each. The small scene on each row is the same AI reconstruction students saw on that road, as a memory hook.',
          'The rows are the five Key Concepts: KC-5.2.I.A (take over), KC-5.2.I.B (across the ocean), KC-5.2.I.C (war and diplomacy), KC-5.2.I.D (settlers), KC-5.2.II.B (next door). The result row is the similarity; the columns are the differences. That is learning objective B.',
          'Myths, corrected from these rows. "The Berlin Conference divided Africa": row three says rules in Europe, then conquest; the borders came later. "Imperialism was Europeans in Africa": rows two and five include Japan, the United States and Russia. "Growing next door is not empire": row five is a Key Concept of its own. "A new ruler ended the abuse": the Congo is in row one, and forced labor went on under Belgium.'
        ],
        ask: 'Which two rows are most alike, and which two most different?',
        listenFor: 'Rows two and five can both be conquest by treaty or war; rows one and four differ most in who moved in.'
      }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Work Time · Modules 05, 06, 07, 10',
      title: 'Now you do the history.',
      footer: 'In this order. Checkpoint 2 not finished in class? It is homework.',
      template: {
        modules: [
          { code: 'Module 05', name: 'Skill Builder', note: 'Contextualize the Berlin Conference.', url: '../unit-6/lesson-6-2-state-expansion.html#modules' },
          { code: 'Module 06', name: 'Checkpoint 1', note: 'On your own, no coach.', url: '../unit-6/lesson-6-2-state-expansion.html#modules' },
          { code: 'Module 07', name: 'Evidence Lab', note: 'Compare two treaties or documents.', url: '../unit-6/lesson-6-2-state-expansion.html#modules' },
          { code: 'Module 10', name: 'Checkpoint 2', note: 'Draft, work with Socrates, revise.', url: '../unit-6/lesson-6-2-state-expansion.html#modules' }
        ]
      },
      notes: {
        minutes: 39,
        keys: [
          'All four required today, in order',
          'Skill Builder: Berlin in context',
          'Checkpoint 1: no coach',
          'Evidence Lab: two cards, two roads',
          'Checkpoint 2 unfinished = homework',
          'Early finishers: Primary Source or BeInTheRoom'
        ],
        land: [
          'Modules 05, 06, 07 and 10 are required today, with the First & 10 (the build\'s call, story draft call 11). Each button opens the lesson page.',
          'The Skill Builder (Module 05) teaches 4.B on an everyday example, then asks students to contextualize the Berlin Conference with one bigger story: rivalry among the industrial powers after 1871, factories that needed raw materials and markets, or the new tools that let Europeans reach inland Africa.',
          'Checkpoint 1 (Module 06), with no coach, asks for one company-or-king-to-government case, diplomacy and war in Africa, and one example each of a new power in Asia or the Pacific, a settler colony, and growing next door. Give feedback in the room.',
          'The Evidence Lab (Module 07) puts six documents of the roads side by side: the Berlin Conference engraving, the Berlin Act\'s Articles 34 and 35, the 1858 Proclamation, the Treaty of Waitangi, the Treaty of Shimonoseki and the Treaty of Paris. Students compare two cards from different roads.',
          'Checkpoint 2 (Module 10) is the objective: compare two roads, with a specific example of each, one similarity, one difference and why. Socrates is told the skill is Comparison. The revised answer in the box is what goes to Canvas.',
          'Early finishers, optional: the Primary Source (Module 08), two passages of the 1858 Proclamation, or the BeInTheRoom, the Congo Annexation Vote, where students cast a Belgian deputy\'s vote in August 1908.'
        ],
        ask: 'Does your comparison say how the two roads were alike, how they differed, and why?',
        listenFor: 'Skill Builder: a bigger story that explains the conference. Checkpoint 1: a specific example for each road. Checkpoint 2: alike, different, and a reason.'
      }
    },
    {
      phase: 'close', kind: 'frame-subtitle',
      title: 'Different roads, one destination.',
      subtitle: 'Next: every one of those maps was drawn over people who were already there. What did they do?',
      notes: {
        minutes: 2,
        keys: [
          'Back to the Berlin engraving',
          'The map on the wall, now with its roads',
          'The sentence answers objective B',
          'Hand off to 6.3: what people did'
        ],
        land: [
          'The picture returns to the Berlin Conference from the opening slide. Students can now say what the men at that table did and did not decide, and name four other roads that did not run through Berlin.',
          'This sentence answers learning objective B: the processes differed in who held power before, how it changed hands and who moved in, and every one ended with a state ruling land that other people had ruled.',
          'Leave the 6.3 question open; do not answer it. Topic 6.3 asks how the people already living there responded.'
        ],
        ask: 'What is the one-sentence answer to Topic 6.2?',
        listenFor: 'States took and held land by different roads (taking over, treaties after wars, war and diplomacy, settlers, growing next door), and every road ended with one state ruling land others had ruled.'
      }
    }
  ]
};
