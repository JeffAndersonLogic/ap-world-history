/*
 * Topic 8.4 canonical Teaching OS source.
 * CED: Fall 2026 p. 147 (scripts/lib/ced-source/unit-8.js). Learning
 * objective D: explain the causes and consequences of China's adoption of
 * communism. Learning objective E: explain the causes and effects of movements
 * to redistribute economic resources. Three Key Concepts: KC-6.2.I.i,
 * KC-6.3.I.A.ii (both under D) and KC-6.2.II.D.i (under E).
 * Reasoning process: Causation. Suggested skill: 2.C, Sourcing and Situation.
 * Story: docs/TOPIC-8-4-STORY-DRAFT.md, approval delegated to the independent
 * reviewer loop (Jeff's standing rule of 2026-10-12). First & 10 "Who Gets the
 * Land?" is written from the same story, and this deck retells it.
 * Wall version: Land promised. Land shared. Land taken over. And not only in China.
 * Retelling slide: the land question (phase 'retell').
 *
 * 2.C is modeled on the Peking Review page: asked in section I, answered in
 * section VII. The Skill Builder uses a different source, and no slide writes a
 * finished checkpoint paragraph.
 *
 * Bridge only: the Cold War rivalry (8.2), China in Korea and the 1954 coup in
 * Guatemala (8.3), how Vietnam won independence (8.5), how new governments ran
 * their economies (8.6). Pictures and credits: topic-8-4-presentation-assets.js.
 *
 * Class dates: none on the schedule yet. Required modules: 02 First & 10, 05
 * Skill Builder, 06 Checkpoint 1 and 10 Checkpoint 2. When the schedule lists
 * 8.4, its modules must match outline.required and the Work Time pad.
 */
(function(){
const D1 = 'KC-6.2.I.i';
const D2 = 'KC-6.3.I.A.ii';
const E1 = 'KC-6.2.II.D.i';
const LOD = 'Unit 8: Learning Objective D';
const LOE = 'Unit 8: Learning Objective E';
const LESSON = '../unit-8/lesson-8-4-spread-of-communism.html#modules';

window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '8.4',
    minutes: 90,
    title: 'Spread of Communism After 1900',
    subtitle: 'Land promised. Land shared. Land taken over. And not only in China.',
    essentialQuestion: 'Who gets the land, who decides, and what happens next?',
    apFocus: 'Causation, with Sourcing and Situation 2.C',
    endTarget: 'Students can explain how trouble inside China and Japan\'s invasion helped communists take power, and how state control in the Great Leap Forward led to a famine. They can explain the cause and an effect of two movements outside China to share out land, and say what one source is good evidence for and what it is not.'
  },

  priorities: {
    must: [
      'One question all day: who gets the land?',
      'Two causes in China that worked together: trouble at home and Japan\'s invasion.',
      'Sharing the land and taking control of it are two different steps.',
      'The famine came mostly from decisions. Build the chain one link at a time.',
      'Some people who shared out land were communists. Some were not.'
    ],
    should: [
      'Return to the 1958 page at the end: a bad source for rice, a good source for what the government wanted people to believe.',
      'Ask the same three questions of every place outside China.',
      'Say a person or an office, not "China did."'
    ],
    could: [
      'Point students who want more depth to the deep reading.',
      'Offer the Evidence Lab, the Primary Source or the BeInTheRoom scenario to early finishers.',
      'Show the map: China, and the five other places.'
    ]
  },

  outline: {
    required: ['02 First & 10', '05 Skill Builder', '06 Checkpoint 1', '10 Checkpoint 2'],
    sections: [
      { label: 'I', title: 'The field that could not be', kc: LOD, points: [
        'Peking Review, August 1958: 36,956 jin of rice from one small field',
        'A false number, sent around the world',
        'What is a false source good for?'
      ] },
      { label: 'II', title: 'A country pulled apart', kc: D1, points: [
        'Tenants, landlords and rent',
        'Nationalists and Communists: together, then enemies, 1927',
        'Mao looks at farmers, and the party promises land'
      ] },
      { label: 'III', title: 'Japan comes, and a civil war follows', kc: D1, points: [
        'Japan, 1931 and 1937: one invasion, two effects',
        'Civil war, 1946 to 1949',
        '1 October 1949: the People\'s Republic of China'
      ] },
      { label: 'IV', title: 'One field, three owners', kc: D2, points: [
        'Landlord, family, commune',
        'Shared out, then taken over'
      ] },
      { label: 'V', title: 'The number goes up', kc: D2, points: [
        'The Great Leap Forward, 1958: steel, communes, record crops',
        'The harvest falls, and the state takes more',
        'Peng Dehuai\'s letter, 1959',
        'The famine, 1959 to 1961'
      ] },
      { label: 'VI', title: 'Not only in China', kc: E1, points: [
        'Vietnam and Ethiopia',
        'Kerala and Iran',
        'Guatemala'
      ] },
      { label: 'VII', title: 'Who decided?', kc: LOE, points: [
        'Test an easy claim',
        'Back to the page from 1958',
        'Retell it: the land question'
      ] }
    ],
    wrap: {
      title: 'Put it together',
      columns: ['Why it happened', 'What came of it'],
      rows: [
        { label: 'Communists win China', cells: ['Trouble at home, Japan\'s invasion, a promise of land', 'The People\'s Republic, 1949. Land shared out.'] },
        { label: 'The state takes control', cells: ['Shared farms, then communes, then the Great Leap', 'False numbers, too much grain taken, a famine'] },
        { label: 'Other places', cells: ['A few owned the land and many worked it', 'Many farmers gained. What came next depended on who had the last word.'] }
      ]
    },
    vocabulary: [
      { term: 'Tenant', def: 'A farmer who rents land and pays the owner.' },
      { term: 'Landlord', def: 'A person who owns land and rents it to others.' },
      { term: 'Communism', def: 'A system in which the state, in the name of workers and farmers, takes over land and factories.' },
      { term: 'Nationalists', def: 'The Chinese party, led by Sun Yat-sen and then Chiang Kai-shek, that governed China before 1949.' },
      { term: 'Mao Zedong', def: 'Leader of the Chinese Communists, and of China from 1949.' },
      { term: 'Long March', def: 'The Communists\' escape on foot, 1934 to 1935.' },
      { term: 'People\'s Republic of China', def: 'The communist state announced on 1 October 1949.' },
      { term: 'Land redistribution', def: 'Taking land from those who own a lot and giving it to those who have little or none.' },
      { term: 'People\'s commune', def: 'A very large farm, run by officials, that thousands of families worked together.' },
      { term: 'Great Leap Forward', def: 'Mao\'s plan, begun in 1958, to make China an industrial power in a few years.' },
      { term: 'White Revolution', def: 'The shah of Iran\'s program of reforms from the early 1960s, land reform included.' }
    ],
    watch: [
      { myth: '"Communists won because everyone in China was a communist."', fix: 'Many farmers wanted land and peace. Look at what the party offered, and at what Japan had done to its rival.' },
      { myth: '"The Communists did all the fighting against Japan."', fix: 'The Nationalist armies fought most of the big battles and took most of the losses.' },
      { myth: '"The Communists took the farmers\' land in 1949."', fix: 'First they gave land to families. The shared farms and communes came later, 1955 to 1958.' },
      { myth: '"Bad weather caused the famine."', fix: 'Weather played a part. The main causes were decisions.' },
      { myth: '"Only communists shared out land."', fix: 'A king did it in Iran, and an elected president in Guatemala.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the objectives, the myths.', students: 'Not projected.', slide: 1 },
    { id: 'beready', label: 'BeReady', range: '0-4', minutes: 4, teacher: 'Retrieve 7.1, 8.2 and 8.3.', students: 'Answer from memory.', slide: 2 },
    { id: 'question', label: 'The Question', range: '4-5', minutes: 1, teacher: 'One picture, one question.', students: 'Predict: who gets the land?', slide: 3 },
    { id: 'roadmap', label: 'Road Map', range: '5-6', minutes: 1, teacher: 'Read the seven headers.', students: 'Set up a page: China, and five other places.', slide: 4 },
    { id: 'first10', label: 'First & 10', range: '6-20', minutes: 14, teacher: 'Read "Who Gets the Land?" in class.', students: 'Read, answer three questions, rate confidence.', slide: 5 },
    { id: 'page', label: 'I: The Page', range: '20-23', minutes: 3, teacher: 'Ask what a false source is good for.', students: 'Say what it can and cannot prove.', slide: 6 },
    { id: 'apart', label: 'II: Pulled Apart', range: '23-27', minutes: 4, teacher: 'Tenants, two parties, and Mao\'s bet.', students: 'Say why land was a strong promise.', slide: 7 },
    { id: 'japan', label: 'III: Japan and Civil War', range: '27-33', minutes: 6, teacher: 'One invasion, two effects.', students: 'Say what each cause did.', slide: 9 },
    { id: 'field', label: 'IV: One Field', range: '33-36', minutes: 3, teacher: 'Uncover one owner at a time.', students: 'Name what changed for the family.', slide: 12 },
    { id: 'leap', label: 'V: The Number', range: '36-49', minutes: 13, teacher: 'The number climbs. The grain leaves.', students: 'Build the chain with "so."', slide: 13 },
    { id: 'placesA', label: 'VI: Five Places', range: '49-55', minutes: 6, teacher: 'The same three questions each time.', students: 'Fill in who decided and what came of it.', slide: 18 },
    { id: 'claim', label: 'VII: Who Decided?', range: '55-59', minutes: 4, teacher: 'Test a claim. Go back to the page.', students: 'Fix the claim. Judge the source.', slide: 21 },
    { id: 'retell', label: 'Retell It', range: '59-63', minutes: 4, teacher: 'Hide the board; rebuild it.', students: 'Retell in pairs.', slide: 23 },
    { id: 'worktime', label: 'Work Time', range: '63-88', minutes: 25, teacher: 'Launch three modules, then circulate.', students: 'Skill Builder, Checkpoint 1, Checkpoint 2.', slide: 25 },
    { id: 'close', label: 'Landing', range: '88-90', minutes: 2, teacher: 'One sentence, and the hand-off to 8.5.', students: 'Say the topic in one sentence.', slide: 26 }
  ],

  quickLaunch: [
    { label: 'Student Lesson 8.4', url: '../unit-8/lesson-8-4-spread-of-communism.html' },
    { label: 'First & 10', url: '../unit-8/first-and-10-topic-8-4-spread-of-communism-capture.html' },
    { label: 'Deep Reading', url: '../unit-8/deep-reading-topic-8-4-spread-of-communism.html' }
  ],
  projection: { storageKey: 'behistorical-topic-8-4-slide', title: 'Topic 8.4 Presentation', file: 'present-topic-8-4.html' },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'Land promised. Land shared. Land taken over. And not only in China.',
      subtitle: 'Causation, with Sourcing and Situation 2.C. Two learning objectives, three Key Concepts.',
      notes: {
        minutes: 2,
        keys: ['Spine: promised, shared, taken over', 'Two causes that worked together', 'Shared first, taken over later', 'The famine came mostly from decisions', 'Not every land reformer was a communist', 'The page comes back in section VII'],
        land: [
          'CED p. 147. Learning objective D: "Explain the causes and consequences of China\'s adoption of communism." Learning objective E: "Explain the causes and effects of movements to redistribute economic resources."',
          'KC-6.2.I.i: internal tension and Japanese aggression helped Chinese communists seize power, and these changes eventually led to communist revolution.',
          'KC-6.3.I.A.ii: the communist government controlled the national economy through the Great Leap Forward, often with repressive policies and with negative repercussions for the population.',
          'KC-6.2.II.D.i: movements to redistribute land and resources developed within states in Africa, Asia and Latin America, sometimes advocating communism or socialism.',
          'The CED\'s optional examples are Vietnam, Ethiopia under Mengistu, Kerala and the White Revolution in Iran. All four are here in short form. Guatemala is added because the Key Concept names Latin America.',
          'This topic includes mass death and public killings. Name them plainly, without detail, and give students a moment on the famine slide.'
        ],
        ask: 'Can you say the wall version from memory before the bell?',
        listenFor: 'For you, not for students.',
        ap: 'The CED\'s reasoning process is Causation. The suggested skill is 2.C: explain the significance of a source\'s point of view, purpose, historical situation or audience, including how these might limit its use.'
      }
    },
    {
      phase: 'beready', kind: 'beready-recall', eyebrow: 'BeReady · No Notes',
      title: 'Pull the story back from memory.',
      template: {
        questions: [
          { label: 'Topic 7.1', text: 'In the Mexican Revolution, what did Emiliano Zapata\'s farmers want back?' },
          { label: 'Topic 8.2', text: 'Under communism, who controls farms and factories?' },
          { label: 'Topic 8.3', text: 'Which communist country sent hundreds of thousands of soldiers into Korea?' }
        ],
        turn: 'China was ruled by an emperor until 1912. By 1949 it was ruled by **communists**. What could they have offered people that others did not?'
      },
      notes: {
        minutes: 4,
        keys: ['Fast answers, no reteaching', '7.1: land', '8.2: the state', '8.3: China', 'Leave the last question open'],
        land: [
          'No notes. Take fast answers and do not reteach.',
          'Accept: their land (7.1); the state, or the government in the name of the people (8.2); China (8.3).',
          'The first answer is the thread of the whole day. Zapata\'s farmers wanted land, and so did farmers in China.',
          'The last question is the one that Topic 8.3 ended with.'
        ],
        ask: 'Most people in China were farmers. What would you promise them?',
        listenFor: 'Land, lower rent, food, peace. Do not confirm yet.',
        ap: 'Retrieval plus bridge: the last line is 8.3\'s hand-off.'
      }
    },
    {
      phase: 'question', kind: 'frame-subtitle',
      title: 'Who gets the land?',
      subtitle: 'Who decides? And what happens next?',
      notes: {
        minutes: 1,
        keys: ['One question for the whole day', 'Who owns, who works, who eats', 'Look twice: what is strange?', 'Take one prediction'],
        land: [
          'Read the three questions aloud. They organize the China story and all five other places.',
          'The picture is a reconstruction, not a photograph. Ask what looks strange at the second look: one small plot is packed with rice, and the fields around it are bare. Do not explain it yet.',
          'Take one prediction and move on.'
        ],
        ask: 'If a few people own the land and many people work it, how could that change?',
        listenFor: 'A law, a revolution, a sale, an election. All of these come up today.'
      }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Today\'s Road Map', title: 'Where we are going today.',
      template: {
        question: 'Who gets the land, who decides, and what happens next?',
        stops: [
          { label: 'I', text: 'The field that could not be' },
          { label: 'II', text: 'A country pulled apart' },
          { label: 'III', text: 'Japan comes, and a civil war follows' },
          { label: 'IV', text: 'One field, three owners' },
          { label: 'V', text: 'The number goes up' },
          { label: 'VI', text: 'Not only in China' },
          { label: 'VII', text: 'Who decided?' }
        ],
        thenLabel: 'Then',
        then: 'Skill Builder · Checkpoint 1 · Checkpoint 2'
      },
      notes: {
        minutes: 1,
        keys: ['Read the seven headers aloud', 'I to V: China', 'VI: five other places', 'Page: a line for China, five boxes below'],
        land: [
          'Read the headers aloud. Every story slide names its section.',
          'Have students set up a page: a line across the top for China, with four stops, and five boxes underneath for Vietnam, Ethiopia, Kerala, Iran and Guatemala. In each box: who decided, and what came of it. This is the same shape as the retelling slide.'
        ],
        ask: 'Which header do you not understand yet?',
        listenFor: 'Often the first one. Good. The reading opens with it.'
      }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10',
      title: 'Read to find out who gets the land.',
      subtitle: 'A line across the top for China: promised, shared, taken over, famine. Five boxes below: who decided, and what came of it.',
      action: { label: 'Open First & 10', url: '../unit-8/first-and-10-topic-8-4-spread-of-communism-capture.html' },
      notes: {
        minutes: 14,
        keys: ['Read "Who Gets the Land?" in class', 'China on a line, five boxes', 'Questions 1 to 3: Causation', 'Listen for "because" and "so"', 'Answers reach Canvas via Gather'],
        land: [
          'Students read in class. The slides that follow retell the reading with evidence, so they are retrieval, not a first telling.',
          'Circulate for lists. If a student has written two events, ask: what did the first one do to the second?',
          'Question 01 is one cause of the Communist victory. Question 02 is the chain from a false number to a famine. Question 03 is one place outside China.'
        ],
        ask: 'At what point in the reading could somebody have stopped the famine?',
        listenFor: 'When the numbers were sent up, when the grain was taken, when Peng wrote his letter.'
      }
    },
    {
      phase: 'page', kind: 'good-for', eyebrow: 'I · The Field That Could Not Be', kc: LOD,
      title: 'What is a false source good for?',
      footer: 'Hold your answer. We come back to this page in section VII.',
      template: {
        quote: '"It reaped **36,956 jin** of early rice per mu."',
        source: 'Peking Review, Beijing, 19 August 1958, on a farm in Macheng County',
        gloss: 'A **jin** is about a pound. A **mu** is about a sixth of an acre. The year before, the county got about **400 jin** from a field that size.',
        about: [
          { label: 'Who made it?', text: 'A magazine of the Chinese government' },
          { label: 'For whom?', text: 'Readers in other countries, in English' },
          { label: 'When?', text: 'In the first year of the Great Leap Forward' }
        ],
        good: { label: 'Good evidence for', prompt: 'What could you learn from this page?' },
        poor: { label: 'Poor evidence for', prompt: 'What would you not trust it to tell you?' }
      },
      notes: {
        minutes: 3,
        keys: ['More than 90 times a normal crop', 'No field can do that', 'Who made it, for whom, when', 'Two quick guesses, no answer yet', 'This is skill 2.C'],
        land: [
          'The quotation is word for word. The same issue gives the county\'s average for the year before as 400 jin per mu.',
          '36,956 divided by 400 is about 92. No field on Earth has given that much rice in one harvest.',
          'Take one guess for each box and write them on the board. Do not settle it. Section VII comes back to this page.'
        ],
        ask: 'If the number is false, should we throw the page away?',
        listenFor: 'No. It still shows what the government wanted readers abroad to believe.',
        ap: 'Skill 2.C: a source\'s purpose and audience can limit how it can be used.'
      }
    },
    {
      phase: 'apart', kind: 'story-scene', eyebrow: 'II · A Country Pulled Apart', kc: D1,
      title: 'Two parties, one broken country.',
      template: {
        steps: [
          { label: 'The farm', text: 'Many farmers are **tenants**. They pay a large share of the crop to a **landlord**.' },
          { label: '1912', text: 'The last emperor loses his throne. After 1916 **warlords** fight over the pieces.' },
          { label: 'Two parties', text: '**Nationalists**, led by Sun Yat-sen. **Communists**, founded in 1921. From 1924 they work together.' },
          { label: '1927', key: true, text: 'Sun has died. **Chiang Kai-shek** leads the Nationalists and turns on the Communists. Thousands are killed.' },
          { label: '1934', text: 'Nearly surrounded, the Communists walk out: the **Long March**.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Rent: often about half the crop', 'Warlords: generals with private armies', '1927: allies become enemies', 'Long March: most did not arrive', 'By 1935 they were losing'],
        land: [
          'Say the names: "jee-ahng kye-shek" and "mow dzuh-dong."',
          'Not every farmer was a tenant. Many owned a little land and rented more, and conditions differed from region to region.',
          'Of the roughly 86,000 people who left with the main army in October 1934, only about 8,000 reached the northwest a year later.',
          'Stop here and ask who is winning. In 1935 the Communists were a small, beaten army. Something else had to happen.'
        ],
        ask: 'By 1935, who would you have bet on?',
        listenFor: 'The Nationalists. They had the government, the cities and the bigger army.'
      }
    },
    {
      phase: 'mao', kind: 'source-quote', eyebrow: 'II · A Country Pulled Apart · Mao Looks at Farmers', kc: D1,
      title: 'Mao bets on farmers.',
      footer: 'What did farmers want? **Land.** So that is what the Communists promised.',
      template: {
        quote: '... several hundred million peasants will rise like a mighty storm, like a hurricane ...',
        attribution: { author: 'Mao Zedong', work: 'Report on the peasant movement in Hunan', year: 'March 1927' },
        notice: '**Peasants** farm the land. Mao split them into rich, middle and poor. Many communists expected **factory workers** to make the revolution. Why might Mao choose differently in China?'
      },
      notes: {
        minutes: 2,
        keys: ['Written weeks before the 1927 killings', 'Peasants, not factory workers', 'China had few factories', 'Land was the promise', 'Mao is persuading his own party'],
        land: [
          'Mao wrote this for his own party in early 1927, to persuade its leaders that angry farmers mattered. That is his purpose, and it is why the language is so strong.',
          'Marx expected industrial workers to make the revolution. In China in the 1920s they were a tiny part of the population.'
        ],
        ask: 'Is this a report of what happened, or an argument about what should happen?',
        listenFor: 'An argument. He wants his party to change its plan.',
        ap: 'Skill 2.C again: point of view and purpose.'
      }
    },
    {
      phase: 'japan', kind: 'causal-fork', eyebrow: 'III · Japan Comes, and a Civil War Follows · 1937', kc: D1,
      title: 'One invasion does two things.',
      footer: 'Both parties fought Japan. They came out of the war in very different shape.',
      template: {
        originLabel: 'Japan attacks',
        origin: 'It takes Manchuria in 1931. In 1937 fighting grows into a full invasion of China.',
        branches: [
          { label: 'The Nationalists', outcome: 'Worn down', why: 'They are the government, so they fight most of the big battles. They lose their best soldiers and the largest cities.' },
          { label: 'The Communists', outcome: 'Built up', why: 'They raid behind Japanese lines and organize villages. Rents come down. The party grows from tens of thousands to more than a million.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Manchuria 1931, full war 1937', 'Nationalists took most of the losses', 'Communists grew behind the lines', 'About 40,000 members, then 1.2 million', 'Be fair to both armies'],
        land: [
          'Party membership: about 40,000 in 1937 and about 1.2 million in 1945, by the party\'s own count.',
          'Fix the myth here: the Communists did not do most of the fighting. The Nationalist armies did, and it cost them.',
          'Students met the war itself in Unit 7. Here it is a cause of something else.'
        ],
        ask: 'How can the same invasion hurt one side and help the other?',
        listenFor: 'It hit the government\'s armies and cities. It left space in the countryside for the Communists.',
        ap: 'KC-6.2.I.i: internal tension and Japanese aggression together.'
      }
    },
    {
      phase: 'converge', kind: 'convergence', eyebrow: 'III · Japan Comes, and a Civil War Follows · 1946 to 1949', kc: D1,
      title: 'The Nationalists start ahead. They lose.',
      footer: 'Do not stop at a list. Say what each one **did**.',
      template: {
        drivers: [
          { label: 'Tired government', text: 'Worn down by war. Some officials steal. Money loses its value.' },
          { label: 'A promise kept', text: 'In the north, poor farmers get land. Many help the Communist army.' },
          { label: 'Outside help', text: 'Japan\'s captured weapons reach the Communists. American aid to the Nationalists is not enough.' }
        ],
        resultLabel: '1 October 1949',
        result: 'The Communists win',
        link: 'Which of these goes back to Japan\'s invasion?'
      },
      notes: {
        minutes: 2,
        keys: ['Civil war again from 1946', 'Nationalists began with more soldiers', 'Prices ran wild', 'Land for help', 'Trace each cause back to Japan'],
        land: [
          'The Nationalists began with a much larger army, and with American money and weapons.',
          'Soviet troops had taken Manchuria from Japan in August 1945. Captured Japanese weapons there reached the Communists.',
          'Push on the last question. The tired government goes back to Japan; so do the weapons. The land goes back to the villages.'
        ],
        ask: 'Take one cause away. Do the Communists still win?',
        listenFor: 'Any defended answer that says what the cause did.',
        ap: 'Causation: how several causes work together.'
      }
    },
    {
      phase: 'republic', kind: 'story-scene', eyebrow: 'III · Japan Comes, and a Civil War Follows · 1949', kc: D1,
      title: 'A new country is announced.',
      footer: 'Now the party that promised land has to govern the largest population on Earth.',
      template: {
        side: 'left',
        steps: [
          { label: '1 October 1949', key: true, text: 'In Beijing, Mao announces the **People\'s Republic of China**.' },
          { label: 'Taiwan', text: 'The Nationalists cross to the island and set up their government there.' },
          { label: 'The promise', text: 'Hundreds of millions of farmers are waiting to see who gets the land.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['1 October 1949, Beijing', 'Nationalists go to Taiwan', 'Causes end here; consequences begin'],
        land: [
          'This is the hinge of learning objective D. Everything before it is a cause. Everything after it in sections IV and V is a consequence.',
          'China had about 540 million people in 1949.'
        ],
        ask: 'If you were a poor farmer listening on that day, what would you want to happen first?',
        listenFor: 'The land.'
      }
    },
    {
      phase: 'field', kind: 'one-field', eyebrow: 'IV · One Field, Three Owners', kc: D2,
      title: 'One field, three owners, about ten years.',
      footer: 'Sharing out the land and taking control of it are **two different steps**.',
      template: {
        owners: [
          { when: 'Before 1950', art: 'many', owner: 'A landlord', rows: [
            { label: 'Who decides?', text: 'The landlord sets the **rent**.' },
            { label: 'Who gets the crop?', text: 'A large share goes to the landlord.' }
          ] },
          { when: 'From 1950', art: 'house', owner: 'A family', rows: [
            { label: 'Who decides?', text: 'The **family** plants what it chooses.' },
            { label: 'Who gets the crop?', text: 'The state takes a part. The family keeps the rest.' }
          ] },
          { when: 'By late 1958', art: 'barn', owner: 'A commune', rows: [
            { label: 'Who decides?', text: '**Officials** say what to plant, and when.' },
            { label: 'Who gets the crop?', text: 'The state takes its share first. Many people eat in shared kitchens.' }
          ] }
        ],
        links: ['**1950:** a law takes land from landlords, often with violence', '**1955 to 1958:** families are pushed into shared farms, then communes']
      },
      notes: {
        minutes: 3,
        keys: ['Uncover one owner at a time', '1950 law: some 300 million got land', 'Landlords killed: hundreds of thousands or more', '1958: about 26,500 communes', 'The turn in the story'],
        land: [
          'Cover the second and third fields and uncover them one at a time.',
          'The figure of 300 million people is the government\'s own.',
          'Many historians\' estimates of the landlords and others killed run from hundreds of thousands to two million, and a few run higher. Say it plainly and move on.',
          'From late 1953 farmers had to sell a set amount of grain to the state, at a price the state chose, so even in the middle picture the family was not free of the state.',
          'By the end of 1956 fewer than four families in a hundred still farmed on their own.'
        ],
        ask: 'Which change would the family have welcomed? Which one would it have feared?',
        listenFor: 'The first and the second. That is why "the Communists took the land" is not enough.',
        ap: 'KC-6.3.I.A.ii: the state controls the national economy.'
      }
    },
    {
      phase: 'leap', kind: 'cine-trio', eyebrow: 'V · The Number Goes Up · The Great Leap Forward', kc: D2,
      title: '1958: do everything, at once.',
      footer: 'If farmers are digging and making iron, who is bringing in the harvest?',
      template: {
        claimLabel: 'The Great Leap Forward',
        claim: 'China will become an industrial power in **a few years**. Everyone must help.',
        panels: [
          { label: 'Make iron', note: 'in small furnaces', items: ['Millions leave the fields. Much of the metal is **no good for industry**.'] },
          { label: 'Live as one', note: 'in the commune', items: ['Shared work and, for many, **shared kitchens**.'] },
          { label: 'Break records', note: 'on paper', items: ['Local officials are pushed to report **record harvests**.'] }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Mao, 1958', 'Goal: pass Britain in steel', 'Labor leaves the fields', 'Some of the 1958 crop rotted', 'Pressure to report records'],
        land: [
          'The Great Leap was a national plan for steel, farming and everything else at the same time.',
          'Ask students to hold on to the footer question. It is the first link in the chain.'
        ],
        ask: 'Which of these three is the most dangerous? Why?',
        listenFor: 'Any reason. Many will say iron. Come back to "on paper" after the next slide.'
      }
    },
    {
      phase: 'ladder', kind: 'number-ladder', eyebrow: 'V · The Number Goes Up · "Not Final"', kc: D2,
      title: 'How do you make a harvest out of paper?',
      template: {
        upLabel: 'The report goes up',
        downLabel: 'The order comes down',
        rungs: [
          { office: 'Village', figure: '100 sacks', size: 100, said: 'What was really there.' },
          { office: 'Commune', figure: '180 sacks', size: 180, said: '"Not final." Send a better number.' },
          { office: 'County', figure: '260 sacks', size: 260, said: '"Not final."' },
          { office: 'Province', figure: '400 sacks', size: 400, said: 'A record! Print it.' }
        ],
        note: 'These sacks are invented, to show the pattern. The words "not final" come from a real account, told in 1959.',
        down: {
          order: 'A harvest of **400**? Then the state\'s share is **a quarter: 100 sacks.**',
          result: 'The village has **100 sacks**. What is left to eat?'
        }
      },
      notes: {
        minutes: 3,
        keys: ['The sacks are invented; the pattern is real', '"Not final": Zhou Xiaozhou, 1959', 'Low numbers were punished', 'A quarter of a false number', 'Let the room answer: nothing'],
        land: [
          'The words come from Zhou Xiaozhou, a provincial party leader, as Peng Dehuai remembered them: higher authorities said the figures "were not final," and after several rounds officials "came to know that what was wanted was exaggerated figures."',
          'Real case, for you: Guangshan County in Henan reported about 239,000 tons in 1959. The true harvest was about 88,000.',
          'Read the ladder from the bottom up, one rung at a time. Then read the order. Then stop talking and let students do the subtraction.'
        ],
        ask: 'Nobody on this ladder set out to starve the village. How did it happen?',
        listenFor: 'Each office wanted to please the one above. The order was honest arithmetic on a false number.',
        ap: 'A chain of causes: each link is somebody\'s decision.'
      }
    },
    {
      phase: 'grain', kind: 'claimed-grown', eyebrow: 'V · The Number Goes Up · Expected, Grown, Taken', kc: D2,
      title: '1959: a smaller harvest, and the state takes more.',
      template: {
        max: 560, unit: 'Grain, in millions of tons',
        key: { claimed: 'Expected', grown: 'Whole bar: all the grain grown', taken: 'Striped part: taken by the state' },
        years: [
          { year: '1957', grown: 195, taken: 46 },
          { year: '1958', claimed: 525, claimedLabel: '525 expected', grown: 200, taken: 52 },
          { year: '1959', grown: 170, taken: 64 },
          { year: '1960', grown: 143, taken: 47 },
          { year: '1961', grown: 148, taken: 37 }
        ],
        note: 'Compare **1957** and **1959**. Why would the state take **more** when the harvest was **smaller**?',
        source: 'Li and Yang, Journal of Political Economy, 2005. Grown and taken: official figures as later corrected.'
      },
      notes: {
        minutes: 2,
        keys: ['Expected 525, grown about 200', '1959: harvest falls to 170', '1959: state takes 64, up from 46', 'Grain was still sold abroad', 'Weather was a smaller part'],
        land: [
          'The state needed grain for the cities, for its stores and for sale to other countries. China sold about 4 million tons abroad in 1959.',
          'The state had sent some grain back to villages in normal years, so the hatched part is not all lost to them. In 1959 much less was left.',
          'The economists who built these figures tested the causes. Weather explained about an eighth of the fall in the harvest. Moving workers and other resources out of farming, and taking too much grain, explained much more.'
        ],
        ask: 'How can a government take more from a smaller harvest?',
        listenFor: 'It believed the reports, or acted as if it did.',
        ap: 'This is the evidence for "negative repercussions" in KC-6.3.I.A.ii.'
      }
    },
    {
      phase: 'peng', kind: 'source-quote', eyebrow: 'V · The Number Goes Up · One Man Writes a Letter', kc: D2,
      title: 'The defense minister tells Mao.',
      footer: 'Mao had the letter copied for the other leaders. Then he **attacked** it. Peng lost his post.',
      template: {
        quote: 'The exaggeration trend has become so common in various areas and departments that reports of unbelievable miracles have appeared in newspapers and magazines ...',
        attribution: { author: 'Peng Dehuai, minister of defense', work: 'Letter to Mao Zedong', year: '14 July 1959' },
        notice: 'Peng is careful. In the same letter he **praises** the Great Leap. Why would he do that? What does an official in a far-off county learn when he falls?'
      },
      notes: {
        minutes: 2,
        keys: ['Say it: "pung duh-hwhy"', 'A private letter, 14 July 1959', 'Praise first, then the problem', 'Peng fell; others stayed quiet', 'The Primary Source has more'],
        land: [
          'The words are from the English edition of Peng\'s memoirs, which prints the letter.',
          'After Peng fell, a campaign against people like him spread through the party. Officials learned that a true low number was dangerous.',
          'This is the "repressive policies" half of the Key Concept.'
        ],
        ask: 'Who else now knows what happens to people who tell the truth?',
        listenFor: 'Every official in the country. So the false numbers keep coming.'
      }
    },
    {
      phase: 'famine', kind: 'cine-lower', eyebrow: 'V · The Number Goes Up · 1959 to 1961', kc: D2,
      title: 'Many estimates: 16.5 to 45 million dead.',
      template: {
        beats: [
          { label: 'Where', text: 'Mostly in the **countryside**, where the food was grown.' },
          { label: 'Why', key: true, text: 'Bad weather played a part. Mostly it was **decisions**.' },
          { label: 'The end', text: 'By 1961 the state took less grain and **bought food abroad**.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Give the room a quiet moment', 'A range: different years, different deaths', 'Hungry people grew the food', 'Decisions: labor, grain, silence', 'Not called a planned killing'],
        land: [
          'Pause. This is one of the largest famines ever recorded.',
          'The picture is a reconstruction. In Xinyang, the part of Henan with some of the worst hunger, the shared kitchens stopped serving when the grain was gone. A real photograph from Xinyang, taken in 1959, is on the lesson page.',
          'Historians give a range because the records are poor, and because they do not all count the same thing. The figure of 45 million is Frank Dikötter\'s. It covers 1958 to 1962 and includes people who were beaten or worked to death. The figure of 16.5 million is Ansley Coale\'s. A few estimates are lower or higher, up to 55 million.',
          'Then build the chain aloud with the class, with the word "so" between each link. Do not write the finished chain on the board: it is part of Checkpoint 1.'
        ],
        ask: 'Which decision would you change first?',
        listenFor: 'A decision and what it caused. Weather alone is not enough.'
      }
    },
    {
      phase: 'placesA', kind: 'land-file', eyebrow: 'VI · Not Only in China · Vietnam and Ethiopia', kc: E1,
      title: 'The same question, two more governments.',
      template: {
        files: [
          { when: '1953 to 1960', place: 'Vietnam', communist: true, mark: 'Communists',
            problem: 'Landlords in the north, poor tenants, and a war against **France** to win.',
            decided: '**Ho Chi Minh\'s party** gives landlords\' land to poor farmers.',
            result: 'Farmers gain land. **Thousands are executed**, many wrongly. In 1956 the party admits serious mistakes. By 1960 most families are in shared farms.' },
          { when: '1975 to 1985', place: 'Ethiopia', communist: true, mark: 'Soldiers who became communists',
            problem: 'Landlords, rent, and a **famine** the emperor\'s government hid.',
            decided: '**Soldiers** remove the emperor. A 1975 law makes all farmland the property of the people.',
            result: 'Tenants stop paying rent. Then come civil war, grain taken cheaply, and drought: at least **400,000** die. In the famine, the state moves people by force.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Same three questions every time', 'Vietnam: land won support for a war', 'Ethiopia: "collective property"', 'Mengistu in charge from 1977', 'Leave independence for 8.5'],
        land: [
          'Vietnam: the number executed is disputed, but it was in the thousands. The party\'s correction campaign began in 1956.',
          'Ethiopia: the law of 1975 called rural land "the collective property of the Ethiopian people." Where landlords had owned the land, a family could be given up to ten hectares, and nobody could sell it. Mengistu Haile Mariam became the strongest leader in February 1977. His last big rival, Atnafu Abate, was shot that November.',
          'The Ethiopian dead are for 1983 to 1985. Human Rights Watch put more than half of them down to what the government did. The number leaves out people who died in the forced moves, which began in November 1984.'
        ],
        ask: 'What looks like China here? What does not?',
        listenFor: 'Shared, then controlled by the state. In Ethiopia, soldiers acted first and called themselves communists later.'
      }
    },
    {
      phase: 'placesB', kind: 'land-file', eyebrow: 'VI · Not Only in China · Kerala and Iran', kc: E1,
      title: 'One by ballot, one by royal order.',
      template: {
        files: [
          { when: '1957 to 1970', place: 'Kerala, India', communist: true, mark: 'Elected communists',
            problem: 'Tenants could be thrown off land their families had farmed for years.',
            decided: '**Voters** elect communists in 1957. India\'s national government removes them in 1959. They win again in **1967**, and a stronger law follows.',
            result: 'About **1.3 million tenants** gain land. Many farm workers get only the plot under their hut.' },
          { when: 'From 1962', place: 'Iran', communist: false, mark: 'Not communists: a king',
            problem: 'A few landowners held whole villages. The shah wanted farmers **on his side**.',
            decided: '**The shah**, an American ally, buys land and sells it to tenants: the **White Revolution**.',
            result: 'Nearly **2 million** tenants gain land. Many plots are tiny. Villagers who never rented get nothing, and many leave for the cities.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Kerala: a state, not a country', 'Elected, removed, and the idea survived', 'Iran: a king, not a communist', 'Tenants gained; laborers mostly did not'],
        land: [
          'Kerala is a state in the south of India. Its government was one of the first communist governments in the world to come to power by winning a free election.',
          'Iran: a weak land law of 1960 was replaced by a strong one in January 1962, and voters approved the wider program in a referendum in January 1963. Some religious leaders, Ruhollah Khomeini among them, spoke against the shah\'s program. That story continues later in the unit.',
          'Kerala: a tenant was not always the person in the field. Some tenants hired laborers, and the larger tenants received much of the land.',
          'The two results are alike in one way: people who had rented did better than people who had only worked for wages.'
        ],
        ask: 'Why would a king share out land?',
        listenFor: 'To win farmers, to weaken landowners, and to leave communists with less to offer.'
      }
    },
    {
      phase: 'placesC', kind: 'land-file', eyebrow: 'VI · Not Only in China · Guatemala', kc: E1,
      title: 'An elected president, and a powerful landowner.',
      template: {
        files: [
          { when: '1952 to 1954', place: 'Guatemala', communist: false, mark: 'Not communists: an elected president',
            problem: 'Huge estates with **unused land**, and farmers with none. One big owner is an American company, **United Fruit**.',
            decided: '**President Jacobo Árbenz** signs a law: mainly unused land is taken, owners are paid with bonds, and farmers get plots.',
            result: 'About **100,000 families** gain land. In 1954 rebels backed by the CIA overthrow Árbenz, and most of the land is **taken back**.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Law of June 1952: Decree 900', 'Mainly unused land, on big estates', 'Bonds: a promise to pay later', 'Students met the coup in 8.3', 'Communists helped; Árbenz was not in the party then'],
        land: [
          'Topic 8.3 used this coup to test a claim about the United States. Here the question is the land.',
          'Be exact: Árbenz was elected as head of a reform government. Communists were among his advisers and helped with the land law. He joined the party only later, in 1957.',
          'This is the Latin American case the Key Concept asks for.'
        ],
        ask: 'Who had the last word in Guatemala?',
        listenFor: 'Not the voters and not the farmers. A foreign government and the rebels it backed.'
      }
    },
    {
      phase: 'claim', kind: 'promise-check', eyebrow: 'VII · Who Decided? · Test the Claim', kc: LOE,
      title: 'An easy claim. Does it fit the evidence?',
      template: {
        itemLabel: 'Case', stampLabel: 'Does it fit?', textLabel: 'What happened',
        promise: { label: 'A first draft', text: 'When land is shared out, poor farmers win.', who: 'Our words, to be tested' },
        rows: [
          { item: 'Kerala, 1970', result: 'partly', resultText: 'Fits for some', text: 'Tenants got the land they rented. Many farm workers got only a hut plot.' },
          { item: 'China, 1950', result: 'partly', resultText: 'For a few years', text: 'Families got land. By 1958 officials ran it.' },
          { item: 'Iran, 1960s', result: 'partly', resultText: 'Fits for some', text: 'Tenants gained. Villagers who never rented got none.' },
          { item: 'Guatemala, 1954', result: 'broken', resultText: 'Did not last', text: 'Most of the land was taken back.' }
        ],
        verdict: { label: 'Your turn', text: 'Do not throw the claim away. Add **when**, **who** or **unless** until it fits.' }
      },
      notes: {
        minutes: 2,
        keys: ['A claim gets better when it is tested', 'Tenants against laborers', 'Shared against controlled', 'Fix it with when, who, unless'],
        land: [
          'Give pairs thirty seconds to rewrite the claim, then hear two versions.',
          'Two patterns come out: who counted as a tenant, and who had the last word afterward.'
        ],
        ask: 'What one word would make this claim true?',
        listenFor: '"Some," "sometimes," "at first," or "unless the state takes it over."',
        ap: 'Causation: an effect can be different for different people.'
      }
    },
    {
      phase: 'pageAgain', kind: 'good-for', eyebrow: 'VII · Who Decided? · Back to the Page', kc: LOD,
      title: 'Bad for rice. Very good for something else.',
      footer: 'Because this was made by **...** for **...**, it is useful for learning **...** but not for learning **...**',
      template: {
        quote: '"It reaped **36,956 jin** of early rice per mu."',
        source: 'Peking Review, Beijing, 19 August 1958, on a farm in Macheng County',
        gloss: 'Same page, same number. Now you know what was happening around it.',
        about: [
          { label: 'Who made it?', text: 'A magazine of the Chinese government' },
          { label: 'For whom?', text: 'Readers in other countries, in English' },
          { label: 'When?', text: 'In the first year of the Great Leap Forward' }
        ],
        good: { label: 'Good evidence for', items: ['What the government **wanted people to believe**', 'Which harvests the government **celebrated** in 1958'] },
        poor: { label: 'Poor evidence for', items: ['How much rice **really grew**', 'Whether people in Macheng had **enough to eat**'] }
      },
      notes: {
        minutes: 2,
        keys: ['Compare with the first guesses', 'Purpose explains the limit', 'Use the frame in the footer', 'The Skill Builder uses another source'],
        land: [
          'Put the class\'s guesses from section I beside this slide.',
          'The page also says that the high yield came from deep plowing, close planting and manure, "but more than this is clearly involved." It wants readers to credit socialist cooperation and the enthusiasm of collective farmers.',
          'If students ask how it was done: the historian Luo Pinghan writes that people from four work teams pulled up the rice from about eight mu of other fields, roots and all, and packed it into this one plot of about one mu. That is what the picture on the question slide imagines. It gets one thing wrong: Luo says that the plants were carried on doors and ladders, not on shoulder poles.',
          'Read the footer frame aloud together. Students use it on a different source in the Skill Builder and again in Checkpoint 2.'
        ],
        ask: 'Is a lie ever useful to a historian?',
        listenFor: 'Yes, if you know who told it, to whom and why.',
        ap: 'Skill 2.C: say how purpose or audience limits the use of a source.'
      }
    },
    {
      phase: 'retell', kind: 'land-question', eyebrow: 'VII · Who Decided? · Retell It', kc: LOE, retelling: true,
      title: 'Who gets the land?',
      template: {
        main: {
          name: 'China',
          steps: [
            { name: 'Promised', tone: 'gold', text: 'Trouble at home and Japan\'s invasion open the door. Communists offer **land**.' },
            { name: 'Shared', tone: 'green', text: 'After **1949**, families get landlords\' land.' },
            { name: 'Taken over', tone: 'red', text: 'By **1958**, officials run the communes.' },
            { name: 'Famine', tone: 'black', text: 'False numbers, too much grain taken, truth punished. **Millions** die.' }
          ]
        },
        otherLabel: 'And not only in China',
        places: [
          { name: 'Vietnam', communist: true, who: 'Communists', result: 'Shared, with executions. Then shared farms.' },
          { name: 'Ethiopia', communist: true, who: 'Soldiers, then communists', result: 'Rent ends. State control, war, famine.' },
          { name: 'Kerala', communist: true, who: 'Elected communists', result: 'Tenants gain. Laborers get little.' },
          { name: 'Iran', communist: false, who: 'A king', result: 'Tenants gain. Others leave for the cities.' },
          { name: 'Guatemala', communist: false, who: 'An elected president', result: 'Shared, then taken back.' }
        ]
      },
      notes: {
        minutes: 4,
        keys: ['Pairs: one tells China, one tells two places', 'Hide the slide; rebuild it', 'Listen for "because" and "so"', 'Solid red edge: communist-led', 'Dashed green edge: not communist-led'],
        land: [
          'Give pairs a minute to study, then blank the screen. One student retells China\'s line. The other picks two places and says who decided and what came of it.',
          'Correct these if you hear them: the Communists took land from farmers in 1949; weather caused the famine; only communists shared out land.'
        ],
        ask: 'What is the same in all six places? What is different?',
        listenFor: 'The same: many people farmed land that somebody else owned. (In northern Ethiopia most families were not tenants.) Different: who decided, and who had the last word afterward.'
      }
    },
    {
      phase: 'frame', kind: 'sentence-frame', eyebrow: 'VII · Who Decided? · Write a Cause and an Effect', kc: LOE,
      title: 'Who, why, and what came of it.',
      footer: 'Name a **person or a group**, not just a country. Use this shape in Checkpoint 2.',
      template: {
        largeLabels: true,
        frame: 'In {{a place}}, {{who decided}} shared out land because {{a reason}}. As a result, {{one effect}}, but {{a limit or a cost}}.',
        exampleLabel: 'Filled in, for China in 1950',
        example: 'In **China**, **the new Communist government** shared out land because **it had promised land to poor farmers who had helped it win**. As a result, **some 300 million people got land**, but **within a few years officials controlled it**.'
      },
      notes: {
        minutes: 0,
        keys: ['China is the example, not an answer', 'Checkpoint 2 asks for places outside China', '"But" is where the thinking shows'],
        land: [
          'The example is China on purpose. Checkpoint 2 asks for two places outside China, so it gives no answer away.',
          'Point at "because" and "but." The first gives the cause. The second gives the limit.'
        ],
        ask: 'Which slot is hardest to fill?',
        listenFor: 'Usually the last one. That is the one that turns a fact into an explanation.'
      }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Work Time · Modules 05, 06, 10',
      title: 'Now you do the history.',
      footer: 'In this order. Checkpoint 2 not finished in class? It is homework.',
      template: {
        modules: [
          { code: 'Module 05', name: 'Skill Builder', note: 'A stranger on a train talks about the Communists. What is he good evidence for?', url: LESSON },
          { code: 'Module 06', name: 'Checkpoint 1', note: 'How the Communists took power, and how the famine happened. On your own, no coach.', url: LESSON },
          { code: 'Module 10', name: 'Checkpoint 2', note: 'Two places outside China, and one source. Draft, work with Socrates, revise.', url: LESSON }
        ]
      },
      notes: {
        minutes: 25,
        keys: ['Skill Builder first', 'Checkpoint 1 alone, no coach', 'Checkpoint 2 can go home', 'Early finishers: 07, 08 or 09'],
        land: [
          'Launch all three at once, then circulate. Skill Builder about five minutes, Checkpoint 1 about ten, Checkpoint 2 with the rest.',
          'Checkpoint 1 is an independent check: no Socrates and no coach.',
          'Early finishers, optional: the Evidence Lab (07), the Primary Source (08), which is more of Peng Dehuai\'s letter, or BeInTheRoom (09), a county office in the autumn of 1959.'
        ],
        ask: 'Is there a "because" in your explanation?',
        listenFor: 'Checkpoint 1: links joined with "so." Checkpoint 2: a person or group who decided, and an effect that is not the same for everyone.'
      }
    },
    {
      phase: 'close', kind: 'frame-subtitle', kc: LOE,
      title: 'Land promised. Land shared. Land taken over. And not only in China.',
      subtitle: 'Next, Topic 8.5: in Vietnam the fight over land was also a fight to be free of France. How did colonies leave their empires?',
      notes: {
        minutes: 2,
        keys: ['Say the topic in one sentence', 'Hand off to 8.5'],
        land: [
          'Ask for the topic in one sentence. Leave the 8.5 question open.'
        ],
        ask: 'Who gets the land, who decides, and what happens next?',
        listenFor: 'In China the Communists promised land, shared it and took control of it, and a famine followed. Elsewhere communists, soldiers, a king and an elected president shared out land, with different results.'
      }
    }
  ]
};
})();
