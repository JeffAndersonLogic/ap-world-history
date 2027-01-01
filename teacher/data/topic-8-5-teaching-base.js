/*
 * Topic 8.5 canonical Teaching OS source.
 * CED: Fall 2026 p. 148 (scripts/lib/ced-source/unit-8.js). Learning
 * objective F: compare the processes by which various peoples pursued
 * independence after 1900. Three Key Concepts: KC-6.2.II.A, KC-6.2.I.C and
 * KC-6.2.II.B.
 * Reasoning process: Comparison. Suggested skill: 5.B, Making Connections.
 * Story: docs/TOPIC-8-5-STORY-DRAFT.md, approval delegated to the independent
 * reviewer loop (Jeff's standing rule of 2026-10-12). First & 10 "Who Gets
 * Asked?" is written from the same story, and this deck retells it.
 * Wall version: They asked. The empire answered. Talks, or war. And some asked
 * again: whose country is it?
 * Retelling slide: two roads (phase 'retell').
 *
 * The thread is a ballot: Guinea 1958, Algeria 1962, Québec 1980. The same
 * template (ballot) comes back each time on purpose.
 *
 * Bridge only: Hanoi in 1945 and the weakened empires (8.1), the Non-Aligned
 * Movement (8.2), the war inside Angola after 1975 (8.3), land in Vietnam
 * (8.4), the Partition of India's border and Nasser's economy (8.6),
 * nonviolence as an idea (8.7). Pictures: topic-8-5-presentation-assets.js.
 *
 * Class dates: none on the schedule yet. Required modules: 02 First & 10, 05
 * Skill Builder, 06 Checkpoint 1 and 10 Checkpoint 2. When the schedule lists
 * 8.5, its modules must match outline.required and the Work Time pad.
 */
(function(){
const A = 'KC-6.2.II.A';
const C = 'KC-6.2.I.C';
const B = 'KC-6.2.II.B';
const LO = 'Unit 8: Learning Objective F';
const LESSON = '../unit-8/lesson-8-5-decolonization.html#modules';

window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '8.5',
    minutes: 90,
    title: 'Decolonization After 1900',
    subtitle: 'They asked. The empire answered. Talks, or war. And some asked again: whose country is it?',
    essentialQuestion: 'How did colonies leave their empires, why did some have to fight, and who wanted something different?',
    apFocus: 'Comparison, with Making Connections 5.B',
    endTarget: 'Students can explain what different nationalist leaders and parties asked for, compare how one colony left by talks and one by war, and explain a reason for the difference. They can explain what one regional, religious or ethnic movement wanted and connect it to the borders that empires drew.'
  },

  priorities: {
    must: [
      'One question all day: who gets asked, and what did the empire answer?',
      'Nationalists asked for different things, from a share in government to full independence.',
      'Two roads, talks and war. People asked first on both.',
      'Compare how each people went about it, not only who won.',
      'The Muslim League, Biafra and Québec asked a different question: whose country is it?'
    ],
    should: [
      'Bring the ballot back each time: Guinea, Algeria, Québec, and none for Biafra.',
      'Use Vietnam to test the easy answer that settlers explain the wars.',
      'Say "talks," and then say what it took to get them.'
    ],
    could: [
      'Point students who want more depth to the deep reading.',
      'Offer the Evidence Lab, the Primary Source or the BeInTheRoom scenario to early finishers.',
      'Show the map: six places, two roads, three movements.'
    ]
  },

  outline: {
    required: ['02 First & 10', '05 Skill Builder', '06 Checkpoint 1', '10 Checkpoint 2'],
    sections: [
      { label: 'I', title: 'The gift of a Yes', kc: LO, points: [
        'Guinea, 28 September 1958: two slips of paper',
        'The same Sunday, a war in Algeria',
        'One empire, two answers'
      ] },
      { label: 'II', title: 'What did they ask for?', kc: A, points: [
        'A ladder: a share, self-rule inside, independence, real independence',
        'Congress, Ho Chi Minh, Nkrumah, Nasser',
        'Ho Chi Minh asks for help, 1946'
      ] },
      { label: 'III', title: 'The road of talks', kc: C, points: [
        'India, 1947',
        'The Gold Coast becomes Ghana, 1957',
        'French West Africa: eight answers'
      ] },
      { label: 'IV', title: 'The road of war', kc: C, points: [
        'Vietnam, 1946 to 1954',
        'Algeria, 1954 to 1962: a leaflet, a war, a ballot',
        'Angola, 1961 to 1975'
      ] },
      { label: 'V', title: 'Why two roads?', kc: LO, points: [
        'What was alike',
        'Settlers, the law, politics at home',
        'Vietnam, the case that does not fit'
      ] },
      { label: 'VI', title: 'Whose country is it?', kc: B, points: [
        'The Muslim League',
        'Biafra, 1967 to 1970',
        'Québec, 1980 and 1995'
      ] },
      { label: 'VII', title: 'Put it together', kc: LO, points: [
        'Retell it: two roads',
        'Make a connection'
      ] }
    ],
    wrap: {
      title: 'Put it together',
      columns: ['Left by talks', 'Left by war'],
      rows: [
        { label: 'Examples', cells: ['India, the Gold Coast, French West Africa', 'Vietnam, Algeria, Angola'] },
        { label: 'What was alike', cells: ['People organized, asked and went to jail. A push made the empire talk.', 'People asked here too, before the war. The war ended with an agreement.'] },
        { label: 'What was different', cells: ['Few settlers. The empire was ready to bargain.', 'The empire said no: it had settlers there, or called the place its own soil, or could not bear to lose it.'] }
      ]
    },
    vocabulary: [
      { term: 'Decolonization', def: 'A colony becoming an independent country.' },
      { term: 'Nationalist', def: 'A person who believes that their people should govern themselves.' },
      { term: 'Autonomy', def: 'Ruling yourself in most things while still belonging to something larger.' },
      { term: 'Indian National Congress', def: 'The party, founded in 1885, that led India\'s movement for independence.' },
      { term: 'Ho Chi Minh', def: 'The communist leader of Vietnam\'s independence movement.' },
      { term: 'Kwame Nkrumah', def: 'The leader who took the Gold Coast to independence as Ghana.' },
      { term: 'Gamal Abdel Nasser', def: 'The army officer who led Egypt after the king was removed in 1952.' },
      { term: 'Referendum', def: 'A vote by the people on one question.' },
      { term: 'Dien Bien Phu', def: 'The French base in Vietnam that fell in May 1954.' },
      { term: 'National Liberation Front (FLN)', def: 'The group that fought France for Algeria\'s independence.' },
      { term: 'Settlers', def: 'People who move to a colony to stay.' },
      { term: 'Muslim League', def: 'A party that said it spoke for the Muslims of British India, and came to ask for separate states.' },
      { term: 'Biafra', def: 'The country that southeastern Nigeria declared from 1967 to 1970.' },
      { term: 'Québécois', def: 'People of Québec, most of whom speak French.' }
    ],
    watch: [
      { myth: '"Britain and France gave their colonies independence."', fix: 'People marched, went on strike and went to jail to get those talks.' },
      { myth: '"Gandhi freed India."', fix: 'A party of millions, a war that left Britain in debt and years of talks did it together.' },
      { myth: '"Colonies that fought never tried asking."', fix: 'Ho Chi Minh signed an agreement in 1946. The FLN\'s first leaflet offered talks.' },
      { myth: '"Every nationalist wanted full independence from the start."', fix: 'Many asked for a share or for autonomy first.' },
      { myth: '"Once a colony was free, everyone inside it was satisfied."', fix: 'The Muslim League and Biafra did not want one country inside the old border.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the objective, the myths.', students: 'Not projected.', slide: 1 },
    { id: 'beready', label: 'BeReady', range: '0-4', minutes: 4, teacher: 'Retrieve 8.1 and 8.4.', students: 'Answer from memory.', slide: 2 },
    { id: 'question', label: 'The Question', range: '4-5', minutes: 1, teacher: 'One picture, one question.', students: 'Predict: who gets asked?', slide: 3 },
    { id: 'roadmap', label: 'Road Map', range: '5-6', minutes: 1, teacher: 'Read the seven headers.', students: 'Set up a page: two roads.', slide: 4 },
    { id: 'first10', label: 'First & 10', range: '6-20', minutes: 14, teacher: 'Read "Who Gets Asked?" in class.', students: 'Read, answer three questions, rate confidence.', slide: 5 },
    { id: 'ballotGuinea', label: 'I: The Gift of a Yes', range: '20-24', minutes: 4, teacher: 'Two slips. Then the same day in Algeria.', students: 'Say what each slip meant.', slide: 6 },
    { id: 'ladder', label: 'II: What They Asked For', range: '24-30', minutes: 6, teacher: 'Climb the ladder one step at a time.', students: 'Place each leader on a step.', slide: 8 },
    { id: 'india', label: 'III: Talks', range: '30-38', minutes: 8, teacher: 'Ask what it took to get the talks.', students: 'Fill in the first road.', slide: 10 },
    { id: 'vietnam', label: 'IV: War', range: '38-48', minutes: 10, teacher: 'Ask who asked first, each time.', students: 'Fill in the second road.', slide: 13 },
    { id: 'alike', label: 'V: Why Two Roads?', range: '48-53', minutes: 5, teacher: 'Alike first. Then test the reasons.', students: 'Find the case that does not fit.', slide: 18 },
    { id: 'borders', label: 'VI: Whose Country?', range: '53-60', minutes: 7, teacher: 'Three groups, another question.', students: 'Say what each group wanted.', slide: 20 },
    { id: 'retell', label: 'VII: Retell It', range: '60-64', minutes: 4, teacher: 'Hide the board; rebuild it.', students: 'Retell in pairs. Make a connection.', slide: 23 },
    { id: 'worktime', label: 'Work Time', range: '64-88', minutes: 24, teacher: 'Launch three modules, then circulate.', students: 'Skill Builder, Checkpoint 1, Checkpoint 2.', slide: 25 },
    { id: 'close', label: 'Landing', range: '88-90', minutes: 2, teacher: 'One sentence, and the hand-off to 8.6.', students: 'Say the topic in one sentence.', slide: 26 }
  ],

  quickLaunch: [
    { label: 'Student Lesson 8.5', url: '../unit-8/lesson-8-5-decolonization.html' },
    { label: 'First & 10', url: '../unit-8/first-and-10-topic-8-5-decolonization-capture.html' },
    { label: 'Deep Reading', url: '../unit-8/deep-reading-topic-8-5-decolonization.html' }
  ],
  projection: { storageKey: 'behistorical-topic-8-5-slide', title: 'Topic 8.5 Presentation', file: 'present-topic-8-5.html' },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'They asked. The empire answered. Talks, or war. And some asked again: whose country is it?',
      subtitle: 'Comparison, with Making Connections 5.B. One learning objective, three Key Concepts.',
      notes: {
        minutes: 2,
        keys: ['Spine: asked, answered, two roads', 'People asked first on both roads', 'Talks needed a push', 'Vietnam breaks the easy rule', 'Some groups wanted another border', 'The ballot comes back three times'],
        land: [
          'CED p. 148. Learning objective F: "Compare the processes by which various peoples pursued independence after 1900." The word is processes: how they went about it.',
          'KC-6.2.II.A: nationalist leaders and parties in Asia and Africa sought varying degrees of autonomy within or independence from imperial rule.',
          'KC-6.2.I.C: after World War II some colonies negotiated their independence, while others achieved it through armed struggle.',
          'KC-6.2.II.B: regional, religious and ethnic movements challenged colonial rule and inherited imperial boundaries, and some of them advocated for autonomy.',
          'The CED\'s thirteen named examples are optional. All thirteen are here, at different lengths. Guinea opens the lesson because it was part of French West Africa, which the CED names.',
          'Two cautions. Sékou Touré, who opens the lesson, went on to rule Guinea as a dictator who jailed and killed opponents. And this topic includes killing of civilians, torture and famine: name them plainly, without detail.'
        ],
        ask: 'Can you say the wall version from memory before the bell?',
        listenFor: 'For you, not for students.',
        ap: 'The CED\'s reasoning process is Comparison. The suggested skill is 5.B: explain how a historical development or process relates to another historical development or process.'
      }
    },
    {
      phase: 'beready', kind: 'beready-recall', eyebrow: 'BeReady · No Notes',
      title: 'Pull the story back from memory.',
      template: {
        questions: [
          { label: 'Topic 8.1', text: 'What did the Second World War do to Britain and France that made their empires harder to hold?' },
          { label: 'Topic 8.4', text: 'Who led the communists in Vietnam?' },
          { label: 'Topic 8.4', text: 'Which European country were they fighting?' }
        ],
        turn: 'In Vietnam the fight over land was also a fight to leave **an empire**. How did colonies leave their empires?'
      },
      notes: {
        minutes: 4,
        keys: ['Fast answers, no reteaching', '8.1: debt, damage, fewer soldiers', '8.4: Ho Chi Minh, France', 'Leave the last question open'],
        land: [
          'No notes. Take fast answers and do not reteach.',
          'Accept: they were in debt, damaged, and short of money and soldiers (8.1); Ho Chi Minh (8.4); France (8.4).',
          'The last question is the one that Topic 8.4 ended with.'
        ],
        ask: 'If you ruled an empire and could not afford it, what would you do?',
        listenFor: 'Leave, hold on harder, or offer people a little more say. All three happen today.',
        ap: 'Retrieval plus bridge: the last line is 8.4\'s hand-off.'
      }
    },
    {
      phase: 'question', kind: 'frame-question', eyebrow: 'Today\'s Question',
      title: 'Who gets asked?',
      subtitle: 'How did colonies leave their empires, and why did some have to fight?',
      notes: {
        minutes: 1,
        keys: ['One question for the whole day', 'Watch for a slip of paper', 'Take one prediction'],
        land: [
          'Read the two questions aloud. They organize the two roads.',
          'Take one prediction and move on.'
        ],
        ask: 'When a colony becomes a country, whose decision is it?',
        listenFor: 'The people, the leaders, the empire, an army. All of these come up today.'
      }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Today\'s Road Map', title: 'Where we are going today.',
      template: {
        question: 'How did colonies leave their empires, why did some have to fight, and who wanted something different?',
        stops: [
          { label: 'I', text: 'The gift of a Yes' },
          { label: 'II', text: 'What did they ask for?' },
          { label: 'III', text: 'The road of talks' },
          { label: 'IV', text: 'The road of war' },
          { label: 'V', text: 'Why two roads?' },
          { label: 'VI', text: 'Whose country is it?' },
          { label: 'VII', text: 'Put it together' }
        ],
        thenLabel: 'Then',
        then: 'Skill Builder · Checkpoint 1 · Checkpoint 2'
      },
      notes: {
        minutes: 1,
        keys: ['Read the seven headers aloud', 'Page: two roads, three rows each', 'Leave a strip at the bottom', 'Three columns: asked, answered, ended'],
        land: [
          'Read the headers aloud. Every story slide names its section.',
          'Have students set up a page with three columns: asked, answered, ended. Three rows for talks (India, Gold Coast, French West Africa) and three for war (Vietnam, Algeria, Angola). Leave a strip at the bottom for three movements. This is the same shape as the retelling slide.'
        ],
        ask: 'Which header do you not understand yet?',
        listenFor: 'Often the first one. Good. The reading opens with it.'
      }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10',
      title: 'Read to find out who gets asked.',
      subtitle: 'For each colony: what did people ask for, what did the empire answer, and how did it end?',
      action: { label: 'Open First & 10', url: '../unit-8/first-and-10-topic-8-5-decolonization-capture.html' },
      notes: {
        minutes: 14,
        keys: ['Read "Who Gets Asked?" in class', 'Three columns, six rows', 'Question 2 is a comparison', 'Listen for "both" and "but"', 'Answers reach Canvas via Gather'],
        land: [
          'Students read in class. The slides that follow retell the reading with evidence, so they are retrieval, not a first telling.',
          'Circulate for lists. If a student has written two facts side by side, ask: what is the same about these two, and what is different?',
          'Question 01 is two demands from the ladder. Question 02 compares one colony from each road. Question 03 is one movement that wanted something else.'
        ],
        ask: 'Who in the reading was asked about independence? Who never was?',
        listenFor: 'Guinea, Algeria after a war, and Québec twice. In Biafra an assembly of leaders called for independence in May 1967, but the people never got a vote of their own.'
      }
    },
    {
      phase: 'ballotGuinea', kind: 'ballot', eyebrow: 'I · The Gift of a Yes', kc: LO,
      title: 'Two slips of paper.',
      footer: 'Guinea\'s leader handed a reporter the slip he did not use: "I make you a gift of my Yes."',
      template: {
        place: 'Guinea, West Africa · 28 September 1958',
        question: 'Do you approve the constitution that the French government proposes?',
        note: 'France\'s leader, **Charles de Gaulle**, had said it plainly in Guinea a month earlier: vote No, and you are independent. France will not stop you. But there will be "consequences."',
        slips: [
          { word: 'Oui', gloss: 'Yes', means: 'Accept it, and get **autonomy**: run many of your own affairs, tied to France.', share: 5, result: 'about 5 in 100' },
          { word: 'Non', gloss: 'No', means: '**Independence**, at once, and on your own.', share: 95, result: 'about 95 in 100' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['28 September 1958, a Sunday', 'Yes: autonomy. No: independence', 'Touré gives away his Yes', '1,130,292 No, 56,959 Yes', 'Independent on 2 October 1958'],
        land: [
          'Say the name: "ah-med say-koo too-ray."',
          'De Gaulle spoke in Conakry on 25 August 1958. Independence is there for Guinea, he said, and "it can take it on 28 September by saying \'No.\'"',
          'The white slip was the Yes. A French biographer, André Lewin, records the gift, from the report in the newspaper Le Monde. The color of the No slip here is ours.',
          'The count is the one that Lewin prints. The figures read out on independence day were slightly different: 1,136,324 No and 56,941 Yes. Either way it is about 95 in 100.',
          'The question is shortened. In full it asks voters to approve the constitution "proposed to you by the Government of the Republic."',
          'Touré did not decide alone. Women\'s groups, students and unions in his party pushed for No, and the party chose it only two weeks before the vote (Elizabeth Schmidt).',
          'If students cheer for him, add this: he ruled until 1984, and his government jailed, tortured and killed people who opposed it.'
        ],
        ask: 'Why would anyone vote Yes?',
        listenFor: 'Aid, jobs, trade, fear of the consequences, or a plan to become independent later. All seven other colonies voted Yes, and we will see why that was not the end.'
      }
    },
    {
      phase: 'sameday', kind: 'two-exits', eyebrow: 'I · The Gift of a Yes · The Same Sunday', kc: LO,
      title: 'One empire, one day, two doors.',
      template: {
        left: { tag: 'French West Africa', name: 'Guinea', door: 'open', stamp: 'Open', said: 'We want independence.', answer: 'Here is a **ballot**. Say No, and you may leave.' },
        right: { tag: 'North Africa', name: 'Algeria', door: 'shut', stamp: 'Barred', said: 'We want independence.', answer: 'Hundreds of thousands of **soldiers**. The war is in its fourth year.' },
        carefulLabel: 'Look closely',
        careful: 'Algerians were handed ballots that Sunday too. But for them a No was **not** a way out. The words on both signs are ours.'
      },
      notes: {
        minutes: 2,
        keys: ['Same ruler, same Sunday', 'War since 1 November 1954', 'Algerians voted, with no exit on offer', 'What is different about Algeria?', 'Park the question until section V'],
        land: [
          'This is the puzzle for the day. The same government opened one door and barred the other.',
          'De Gaulle offered independence to the territories in West and Central Africa and to Madagascar. By French law Algeria was part of France, so the offer did not include it.',
          'Take guesses about why, write them on the board and do not settle them. Section V tests them.'
        ],
        ask: 'What could make a government open one door and bar the other?',
        listenFor: 'Who lives there, money, pride, the law, a war already being fought. Keep every guess.',
        ap: 'Comparison starts by holding something still. Here the empire and the date are the same.'
      }
    },
    {
      phase: 'ladder', kind: 'asking-ladder', eyebrow: 'II · What Did They Ask For?', kc: A,
      title: 'They did not all ask for the same thing.',
      template: {
        steps: [
          { label: 'A share', text: 'Let us help to govern.', who: [{ when: '1885', name: 'Indian National Congress', mover: true, text: 'More Indians in the government of India' }] },
          { label: 'Autonomy', text: 'Self-rule, still inside the empire.', who: [{ when: '1920s', name: 'Congress', mover: true, text: 'What Canada has' }, { when: '1946', name: 'Ho Chi Minh', text: 'Declares independence in **1945**, then accepts a "free state"' }] },
          { label: 'Independence', text: 'Our own country.', who: [{ when: '1929', name: 'Congress', mover: true, text: '**Complete** independence' }, { when: '1949', name: 'Kwame Nkrumah', text: '"Self-Government Now"' }] },
          { label: 'Real independence', text: 'No foreign troops, and our own canal.', who: [{ when: '1956', name: 'Gamal Abdel Nasser', text: 'Egypt was free on paper from **1922**. British soldiers stayed until 1956.' }] }
        ],
        key: 'Double gold edge: the same party, moving up'
      },
      notes: {
        minutes: 4,
        keys: ['Four steps, one party moving up', 'Autonomy: self-rule inside something larger', 'Why did Congress climb?', 'Nasser: independence on paper', 'KC: "varying degrees"'],
        land: [
          'Follow the double gold edge. The Congress asked for a share in 1885, for the status of Canada by the 1920s, and for complete independence in December 1929. Each time, Britain had offered less than people hoped for.',
          'Ho Chi Minh had declared Vietnam independent in September 1945 (Topic 8.1). In March 1946, with French troops arriving, he accepted less: a "free state" inside the French Union. So people could step down as well as up.',
          'Nasser: officers removed Egypt\'s king in July 1952. Britain agreed in 1954 to go, and its last soldiers left in June 1956. On 26 July he took over the company that ran the Suez Canal. Britain, France and Israel attacked that autumn and had to withdraw. What Nasser did with Egypt\'s economy belongs to 8.6.',
          'Say the names: "kwah-may en-kroo-mah," "hoh chee min."'
        ],
        ask: 'What could push a party from one step to the next?',
        listenFor: 'Being refused, a war, a shooting, new members who want more. Ask for "because."',
        ap: 'KC-6.2.II.A: "varying degrees of autonomy within or independence from imperial rule."'
      }
    },
    {
      phase: 'telegram', kind: 'fine-print', eyebrow: 'II · What Did They Ask For? · He Asks Washington', kc: A,
      title: 'Between talks and war, a telegram.',
      footer: 'No help came. In time the United States paid a large part of France\'s costs in this war.',
      template: {
        docTitle: 'Telegram, Hanoi to Washington, 28 February 1946',
        quoted: true, notesLabel: 'What is he doing?',
        clauses: [
          { n: '1', text: '... French population and troops are making active preparations ... for military aggression ...', note: 'He expects France to **attack**.' },
          { n: '2', text: 'I therefore most earnestly appeal to you personally and to the American people to interfere urgently in support of our independence ...', note: 'He asks the United States for **help**.', key: true },
          { n: '3', text: '... and help making the negotiations more in keeping with the principles of the Atlantic and San Francisco charters', note: 'He is still **negotiating**. He reminds Truman of what the Allies had promised.' }
        ],
        missing: { text: '(Not part of the telegram.) The US National Archives says that Truman did not reply.', label: 'And the answer?', note: 'None came. The United States wanted France as an **ally**.' },
        source: 'Ho Chi Minh to President Harry Truman. US National Archives, Record Group 226. "Interfere" here means step in.'
      },
      notes: {
        minutes: 2,
        keys: ['Ho Chi Minh to President Truman', 'He asks for help, and goes on talking', 'Truman did not reply', 'Compare: the FLN leaflet, later'],
        land: [
          'There had been fighting in the south since September 1945. Six days after this telegram he signed the agreement with France. Ten months later the war spread across the whole country.',
          'Truman was not a neutral reader. The United States wanted France as an ally in Europe, and it did not trust a communist.'
        ],
        ask: 'Why would he expect the United States, of all countries, to help?',
        listenFor: 'It had once been a colony; it had talked about freedom in the war (the Atlantic Charter, 8.1). The San Francisco charter is the charter of the United Nations.'
      }
    },
    {
      phase: 'india', kind: 'story-scene', eyebrow: 'III · The Road of Talks · India', kc: C,
      title: 'India: thirty years of pushing, then a table.',
      template: {
        steps: [
          { label: 'Push', text: 'Congress organizes **boycotts, marches and strikes**. Tens of thousands go to jail.' },
          { label: '1942', text: 'In the middle of the war: "**Quit India**." The leaders are locked up again.' },
          { label: '1945', text: 'Britain wins the war and is **deep in debt**.' },
          { label: '1946 to 1947', text: 'British ministers, **Congress** and the **Muslim League** talk.' },
          { label: 'August 1947', key: true, text: 'British rule ends at midnight. Two countries: India and Pakistan.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Not a gift: thirty years of pressure', 'War made holding on too costly', 'Two parties at the table', 'The border is Topic 8.6'],
        land: [
          'Guard against "Gandhi freed India." He mattered a great deal, and so did a party of millions, strikes, a naval mutiny in 1946 and Britain\'s empty treasury.',
          'India and Pakistan became independent at midnight on 14 to 15 August 1947. The border between them, and what it did, is Topic 8.6.',
          'The picture: Jawaharlal Nehru is sworn in as India\'s first prime minister by Lord Mountbatten. He had been the last viceroy. From that day he was governor-general of an independent India.'
        ],
        ask: 'Did India leave peacefully?',
        listenFor: 'There was no long war of independence. But people were jailed and killed along the way, and the border brought terrible violence. In the Second World War some Indian soldiers also fought beside Japan against Britain, in the Indian National Army.'
      }
    },
    {
      phase: 'gold', kind: 'cause-chain', eyebrow: 'III · The Road of Talks · The Gold Coast', kc: C,
      title: 'From a shooting to a flag in nine years.',
      footer: '"At long last, the battle has ended!" Nkrumah tells the crowd, midnight, 6 March 1957.',
      template: {
        steps: [
          { label: '1948', text: 'Ex-soldiers bring the governor a letter. Police shoot three dead. Riots follow.' },
          { label: '1950', text: 'Nkrumah\'s party calls strikes and boycotts. He is jailed.', key: true },
          { label: '1951', text: 'An election. He wins from his cell. The governor lets him out to help govern.' },
          { label: '1957', text: 'Two more elections and years of talks. The Gold Coast becomes Ghana.' }
        ],
        links: ['so', 'but', 'then']
      },
      notes: {
        minutes: 2,
        keys: ['28 February 1948, Accra', 'Ex-soldiers, unpaid promises', 'Elected in prison, February 1951', 'Independent 6 March 1957', 'Britain chose to talk'],
        land: [
          'The three men were Sergeant Adjetey, Corporal Attipoe and Private Odartey Lamptey. They had fought for Britain in the Second World War.',
          'In 1951 Nkrumah won 20,780 votes in Accra, where 23,122 people voted. (Many books print 22,780, but that does not fit the full count.) The British governor, Charles Arden-Clarke, then had a choice, and he sent for him.',
          'Ghana was not the first country in Africa south of the Sahara to become independent. Sudan had done so in 1956.'
        ],
        ask: 'What else could the governor have done in 1951?',
        listenFor: 'Kept him in prison, or cancelled the vote. Compare that with what France and Portugal did.'
      }
    },
    {
      phase: 'eight', kind: 'eight-answers', eyebrow: 'III · The Road of Talks · French West Africa', kc: C,
      title: 'Eight colonies vote on the same day.',
      template: {
        tiles: [
          { answer: 'Non', name: 'Guinea', then: 'Independent 2 October 1958', apart: true },
          { answer: 'Oui', name: 'Senegal', then: 'Independent 1960' },
          { answer: 'Oui', name: 'French Sudan (Mali)', then: 'Independent 1960' },
          { answer: 'Oui', name: 'Niger', then: 'Independent 1960' },
          { answer: 'Oui', name: 'Ivory Coast', then: 'Independent 1960' },
          { answer: 'Oui', name: 'Dahomey (Benin)', then: 'Independent 1960' },
          { answer: 'Oui', name: 'Upper Volta (Burkina Faso)', then: 'Independent 1960' },
          { answer: 'Oui', name: 'Mauritania', then: 'Independent 1960' }
        ],
        notes: [
          'Guinea paid for its No. France **stopped its aid** and called its officials home.',
          'The other seven got **autonomy** first. Two years later all of them were independent, **by agreement**.'
        ]
      },
      notes: {
        minutes: 3,
        keys: ['Seven Yes, one No', 'Yes was not the end', 'Guinea pays: aid stopped', 'Niger: French pressure for Yes', 'All eight free by end of 1960'],
        land: [
          'Oui is Yes and Non is No. The boxed card is Guinea.',
          'A Yes accepted the constitution. Each colony\'s own assembly then chose what to be, and by the end of 1958 all seven had chosen to be self-governing members of the French Community.',
          'Some leaders who voted Yes meant "not yet." In Senegal, Mamadou Dia later wrote that he agreed to a Yes only after Léopold Senghor accepted independence within about five years. We have only Dia\'s side of that talk.',
          'Not every vote was fair. In Niger, French officials worked against the local leader who wanted a No.',
          'After Guinea\'s vote France sent word that Guinea could "no longer" count on its officials or its money for building.'
        ],
        ask: 'Seven of them waited two years. What did they gain by waiting, and what did they lose?',
        listenFor: 'Aid, trained officials and a calmer handover. They lost two years, and stayed closer to France.'
      }
    },
    {
      phase: 'vietnam', kind: 'story-scene', eyebrow: 'IV · The Road of War · Vietnam', kc: C,
      title: 'Vietnam: an agreement that did not last.',
      template: {
        steps: [
          { label: 'March 1946', text: 'France signs: Vietnam is a "**free state**" inside the French Union.' },
          { label: 'Then', text: 'What does "free" mean? Is the **south** included? They cannot agree.' },
          { label: 'November 1946', text: 'French ships shell **Haiphong**. Fighting that began in the south in 1945 becomes a **full war**.' },
          { label: 'May 1954', key: true, text: 'Vietnamese forces capture the French base at **Dien Bien Phu**.' },
          { label: 'July 1954', text: 'At **Geneva**, France agrees to go. A line meant to be **temporary** divides Vietnam.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['They tried an agreement first', 'Haiphong, November 1946', 'Dien Bien Phu: 56 days, 1954', 'Free of France, and divided'],
        land: [
          'Say it: "dyen byen foo."',
          'The siege lasted from 13 March to 7 May 1954.',
          'China helped the Vietnamese side, and the United States paid much of France\'s bill, so this was a Cold War fight as well (8.2 and 8.3).',
          'The line at the 17th parallel was meant to be temporary. It lasted until 1975 and 1976.'
        ],
        ask: 'Who was watching when France lost?',
        listenFor: 'Other people in French colonies. The war in Algeria began less than six months later.'
      }
    },
    {
      phase: 'leaflet', kind: 'evidence-xray', eyebrow: 'IV · The Road of War · Algeria, 1 November 1954', kc: C,
      title: 'One leaflet, two messages.',
      template: {
        source: { kind: 'Leaflet', date: '1 November 1954', title: 'To the Algerian People', by: 'The National Liberation Front (FLN), on the first day of its war' },
        claimQuoted: true, claim: '[Colonialism] has always refused to grant the least freedom by peaceful means.', pullsLabel: 'What else it says', fromLabel: 'Said to',
        pulls: [
          { kind: 'Its goal', quoted: true, text: 'NATIONAL INDEPENDENCE ...', from: 'Algerians, in capital letters' },
          { kind: 'How', quoted: true, text: '... the struggle by all possible means until the realization of our goal.', from: 'Algerians' },
          { kind: 'An offer', quoted: true, text: '... an honorable platform of discussion ...', from: 'the French government' }
        ],
        limit: 'It tells us what the FLN said it wanted. It cannot tell us what most Algerians thought that morning.'
      },
      notes: {
        minutes: 2,
        keys: ['War and an offer of talks, together', 'They say they were refused before', 'France: Algeria is part of France', 'More of it is in Module 08'],
        land: [
          'The FLN attacked police and army posts across Algeria that night.',
          'The French prime minister, Pierre Mendès France, had just made peace in Vietnam. He told the parliament on 12 November that Algeria\'s departments were part of the French Republic, and that there could be no separation.',
          'Elections in Algeria in 1948 had been openly rigged by officials. That is part of what the leaflet means by "refused."'
        ],
        ask: 'Why put an offer of talks and a threat of war on the same page?',
        listenFor: 'To show the world, and Algerians, that they had offered. To put the choice on France.'
      }
    },
    {
      phase: 'algeria', kind: 'cine-lower', eyebrow: 'IV · The Road of War · Algeria, 1954 to 1962', kc: C,
      title: 'More than seven years of war.',
      template: {
        beats: [
          { label: 'The FLN', text: 'Bombs in **cafés**. It kills soldiers, settlers and many Algerians who will not support it.' },
          { label: 'France', text: 'Hundreds of thousands of soldiers. **Torture.** Two million villagers moved into **camps**.' },
          { label: 'The dead', key: true, text: 'Estimates run from about **250,000 to 1.5 million** Algerians.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Civilians killed by both sides', 'Torture: admitted by France, 2018', 'Why the count differs', 'Give the slide a quiet moment'],
        land: [
          'The lowest estimates come from historians who compared the censuses of 1954 and 1966. 1.5 million is the Algerian government\'s figure. About 25,000 French soldiers died.',
          'In 1960 settlers in Algiers built barricades against their own government, because de Gaulle had begun to talk about letting Algerians choose. That is the picture.',
          'About 800,000 Europeans left in 1962. Many Algerians who had served with the French army were killed after the war.'
        ],
        ask: 'Why would settlers build barricades against France?',
        listenFor: 'They were afraid that France would make a deal and leave them.'
      }
    },
    {
      phase: 'ballotAlgeria', kind: 'ballot', eyebrow: 'IV · The Road of War · The Question at Last', kc: C,
      title: 'Algeria gets its question, after the war.',
      footer: 'Guinea was asked **instead of** a war. Algeria was asked **after** one.',
      template: {
        place: 'Algeria · 1 July 1962',
        question: 'Do you want Algeria to become an independent state, cooperating with France ...?',
        note: 'In March, France and the FLN had signed an agreement at **Évian**, in France. This war ended at a table too.',
        slips: [
          { word: 'Oui', gloss: 'Yes', means: 'Independence', share: 99.7, result: '5,975,581' },
          { word: 'Non', gloss: 'No', means: 'Not independence', share: 0.3, result: '16,534' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Évian, March 1962', 'Same two words, new meaning', 'In 1958 No meant independence', 'Most settlers were already leaving'],
        land: [
          'Point at the words. In Guinea a No meant independence. Here a Yes does. Always ask what the question was.',
          'Algerians had voted before, in September 1958 and in January 1961, while the war went on. Those questions were about France\'s constitution and about whether Algerians should be allowed to decide. This is the vote on independence.',
          'The question is shortened. It ended "under the conditions defined by the declarations of 19 March 1962."',
          'The figures are votes cast. A result this lopsided also tells you that people who were against it mostly did not vote, or had left.'
        ],
        ask: 'What did the war change about the question that was asked?',
        listenFor: 'Independence was now on the paper.'
      }
    },
    {
      phase: 'angola', kind: 'story-scene', eyebrow: 'IV · The Road of War · Angola', kc: C,
      title: 'Angola: wars in Africa bring down a government in Europe.',
      template: {
        side: 'left', theme: 'paper',
        steps: [
          { label: '1960', text: 'Nationalists ask Portugal for talks. The answer: Angola is a **province**. Nothing to discuss.' },
          { label: '1961', text: 'The army attacks farmers on strike. Uprisings and **war** follow.' },
          { label: 'April 1974', key: true, text: 'Officers in Lisbon, tired of the wars in Africa, **overthrow the dictatorship**.' },
          { label: '1975', text: 'After cease-fires, the new government agrees to go. Angola is independent in **November**.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Portugal called it a province', 'Thirteen years of war', 'Lisbon, 25 April 1974', 'Then a war inside Angola (8.3)'],
        land: [
          'The movement is the MPLA. Its leaders wrote from Conakry, in Guinea, on 13 June 1960. The reply came six days later in Diário da Manhã, the ruling party\'s newspaper: a round table might do for a game of bridge, but not for "problems that do not exist."',
          'Portugal was a dictatorship from 1926 to 1974. Nobody could vote the war away.',
          'Topic 8.3 told what came next: three movements fought each other, with outside help.'
        ],
        ask: 'Why did it take a coup in Portugal, when France had elections?',
        listenFor: 'In a dictatorship people cannot vote out the government that is fighting.'
      }
    },
    {
      phase: 'alike', kind: 'split-venn', eyebrow: 'V · Why Two Roads? · What Was Alike', kc: LO,
      title: 'Look at how they went about it.',
      footer: 'Which line in the middle surprises you?',
      template: {
        left: { name: 'Talks', items: ['The empire bargained **before** a war', 'Power passed in steps', 'No long war of independence'] },
        right: { name: 'War', items: ['The empire refused, or the talks broke down', 'Years of war', 'Many thousands dead'] },
        both: ['People **asked first**', 'Ordinary people pushed', 'Leaders were jailed', 'Some bargaining']
      },
      notes: {
        minutes: 2,
        keys: ['The middle first', 'Asked first, on both roads', 'War did not replace talks', 'Now: why did the answers differ?'],
        land: [
          'Start in the middle. Have students name a case for each line.',
          'Asked first: the Congress in 1885, Ho Chi Minh and his friends at the Paris peace talks in 1919, Angola in 1960. Some bargaining: on the road of war, the agreement of March 1946 in Vietnam, Évian in 1962, and Portugal\'s agreement with three Angolan movements in January 1975.',
          'Do not let "it ended with an agreement" stand for every case. Guinea left by a ballot, with no agreement at all.'
        ],
        ask: 'If so much was alike, what decided the road?',
        listenFor: 'What the people did and how the empire answered, together. Look hard at the answer. Go straight to the next slide.',
        ap: 'A comparison needs a likeness as well as a difference.'
      }
    },
    {
      phase: 'why', kind: 'fit-test', eyebrow: 'V · Why Two Roads? · Test the Reasons', kc: LO,
      title: 'What made an empire say no?',
      footer: 'One column breaks the pattern. What was going on in **France in 1946** that could explain it?',
      template: {
        corner: 'A reason to say no',
        endLabel: 'The road',
        reasons: [
          { label: 'Many settlers?', text: 'People from the empire who came to stay' },
          { label: '"It is not a colony"?', text: 'The law calls it part of the home country' },
          { label: 'A dictatorship at home?', text: 'People cannot vote to end the war' }
        ],
        cases: [
          { name: 'Gold Coast', marks: [false, false, false], end: 'Talks' },
          { name: 'India', marks: [false, false, false], end: 'Talks' },
          { name: 'Algeria', marks: [true, true, false], end: 'War', war: true },
          { name: 'Angola', marks: [true, true, true], end: 'War', war: true },
          { name: 'Vietnam', marks: [false, false, false], end: 'War', war: true, odd: true }
        ]
      },
      notes: {
        minutes: 3,
        keys: ['Algeria: a million settlers, one in ten', 'Angola: called a province', 'Portugal: a dictatorship', 'Vietnam breaks the rule', 'France in 1946: just freed, proud'],
        land: [
          'Read down one column at a time. Go back to the guesses on the board from section I.',
          'Algeria: about a million Europeans, one person in ten, with much of the best land and far more voting power. Angola had about 170,000 Portuguese settlers in 1960, and more arrived during the war.',
          'Vietnam had few French settlers, and it still got a war. France had been occupied by Germany until 1944. Its leaders wanted to be a great power again and did not want to begin by losing a colony. They also distrusted a communist.',
          'Timing matters too. By 1958 France had lost in Vietnam and was stuck in Algeria. That is one reason that West Africa got a ballot.'
        ],
        ask: 'Does the pattern still help you, even though it does not fit every case?',
        listenFor: 'Yes, but it needs another reason. That is a better answer than "settlers caused the wars."'
      }
    },
    {
      phase: 'borders', kind: 'whose-border', eyebrow: 'VI · Whose Country Is It?', kc: B,
      title: 'Three groups who wanted a different line.',
      footer: 'Empires drew the borders. New countries **kept** most of them. Who had been asked?',
      template: {
        cards: [
          { art: 'split', type: 'Religious', name: 'Muslim League', when: 'British India, 1906 to 1947', rows: [
            { label: 'The worry', text: 'Muslims are about **a quarter** of the people. They could always be outvoted.' },
            { label: 'They asked for', text: '1940: "**independent states**" where most people were Muslim.' },
            { label: 'What came of it', text: '**Two countries**, India and Pakistan (8.6).' } ] },
          { art: 'pulled', type: 'Ethnic and regional', name: 'Biafra', when: 'Nigeria, 1967 to 1970', rows: [
            { label: 'The worry', text: 'In 1966 mobs and soldiers in the north kill thousands of **Igbo** people.' },
            { label: 'They asked for', text: 'More power for the regions. Then, **a country of their own**.' },
            { label: 'What came of it', text: '**War**, hunger, and one Nigeria.' } ] },
          { art: 'inside', type: 'Ethnic and regional', name: 'Québécois', when: 'Canada, from the 1960s', rows: [
            { label: 'The worry', text: 'French speakers in a mostly **English-speaking** country.' },
            { label: 'They asked for', text: '**Sovereignty**: to rule themselves, and still share a currency with Canada.' },
            { label: 'What came of it', text: '**Two votes.** Québec is still in Canada.' } ] }
        ]
      },
      notes: {
        minutes: 3,
        keys: ['Religious, ethnic, regional', 'A different question: who is "we"?', 'Some wanted autonomy, some a country', 'The drawings are not maps', 'Say "ee-boh," "kay-beck-wah"'],
        land: [
          'The drawings show an idea, not a real map: split in two; a piece that leaves and is pulled back; a piece that votes on leaving and stays.',
          'The League also considered autonomy. In June 1946 it accepted a plan for one India in which the regions would largely rule themselves, and it withdrew in July.',
          'Canada was not a colony in 1968. The movement still fits the Key Concept: it challenged a border and a union that Britain had made.',
          'Not everyone in these places agreed. Many Indian Muslims stayed with the Congress. Biafra held several million people who were not Igbo.'
        ],
        ask: 'How is this question different from the one Nkrumah was asking?',
        listenFor: 'He asked who should rule the Gold Coast. They asked if this should be one country at all.',
        ap: 'KC-6.2.II.B: "Some of these movements advocated for autonomy."'
      }
    },
    {
      phase: 'biafra', kind: 'story-scene', eyebrow: 'VI · Whose Country Is It? · Biafra', kc: B,
      title: 'An old border, and a war to keep it.',
      footer: 'In 1964 African governments had promised to respect "the borders existing on their achievement of national independence." Why might they?',
      template: {
        steps: [
          { label: '1914', text: 'Britain joins many peoples into **one colony**, Nigeria.' },
          { label: '1960', text: 'Independence, by **talks**. The southeast is one region of the new country.' },
          { label: '1966', text: 'Killings of Igbo people. More than **a million** flee to the southeast.' },
          { label: '1967', key: true, text: 'The southeast declares itself **Biafra**. War, and a **blockade** keeps food out.' },
          { label: '1970', text: 'Biafra gives up. Estimates: **500,000 to 3 million** dead, most from hunger.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['1914 is the root', 'Aburi talks, January 1967', 'Most of the dead starved', 'Nobody could count', 'If one border moves, which is next?'],
        land: [
          'Soldiers took over Nigeria\'s government twice in 1966, in January and in July.',
          'In January 1967 Nigeria\'s leaders met at Aburi, in Ghana, and agreed to give the regions more power. They then disagreed about what they had agreed.',
          'The promise is a resolution of the Organization of African Unity, Cairo, July 1964.',
          'The picture is a reconstruction, not a photograph. Church groups and others flew food in at night, past the blockade, and landed on a stretch of widened road at Uli. It did not feed everyone.',
          'Oil had been found in the southeast, which raised the stakes.',
          'Most African governments backed Nigeria. Four recognized Biafra: Tanzania, Gabon, Ivory Coast and Zambia.'
        ],
        ask: 'Many African borders were drawn by empires. Why would new governments promise to keep them?',
        listenFor: 'If one border is opened, every border could be, and there could be many wars.'
      }
    },
    {
      phase: 'ballotQuebec', kind: 'ballot', eyebrow: 'VI · Whose Country Is It? · Québec', kc: B,
      title: 'Same two words, a third question.',
      footer: 'In **1995** the question was more direct: should Québec "become sovereign"? No won by about one vote in every hundred.',
      template: {
        place: 'Québec, Canada · 20 May 1980',
        question: 'May the government of Québec bargain with Canada for a new agreement?',
        note: 'Britain took Québec from France in **1763** and a British law made it a province of Canada in **1867**. The question is our short version. The real one proposed that Québec make its own laws, "in other words, sovereignty," and still share a **currency** with Canada.',
        slips: [
          { word: 'Oui', gloss: 'Yes', means: 'Start the talks', share: 40.4, result: 'about 40 in 100' },
          { word: 'Non', gloss: 'No', means: 'Leave things as they are', share: 59.6, result: 'about 60 in 100' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['1980: 59.56 to 40.44', '1995: 50.58 to 49.42', 'Sovereignty, with a shared currency', 'The Cree held their own vote, 1995'],
        land: [
          'Ask which step of the ladder this is. The party wanted sovereignty, which is close to the top, with a shared currency. But a Yes in 1980 gave it only permission to bargain, and it promised another vote before anything changed. Voters argued about exactly that.',
          'In October 1995 the Cree, an Indigenous people in northern Québec, held a vote of their own. About 96 in 100 voted to stay in Canada if Québec left. So the question "whose country is it?" can be asked inside Québec too.'
        ],
        ask: 'Which step of the ladder is this?',
        listenFor: 'Independence, or close to it, with a reason: "sovereignty" means having the final say. A student who notices that this Yes only starts the talks has read the slip well.'
      }
    },
    {
      phase: 'retell', kind: 'two-roads', eyebrow: 'VII · Put It Together · Retell It', kc: LO, retelling: true,
      title: 'They asked. What did the empire answer?',
      template: {
        heads: ['They asked', 'The empire answered', 'How it ended'],
        roads: [
          { label: 'Talks', rows: [
            { name: 'India', asked: 'A share, then independence', answer: 'Jail. After the war, talks', end: 'Two countries, 1947' },
            { name: 'Gold Coast', asked: '"Self-Government Now"', answer: 'Jail. Then elections', end: 'Ghana, 1957' },
            { name: 'French West Africa', asked: 'Autonomy or independence', answer: 'A ballot, 1958', end: 'Guinea 1958, the rest 1960' } ] },
          { label: 'War', rows: [
            { name: 'Vietnam', asked: 'Independence, then a "free state"', answer: 'An agreement, then shells', end: 'Dien Bien Phu and Geneva, 1954' },
            { name: 'Algeria', asked: 'Independence, and talks', answer: '"Part of France"', end: 'Évian and a ballot, 1962' },
            { name: 'Angola', asked: 'To choose its future, and talks', answer: '"A province." Arrests', end: 'Coup in Lisbon, 1974; agreement, and free, 1975' } ] }
        ],
        other: { label: 'And some asked: whose country is it?', items: [
          { name: 'Muslim League', text: 'Separate states. Pakistan, 1947' },
          { name: 'Biafra', text: 'A country. War, 1967 to 1970' },
          { name: 'Québec', text: 'Sovereignty, a shared currency. Two votes' } ] }
      },
      notes: {
        minutes: 3,
        keys: ['Pairs: one takes talks, one war', 'Hide the slide; rebuild it', 'Then trade: what is alike?', 'Finish with the bottom strip'],
        land: [
          'Give pairs a minute to study, then blank the screen. One student retells two rows of the first road, the other two rows of the second. Then together: one thing alike, one thing different.',
          'Correct these if you hear them: independence was a gift; the colonies that fought never asked; everyone inside a new country wanted to be there.'
        ],
        ask: 'Pick one row from each road. What is alike in how they went about it? What is different?',
        listenFor: 'Alike: both asked, both had leaders jailed. Different: what the empire answered, and why.'
      }
    },
    {
      phase: 'frame', kind: 'sentence-frame', eyebrow: 'VII · Put It Together · Make a Connection', kc: LO,
      title: 'Two events are not a connection until you say how.',
      footer: 'Good linking words: **showed**, **pushed**, **gave them a reason to**, and for a contrast, **while**. Use this in the Skill Builder.',
      template: {
        largeLabels: true,
        frame: '{{one event}} is connected to {{another event}} because {{how: a cause, a lesson or a contrast}}. I can tell because {{a date or a detail}}.',
        exampleLabel: 'Filled in, for two events from today',
        example: '**The shooting of three ex-soldiers in Accra** is connected to **Nkrumah\'s election from prison** because **it helped to build support for a party that wanted self-government now**. I can tell because **riots followed the shooting, and then Britain agreed to an election, which his party won**.'
      },
      notes: {
        minutes: 1,
        keys: ['Skill 5.B', 'Say how, not just "and"', 'Check the dates run the right way', 'The Skill Builder uses other events'],
        land: [
          'A connection can be a cause, a likeness, a contrast or a lesson that people learned. It needs a "how."',
          'Read the example once and go to work.'
        ],
        ask: 'What word in the example says how?',
        listenFor: '"Helped to build support." Notice "helped": the shooting was one reason, not the only one.',
        ap: 'Skill 5.B: explain how a historical development or process relates to another.'
      }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Work Time · Modules 05, 06, 10',
      title: 'Now you do the history.',
      footer: 'In this order. Checkpoint 2 not finished in class? It is homework.',
      template: {
        modules: [
          { code: 'Module 05', name: 'Skill Builder', note: 'A battle in Vietnam, a war in Algeria, a ballot in Guinea. How are they connected?', url: LESSON },
          { code: 'Module 06', name: 'Checkpoint 1', note: 'What two leaders or parties asked for, and what one movement wanted. On your own, no coach.', url: LESSON },
          { code: 'Module 10', name: 'Checkpoint 2', note: 'Compare one colony from each road. Draft, work with Socrates, revise.', url: LESSON }
        ]
      },
      notes: {
        minutes: 24,
        keys: ['Skill Builder first', 'Checkpoint 1 alone, no coach', 'Checkpoint 2 can go home', 'Early finishers: 07, 08 or 09'],
        land: [
          'Launch all three at once, then circulate. Skill Builder about five minutes, Checkpoint 1 about ten, Checkpoint 2 with the rest.',
          'Checkpoint 1 is an independent check: no Socrates and no coach.',
          'Early finishers, optional: the Evidence Lab (07), the Primary Source (08), which is more of the FLN leaflet, or BeInTheRoom (09), a party meeting in Senegal, eight days before the vote of 1958.'
        ],
        ask: 'Does your comparison say how each people went about it?',
        listenFor: 'Checkpoint 1: a demand, not only a name. Checkpoint 2: "both" and "but," and a reason for the difference.'
      }
    },
    {
      phase: 'close', kind: 'frame-subtitle', kc: LO,
      title: 'They asked. The empire answered. And some asked again: whose country is it?',
      subtitle: 'Next, Topic 8.6: the flags changed. Most of the borders did not. What did the new countries do with what the empires had left them?',
      notes: {
        minutes: 2,
        keys: ['Say the topic in one sentence', 'Hand off to 8.6'],
        land: [
          'The picture is a reconstruction of the vote in Conakry, Guinea, on 28 September 1958. The slips are blank on purpose: ask what the woman is deciding.',
          'Ask for the topic in one sentence. Leave the 8.6 question open.'
        ],
        ask: 'How did colonies leave their empires, and why did some have to fight?',
        listenFor: 'By talks or by war. People asked and pushed on both roads, and how the empire answered helped to decide which one it was. Some groups wanted another border.'
      }
    }
  ]
};
})();
