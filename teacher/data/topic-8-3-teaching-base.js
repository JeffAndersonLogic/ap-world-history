/*
 * Topic 8.3 canonical Teaching OS source.
 * CED: Fall 2026 p. 146 (scripts/lib/ced-source/unit-8.js). Learning
 * objective C (Governance): compare the ways in which the United States and
 * the Soviet Union sought to maintain influence over the course of the Cold
 * War. One Key Concept:
 * KC-6.2.IV.D: "The Cold War produced new military alliances, including NATO
 * and the Warsaw Pact, and led to nuclear proliferation and proxy wars between
 * and within postcolonial states in Latin America, Africa, and Asia."
 * Reasoning process: Comparison. Suggested skill: 5.B, Making Connections.
 * Story: docs/TOPIC-8-3-STORY-DRAFT.md, approval delegated to the independent
 * reviewer loop (Jeff's standing rule of 2026-10-12). First & 10 "Two Rows of
 * Tanks" is written from the same story, and this deck retells it.
 * Wall version: Same three tools. Different answers to "no." Somebody else's war.
 * Retelling slide: the toolbox (phase 'retell').
 *
 * 5.B is modeled on West Germany and the Warsaw Pact (phase 'chain'). The Skill
 * Builder connects Korea and NATO, and Checkpoint 1 offers two nuclear pairs, so
 * no slide writes either answer. The deck gives the evidence for the comparison
 * and never the finished paragraph: that is Checkpoint 2.
 *
 * Bridge only: the two ideologies and the Non-Aligned Movement (8.2), how
 * communists won in China (8.4), how Angola won independence (8.5), apartheid
 * (8.7), Afghanistan and the end of the Cold War (8.8). Pictures and credits:
 * topic-8-3-presentation-assets.js.
 *
 * Class dates: none on the schedule yet. Required modules: 02 First & 10, 05
 * Skill Builder, 06 Checkpoint 1 and 10 Checkpoint 2. When the schedule lists
 * 8.3, its modules must match outline.required and the Work Time pad.
 */
(function(){
const KC = 'KC-6.2.IV.D';
const LO = 'Unit 8: Learning Objective C';
const LESSON = '../unit-8/lesson-8-3-effects-cold-war.html#modules';

window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '8.3',
    minutes: 90,
    title: 'Effects of the Cold War',
    subtitle: 'Same three tools. Different answers to "no." Somebody else\'s war.',
    essentialQuestion: 'How did each superpower try to keep its influence, and what happened when somebody said no?',
    apFocus: 'Comparison, with Making Connections 5.B',
    endTarget: 'Students can compare how the United States and the Soviet Union tried to keep their influence: a likeness (alliances, nuclear weapons and proxy wars), a difference (such as how each answered a "no"), and a reason. They can say what local people were fighting about in Korea, Angola or Nicaragua, and what a superpower added.'
  },

  priorities: {
    must: [
      'One question, asked of both sides: what tool is it using, and what happens when somebody says no?',
      'Three tools: alliances, nuclear weapons, other people\'s wars. Both superpowers used all three.',
      'Connect, do not list. West Germany joins NATO, and days later the Warsaw Pact is signed.',
      'Local people had reasons of their own. Say what they wanted before saying who sent weapons.',
      'Keep the comparison fair. Guatemala and the Contras do not fit the easy version.'
    ],
    should: [
      'Keep the thread: two rows of tanks that never fired, and the places where the firing happened.',
      'Use the supply-line slides the same way three times: the war first, then the two edges.',
      'Leave China for 8.4 and Afghanistan for 8.8.'
    ],
    could: [
      'Point students who want more depth to the deep reading.',
      'Offer the Evidence Lab, the Primary Source or the BeInTheRoom scenario to early finishers.',
      'Show the map: two alliances, and three wars somewhere else.'
    ]
  },

  outline: {
    required: ['02 First & 10', '05 Skill Builder', '06 Checkpoint 1', '10 Checkpoint 2'],
    sections: [
      { label: 'I', title: 'Two rows of tanks', kc: LO, points: [
        'Berlin, 27 October 1961: about sixteen hours, no shots',
        'Influence: the power to shape what other countries do without ruling them',
        'The question: if they held back from war with each other, who did the fighting?'
      ] },
      { label: 'II', title: 'Friends who promise to fight', kc: KC, points: [
        'NATO, 1949, and the Warsaw Pact, 1955',
        'One alliance answers the other',
        'Two members say no: Hungary, 1956, and France, 1966'
      ] },
      { label: 'III', title: 'Weapons nobody wants to use', kc: KC, points: [
        'The arms race, and more countries with the bomb',
        'Deterrence: attack me, and I can still destroy you',
        'Turkey and Cuba, 1962'
      ] },
      { label: 'IV', title: 'Korea', kc: KC, points: [
        'A line on a map becomes a border, and then a war',
        'An American army in the open, Soviet pilots in secret'
      ] },
      { label: 'V', title: 'Angola', kc: KC, points: [
        'Three movements, one country, many helpers',
        'The Senate says no, December 1975'
      ] },
      { label: 'VI', title: 'Nicaragua', kc: KC, points: [
        'A revolution, and the Contras',
        'Congress and the World Court say no'
      ] },
      { label: 'VII', title: 'Who could say no?', kc: LO, points: [
        'Test an easy claim against four cases',
        'Who paid',
        'Retell it: the toolbox'
      ] }
    ],
    wrap: {
      title: 'Put it together',
      columns: ['United States', 'Soviet Union'],
      rows: [
        { label: 'Alliances', cells: ['NATO, 1949. When France said no, the bases closed.', 'Warsaw Pact, 1955. When Hungary said no, tanks came.'] },
        { label: 'Nuclear weapons', cells: ['Thousands of them. Missiles in Turkey.', 'Thousands of them. Missiles in Cuba.'] },
        { label: 'Other people\'s wars', cells: ['An army in Korea; secret money in Angola and Nicaragua', 'Weapons in all three; secret pilots in Korea'] }
      ]
    },
    vocabulary: [
      { term: 'Influence', def: 'The power to shape what other countries do without ruling them.' },
      { term: 'Military alliance', def: 'A group of countries that promise to help defend one another.' },
      { term: 'NATO', def: 'The alliance led by the United States, formed in 1949.' },
      { term: 'Warsaw Pact', def: 'The alliance led by the Soviet Union, formed in 1955.' },
      { term: 'Arms race', def: 'Each side builds more weapons because the other side is building more.' },
      { term: 'Deterrence', def: 'Stopping an attack by making the other side afraid of what you would do back.' },
      { term: 'Nuclear proliferation', def: 'The spread of nuclear weapons to more countries.' },
      { term: 'Proxy war', def: 'A war in which big powers back different sides instead of fighting each other openly. A proxy is a stand-in.' },
      { term: 'Contras', def: 'Rebels who fought the Sandinista government of Nicaragua, with American money and weapons.' }
    ],
    watch: [
      { myth: '"It was a cold war, so nobody died."', fix: 'The two superpowers never fought a full war against each other. Millions died in Korea, Angola and other wars.' },
      { myth: '"NATO and the Warsaw Pact were the same thing with different flags."', fix: 'The promises look alike. Compare what happened when a member said no.' },
      { myth: '"The Americans always listened. The Soviets never did."', fix: 'Guatemala in 1954 and the Contras do not fit. Change the claim until it fits.' },
      { myth: '"Koreans, Angolans and Nicaraguans were puppets."', fix: 'They had quarrels and plans of their own. Kim Il Sung asked for his war, and Cuba sent soldiers without telling Moscow first.' },
      { myth: '"Only two countries had the bomb."', fix: 'Britain in 1952, France in 1960 and China in 1964.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the objective, the myths.', students: 'Not projected.', slide: 1 },
    { id: 'beready', label: 'BeReady', range: '0-4', minutes: 4, teacher: 'Retrieve 7.2, 8.1 and 8.2.', students: 'Answer from memory.', slide: 2 },
    { id: 'question', label: 'The Question', range: '4-5', minutes: 1, teacher: 'A street, and tanks at both ends.', students: 'Find the second row of tanks.', slide: 3 },
    { id: 'roadmap', label: 'Road Map', range: '5-6', minutes: 1, teacher: 'Read the seven headers.', students: 'Set up a page: two columns, four rows.', slide: 4 },
    { id: 'first10', label: 'First & 10', range: '6-19', minutes: 13, teacher: 'Read "Two Rows of Tanks" in class.', students: 'Read, answer three questions, rate confidence.', slide: 5 },
    { id: 'standoff', label: 'I: The Tanks', range: '19-20', minutes: 1, teacher: 'Why did nobody fire?', students: 'Name what stood behind each row.', slide: 6 },
    { id: 'pact', label: 'II: Alliances', range: '20-30', minutes: 10, teacher: 'Two promises, one link, two exits. Model 5.B.', students: 'Compare what happened when a member said no.', slide: 7 },
    { id: 'stockpiles', label: 'III: The Bomb', range: '30-38', minutes: 8, teacher: 'Read the lines; then Turkey and Cuba.', students: 'See one fear from both ends.', slide: 12 },
    { id: 'korea', label: 'IV: Korea', range: '38-43', minutes: 5, teacher: 'The war first, then the two edges.', students: 'Say what was open and what was secret.', slide: 15 },
    { id: 'angola', label: 'V: Angola', range: '43-48', minutes: 5, teacher: 'Same shape, a new war. Then vote.', students: 'Vote as a senator, December 1975.', slide: 17 },
    { id: 'nicaragua', label: 'VI: Nicaragua', range: '48-52', minutes: 4, teacher: 'Same shape, a third time.', students: 'Predict the edges before they show.', slide: 20 },
    { id: 'claim', label: 'VII: Who Could Say No?', range: '52-56', minutes: 4, teacher: 'Test an easy claim until it breaks.', students: 'Fix the claim. Then count the cost.', slide: 23 },
    { id: 'retell', label: 'Retell It', range: '56-61', minutes: 5, teacher: 'Hide the toolbox; rebuild it.', students: 'Retell in pairs.', slide: 25 },
    { id: 'worktime', label: 'Work Time', range: '61-88', minutes: 27, teacher: 'Launch three modules, then circulate.', students: 'Skill Builder, Checkpoint 1, Checkpoint 2.', slide: 27 },
    { id: 'close', label: 'Landing', range: '88-90', minutes: 2, teacher: 'One sentence, and the hand-off to 8.4.', students: 'Say the topic in one sentence.', slide: 28 }
  ],

  quickLaunch: [
    { label: 'Student Lesson 8.3', url: '../unit-8/lesson-8-3-effects-cold-war.html' },
    { label: 'First & 10', url: '../unit-8/first-and-10-topic-8-3-effects-cold-war-capture.html' },
    { label: 'Deep Reading', url: '../unit-8/deep-reading-topic-8-3-effects-cold-war.html' }
  ],
  projection: { storageKey: 'behistorical-topic-8-3-slide', title: 'Topic 8.3 Presentation', file: 'present-topic-8-3.html' },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'Same three tools. Different answers to "no." Somebody else\'s war.',
      subtitle: 'Comparison, with Making Connections 5.B. One learning objective, one Key Concept.',
      notes: {
        minutes: 2,
        keys: ['Spine: tools, answers to no, cost', 'Ask one question of both sides', 'Connect, do not list', 'Local people had their own reasons', 'Keep the comparison fair', 'China waits for 8.4'],
        land: [
          'CED p. 146. Learning objective C: compare the ways in which the United States and the Soviet Union sought to maintain influence over the course of the Cold War.',
          'KC-6.2.IV.D: "The Cold War produced new military alliances, including NATO and the Warsaw Pact, and led to nuclear proliferation and proxy wars between and within postcolonial states in Latin America, Africa, and Asia."',
          'The CED\'s optional examples are the Korean War, the Angolan Civil War and the Sandinista-Contras conflict in Nicaragua. This lesson uses all three, one for each region.',
          'Hungary, France and Guatemala are not in the CED. They are here because a comparison needs a pair, and a fair comparison needs a case that does not fit.',
          'Myths to listen for: a cold war killed nobody; the alliances were the same; the Americans always listened; local people were puppets.'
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
          { label: 'Topic 7.2', text: 'In 1914 the powers of Europe had promised to help their friends. What did those promises do when one of them went to war?' },
          { label: 'Topic 8.1', text: 'What new weapon did the United States use on Japan in August 1945?' },
          { label: 'Topic 8.2', text: 'What did Truman and Zhdanov both tell the world in 1947?' }
        ],
        turn: 'Each superpower wanted **friends**, and each wanted to be **safe**. What do you think they **built** to get both?'
      },
      notes: {
        minutes: 4,
        keys: ['Fast answers, no reteaching', '7.2: they pulled others in', '8.1: the atomic bomb', '8.2: the world has two sides', 'Then ask what they built'],
        land: [
          'No notes. Take fast answers and do not reteach.',
          'Accept: the promises pulled one country after another into the war (7.2); the atomic bomb (8.1); that the world was split into two sides (8.2).',
          'Each answer comes back: 7.2 in section II, 8.1 in section III, 8.2 in sections IV to VI.',
          'The last question is the one that Topic 8.2 ended with.'
        ],
        ask: 'If promises to friends helped to spread the war in 1914, why might countries make them again in 1949?',
        listenFor: 'Because a promise can also frighten an attacker away. That idea has a name later: deterrence.',
        ap: 'Retrieval plus bridge: the last line is 8.2\'s hand-off.'
      }
    },
    {
      phase: 'question', kind: 'frame-subtitle',
      title: 'Nobody fired. So how did each side keep its influence?',
      subtitle: 'Berlin, October 1961: American tanks in front, Soviet tanks at the far end of the street.',
      notes: {
        minutes: 1,
        keys: ['Checkpoint Charlie, Berlin, October 1961', 'Near: American. Far: Soviet', 'Find the second row of tanks', 'Influence: shape without ruling'],
        land: [
          'A real United States Army photograph. American tanks stand beside the checkpoint booth. Soviet tanks face them from far down the street.',
          'Influence is the power to shape what other countries do without ruling them. Say it now: students need the word for the whole lesson.'
        ],
        ask: 'Where are the other tanks? What would have to go wrong for somebody to fire?',
        listenFor: 'One nervous soldier, one mistake. A shot could start a war between two countries with nuclear weapons.'
      }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Today\'s Road Map', title: 'Where we are going today.',
      template: {
        question: 'How did each superpower try to keep its influence, and what happened when somebody said no?',
        stops: [
          { label: 'I', text: 'Two rows of tanks' },
          { label: 'II', text: 'Friends who promise to fight' },
          { label: 'III', text: 'Weapons nobody wants to use' },
          { label: 'IV', text: 'Korea' },
          { label: 'V', text: 'Angola' },
          { label: 'VI', text: 'Nicaragua' },
          { label: 'VII', text: 'Who could say no?' }
        ],
        thenLabel: 'Then',
        then: 'Skill Builder · Checkpoint 1 · Checkpoint 2'
      },
      notes: {
        minutes: 1,
        keys: ['Read the seven headers aloud', 'II and III: tools one and two', 'IV to VI: tool three, three times', 'Page: two columns, four rows'],
        land: [
          'Read the headers aloud. Every story slide names its section.',
          'Have students set up a page with two columns, United States and Soviet Union, and four rows: alliances, nuclear weapons, other people\'s wars, and "when somebody said no." They fill it from the reading and check it on the slides.'
        ],
        ask: 'Three of these headers are countries. What do you think will happen there?',
        listenFor: 'That is where the fighting was.'
      }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10',
      title: 'Read for three tools and one difference.',
      subtitle: 'Two columns: United States and Soviet Union. Four rows: alliances, nuclear weapons, other people\'s wars, and what happened when somebody said no.',
      action: { label: 'Open First & 10', url: '../unit-8/first-and-10-topic-8-3-effects-cold-war-capture.html' },
      notes: {
        minutes: 13,
        keys: ['Read "Two Rows of Tanks" in class', 'Two columns, four rows', 'Q1 and Q2 Making Connections', 'Q3 Comparison', 'Answers reach Canvas via Gather'],
        land: [
          'Students read in class. The slides that follow retell the reading with evidence, so they are retrieval, not a first telling.',
          'Circulate for lists. If a student has written two events, ask: what did the first one have to do with the second?',
          'Question 01 joins two events. Question 02 asks what local people wanted and what a superpower added. Question 03 gives a first try at the comparison.'
        ],
        ask: 'Which "no" in this reading surprised you most?',
        listenFor: 'Any case with a detail: Hungary, France, the American Congress.'
      }
    },
    {
      phase: 'standoff', kind: 'standoff', eyebrow: 'I · Two Rows of Tanks', kc: LO,
      title: 'Why did nobody fire?',
      template: {
        behindLabel: 'Behind this row',
        left: { name: 'American tanks', count: 4, behind: ['Thousands of **nuclear weapons**', 'A team of allies called **NATO**'] },
        right: { name: 'Soviet tanks', count: 4, behind: ['Thousands of **nuclear weapons**', 'A team of allies called the **Warsaw Pact**'] },
        gap: { distance: 'about 100 yards', facts: [{ number: '16', label: 'hours, or about that' }, { number: '0', label: 'shots' }], question: 'If they held back from war with **each other**, who did the fighting?' }
      },
      notes: {
        minutes: 1,
        keys: ['27 to 28 October 1961', 'About sixteen hours, no shots', 'One shell risked nuclear war', 'Soviet tanks left first, then American', 'So who did the fighting?'],
        land: [
          'Ten Soviet tanks rolled up on 27 October, and they stood face to face with the Americans from that evening until the next morning. The drawing does not show the real number of tanks.',
          'The Soviet tanks pulled back first, and the American tanks followed.',
          'The two superpowers never fought a full-scale war against each other. Their forces did clash. Soviet pilots fought Americans in secret in Korea, and in July 1960 the Soviet Union shot down an American spy plane and said so.'
        ],
        ask: 'What did each driver have to be afraid of, besides the tank in front?',
        listenFor: 'Everything behind it: the allies, and the bombs.'
      }
    },
    {
      phase: 'pact', kind: 'cine-mirror', eyebrow: 'II · Friends Who Promise to Fight · Two Promises', kc: KC,
      title: 'Two promises that look like twins.',
      footer: 'A **military alliance**: countries that promise to help defend one another.',
      template: {
        left: { name: 'NATO, 1949' },
        right: { name: 'Warsaw Pact, 1955' },
        rows: [
          { label: 'Who', left: 'The United States, Canada and ten countries of Western Europe', right: 'The Soviet Union and seven countries of Eastern Europe' },
          { label: 'The promise', left: '"... an attack against them all ..."', right: '"... come to the assistance of the state or states attacked ..."' },
          { label: 'Members\' governments', left: 'Most were **chosen by voters**, and had asked for American protection', right: 'Most were put in power, or kept there, with help from **Soviet troops**' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Tool one: alliances', 'NATO: April 1949, twelve countries', 'Warsaw Pact: May 1955, eight countries', 'Same promise on paper', 'Look at the third row'],
        land: [
          'Left: President Truman signs the paper that put the North Atlantic Treaty into effect, August 1949. Right: the hall in Warsaw where the Pact was signed, May 1955.',
          'NATO, Article 5: "an armed attack against one or more of them in Europe or North America shall be considered an attack against them all ..."',
          'Warsaw Pact, Article 4: each member shall "come to the assistance of the state or states attacked with all such means as it deems necessary, including armed force."',
          'The third row says "most" on purpose. Portugal, a founding member of NATO, was a dictatorship.'
        ],
        ask: 'Read only the promises. Could you tell which one was American?',
        listenFor: 'Hardly. That is the likeness. The third row is where a difference starts.'
      }
    },
    {
      phase: 'chain', kind: 'cause-chain', eyebrow: 'II · Friends Who Promise to Fight · Make the Connection', kc: KC,
      title: 'One alliance answers the other.',
      footer: 'A connection says how one event **shaped** the next. In the **Skill Builder** you make one yourself.',
      template: {
        steps: [
          { tag: 'May 1955', label: 'A move', text: 'West Germany joins NATO and may build an army again.', key: true },
          { tag: 'Since 1941', label: 'A memory', text: 'Germany had invaded the Soviet Union. Tens of millions of Soviet people died in the war.' },
          { tag: 'In Moscow', label: 'A fear', text: 'A German army is coming back, this time with American friends.' },
          { tag: '14 May 1955', label: 'An answer', text: 'The Soviet Union and seven others sign the Warsaw Pact.' }
        ],
        links: ['wakes', 'which feeds', 'so']
      },
      notes: {
        minutes: 3,
        keys: ['This models skill 5.B', 'Two events are only a list', 'The arrows are the thinking', 'West Germany joins; days later, the Pact', 'Control was a reason too'],
        land: [
          'Cover the arrows and read the boxes: a list. Uncover the arrows: a connection. The skill is in the arrows.',
          'About 27 million Soviet people died in the Second World War.',
          'Be fair: fear of Germany was one reason. The Pact also gave Moscow another way to hold its allies together and keep troops in their countries. The next two slides show that side.'
        ],
        ask: 'Which arrow is the hardest to prove? What evidence would you want?',
        listenFor: 'The fear, because it is about what people thought. A letter, a speech or a record of a meeting would help.',
        ap: 'Skill 5.B: explain how a historical development or process relates to another historical development or process.'
      }
    },
    {
      phase: 'budapest', kind: 'story-scene', eyebrow: 'II · Friends Who Promise to Fight · Hungary', kc: KC,
      title: 'Budapest, 1956.',
      footer: 'About 2,500 Hungarians were killed. Around 200,000 fled. In 1958 Nagy was tried in secret and hanged.',
      template: {
        steps: [
          { label: 'October', text: 'Hungarians rise up against their communist government and the Soviet troops in their country.' },
          { label: '31 Oct.', text: 'Leaders in Moscow decide to crush the uprising.' },
          { label: '1 Nov.', key: true, text: 'The prime minister, **Imre Nagy**, says that Hungary is leaving the Warsaw Pact.' },
          { label: '4 Nov.', text: 'Soviet tanks attack Budapest.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['Say it "Nodj"', 'Budapest is the capital of Hungary', 'The first "no," and it wants out', 'About 2,500 killed, 200,000 fled'],
        land: [
          'A real photograph: a Soviet tank at a barricade in Budapest, 1956. A boy watches from the near side of the street.',
          'Mind the order. Moscow decided on 31 October to use force, and new Soviet troops were already coming in when Nagy made his announcement on 1 November. He did not know about the decision. The tanks answered the whole uprising, not only the words about the Pact.',
          'Nagy asked the United Nations and the great powers to protect Hungary. No army came.'
        ],
        ask: 'Look at the boy. What do you think he understands about what he is seeing?',
        listenFor: 'Any careful answer that starts from the picture.'
      }
    },
    {
      phase: 'france', kind: 'story-scene', eyebrow: 'II · Friends Who Promise to Fight · France', kc: KC,
      title: 'France, 1966.',
      footer: 'A member of NATO said no. The answer was moving trucks.',
      template: {
        steps: [
          { label: 'March', key: true, text: 'President **Charles de Gaulle** says that French forces will leave NATO\'s command.' },
          { label: 'His terms', text: 'Foreign troops must leave France too.' },
          { label: 'Spring', text: 'The Americans argue against it, in letters.' },
          { label: '1967', text: 'By spring, most American soldiers have gone. NATO\'s headquarters moves to Belgium.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['Say it "duh GOHL"', 'The second "no," ten years after Hungary', 'Letters, then trucks', 'This picture is AI-made; the last one was a photograph'],
        land: [
          'The picture is an AI reconstruction of an American depot. It sets the scene and proves nothing. The Budapest picture before it is a real photograph.',
          'France stayed in the treaty. The next slide says so, and asks why the two answers were so different.'
        ],
        ask: 'One of these two pictures was made by a computer. What can the photograph from Budapest tell a historian that this one cannot?',
        listenFor: 'The photograph records something that was really there. This picture shows only what somebody imagined.'
      }
    },
    {
      phase: 'exits', kind: 'two-exits', eyebrow: 'II · Friends Who Promise to Fight · Two Members Say No', kc: KC,
      title: 'Try the door.',
      template: {
        left: { tag: 'Warsaw Pact', name: 'Hungary, 1956', door: 'shut', stamp: 'Blocked', said: 'We are leaving the alliance. We will be neutral.', answer: '**Tanks.** Moscow had already decided to crush the uprising. A new government that it trusted.' },
        right: { tag: 'NATO', name: 'France, 1966', door: 'open', stamp: 'Open', said: 'Our forces leave NATO\'s command. Foreign troops leave our land.', answer: 'Letters that argued, and then **moving trucks**. The bases closed.' },
        carefulLabel: 'Not exact twins',
        careful: 'Hungary tried to leave its alliance **completely**. France **stayed in the treaty** and left only the shared command.'
      },
      notes: {
        minutes: 3,
        keys: ['Two members say no, two answers', 'Hungary: Moscow decides 31 October; tanks 4 November', 'France: letter, March 1966', 'Not exact twins: say why', 'Leave the reason to students'],
        land: [
          'The words beside "It said" are our summary, so they carry no quotation marks.',
          'De Gaulle to President Johnson, 7 March 1966: "France proposes to recover the entire exercise of her sovereignty over her territory, presently impaired by the permanent presence of allied military elements ..." Sovereignty means the power to rule your own country.',
          'He gave the Americans until 1 April 1967. NATO\'s headquarters moved to Belgium.',
          'Students explain this difference in Checkpoint 2, if they choose it. Take ideas aloud and do not write a finished answer on the board.'
        ],
        ask: 'Go back to the third row of the two promises. Could it help to explain the two doors?',
        listenFor: 'How each government came to power, and what Moscow feared would happen next if one country left.',
        ap: 'Comparison: the same question, asked twice, and then a reason.'
      }
    },
    {
      phase: 'stockpiles', kind: 'stockpiles', eyebrow: 'III · Weapons Nobody Wants to Use · The Arms Race', kc: KC,
      title: 'Each side builds because the other side is building.',
      template: {
        from: 1945, to: 1990, max: 44000, ticks: [0, 10000, 20000, 30000, 40000], years: [1945, 1970, 1980, 1990], unit: 'Nuclear weapons',
        alt: 'A line graph of nuclear weapons from 1945 to 1990. The American line rises fast to about 31,000 in 1967 and then falls slowly. The Soviet line starts later, passes the American line in the late 1970s and reaches about 40,000 in 1986.',
        left: { name: 'United States', dy: 26, points: [[1945, 2], [1949, 170], [1950, 299], [1955, 2422], [1960, 18638], [1962, 25540], [1965, 31139], [1967, 31255], [1970, 26008], [1975, 27519], [1980, 24104], [1985, 23368], [1986, 23317], [1990, 21392]] },
        right: { name: 'Soviet Union', dy: 0, points: [[1945, 0], [1949, 1], [1950, 5], [1955, 200], [1960, 1627], [1962, 3346], [1965, 6144], [1967, 8400], [1970, 11736], [1975, 19235], [1980, 30665], [1985, 38582], [1986, 40159], [1990, 32980]] },
        marks: [{ side: 'left', year: 1962, value: 25540, label: '1962: 25,540', dx: -12, dy: -8, anchor: 'end' }, { side: 'right', year: 1962, value: 3346, label: '1962: 3,346', dx: 38, dy: 7, anchor: 'start' }, { side: 'right', year: 1986, value: 40159, label: '1986: 40,159', dx: -12, dy: -6, anchor: 'end' }],
        joined: [{ year: 1949, name: 'Soviet Union', anchor: 'end' }, { year: 1952, name: 'Britain', anchor: 'start' }, { year: 1960, name: 'France' }, { year: 1964, name: 'China' }, { year: 1974, name: 'India' }],
        note: 'In green: countries that **first tested** a nuclear device after the United States did in 1945. The bomb spreading to more countries is **nuclear proliferation**.',
        source: 'Federation of American Scientists, through Our World in Data. Soviet figures are estimates.'
      },
      notes: {
        minutes: 3,
        keys: ['Tool two: nuclear weapons', 'American line climbs first', 'Soviet line passes in the late 1970s', 'Then Britain, France, China and India', '1968: a treaty to close the club'],
        land: [
          'Read it aloud: up is more bombs, right is later. The solid line is American and the dashed line is Soviet.',
          'An arms race: each side builds more because the other side is building more.',
          'Britain, France and China had far fewer, a few hundred each by the 1980s. France and China did not want to depend on somebody else\'s bomb.',
          'In 1968 the two superpowers signed the same treaty. Countries without the bomb that joined it agreed not to build one.',
          'Soviet scientists had begun work on a bomb during the war. In August 1945, two weeks after Hiroshima, Stalin put a special committee in charge of it. Students may use that pair in Checkpoint 1, so give the facts and leave the reason to them.',
          'India tested a device in 1974 and called it peaceful. Do not count it as a sixth stockpile yet.'
        ],
        ask: 'Put a finger on 1962. Who is ahead? If you led the other side, what might you try?',
        listenFor: 'The United States, by a long way. Take any idea that starts from the gap. Cuba is two slides away, and it had more than one reason behind it.'
      }
    },
    {
      phase: 'deterrence', kind: 'cine-lower', eyebrow: 'III · Weapons Nobody Wants to Use · Deterrence', kc: KC,
      title: 'Why build a bomb you hope never to use?',
      template: {
        beats: [
          { label: 'Deterrence', key: true, text: 'If you attack me, I can still **destroy you**. That is meant to stop you.' },
          { label: 'For friends', text: 'Stay close to me, and an enemy will think twice before attacking **you**.' },
          { label: 'The hole in it', text: 'It works only if nobody makes a **mistake**.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Deterrence: fear stops the attack', 'It works only if they believe you', 'Also meant to protect friends', 'Picture: American test, 1954'],
        land: [
          'A real photograph: the American test called Castle Romeo at Bikini Atoll in the Pacific, March 1954. People of the islands had been moved from their homes for the tests.',
          'Deterrence is also meant to protect friends: stay close to me, and an enemy will think twice before attacking you. That ties tool two to tool one.',
          'It has a hole in it. It works only if nobody makes a mistake. The BeSurreal card is about a mistake, a bear and a fence.'
        ],
        ask: 'If the plan works, what do you see?',
        listenFor: 'Nothing. No attack. That is why it is so hard to prove that it worked.'
      }
    },
    {
      phase: 'missiles', kind: 'cine-mirror', eyebrow: 'III · Weapons Nobody Wants to Use · October 1962', kc: KC,
      title: 'Missiles on a friend\'s land, twice.',
      footer: '27 October 1962: Kennedy offers **in public** not to invade Cuba if the missiles go. **In private**, he promises that the ones in Turkey will go too. The next day, Khrushchev agrees.',
      template: {
        left: { name: 'Turkey' },
        right: { name: 'Cuba' },
        rows: [
          { label: 'Whose missiles', left: 'American, on the land of a **NATO** ally', right: 'Soviet, on the land of a **communist** ally' },
          { label: 'How close', left: 'Next door to the Soviet Union', right: '90 miles from the United States' },
          { label: 'Who knew', left: 'Moscow **knew** they were there', right: 'Sent in **secret**, 1962; found by an American spy plane' }
        ]
      },
      notes: {
        minutes: 3,
        keys: ['Put a finger on Turkey first', 'Same tool, seen from two ends', 'Thirteen days in October 1962', 'Khrushchev: "But Turkey adjoins us"', 'Public deal, private promise'],
        land: [
          'Left: an American army briefing chart about the missiles in Turkey. Right: a picture of a missile site in Cuba, taken from an American spy plane, October 1962.',
          'Khrushchev to Kennedy, 27 October 1962: "You are disturbed over Cuba. You say that this disturbs you because it is 90 miles by sea from the coast of the United States of America. But Turkey adjoins us." To adjoin is to be right next door.',
          'That was one year to the day after the tanks met in Berlin.',
          'These were not the only ones: Italy and Britain had American missiles too, and Khrushchev says so in the same letter.',
          'Kennedy\'s public offer had conditions: the missiles had to go, with the United Nations checking. His brother Robert gave the private promise to the Soviet ambassador the same day. The missiles left Turkey in April 1963, and the promise stayed secret for years.',
          'Turkey was not the only reason for the missiles in Cuba. Khrushchev also wanted to protect Cuba from an invasion and to catch up in long-range weapons.',
          'Joining these two moves is one of the choices in Checkpoint 1, so take links aloud and do not write the paragraph.'
        ],
        ask: 'What did an American family fear in October 1962? What might a Soviet family have feared, looking at Turkey?',
        listenFor: 'The same thing. Then ask what was different: Moscow knew about one, and the other was hidden.'
      }
    },
    {
      phase: 'korea', kind: 'story-scene', eyebrow: 'IV · Korea · Two States, One War', kc: KC,
      title: 'A line on a map, then a war.',
      footer: 'A **proxy** is a stand-in. In a **proxy war**, big powers back different sides instead of fighting each other openly.',
      template: {
        side: 'left',
        steps: [
          { label: 'Before', text: 'Korea has been a colony of **Japan** since 1910.' },
          { label: '1945', text: 'Two American officers pick a line, the **38th parallel**: Soviet troops north, Americans south.' },
          { label: '1948', text: 'Two governments. Each says that **all** of Korea is its own.' },
          { label: '1950', key: true, text: '**Kim Il Sung**, in the North, asks Stalin again. Stalin says yes. The North invades on 25 June.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Tool three: other people\'s wars', 'Proxy means stand-in', 'Koreans wanted one Korea', 'Kim asked; Stalin first said no', 'Asia: a war between two states'],
        land: [
          'A real photograph from June 1951: a girl carries her brother past a stopped American tank at Haengju, Korea.',
          'Start with what Koreans wanted. Both governments wanted one Korea. They disagreed about who should rule it.',
          'Kim had asked in 1949, and Stalin had said no. In early 1950 he agreed.',
          'This is a war between two postcolonial states: the Key Concept\'s "between."'
        ],
        ask: 'Whose idea was this war?',
        listenFor: 'Kim Il Sung\'s, with Stalin\'s permission. That is why "puppet" is the wrong word.'
      }
    },
    {
      phase: 'koreaLines', kind: 'supply-lines', eyebrow: 'IV · Korea · Who Sent What', kc: KC,
      title: 'One side sends an army. The other hides its pilots.',
      template: {
        left: { name: 'United States', sent: [{ text: 'An **army**, in the name of the United Nations' }], others: 'Fifteen other countries sent soldiers too.' },
        right: { name: 'Soviet Union', sent: [{ text: 'Soviet-made **tanks and guns**', label: 'Easy to spot' }, { text: '**Pilots** and their planes', secret: true }], others: '**China** sent hundreds of thousands of soldiers.' },
        war: { kind: 'A war between two states', place: 'Korea', dates: '1950 to 1953',
          a: { name: 'South Korea', wants: 'Wants one Korea, not communist' },
          b: { name: 'North Korea', wants: 'Wants one Korea, under Kim Il Sung' },
          cost: 'About **3 million** dead. Most were Korean, and more than half were civilians.' }
      },
      notes: {
        minutes: 3,
        keys: ['Middle first: what did Koreans want?', 'Then the two edges', 'Solid line: open. Dashed: secret', 'Americans knew about the pilots', 'It ended near where it started'],
        land: [
          'Teach the shape now, because it comes back twice. The war sits in the middle, with its own two sides. What came from outside is at the edges. A solid line could be seen by the other side. A dashed line was a secret.',
          'Soviet pilots flew in planes with Chinese or North Korean markings. American officials worked it out and kept quiet, because neither side wanted a bigger war.',
          'China sent its army when the American-led forces came near its border. How communists came to rule China is Topic 8.4.',
          'The fighting stopped on 27 July 1953. No peace treaty was signed, and Korea is still divided.'
        ],
        ask: 'Why would the Americans keep a Soviet secret?',
        listenFor: 'If the public knew, there might be a demand for war with the Soviet Union. It is Checkpoint Charlie again.'
      }
    },
    {
      phase: 'angola', kind: 'story-scene', eyebrow: 'V · Angola · Three Movements', kc: KC,
      title: 'One country, three movements that want to rule it.',
      footer: 'How Angola and other colonies became independent is Topic 8.5. Today: who came to help, and why.',
      template: {
        steps: [
          { label: '1974', text: 'A new government in **Portugal** decides to let its colonies go.' },
          { label: 'Three', text: 'The **MPLA**, **FNLA** and **UNITA** fought the Portuguese. Now they fight one another.' },
          { label: '11 Nov. 1975', key: true, text: 'Independence day. The MPLA, in the capital, **Luanda**, declares a government.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Africa: a war within one state', 'All three had fought Portugal', 'The quarrel came before the helpers', 'MPLA held Luanda'],
        land: [
          'A real photograph, printed by the American government in 1982 in a booklet about the Cuban armed forces: a Cuban tank and its crew in Angola. Cubans had been there since 1975.',
          'This is the Key Concept\'s "within": one postcolonial state, fighting over who will rule it.',
          'The movements drew support from different parts of the country and had quarreled for years before 1975.',
          'On the same day the FNLA and UNITA each declared independence too, in other cities. The MPLA\'s government came before the American Senate voted, not because of the vote.'
        ],
        ask: 'The tank in this picture is Soviet-made and its crew is Cuban. Where is it? What does that tell you?',
        listenFor: 'Angola. The war was local, and help came from far away.'
      }
    },
    {
      phase: 'angolaLines', kind: 'supply-lines', eyebrow: 'V · Angola · Who Sent What', kc: KC,
      title: 'The helpers have minds of their own.',
      template: {
        left: { name: 'United States', sent: [{ text: '**Money and weapons**, through the CIA', secret: true }], others: '**South Africa** sent troops. Its white minority ruled the Black majority.' },
        right: { name: 'Soviet Union', sent: [{ text: '**Weapons** by ship and plane', label: 'No secret for long' }], others: '**Cuba** sent soldiers. Fidel Castro did not tell Moscow first.' },
        war: { kind: 'A war within one state', place: 'Angola', dates: '1975 to 2002, with breaks',
          a: { name: 'FNLA and UNITA', wants: 'Each wants to rule Angola' },
          b: { name: 'MPLA', wants: 'Holds Luanda, and wants to rule Angola' },
          cost: 'At least **half a million** dead by 2002, many after the Cold War' }
      },
      notes: {
        minutes: 2,
        keys: ['Same shape, new war', 'CIA: the American spy agency', 'South Africa on one side', 'Castro decided for himself', 'The war outlived the Cold War'],
        land: [
          'Middle first again. Have students read the two sides before the edges.',
          'Castro decided on 4 November 1975 to send soldiers, and he told Moscow afterward. By the spring of 1976 there were about 36,000 Cubans in Angola, and by 1988 about 50,000.',
          'Many African governments were shocked that South Africa was fighting there, and that helped the MPLA win friends.',
          'American help stopped in 1976 and began again in the 1980s. The war ended in 2002. Human Rights Watch gives an estimate of 300,000 deaths from late 1992 to 1994 alone, after the Cold War, so do not count every death as the superpowers\' doing.'
        ],
        ask: 'What is the same as Korea? What is new?',
        listenFor: 'Same: outside weapons on both sides. New: a war inside one country, the Americans are the ones hiding, and the helpers act for themselves.'
      }
    },
    {
      phase: 'senate', kind: 'decision-crossroads', eyebrow: 'V · Angola · Somebody Says No', kc: KC,
      title: 'You are an American senator. Vote.',
      template: {
        contextLabel: 'Washington, 19 December 1975',
        context: 'Secret American money is going to Angola. The news is out. Eight months ago the United States lost a long war in **Vietnam**.',
        options: [
          { label: 'Vote A', action: 'Keep sending the money', tradeoff: 'If we stop, the Soviet Union\'s side may win, and other friends may stop trusting us.' },
          { label: 'Vote B', action: 'No more money', tradeoff: 'If we stay, we may slide into another long war far from home.' }
        ],
        question: 'Stand by your vote with one reason. Then ask: could anyone in the **Soviet Union** have held this vote?'
      },
      notes: {
        minutes: 1,
        keys: ['Hands up: A or B', 'Real vote: 54 to 22 for no more money', 'Vietnam was on their minds', 'A "no" from inside'],
        land: [
          'Take a quick show of hands, then tell them: the Senate voted 54 to 22 against any more money for the war. The House agreed in January, and it became law in February 1976.',
          'The arguments in the two boxes are our summary of what senators and the government said.',
          'The Soviet Union had one legal party and no free elections. No parliament there could stop its leaders in this way.'
        ],
        ask: 'We have seen allies say no. Who is saying no this time?',
        listenFor: 'The country\'s own elected lawmakers.'
      }
    },
    {
      phase: 'nicaragua', kind: 'story-scene', eyebrow: 'VI · Nicaragua · A Revolution and Its Enemies', kc: KC,
      title: 'One family, a revolution, and a war.',
      template: {
        side: 'left',
        steps: [
          { label: 'Before', text: 'The **Somoza** family rules for more than forty years, mostly with American support.' },
          { label: '1979', key: true, text: 'A revolution led by the **Sandinistas** throws them out.' },
          { label: 'Then', text: 'Land for poor farmers. Reading lessons. Newspapers shut down. Soviet and Cuban weapons.' },
          { label: '1981', text: 'President **Reagan** fears a second Cuba. The CIA begins to back rebels called the **Contras**.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['Latin America: a war within one state', 'Somozas out, Sandinistas in', 'Contra: against', 'Predict the edges'],
        land: [
          'A real photograph: Contra fighters in the southeast of Nicaragua, 1987. The fighters are posing for someone who was with them.',
          'Contras is short for the Spanish word for counterrevolutionaries, people who fight against a revolution. They included former soldiers of Somoza, and also farmers and people who had once supported the revolution.',
          'Read the third line fairly. It holds things that supporters praised and things that opponents feared.'
        ],
        ask: 'You know the shape now. Before the next slide, predict: what is at each edge?',
        listenFor: 'American money and weapons on one side, Soviet and Cuban help on the other.'
      }
    },
    {
      phase: 'nicaraguaLines', kind: 'supply-lines', eyebrow: 'VI · Nicaragua · Who Sent What', kc: KC,
      title: 'Congress says no. The White House finds a way around.',
      template: {
        left: { name: 'United States', sent: [{ text: '**Money, weapons and training** for the Contras', secret: true, label: 'Secret at first' }, { text: '**Mines** in the harbors, 1984', secret: true }], others: 'October 1984: **Congress** cuts off the money. The White House secretly keeps weapons going.' },
        right: { name: 'Soviet Union', sent: [{ text: '**Weapons** and loans', label: 'Often through allies' }], others: '**Cuba** sent military advisers and teachers.' },
        war: { kind: 'A war within one state', place: 'Nicaragua', dates: '1981 to 1990',
          a: { name: 'Contras', wants: 'Want the Sandinistas out of power' },
          b: { name: 'Sandinistas', wants: 'Want to keep their revolution' },
          cost: 'About **30,000** dead in a country of about three and a half million' }
      },
      notes: {
        minutes: 2,
        keys: ['Check the predictions', 'Mines: early 1984', 'Congress: no, October 1984', 'Secret supplies: known in 1986', '1990: the Sandinistas lose an election'],
        land: [
          'The help to the Contras began as a secret. It was in the newspapers before long, but the government did not say all that it was doing.',
          'The Soviet Union signed a military aid treaty with Nicaragua in 1981 and kept the details secret. Most of the early weapons came through Cuba, Bulgaria and other allies. The Americans watched them arrive.',
          'After Congress cut off the money, people in the White House secretly kept weapons going to the Contras, partly with money from selling weapons to Iran. The news came out in the autumn of 1986.',
          'The "no" was not complete, and it did not last. In 1985 Congress allowed $27 million for humanitarian help, which means supplies but not weapons. In October 1986 it voted for $100 million, weapons included.',
          'In 1990 the Sandinistas lost an election and gave up power, and the Contras put down their guns.'
        ],
        ask: 'Congress said no. Was that the end of it?',
        listenFor: 'No. People in the White House went around it, and later Congress changed its mind.'
      }
    },
    {
      phase: 'court', kind: 'source-quote', eyebrow: 'VI · Nicaragua · The World Court', kc: KC,
      title: 'A small country takes a superpower to court.',
      footer: 'The United States did not accept the ruling.',
      template: {
        quote: '... by laying mines in the internal or territorial waters of the Republic of Nicaragua ... the United States of America has acted ... in breach of its obligations under customary international law ...',
        attribution: { author: 'International Court of Justice', work: 'Nicaragua v. United States', year: '1986' },
        notice: '**Mines** are bombs left in the water. **In breach of** means breaking. Who broke the law, and how?'
      },
      notes: {
        minutes: 1,
        keys: ['The World Court, 1986', 'Nicaragua brought the case', 'Mines in its harbors', 'A ruling with no army behind it'],
        land: [
          'The judgment is dated 27 June 1986. The International Court of Justice is the main court of the United Nations. Dots show where words are left out.',
          'The United States said that the court had no right to hear the case, and it did not take part in the final stage.',
          'Count the times somebody has said no in this lesson: a prime minister, a president, a senate, a congress and a court.'
        ],
        ask: 'What can a court do if the country it rules against does not listen?',
        listenFor: 'Not much by itself. But it leaves a public record, and other countries read it.'
      }
    },
    {
      phase: 'claim', kind: 'promise-check', eyebrow: 'VII · Who Could Say No? · Test the Claim', kc: LO,
      title: 'An easy claim. Does it fit the evidence?',
      template: {
        itemLabel: 'Case', stampLabel: 'Does it fit?', textLabel: 'What happened',
        promise: { label: 'A first draft', text: 'When somebody said no, the Americans listened and the Soviets did not.', who: 'Our words, to be tested' },
        rows: [
          { item: 'Hungary, 1956', result: 'kept', resultText: 'Fits', text: 'Soviet tanks.' },
          { item: 'France, 1966', result: 'kept', resultText: 'Fits', text: 'The Americans argued, and then they left.' },
          { item: 'Guatemala, 1954', result: 'broken', resultText: 'Does not fit', text: 'The elected president kept his land reform and his communist friends when Washington objected. The CIA helped to **overthrow** him.' },
          { item: 'The Contras, 1984', result: 'broken', resultText: 'Does not fit', text: 'Congress said no. The White House went **around** it.' }
        ],
        verdict: { label: 'Your turn', text: 'Do not throw the claim away. **Change it** until it fits all four.' }
      },
      notes: {
        minutes: 3,
        keys: ['Good comparisons survive hard cases', 'Two fit; two do not', 'Where was the difference sharpest?', 'Fix it aloud, in pairs'],
        land: [
          'Give pairs one minute to repair the claim aloud. Words that help: "in Europe," "often," "at home," "but."',
          'Do not write a finished version on the board. Students write theirs in Checkpoint 2.',
          'Guatemala: in 1954 the CIA backed a small rebel force against President Jacobo Arbenz, who had been elected in 1950.'
        ],
        ask: 'Which word in the first draft does the most damage?',
        listenFor: 'The claim says "the Americans" as if every case were the same. Limits of place and time repair it.',
        ap: 'A claim that handles evidence against it is stronger than one that hides it.'
      }
    },
    {
      phase: 'paid', kind: 'cine-trio', eyebrow: 'VII · Who Could Say No? · Who Paid', kc: LO,
      title: 'Nobody died when the tanks met in Berlin.',
      footer: 'Local people had reasons of their own to fight. Weapons from far away helped to make the wars **longer and deadlier**.',
      template: {
        claimLabel: 'Somebody else\'s war',
        claim: 'The superpowers held back from a full war with each other. The dying was done **here**.',
        panels: [
          { label: 'Korea', note: '1950 to 1953', items: ['About **3 million** dead'] },
          { label: 'Angola', note: '1975 to 2002', items: ['At least **500,000** dead, many after the Cold War'] },
          { label: 'Nicaragua', note: '1981 to 1990', items: ['About **30,000** dead'] }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['Back to the empty street', 'Three wars, millions of people', 'Numbers are estimates', 'Not puppets: they chose too'],
        land: [
          'All three are real photographs seen earlier: Korea in 1951, Cuban soldiers in Angola, printed in 1982, and Contras in 1987.',
          'Counts for these wars are estimates, and historians give a range. For Nicaragua the range runs from about 10,000 to more than 40,000. Angola\'s count covers the whole civil war, to 2002.',
          'Let it be quiet for a moment before the retelling.'
        ],
        ask: 'Was the Cold War cold?',
        listenFor: 'It depends on where you lived.'
      }
    },
    {
      phase: 'retell', kind: 'toolbox', eyebrow: 'VII · Who Could Say No? · Retell It', kc: LO,
      retelling: true,
      title: 'Same three tools. Look at the last row.',
      template: {
        middle: 'The tool',
        left: { name: 'United States' }, right: { name: 'Soviet Union' },
        tools: [
          { name: 'Alliances', text: 'An attack on one brings in the others', left: '**NATO**, 1949', right: '**Warsaw Pact**, 1955' },
          { name: 'Nuclear weapons', text: 'An arms race, and more countries with a bomb', left: 'Missiles in **Turkey**', right: 'Missiles in **Cuba**' },
          { name: 'Other people\'s wars', text: 'Korea, Angola, Nicaragua', left: 'An army in **Korea**; secret money in **Angola** and **Nicaragua**', right: 'Weapons in all three; secret pilots in **Korea**' }
        ],
        no: { label: 'When somebody said no', left: '**France**, 1966: the bases close. **Guatemala**, 1954: a president falls.', right: '**Hungary**, 1956: tanks.' },
        cost: 'The two never fought a full war against each other. People in Korea, Angola and Nicaragua paid the price.'
      },
      notes: {
        minutes: 4,
        keys: ['Hide it; rebuild it from memory', 'Middle column: the likeness', 'Last row: the difference', 'Bottom line: who paid', 'Correct the myths from the board'],
        land: [
          'This is the slide the lesson drives toward. Give students a minute to study it, then hide it and have pairs draw it from memory.',
          'One partner tells the three tools: "Both of them ..." The other tells the last row: "But when somebody said no ..."',
          'Correct the myths here. Did nobody die? Read the bottom line. Did the Americans always listen? Read Guatemala, and add the Contras.',
          'The board has no reason on it. That is on purpose: the reason is the part students write in Checkpoint 2.'
        ],
        ask: 'The board shows a likeness and a difference. What is missing from a strong comparison?',
        listenFor: 'A reason. Why did the two sides answer "no" so differently, at least in Europe?'
      }
    },
    {
      phase: 'frame', kind: 'sentence-frame', eyebrow: 'VII · Who Could Say No? · Build a Comparison', kc: LO,
      title: 'Likeness, difference, reason.',
      footer: 'The same question on both sides, and then **because**. Use this shape in Checkpoint 2.',
      template: {
        largeLabels: true,
        frame: '{{One side}} and {{the other side}} both {{did the same thing}}. But {{one difference}}, because {{a reason}}.',
        exampleLabel: 'Filled in, from Topic 8.2',
        example: '**Truman** and **Zhdanov** both **said in 1947 that the world had two sides**. But **Truman asked for money, and Zhdanov asked for unity**, because **Truman needed Congress to pay for aid, and Zhdanov needed Communist parties in many countries to follow one plan**.'
      },
      notes: {
        minutes: 1,
        keys: ['Three parts, not two', 'The example is from 8.2', 'Reason: the part students skip', 'Then go to work'],
        land: [
          'The example comes from the last lesson on purpose, so that nobody\'s answer for today is on the board.',
          'Most first drafts stop after the difference. Ask for the word "because."'
        ],
        ask: 'Which of the three parts do people forget?',
        listenFor: 'The reason.'
      }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Work Time · Modules 05, 06, 10',
      title: 'Now you do the history.',
      footer: 'In this order. Checkpoint 2 not finished in class? It is homework.',
      template: {
        modules: [
          { code: 'Module 05', name: 'Skill Builder', note: 'Connect a war in Asia to an alliance in Europe.', url: LESSON },
          { code: 'Module 06', name: 'Checkpoint 1', note: 'One move and its answer; one alliance and what it did. On your own, no coach.', url: LESSON },
          { code: 'Module 10', name: 'Checkpoint 2', note: 'One war, and then the comparison. Draft, work with Socrates, revise.', url: LESSON }
        ]
      },
      notes: {
        minutes: 27,
        keys: ['All three required today, in order', 'Skill Builder: 5.B, Korea and NATO', 'Checkpoint 1: a link, then an alliance', 'Checkpoint 2: a war, then a comparison', 'Unfinished Checkpoint 2 = homework'],
        land: [
          'Modules 05, 06 and 10 are required today, with the First & 10. Each button opens the lesson page.',
          'The Skill Builder (Module 05) asks how the war in Korea changed NATO. No slide has answered it.',
          'Checkpoint 1 (Module 06), with no coach, asks how two moves were connected, and how an alliance helped a superpower to keep its influence. Checkpoint 2 (Module 10) asks for one war, with what local people wanted and what a superpower added, and then for a comparison with a likeness, a difference and a reason. Socrates is told that the skill is Comparison.',
          'Early finishers, optional: the Evidence Lab (07), the Primary Source (08), which is Khrushchev\'s letter of 27 October 1962, or BeInTheRoom (09), in Luanda before independence day.'
        ],
        ask: 'Is there a "because" in your comparison?',
        listenFor: 'Checkpoint 1: a word that joins the two moves. Checkpoint 2: the same question asked of both sides, and a reason.'
      }
    },
    {
      phase: 'close', kind: 'frame-subtitle', kc: LO,
      title: 'Same three tools. Different answers to "no." Somebody else\'s war.',
      subtitle: 'Next, Topic 8.4: China sent an army into Korea and later built its own bomb. How did communists come to rule the country with the most people on Earth?',
      notes: {
        minutes: 2,
        keys: ['Berlin again, from another corner', 'Say the topic in one sentence', 'Hand off to 8.4'],
        land: [
          'A real photograph: Soviet tanks lined up in Berlin, October 1961.',
          'Ask for the topic in one sentence. Leave the 8.4 question open.'
        ],
        ask: 'How did each superpower try to keep its influence, and what happened when somebody said no?',
        listenFor: 'Both used alliances, nuclear weapons and other people\'s wars; they often answered "no" differently, above all in Europe; and people in Korea, Angola and Nicaragua paid.'
      }
    }
  ]
};
})();
