/*
 * Topic 7.2 canonical Teaching OS source.
 * CED: Fall 2026 p. 131 (scripts/lib/ced-source/unit-7.js). Learning
 * objective B (Governance): explain the causes and consequences of World War
 * I. One Key Concept, KC-6.2.IV.B.i: "The causes of World War I included
 * imperialist expansion and competition for resources. In addition,
 * territorial and regional conflicts combined with a flawed alliance system
 * and intense nationalism to escalate the tensions into global conflict."
 * Reasoning process: Causation. Suggested skill: 1.B Developments and
 * Processes. No illustrative examples on the CED page, so every named case is
 * this story's choice, each inside one of the Key Concept's causes.
 * Story: docs/TOPIC-7-2-STORY-DRAFT.md, approval delegated to the independent
 * reviewer loop (Jeff's standing rule of 2026-10-12). First & 10 "One Murder,
 * a World War" is written from the same story, and this deck retells it.
 * Spine: competing for empire built the tension; quarrels over land, a web of
 * promises and fierce national pride escalated it, so one murder in Sarajevo
 * became a world war.
 * Wall version: Empires built the tension. Land, promises and pride lit it.
 * One murder, a world war.
 * Retelling slide: the powder and the fuse (phase 'retell').
 *
 * Built in the lesson shape (docs/PRESENTATION-AUTHORING.md section 7), with
 * Topics 6.6 and 7.1 as the models: `outline` is the teaching outline the
 * briefing opens on; a road map before the First & 10 shows the same section
 * headers; every story slide's eyebrow names its section; no projected slide
 * carries a minute count; the myths live in `outline.watch` and the retelling
 * notes; one Work Time launch pad follows the retelling slide.
 *
 * 1.B is modeled on the five weeks of July 1914 (section VI): each step, the
 * decision that made it, and the cause it shows. The Skill Builder asks
 * students to explain the process themselves.
 *
 * Five slide templates were made for this topic (round 17 of the library,
 * 2026-12-15, Jeff's request): near-misses (phase 'nearmisses'), pact-web
 * ('pacts'), calendar-month ('calendar'), telegram-stack ('telegrams') and
 * fuse-and-powder ('retell').
 *
 * Class dates: none on the schedule yet (it ends at the Semester 1 Final,
 * 2026-12-18). Required modules (story draft call 2): 02 First & 10, 05
 * Skill Builder, 06 Checkpoint 1, 07 Evidence Lab and 10 Checkpoint 2; the
 * Primary Source (the Blank Check) and the BeInTheRoom (The July Crisis
 * Telegram) are optional. When the schedule lists 7.2, its modules must match
 * outline.required and the Work Time pad.
 *
 * Pictures: five AI reconstructions, each a different place, year and kind
 * of scene (docs/TOPIC-7-2-IMAGE-PROMPTS.md), labeled by the renderer exactly
 * "Historical Reconstruction - AI Generated", never in the Evidence Lab and
 * never called evidence; no battle and no violence is pictured. The landing
 * slide uses a modern historical map of the empires in 1898. Pictures and credits:
 * topic-7-2-presentation-assets.js.
 */
window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '7.2',
    minutes: 90,
    title: 'Causes of World War I',
    subtitle: 'Empires built the tension. Land, promises and pride lit it. One murder, a world war.',
    essentialQuestion: 'Why did one murder in Sarajevo become a world war?',
    apFocus: 'Causation, with Developments and Processes 1.B',
    endTarget: 'Students can explain how imperialist expansion and competition for resources built tension among the great powers before 1914, with Morocco and the naval race. They can explain how territorial and regional conflicts (Alsace-Lorraine, Bosnia, the Balkan Wars), a flawed alliance system (two groups of powers and a war plan through Belgium) and intense nationalism (Young Bosnia, Austria-Hungary\'s fear, the great powers\' pride) combined to escalate that tension. They can explain the process of July 1914 step by step, naming the cause at work in each step, and say how the empires made the war global.'
  },

  priorities: {
    must: [
      'Tell the Key Concept as tension, then escalation: empire built the tension; land, promises and pride escalated it.',
      'Give each of the four causes one specific piece of evidence: Morocco or the naval race; Bosnia or the Balkan Wars; the two groups and the war plan; Young Bosnia and the powers\' pride.',
      'Model 1.B on the five weeks of July 1914: each step, the decision that made it, and the cause at work.',
      'Teach "into global conflict": the empires brought their colonies, dominions and allies into the war.',
      'Land the spine with the powder and the fuse: which cause is at work in each step?'
    ],
    should: [
      'Read the Blank Check in its own words, and what it leaves to Vienna.',
      'Show that the alliances were not automatic: Italy stayed out, and Britain had no promise to fight for France.',
      'Correct the myths on the retelling slide: "the alliances made war automatic"; "one murder caused the war"; "MAIN is the CED\'s list"; "the Berlin Conference divided Africa on paper"; "everyone cheered the war"; "it was a European war only."'
    ],
    could: [
      'Name the consequences and send each to the topic that teaches it (7.1, 7.3, 7.4, 7.5, 7.6), without teaching them.',
      'Point students who want more depth to the deep reading.',
      'Offer the Primary Source (the Blank Check) or the BeInTheRoom, The July Crisis Telegram, as early-finisher options.'
    ]
  },

  outline: {
    required: ['02 First & 10', '05 Skill Builder', '06 Checkpoint 1', '07 Evidence Lab', '10 Checkpoint 2'],
    sections: [
      { label: 'I', title: 'One murder, a world war', kc: 'Unit 7: Learning Objective B', points: [
        '28 June 1914: Franz Ferdinand and Sophie shot in Sarajevo',
        'Five weeks later every great power in Europe but Italy at war',
        'Two parts: tension, then escalation'
      ] },
      { label: 'II', title: 'Competing for empire', kc: 'KC-6.2.IV.B.i', points: [
        'Seven European states had claimed almost all of Africa',
        'Morocco: Tangier 1905, Agadir 1911; Britain backed France both times',
        'The naval race: HMS Dreadnought, 1906',
        'It taught the powers to see each other as rivals'
      ] },
      { label: 'III', title: 'Quarrels over land', kc: 'KC-6.2.IV.B.i', points: [
        'Alsace-Lorraine, taken from France in 1871',
        'Bosnia: run by Austria-Hungary from 1878, annexed 1908',
        'The Balkan Wars, 1912 and 1913: Serbia nearly doubled',
        'Four crises settled without a great-power war; the fifth was not'
      ] },
      { label: 'IV', title: 'A web of promises', kc: 'KC-6.2.IV.B.i', points: [
        'Triple Alliance (1879, 1882); France and Russia (1894); Britain\'s understandings (1904, 1907)',
        'The flaws: every quarrel tied to all of Europe; secret terms; Britain\'s were not promises to fight',
        'Germany\'s plan: strike France first, through neutral Belgium'
      ] },
      { label: 'V', title: 'Pride in the nation', kc: 'KC-6.2.IV.B.i', points: [
        'Young Bosnia and the Black Hand: a nation of their own',
        'Austria-Hungary: a nationalism that could break the empire',
        'The great powers: pride, and the fear of backing down'
      ] },
      { label: 'VI', title: 'Five weeks', kc: 'KC-6.2.IV.B.i', points: [
        'Three and a half quiet weeks, then twelve days',
        'The Blank Check, 5 and 6 July, read in its own words',
        'Ultimatum, reply, war on Serbia, Russia mobilizes, Germany\'s declarations, Belgium',
        'Italy stayed out: the alliances were not automatic'
      ] },
      { label: 'VII', title: 'A world war, and what it left', kc: 'KC-6.2.IV.B.i', points: [
        'The empires at war: India, the dominions, Togoland, Japan, the Ottomans',
        'The consequences, each sent to its own topic',
        'Retell it: the powder and the fuse'
      ] }
    ],
    wrap: {
      title: 'Put it together',
      columns: ['Evidence', 'How it pushed toward war'],
      rows: [
        { label: 'Competing for empire', cells: ['Morocco, 1905 and 1911; the naval race', 'The powers came to see each other as rivals'] },
        { label: 'Quarrels over land', cells: ['Alsace-Lorraine; Bosnia, 1908; the Balkan Wars', 'Austria-Hungary feared Serbia; Russia would not back down again'] },
        { label: 'A web of promises', cells: ['Two groups; the Blank Check; a war plan through Belgium', 'A war over Serbia pulled in Russia, Germany, France and Britain'] },
        { label: 'Pride in the nation', cells: ['Young Bosnia; leaders who would not back down', 'The murder, and choices no one would take back'] },
        { label: 'Into global conflict', cells: ['India and the dominions; Togoland; Japan; the Ottomans', 'The empires carried the war around the world'] }
      ]
    },
    vocabulary: [
      { term: 'Great Power', def: 'One of Europe\'s strongest states in 1914: Britain, France, Germany, Russia, Austria-Hungary and Italy.' },
      { term: 'Imperialism', def: 'One state ruling other lands and peoples, and competing with rivals to gain more.' },
      { term: 'Moroccan Crises', def: 'Germany\'s two challenges to France over Morocco, in 1905 and 1911, each settled without war.' },
      { term: 'Naval Race', def: 'Britain and Germany racing, after 1906, to build more of the biggest battleships.' },
      { term: 'Balkan Wars', def: 'Two wars, 1912 and 1913, in which Serbia and its neighbors took almost all of the Ottomans\' land in Europe.' },
      { term: 'Triple Alliance', def: 'Germany, Austria-Hungary and Italy, allied from 1882.' },
      { term: 'Triple Entente', def: 'France, Russia and Britain, joined by an alliance and two understandings by 1907.' },
      { term: 'Mobilization', def: 'Calling up soldiers and moving them toward the borders, ready for war.' },
      { term: 'Nationalism', def: 'Fierce loyalty to and pride in one\'s nation, or the wish for a nation of one\'s own.' },
      { term: 'Blank Check', def: 'Germany\'s promise of 5 and 6 July 1914 to stand by Austria-Hungary and leave the decision about Serbia to Vienna.' },
      { term: 'Ultimatum', def: 'A list of demands with a deadline, and a threat if it is not met.' }
    ],
    watch: [
      { myth: '"The alliances made the war automatic."', fix: 'Leaders chose at every step. Italy, Germany\'s ally, stayed out, and Britain had no promise to fight for France; it came in over Belgium.' },
      { myth: '"One murder caused the war."', fix: 'Kings, an empress and presidents had been murdered in the twenty years before 1914, and none of those murders started a war. The murder was the spark; the four causes were the powder.' },
      { myth: '"MAIN (militarism, alliances, imperialism, nationalism) is the list to learn."', fix: 'The CED names imperial competition, territorial and regional conflicts, a flawed alliance system and intense nationalism, and says they worked together. The naval race sits inside competition here.' },
      { myth: '"At the Berlin Conference the Europeans divided Africa on paper."', fix: 'The conference (1884 to 1885) set rules for claiming the coast and the Congo basin. Most of the partition came by treaties and conquest after it (Unit 6).' },
      { myth: '"Everyone cheered the war."', fix: 'Some crowds cheered in the capitals; historians find that many people, in towns and in the countryside, met the news with worry. Do not let one photograph stand for a whole people.' },
      { myth: '"It was a European war."', fix: 'Within weeks it was fought in Africa, the Pacific and China, and by November in the Middle East, because the great powers were empires.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the objective, the Key Concept\'s two sentences, the myths.', students: 'Not projected.', slide: 1 },
    { id: 'beready', label: 'BeReady', range: '0-4', minutes: 4, teacher: 'Retrieve 7.1 and Unit 6. Bridge: two old orders were finished off by one war.', students: 'Answer from memory.', slide: 2 },
    { id: 'question', label: 'The Question', range: '4-5', minutes: 1, teacher: 'Pose the topic question over Sarajevo on the morning of 28 June.', students: 'Guess why one murder could start a war.', slide: 3 },
    { id: 'roadmap', label: 'Road Map', range: '5-6', minutes: 1, teacher: 'Show the seven sections before the reading.', students: 'See where the story is going.', slide: 4 },
    { id: 'first10', label: 'First & 10', range: '6-19', minutes: 13, teacher: 'Module 02: students read "One Murder, a World War" in class.', students: 'Build the four-cause table.', slide: 5 },
    { id: 'twoparts', label: 'Two Parts', range: '19-21', minutes: 2, teacher: 'Tension, then escalation: the Key Concept\'s two sentences.', students: 'Which sentence names the tension?', slide: 6 },
    { id: 'empire', label: 'Competing for Empire', range: '21-23', minutes: 2, teacher: 'Little left to take without taking it from a rival.', students: 'Where does rivalry start?', slide: 7 },
    { id: 'morocco', label: 'Morocco', range: '23-26', minutes: 3, teacher: 'Tangier and Agadir: twice near war, twice settled.', students: 'Who came out closer?', slide: 8 },
    { id: 'naval', label: 'The Naval Race', range: '26-28', minutes: 2, teacher: 'Dreadnought, 1906: power at sea.', students: 'Why did Britain care so much?', slide: 9 },
    { id: 'balkans', label: 'The Balkans', range: '28-31', minutes: 3, teacher: 'Bosnia, the Balkan Wars, a bigger Serbia.', students: 'Why did Austria-Hungary fear Serbia?', slide: 10 },
    { id: 'nearmisses', label: 'Close Calls', range: '31-33', minutes: 2, teacher: 'Four crises settled; the fifth was not.', students: 'What was different in 1914?', slide: 11 },
    { id: 'pacts', label: 'The Web of Promises', range: '33-36', minutes: 3, teacher: 'Two groups, and the flaws.', students: 'Which line was not a promise to fight?', slide: 12 },
    { id: 'warplan', label: 'The War Plan', range: '36-38', minutes: 2, teacher: 'To fight Russia, strike France through Belgium.', students: 'Why could Germany not wait?', slide: 13 },
    { id: 'nationalism', label: 'Pride in the Nation', range: '38-40', minutes: 2, teacher: 'Three meanings of nationalism.', students: 'Whose nationalism threatened whom?', slide: 14 },
    { id: 'pride', label: 'Pride and Fear', range: '40-42', minutes: 2, teacher: 'Newspapers, leaders and crowds in August 1914.', students: 'Did everyone cheer?', slide: 15 },
    { id: 'calendar', label: 'Five Weeks', range: '42-44', minutes: 2, teacher: 'Three and a half quiet weeks, then twelve days.', students: 'Where does the pace change?', slide: 16 },
    { id: 'blankcheck', label: 'The Blank Check', range: '44-46', minutes: 2, teacher: 'Read the telegram in its own words.', students: 'What does it leave to Vienna?', slide: 17 },
    { id: 'telegrams', label: 'Decisions by Telegram', range: '46-49', minutes: 3, teacher: 'Model 1.B: each step, its decision, its cause.', students: 'Which cause is at work here?', slide: 18 },
    { id: 'italy', label: 'Italy\'s Choice', range: '49-50', minutes: 1, teacher: 'An ally stayed out.', students: 'What does it show about the alliances?', slide: 19 },
    { id: 'world', label: 'A World War', range: '50-52', minutes: 2, teacher: 'The empires carried the war around the world.', students: 'Why so fast?', slide: 20 },
    { id: 'left', label: 'What It Left', range: '52-53', minutes: 1, teacher: 'Name the consequences; send each to its topic.', students: 'Which topic tells which?', slide: 21 },
    { id: 'retell', label: 'The Powder and the Fuse', range: '53-58', minutes: 5, teacher: 'Students redraw it from memory; correct the myths here.', students: 'Retell the whole topic.', slide: 22 },
    { id: 'worktime', label: 'Work Time', range: '58-87', minutes: 29, teacher: 'Modules 05, 06, 07 and 10, in that order. Checkpoint 1 with no coach. Checkpoint 2 finishes at home if needed.', students: 'Skill Builder, Checkpoint 1, Evidence Lab, Checkpoint 2.', slide: 23 },
    { id: 'close', label: 'Landing Sentence', range: '87-89', minutes: 2, teacher: 'Land the answer and leave the 7.3 question open.', students: 'Say the topic in one sentence.', slide: 24 }
  ],

  quickLaunch: [
    { label: 'Student Lesson 7.2', url: '../unit-7/lesson-7-2-causes-wwi.html' },
    { label: 'First & 10', url: '../unit-7/first-and-10-topic-7-2-causes-wwi-capture.html' },
    { label: 'BeInTheRoom: The July Crisis Telegram', url: '../beintheroom/unit-7/the-july-crisis-telegram.html' },
    { label: 'Deep Reading', url: '../unit-7/deep-reading-topic-7-2-causes-wwi.html' }
  ],

  projection: {
    storageKey: 'behistorical-topic-7-2-slide',
    title: 'Topic 7.2 Presentation',
    file: 'present-topic-7-2.html'
  },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'Empires built the tension. Land, promises and pride lit it. One murder, a world war.',
      subtitle: 'Causation, with Developments and Processes 1.B. One learning objective, one Key Concept in two sentences: tension, then escalation.',
      notes: {
        minutes: 2,
        keys: [
          'Spine: empire built the tension; three things escalated it',
          'LO B: causes AND consequences (consequences as a bridge)',
          'KC sentence 1: imperial expansion, competition for resources',
          'KC sentence 2: land, alliances, nationalism "combined ... to escalate"',
          'Model 1.B on July 1914: step, decision, cause',
          'No illustrative examples on the CED page',
          'How the war was fought is 7.3\'s'
        ],
        land: [
          'CED p. 131. Learning objective B (Governance): explain the causes and consequences of World War I. KC-6.2.IV.B.i: "The causes of World War I included imperialist expansion and competition for resources. In addition, territorial and regional conflicts combined with a flawed alliance system and intense nationalism to escalate the tensions into global conflict."',
          'Read the Key Concept as a causal argument in two sentences. Sentence one names where the tension came from: competition for empire and resources. Sentence two names how it became a world war: quarrels over land, a flawed alliance system and nationalism "combined ... to escalate" it. That is the story\'s shape: tension, then escalation.',
          'The reasoning process is Causation. The suggested skill is 1.B, Developments and Processes: explain a process. The process is the escalation, modeled on the five weeks of July 1914 (section VI): each step, the decision that made it, and the cause at work.',
          'The CED gives no illustrative examples for 7.2, so every case here (Morocco, the naval race, Bosnia, the Balkan Wars, the alliances, Sarajevo, the July Crisis) is the story\'s choice, each placed inside one cause.',
          'Owns: KC-6.2.IV.B.i and learning objective B\'s causes. The consequences are named on one slide and sent to 7.1, 7.3, 7.4, 7.5 and 7.6. Bridge only: the Scramble for Africa and the reasons for empire (Unit 6), the collapse of the Russian and Ottoman empires (7.1). Not taught: how the war was fought (7.3); the Armenian genocide (7.8) is not part of this topic.',
          'Historians still argue how much blame each government bears (Fritz Fischer and his critics in the 1960s; Christopher Clark\'s The Sleepwalkers, 2012). The story names decisions, not a verdict. If a student asks who was to blame, say historians disagree and ask what evidence would decide it.',
          'Five pictures are AI reconstructions, each labeled on the slide and each a different place and year: Sarajevo, Agadir, a Balkan border, a foreign ministry telegraph room and a Paris street. They are scenes, never evidence. No picture shows a battle or violence; the murder is told, never shown. The Evidence Lab keeps the real objects.'
        ],
        ask: 'What is the one sentence I want every student to leave with?',
        listenFor: 'Competing for empire built the tension among the great powers; quarrels over land, a web of promises and fierce national pride escalated it, so one murder in Sarajevo became a world war.',
        avoid: 'Avoid teaching the trenches, the weapons or the casualties (7.3). Name them and move on.'
      }
    },
    {
      phase: 'beready', kind: 'beready-recall', eyebrow: 'BeReady · No Notes',
      title: 'Pull the last topics back from memory.',
      template: {
        questions: [
          { label: 'Topic 7.1', text: 'Name two of the old orders that a war finished off.' },
          { label: 'Topic 7.1', text: 'Name one pressure from outside that weakened an old order.' },
          { label: 'Unit 6', text: 'Name one thing industrial powers wanted from their colonies.' }
        ],
        turn: 'Two of the old orders fell to one war. Today: **why did the great powers go to war in 1914?**'
      },
      notes: {
        minutes: 4,
        keys: [
          'Fast answers, no reteaching',
          '7.1: the Russian and Ottoman empires',
          '7.1: foreign armies, debts, defeat in war',
          'Unit 6: raw materials, markets, land',
          'Bridge: 7.1\'s hand-off'
        ],
        land: [
          'No notes. Take fast answers and do not reteach.',
          'Accept: the Russian Empire and the Ottoman Empire, both finished off by the First World War (7.1); foreign armies and navies, debts to foreign banks, defeat in war (7.1\'s pressure from outside); raw materials such as rubber, cotton and copper, markets for factory goods, and land (Unit 6).',
          'Prompt 3 sets up section II: by 1914 the powers wanted the same things from the same places.',
          'The bridge is 7.1\'s hand-off: two of the four old orders were finished off by one war. Why did the great powers go to war in 1914?'
        ],
        ask: 'If every great power wants colonies and almost all the land is taken, what happens next?',
        listenFor: 'They have to take it from each other, or quarrel over it. That is section II.',
        ap: 'Retrieval plus bridge: Unit 6 explained why the powers built empires; 7.2 explains how competing for them helped bring war.'
      }
    },
    {
      phase: 'question', kind: 'frame-subtitle',
      title: 'Why did one murder in Sarajevo become a world war?',
      subtitle: 'Sarajevo, Bosnia, on the morning of 28 June 1914: the riverside street where the Archduke\'s car would pass.',
      notes: {
        minutes: 1,
        keys: [
          'An AI reconstruction, labeled on the slide',
          'The Appel Quay and the town hall, 28 June 1914',
          'An ordinary morning, before',
          'Ask why one murder could start a war'
        ],
        land: [
          'The picture is an AI reconstruction, not a photograph: the riverside street along the Miljacka in Sarajevo, with the town hall at the end of the quay, on the morning of 28 June 1914, crowds along the curb and a touring car far down the street. It is labeled on the slide, and it is a scene, not evidence. Nothing in it shows the murder.',
          'Tell it plainly: that morning Archduke Franz Ferdinand, the man next in line to rule Austria-Hungary, and his wife Sophie drove through Sarajevo, the main city of Bosnia, which Austria-Hungary ruled. A nineteen-year-old student, Gavrilo Princip, shot them both. Five weeks later every great power in Europe but Italy was at war.',
          'Do not answer the question yet. Let students guess, and keep the guesses: the lesson sorts them into the four causes.'
        ],
        ask: 'Why might the murder of one man start a war among the most powerful countries in the world?',
        listenFor: 'Any guess: revenge, alliances, an excuse. Keep them; section VI tests them against what happened.'
      }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Today\'s Road Map',
      title: 'Where we are going today.',
      template: {
        question: 'Why did one murder in Sarajevo become a world war?',
        stops: [
          { label: 'I', text: 'One murder, a world war' },
          { label: 'II', text: 'Competing for empire' },
          { label: 'III', text: 'Quarrels over land' },
          { label: 'IV', text: 'A web of promises' },
          { label: 'V', text: 'Pride in the nation' },
          { label: 'VI', text: 'Five weeks' },
          { label: 'VII', text: 'A world war, and what it left' },
          { label: '✓', text: 'Empires built the tension. Land, promises and pride lit it.', key: true }
        ],
        thenLabel: 'Then',
        then: 'Skill Builder · Checkpoint 1 · Evidence Lab · Checkpoint 2'
      },
      notes: {
        minutes: 1,
        keys: [
          'The whole day before the reading',
          'II is the tension; III to V are the escalators',
          'VI is the process (1.B)',
          'Same headers as the reading and your outline'
        ],
        land: [
          'Read the seven headers aloud before the First & 10, so students know the story\'s shape before they meet its details. Every story slide\'s eyebrow names its section (I to VII).',
          'Section II is the Key Concept\'s first sentence (the tension). Sections III, IV and V are its second sentence, one escalator each: territorial and regional conflicts, the flawed alliance system, intense nationalism. Section VI is the process, where all four work together. Section VII is "into global conflict" and the consequences.'
        ],
        ask: 'Which of the four causes do you think mattered most?',
        listenFor: 'Any reasoned guess. Return to it on the retelling slide; the First & 10\'s third question asks it too.'
      }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10',
      title: 'Read for the tension, then the escalation.',
      subtitle: 'For each of the four causes: what happened, and how did it push the great powers closer to war?',
      action: { label: 'Open First & 10', url: '../unit-7/first-and-10-topic-7-2-causes-wwi-capture.html' },
      notes: {
        minutes: 13,
        keys: [
          'Read "One Murder, a World War" in class',
          'Students build a four-cause table as they read',
          'Q1 Causation; Q2 Developments and Processes; Q3 Causation',
          'Answers reach Canvas via Gather'
        ],
        land: [
          'Students read "One Murder, a World War" in class. The slides that follow retell it with evidence, so they are retrieval, not a first telling.',
          'Circulate for students who keep a four-row table as they read: Competing for empire, Quarrels over land, A web of promises, Pride in the nation, with one example and one "so" for each.',
          'Question 01 is Causation (empire built the tension and spread the war); question 02 is Developments and Processes (four steps of July 1914, in order, and the cause at work in one); question 03 is Causation (which escalator did the most). The answers reach Canvas through Gather All My Work.'
        ],
        ask: 'Who was Gavrilo Princip, and what did he want?',
        listenFor: 'A nineteen-year-old Bosnian student in Young Bosnia, who wanted Bosnia\'s South Slavs out of Austria-Hungary and united with Serbia and the other South Slavs.'
      }
    },
    {
      phase: 'twoparts', kind: 'branch-tree', eyebrow: 'I · One Murder, a World War · Two Parts',
      kc: 'KC-6.2.IV.B.i', title: 'First the tension, then the escalation.',
      footer: 'The Key Concept says the causes **combined**. Not a list: a chain.',
      template: {
        claimLabel: 'The answer',
        claim: 'One murder became a world war because the powder was **already there**.',
        branches: [
          { tag: '1', label: 'Tension', note: 'Competing for **empire** and resources made the great powers rivals' },
          { tag: '2', label: 'Escalation', note: 'Quarrels over **land**, in the Balkans above all' },
          { tag: '3', label: 'Escalation', note: 'A web of **promises** that tied each quarrel to all of Europe' },
          { tag: '4', label: 'Escalation', note: 'Fierce **pride** in the nation, and the fear of backing down' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Sentence 1 of the KC: the tension',
          'Sentence 2: three escalators',
          '"Combined with ... to escalate": they worked together',
          'Not MAIN: the CED names regional conflicts, not militarism',
          'Each section takes one branch'
        ],
        land: [
          'The Key Concept is two sentences, and the answer has two parts. First, tension: the great powers were empires, competing for land and resources all over the world, and that made them rivals. Second, escalation: three more things took the tension and turned a crisis into a war: quarrels over land, a web of promises, and fierce pride in the nation. To escalate means to grow, step by step, into something bigger.',
          'Students may know the acronym MAIN (militarism, alliances, imperialism, nationalism). It is not the CED\'s list: the Key Concept names territorial and regional conflicts and has no separate "militarism". The naval race sits inside competition in section II, and the war plans inside the alliances in section IV.',
          'The word to hold is "combined". No single cause did it; each pushed the next step. Section VI shows them working together.'
        ],
        ask: 'Which sentence of the Key Concept explains the tension, and which explains the escalation?',
        listenFor: 'The first (empire and resources) is the tension; the second (land, alliances, nationalism) is the escalation.',
        ap: 'Causation: long-term causes (the tension) and the way they combined with a trigger (the murder).'
      }
    },
    {
      phase: 'empire', kind: 'compounding-stairs', eyebrow: 'II · Competing for Empire',
      kc: 'KC-6.2.IV.B.i', title: 'Competing for empire made rivals.',
      footer: 'By 1914 only **Ethiopia** and **Liberia** in Africa were still independent.',
      template: {
        steps: [
          { label: 'Wanting', text: 'Land, raw materials and markets: rubber, cotton, copper and, more and more, **oil**.' },
          { label: 'Claiming', text: 'Seven European states claimed **almost all of Africa**.' },
          { label: 'Running out', text: 'Little was left to take without taking it **from a rival**.' },
          { label: 'Rivals', text: 'The great powers came to see each other as **rivals**.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Imperialism: one state ruling other lands and peoples',
          'What they wanted: land, raw materials, markets',
          'Africa: seven European claimants; Ethiopia and Liberia independent',
          'Germany united only in 1871; "a place in the sun" (1897)',
          'Unit 6 told how; here, what it did to the powers'
        ],
        land: [
          'By 1914 a handful of European states, with the United States and Japan, ruled empires that covered much of the world. Unit 6 told how. Here the question is what competing for empire did to the powers themselves.',
          'They wanted land, raw materials and markets: rubber, cotton, copper and, more and more, oil. In Africa seven European states (Britain, France, Germany, Belgium, Portugal, Italy and Spain) had claimed almost the whole continent; only Ethiopia and Liberia were still independent. There was little left to take without taking it from a rival.',
          'Germany had become one country only in 1871. It came late to empire, and in 1897 Bernhard von Bülow, then its foreign secretary, said Germany too demanded "a place in the sun." That is section II\'s point: competition made the great powers rivals. It did not start the war by itself.'
        ],
        ask: 'Once almost all the land is claimed, how can a latecomer get more?',
        listenFor: 'By taking it from a rival, or by forcing a rival to bargain. The next slide is what that looked like in Morocco.',
        avoid: 'Avoid "the Berlin Conference divided Africa on paper." It set rules for claiming land; most of the partition came by treaties and conquest after it.'
      }
    },
    {
      phase: 'morocco', kind: 'cine-lower', eyebrow: 'II · Competing for Empire · Morocco',
      kc: 'KC-6.2.IV.B.i', title: 'Twice near war over Morocco. Twice settled.',
      footer: 'Each crisis pushed **Britain and France** closer, and left Germany feeling **surrounded**.',
      template: {
        beats: [
          { label: '1905', text: 'The Kaiser lands at **Tangier** and backs Morocco\'s independence.' },
          { label: '1906', text: 'At a conference at Algeciras, **Britain backs France**.' },
          { label: '1 July 1911', key: true, text: 'A German gunboat, the **Panther**, anchors off **Agadir**.' },
          { label: 'November 1911', text: 'Germany takes French land in central Africa; **France takes Morocco**.' }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'An AI reconstruction of Agadir, July 1911, labeled',
          'The Moroccan Crises: 1905 to 1906 and 1911',
          'Germany tested France; Britain backed France both times',
          'Lloyd George warned Germany in public, July 1911',
          'Settled without war, but left the powers more suspicious'
        ],
        land: [
          'The picture is an AI reconstruction, not a photograph: the bay of Agadir, on Morocco\'s Atlantic coast, in July 1911, seen from the old hilltop town, with a small grey warship at anchor far out in the bay. The real Agadir of 1911 was smaller than the town drawn here. It is a scene, not evidence.',
          'Twice Germany challenged France over Morocco. In 1905 Kaiser Wilhelm II landed at Tangier and spoke up for Morocco\'s independence, a challenge to France\'s plans there. At a conference at Algeciras, in Spain, in 1906, Britain backed France.',
          'On 1 July 1911 a small German gunboat, the Panther, anchored off Agadir. Germany said it was protecting German interests; it wanted compensation for letting France take Morocco. In July a British minister, David Lloyd George, warned Germany in a public speech. In November Germany accepted a slice of the French Congo, in central Africa, and let France make Morocco a protectorate.',
          'War was avoided both times. But each crisis pushed Britain and France closer together and left Germany feeling surrounded. Competition for empire did not start the war; it taught the powers to distrust each other.'
        ],
        ask: 'Who came out of the Moroccan Crises closer together, and who came out feeling surrounded?',
        listenFor: 'Britain and France came out closer; Germany felt surrounded.',
        ap: 'Causation: a long-term cause that changed relationships, not a trigger.'
      }
    },
    {
      phase: 'naval', kind: 'split-diagonal', eyebrow: 'II · Competing for Empire · The Naval Race',
      kc: 'KC-6.2.IV.B.i', title: 'A race for power at sea.',
      footer: 'Britain stayed ahead, but now saw Germany as its **main rival**.',
      template: {
        date: '1906',
        before: { tag: 'Germany', title: 'Builds a battle fleet.', text: 'From 1898 Germany passed laws to build a fleet of battleships, to count as a world power.' },
        after: { tag: 'Britain', title: 'Builds more.', text: 'Britain, which depended on its navy for its islands and its empire, launched HMS **Dreadnought** and raced to build more.' }
      },
      notes: {
        minutes: 2,
        keys: [
          'Germany\'s Navy Laws, 1898 and 1900',
          'HMS Dreadnought, 1906: faster, all big guns',
          'Every older battleship suddenly out of date',
          'Britain stayed ahead; Germany became the main rival',
          'Inside "competition": power and trade at sea'
        ],
        land: [
          'From 1898 Germany passed laws to build a fleet of battleships. Its leaders wanted a navy that would make Germany count as a world power, beside its new colonies.',
          'Britain depended on its navy to protect its islands, its trade and its empire. In 1906 it launched HMS Dreadnought, a battleship faster than any before it, with a main battery of big guns only. It made every older battleship out of date, and both countries raced to build more ships like it.',
          'Britain stayed ahead, but it now saw Germany, not France or Russia, as its main rival. That is the naval race\'s place in the story: one more way competition turned the powers into rivals.',
          'Keep the numbers out of it. Counts of "dreadnoughts" by 1914 differ by source and by whether battlecruisers are counted, so the slide says only that Britain stayed ahead.'
        ],
        ask: 'Why would Britain see a German battle fleet as a bigger threat than a German army?',
        listenFor: 'Britain is an island with an empire overseas; it depended on its navy for food, trade and its colonies.'
      }
    },
    {
      phase: 'balkans', kind: 'cine-chain', eyebrow: 'III · Quarrels over Land · The Balkans',
      kc: 'KC-6.2.IV.B.i', title: 'A bigger Serbia, and an empire afraid.',
      footer: 'Inside Europe too: France had lost **Alsace-Lorraine** to Germany in **1871**.',
      template: {
        steps: [
          { label: '1878', text: 'Austria-Hungary takes over the running of **Bosnia**.' },
          { label: '1908 to 1909', text: 'It **annexes** Bosnia. Serbia is furious; in 1909 Russia backs down.' },
          { label: '1912 to 1913', text: 'The **Balkan Wars**: Serbia nearly doubles in size.' },
          { label: '1914', key: true, text: 'Austria-Hungary fears for its **survival**; Russia will not back down again.' }
        ],
        links: ['then', 'then', 'so']
      },
      notes: {
        minutes: 3,
        keys: [
          'An AI reconstruction of a new Balkan border, 1913, labeled',
          'Alsace-Lorraine: taken from France in 1871',
          'Bosnia: run from 1878, annexed 1908',
          'Serbia wanted Bosnia\'s South Slavs',
          'Balkan Wars: Ottomans lose almost all their European land',
          'Serbia nearly doubled; Austria-Hungary afraid'
        ],
        land: [
          'The picture is an AI reconstruction, not a photograph: a new border post in the Balkan hills in 1913, after the Balkan Wars moved the borders, with a peasant family and an ox cart waiting to cross. It is a scene, not evidence.',
          'Some quarrels over land were inside Europe. In 1871 Germany had taken Alsace-Lorraine, two border provinces, from France, and the French had not forgotten it. The hottest quarrel was in the Balkans, the mountainous southeast corner of Europe, where the Ottoman Empire had been losing land for a century (7.1).',
          'Austria-Hungary had run Bosnia since 1878, and in 1908 it annexed it, making it officially part of the empire. Serbia, next door, wanted Bosnia\'s South Slavs in a bigger Serbia and was furious. Russia, Serbia\'s protector, had to back down when Germany stood by Austria-Hungary.',
          'In the Balkan Wars of 1912 and 1913, Serbia and its neighbors took almost all of the Ottomans\' land in Europe, then fought each other over it. Serbia\'s territory nearly doubled. To Austria-Hungary, an empire of many peoples, a bigger and bolder Serbia looked like a danger to its own survival. And Russia did not want to back down a second time.'
        ],
        ask: 'Why would a bigger Serbia frighten Austria-Hungary, a much larger country?',
        listenFor: 'Austria-Hungary ruled many South Slavs; a strong Serbia could pull them away and break the empire apart.',
        ap: 'Causation: a regional conflict that raised the stakes for two great powers at once.'
      }
    },
    {
      phase: 'nearmisses', kind: 'near-misses', eyebrow: 'II and III · Close Calls',
      kc: 'KC-6.2.IV.B.i', title: 'Four crises were settled. The fifth was not.',
      template: {
        crises: [
          { date: '1905 to 1906', name: 'Morocco', text: 'The Kaiser lands at **Tangier** and backs Morocco\'s independence against France.', ended: 'A conference at Algeciras. **Britain backs France**.' },
          { date: '1908 to 1909', name: 'Bosnia', text: 'Austria-Hungary **annexes Bosnia**. Serbia is furious.', ended: 'Germany stands by Austria-Hungary, and **Russia backs down**.' },
          { date: '1911', name: 'Agadir', text: 'A German gunboat, the Panther, anchors off **Agadir**.', ended: 'Germany gets French land in Africa; **France takes Morocco**.' },
          { date: '1912 to 1913', name: 'Balkan Wars', text: 'Serbia and its neighbors take the **Ottomans\' land** in Europe.', ended: 'No great power joins the fighting. **Serbia nearly doubles**.' },
          { date: '1914', name: 'Sarajevo', text: 'The heir to Austria-Hungary\'s throne is **murdered**.', ended: 'With Germany\'s promise, Austria-Hungary **chooses war**.', outcome: 'war' }
        ],
        differenceLabel: 'What was different in 1914?',
        difference: 'Russia would not **back down** again, and Austria-Hungary would not let Serbia **grow** again.'
      },
      notes: {
        minutes: 2,
        keys: [
          'Four great-power crises in nine years, all settled',
          'Each settlement left someone humiliated',
          'Russia backed down in 1909; not again',
          'Austria-Hungary saw 1914 as its last chance with Serbia',
          'The same powers, the same quarrels, a different choice'
        ],
        land: [
          'Lay the five crises side by side. The first four (Morocco twice, Bosnia, the Balkan Wars) each brought the great powers close to war, and each was settled without a war among them.',
          'Each settlement left someone humiliated, and each made the next crisis more dangerous. Russia backed down over Bosnia in 1909 and its leaders resolved not to do it again. Austria-Hungary watched Serbia grow in 1912 and 1913 and saw the murder as its chance to deal with Serbia for good.',
          'So the question for 1914 is not "why was there a crisis?" Crises were normal. It is "why was this one not settled?" Sections IV to VI answer it.'
        ],
        ask: 'What was different about the crisis of 1914?',
        listenFor: 'Russia would not back down again; Austria-Hungary was determined to crush Serbia; and Germany promised its full support.',
        ap: 'Causation and continuity: the same tensions, building over a decade, until one crisis escalated.'
      }
    },
    {
      phase: 'pacts', kind: 'pact-web', eyebrow: 'IV · A Web of Promises',
      kc: 'KC-6.2.IV.B.i', title: 'Not every line was a promise to fight.',
      template: {
        blocs: { a: 'Triple Alliance', b: 'Triple Entente', n: 'Neither' },
        powers: [
          { id: 'gb', name: 'Britain', bloc: 'b', x: 12, y: 16 },
          { id: 'be', name: 'Belgium', bloc: 'n', note: 'neutral', x: 34, y: 46 },
          { id: 'fr', name: 'France', bloc: 'b', x: 20, y: 72 },
          { id: 'de', name: 'Germany', bloc: 'a', x: 56, y: 38 },
          { id: 'ah', name: 'Austria-Hungary', bloc: 'a', x: 67, y: 74 },
          { id: 'it', name: 'Italy', bloc: 'a', x: 40, y: 92 },
          { id: 'ru', name: 'Russia', bloc: 'b', x: 88, y: 34 },
          { id: 'rs', name: 'Serbia', bloc: 'n', note: 'not a great power', x: 88, y: 90 }
        ],
        links: [
          { from: 'de', to: 'ah', type: 'alliance', label: '1879' },
          { from: 'de', to: 'it', type: 'alliance', label: '1882' },
          { from: 'ah', to: 'it', type: 'alliance' },
          { from: 'fr', to: 'ru', type: 'alliance', label: '1894', dx: -92, dy: 30 },
          { from: 'gb', to: 'fr', type: 'understanding', label: '1904' },
          { from: 'gb', to: 'ru', type: 'understanding', label: '1907' },
          { from: 'gb', to: 'be', type: 'guarantee', label: '1839' },
          { from: 'ru', to: 'rs', type: 'protector' }
        ],
        flawsLabel: 'The flaws',
        flaws: [
          'It tied every local quarrel to **all of Europe**.',
          'Some terms were **secret**, so no one was sure what the other side would do.',
          'Britain\'s agreements were **not promises to fight**.',
          'Germany\'s plan to fight Russia was to strike France **through Belgium**.'
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'Triple Alliance: Germany and Austria-Hungary 1879, Italy 1882',
          'France and Russia allied, 1894',
          'Britain\'s understandings: France 1904, Russia 1907',
          'Entente = "understanding" in French',
          'Belgium\'s neutrality guaranteed in 1839',
          'Meant to deter; tied every quarrel to all of Europe'
        ],
        land: [
          'By 1914 the great powers had split into two groups. Germany and Austria-Hungary had been allies since 1879, and Italy joined them in 1882: the Triple Alliance. France and Russia became allies in 1894. Britain settled its old quarrels over colonies with France in 1904 and with Russia in 1907, and the three became known as the Triple Entente (entente is French for "understanding").',
          'Read the lines by what they promised. Solid lines are alliances, promises to fight. Dashed lines are Britain\'s understandings: no promise to fight at all. The dotted line is the 1839 treaty in which Britain, with other powers, guaranteed Belgium\'s neutrality. The thin line is Russia\'s backing of Serbia, with no treaty behind it.',
          'The alliances were meant to keep the peace by scaring rivals out of a war. Their flaws: they tied every local quarrel to the whole of Europe; some terms were secret, so no one was sure what the other side would do; Britain\'s agreements were not promises to fight, so Germany could hope Britain would stay out; and the war plans, next slide.'
        ],
        ask: 'Which line on the web was not a promise to fight, and why did that matter in July 1914?',
        listenFor: 'Britain\'s understandings with France and Russia. Germany could hope Britain would stay out, so it was less careful.',
        avoid: 'Avoid "the alliances made war automatic." Italy stayed out, and Britain had no treaty promising to fight for France: the invasion of Belgium carried a divided cabinet into war, though Britain\'s interest in not letting France be beaten mattered too.'
      }
    },
    {
      phase: 'warplan', kind: 'cause-chain', eyebrow: 'IV · A Web of Promises · The War Plan',
      kc: 'KC-6.2.IV.B.i', title: 'To fight Russia, strike France first.',
      footer: 'A war plan on a **timetable** left leaders little time to talk.',
      template: {
        steps: [
          { label: 'Two fronts', text: 'Germany\'s generals feared a war with **France and Russia** at once' },
          { label: 'France first', text: 'Their plan: beat France fast, **before** Russia\'s huge army was ready', key: true },
          { label: 'Through Belgium', text: 'The quickest road to Paris ran through **neutral Belgium**' },
          { label: 'No waiting', text: 'So once Russia **mobilized**, they believed they could not wait' }
        ],
        links: ['so', 'and', 'so']
      },
      notes: {
        minutes: 2,
        keys: [
          'Germany between France and Russia',
          'The plan: France first, then Russia',
          'Through Belgium, neutral since 1839',
          'Russia\'s mobilization treated as the start of war',
          'A plan with one road: any war with Russia meant war with France'
        ],
        land: [
          'Germany sat between France and Russia, allies since 1894. Its generals feared a war on two fronts at once. Their plan was to beat France quickly, before Russia\'s huge army, slow to gather across its vast country, was ready, and then turn east.',
          'The quickest road into France ran through neutral Belgium, whose neutrality Britain and the other powers, Prussia among them, had guaranteed in 1839.',
          'So the plan had one road. A war with Russia meant attacking France, through Belgium, at once. Once Russia began mobilization, calling up its soldiers and moving them toward its borders, Germany\'s generals believed they could not afford to wait. That is the flaw that turned a quarrel in the Balkans into a war in the west.'
        ],
        ask: 'Why would a war that began over Serbia lead German soldiers into Belgium?',
        listenFor: 'Russia backed Serbia; Germany\'s only plan for a war with Russia was to beat France first, and the road to France ran through Belgium.',
        ap: 'Causation: a plan made years earlier narrowed the choices in July 1914.'
      }
    },
    {
      phase: 'nationalism', kind: 'perspective-bands', eyebrow: 'V · Pride in the Nation',
      kc: 'KC-6.2.IV.B.i', title: 'One idea, three different dangers.',
      footer: '**Nationalism**: fierce loyalty to one\'s nation, or the wish for a nation of one\'s own.',
      template: {
        voices: [
          { name: 'Young Bosnia', label: 'It meant', priority: 'A nation of their own: Bosnia\'s **South Slavs** out of Austria-Hungary and united with the other South Slavs', responseLabel: 'So', response: 'Members of the Black Hand, a secret Serbian society, gave them **pistols and bombs**' },
          { name: 'Austria-Hungary', label: 'It meant', priority: 'A danger: an empire of Germans, Hungarians, Czechs, Poles, Croats, Serbs and more', responseLabel: 'So', response: 'If the South Slavs broke away, **others might follow**' },
          { name: 'The great powers', label: 'It meant', priority: 'Pride: newspapers that sneered at rival nations', responseLabel: 'So', response: 'Backing down looked like **weakness**, and could cost a great power its place' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Nationalism ran through all of it',
          'Young Bosnia: students; Princip was one',
          'The Black Hand: Serbian officers; armed them',
          'Austria-Hungary: nationalism could break the empire',
          'Great powers: pride, and fear of looking weak'
        ],
        land: [
          'Nationalism, fierce loyalty to and pride in one\'s nation, ran through all of it, and it meant different things to different people.',
          'In the Balkans it meant peoples who wanted a nation of their own. Gavrilo Princip belonged to Young Bosnia, a group of students who wanted Bosnia\'s South Slavs out of Austria-Hungary and united with Serbia and the other South Slavs. Members of a secret Serbian society called the Black Hand, including a Serbian army officer, gave Princip and his friends pistols and bombs. How much the Serbian government knew is still argued; say so if asked.',
          'To the rulers of Austria-Hungary that same nationalism was a threat. Their empire held Germans, Hungarians, Czechs, Poles, Croats, Serbs and many other peoples. If the South Slavs broke away, others might follow.',
          'Among the great powers, nationalism meant pride. Newspapers sneered at rival nations, and leaders believed that backing down in a crisis would make their country look weak and cost it its place as a great power.'
        ],
        ask: 'Whose nationalism threatened whom?',
        listenFor: 'South Slav nationalism threatened Austria-Hungary, an empire of many peoples; the great powers\' pride made each afraid to back down.',
        ap: 'Causation: one cause working differently on different actors.'
      }
    },
    {
      phase: 'pride', kind: 'cine-lower', eyebrow: 'V · Pride in the Nation · August 1914',
      kc: 'KC-6.2.IV.B.i', title: 'Pride, and fear of backing down.',
      footer: 'Some crowds cheered in the capitals. Many people met the news with **worry**.',
      template: {
        beats: [
          { label: 'Newspapers', text: 'Papers in every capital **sneered** at rival nations.' },
          { label: 'Leaders', text: 'Few were willing to be the one who **backed down**.' },
          { label: '1 August 1914', key: true, text: 'Notices of **mobilization** go up on walls across France.' },
          { label: 'The people', text: 'Some cheered; many **worried**. Millions of men reported.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'An AI reconstruction of a Paris street, August 1914, labeled',
          'The notice: France\'s general mobilization, 1 August',
          'Leaders feared looking weak',
          'Cheering crowds were real, and were not everyone',
          'Millions answered the call-up'
        ],
        land: [
          'The picture is an AI reconstruction, not a photograph: Parisians on a street in early August 1914, gathered around a printed notice just pasted on a wall, some talking eagerly and one woman looking worried. France ordered its general mobilization on 1 August; posters went up on walls across the country, and the first day of mobilization was 2 August. The Evidence Lab has a real copy of the poster.',
          'Nationalism worked from the top and from below. Leaders believed that backing down would make their country look weak; in July 1914, few were willing to be the one who backed down.',
          'Some crowds cheered in Berlin, Paris, London and St Petersburg, and those photographs are famous. Historians who have read the diaries, letters and local reports find that many people, in towns and in the countryside, met the news with worry and fear. Millions of men answered the call-up all the same.'
        ],
        ask: 'Did everyone welcome the war? What do historians find when they read diaries, letters and local reports?',
        listenFor: 'No. Some crowds cheered in the capitals, but many people met the news with worry. The picture sets the scene; the evidence is in the diaries and reports.',
        avoid: 'Avoid "Europe went to war cheering." It is one part of the picture, not all of it.'
      }
    },
    {
      phase: 'calendar', kind: 'calendar-month', eyebrow: 'VI · Five Weeks',
      kc: 'KC-6.2.IV.B.i', title: 'Three and a half quiet weeks, then twelve days.',
      template: {
        start: '1914-06-28', end: '1914-08-04',
        events: [
          { date: '1914-06-28', tone: 'spark', label: 'Murder in Sarajevo' },
          { date: '1914-07-05', tone: 'promise', label: 'The Kaiser promises support' },
          { date: '1914-07-06', tone: 'promise', label: 'Blank Check telegram' },
          { date: '1914-07-23', tone: 'decision', label: 'Ultimatum: 48 hours' },
          { date: '1914-07-25', tone: 'decision', label: 'Serbia\'s hedged reply' },
          { date: '1914-07-28', tone: 'war', label: 'War on Serbia' },
          { date: '1914-07-30', tone: 'decision', label: 'Russia mobilizes' },
          { date: '1914-08-01', tone: 'war', label: 'Germany: war on Russia' },
          { date: '1914-08-03', tone: 'war', label: 'Germany: war on France' },
          { date: '1914-08-04', tone: 'war', label: 'Belgium invaded; Britain at war' }
        ],
        note: 'Each step was a **decision**.'
      },
      notes: {
        minutes: 2,
        keys: [
          'The process (1.B) on a real calendar',
          '28 June to 23 July: Vienna and Berlin decide, in secret',
          '23 July to 4 August: twelve days',
          'Colors: spark, promise, decision, war',
          'Each square is a decision someone made'
        ],
        land: [
          'This is the process the suggested skill, 1.B, asks students to explain. Read the calendar first for its shape: three and a half quiet weeks, then twelve days in which Europe went from an ultimatum to a general war.',
          'The quiet weeks were not quiet in Vienna and Berlin. Austria-Hungary\'s leaders decided to punish Serbia, which they blamed for the murder, and first asked Germany. Germany gave its answer on 5 and 6 July, the Blank Check (next slide). Then Austria-Hungary took more than two weeks to prepare its demands.',
          'From 23 July the decisions came day after day. The colors sort them: the spark, the promise, decisions that raised the stakes, and declarations of war. Every square is a choice someone made, and each one set off the next.'
        ],
        ask: 'Where does the pace change, and why?',
        listenFor: 'On 23 July, with the ultimatum. Once Austria-Hungary had sent demands with a deadline, every other power had to decide quickly.',
        ap: 'Developments and Processes (1.B): a process is a sequence of steps, each causing the next.'
      }
    },
    {
      phase: 'blankcheck', kind: 'cine-quote', eyebrow: 'VI · Five Weeks · The Blank Check',
      kc: 'KC-6.2.IV.B.i', title: 'A promise with the amount left blank.',
      template: {
        quote: 'Finally, as far as concerns Serbia, His Majesty, of course, can not interfere in the dispute now going on between Austria-Hungary and that country ... The Emperor Franz Joseph may, however, rest assured that His Majesty will faithfully stand by Austria-Hungary, as is required by the obligations of his alliance and of his ancient friendship.',
        who: 'Theobald von Bethmann Hollweg, Germany\'s chancellor, to the German ambassador in Vienna',
        when: '6 July 1914 · English translation, 1924',
        question: 'What does Germany **leave to Vienna**, and what does it **promise**?'
      },
      notes: {
        minutes: 2,
        keys: [
          'An AI reconstruction of a telegraph room, labeled',
          'The telegram\'s own words, cut marked',
          'Berlin leaves the decision on Serbia to Vienna',
          'And promises to stand by it, and leaves the decision to Vienna',
          'Why historians call it a blank check'
        ],
        land: [
          'The picture is an AI reconstruction, not a photograph: a foreign ministry telegraph room at night in July 1914, clerks at telegraph keys and an official reading a telegram. Decisions in 1914 traveled by telegram. It is a scene, not evidence.',
          'The words are the telegram\'s own, from the English translation of the German documents published in 1924 (Outbreak of the World War: German Documents Collected by Karl Kautsky, No. 15). The cut is marked. Germany\'s chancellor, Theobald von Bethmann Hollweg, sent it on 6 July to the German ambassador in Vienna, confirming what the Kaiser had told Austria-Hungary\'s ambassador the day before.',
          'Read it in two halves. First: Serbia is Austria-Hungary\'s business, not Germany\'s. Second: Germany will "faithfully stand by" Austria-Hungary, as its alliance requires, without asking what Vienna plans. Historians call this the Blank Check, like a signed check with the amount left blank: Vienna could decide what to do about Serbia, knowing Germany would back it.',
          'Which cause is this? The web of promises: an alliance turned into backing for a decision the ally would make alone.'
        ],
        ask: 'What does this telegram leave to Vienna, and what does it promise?',
        listenFor: 'It leaves the decision about Serbia to Austria-Hungary, and promises that Germany will stand by Austria-Hungary and leaves the decision about Serbia to Vienna.',
        ap: 'Sourcing: a government\'s own telegram, written to an ally, meant to reassure.'
      }
    },
    {
      phase: 'telegrams', kind: 'telegram-stack', eyebrow: 'VI · Five Weeks · Decisions by Telegram',
      kc: 'KC-6.2.IV.B.i', title: 'Each message set off the next.',
      template: {
        messages: [
          { date: '23 July', from: 'Vienna', to: 'Belgrade', text: 'Ten demands and an answer in **48 hours**, including Austro-Hungarian officials in Serbia\'s investigation.', effect: 'Vienna\'s leaders **expected a refusal**.' },
          { date: '25 July', from: 'Belgrade', to: 'Vienna', key: true, text: 'A polite reply: some demands accepted, many with conditions; it **refuses** Austro-Hungarian officials in its investigation.', effect: 'Relations broken; **war on Serbia** on 28 July.' },
          { date: '30 July', from: 'St Petersburg', to: 'the army', text: 'Russia orders **general mobilization**: its whole army.', effect: 'Germany demands it stop, then declares **war on Russia**, 1 August.' },
          { date: '1 August', from: 'Paris', to: 'the army', text: 'France, Russia\'s ally, orders **general mobilization**.', effect: 'Germany\'s war plan meant attacking France first: **war on France**, 3 August.' },
          { date: '4 August', from: 'London', to: 'Berlin', text: 'Britain demands that Germany **respect Belgium\'s neutrality**, with an answer that night.', effect: 'No promise comes. **Britain is at war** with Germany.' }
        ],
        source: 'All five are summarized. The Blank Check, on the slide before, is quoted.'
      },
      notes: {
        minutes: 3,
        keys: [
          'Model 1.B: step, decision, cause',
          'Ultimatum: Vienna expected refusal (its aim)',
          'Serbia: a hedged reply',
          'Russia: general mobilization, 30 July',
          'Germany: war on Russia 1 August, France 3 August',
          'Belgium, 4 August: Britain in'
        ],
        land: [
          'Model the skill out loud, one slip at a time: say the step, the decision that made it, and which cause is at work. Then let students do the next one.',
          '23 July: Austria-Hungary sent Serbia an ultimatum with 48 hours to answer. Its leaders expected, and largely wanted, a refusal, so they would have a reason for war. (Cause: quarrels over land, and Austria-Hungary\'s fear of Serbian nationalism.) 25 July: Serbia\'s reply was polite and accepted some demands, many of them only with conditions, but it refused to let Austro-Hungarian officials take part in an investigation inside Serbia. Austria-Hungary broke off relations, and on 28 July declared war on Serbia.',
          '30 July: Russia, backing Serbia and unwilling to back down again, ordered its whole army to mobilize. (Causes: the web of promises and pride.) Germany demanded that Russia stop, and on 1 August declared war on Russia. France, Russia\'s ally, mobilized the same day. Germany\'s only war plan meant attacking France first, whatever France did, and on 3 August Germany declared war on France. (Cause: the web of promises, and the war plan.)',
          '4 August: German armies crossed into Belgium on their way to France. Britain, which had guaranteed Belgium\'s neutrality in 1839, demanded that Germany respect it. No promise came, and that night Britain declared war on Germany.',
          'The slips are summaries, and the slide says so; only the Blank Check is quoted.'
        ],
        ask: 'Pick one slip. What decision made it, and which cause is at work?',
        listenFor: 'For example: on 30 July Russia decided to mobilize its whole army to back Serbia; the causes at work are the web of promises (Russia as Serbia\'s protector) and pride (Russia would not back down again).',
        ap: 'Developments and Processes (1.B): name each step, link it to the next, and say what drove it.'
      }
    },
    {
      phase: 'italy', kind: 'decision-crossroads', eyebrow: 'VI · Five Weeks · Italy\'s Choice',
      kc: 'KC-6.2.IV.B.i', title: 'An ally that stayed out.',
      template: {
        context: 'Italy had been in the **Triple Alliance** with Germany and Austria-Hungary since 1882. By 28 July, Austria-Hungary had declared war on Serbia; no one had attacked it.',
        options: [
          { label: 'Option A', action: 'Join Germany and Austria-Hungary', tradeoff: 'Keep faith with its allies, against France and Britain, whose navies ruled the Mediterranean.' },
          { label: 'Option B', action: 'Stay neutral', tradeoff: 'Say the alliance was for **defense** only, and wait to see what each side would offer.' }
        ],
        question: 'Italy chose B, and in 1915 joined the **other side**. What does that show about the alliances?'
      },
      notes: {
        minutes: 1,
        keys: [
          'Italy: Triple Alliance since 1882',
          'Declared neutral in early August 1914',
          'The alliance was defensive; Austria-Hungary had attacked',
          'Joined the Entente in 1915',
          'The alliances did not decide alone'
        ],
        land: [
          'Not every promise held. Italy, Germany\'s ally since 1882, declared itself neutral in August 1914. It said the alliance was for defense only, and Austria-Hungary had attacked Serbia, not been attacked. In 1915 it joined the other side.',
          'That is the strongest evidence against the myth that the alliances made war automatic. Leaders made choices at every step. The alliances and the war plans made each choice harder to stop, but they did not choose for anyone.'
        ],
        ask: 'If the alliances were automatic, what should Italy have done? What does its choice show?',
        listenFor: 'It should have joined Germany. Its choice shows the alliances did not decide alone; leaders chose.',
        avoid: 'Avoid "the alliance system dragged everyone in." It made the war wider; it did not make it automatic.'
      }
    },
    {
      phase: 'world', kind: 'scale-ladder', eyebrow: 'VII · A World War',
      kc: 'KC-6.2.IV.B.i', title: 'Empires carried the war around the world.',
      footer: 'Imperialism built the tension; the **empires** spread the war.',
      template: {
        levels: [
          { label: 'Europe', change: '28 July to 4 August', connection: 'Every great power in Europe but **Italy** at war.' },
          { label: 'The empires', change: 'August and September', connection: '**India, Canada, Australia, New Zealand** and **South Africa** join Britain\'s war. Fighting in German **Togoland**.' },
          { label: 'Beyond Europe', change: '23 August and late October', connection: '**Japan** declares war; later takes Germany\'s base in China and north Pacific islands. The **Ottoman Empire**, Germany\'s secret ally, enters the war.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          '"Into global conflict": the KC\'s last words',
          'Britain declared war for its whole empire',
          'Togoland, West Africa, August 1914',
          'Japan at war with Germany, 23 August',
          'Ottomans enter the war, end of October',
          'Indian Army at Marseille, September'
        ],
        land: [
          'Because the great powers were empires, a European war became a world war almost at once. When Britain declared war, India, Canada, Australia, New Zealand and South Africa were at war too, because Britain spoke for them.',
          'In August British and French colonial troops invaded the German colony of Togoland in West Africa. Japan, Britain\'s ally, declared war on Germany on 23 August and took Germany\'s base in China and its islands in the north Pacific; Australia and New Zealand took the rest of Germany\'s Pacific colonies. At the end of October the Ottoman Empire, Germany\'s secret ally since 2 August, entered the war, and the war spread to the Middle East. In September soldiers of the Indian Army landed at Marseille, in southern France, to fight in Europe.',
          'This closes the loop on the Key Concept: sentence one (imperialist expansion) built the tension, and at the end the empires carry the war around the world.'
        ],
        ask: 'Why did a war that began over Serbia reach West Africa and the Pacific within weeks?',
        listenFor: 'The great powers were empires: their colonies, dominions and allies were drawn in with them.',
        avoid: 'Avoid "a European war." Name the empires.'
      }
    },
    {
      phase: 'left', kind: 'timeline', eyebrow: 'VII · A World War · What It Left',
      kc: 'Unit 7: Learning Objective B', title: 'The consequences belong to the next topics.',
      footer: 'And the peace itself helped cause the **next war** (Topic 7.6).',
      template: {
        range: [1914, 1925], tick: 1,
        events: [
          { year: 1916, label: '1914 to 1918', text: 'About 9 million soldiers killed (Topic 7.3)' },
          { year: 1918, label: '1917 to 1922', text: 'Four empires fall: Russian, German, Austro-Hungarian, Ottoman (Russian and Ottoman: Topic 7.1)' },
          { year: 1920, label: '1919 to 1920', text: 'Germany\'s colonies and Ottoman Arab lands become mandates (Topic 7.5)' },
          { year: 1923, label: '1920s', text: 'Europe comes out of the war deep in debt (Topic 7.4)' }
        ]
      },
      notes: {
        minutes: 1,
        keys: [
          'LO B says causes AND consequences',
          'Name them here; teach them later',
          '7.3 how it was fought; 7.1 empires fell',
          '7.5 mandates; 7.4 debt; 7.6 the next war',
          'One minute, no more'
        ],
        land: [
          'The learning objective asks for causes and consequences. The Key Concept names only causes, so the consequences are named here and taught in the topics that follow.',
          'About 9 million soldiers were killed (7.3 tells how the war was fought). Four empires fell: the Russian, German, Austro-Hungarian and Ottoman (7.1 told two of those stories). Germany\'s colonies were divided among the winners, including Britain, France, Japan and Britain\'s dominions, and Britain and France took the Ottomans\' Arab lands, as mandates (7.5). Europe came out of the war deep in debt (7.4). And the peace itself helped cause the next war (7.6).',
          'Keep it to a minute. This slide is a map of what comes next, not a lesson.'
        ],
        ask: 'Which of these consequences connects back to the causes you learned today?',
        listenFor: 'The empires: the war began in competition for empire and ended by breaking four empires and handing colonies to the winners.'
      }
    },
    {
      retelling: true, phase: 'retell', kind: 'fuse-and-powder', eyebrow: 'Put It Together · The Whole Topic',
      title: 'Which cause is at work in each step?',
      footer: 'Empires built the tension. Land, promises and pride lit it. **One murder, a world war.**',
      template: {
        kegs: [
          { name: 'Competing for empire', evidence: 'Morocco, 1905 and 1911; the naval race' },
          { name: 'Quarrels over land', evidence: 'Alsace-Lorraine; Bosnia, 1908; the Balkan Wars' },
          { name: 'A web of promises', evidence: 'Two groups of powers; a war plan through Belgium' },
          { name: 'Pride in the nation', evidence: 'Young Bosnia; leaders who would not back down' }
        ],
        fuse: {
          start: { date: '28 June', label: '**Murder** in Sarajevo', kegs: [4] },
          steps: [
            { date: '5 to 6 July', label: 'The **Blank Check**', kegs: [3] },
            { date: '23 July', label: 'The **ultimatum**', kegs: [2, 4] },
            { date: '28 July', label: 'War on **Serbia**', kegs: [2] },
            { date: '30 July', label: 'Russia **mobilizes**', kegs: [3, 4] },
            { date: '1 to 3 August', label: 'War on **Russia, France**', kegs: [3] },
            { date: '4 August', label: '**Belgium**; Britain in', kegs: [3] }
          ],
          end: { label: 'A world war', note: 'The empires bring in **Africa, Asia and the Pacific**.', kegs: [1] }
        }
      },
      notes: {
        minutes: 5,
        keys: [
          'Show it, hide it, redraw from memory',
          'Kegs: the four causes, one piece of evidence each',
          'Fuse: the five weeks, each step tagged by cause',
          'The metaphor is ours, not 1914\'s',
          'Correct the myths from this slide'
        ],
        land: [
          'This is the slide the lesson drives toward. Show it, then hide it and have students redraw the four kegs and the fuse from memory, numbering each step with the kegs it drew on.',
          'The kegs are the Key Concept: competing for empire (sentence one, the tension), and quarrels over land, the web of promises and pride in the nation (sentence two, the escalators). The fuse is the process, 1.B: each step a decision, each tagged with the causes at work. Students will argue about the numbers; that argument is the skill.',
          'The powder and the fuse is the course\'s metaphor, not the period\'s. Say so if asked, and do not tell students that Europeans in 1914 called the Balkans "the powder keg".',
          'Myths, corrected from this slide. "The alliances made the war automatic": Italy stayed out, and Britain came in over Belgium. "One murder caused the war": other rulers had been murdered without a war; the murder lit a fuse that was already laid. "MAIN is the list": the kegs are the CED\'s four, and they worked together. "Everyone cheered": some did, many worried. "A European war": the end of the fuse names Africa, Asia and the Pacific.'
        ],
        ask: 'Which keg do you think mattered most, and at which step can you see it?',
        listenFor: 'Any keg defended with a step. For example: the web of promises, because it turned a war on Serbia into war on Russia, France and Britain within a week.'
      }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Work Time · Modules 05, 06, 07, 10',
      title: 'Now you do the history.',
      footer: 'In this order. Checkpoint 2 not finished in class? It is homework.',
      template: {
        modules: [
          { code: 'Module 05', name: 'Skill Builder', note: 'Explain the process, step by step.', url: '../unit-7/lesson-7-2-causes-wwi.html#modules' },
          { code: 'Module 06', name: 'Checkpoint 1', note: 'On your own, no coach.', url: '../unit-7/lesson-7-2-causes-wwi.html#modules' },
          { code: 'Module 07', name: 'Evidence Lab', note: 'Two maps (one modern), a poster, two cartoons and an illustration, 1892 to 1914.', url: '../unit-7/lesson-7-2-causes-wwi.html#modules' },
          { code: 'Module 10', name: 'Checkpoint 2', note: 'Draft, work with Socrates, revise.', url: '../unit-7/lesson-7-2-causes-wwi.html#modules' }
        ]
      },
      notes: {
        minutes: 29,
        keys: [
          'All four required today, in order',
          'Skill Builder: explain a process (1.B)',
          'Checkpoint 1: no coach',
          'Evidence Lab: objects from 1892 to 1914, plus one modern map',
          'Checkpoint 2 unfinished = homework',
          'Early finishers: Primary Source or BeInTheRoom'
        ],
        land: [
          'Modules 05, 06, 07 and 10 are required today, with the First & 10 (the build\'s call, story draft open decision 2). Each button opens the lesson page.',
          'The Skill Builder (Module 05) teaches 1.B on an everyday process, then asks students to explain the escalation of July 1914 themselves: each step, linked to the next, with the cause at work.',
          'Checkpoint 1 (Module 06), with no coach, checks competition for empire: two specific examples, the powers in each, and how each made them rivals. Give feedback in the room.',
          'The Evidence Lab (Module 07) holds no AI pictures: a modern map of the alliances in 1914, Punch\'s "Rhodes Colossus" cartoon (1892), the Domenica del Corriere\'s illustration of the murder (1914), the French mobilization poster (1914), a German cartoon of 1914 and a map of the Balkans after 1913.',
          'Checkpoint 2 (Module 10) asks for the whole causal argument: the tension, the escalation, and how the four causes combined. Socrates is told the skill is Causation. The revised answer in the box is what goes to Canvas.',
          'Early finishers, optional: the Primary Source (Module 08), the Blank Check telegram, or the BeInTheRoom, The July Crisis Telegram.'
        ],
        ask: 'Does your answer name each step, link it to the next, and say which cause is at work?',
        listenFor: 'Skill Builder: at least three steps in order, each linked, each with a cause. Checkpoint 1: two specific examples of competition for empire, each with how it made rivals. Checkpoint 2: tension, escalation, and how they combined.'
      }
    },
    {
      phase: 'close', kind: 'frame-subtitle',
      title: 'Empires built the tension. Land, promises and pride lit it. One murder, a world war.',
      subtitle: 'Next: the powers expected a short war. How do you fight a war that uses up a whole society?',
      notes: {
        minutes: 2,
        keys: [
          'A modern map of the empires in 1898',
          'The empires that competed, then carried the war',
          'The sentence answers the objective\'s causes',
          'Hand off to 7.3: total war'
        ],
        land: [
          'The picture is a modern historical map, not an AI picture and not a document from the period: the world\'s empires and colonies in 1898, each power in its own color. Several borders changed by 1914 (France took Morocco, Italy took Libya, the Boer republics became part of British South Africa, and China\'s empire fell in 1912), but the empires on this map built the tension of section II, and in 1914 they carried the war around the world. It closes the story where the Key Concept\'s first sentence began.',
          'This sentence answers learning objective B\'s causes: competing for empire built the tension; quarrels over land, a web of promises and fierce national pride escalated it; and one murder in Sarajevo became a world war.',
          'Leave the 7.3 question open: the powers expected a short war. How do you fight a war that uses up a whole society? Do not answer it.'
        ],
        ask: 'What is the one-sentence answer to Topic 7.2?',
        listenFor: 'Competing for empire built the tension among the great powers; quarrels over land, a web of promises and fierce national pride escalated it, so one murder in Sarajevo became a world war.'
      }
    }
  ]
};
