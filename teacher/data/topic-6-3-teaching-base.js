/*
 * Topic 6.3 canonical Teaching OS source.
 * CED: Fall 2026 p. 118 (scripts/lib/ced-source/unit-6.js). Learning objective
 * C: explain how and why internal and external factors have influenced the
 * process of state building from 1750 to 1900. KC-5.3.III.D, KC-5.2.II.C,
 * KC-5.3.III.E. Reasoning process: Causation. Suggested skill: 2.C Sourcing
 * and Situation. Illustrative examples (optional, "not in any way ...
 * required"): Túpac Amaru II, Samory Touré, the Yaa Asantewaa War, 1857 in
 * India (direct resistance); the Balkans, the Sokoto Caliphate, the Cherokee
 * Nation, the Zulu Kingdom (new states); the Ghost Dance, the Xhosa
 * Cattle-Killing, the Mahdist wars (rebellions).
 * Story: docs/TOPIC-6-3-STORY-DRAFT.md, approval delegated to the independent
 * reviewer loop (Jeff's standing rule of 2026-10-12). First & 10 "Pushed from
 * Outside, Shaped from Inside" is written from the same story, and this deck
 * retells it.
 * Spine: pushed from outside, shaped from inside.
 * Wall version: Pushed from outside, shaped from inside. Fight, build,
 * believe, or claim the right to rule, and every one built or broke a state.
 * Retelling slide: the cause table (phase 'retell').
 *
 * Built in the lesson shape (docs/PRESENTATION-AUTHORING.md section 7), with
 * Topic 6.2 as the model: `outline` is the teaching outline the briefing
 * opens on; a road map before the First & 10 shows the same section headers;
 * every story slide's eyebrow names its section; no projected slide carries a
 * minute count; the myths live in `outline.watch` and the retelling notes;
 * one Work Time launch pad follows the retelling slide.
 *
 * 2.C is modeled on Wovoka's message (phase 'ghostdance'), because the Skill
 * Builder asks students to source the Cherokee Constitution themselves. The
 * slide gives the situation, audience, purpose and point of view and leaves
 * the limit to the room's talk: the limit is the Primary Source's second
 * question.
 *
 * Class dates: none on the schedule yet. Required modules (story draft call
 * 11): 02 First & 10, 05 Skill Builder, 06 Checkpoint 1, 07 Evidence Lab and
 * 10 Checkpoint 2; the Primary Source and the BeInTheRoom (the Golden Stool
 * Council) are optional. When the schedule lists 6.3, its modules must match
 * outline.required and the Work Time pad.
 *
 * Pictures: AI-generated historical reconstructions, each labeled on the
 * slide and never called evidence, plus the documents themselves as words on
 * the slide. Prompts and checks: docs/TOPIC-6-3-IMAGE-PROMPTS.md. Pictures
 * and credits: topic-6-3-presentation-assets.js.
 */
window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '6.3',
    minutes: 90,
    title: 'Indigenous Responses to State Expansion',
    subtitle: 'Pushed from outside, shaped from inside.',
    essentialQuestion: 'How and why did people push back against expanding empires, and how did their pushback build or break states?',
    apFocus: 'Causation, with Sourcing and Situation 2.C',
    endTarget: 'Students can explain the forms anti-imperial resistance took between 1750 and 1900, each with a specific example: direct resistance inside empires and against conquest (KC-5.2.II.C: Túpac Amaru II, 1857 in India, Samory Touré, Yaa Asantewaa, Adwa); new states built at the edges of empires (KC-5.2.II.C: the Sokoto Caliphate, the Zulu Kingdom, the Cherokee Nation); rebellions driven by discontent, some shaped by religious ideas (KC-5.3.III.E: the Xhosa Cattle-Killing, the Mahdist state, the Ghost Dance); and questions about who had the right to rule, with growing nationalism, feeding anticolonial movements (KC-5.3.III.D: the Indian National Congress, 1885). They can explain how an external factor and an internal factor together built, changed or broke a state (learning objective C), using three questions: what pushed from outside, what did people have inside, what did it build or break. And they can explain how a source\'s situation, audience or purpose limits what it can prove (2.C).'
  },

  priorities: {
    must: [
      'Answer the objective as Causation: two kinds of cause (external and internal) and one effect (what the response built or broke). Give students the three questions and use them on every case.',
      'Teach all three Key Concepts, each with specific examples: direct resistance inside empires and against conquest, and new states at the edges of empires (KC-5.2.II.C); rebellions, some shaped by religious ideas (KC-5.3.III.E); questions about who had the right to rule and growing nationalism (KC-5.3.III.D).',
      'Correct the two big myths: resistance was not hopeless (Adwa), and it was not all one thing (fight, build, believe, claim the right to rule).',
      'Land the spine with the cause table: pushed from outside, shaped from inside.'
    ],
    should: [
      'Model 2.C once on Wovoka\'s message: who wrote it down, for whom and why. Leave the limit for the room to say; students source the Cherokee Constitution themselves in the Skill Builder.',
      'Show that a failed rebellion can still change who governs (1857 and Crown rule in India).',
      'Correct the myths on the retelling slide: "resistance was hopeless"; "it was all one thing"; "the cartridges caused 1857"; "the Ghost Dance was a war dance"; "the Supreme Court saved the Cherokee."'
    ],
    could: [
      'Point students who want more depth to the deep reading, "What They Had Inside."',
      'Offer the Primary Source (Wovoka\'s message) or the BeInTheRoom, the Golden Stool Council, as early-finisher options.'
    ]
  },

  outline: {
    required: ['02 First & 10', '05 Skill Builder', '06 Checkpoint 1', '07 Evidence Lab', '10 Checkpoint 2'],
    sections: [
      { label: 'I', title: 'Fight inside the empire', kc: 'KC-5.2.II.C', points: [
        'Three questions: outside, inside, built or broke',
        'Andes, 1780: Túpac Amaru II takes an Inca name',
        'Outside: forced sales, mine labor, new taxes',
        'Executed in Cuzco, 1781',
        'India, 1857: Meerut, 10 May',
        'Outside: annexations (Awadh, 1856); the cartridge rumor',
        'Inside: soldiers, princes, the Mughal emperor',
        'Failed, and rebuilt the state: Crown rule from 1858'
      ] },
      { label: 'II', title: 'Fight the conquest', kc: 'KC-5.2.II.C', points: [
        'Samory Touré: a state, an army, rifles repaired and copied',
        'Fought France, 1882 to 1898',
        'Asante: Prempeh I exiled, 1896',
        'March 1900: the governor demands the Golden Stool',
        'Yaa Asantewaa leads the war; Asante annexed; the Stool never taken',
        'Adwa, 1 March 1896: Ethiopia defeats Italy and stays independent'
      ] },
      { label: 'III', title: 'Build a state', kc: 'KC-5.2.II.C', points: [
        'Sokoto Caliphate from 1804: religious reform, one of Africa\'s largest states',
        'Zulu Kingdom: Shaka, 1810s and 1820s; Isandlwana and defeat, 1879',
        'Cherokee: syllabary 1821, constitution 1827',
        'Worcester v. Georgia, 1832',
        'Removed anyway: the Trail of Tears, 1838 to 1839'
      ] },
      { label: 'IV', title: 'Believe', kc: 'KC-5.3.III.E', points: [
        'Xhosa, 1856 to 1857: the prophecy and the cattle-killing',
        'The movement broke the Xhosa states',
        'The Mahdi, 1881: Khartoum 1885; the Mahdist state to 1898',
        'The movement built a state',
        'The Ghost Dance, 1889 to 1890; Wounded Knee',
        'Model 2.C on Wovoka\'s message'
      ] },
      { label: 'V', title: 'Who has the right to rule?', kc: 'KC-5.3.III.D', points: [
        'Old answers: Inca descent, the Mughal emperor, God\'s authority',
        'A new answer: nationalism (the Balkan states, 5.2)',
        'Indian National Congress, Bombay, December 1885: 72 delegates',
        'Asked for representation, not independence',
        'Would lead the movement for independence'
      ] },
      { label: 'VI', title: 'Put it together', kc: 'Unit 6: Learning Objective C', points: [
        'Outside: taxes, annexations, armies, settlers, lost land',
        'Inside: leaders, armies, faith, writing, ideas about who should rule',
        'Most armed resistance was defeated, but pushback built and broke states',
        'Say it: outside, inside, built or broke, and why'
      ] }
    ],
    wrap: {
      title: 'Put it together',
      columns: ['Push from outside', 'What they had inside', 'Built or broke'],
      rows: [
        { label: 'Fight', cells: ['Forced sales and labor (Andes); kingdoms taken over (India); French and British armies; an Italian invasion', 'An Inca name; trained soldiers and the Mughal emperor; Samory\'s state and smiths; Ethiopia\'s central state and rifles', 'Crown rule in India from 1858; Asante made a colony but the Stool kept; Ethiopia stays independent'] },
        { label: 'Build', cells: ['Little at first for Sokoto and the Zulu (Britain came later, and broke the Zulu in 1879); settlers and the state of Georgia for the Cherokee', 'Religious reform; an army; a syllabary and leaders who knew American law', 'Sokoto and the Zulu kingdom built; the Cherokee state built and then removed'] },
        { label: 'Believe', cells: ['War, lost land, cattle disease; Egyptian rule; reservations', 'Prophets and religious hope', 'The Xhosa broken; the Mahdist state built; Wounded Knee'] },
        { label: 'Claim the right to rule', cells: ['Spanish officials; British laws and officials', 'Inca descent; a sense of an Indian nation', 'A new question: who should govern'] }
      ]
    },
    vocabulary: [
      { term: 'Resistance', def: 'Action people take to oppose a power that rules them or is trying to.' },
      { term: 'Sepoy', def: 'An Indian soldier in the army of the British East India Company.' },
      { term: 'Golden Stool', def: 'The sacred symbol of the Asante nation, believed to hold its soul.' },
      { term: 'Battle of Adwa', def: 'Ethiopia\'s victory over an invading Italian army, 1 March 1896.' },
      { term: 'Sokoto Caliphate', def: 'The Muslim state founded in what is now northern Nigeria after Usman dan Fodio\'s holy war began in 1804.' },
      { term: 'Syllabary', def: 'A set of written symbols that each stand for a syllable, like Sequoyah\'s for Cherokee (1821).' },
      { term: 'Cherokee Constitution', def: 'The 1827 constitution of the Cherokee Nation, which fixed its borders and set up its government.' },
      { term: 'Cattle-Killing Movement', def: 'The Xhosa movement of 1856 to 1857 that killed cattle and destroyed grain on a prophet\'s promise.' },
      { term: 'Mahdi', def: 'A redeemer many Muslims expected at the end of time; the title Muhammad Ahmad claimed in Sudan in 1881.' },
      { term: 'Ghost Dance', def: 'The religious movement taught by Wovoka from 1889, which promised the dead would return.' },
      { term: 'Nationalism', def: 'The idea that a people who share a language, history or homeland should govern themselves.' },
      { term: 'Indian National Congress', def: 'The national organization of Indians first held in Bombay in 1885.' }
    ],
    watch: [
      { myth: '"Resistance was hopeless."', fix: 'Ethiopia won at Adwa in 1896 and stayed independent, and many states held out for years.' },
      { myth: '"Resistance was all one thing."', fix: 'People fought, built states, turned to religious hope, and asked who had the right to rule.' },
      { myth: '"The cartridges caused 1857."', fix: 'The cartridge rumor was a trigger. Annexations and lost thrones were the deeper push.' },
      { myth: '"The Ghost Dance was a war dance."', fix: 'Wovoka\'s message says "You must not fight." U.S. officials saw a threat that the message does not show.' },
      { myth: '"The Supreme Court saved the Cherokee."', fix: 'It ruled for them in 1832; the United States removed them anyway, 1838 to 1839.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the objective\'s verb "explain how and why," the three Key Concepts, the myths.', students: 'Not projected.', slide: 1 },
    { id: 'beready', label: 'BeReady', range: '0-4', minutes: 4, teacher: 'Retrieve 6.2 and 5.2. Bridge: the maps were drawn over people already there.', students: 'Answer from memory.', slide: 2 },
    { id: 'question', label: 'The Question', range: '4-5', minutes: 1, teacher: 'Pose the topic question over the Asante council at Kumasi.', students: 'Predict one way people pushed back.', slide: 3 },
    { id: 'roadmap', label: 'Road Map', range: '5-6', minutes: 1, teacher: 'Show the six sections before the reading.', students: 'See where the story is going.', slide: 4 },
    { id: 'first10', label: 'First & 10', range: '6-18', minutes: 12, teacher: 'Module 02: students read "Pushed from Outside, Shaped from Inside" in class.', students: 'Three questions for each case.', slide: 5 },
    { id: 'questions', label: 'Three Questions', range: '18-19', minutes: 1, teacher: 'Outside, inside, built or broke.', students: 'Copy the three questions.', slide: 6 },
    { id: 'andes', label: 'The Andes, 1780', range: '19-22', minutes: 3, teacher: 'Túpac Amaru II.', students: 'What pushed from outside?', slide: 7 },
    { id: 'india', label: 'India, 1857', range: '22-25', minutes: 3, teacher: 'From annexation to Crown rule.', students: 'What did a failed rebellion change?', slide: 8 },
    { id: 'conquest', label: 'Fight the Conquest', range: '25-28', minutes: 3, teacher: 'Samory Touré beside the Asante.', students: 'What did each have inside?', slide: 9 },
    { id: 'adwa', label: 'Adwa', range: '28-30', minutes: 2, teacher: 'When resistance won.', students: 'Why could Ethiopia win?', slide: 10 },
    { id: 'build', label: 'Build a State', range: '30-33', minutes: 3, teacher: 'Sokoto, the Zulu kingdom, the Cherokee.', students: 'Which cause was mainly inside?', slide: 11 },
    { id: 'cherokee', label: 'A Constitution', range: '33-35', minutes: 2, teacher: 'Article I of the Cherokee Constitution.', students: 'Who was it written for?', slide: 12 },
    { id: 'believe', label: 'Believe', range: '35-38', minutes: 3, teacher: 'The Xhosa beside the Mahdi.', students: 'One broke, one built: why?', slide: 13 },
    { id: 'ghostdance', label: 'Read the Source', range: '38-41', minutes: 3, teacher: 'Model 2.C on Wovoka\'s message.', students: 'Say the limit.', slide: 14 },
    { id: 'rightrule', label: 'The Right to Rule', range: '41-43', minutes: 2, teacher: 'The Indian National Congress, 1885.', students: 'What did it ask for?', slide: 15 },
    { id: 'cause', label: 'Say the Cause', range: '43-45', minutes: 2, teacher: 'The causation sentence.', students: 'Fill the frame aloud.', slide: 16 },
    { id: 'retell', label: 'The Cause Table', range: '45-50', minutes: 5, teacher: 'Students redraw the table from memory; correct the myths here.', students: 'Retell the whole topic.', slide: 17 },
    { id: 'worktime', label: 'Work Time', range: '50-87', minutes: 37, teacher: 'Modules 05, 06, 07 and 10, in that order. Checkpoint 1 with no coach. Checkpoint 2 finishes at home if needed.', students: 'Skill Builder, Checkpoint 1, Evidence Lab, Checkpoint 2.', slide: 18 },
    { id: 'close', label: 'Landing Sentence', range: '87-89', minutes: 2, teacher: 'Land the answer and leave the 6.4 question open.', students: 'Say the topic in one sentence.', slide: 19 }
  ],

  quickLaunch: [
    { label: 'Student Lesson 6.3', url: '../unit-6/lesson-6-3-indigenous-responses-to-state-expansion.html' },
    { label: 'First & 10', url: '../unit-6/first-and-10-topic-6-3-indigenous-responses-to-state-expansion-capture.html' },
    { label: 'BeInTheRoom: The Golden Stool Council', url: '../beintheroom/unit-6/the-golden-stool-council.html' },
    { label: 'Deep Reading', url: '../unit-6/deep-reading-topic-6-3-indigenous-responses-to-state-expansion.html' }
  ],

  projection: {
    storageKey: 'behistorical-topic-6-3-slide',
    title: 'Topic 6.3 Presentation',
    file: 'present-topic-6-3.html'
  },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'Pushed from outside, shaped from inside. Fight, build, believe, or claim the right to rule, and every one built or broke a state.',
      subtitle: 'Causation, with Sourcing and Situation 2.C. One objective: explain how and why internal and external factors influenced state building. Three Key Concepts, four kinds of pushback, three questions for each.',
      notes: {
        minutes: 2,
        keys: [
          'Spine: pushed from outside, shaped from inside',
          'The verb: explain how and why (causation)',
          'Three questions for every case',
          'Three Key Concepts, four kinds of pushback',
          'Adwa: resistance could win',
          'Model 2.C on Wovoka; Skill Builder is the Cherokee',
          'Conquest is 6.2\'s; economies are 6.4\'s'
        ],
        land: [
          'CED p. 118. Learning objective C (Governance): explain how and why internal and external factors have influenced the process of state building from 1750 to 1900. KC-5.3.III.D (increasing questions about political authority and growing nationalism contributed to anticolonial movements), KC-5.2.II.C (anti-imperial resistance took various forms, including direct resistance within empires and the creation of new states on the peripheries), KC-5.3.III.E (increasing discontent with imperial rule led to rebellions, some of which were influenced by religious ideas).',
          'The CED\'s illustrative examples are optional; this lesson uses most of them: Túpac Amaru II, Samory Touré, the Yaa Asantewaa War and 1857 (direct resistance); the Sokoto Caliphate, the Cherokee Nation and the Zulu Kingdom, with the Balkans named as a bridge to 5.2 (new states); the Ghost Dance, the Xhosa Cattle-Killing and the Mahdist wars (rebellions). Adwa and the Indian National Congress are the build\'s choices and are in the claim ledger.',
          'The reasoning process is Causation. The objective names two kinds of cause (internal and external) and one effect (state building). The three questions (what pushed from outside, what did people have inside, what did it build or break) are those two causes and that effect.',
          'Owns: the three Key Concepts. Bridge only: the conquests themselves (6.2), told here from the side of the people conquered; the reasons given for empire (6.1); nationalism and the Balkan states (5.2), named in one sentence; Indian Removal (6.2), named as what happened to the Cherokee; the economies (6.4), the hand-off only.',
          'Myths, corrected on the retelling slide: "resistance was hopeless"; "resistance was all one thing"; "the cartridges caused 1857"; "the Ghost Dance was a war dance"; "the Supreme Court saved the Cherokee."',
          'The scenes are AI-generated historical reconstructions, labeled on every slide that shows one; they evoke a place and a moment and are never evidence. The evidence on the slides is the documents\' own words: the Cherokee Constitution, Wovoka\'s message and the 1885 Congress resolutions. No slide shows a massacre or a famine: Wounded Knee and the Xhosa deaths are told in words only.'
        ],
        ask: 'What is the one sentence I want every student to leave with?',
        listenFor: 'Empires pushed from outside, and what people had inside (leaders, armies, faith, writing, ideas about who should rule) shaped how they pushed back, by fighting, building states, believing or claiming the right to rule; every response built, changed or broke something: a state, a government or a people\'s independence.',
        avoid: 'Avoid retelling the conquests (6.2) or the export economies (6.4). Name them and move on.'
      }
    },
    {
      phase: 'beready', kind: 'beready-recall', eyebrow: 'BeReady · No Notes',
      title: 'Pull the last topics back from memory.',
      template: {
        questions: [
          { label: 'Topic 6.2', text: 'Name two of the five roads by which states took land between 1750 and 1900.' },
          { label: 'Topic 6.2', text: 'In 1858, who took over the government of India from the East India Company, and right after what?' },
          { label: 'Topic 5.2', text: 'What is nationalism?' }
        ],
        turn: 'Every one of those maps was drawn over people who were already there. Today: **what did they do?**'
      },
      notes: {
        minutes: 4,
        keys: [
          'Fast answers, no reteaching',
          '6.2: take over, Asia and Pacific, war and diplomacy, settlers, next door',
          '6.2: the British government, after the rebellion of 1857',
          '5.2: a people who share a language, history or homeland should govern themselves',
          'Bridge: the maps were drawn over people'
        ],
        land: [
          'No notes. Take fast answers and do not reteach.',
          'Accept: any two of a government taking over from a company or king, new powers in Asia and the Pacific, war and diplomacy in Africa, settler colonies, growing next door (6.2); the British government, the Crown, after the rebellion of 1857 (6.2); loyalty to a nation, a people who share a language, history or homeland, and the belief that they should govern themselves (5.2).',
          'Prompt 2 sets up section I: today tells 1857 from the rebels\' side. Prompt 3 sets up section V.',
          'The bridge is 6.2\'s hand-off: "Every one of those maps was drawn over people who were already there. What did they do?"'
        ],
        ask: 'If an empire is coming for your land, what are your choices?',
        listenFor: 'Fight, make a deal, build something stronger, pray, flee, wait: today\'s four kinds of pushback.',
        ap: 'Retrieval plus bridge: 6.2 compared how states took land; 6.3 explains how and why people pushed back.'
      }
    },
    {
      phase: 'question', kind: 'frame-subtitle',
      title: 'How and why did people push back against expanding empires, and how did their pushback build or break states?',
      subtitle: 'Kumasi, March 1900: a British governor has just demanded the Golden Stool.',
      notes: {
        minutes: 1,
        keys: [
          'AI reconstruction: Asante council, Kumasi',
          'The Golden Stool is not in the picture',
          'Asante believed it held the nation\'s soul',
          'Predict one way people pushed back'
        ],
        land: [
          'The picture is an AI-generated reconstruction, labeled on the slide, of Asante chiefs and elders in council at Kumasi. It evokes the moment; it is not evidence of what that council looked like, and no one in it is a portrait.',
          'The Golden Stool is not shown, on purpose: the Asante hid it, and the British never took it. The Asante believed it held the soul (sunsum) of the nation; no one sat on it.',
          'On 28 March 1900 the British governor, Frederic Hodgson, demanded the Stool at Kumasi. His words come to us through British accounts of 1900 and 1901, taken through an interpreter, and they differ, so do not quote them. The BeInTheRoom puts students in that council.'
        ],
        ask: 'Predict one way the Asante could answer the governor.',
        listenFor: 'Fight, hide the Stool, bargain, wait. Keep the predictions; section II says what happened.'
      }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Today\'s Road Map',
      title: 'Where we are going today.',
      template: {
        question: 'How and why did people push back against expanding empires, and how did their pushback build or break states?',
        stops: [
          { label: 'I', text: 'Fight inside the empire' },
          { label: 'II', text: 'Fight the conquest' },
          { label: 'III', text: 'Build a state' },
          { label: 'IV', text: 'Believe' },
          { label: 'V', text: 'Who has the right to rule?' },
          { label: 'VI', text: 'Put it together' },
          { label: '✓', text: 'Pushed from outside, shaped from inside', key: true }
        ],
        thenLabel: 'Then',
        then: 'Skill Builder · Checkpoint 1 · Evidence Lab · Checkpoint 2'
      },
      notes: {
        minutes: 1,
        keys: [
          'The whole day before the reading',
          'Four kinds of pushback, then the right to rule',
          'Same headers as the reading and your outline',
          'Each story slide names its section'
        ],
        land: [
          'Read the six headers aloud before the First & 10, so students know the story\'s shape before they meet its details. Every story slide\'s eyebrow names its section (I to VI).',
          'Sections I and II are direct resistance and III is new states (KC-5.2.II.C); IV is rebellions shaped by religious ideas (KC-5.3.III.E); V is questions of authority and nationalism (KC-5.3.III.D). Section VI answers the objective.'
        ],
        ask: 'Which kind of pushback do you expect worked best?',
        listenFor: 'Any reasoned guess; return to it at the cause table.'
      }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10',
      title: 'Read with three questions in mind.',
      subtitle: 'For each case: what pushed from outside, what did the people have inside, and what did it build or break?',
      action: { label: 'Open First & 10', url: '../unit-6/first-and-10-topic-6-3-indigenous-responses-to-state-expansion-capture.html' },
      notes: {
        minutes: 12,
        keys: [
          'Read "Pushed from Outside, Shaped from Inside" in class',
          'Three questions for each case',
          'Q1 and Q2 causation, Q3 sourcing',
          'Answers reach Canvas via Gather'
        ],
        land: [
          'Students read "Pushed from Outside, Shaped from Inside" in class. The slides that follow retell it with evidence, so they are retrieval, not a first telling.',
          'Circulate for students who mark, for each case, what pushed from outside, what the people had inside, and what the response built or broke.',
          'Questions 01 and 02 are causation (one fighting example; one response that built a state and one that broke the people who tried it); question 03 is Sourcing and Situation, on Wovoka\'s message. The answers reach Canvas through Gather All My Work.'
        ],
        ask: 'What did the reading say was the time a defending state won the war and kept its independence?',
        listenFor: 'Adwa, 1896: Ethiopia defeated Italy and stayed independent.'
      }
    },
    {
      phase: 'questions', kind: 'cine-mosaic', eyebrow: 'I · Fight Inside the Empire · How to Explain a Cause',
      kc: 'Unit 6: Learning Objective C', title: 'Three questions for every case.',
      footer: 'The push came from **outside**. What people **could** do came from **inside**. How it **ended** took both.',
      template: {
        tiles: [
          { label: 'I · Fight inside' }, { label: 'II · Fight the conquest' }, { label: 'III · Build a state' },
          { label: 'IV · Believe' }, { label: 'V · The right to rule' }
        ],
        lines: [
          { label: 'Outside', text: 'What **pushed from outside**: taxes, armies, settlers, lost land?' },
          { label: 'Inside', text: 'What did the people **have inside**: leaders, armies, faith, writing, ideas?' },
          { label: 'Result', key: true, text: 'What did it **build or break**?' }
        ]
      },
      notes: {
        minutes: 1,
        keys: [
          'Students copy the three questions',
          'Outside and inside are the two causes',
          'Built or broke is the effect',
          'Use them on every case today',
          'The scenes preview the sections'
        ],
        land: [
          'The objective names two kinds of cause, external and internal, and one effect, state building. These three questions are exactly those: what pushed from outside (external), what the people had inside (internal), and what their response built or broke (the effect on states).',
          'Have students copy them at the top of their notes. Return to them on every case, and on the cause table.',
          'The scenes are AI-generated reconstructions, one for each section the lesson visits. They are labeled on the slide; they help students picture each kind of pushback and are not evidence of what any of those days looked like.'
        ],
        ask: 'Why ask what people had inside, and not just what was done to them?',
        listenFor: 'Because people facing the same push answered differently, and what they had decided what they could do.',
        ap: 'Causation needs the causes named by kind; these are today\'s.'
      }
    },
    {
      phase: 'andes', kind: 'cine-lower', eyebrow: 'I · Fight Inside the Empire · 1',
      kc: 'KC-5.2.II.C', title: 'The Andes, 1780: a rising inside Spain\'s empire.',
      footer: 'He claimed an **Inca** name, and at first blamed the **officials**, not the king.',
      template: {
        beats: [
          { label: 'Who', text: 'José Gabriel Condorcanqui takes the name **Túpac Amaru II**.' },
          { label: 'Outside', text: 'Forced **sales** of goods, forced **mine labor**, new **taxes**.' },
          { label: 'Inside', text: 'A Native leader with **Inca ancestry**, and followers who shared the grievances.' },
          { label: 'Nov. 1780', text: 'His followers seize and **hang** a hated Spanish official.' },
          { label: '1781', key: true, text: 'The rising has **spread** across the southern Andes. He is captured and **executed** in Cuzco.' }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'Named for the last Inca, executed 1572',
          'Outside: forced sales, the mita, new taxes',
          'Inside: Inca ancestry, shared grievances',
          'Arriaga hanged, November 1780',
          'Executed in Cuzco, 1781',
          'At first: the officials, not the king'
        ],
        land: [
          'José Gabriel Condorcanqui was a local Native leader in the southern Andes of Peru who claimed descent from the last Inca ruler, Túpac Amaru, executed by the Spanish in 1572, and took his name. This is one of the CED\'s examples of direct resistance within an empire.',
          'Outside push: Spanish officials (corregidores) forced Native villages to buy goods at high prices (the reparto), men were sent to work in the mines (the mita labor draft), and new taxes under Spain\'s reforms made life harder.',
          'In November 1780 his followers seized the corregidor Antonio de Arriaga and hanged him. The rising spread across the southern Andes. In 1781 Spanish forces captured Túpac Amaru II and executed him in Cuzco; relatives kept the rebellion going into 1782 and 1783.',
          'At first he proclaimed that he acted against bad officials, in the king\'s name; later statements went further. Say "at first," not "he stayed loyal."',
          'The scene is an AI-generated reconstruction, labeled on the slide, of a crowd in the highlands in 1780. It evokes the rising; the rider is not a portrait of Túpac Amaru II.'
        ],
        ask: 'What pushed from outside, and what did Túpac Amaru II have inside?',
        listenFor: 'Outside: forced sales, mine labor, taxes. Inside: an Inca name that gave him authority, and followers who shared the grievances.',
        ap: 'His claim to an Inca name is also section V\'s question: who has the right to rule?'
      }
    },
    {
      phase: 'india', kind: 'cine-chain', eyebrow: 'I · Fight Inside the Empire · 2',
      kc: 'KC-5.2.II.C', title: 'India, 1857: a rebellion that failed and still changed who governed.',
      footer: 'The cartridge rumor was a **trigger**. The push had been building for years.',
      template: {
        steps: [
          { label: 'Push', text: 'The Company takes over Indian kingdoms, such as **Awadh** in 1856.' },
          { label: 'Trigger', text: 'A rumor: new rifle cartridges greased with **cow and pig fat**.' },
          { label: '10 May 1857', text: 'Sepoys rise at **Meerut** and march to Delhi.' },
          { label: 'Inside', text: 'Soldiers and princes turn to the **Mughal emperor**, Bahadur Shah II.' },
          { label: '1858', key: true, text: 'Crushed. Parliament ends Company rule: **the British government** rules India.' }
        ],
        links: ['then', 'so', 'and', 'but']
      },
      notes: {
        minutes: 3,
        keys: [
          'Awadh annexed, 1856',
          'Cartridge rumor: offensive to Hindus and Muslims',
          'Meerut, 10 May 1857',
          'Bahadur Shah II proclaimed at Delhi',
          'Crushed by 1858',
          'Result: Crown rule (6.2\'s Road 1)'
        ],
        land: [
          'Outside push: the East India Company had been taking over Indian kingdoms. It annexed Awadh in 1856, saying it was misruled. Princes lost their thrones, and soldiers whose families came from those lands lost standing.',
          'The trigger: a rumor spread that the cartridges for the new Enfield rifle were greased with cow and pig fat, an insult to Hindu and Muslim soldiers alike. Say "a rumor"; the slide does not claim the grease was used.',
          'On 10 May 1857 sepoys, Indian soldiers of the Company\'s army, rose at Meerut, killed British officers and marched to Delhi, where on 11 May the rebels proclaimed the aged Mughal emperor, Bahadur Shah II, their leader. Inside: trained soldiers, princes who had lost their thrones, and an old symbol of who should rule.',
          'The British crushed the rising by 1858; Bahadur Shah II was exiled to Rangoon. Parliament ended Company rule with the Government of India Act of 1858, and the British government ruled India directly. That is Topic 6.2\'s first road, seen from the other side.',
          'The KC: discontent with imperial rule led to rebellion (KC-5.3.III.E); it is also one of the CED\'s examples of direct resistance (KC-5.2.II.C).',
          'The scene is an AI-generated reconstruction, labeled on the slide, of sepoys on the parade ground at Meerut on the evening of the rising. It evokes the moment; it is not evidence of what that evening looked like.'
        ],
        ask: 'The rebellion failed. What did it change anyway?',
        listenFor: 'Who governed India: the Company\'s rule ended and the British government ruled directly.',
        avoid: 'Avoid "the cartridges caused 1857." They were the trigger; the annexations and lost thrones were the push. Avoid calling it "the first war of independence" as a fact: that is a later name and an argument about its meaning.'
      }
    },
    {
      phase: 'conquest', kind: 'cine-mirror', eyebrow: 'II · Fight the Conquest',
      kc: 'KC-5.2.II.C', title: 'Two fights against conquest in West Africa.',
      footer: 'Both lost the war. Ask what each **had inside** that let it fight at all.',
      template: {
        left: { name: 'Samory Touré, 1882 to 1898' },
        right: { name: 'The Asante, 1900' },
        rows: [
          { label: 'Outside', left: '**French** armies advancing inland from Senegal', right: 'Britain exiles the king, **Prempeh I** (1896), then demands the **Golden Stool** (March 1900)' },
          { label: 'Inside', left: 'A large Muslim **state** that could tax and feed an army; rifles bought, **repaired and copied** by his smiths', right: 'The **Golden Stool**, believed to hold the nation\'s soul; **Yaa Asantewaa**, queen mother of Ejisu, leads the war' },
          { label: 'Result', left: 'Fights for **sixteen years**; captured, 1898', right: 'Asante made a **British colony**; Yaa Asantewaa exiled. The Stool is **never taken**' }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'Samory: state, army, rifles, smiths',
          'Fought France 1882 to 1898',
          'Asante: Prempeh I exiled 1896',
          'Golden Stool demanded, 28 March 1900',
          'Yaa Asantewaa leads; exiled to the Seychelles',
          'Lost the war, kept the Stool'
        ],
        land: [
          'Samory Touré built a large Muslim state in the West African savanna, with an army that could move, be fed and be paid from taxes. He bought modern rifles, and his blacksmiths repaired them and copied parts. He fought French armies from 1882 until he was captured on 29 September 1898; he died in exile in Gabon in 1900. This is a CED example. Topic 6.2 told the French side; this is his.',
          'In the Asante kingdom (in today\'s Ghana), Britain had already sent the king, Prempeh I, into exile in 1896. On 28 March 1900, at Kumasi, the governor demanded the Golden Stool, the sacred symbol of the nation, which the Asante believed held the nation\'s soul. Yaa Asantewaa, the queen mother of Ejisu, led the war that followed, the War of the Golden Stool, a CED example.',
          'Britain won, exiled Yaa Asantewaa to the Seychelles, where she died in 1921, and in 1902 made Asante a separate colony, ruled through the governor of the Gold Coast. The British never took the Golden Stool.',
          'Both pictures are AI-generated reconstructions, labeled on the slide: West African smiths at a forge in Samory\'s time (it shows ironworking; the rifles are in the words), and the Asante council at Kumasi. They evoke the two fights; neither is evidence of a real day or a portrait of anyone.'
        ],
        ask: 'Samory fought for sixteen years. What did he have inside that made that possible?',
        listenFor: 'A state that could tax and feed an army, and rifles he could keep working.',
        ap: 'Keep the "which mattered more" talk out loud and off the slide: it is Checkpoint 2\'s last step.'
      }
    },
    {
      phase: 'adwa', kind: 'cine-handover', eyebrow: 'II · Fight the Conquest · When It Won',
      kc: 'KC-5.2.II.C', title: 'Adwa, 1896: the fighters won.',
      template: {
        from: { tag: 'Before', name: 'An Italian invasion', text: 'Italy, already holding the Red Sea coast, invades **Ethiopia**.' },
        act: { date: '1 March 1896', text: 'At **Adwa**, Emperor **Menelik II**\'s army defeats the Italian army.' },
        to: { tag: 'After · October 1896', name: 'Ethiopia stays independent', text: 'Italy **recognizes** Ethiopia\'s independence.' },
        provesLabel: 'What it shows',
        proves: 'Resistance was **not hopeless**. Ethiopia had a strong central state that had bought modern rifles for years.'
      },
      notes: {
        minutes: 2,
        keys: [
          'Adwa, 1 March 1896',
          'Menelik II defeats Italy',
          'Treaty, October 1896: independence recognized',
          'Inside: a central state, modern rifles and artillery',
          'Myth: "resistance was hopeless"'
        ],
        land: [
          'On 1 March 1896, at Adwa in northern Ethiopia, the army of Emperor Menelik II defeated an invading Italian army. Later that year, in the Treaty of Addis Ababa (October 1896), Italy recognized Ethiopia\'s independence. Sources give different days in October, so say "later that year."',
          'Inside: Menelik had expanded and centralized his empire and for years had bought large numbers of modern rifles and artillery, chiefly from France and, earlier, from Italy itself; Russia sent a mission and some arms.',
          'In 6.2, by 1914 only Ethiopia and Liberia were still independent in Africa. This is why Ethiopia was one of them.',
          'The scene is an AI-generated reconstruction, labeled on the slide, of Ethiopian soldiers in the mountains near Adwa. It evokes the battle; it is not evidence of what that morning looked like.'
        ],
        ask: 'Why could Ethiopia win when Samory and the Asante could not?',
        listenFor: 'What Ethiopia had inside: a strong central state with a large army and modern weapons.',
        avoid: 'Avoid a casualty count; the slide does not need one.'
      }
    },
    {
      phase: 'build', kind: 'cine-trio', eyebrow: 'III · Build a State',
      kc: 'KC-5.2.II.C', title: 'Some people answered by building states.',
      footer: 'Building a state did **not always protect** it from a stronger one.',
      template: {
        claimLabel: 'New states at the edges',
        claim: 'They built new states, or new kinds of states, at the **edges** of empires.',
        panels: [
          { label: 'Sokoto Caliphate', note: 'Northern Nigeria, from 1804', items: ['Usman dan Fodio\'s holy war', 'Reform of Islam, scholars, laws', 'One of Africa\'s largest states; Britain conquered it, 1903'] },
          { label: 'Zulu Kingdom', note: 'Southern Africa', items: ['Shaka, 1810s and 1820s', 'Built around an army', 'Isandlwana, January 1879', 'Defeated and broken up, July 1879'] },
          { label: 'Cherokee Nation', note: 'Georgia and its neighbors', items: ['Syllabary, 1821', 'Constitution, 1827', 'Supreme Court, 1832', 'Removed, 1838 to 1839'] }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'Sokoto 1804: the cause mainly inside',
          'One of the largest, never "the largest"',
          'Zulu: Shaka, an army; Isandlwana 22 Jan. 1879',
          'Ulundi, 4 July 1879: kingdom broken up',
          'Cherokee: the push from outside, settlers and Georgia',
          'Three CED examples'
        ],
        land: [
          'Usman dan Fodio, a Muslim scholar and preacher, began a holy war against the Hausa kings in 1804 and founded the Sokoto Caliphate in what is now northern Nigeria. It became one of the largest states in 19th-century Africa ("one of," never "the largest"); Britain conquered it in 1903. The main cause was inside: a movement to reform Islam, with its own scholars and laws.',
          'Shaka built the Zulu Kingdom in the 1810s and 1820s around a powerful army. On 22 January 1879 the Zulu destroyed a British force at Isandlwana; Britain won at Ulundi on 4 July 1879, exiled the king, Cetshwayo, and broke the kingdom into thirteen chiefdoms.',
          'The Cherokee Nation faced settlers and the state of Georgia pushing onto its land: the cause was outside. The next slide shows what they built.',
          'The KC\'s phrase is "the creation of new states on the peripheries." The CED\'s examples are these three and the Balkans, which section V names.',
          'The three pictures are AI-generated reconstructions, labeled on the slide. They evoke each state; none is evidence of a real place or day.'
        ],
        ask: 'Which of these three was built mainly from inside, and which mainly in answer to a push from outside?',
        listenFor: 'Sokoto mainly from inside (religious reform); the Cherokee mainly in answer to an outside push (the demand for their land).'
      }
    },
    {
      phase: 'cherokee', kind: 'cine-quote', eyebrow: 'III · Build a State · The Cherokee',
      kc: 'KC-5.2.II.C', title: 'A written state, built to keep the land.',
      template: {
        quote: 'THE BOUNDARIES of this nation ... shall forever hereafter remain unalterably the same.',
        who: 'Constitution of the Cherokee Nation, Article I',
        when: 'Written at New Echota, July 1827; printed in the Cherokee Phoenix, 1828',
        question: 'In 1832 the Supreme Court ruled that Georgia\'s laws had no force there. The United States **removed them anyway**, 1838 to 1839.'
      },
      notes: {
        minutes: 2,
        keys: [
          'Sequoyah\'s syllabary, 1821',
          'Constitution, July 1827',
          'Preamble echoes the U.S. Constitution',
          'Article I: the borders "unalterably the same"',
          'Worcester v. Georgia, 1832',
          'Trail of Tears, 1838 to 1839: thousands died'
        ],
        land: [
          'Outside push: settlers and the state of Georgia wanted Cherokee land. Inside: a way of writing Cherokee (Sequoyah completed his syllabary in 1821), and leaders who knew American law.',
          'In July 1827 a convention at New Echota wrote a constitution; the Cherokee Phoenix printed it in English and Cherokee in installments, from its first issue on 21 February 1828 to 6 March 1828. The preamble echoes the U.S. Constitution ("in order to establish justice, ensure tranquility, promote our common welfare"). Article I fixes the borders guaranteed by treaties with the United States, which "shall forever hereafter remain unalterably the same."',
          'In 1832, in Worcester v. Georgia, the Supreme Court ruled that the Cherokee Nation was "a distinct community ... in which the laws of Georgia can have no force." The United States removed the Cherokee anyway, in 1838 and 1839, on the Trail of Tears; thousands died (estimates differ, so give no number). Indian Removal was 6.2\'s Road 5.',
          'The background is an AI-generated reconstruction, labeled on the slide, of a print shop at New Echota. The words on the slide are the evidence; the picture is not.',
          'Students source this constitution themselves in the Skill Builder (2.C). Do not model it here: ask who it was written for, and stop.'
        ],
        ask: 'Why write a constitution that sounds like the United States\' own?',
        listenFor: 'So the United States would recognize the Cherokee as a nation with borders and a government; the Skill Builder takes it further.',
        avoid: 'Avoid "the Supreme Court saved the Cherokee." It ruled for them; the removal happened anyway.'
      }
    },
    {
      phase: 'believe', kind: 'cine-mirror', eyebrow: 'IV · Believe',
      kc: 'KC-5.3.III.E', title: 'Religious hope: one movement broke a people, one built a state.',
      footer: 'Some rebellions were **shaped by religious ideas**: a promise that faith would undo the conquest.',
      template: {
        left: { name: 'The Xhosa, 1856 to 1857' },
        right: { name: 'The Mahdi, Sudan, 1881 to 1898' },
        rows: [
          { label: 'Outside', left: 'Wars, **lost land**, a cattle disease', right: '**Egyptian** rule over Sudan' },
          { label: 'The hope', left: '**Nongqawuse**: kill the cattle, and the dead will rise and the British will be swept into the sea', right: '**Muhammad Ahmad** declares he is the **Mahdi**, the redeemer many Muslims expected' },
          { label: 'Result', left: 'The dead did not rise. **Tens of thousands starved**; the colony took the land', right: 'Takes **Khartoum**, 1885; a **Mahdist state** until 1898' }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'Xhosa: lungsickness from 1854',
          'Nongqawuse, 1856: the prophecy',
          'Hundreds of thousands of cattle killed',
          'Tens of thousands starved; land taken',
          'Mahdi, 1881; Khartoum, January 1885',
          'Mahdist state to Omdurman, 1898'
        ],
        land: [
          'In southern Africa, after decades of wars and lost land, and with a cattle disease (lungsickness) killing Xhosa cattle since 1854, a young woman named Nongqawuse said in 1856 that the ancestors had told her: if the people killed their cattle and destroyed their grain, the dead would rise and the British would be swept into the sea. Many believed. In 1856 and 1857 hundreds of thousands of cattle were killed.',
          'The dead did not rise. Tens of thousands of Xhosa starved, tens of thousands more left to work in the Cape Colony, and the colony took much of their land. The movement broke the Xhosa states it was meant to save. Give no single death toll: the estimates differ.',
          'In Sudan, Muhammad Ahmad declared in 1881 that he was the Mahdi, a redeemer many Muslims (not all) expected at the end of time, and led a rebellion against Egyptian rule. His army took Khartoum on 26 January 1885; he died that June, and his successor, the Khalifa, ruled the Mahdist state until a British and Egyptian army destroyed it at Omdurman on 2 September 1898. This movement built a state.',
          'Both are CED examples of rebellions influenced by religious ideas (KC-5.3.III.E).',
          'Both pictures are AI-generated reconstructions, labeled on the slide. The Xhosa scene shows cattle being driven out, not killed: no projected slide shows the famine.'
        ],
        ask: 'Both movements were driven by religious hope. Why did one build a state and the other break one?',
        listenFor: 'Any reasoned answer: the Mahdi\'s hope came with an army and a war to win; the Xhosa\'s hope asked people to destroy the food they lived on. Keep it in the room\'s talk: it is First & 10 question 02.'
      }
    },
    {
      phase: 'ghostdance', kind: 'source-hipp', eyebrow: 'IV · Believe · Read the Source (2.C)',
      kc: 'KC-5.3.III.E', title: 'The Ghost Dance: who wrote this down, for whom, and why?',
      footer: 'Who wrote it down, for whom and why **changes what the source can prove**.',
      template: {
        quote: 'You must not hurt anybody or do harm to anyone. You must not fight. ... Do not tell the white people about this.',
        attribution: { author: 'Wovoka\'s message, written down by Casper Edson (Arapaho), 1891', work: 'James Mooney\'s standard-English version', year: '1896' },
        situation: 'Lakota on **smaller reservations** took up the dance. In 1890 soldiers killed about 250 to 300 Lakota at **Wounded Knee**.',
        audience: 'Believers first. Then a delegate gave it to **Mooney**, a researcher for the U.S. government.',
        purpose: 'The delegates wanted the whites to know the religion was "all good and contained **nothing bad or hostile**."',
        pov: 'A **prophet\'s** teaching, in a believer\'s English, printed in the researcher\'s **own English wording**.'
      },
      notes: {
        minutes: 3,
        keys: [
          'Wovoka\'s vision, 1889: the dead return',
          'Lakota on smaller reservations, 1889',
          'Officials saw a threat',
          'Wounded Knee, 29 Dec. 1890: about 250 to 300 killed',
          'Black Short Nose gave the letter to Mooney, early 1892',
          'Someone tried to erase "Do not tell"',
          'Say the limit out loud; keep it off the slide'
        ],
        land: [
          'Wovoka, a Paiute prophet in Nevada (he also used the name Jack Wilson), taught after a vision at the eclipse of 1 January 1889 that if people danced the Ghost Dance, the dead would return and the old world would be renewed. Lakota people, forced onto smaller reservations by the agreement of 1889, took up the dance. U.S. officials saw a threat.',
          'On 29 December 1890, soldiers killed about 250 to 300 Lakota men, women and children at Wounded Knee; about 25 soldiers were killed in the fight, and more died of their wounds later. The two official counts were 128 and 146, which Mooney called "evidently too low"; other reports ran from about 200 to about 300, and Mooney himself judged the number "probably very nearly 300." Students read those counts in the Evidence Lab. No picture of Wounded Knee is shown.',
          'The source: in August 1891 Cheyenne and Arapaho delegates visited Wovoka, and the Arapaho Casper Edson wrote his message down in English. A Cheyenne delegate, Black Short Nose, gave it in early 1892 to James Mooney, a researcher for the U.S. government, so that the whites would know the religion "was all good and contained nothing bad or hostile." Mooney printed it in 1896 with his own "free rendering" into standard English, which is what the slide quotes.',
          'On the back of the paper was a second copy, in better English, dictated by Black Short Nose to his daughter. Mooney adds that these letters "were not intended to be seen by a white man," and that Black Short Nose\'s daughter had tried to erase the clause about not telling white people.',
          'Model the four cards aloud, then ask for the limit. Do not put the limit on the slide or say it first: it is the Primary Source\'s second question, and the First & 10\'s third.'
        ],
        ask: 'So what can this message prove about the Ghost Dance, and what can it not?',
        listenFor: 'It can show what Wovoka told these believers (do not fight, the dead will return). Because it was handed over to show the religion was peaceful, and someone tried to hide a line, it cannot by itself prove what every dancer believed or did.',
        ap: 'This is 2.C: a source\'s situation, audience or purpose limits what it can be used to prove. Students do the same with the Cherokee Constitution in the Skill Builder.',
        avoid: 'Avoid "the Ghost Dance was a war dance." The message says "You must not fight."'
      }
    },
    {
      phase: 'rightrule', kind: 'story-scene', eyebrow: 'V · Who Has the Right to Rule?',
      kc: 'KC-5.3.III.D', title: 'A new answer: a nation.',
      footer: 'It asked for a **share** of power, not independence. In the next century it would lead the movement for **independence**.',
      template: {
        caption: 'Bombay, December 1885',
        steps: [
          { label: 'Old answers', text: 'An **Inca** name; the **Mughal** emperor; the **Mahdi**\'s claim to God\'s authority.' },
          { label: 'New answer', text: '**Nationalism**: a people should govern themselves (the Balkan states, Topic 5.2).' },
          { label: 'Bombay', text: '**72 delegates** meet as the **Indian National Congress**, December 1885.' },
          { label: 'Asked', key: true, text: 'Indians "**adequately represented**" on a commission, and **elected** members on the councils.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Old answers: descent, emperor, God',
          'New answer: nationalism',
          'Balkans broke from the Ottomans (5.2)',
          'Congress, Bombay, 28 to 31 Dec. 1885',
          '72 delegates; Resolutions I and III',
          'Not independence, yet'
        ],
        land: [
          'Under every case ran a question: who had the right to rule? Túpac Amaru II claimed Inca descent; the rebels of 1857 turned to the Mughal emperor; the Mahdi claimed God\'s authority.',
          'By the late 1800s a newer answer was growing: nationalism, the idea that a people who share a language, history or homeland should govern themselves. The Balkan states had already broken away from the Ottoman Empire this way (Topic 5.2; the CED names the Balkans among the new states).',
          'From 28 to 31 December 1885, 72 delegates met in Bombay as the first Indian National Congress, with W. C. Bonnerjee presiding. Resolution I asked that the promised inquiry into the Indian administration go to a Royal Commission, "the people of India being adequately represented thereon." Resolution III asked for "the reform and expansion" of the legislative councils "by the admission of a considerable proportion of elected members." No resolution asked for independence.',
          'It was a national organization asking who should govern India, and in the 20th century it led the movement for independence (Unit 8).',
          'The picture is an AI-generated reconstruction, labeled on the slide, of delegates in a hall in Bombay. It evokes the meeting; it is not the real room or a portrait of any delegate. Students read the resolutions themselves in the Evidence Lab.'
        ],
        ask: 'How is asking for elected seats a different answer to empire from a rebellion?',
        listenFor: 'It uses the empire\'s own institutions to claim a share of power, in the name of a nation, instead of fighting.',
        ap: 'KC-5.3.III.D: questions about political authority and growing nationalism contributed to anticolonial movements. That is Checkpoint 1\'s fourth step, so let students say it.'
      }
    },
    {
      phase: 'cause', kind: 'sentence-frame', eyebrow: 'VI · Put It Together · Say the Cause',
      kc: 'Unit 6: Learning Objective C', title: 'Say the cause.',
      footer: 'Outside, inside, built or broke, and **why**: that is a causal explanation.',
      template: {
        frame: 'In {{a case}}, {{an outside push}} pushed and {{something they had inside}} shaped the answer. So {{what was built or broken}}. {{Outside or inside}} mattered more, because {{a reason}}.',
        exampleLabel: 'Filled in, with Unit 5',
        example: 'From Topic 5.2: in **Haiti**, **French slavery and, later, a French army** pushed and **an enslaved majority led by Toussaint Louverture** shaped the answer. So **a new state was declared in 1804**. **The inside** mattered more, because **French slavery had held for a century; what changed in 1791 was a huge, coordinated uprising**.'
      },
      notes: {
        minutes: 2,
        keys: [
          'The frame is Checkpoint 2\'s shape',
          'Outside: an external factor',
          'Inside: an internal factor',
          'Built or broke: the effect on a state',
          'Mattered more: a reason, not a repeat'
        ],
        land: [
          'This is the shape Checkpoint 2 asks for: an external factor, an internal factor, how they worked together to build, change or break a state or a people\'s independence, and which mattered more and why. The filled-in example is from Unit 5 on purpose, so the slide models the move without answering Checkpoint 2.',
          'Have two or three students say a different case aloud before Work Time: Samory, the Cherokee, the Mahdi, the Asante.',
          'The "because" must be a reason, not a restatement. "Because it was more important" is not a reason.'
        ],
        ask: 'Give me a different case and say the sentence.',
        listenFor: 'A specific case, a real outside push, a real inside resource, the effect on a state, and a reason for which mattered more.',
        ap: 'Causation: two kinds of cause, one effect, and a weighed reason.'
      }
    },
    {
      retelling: true, phase: 'retell', kind: 'cine-matrix', eyebrow: 'Put It Together · The Whole Topic',
      title: 'Pushed from outside, shaped from inside.',
      template: {
        columns: [{ name: 'Push from outside' }, { name: 'What they had inside' }, { name: 'Built or broke' }],
        rows: [
          { label: 'Fight: 1857, Samory, Adwa', cells: ['Kingdoms taken over; invading armies', 'Soldiers, states, rifles', 'Crown rule in India; Ethiopia stays free'] },
          { label: 'Build: Sokoto, Zulu, Cherokee', cells: ['Settlers (Cherokee); Britain, later (Zulu, Sokoto)', 'Faith, an army, writing', 'New states, some later broken'] },
          { label: 'Believe: Xhosa, Mahdi, Ghost Dance', cells: ['Lost land and cattle; reservations', 'Prophets and hope', 'Xhosa broken; Mahdist state built'] },
          { label: 'Right to rule: Túpac Amaru, Congress', cells: ['Officials and laws from outside', 'Inca descent; a nation', 'A new question: who governs'] }
        ],
        result: { label: 'So', text: '**Pushed from outside, shaped from inside.** Every response built, changed or broke something.' }
      },
      notes: {
        minutes: 5,
        keys: [
          'Show it, hide it, redraw from memory',
          'Four rows: four kinds of pushback',
          'Columns: two causes and one effect',
          'Cells are labels; students explain the links',
          'Correct the myths from these rows'
        ],
        land: [
          'This is the slide the lesson drives toward. Show it, then hide it and have students redraw the four rows from memory, with one more example in each. The small scene on each row is the same AI reconstruction students saw in that section, as a memory hook.',
          'The rows are the Key Concepts: fighting inside empires and against conquest, and building new states (KC-5.2.II.C); rebellions shaped by religious ideas (KC-5.3.III.E); questions of who has the right to rule, and nationalism (KC-5.3.III.D). The first two columns are the two kinds of cause the objective names, external and internal; the third is the effect on state building. That is learning objective C.',
          'The cells stay short labels on purpose. Checkpoint 2 asks students to explain how the two causes worked together and which mattered more; the table does not do that for them.',
          'Myths, corrected from these rows. "Resistance was hopeless": row one ends with Ethiopia independent. "Resistance was all one thing": four rows. "The cartridges caused 1857": row one\'s push is kingdoms taken over; the cartridges were the trigger. "The Ghost Dance was a war dance": row three is prophets and hope, and the message says "You must not fight." "The Supreme Court saved the Cherokee": row two says some new states were later broken.'
        ],
        ask: 'Which column decided what people could do?',
        listenFor: 'What they had inside: the same kind of push met very different answers depending on it.'
      }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Work Time · Modules 05, 06, 07, 10',
      title: 'Now you do the history.',
      footer: 'In this order. Checkpoint 2 not finished in class? It is homework.',
      template: {
        modules: [
          { code: 'Module 05', name: 'Skill Builder', note: 'Source the Cherokee Constitution.', url: '../unit-6/lesson-6-3-indigenous-responses-to-state-expansion.html#modules' },
          { code: 'Module 06', name: 'Checkpoint 1', note: 'On your own, no coach.', url: '../unit-6/lesson-6-3-indigenous-responses-to-state-expansion.html#modules' },
          { code: 'Module 07', name: 'Evidence Lab', note: 'Build a causal claim and test a source.', url: '../unit-6/lesson-6-3-indigenous-responses-to-state-expansion.html#modules' },
          { code: 'Module 10', name: 'Checkpoint 2', note: 'Draft, work with Socrates, revise.', url: '../unit-6/lesson-6-3-indigenous-responses-to-state-expansion.html#modules' }
        ]
      },
      notes: {
        minutes: 37,
        keys: [
          'All four required today, in order',
          'Skill Builder: source the Cherokee Constitution',
          'Checkpoint 1: no coach',
          'Evidence Lab: a causal claim and a source\'s limit',
          'Checkpoint 2 unfinished = homework',
          'Early finishers: Primary Source or BeInTheRoom'
        ],
        land: [
          'Modules 05, 06, 07 and 10 are required today, with the First & 10 (the build\'s call, story draft call 11). Each button opens the lesson page.',
          'The Skill Builder (Module 05) teaches 2.C on an everyday example, then asks students to source the Cherokee Constitution of 1827: who wrote it, the situation, the audience and purpose, and what it can and cannot prove.',
          'Checkpoint 1 (Module 06), with no coach, asks for one rising or fight and what it built or broke, one religious rebellion, one new state, and what the 1885 Congress asked for. Give feedback in the room.',
          'The Evidence Lab (Module 07) holds five documents of the pushback: the Cherokee Constitution, Wovoka\'s message, why the letter was handed over, the counts of the dead at Wounded Knee, and the first Congress\'s resolutions. Students make a causal claim with one outside push and one inside resource, then say how a source\'s purpose or audience limits it.',
          'Checkpoint 2 (Module 10) is the objective: two examples from different kinds of response, an external and an internal factor for each, how they worked together, and which mattered more and why. Socrates is told the skill is Causation. The revised answer in the box is what goes to Canvas.',
          'Early finishers, optional: the Primary Source (Module 08), Wovoka\'s message, or the BeInTheRoom, the Golden Stool Council, where students decide how the Asante should answer the governor in March 1900.'
        ],
        ask: 'Does your explanation name a push from outside, something the people had inside, and what it built or broke?',
        listenFor: 'Skill Builder: a limit that comes from the constitution\'s audience or purpose. Checkpoint 1: a specific example for each step. Checkpoint 2: both causes, how they worked together, and a reason for which mattered more.'
      }
    },
    {
      phase: 'close', kind: 'frame-subtitle',
      title: 'Pushed from outside, shaped from inside.',
      subtitle: 'Next: even where people kept their land, the world economy reached them. What did the factories want from them?',
      notes: {
        minutes: 2,
        keys: [
          'Back to the council at Kumasi',
          'They lost the war and kept the Stool',
          'The sentence answers objective C',
          'Hand off to 6.4: the economy'
        ],
        land: [
          'The picture returns to the Asante council from the opening slide. Students can now say what the Asante had inside, what pushed from outside, and what the war built or broke: Asante was annexed, and the Golden Stool was never taken.',
          'This sentence answers learning objective C: external pushes met internal resources, and together they built, rebuilt or broke states.',
          'Leave the 6.4 question open; do not answer it. Topic 6.4 asks what the industrial economies wanted from the places they reached.'
        ],
        ask: 'What is the one-sentence answer to Topic 6.3?',
        listenFor: 'Empires pushed from outside, and what people had inside shaped how they fought, built states, believed or claimed the right to rule; every response built, changed or broke something: a state, a government or a people\'s independence.'
      }
    }
  ]
};
