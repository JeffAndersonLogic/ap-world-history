/*
 * Topic 8.6 canonical Teaching OS source.
 * CED: Fall 2026 pp. 149 and 150 (scripts/lib/ced-source/unit-8.js). Learning
 * objective G: explain how political changes in the period from c. 1900 to the
 * present led to territorial, demographic, and nationalist developments.
 * Learning objective H: explain the economic changes and continuities
 * resulting from the process of decolonization. Four Key Concepts:
 * KC-6.2.III.A.i, KC-6.2.III.A.ii, KC-6.3.I.C and KC-6.2.III.B.
 * Reasoning process: Continuity and Change. Suggested skill: 3.D, Claims and
 * Evidence in Sources.
 * Story: docs/TOPIC-8-6-STORY-DRAFT.md, approval delegated to the independent
 * reviewer loop (Jeff's standing rule of 2026-10-12). First & 10 "Who Holds the
 * Keys?" is written from the same story, and this deck retells it.
 * Wall version: New lines. New owners. Old ties. Who holds the keys?
 * Retelling slide: the key ring (phase 'retell').
 *
 * The thread is a real key: Lahore 1947, Jerusalem 1948, Nubia in the 1960s.
 * The same template (key-tag) comes back each time on purpose.
 *
 * Bridge only: how each colony won independence and Ghana (8.5), the
 * Non-Aligned Movement (8.2), proxy wars (8.3), land reform in China and
 * Vietnam (8.4), nonviolence and attacks on civilians as a method (8.7).
 * Pictures: topic-8-6-presentation-assets.js.
 *
 * Class dates: none on the schedule yet. Required modules: 02 First & 10, 05
 * Skill Builder, 06 Checkpoint 1 and 10 Checkpoint 2. When the schedule lists
 * 8.6, its modules must match outline.required and the Work Time pad.
 */
(function(){
const N = 'KC-6.2.III.A.i';
const D = 'KC-6.2.III.A.ii';
const E = 'KC-6.3.I.C';
const M = 'KC-6.2.III.B';
const G = 'Unit 8: Learning Objective G';
const H = 'Unit 8: Learning Objective H';
const LESSON = '../unit-8/lesson-8-6-newly-independent-states.html#modules';

window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '8.6',
    minutes: 90,
    title: 'Newly Independent States',
    subtitle: 'New lines. New owners. Old ties. Who holds the keys?',
    essentialQuestion: 'When an empire leaves, what changes, and what keeps going?',
    apFocus: 'Continuity and Change, with Claims and Evidence 3.D',
    endTarget: 'Students can explain how a new border made a new state and, in India or Palestine, drove people from their homes. They can explain one thing that changed and one thing that kept going in the economy after independence, and say how a fact supports, modifies or refutes an argument.'
  },

  priorities: {
    must: [
      'One question all day: who holds the keys now, and what kept going anyway?',
      'New borders made new states: Pakistan, Israel, Cambodia.',
      'In India and Palestine the new borders also made millions of refugees, in more than one direction.',
      'New governments took charge of the economy. Name one, and name what did not change.',
      'People kept moving to the country that used to rule them, and that kept a tie going.'
    ],
    should: [
      'Bring the key back each time: Lahore, Jerusalem, Nubia.',
      'Use Cambodia to keep "in some cases" honest: a new border does not always make refugees.',
      'Model support, modify and refute with Egypt before the Skill Builder.'
    ],
    could: [
      'Point students who want more depth to the deep reading.',
      'Offer the Evidence Lab, the Primary Source or the BeInTheRoom scenario to early finishers.',
      'Show the map: new states, refugees and the roads to the old rulers\' cities.'
    ]
  },

  outline: {
    required: ['02 First & 10', '05 Skill Builder', '06 Checkpoint 1', '10 Checkpoint 2'],
    sections: [
      { label: 'I', title: 'The keys at her waist', kc: G, points: [
        'Lahore, August 1947: a house is locked',
        'The question: who holds the keys now?'
      ] },
      { label: 'II', title: 'The key to the country', kc: N, points: [
        'India and Pakistan: five weeks, one line, two days late',
        'Palestine: a plan, a war, the State of Israel',
        'Cambodia: French Indochina becomes several states'
      ] },
      { label: 'III', title: 'The key to the house', kc: D, points: [
        'Partition: millions cross in both directions',
        'Jerusalem, 1948: Palestinian refugees',
        'Into Israel, 1948 to 1951'
      ] },
      { label: 'IV', title: 'The key to the economy', kc: E, points: [
        'Governments take control: canal, banks, oil, tea',
        'Egypt\'s dam, and the Nubians\' doors',
        'Tanzania: self-reliance',
        'Sri Lanka: a new owner, the same crop'
      ] },
      { label: 'V', title: 'The old door', kc: M, points: [
        'South Asians to Britain, Algerians to France, Filipinos to the United States',
        'What traveled both ways'
      ] },
      { label: 'VI', title: 'Whose argument holds?', kc: H, points: [
        'Nkrumah: run from outside',
        'Support, modify, refute'
      ] },
      { label: 'VII', title: 'Put it together', kc: G, points: [
        'Retell it: the key ring',
        'Use a fact to test an argument'
      ] }
    ],
    wrap: {
      title: 'Put it together',
      columns: ['What changed', 'What kept going'],
      rows: [
        { label: 'The country', cells: ['New governments in Pakistan, India, Israel and Cambodia', 'Lines that empires had drawn, or drew on the way out'] },
        { label: 'The house', cells: ['Millions of people forced out, and others moved in', 'Memory, claims, and in some families the key itself'] },
        { label: 'The economy', cells: ['Governments took over canals, banks, oil and estates', 'The same crops for sale; money from outside'] },
        { label: 'The old door', cells: ['New laws about who could come in', 'People still moved to the old ruler\'s cities and sent money home'] }
      ]
    },
    vocabulary: [
      { term: 'Partition', def: 'Dividing one land into separate states.' },
      { term: 'Radcliffe Line', def: 'The border drawn between India and Pakistan in 1947.' },
      { term: 'State of Israel', def: 'The Jewish state declared on 14 May 1948.' },
      { term: 'Displacement', def: 'Being forced out of your home.' },
      { term: 'Resettlement', def: 'Being settled in a new home.' },
      { term: 'Nakba', def: 'Arabic for "catastrophe": what Palestinians call the loss of their homes in 1948.' },
      { term: 'Nationalize', def: 'To make a company or a bank the property of the government.' },
      { term: 'Aswan High Dam', def: 'The giant dam on the Nile that Egypt finished in 1970.' },
      { term: 'Indira Gandhi', def: 'The prime minister of India who nationalized its largest banks in 1969.' },
      { term: 'Sirimavo Bandaranaike', def: 'The prime minister of Ceylon (Sri Lanka) whose government took over oil companies\' property and the tea estates.' },
      { term: 'Julius Nyerere', def: 'The president of Tanzania who called for self-reliance.' },
      { term: 'Metropole', def: 'The country that ruled an empire.' },
      { term: 'Remittances', def: 'Money that migrants send home.' },
      { term: 'Neo-colonialism', def: 'Nkrumah\'s word for a new state that is really directed from outside.' }
    ],
    watch: [
      { myth: '"Partition meant that Muslims moved to Pakistan."', fix: 'People fled both ways. Hindus and Sikhs left for India in the millions too.' },
      { myth: '"The UN created Israel with its borders."', fix: 'The UN voted for a plan. The lines of 1949 came from a war.' },
      { myth: '"Only one people lost their homes around 1948."', fix: 'About 700,000 Palestinians did. So did Jews who had to leave Iraq and other Arab countries. Teach each in its own right, not as a trade.' },
      { myth: '"Every new border made refugees."', fix: 'The CED says "in some cases." Cambodia in 1953 was not Punjab in 1947.' },
      { myth: '"Independence changed everything," or "it changed nothing."', fix: 'Ask for one change and one continuity every time.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the objectives, the myths.', students: 'Not projected.' },
    { id: 'beready', label: 'BeReady', range: '0-4', minutes: 4, teacher: 'Retrieve 8.5.', students: 'Answer from memory.' },
    { id: 'question', label: 'The Question', range: '4-5', minutes: 1, teacher: 'One picture, one question.', students: 'Predict: what would you lock?' },
    { id: 'roadmap', label: 'Road Map', range: '5-6', minutes: 1, teacher: 'Read the seven headers.', students: 'Set up a page: four keys.' },
    { id: 'first10', label: 'First & 10', range: '6-20', minutes: 14, teacher: 'Read "Who Holds the Keys?" in class.', students: 'Read, answer three questions, rate confidence.' },
    { id: 'keyLahore', label: 'I: The Keys at Her Waist', range: '20-22', minutes: 2, teacher: 'Tell it as a story.', students: 'Say why she kept the keys.' },
    { id: 'twodays', label: 'II: The Country', range: '22-31', minutes: 9, teacher: 'Three new states. Ask who drew each line.', students: 'Fill in the first key.' },
    { id: 'bothways', label: 'III: The House', range: '31-39', minutes: 8, teacher: 'Ask who left, who came, and why.', students: 'Fill in the second key.' },
    { id: 'levers', label: 'IV: The Economy', range: '39-52', minutes: 13, teacher: 'Ask who held it before, each time.', students: 'One change and one continuity.' },
    { id: 'doors', label: 'V: The Old Door', range: '52-56', minutes: 4, teacher: 'Why go there?', students: 'Name one tie that kept going.' },
    { id: 'argument', label: 'VI: The Argument', range: '56-60', minutes: 4, teacher: 'Model the three stamps.', students: 'Give the "because."' },
    { id: 'retell', label: 'VII: Retell It', range: '60-64', minutes: 4, teacher: 'Hide the board; rebuild it.', students: 'Retell in pairs.' },
    { id: 'worktime', label: 'Work Time', range: '64-88', minutes: 24, teacher: 'Launch three modules, then circulate.', students: 'Skill Builder, Checkpoint 1, Checkpoint 2.' },
    { id: 'close', label: 'Landing', range: '88-90', minutes: 2, teacher: 'One sentence, and the hand-off to 8.7.', students: 'Say the topic in one sentence.' }
  ],

  quickLaunch: [
    { label: 'Student Lesson 8.6', url: '../unit-8/lesson-8-6-newly-independent-states.html' },
    { label: 'First & 10', url: '../unit-8/first-and-10-topic-8-6-newly-independent-states-capture.html' },
    { label: 'Deep Reading', url: '../unit-8/deep-reading-topic-8-6-newly-independent-states.html' }
  ],
  projection: { storageKey: 'behistorical-topic-8-6-slide', title: 'Topic 8.6 Presentation', file: 'present-topic-8-6.html' },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'New lines. New owners. Old ties. Who holds the keys?',
      subtitle: 'Continuity and Change, with Claims and Evidence 3.D. Two learning objectives, four Key Concepts.',
      notes: {
        minutes: 2,
        keys: ['Spine: who held it, who holds it, what kept going', 'Four keys: country, house, economy, old door', 'Refugees went both ways', '"In some cases": Cambodia', 'Three real keys come back', 'Palestine and Israel: both peoples, named numbers'],
        land: [
          'CED pp. 149 and 150. Objective G: "Explain how political changes in the period from c. 1900 to the present led to territorial, demographic, and nationalist developments." Objective H: "Explain the economic changes and continuities resulting from the process of decolonization."',
          'KC-6.2.III.A.i: redrawing boundaries led to new states. KC-6.2.III.A.ii: in some cases it also led to conflict, displacement and resettlement. The Partition of India and the creation of Israel are named in the Key Concept itself, so both are required.',
          'KC-6.3.I.C: governments often took a strong role in guiding economic life to promote development. KC-6.2.III.B: migration to the metropole kept cultural and economic ties going after empire.',
          'The ten named examples are optional. All ten are here, at different lengths.',
          'You may have students whose families lived this history. Set the tone early: people on more than one side lost homes and lives, and we will say so with names and numbers. Where historians disagree, the slides say that too.',
          'This topic includes killing and expulsion. Name them plainly, without detail.'
        ],
        ask: 'Can you say the wall version from memory before the bell?',
        listenFor: 'For you, not for students.',
        ap: 'The CED\'s reasoning process is Continuity and Change. The suggested skill is 3.D: explain how claims or evidence support, modify or refute a source\'s argument.'
      }
    },
    {
      phase: 'beready', kind: 'beready-recall', eyebrow: 'BeReady · No Notes',
      title: 'Pull the story back from memory.',
      template: {
        questions: [
          { label: 'Topic 8.5', text: 'Name one colony that left its empire by talks, and one that left by war.' },
          { label: 'Topic 8.5', text: 'In 1940, what did the Muslim League ask for in British India?' },
          { label: 'Topic 8.5', text: 'What did Nasser take over in 1956?' }
        ],
        turn: 'The flags changed. Most of the borders did not. What did the new countries do with what the **empires had left them**?'
      },
      notes: {
        minutes: 4,
        keys: ['Fast answers, no reteaching', 'Talks: India, Ghana. War: Algeria, Vietnam, Angola', 'Separate states where most people were Muslim', 'The Suez Canal company', 'Leave the last question open'],
        land: [
          'No notes. Take fast answers and do not reteach.',
          'Accept for the second question: independent states where most people were Muslim; Pakistan.',
          'The last question is the one that Topic 8.5 ended with.'
        ],
        ask: 'If you had just won a country, what would you check first?',
        listenFor: 'The army, the money, the food, the borders. Keep the list. Most of it comes up today.',
        ap: 'Retrieval plus bridge: the last line is 8.5\'s hand-off.'
      }
    },
    {
      phase: 'question', kind: 'frame-question', eyebrow: 'Today\'s Question',
      title: 'Who holds the keys?',
      subtitle: 'When an empire leaves, what changes, and what keeps going?',
      notes: {
        minutes: 1,
        keys: ['One question for the whole day', 'Some keys are real, some are a figure of speech', 'Take one prediction'],
        land: [
          'Read the two questions aloud. The first is the story. The second is the history.',
          'Say that three of today\'s keys are real objects that real people carried or left behind.',
          'The picture is a reconstruction, not a photograph. Ask what the class sees: a locked door, a woman walking away, and keys at her waist. Do not tell her story yet. It comes after the reading.'
        ],
        ask: 'You have to leave home today and you think you will be back in a week. What do you do with your key?',
        listenFor: 'Keep it. Give it to a neighbor. Hide it. All of these come up today.'
      }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Today\'s Road Map', title: 'Where we are going today.',
      template: {
        question: 'When an empire leaves, what changes, and what keeps going?',
        stops: [
          { label: 'I', text: 'The keys at her waist' },
          { label: 'II', text: 'The key to the country' },
          { label: 'III', text: 'The key to the house' },
          { label: 'IV', text: 'The key to the economy' },
          { label: 'V', text: 'The old door' },
          { label: 'VI', text: 'Whose argument holds?' },
          { label: 'VII', text: 'Put it together' }
        ],
        thenLabel: 'Then',
        then: 'Skill Builder · Checkpoint 1 · Checkpoint 2'
      },
      notes: {
        minutes: 1,
        keys: ['Read the seven headers aloud', 'Page: four columns, one per key', 'Three rows: before, after, kept going'],
        land: [
          'Read the headers aloud. Every story slide names its section.',
          'Have students set up a page with four columns (country, house, economy, old door) and three rows (held it before, holds it after, kept going). This is the same shape as the retelling slide.'
        ],
        ask: 'Which header do you not understand yet?',
        listenFor: 'Often the first one. Good. The reading opens with it.'
      }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10',
      title: 'Read to find out who holds the keys.',
      subtitle: 'At each new key: who held it before, who holds it now, and what kept going anyway?',
      action: { label: 'Open First & 10', url: '../unit-8/first-and-10-topic-8-6-newly-independent-states-capture.html' },
      notes: {
        minutes: 14,
        keys: ['Read "Who Holds the Keys?" in class', 'Four columns, three rows', 'Question 1: a border and two groups of people', 'Question 2: a change and a continuity', 'Answers reach Canvas via Gather'],
        land: [
          'Students read in class. The slides that follow retell the reading with evidence, so they are retrieval, not a first telling.',
          'Circulate for answers to question 1 that name only one group of people. Ask: who else had to move?',
          'For question 2, if a student writes only the change, ask: what did the country still sell, or still need?'
        ],
        ask: 'Which key in the reading has no door left to open?',
        listenFor: 'The grandmother\'s, in Lahore. Some will say the Nubians\' wooden keys, whose doors are under a lake. Both are right.'
      }
    },
    {
      phase: 'keyLahore', kind: 'key-tag', eyebrow: 'I · The Keys at Her Waist', kc: G,
      title: 'She locked the door because she was coming back.',
      template: {
        key: 'house', whose: 'A grandmother\'s house keys', place: 'Lahore, British India', when: 'August 1947',
        quote: 'She "locked up her house, tucked her keys into her waist and walked out."',
        by: 'Her granddaughter, Ritu Menon, writing in 2017',
        steps: [
          'She was Hindu. She was sure that Lahore would be in **India**.',
          'Rioting broke out. She took a few clothes, some gold and a hamper of spices and home remedies.',
          'On 17 August the border was announced. Lahore was in **Pakistan**.'
        ],
        opens: 'Nothing. "She figured she\'d soon be back," her granddaughter wrote. "She never returned."'
      },
      notes: {
        minutes: 2,
        keys: ['Tell it, do not read it', 'She did not know which country she was in', 'Locked, not sold: she expected to return', 'The keys: told two ways'],
        land: [
          'The account is by Ritu Menon, a writer and publisher in India, in the Daily Star of Dhaka, 24 August 2017. She says that her grandmother lived the rest of her life moving between her sons\' homes.',
          'Menon has told it more than once. In a later essay her grandmother leaves the keys with a neighbor, saying that she will return soon. Family stories change as they are retold. What does not change is that she expected to come back. Tell students this: it is good practice with a source.'
        ],
        ask: 'What does a locked door tell you about what she expected?',
        listenFor: 'You do not lock a house that you are leaving for good. She thought this was for a few days.',
        ap: 'One family is not proof of what millions did. It shows us what to ask about the millions.'
      }
    },
    {
      phase: 'twodays', kind: 'line-days', eyebrow: 'II · The Key to the Country · India and Pakistan', kc: N,
      title: 'For two days, nobody would tell them which country they were in.',
      template: {
        gapLabel: 'Independent, and the map is a secret',
        days: [
          { month: 'July 1947', day: '8', text: '**Cyril Radcliffe**, a British lawyer, arrives. He has never been to India.' },
          { month: 'August', day: '12', text: 'After about **five weeks**, the line through Punjab is ready.' },
          { month: 'August', day: '15', gap: true, text: 'Independence Day. Flags, crowds, speeches.' },
          { month: 'August', day: '16', gap: true, text: 'That evening leaders of both countries see the map. The people do not.' },
          { month: 'August', day: '17', key: true, text: 'The line is **announced**. Many have already fled. Now millions do.' }
        ],
        notes: [
          '**Partition:** dividing one land into separate states. Two big provinces, Punjab and Bengal, were cut in two.',
          '**Pakistan** came out in two pieces, with about a thousand miles of India between them.'
        ]
      },
      notes: {
        minutes: 3,
        keys: ['Five weeks, one lawyer', 'Ready 12 August, announced 17 August', 'Pakistan celebrates on the 14th, India on the 15th', 'Many had already begun to flee', 'Who drew it? The empire, on its way out'],
        land: [
          'Radcliffe had four Indian judges beside him for each province, two chosen by the Congress and two by the Muslim League. They could not agree, so he decided.',
          'Mountbatten, the last viceroy, wanted the celebrations to come before the bad news. Historians still argue about how much harm the delay did.',
          'Pakistan held its ceremony on 14 August. By law both countries became independent at the same moment, as 15 August began.',
          'Violence had started months before in some places. The announcement made it worse; it did not begin it.',
          'The eastern half of Pakistan became a new country, Bangladesh, in 1971.'
        ],
        ask: 'Who held the key to the country on 16 August?',
        listenFor: 'The new governments had the power, and that evening their leaders were shown the line. Ordinary people still did not know whose laws they were under.',
        ap: 'KC-6.2.III.A.i: "The redrawing of political boundaries after the withdrawal of former colonial authorities led to the creation of new states."'
      }
    },
    {
      phase: 'shares', kind: 'share-bars', eyebrow: 'II · The Key to the Country · Palestine', kc: N,
      title: 'The UN drew one map. A war drew another.',
      template: {
        rows: [
          { label: 'The people', when: 'about 1945', parts: [
            { name: 'Arab', text: 'about two thirds', share: 67, tone: 'b' }, { name: 'Jewish', text: 'about one third', share: 33, tone: 'a' } ] },
          { label: 'The UN plan', when: '29 November 1947', note: 'The vote: **33 to 13**. Jewish leaders accept. Arab leaders refuse. War breaks out.', parts: [
            { name: 'Arab state', text: 'about 43 percent of the land', share: 43, tone: 'b' }, { name: 'Jewish state', text: 'about 56 percent of the land', share: 56, tone: 'a' } ] },
          { label: 'After the war', when: '1949', note: 'Israel was declared on **14 May 1948**. The Arab state in the plan was **never set up**.', parts: [
            { name: 'Jordan, Egypt', text: 'about 22 percent', share: 22, tone: 'c' }, { name: 'Israel', text: 'about 78 percent of the land', share: 78, tone: 'a' } ] }
        ]
      },
      notes: {
        minutes: 3,
        keys: ['Two thirds, one third', 'Accepted by one side, refused by the other', 'Israel declared 14 May 1948', 'The 1949 lines came from a war', 'Jerusalem was meant to be under the UN'],
        land: [
          'Britain had ruled Palestine since the First World War. Jews and Arabs both called it their homeland. Many Jews had come to build a national home, and many had fled Europe, where the Nazis murdered six million Jews. Arabs had been the great majority for centuries.',
          'Why accept? It gave a state to a people without one, after the Holocaust. Why refuse? Arabs were the majority, and the plan gave the larger share of the land to the other side. Students should be able to give both reasons fairly.',
          'The last one percent of the plan was Jerusalem and the towns around it, to be run by the UN. That did not happen either. In 1949 the city was split between Israel and Jordan.',
          'After Israel was declared, the armies of Egypt, Syria, Iraq, Lebanon and Transjordan (soon called Jordan) entered the war. Jordan kept the West Bank and Egypt held Gaza.',
          'These numbers are the UN\'s own for 1945 and 1947. The 78 percent is the usual figure for the lines of 1949.'
        ],
        ask: 'Which bar came from a vote, and which from a war?',
        listenFor: 'The second from a vote, the third from a war. So "the UN created Israel" leaves out most of the story.'
      }
    },
    {
      phase: 'mat', kind: 'key-tag', eyebrow: 'II · The Key to the Country · Britain Leaves Palestine', kc: N,
      title: 'The day Britain left, nobody had agreed who got the keys.',
      template: {
        key: 'house', whose: 'The keys to a British office', place: 'Jerusalem', when: '14 May 1948',
        quote: '"And to whom do you intend to give the keys to your office?" "I shall leave them **under the mat**."',
        by: 'A reporter and Sir Henry Gurney, as the story is told',
        steps: [
          'In India there was a ceremony, and a government to hand the country to.',
          'In Palestine, Arabs and Jews were already at **war**.',
          'That afternoon Jewish leaders declared the **State of Israel**.'
        ],
        opensLabel: 'So who got the key to the country?',
        opens: 'The side that could hold the land. The war, not the handover, decided the border.'
      },
      notes: {
        minutes: 1,
        keys: ['Gurney: chief secretary', 'A story told later: say so', 'Compare New Delhi, August 1947'],
        land: [
          'The exchange is printed by the historian Avi Shlaim, in the Journal of Palestine Studies in 1987. He took it from another writer, so call it a story that is told, not a recording.',
          'Sir Henry Gurney was the chief secretary of the British government in Palestine.'
        ],
        ask: 'What does a country need before someone can hand you the keys?',
        listenFor: 'Borders that people accept, one government, an army or police, people who agree who "we" are.'
      }
    },
    {
      phase: 'cambodia', kind: 'branch-tree', eyebrow: 'II · The Key to the Country · Cambodia', kc: N,
      title: 'French Indochina becomes several states.',
      footer: 'A new border does **not always** make refugees. Nobody fled by the million here in 1953.',
      template: {
        claimLabel: 'Before', claim: '**French Indochina**: three countries, ruled together.',
        branches: [
          { label: 'Cambodia', note: 'King Sihanouk demands full independence and wins it in 1953', items: ['Inside French-drawn lines'] },
          { label: 'Laos', note: 'Independent by 1954', items: ['Inside French-drawn lines'] },
          { label: 'Vietnam', note: 'Gets land in 1949 that Cambodia claimed too', items: ['Divided in 1954 (8.5)'] }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Empire drew the lines', 'Sihanouk: see-uh-nook', 'The Mekong land went to Vietnam, 1949', '"In some cases," says the CED', 'Later wars did drive Cambodians out'],
        land: [
          'France had governed these places together. When it let go, the lines inside the colony became borders between countries.',
          'The land around the mouth of the Mekong was the French colony of Cochinchina. In 1949 France joined it to Vietnam. Many Khmer, the largest people of Cambodia, lived there, and some Cambodians still call it "lower Cambodia." Vietnamese people also had a long history there.',
          'Keep the date in the footer. In the 1970s war and then a murderous government drove hundreds of thousands of Cambodians across the border. That is a later story.'
        ],
        ask: 'Cambodia became a new state too. Why was there no flight of millions?',
        listenFor: 'The line mostly followed one that was already there, and it did not cut through the middle of a people at war with itself, as in Punjab.'
      }
    },
    {
      phase: 'bothways', kind: 'both-ways', eyebrow: 'III · The Key to the House · Partition', kc: D,
      title: 'The line was crossed in both directions.',
      template: {
        left: { name: 'Pakistan', note: 'Most people are Muslim' }, right: { name: 'India', note: 'Most people are Hindu' },
        border: 'The Radcliffe Line',
        flows: [
          { who: 'Hindus and Sikhs', dir: 'right', text: 'leave homes, farms and shops in Pakistan' },
          { who: 'Muslims', dir: 'left', text: 'leave homes, farms and shops in India' }
        ],
        counts: [
          { number: '14.5 million', text: 'moved by 1951, by train, by ox cart and on foot.' },
          { number: '200,000 to 2 million', text: 'died. Nobody counted. Many historians say about **one million**.' },
          { number: 'One front door', text: 'Families who had fled one way were often given houses left by families who fled the other.' }
        ]
      },
      notes: {
        minutes: 3,
        keys: ['Both ways, all three faiths', 'Mobs on every side', 'A range, because nobody counted', 'Displacement and resettlement, one house', 'Bengal too, over years'],
        land: [
          'Displacement is being forced out. Resettlement is being settled somewhere new. In Lahore and Delhi the same house could be part of both.',
          'The 14.5 million comes from comparing censuses (Bharadwaj, Khwaja and Mian). The same study estimates that about 17.9 million set out. The gap of more than three million is people who were never counted as arriving.',
          'Most people in Punjab fled within a few months. In Bengal the movement went on for years.',
          'Some people hid neighbors of another faith. Others attacked people they had lived beside all their lives. Both are well documented.'
        ],
        ask: 'Why would people who had lived side by side for generations run in opposite directions?',
        listenFor: 'They were afraid of being a minority that nobody would protect, and the violence made the fear worse. The line turned neighbors into outsiders.',
        ap: 'KC-6.2.III.A.ii: "in some cases led to conflict as well as population displacement and/or resettlements." Partition and Israel are named in it.'
      }
    },
    {
      phase: 'keyJerusalem', kind: 'key-tag', eyebrow: 'III · The Key to the House · Jerusalem', kc: D,
      title: 'They left the key with someone they trusted.',
      template: {
        key: 'house', whose: 'The Karmi family\'s key', place: 'Jerusalem', when: 'Late April 1948',
        quote: '"Mind you look after the house until I come back."',
        by: 'Ghada Karmi\'s father to Fatima, who worked for the family',
        steps: [
          'Ghada was **eight**. The family were Palestinian Arabs. Gunfire had almost emptied their street.',
          'They took a few clothes and left in a taxi, bound for Damascus, in Syria.',
          'Israel won that part of the city. The family could not go back. Fatima became a **refugee** too.'
        ],
        opens: 'The house was still there. Years later Ghada found it. Other people were living in it.'
      },
      notes: {
        minutes: 2,
        keys: ['Same move as Lahore: back soon', 'A child\'s memory, written by an adult', 'Her teddy bear and her dog stayed', 'Ask who lived there next'],
        land: [
          'From Ghada Karmi\'s memoir, In Search of Fatima (2002). Her mother gave Fatima the key. The family could never agree on the exact day they left.',
          'Karmi is a doctor and a well-known speaker for the Palestinian cause. That is part of her point of view, and it does not make her memory of the day untrue. A good reader keeps both in mind.',
          'The next slides give the larger numbers, and then the people who came into Israel.'
        ],
        ask: 'What is the same about this key and the one in Lahore?',
        listenFor: 'Both families thought that it was for a short time. Neither went back. A border or a war decided who could return.'
      }
    },
    {
      phase: 'refugees', kind: 'story-scene', eyebrow: 'III · The Key to the House · Palestinians, 1948', kc: D,
      title: 'About 700,000 Palestinians lost their homes.',
      footer: 'Palestinians call it the **Nakba**, the catastrophe. Israelis call the war their **War of Independence**.',
      template: {
        steps: [
          { label: 'Why', text: 'Some fled the **fighting** or the fear of it. Others were **driven out** by Jewish and then Israeli forces.' },
          { label: 'Debate', text: 'Historians agree that both happened. They argue about **how much was planned**.' },
          { label: 'Where', text: 'To the West Bank, Gaza, Jordan, Lebanon and Syria. Many lived in **tents**.' },
          { label: 'After', key: true, text: 'Israel did **not let most return**. Their children and grandchildren are still counted as refugees.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['About 711,000 by the UN\'s estimate', 'Flight and expulsion: both', 'Two names for one war', 'Return is still disputed today'],
        land: [
          'The UN\'s own commission estimated about 711,000 in 1949. Another UN group said 726,000.',
          'On 9 April 1948 Jewish fighters killed about a hundred villagers, women and children among them, in Deir Yassin, near Jerusalem, and the news spread fear. Four days later Arab fighters killed about 78 people, most of them Jewish doctors, nurses and patients, in a convoy to a Jerusalem hospital. Use these only if students ask why people were so afraid.',
          'In December 1948 the UN said that refugees who wished to live in peace with their neighbors should be allowed to return. Israel answered that this could only be settled as part of a peace agreement.',
          'Use both names for the war and say who uses each.'
        ],
        ask: 'Why can one war have two names?',
        listenFor: 'The same events gave one people a state and cost another people their homes.'
      }
    },
    {
      phase: 'intoIsrael', kind: 'story-scene', eyebrow: 'III · The Key to the House · Into Israel', kc: D,
      title: 'In the same years, almost 700,000 Jews arrived.',
      template: {
        side: 'left', theme: 'paper',
        steps: [
          { label: 'Europe', text: 'Many had **survived the Holocaust** and had no home to go back to.' },
          { label: 'Arab lands', text: 'Life had become **dangerous** for Jews in Iraq, Yemen, Egypt and other countries.' },
          { label: 'Iraq', key: true, text: 'Leave, and **give up your citizenship**. In 1951 their property was frozen. About 120,000 left.' },
          { label: 'At first', text: 'Many newcomers lived for years in camps of **tents and huts**.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['1948 to 1951: Israel\'s Jewish population doubles', 'Resettlement, and another displacement', 'Iraq\'s Jews: a community over 2,000 years old', 'Not a trade: different people, different causes'],
        land: [
          'One of them was a boy of ten from Baghdad, later named Baruch Meiri. He remembered a taxi and a very long line at the airport. In the hard winter that followed, a flood carried away the tent that his family lived in. He tells this in the deep reading.',
          'Jews had lived in Iraq for more than two thousand years. After 1948 they faced arrests, lost jobs and threats. Once most had signed up to leave, the government froze what they owned.',
          'Some Jews from Arab countries wanted to come to Israel. Others felt they had no choice. Often both were true.',
          'Some of the newcomers were housed in homes that Palestinians had left. Students may notice that this is what happened in Lahore and Delhi.',
          'Do not present this as an exchange that balances the slide before. Each group lost homes for its own reasons, and each deserves its own sentence.'
        ],
        ask: 'Is this displacement or resettlement?',
        listenFor: 'Both. They were pushed out of one place and settled in another.',
        ap: 'The Key Concept says "displacement and/or resettlements." One war in this case, two movements.'
      }
    },
    {
      phase: 'levers', kind: 'state-levers', eyebrow: 'IV · The Key to the Economy', kc: E,
      title: 'New governments reached for the controls.',
      footer: 'To **nationalize** is to make something the property of the government. Read the bottom line on each lever: who held it **before**?',
      template: {
        plate: 'Four new states, 1956 to 1975',
        levers: [
          { name: 'Canal', year: 'Egypt, 1956', took: 'Nasser takes the Suez Canal company', from: 'French investors, British government' },
          { name: 'Oil', year: 'Sri Lanka, 1961', took: 'Bandaranaike sets up a state oil company', from: 'US and British firms' },
          { name: 'Banks', year: 'Tanzania, 1967', took: 'Nyerere\'s government takes the banks', from: 'Mostly foreign owners' },
          { name: 'Banks', year: 'India, 1969', took: 'Indira Gandhi takes the 14 largest Indian-owned private banks', from: 'Indian business owners', key: true },
          { name: 'Tea', year: 'Sri Lanka, 1975', took: 'The government takes the big estates', from: 'British and local companies' }
        ]
      },
      notes: {
        minutes: 3,
        keys: ['Why? Colonies were run to send out raw goods', 'From whom? Look at India', 'Ceylon became Sri Lanka in 1972', 'India: 1,800 rural branches to 35,000', 'Strong role, not one system'],
        land: [
          'Many colonies had been run to send out a few raw goods, and much of what was worth owning belonged to outsiders. So leaders turned to the one tool they now had, the government.',
          'India is the lit lever because its bank owners were Indian. The goal was not only to push out foreigners. The banks lent mostly to big business, and few had an office in a village. There were about 1,800 rural branches in 1969 and about 35,000 in 1991. One well-known study found that the new branches helped to lower poverty in the countryside. Other economists doubt it, because other programs for the poor grew in the same years. Poverty did not end: by the government\'s count, more than half of all Indians were poor in 1974, and about 36 percent still were in 1994.',
          'Bandaranaike was the first woman in the world to be elected prime minister, in 1960. When her government took over American and British oil property, the United States cut off aid.',
          'These governments were not all alike. India and Ceylon held free elections. Egypt and Tanzania each had one ruling party.'
        ],
        ask: 'Which lever surprises you, and why?',
        listenFor: 'India\'s banks, because the owners were not foreigners.',
        ap: 'KC-6.3.I.C: "governments often took on a strong role in guiding economic life to promote development."'
      }
    },
    {
      phase: 'egypt', kind: 'story-scene', eyebrow: 'IV · The Key to the Economy · Egypt', kc: E,
      title: 'Egypt: a canal to pay for a dam.',
      template: {
        steps: [
          { label: 'The plan', text: 'Nasser wants a giant **dam at Aswan**: water for farms, power for factories.' },
          { label: 'July 1956', text: 'The United States and Britain **take back** their offer of money.' },
          { label: 'A week later', key: true, text: 'Nasser **nationalizes the canal company**. Ships\' fees will pay, he says.' },
          { label: 'From 1958', text: 'The **Soviet Union** lends money and sends engineers.' },
          { label: '1970', text: 'Finished. Soon it makes about **half** of Egypt\'s electricity.' }
        ]
      },
      notes: {
        minutes: 3,
        keys: ['19 July: offer withdrawn. 26 July: canal taken', 'Owners were promised payment', 'Britain, France and Israel attacked that autumn (8.5)', 'New lender, still a lender', 'Keep this case for section VI'],
        land: [
          'Topic 8.5 told how Nasser took the canal. Today\'s question is what he wanted it for.',
          'The dam ended the yearly flood, stored water against drought and brought electric light to many villages. It also held back the rich mud that had fed the fields.',
          'Students will use this case to test an argument in section VI, so make sure that everyone has the order right: money withdrawn, canal taken, Soviet loan.'
        ],
        ask: 'Did Egypt stop depending on outsiders?',
        listenFor: 'Partly. It ran its own canal. But it still needed a foreign loan and foreign engineers, and it changed who they were.'
      }
    },
    {
      phase: 'keyNubia', kind: 'key-tag', eyebrow: 'IV · The Key to the Economy · What the Dam Cost', kc: E,
      title: 'Some took the key out of a door that would be under water.',
      template: {
        key: 'wood', whose: 'A wooden door key', place: 'Near Wadi Halfa, Sudan', when: '1964',
        quote: 'They were keen to take the wooden keys "as souvenirs and also **to remember the life they had left behind**."',
        by: 'Rogia al-Shafee, a Sudanese writer, 2018',
        steps: [
          'The lake behind the dam would cover the villages of about **100,000 Nubians**.',
          'Their governments moved them to new towns, some of them hundreds of miles away.',
          'On the last day some got off the train for **one more look** at home.'
        ],
        opens: 'Nothing. The doors are at the bottom of a lake.'
      },
      notes: {
        minutes: 2,
        keys: ['About 100,000, two countries', 'Development had a price, and some paid more', 'Third real key today', 'The temples were moved stone by stone: BeSurreal'],
        land: [
          'About 50,000 people were moved in Egypt, to Kom Ombo, north of Aswan. Estimates for Sudan run from 40,000 to 70,000. Many of those went to Khashm el-Girba, in the east of the country.',
          'The wooden keys come from an article about the Sudanese side, in the magazine Sudanow. The picture is a reconstruction, not a photograph: the article names the keys, and nobody photographed this moment.',
          'Nobody crossed a new border here. Their own governments moved them. So not all displacement in new states came from a border.'
        ],
        ask: 'The dam gave power to millions of people. Who decided that the Nubians should pay for it?',
        listenFor: 'The government of Egypt, with Sudan\'s agreement. The Nubians were not asked. A new government can do what an empire did.'
      }
    },
    {
      phase: 'tanzania', kind: 'promise-check', eyebrow: 'IV · The Key to the Economy · Tanzania', kc: E,
      title: 'Tanzania tried to depend on itself.',
      template: {
        promise: { label: 'The promise', quoted: true, text: 'Independence means self-reliance. Independence cannot be real if a nation depends upon gifts and loans from another for its development.', who: 'The Arusha Declaration, Julius Nyerere\'s party', when: 'February 1967' },
        rows: [
          { item: 'Own it ourselves', result: 'kept', text: 'The government took over the **banks** and big companies within days.' },
          { item: 'Work together in villages', result: 'broken', resultText: 'By force', text: 'People were asked, and few came. From **1973** the government ordered millions to move.' },
          { item: 'Schools', result: 'partly', resultText: 'Mostly', text: 'By the government\'s count, about **four in five** adults could read by 1981.' },
          { item: 'Stand on our own feet', result: 'partly', text: 'Still sold coffee, cotton and sisal abroad. Still took **foreign aid**, which the plan allowed but did not want to lean on.' }
        ],
        verdict: { label: 'Verdict', text: 'Real gains in schooling. Slow growth. Families were first asked to move, then forced.' }
      },
      notes: {
        minutes: 3,
        keys: ['Nyerere: nyuh-rair-ay', 'Arusha Declaration, 5 February 1967', 'Ujamaa: "familyhood"', 'Asked, then ordered', 'The stamps are our judgment: argue with them'],
        land: [
          'Ujamaa is a Swahili word for familyhood. The idea was that families would live close together, share work and share a school, a clinic and clean water.',
          'Estimates of how many people were moved by 1976 run from five million to more than nine million. In many places officials burned or broke old houses so that people would not go back.',
          'Scholars who count the economy a failure still point to schooling and to a strong sense of being one nation. Kenya, next door, grew faster.',
          'More of the declaration is in the Primary Source module.'
        ],
        ask: 'Would you change one of the stamps? What fact would you use?',
        listenFor: 'Any change with a fact behind it. That is the skill for today.'
      }
    },
    {
      phase: 'ceylon', kind: 'continuity-change', eyebrow: 'IV · The Key to the Economy · Sri Lanka', kc: E,
      title: 'The owner changed. The crop did not.',
      footer: 'One sentence can hold both: "**Although** the government took over the tea estates, the country **still** ..."',
      template: {
        date: '1975',
        before: { tag: 'Before', items: ['Many big tea estates belong to British companies', 'Profits can leave the country'] },
        after: { tag: 'After', items: ['The government owns the estates', 'Decisions are made in Colombo, the capital'] },
        continued: { tag: 'Kept going', items: ['Tea is still 44 percent of what the country earns abroad (1976)', 'Buyers in other countries still set the price'] }
      },
      notes: {
        minutes: 2,
        keys: ['Ceylon, then Sri Lanka from 1972', 'A change and a continuity in one place', 'British planters began it in the 1800s', 'This is Checkpoint 2\'s shape'],
        land: [
          'British planters turned the hills to tea in the 1800s. Most of the pickers were Tamils, brought from southern India, and they went on picking under the new owner.',
          'The 44 percent is a World Bank figure for 1976, the year after the estates were taken over.',
          'The same test works for Egypt and Tanzania: who owns it now, and what does the country still sell?'
        ],
        ask: 'If you own the farm but not the price, how much have you gained?',
        listenFor: 'Something: you keep the profit and make the decisions. But a fall in the price can still hurt the whole country.',
        ap: 'Objective H asks for changes and continuities. This slide is the model.'
      }
    },
    {
      phase: 'doors', kind: 'story-scene', eyebrow: 'V · The Old Door', kc: M,
      title: 'Three roads to the country that used to rule them.',
      footer: 'Historians call the country that ruled an empire the **metropole**.',
      template: {
        theme: 'paper',
        steps: [
          { label: 'To Britain', text: 'From India and Pakistan, to mills, buses and hospitals. About **450,000** by 1971.' },
          { label: 'To France', key: true, text: 'From Algeria, to car plants and building sites. **211,000** in 1954. **710,000** in 1975.' },
          { label: 'To the United States', text: 'From the Philippines, to hospitals. About **25,000** nurses, 1966 to 1985.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Metropole: say it, define it', 'Algeria: a war, and still the number grew', 'US ruled the Philippines 1898 to 1946', 'Doors can be narrowed: 1962, 1973', 'This key is a figure of speech'],
        land: [
          'Britain: a law of 1948 let people from the empire and the former colonies live and work there. A law of 1962 narrowed that. The 1971 number is for England and Wales, and it includes some people born in India to British families.',
          'France: Algeria fought for more than seven years to leave, and the number of Algerians in France more than tripled between 1954 and 1975. In 1973 Algeria\'s own government stopped sending workers, after racist attacks.',
          'United States: American rulers opened nursing schools in the Philippines that taught in English. A new immigration law in 1965 opened the door wider, and hospitals were short of nurses.'
        ],
        ask: 'Why go to the country that had ruled you?',
        listenFor: 'You know the language, you have a cousin there, there is work, and the law lets you in. The empire had built the road.',
        ap: 'KC-6.2.III.B: migration "maintained cultural and economic ties between the colony and the metropole even after the dissolution of empires."'
      }
    },
    {
      phase: 'ties', kind: 'story-scene', eyebrow: 'V · The Old Door · What Kept Going', kc: M,
      title: 'The empire ended. The traffic did not.',
      footer: 'Find one **economic** tie and one **cultural** tie.',
      template: {
        side: 'left',
        steps: [
          { label: 'Out', text: '**Workers**, and with them their languages, foods, music and faiths.' },
          { label: 'Home', key: true, text: '**Remittances**: money sent home for food, school and a new house.' },
          { label: 'Who', text: 'South Asians in Britain, Algerians in France, Filipinos in the United States.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Remittances: economic', 'Language, food, faith: cultural', 'The tie ran both ways', 'Continuity, with new rules'],
        land: [
          'This is the continuity that the Key Concept names. Formal rule had ended, and the connection went on.',
          'The picture is a reconstruction of a night shift in a woolen mill in Bradford, in the north of England. Many men from Pakistan and India worked nights there and sent part of their pay home.',
          'It was not equal. Many migrants did the work that others did not want, lived in crowded or poor housing and met racism.'
        ],
        ask: 'Who gained from this road?',
        listenFor: 'Migrants\' families, and also the old ruler\'s country, which got workers and nurses that someone else had raised and trained.'
      }
    },
    {
      phase: 'argument', kind: 'argument-test', eyebrow: 'VI · Whose Argument Holds?', kc: H,
      title: 'Did new countries get all the keys? Test it with Egypt.',
      template: {
        claim: 'A new state may look independent. But "in reality its economic system and thus its political policy is directed **from outside**."',
        by: 'Kwame Nkrumah, leader of Ghana, Neo-Colonialism, 1965. The words before the quotation are our short version.',
        cards: [
          { verdict: 'supports', name: 'The offer, July 1956', fact: 'The United States and Britain take back the money for the dam.', because: 'leaders in other countries could take away the money for Egypt\'s biggest plan.' },
          { verdict: 'refutes', name: 'The canal, a week later', fact: 'Nasser nationalizes the canal company, and Egypt keeps it.', because: 'Egypt chose this policy itself, against the wishes of Britain and France.' },
          { verdict: 'modifies', name: 'The Soviet loan, 1958', fact: 'Egypt builds the dam with Soviet money and engineers.', because: 'it still needed outside help, but it could choose between lenders.' }
        ]
      },
      notes: {
        minutes: 4,
        keys: ['Claim first, then hold up one fact', 'The "because" does the work', 'Modify: partly right, needs changing', 'One fact does not settle it', 'The Skill Builder uses other countries'],
        land: [
          'Nkrumah was still president of Ghana when he wrote this. He was just finishing Ghana\'s own great dam, partly with loans from the World Bank, the United States and Britain. He was removed by his own army a few months after the book came out. His situation gave him reasons to care about this argument.',
          'Supports: gives us a reason to believe it. Refutes: shows that it, or a part of it, is wrong. Modifies: partly right, and has to change.',
          'Cover the "because" lines and have pairs supply them. A student can defend a different stamp with a good reason. For example, the loan could support him: the money still came from outside.'
        ],
        ask: 'Which word in Nkrumah\'s claim does the third fact change?',
        listenFor: '"Directed." Needing money from outside is not quite the same as being told what to do.',
        ap: 'Skill 3.D: explain how claims or evidence support, modify, or refute a source\'s argument.'
      }
    },
    {
      phase: 'retell', kind: 'key-ring', eyebrow: 'VII · Put It Together · Retell It', kc: G, retelling: true,
      title: 'Four keys. Who held them, who holds them, what kept going?',
      template: {
        heads: ['Before', 'After', 'Kept going'],
        keys: [
          { name: 'The country', note: 'Pakistan, Israel, Cambodia', before: 'Britain and France ruled', after: 'New governments. Some new lines (Punjab, Israel)', kept: 'Some old lines (Cambodia)' },
          { name: 'The house', note: 'Punjab, Bengal, Palestine', before: 'The families who had lived there', after: 'Strangers, often refugees too', kept: 'Memory and claims' },
          { name: 'The economy', note: 'Egypt, India, Tanzania, Sri Lanka', before: 'Foreign companies, and some local owners', after: 'The government', kept: 'The same crops; loans from outside' },
          { name: 'The old door', note: 'Britain, France, United States', before: 'A road that the empire had built', after: 'Still used, with rules that changed', kept: 'Workers out, money home' }
        ]
      },
      notes: {
        minutes: 3,
        keys: ['Pairs: two keys each', 'Hide the slide; rebuild it', 'Trade, then: which changed most?', 'Finish with the green row'],
        land: [
          'Give pairs a minute to study, then blank the screen. One student retells the first two keys, the other the last two. Each key needs all three rows and one named place.',
          'Correct these if you hear them: people fled only one way; the UN drew Israel\'s borders; the government took over, so everything changed.'
        ],
        ask: 'Which key changed hands the most completely? Which changed the least?',
        listenFor: 'Any answer with a place and a fact. Many will say that the country changed most and the old door least.'
      }
    },
    {
      phase: 'frame', kind: 'sentence-frame', eyebrow: 'VII · Put It Together · Test an Argument', kc: H,
      title: 'A fact does nothing to an argument until you say why.',
      footer: 'Good linking words: **shows that**, **even though**, **only partly**. Use this in the Skill Builder.',
      template: {
        largeLabels: true,
        frame: '{{the fact}} {{supports, modifies or refutes}} the argument that {{the claim, in your own words}}, because {{what the fact shows about the claim}}.',
        exampleLabel: 'Filled in, for Egypt',
        example: '**The canal takeover of 1956** **refutes part of** the argument that **many new states were run from outside**, because **Egypt made this choice itself, and Britain and France could not undo it**.'
      },
      notes: {
        minutes: 1,
        keys: ['Skill 3.D', 'Say the claim in your own words first', '"Refutes part of" is allowed', 'The Skill Builder uses India, Sri Lanka and Tanzania'],
        land: [
          'Britain, France and Israel attacked Egypt in the autumn of 1956 and had to withdraw under pressure from the United States and the Soviet Union (8.5). That is what "could not undo it" rests on.',
          'Read the example once and go to work.'
        ],
        ask: 'Which words in the example do the explaining?',
        listenFor: 'Everything after "because."',
        ap: 'Skill 3.D: explain how claims or evidence support, modify, or refute a source\'s argument.'
      }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Work Time · Modules 05, 06, 10',
      title: 'Now you do the history.',
      footer: 'In this order. Checkpoint 2 not finished in class? It is homework.',
      template: {
        modules: [
          { code: 'Module 05', name: 'Skill Builder', note: 'Three new facts from three countries. Does each one support, modify or refute Nkrumah?', url: LESSON },
          { code: 'Module 06', name: 'Checkpoint 1', note: 'How a new border made a state, and refugees. On your own, no coach.', url: LESSON },
          { code: 'Module 10', name: 'Checkpoint 2', note: 'What changed in the economy, and what kept going. Draft, work with Socrates, revise.', url: LESSON }
        ]
      },
      notes: {
        minutes: 24,
        keys: ['Skill Builder first', 'Checkpoint 1 alone, no coach', 'Checkpoint 2 can go home', 'Early finishers: 07, 08 or 09'],
        land: [
          'Launch all three at once, then circulate. Skill Builder about five minutes, Checkpoint 1 about ten, Checkpoint 2 with the rest.',
          'Checkpoint 1 is an independent check: no Socrates and no coach.',
          'Early finishers, optional: the Evidence Lab (07), the Primary Source (08), which is more of the Arusha Declaration, or BeInTheRoom (09), a family meeting in a village that is about to be flooded.'
        ],
        ask: 'Does your answer say what kept going, or only what changed?',
        listenFor: 'Checkpoint 1: a line, a state, and people on the move, joined by a "because." Checkpoint 2: "although" and "still."'
      }
    },
    {
      phase: 'close', kind: 'frame-subtitle', kc: H,
      title: 'New lines. New owners. Old ties. Who holds the keys?',
      subtitle: 'Next, Topic 8.7: governments changed. But inside new countries and old ones, many people still had no say. What do you do about a power that will not listen?',
      notes: {
        minutes: 2,
        keys: ['Say the topic in one sentence', 'Hand off to 8.7'],
        land: [
          'Ask for the topic in one sentence. Leave the 8.7 question open.'
        ],
        ask: 'When an empire leaves, what changes, and what keeps going?',
        listenFor: 'New borders and new governments, and for millions a lost home. What kept going: old lines, old crops and the road to the old ruler\'s cities.'
      }
    }
  ]
};
const T = window.BEHISTORICAL_TEACHING;
T.flow.forEach(f => { const i = T.slides.findIndex(s => s.phase === f.id); if (i >= 0) f.slide = i + 1; });
})();
