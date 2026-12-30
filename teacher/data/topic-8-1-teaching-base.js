/*
 * Topic 8.1 canonical Teaching OS source.
 * CED: Fall 2026 p. 144 (scripts/lib/ced-source/unit-8.js). Learning
 * objective A (Governance): explain the historical context of the Cold War
 * after 1945. Two Key Concepts:
 * KC-6.2.II: "Hopes for greater self-government were largely unfulfilled
 * following World War I; however, in the years following World War II,
 * increasing anti-imperialist sentiment contributed to the dissolution of
 * empires and the restructuring of states."
 * KC-6.2.IV.C.i: "Technological and economic gains experienced during World
 * War II by the victorious nations shifted the global balance of power."
 * Reasoning process: Continuity and Change. Suggested skill: 4.B, explain how
 * a specific historical development or process is situated within a broader
 * historical context.
 * Story: docs/TOPIC-8-1-STORY-DRAFT.md, approval delegated to the independent
 * reviewer loop (Jeff's standing rule of 2026-10-12). First & 10 "One Day, Two
 * Ceremonies" is written from the same story, and this deck retells it.
 * Wall version: The war moved the power. Old empires: weaker. Two allies:
 * stronger. Colonized people: done waiting.
 * Retelling slide: the shift board, three rows (phase 'retell').
 *
 * Note-taking: one chart, three rows (old empires, two allies, colonized
 * people) and three columns (before the war, what the war did, by 1947). It
 * comes back after section IV and full on the retelling slide.
 *
 * 4.B is taught as "zoom out", three questions (phase 'zoom'), and modeled on
 * Vietnam's declaration (phase 'model'). The Skill Builder asks for the
 * context of Britain's note of 21 February 1947 and Checkpoint 2 for the
 * context of the Cold War. The deck writes neither sentence.
 *
 * Bridge only: the Truman Doctrine as a policy and rival beliefs (8.2), the
 * arms race and alliances (8.3), how each colony won independence (8.5),
 * partition (8.6). Pictures: real photographs; credits in
 * topic-8-1-presentation-assets.js.
 *
 * Class dates: none on the schedule yet. Required modules: 02 First & 10, 05
 * Skill Builder, 06 Checkpoint 1 and 10 Checkpoint 2. When the schedule lists
 * 8.1, its modules must match outline.required and the Work Time pad.
 */
(function(){
const HOPE = 'KC-6.2.II';
const SHIFT = 'KC-6.2.IV.C.i';
const LO = 'Unit 8: Learning Objective A';
const LESSON = '../unit-8/lesson-8-1-cold-war-stage.html#modules';
const ROWS = {
  empires: { name: 'Old empires', note: 'Britain, France, the Netherlands', cells: ['Ruled most of ==Africa== and much of ==Asia==', '==Beaten in Asia==; short of ==money==', 'Fighting to come back; Britain sets a date to ==leave India=='] },
  allies: { name: 'Two allies', note: 'United States, Soviet Union', cells: ['Two of ==several== great powers', 'US: a bigger ==economy==, new ==technology==. USSR: a huge ==army==, huge losses', '==Two superpowers==, far above the rest'] },
  colonized: { name: 'Colonized people', note: 'Asia, Africa, the Caribbean', cells: ['Hopes after ==1919==, mostly ==let down==', 'Fought in the war; read the ==Atlantic Charter==', 'Manchester: "determined to be ==free=="; the first new states'] }
};
const ORDER = ['empires', 'allies', 'colonized'];
const chart = (done, now) => ({
  rowLabel: 'Who', columns: ['Before the war', 'What the war did', 'By 1947'],
  rows: ORDER.map(k => done.includes(k) ? { ...ROWS[k], state: 'done' } : now.includes(k) ? { ...ROWS[k], state: 'now' } : { name: ROWS[k].name, note: ROWS[k].note, state: 'next' })
});

window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '8.1',
    minutes: 90,
    title: 'Setting the Stage for the Cold War and Decolonization',
    subtitle: 'The war moved the power. Old empires: weaker. Two allies: stronger. Colonized people: done waiting.',
    essentialQuestion: 'What kind of world did the Cold War begin in?',
    apFocus: 'Continuity and Change, with Contextualization 4.B',
    endTarget: 'Students can explain the historical context of the Cold War: what was already going on (hopes for self-government, let down after the First World War), what the Second World War changed (weaker empires, two much stronger allies, colonized people who would not wait) and what that made possible. They can say what kept going as well as what changed.'
  },

  priorities: {
    must: [
      'The objective says context, not causes. Today asks what kind of world the Cold War began in, not who started it.',
      'Teach both Key Concepts as one story: the war moved power away from the old empires and toward two allies.',
      'Technological and economic gains. Teach both halves.',
      'The victors did not all gain. Britain won and came out in debt. The Soviet Union won and lost about 27 million people.',
      'Zoom out with three questions: What was already going on? What changed? What did that make possible?'
    ],
    should: [
      'Follow one sentence through the lesson: "the right of all peoples to choose the form of government under which they will live."',
      'Keep continuity in view: the empires tried to come back, and most of Africa was still ruled from Europe in 1950.',
      'Leave the disagreement between the two allies for 8.2.'
    ],
    could: [
      'Point students who want more depth to the deep reading.',
      'Offer the Evidence Lab, the Primary Source or the BeInTheRoom scenario to early finishers.',
      'Show the map: who had left an empire by 1950, and who had not.'
    ]
  },

  outline: {
    required: ['02 First & 10', '05 Skill Builder', '06 Checkpoint 1', '10 Checkpoint 2'],
    sections: [
      { label: 'I', title: 'One day, two ceremonies', kc: LO, points: [
        '2 September 1945: Tokyo Bay and Hanoi',
        'Context: the bigger picture around an event',
        'Zoom out: three questions'
      ] },
      { label: 'II', title: 'A promise with small print', kc: HOPE, points: [
        '1919: a list of eight requests, and no answer',
        'The Atlantic Charter, 1941: "all peoples"',
        'Churchill: "quite a separate problem"',
        'Africans read it as written, 1943'
      ] },
      { label: 'III', title: 'The old empires come out weaker', kc: HOPE, points: [
        'The idea: Singapore, 1942',
        'The soldiers: 2.5 million in the Indian Army',
        'The money: loans, debts and bread rationing'
      ] },
      { label: 'IV', title: 'Two allies come out on top', kc: SHIFT, points: [
        'American economic gains: up about 70 percent',
        'Technological gains: radar, penicillin, computers, the bomb',
        'The Soviet Union: huge losses, huge army',
        'A shift in the balance of power'
      ] },
      { label: 'V', title: 'The empires try to come back', kc: HOPE, points: [
        'Dutch and French soldiers return',
        'Manchester, October 1945: "determined to be free"',
        'New states by 1949; Africa in 1950'
      ] },
      { label: 'VI', title: 'Two days in February', kc: LO, points: [
        '20 and 21 February 1947: India, then Greece',
        'Truman, 12 March 1947',
        'Partners, not friends: 1933, Yalta, the Elbe'
      ] },
      { label: 'VII', title: 'Zoom out', kc: LO, points: [
        'Model it: the context of one event',
        'Retell it: three groups, before, during, after'
      ] }
    ],
    wrap: {
      title: 'Put it together',
      columns: ['What kept going', 'What changed'],
      rows: [
        { label: 'Old empires', cells: ['They wanted to stay; most of Africa was still ruled from Europe in 1950', 'Less money, fewer soldiers to spare, a damaged reputation'] },
        { label: 'Two allies', cells: ['They did not trust each other', 'Far stronger than anyone else'] },
        { label: 'Colonized people', cells: ['The hope for self-government', 'More people insisting; the first new states'] }
      ]
    },
    vocabulary: [
      { term: 'Context', def: 'The bigger picture around an event: what was going on, and how it shaped the event.' },
      { term: 'Cold War', def: 'The long struggle between the United States and the Soviet Union that began soon after 1945.' },
      { term: 'Self-Government', def: 'People running their own affairs.' },
      { term: 'Atlantic Charter', def: 'The statement Roosevelt and Churchill agreed on in August 1941, about the world they wanted after the war.' },
      { term: 'Lend-Lease', def: 'Supplies the United States sent its allies during the war.' },
      { term: 'Balance of Power', def: 'The way strength is shared out among countries.' },
      { term: 'Superpower', def: 'A country far stronger than the other powers.' },
      { term: 'Pan-African', def: 'The belief that people of African descent everywhere shared one struggle.' },
      { term: 'Anti-Imperialist', def: 'Against living under someone else\'s empire.' },
      { term: 'Decolonization', def: 'The ending of colonial rule, as colonies became independent countries.' },
      { term: 'Yalta Conference', def: 'The meeting of Roosevelt, Churchill and Stalin in February 1945.' }
    ],
    watch: [
      { myth: '"The Cold War came out of nowhere in 1947."', fix: 'The two allies had distrusted each other for years. The war put them side by side and then left them alone at the top.' },
      { myth: '"The winners all got stronger."', fix: 'Britain and France were on the winning side and came out weaker. The Soviet Union won at a terrible cost.' },
      { myth: '"Wilson promised the colonies freedom."', fix: 'He did not. People in the colonies hoped his words would reach them, and they were let down.' },
      { myth: '"Britain gave up its empire out of kindness," or "only because it was broke."', fix: 'Money mattered, and so did people in India and elsewhere who would not accept British rule.' },
      { myth: '"The empires ended in 1945."', fix: 'The Dutch and the French sent soldiers back. In 1950 most of Africa was still ruled from Europe.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the objective, the myths.', students: 'Not projected.', slide: 1 },
    { id: 'beready', label: 'BeReady', range: '0-4', minutes: 4, teacher: 'Retrieve 7.5, 7.7 and 7.1.', students: 'Answer from memory.', slide: 2 },
    { id: 'question', label: 'The Question', range: '4-5', minutes: 1, teacher: 'A ceremony on a ship, and the question.', students: 'Say who looks strong.', slide: 3 },
    { id: 'roadmap', label: 'Road Map', range: '5-6', minutes: 1, teacher: 'Read the seven headers.', students: 'Draw the empty chart.', slide: 4 },
    { id: 'first10', label: 'First & 10', range: '6-19', minutes: 13, teacher: 'Read "One Day, Two Ceremonies" in class.', students: 'Read, answer three questions, rate confidence.', slide: 5 },
    { id: 'ceremonies', label: 'I: Two Ceremonies', range: '19-22', minutes: 3, teacher: 'One day in two places; then zoom out.', students: 'Learn the three context questions.', slide: 6 },
    { id: 'petition', label: 'II: A Promise', range: '22-30', minutes: 8, teacher: '1919, the Charter, the small print, the readers.', students: 'Ask who "all peoples" are.', slide: 8 },
    { id: 'singapore', label: 'III: Weaker Empires', range: '30-37', minutes: 7, teacher: 'The idea, the soldiers, the money.', students: 'Row 1 of the chart.', slide: 12 },
    { id: 'america', label: 'IV: Two Allies', range: '37-46', minutes: 9, teacher: 'American gains, Soviet cost and gain, the balance.', students: 'Row 2 of the chart.', slide: 15 },
    { id: 'comeback', label: 'V: Coming Back', range: '46-52', minutes: 6, teacher: 'The empires return and meet a different answer.', students: 'Row 3 of the chart.', slide: 20 },
    { id: 'twodays', label: 'VI: February 1947', range: '52-57', minutes: 5, teacher: 'Three messages; then partners, not friends.', students: 'Say who steps back and who steps in.', slide: 23 },
    { id: 'model', label: 'VII: Zoom Out', range: '57-65', minutes: 8, teacher: 'Model 4.B; then hide the chart.', students: 'Retell in pairs.', slide: 25 },
    { id: 'worktime', label: 'Work Time', range: '65-88', minutes: 23, teacher: 'Launch three modules, then circulate.', students: 'Skill Builder, Checkpoint 1, Checkpoint 2.', slide: 27 },
    { id: 'close', label: 'Landing', range: '88-90', minutes: 2, teacher: 'One sentence, and the hand-off to 8.2.', students: 'Say the topic in one sentence.', slide: 28 }
  ],

  quickLaunch: [
    { label: 'Student Lesson 8.1', url: '../unit-8/lesson-8-1-cold-war-stage.html' },
    { label: 'First & 10', url: '../unit-8/first-and-10-topic-8-1-cold-war-stage-capture.html' },
    { label: 'Deep Reading', url: '../unit-8/deep-reading-topic-8-1-cold-war-stage.html' }
  ],
  projection: { storageKey: 'behistorical-topic-8-1-slide', title: 'Topic 8.1 Presentation', file: 'present-topic-8-1.html' },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'The war moved the power. Old empires: weaker. Two allies: stronger. Colonized people: done waiting.',
      subtitle: 'Continuity and Change, with Contextualization 4.B. One learning objective, two Key Concepts.',
      notes: {
        minutes: 2,
        keys: ['Spine: the war moved the power', 'Context, not causes', 'Three questions: zoom out', 'Technological AND economic gains', 'Not every winner gained', 'One sentence to follow: "all peoples"', 'Leave the quarrel for 8.2'],
        land: [
          'CED p. 144. Learning objective A: explain the historical context of the Cold War after 1945.',
          'KC-6.2.II: "Hopes for greater self-government were largely unfulfilled following World War I; however, in the years following World War II, increasing anti-imperialist sentiment contributed to the dissolution of empires and the restructuring of states."',
          'KC-6.2.IV.C.i: "Technological and economic gains experienced during World War II by the victorious nations shifted the global balance of power."',
          'The CED prints no examples for this topic, so every example here is a choice. Ho Chi Minh opens the lesson as one voice asking twice. His full story belongs to 8.5.',
          'Myths to listen for: the Cold War came out of nowhere; every winner got stronger; Wilson promised the colonies freedom; Britain left only because it was broke; the empires ended in 1945.'
        ],
        ask: 'Can you say the wall version from memory before the bell?',
        listenFor: 'For you, not for students.',
        ap: 'The CED\'s reasoning process is Continuity and Change. The suggested skill is 4.B, placing a development in a broader historical context.'
      }
    },
    {
      phase: 'beready', kind: 'beready-recall', eyebrow: 'BeReady · No Notes',
      title: 'Pull Unit 7 back from memory.',
      template: {
        questions: [
          { label: 'Topic 7.5', text: 'After the First World War, what happened to most colonies that hoped to rule themselves?' },
          { label: 'Topic 7.7', text: 'What did a total war demand from factories and from ordinary people?' },
          { label: 'Topic 7.1', text: 'In 1917 a new kind of government took power in Russia. What did it want to change about who owned land and factories?' }
        ],
        turn: 'Two world wars are over. Who was **stronger** when the second one ended, and who was **done waiting**?'
      },
      notes: {
        minutes: 4,
        keys: ['Fast answers, no reteaching', '7.5: colonies stayed; mandates added', '7.7: everything, for years', '7.1: Communists; private ownership', 'Then ask who gained'],
        land: [
          'No notes. Take fast answers and do not reteach.',
          'Accept: they stayed colonies, and lands taken from the losers became mandates (7.5); weapons, work, food, money and lives (7.7); an end to private ownership of land and factories (7.1).',
          '7.5 returns in section II, 7.7 in sections III and IV. 7.1 is why the two allies did not trust each other (section VI), and Topic 8.2 builds on it.',
          'Topic 7.9 closed by asking which causes of war would still be there in 1945. This lesson starts from that question.'
        ],
        ask: 'If a war takes everything a country has, can that country still win and be weaker?',
        listenFor: 'Yes. Britain is the example. Keep it for section III.',
        ap: 'Retrieval plus bridge: Unit 7 ends with a war, and Unit 8 begins with what it left.'
      }
    },
    {
      phase: 'question', kind: 'frame-subtitle',
      title: 'What kind of world did the Cold War begin in?',
      subtitle: 'Tokyo Bay, 2 September 1945: Japan\'s representatives on the deck of the USS Missouri.',
      notes: {
        minutes: 1,
        keys: ['Japan signs its surrender', 'An American battleship', 'Who looks strong here?', 'Take ideas; do not answer yet'],
        land: [
          'A real photograph by the US Army Signal Corps, 2 September 1945. Japan\'s foreign minister, Mamoru Shigemitsu, stands in front in a top hat with a cane.',
          'Cold War: the long struggle between the United States and the Soviet Union that began soon after 1945. The question is not who started it. It is what kind of world it started in.'
        ],
        ask: 'Look at whose ship this is. What does that tell you?',
        listenFor: 'The United States was strong enough to choose the place.'
      }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Today\'s Road Map', title: 'Where we are going today.',
      template: {
        question: 'What kind of world did the Cold War begin in?',
        stops: [
          { label: 'I', text: 'One day, two ceremonies' },
          { label: 'II', text: 'A promise with small print' },
          { label: 'III', text: 'The old empires come out weaker' },
          { label: 'IV', text: 'Two allies come out on top' },
          { label: 'V', text: 'The empires try to come back' },
          { label: 'VI', text: 'Two days in February' },
          { label: 'VII', text: 'Zoom out' }
        ],
        thenLabel: 'Then',
        then: 'Skill Builder · Checkpoint 1 · Checkpoint 2'
      },
      notes: {
        minutes: 1,
        keys: ['Read the seven headers aloud', 'III and IV: who lost, who gained', 'II and V: hope, twice', 'Students draw a chart: 3 rows, 3 columns'],
        land: [
          'Read the headers aloud. Every story slide names its section.',
          'Have students draw the chart now: three rows (old empires, two allies, colonized people) and three columns (before the war, what the war did, by 1947). They fill it from the reading and check it on the slides.'
        ],
        ask: 'Which two headers sound like opposites?',
        listenFor: 'III and IV: weaker, and on top.'
      }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10',
      title: 'Read for three groups: who got weaker, who got stronger, who was done waiting?',
      subtitle: 'Draw a chart. Down the side: old empires, two allies, colonized people. Across the top: before the war, what the war did, by 1947.',
      action: { label: 'Open First & 10', url: '../unit-8/first-and-10-topic-8-1-cold-war-stage-capture.html' },
      notes: {
        minutes: 13,
        keys: ['Read "One Day, Two Ceremonies" in class', 'Chart: before, war, by 1947', 'Q1 and Q2 Continuity and Change', 'Q3 Contextualization', 'Answers reach Canvas via Gather'],
        land: [
          'Students read in class. The slides that follow retell the reading with evidence, so they are retrieval, not a first telling.',
          'Circulate for students who write only changes. The callouts point out what kept going.',
          'Question 01 compares 1919 with 1945. Question 02 asks how the war changed one country\'s power. Question 03 gives a first try at context.'
        ],
        ask: 'Which box in your chart was hardest to fill?',
        listenFor: 'Often the Soviet Union, because it gained and lost at once. That is a good answer.'
      }
    },
    {
      phase: 'ceremonies', kind: 'frame-pair', eyebrow: 'I · One Day, Two Ceremonies', kc: LO,
      title: 'The same day, in two places.',
      template: {
        pictureHeight: 320,
        panels: [
          { tag: 'Tokyo Bay', text: 'Japan signs its surrender.' },
          { tag: 'Hanoi', text: 'Vietnam declares independence.' }
        ],
        rows: [
          { label: 'The ship', text: 'American. The war is **over**.' },
          { label: 'The square', text: 'France had ruled here for decades. **Ho Chi Minh** says Vietnam is free.' }
        ],
        provesLabel: 'Ask',
        proves: 'One shows who is **strong**. What does the other show?'
      },
      notes: {
        minutes: 2,
        keys: ['Same date, two photographs', 'Left: who is strong', 'Right: who is done waiting', 'He opens with Jefferson\'s words', 'His full story is 8.5'],
        land: [
          'Both photographs are from 2 September 1945. In Hanoi the platform is draped in cloth with a large star, and the photographer is not recorded.',
          'Ho Chi Minh began with "All men are created equal," from the American Declaration of Independence, and named it. He was speaking to the winners in their own words.',
          'Keep him short. In this topic he is one voice asking twice. Topic 8.5 tells how Vietnam\'s war went.'
        ],
        ask: 'Why might he choose American words to tell France that Vietnam is free?',
        listenFor: 'He wanted the Americans, the new strongest power, on his side; or he was holding the winners to their own words.'
      }
    },
    {
      phase: 'zoom', kind: 'story-steps', eyebrow: 'I · One Day, Two Ceremonies · Zoom Out', kc: LO,
      title: 'Context is the bigger picture around an event.',
      footer: 'A list says what **else** was happening. Context says how it **shaped** the event.',
      template: {
        steps: [
          { label: 'Ask 1', text: 'What was **already going on**?' },
          { label: 'Ask 2', text: 'What **changed**?' },
          { label: 'Ask 3', key: true, text: 'What did that **make possible**?' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['4.B: contextualization', 'Zoom out from the event', 'Three questions, all lesson', 'Shaped it, not just near it'],
        land: [
          'This is skill 4.B: place a development in a broader historical context. Students use the same three questions in the Skill Builder and in Checkpoint 2.',
          'The learning objective says context. It does not ask who caused the Cold War. If a student starts blaming a side, park it for 8.2.'
        ],
        ask: 'Think of a fight between two friends. What would you need to know to explain its context?',
        listenFor: 'What was going on before, what changed, and why it could happen now.',
        ap: 'Contextualization 4.B. The third question is the one weak answers leave out.'
      }
    },
    {
      phase: 'petition', kind: 'balance', eyebrow: 'II · A Promise With Small Print', kc: HOPE,
      title: 'One man spoke up after both wars.',
      template: {
        job: 'Self-rule', jobLabel: 'Same hope',
        left: { tag: 'After the first war', name: 'Paris', when: '1919', text: 'A list of eight requests goes to the peace conference. A free press is one. The conference does nothing.' },
        right: { tag: 'After the second war', name: 'Hanoi', when: '1945', text: 'Under a new name, Ho Chi Minh does not ask. He declares independence.' },
        claimLabel: 'So what?',
        claim: 'The **hope** was the same. After 1919 most hopes for self-government were **let down**: the winners kept their colonies and took over new lands as mandates.'
      },
      notes: {
        minutes: 2,
        keys: ['KC-6.2.II starts here', '1919: asks for rights', '1945: declares independence', 'Hope is the continuity', 'Asking to declaring is the change'],
        land: [
          'In 1919 he used the name Nguyen Ai Quoc, "Nguyen who loves his country." Other Vietnamese in Paris helped write the list, so say that he sent it, not that he wrote it alone.',
          'The list asked for rights, such as a free press and equal justice. It did not ask for independence. In 1945 he declared it.',
          'Wilson did not promise the colonies freedom. People in the colonies hoped that his words would reach them (Topic 7.5).'
        ],
        ask: 'What is the same in 1919 and 1945, and what is different?',
        listenFor: 'Same: the hope. Different: asking becomes declaring, and the empire is weaker the second time.',
        ap: 'The word "however" in KC-6.2.II sits between these two dates.'
      }
    },
    {
      phase: 'charter', kind: 'scene-case', eyebrow: 'II · A Promise With Small Print · The Atlantic Charter', kc: HOPE,
      title: 'August 1941: a new promise.',
      template: {
        steps: [
          { label: 'Who', text: 'Franklin **Roosevelt** and Winston **Churchill** announce the Atlantic Charter, 14 August 1941.' },
          { label: 'The words', key: true, text: '"... the right of all peoples to choose the form of government under which they will live ..."' },
          { label: 'Ask', text: 'Who are "**all peoples**"? Who might read this and think it meant them?' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Roosevelt and Churchill meet at sea', 'Off Newfoundland, August 1941', 'US not yet in the war', 'Follow this one sentence all lesson', 'Who does "all" include?'],
        land: [
          'The photograph shows the two leaders on the deck of the British battleship Prince of Wales on 10 August 1941. The Charter was made public on 14 August.',
          'It was a statement of aims, not a treaty. These words come from its third point.',
          'Let students answer before you show the next slide.'
        ],
        ask: 'You live in Nigeria or India in 1941. What do you hear in this sentence?',
        listenFor: 'We are a people too.'
      }
    },
    {
      phase: 'smallprint', kind: 'fine-print', eyebrow: 'II · A Promise With Small Print · Read It Closely', kc: HOPE,
      title: 'Churchill says whom he had in mind.',
      template: {
        docTitle: 'Winston Churchill, 1941 and 1942',
        quoted: true, notesLabel: 'What it means',
        clauses: [
          { n: '9 Sept. 1941', text: '... we had in mind, primarily, ... the States and nations of Europe now under the Nazi yoke ...', note: 'Mostly the countries **Hitler** had taken.' },
          { n: 'Same day', text: '... quite a separate problem from the progressive evolution of self-governing institutions in the regions and peoples which owe allegiance to the British Crown.', note: 'Self-government in the **British Empire** is a different matter, and a slow one.' },
          { n: '10 Nov. 1942', text: 'I have not become the King\'s First Minister in order to preside over the liquidation of the British Empire.', note: 'He will not be the one to **close down** the empire. To liquidate a business is to close it.', key: true }
        ],
        source: 'House of Commons, 9 September 1941 (Hansard); speech in London, 10 November 1942 (New York Times text).'
      },
      notes: {
        minutes: 2,
        keys: ['Yoke: a heavy bar on an ox', 'Primarily: mostly', 'Separate problem: the Empire', 'Liquidation: remember this word', 'Truman uses it in 1947'],
        land: [
          'Three quotations from two speeches. The first two are from one speech to Parliament, less than a month after the Charter.',
          'He did speak of colonies moving slowly toward self-government. He did not think the Charter was a promise to them.',
          'Roosevelt read it more widely. On 23 February 1942 he said on the radio that the Charter applied "not only to the parts of the world that border the Atlantic but to the whole world." The two men who announced it did not agree about whom it covered.',
          'Have students write down "liquidation." It comes back in section VI, from an American president.'
        ],
        ask: 'Does Churchill think he is breaking the promise?',
        listenFor: 'No. He thinks it was never made to the colonies. Many people in the colonies disagreed, and Roosevelt said it applied to the whole world.'
      }
    },
    {
      phase: 'readers', kind: 'source-quote', eyebrow: 'II · A Promise With Small Print · The Other Readers', kc: HOPE,
      title: 'Africans read the same sentence.',
      footer: 'The same year a Nigerian editor, **Nnamdi Azikiwe**, took a paper to London: "The Atlantic Charter and British West Africa."',
      template: {
        quote: 'We believe that the acid test of this third article of the charter is its application to the African continent.',
        attribution: { author: 'African National Congress, South Africa', work: 'Africans\' Claims in South Africa', year: '1943' },
        notice: 'An **acid test** shows whether gold is real. What is being tested here?'
      },
      notes: {
        minutes: 2,
        keys: ['ANC: point by point', 'Acid test: is it real?', 'Azikiwe: West Africa, 1943', 'They used the winners\' own words', 'Label it: anti-imperialist'],
        land: [
          'The "third article" is the sentence students just read. The African National Congress went through the Charter point by point and said what each one should mean for Africans.',
          'Azikiwe led a group of West African newspaper editors to London in 1943. The paper got no immediate response from the Colonial Office.',
          'Anti-imperialist sentiment means the growing refusal to live under someone else\'s empire. Here it has a text to argue from.'
        ],
        ask: 'Why is it clever to use the winners\' own sentence?',
        listenFor: 'It makes the empire choose: mean it, or admit that "all" does not mean all.'
      }
    },
    {
      phase: 'singapore', kind: 'scene-case', eyebrow: 'III · The Old Empires Come Out Weaker · The Idea', kc: HOPE,
      title: 'The empires could be beaten.',
      footer: 'British officers on their way to surrender, Singapore, 15 February 1942.',
      template: {
        steps: [
          { label: 'Before', text: 'Singapore is Britain\'s great base in Southeast Asia.' },
          { label: 'Feb. 1942', text: 'Japan takes it, with **tens of thousands** of prisoners.' },
          { label: 'Also', text: 'Japan pushes the Dutch out of Indonesia. Its own rule is **harsh**.' },
          { label: 'So', key: true, text: 'Millions have now seen European rulers **beaten by an Asian army**.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Three supports: idea, soldiers, money', 'The idea goes first', 'White flag and Union flag', 'Japan freed no one', 'The old rulers looked beatable'],
        land: [
          'Three things had held the empires up: the idea that they could not be beaten, soldiers, and money. This slide is the idea.',
          'In the photograph British officers carry a white flag and the Union flag. The tall officer on the right is General Percival, who commanded Singapore. A Japanese officer walks with them.',
          'Do not make Japan a liberator. Its occupation was brutal, with forced labor and massacres.'
        ],
        ask: 'Why does it matter that people saw this?',
        listenFor: 'Ruling a colony with few soldiers depends on people believing that you cannot lose.'
      }
    },
    {
      phase: 'soldiers', kind: 'frame-number', eyebrow: 'III · The Old Empires Come Out Weaker · The Soldiers', kc: HOPE,
      template: {
        number: '2.5', unit: 'million',
        range: 'Men in the Indian Army in the Second World War',
        text: 'The largest volunteer army of the war. Many Indians asked: why fight for the freedom of others, and not have it ourselves?'
      },
      notes: {
        minutes: 2,
        keys: ['Photograph: Burma, 1944', 'Volunteers, not conscripts', 'India did not choose this war', 'A fair question, hard to answer', 'India\'s story: 8.5'],
        land: [
          'The photograph shows Indian soldiers in Burma in 1944.',
          'Britain declared war for India in 1939 without asking Indian leaders. Men joined for many reasons, pay among them. Some Indian leaders supported the war and others refused to help without a promise of freedom.',
          'How India became independent belongs to Topic 8.5.'
        ],
        ask: 'What could a soldier who came home in 1945 say to a British official?',
        listenFor: 'I fought for freedom in Europe and Asia. Where is mine?'
      }
    },
    {
      phase: 'money', kind: 'scene-case', eyebrow: 'III · The Old Empires Come Out Weaker · The Money', kc: HOPE,
      title: 'Britain wins the war and cannot pay its way.',
      template: {
        steps: [
          { label: 'Cut off', text: 'August 1945: the United States stops **Lend-Lease**, its supplies to allies' },
          { label: 'Borrows', text: '**$3.75 billion** from the Americans, December 1945' },
          { label: 'Owes', text: 'More than **a billion pounds** to India, for wartime goods and services' },
          { label: 'Rations', key: true, text: '**Bread**, from July 1946. It was never rationed during the war' }
        ],
        proves: 'Winning is not the same as gaining. An empire has to be **paid for every year**.'
      },
      notes: {
        minutes: 3,
        keys: ['A victor, and in debt', 'Lend-Lease stops, August 1945', 'The ruler owes the ruled', 'Bread rationed after the war', 'France: economy about half', 'Fill in row 1 of the chart'],
        land: [
          'Rationing went on after the war, and bread was added in July 1946. A ration book is in the Evidence Lab.',
          'The picture is a reconstruction made with AI, not a photograph. It imagines a bread line in an English industrial town in the summer of 1946. Hansard, the record of Parliament, is the source for the rationing.',
          'Stop on India. The colony had supplied so much for the war that Britain, the ruler, now owed it money.',
          'France had been occupied for four years, and its economy in 1945 was about half its size of 1939.',
          'Money is one reason empires shrank. It is not the only one. Section V has the other.'
        ],
        ask: 'If you are Britain in 1946, what is the first thing you would stop paying for?',
        listenFor: 'Any answer with a reason. In section VI they see what Britain chose.'
      }
    },
    {
      phase: 'america', kind: 'cine-lower', eyebrow: 'IV · Two Allies Come Out on Top · Economic Gains', kc: SHIFT,
      title: 'The American economy booms.',
      footer: 'By **one historian\'s estimate**, the American economy in 1945 was bigger than those of **Britain, France, the Soviet Union, Germany, Italy and Japan** put together.',
      template: {
        beats: [
          { label: 'At home', text: 'Mainland cities escape the **heavy bombing** of the war.' },
          { label: '1939 to 1945', key: true, text: 'The economy grows by about **70 percent**.' },
          { label: 'Elsewhere', text: 'Much of Europe and Asia is **in ruins**.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Economic half of KC-6.2.IV.C.i', 'Photograph: bomber factory, California', 'Up about 70 percent', 'Bigger than the rest together', 'Say whose estimate it is'],
        land: [
          'The photograph shows a worker riveting parts for a B-17 bomber in Long Beach, California, during the war.',
          'The figures are Mark Harrison\'s, from The Economics of World War II (1998), with his later correction to the Soviet figures. He compares the United States with Britain, France, Italy, the Soviet Union, Germany, Austria and Japan. The adding up is ours.',
          'Say "heavy bombing." Pearl Harbor, in Hawaii, was bombed in 1941, and Japan floated balloon bombs across the Pacific. One exploded over Omaha, Nebraska, in April 1945 and did no damage.'
        ],
        ask: 'Why would a war shrink one country\'s economy and grow another\'s?',
        listenFor: 'Where the fighting happened, and who was selling to everyone else.'
      }
    },
    {
      phase: 'technology', kind: 'story-scene', eyebrow: 'IV · Two Allies Come Out on Top · Technological Gains', kc: SHIFT,
      title: 'The war paid for new technology.',
      template: {
        caption: 'The first atomic explosion, New Mexico, 16 July 1945, a fraction of a second after it began',
        steps: [
          { label: 'Radar', text: 'Finds ships and planes in the dark. Britain shares a key part; America **mass-produces** it.' },
          { label: 'Penicillin', text: 'The United States makes **300 times** more in 1945 than in 1943.' },
          { label: 'Computers', text: 'An early electronic one is built for the **US Army**.' },
          { label: 'The bomb', key: true, text: 'In August 1945 only **one country** has it.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Technological half of the KC', 'Governments paid; scientists shared', 'Penicillin: a gain for everyone later', 'One country with the bomb, until 1949', 'The arms race is 8.3'],
        land: [
          'The picture is a real photograph from 16 July 1945, taken 0.016 seconds after the explosion began. The dome is about 200 meters high.',
          'In 1940 Britain gave the United States a new part, the cavity magnetron, that made powerful radar small enough to fit in a plane. Several countries had already built radar sets of their own. British and Canadian scientists worked on the bomb too, but only the United States came out of the war able to build one.',
          'American penicillin output went from about 21 billion units in 1943 to about 7 trillion in 1945. The computer is ENIAC, finished at the end of 1945 to calculate the paths of shells.',
          'Leave the arms race for Topic 8.3.'
        ],
        ask: 'Which of these would change ordinary life most? Which would change power most?',
        listenFor: 'Two different answers. The second is usually the bomb.'
      }
    },
    {
      phase: 'soviet', kind: 'story-scene', eyebrow: 'IV · Two Allies Come Out on Top · The Soviet Union', kc: SHIFT,
      title: 'The Soviet Union pays a terrible price, and still rises.',
      template: {
        caption: 'The Ural Mountains, winter 1941: workers unload machines for a moved factory',
        steps: [
          { label: 'The cost', text: 'About **27 million** people dead. Thousands of towns and villages in ruins.' },
          { label: '1941', text: 'More than **1,500 factories** move east, away from the Germans.' },
          { label: '1945', text: 'More than **11 million** in uniform. The army has taken Berlin and stands across Eastern Europe.' },
          { label: '1949', key: true, text: 'It tests an **atomic bomb** of its own, begun during the war.' }
        ]
      },
      notes: {
        minutes: 3,
        keys: ['About 27 million dead', 'Economy no bigger than 1939', 'The gain is military and industrial', 'The army stands in Eastern Europe', 'Gained AND lost: say both'],
        land: [
          'Give the number of dead a moment before you go on.',
          'The whole Soviet economy in 1945 was no bigger than in 1939. What grew was the arms industry in the east and the army.',
          'By then Soviet soldiers stood across most of Eastern Europe. They had captured Berlin, and from the summer of 1945 four Allies shared the occupation of the city. That matters in section VI and in Topic 8.2.',
          'The picture is a reconstruction made with AI, not a photograph. It imagines the winter of 1941, when factories were taken apart, put on trains and rebuilt in the east, many of them by women, older men and teenagers.'
        ],
        ask: 'How can a country that lost so much be a superpower?',
        listenFor: 'Because its rivals, Germany and Japan, were beaten, and because of its army and its arms industry.'
      }
    },
    {
      phase: 'balance', kind: 'continuity-change', eyebrow: 'IV · Two Allies Come Out on Top · The Balance of Power', kc: SHIFT,
      title: 'From several great powers to two superpowers.',
      footer: '**Balance of power**: the way strength is shared out among countries.',
      template: {
        date: '1945',
        before: { tag: 'Before', items: ['Several great powers, no two in a class of their own', 'Four were Britain, France, Germany and Italy'] },
        after: { tag: 'After', items: ['Two powers far above the rest', 'Germany and Japan beaten; France and Britain weaker'] },
        continued: { tag: 'Continued', items: ['Britain and France still have empires', 'The two strongest do not trust each other'] }
      },
      notes: {
        minutes: 1,
        keys: ['Power is always compared', 'One side heavier, the other lighter', 'Superpower: a word from 1944', 'Four: Britain, France, Germany, Italy'],
        land: [
          'Before the war historians usually count seven great powers: Britain, France, Germany, Italy, the Soviet Union, Japan and the United States.',
          'A balance can shift because one side gets heavier or because the other gets lighter. Here both happened.',
          'The word superpower was used in this sense in a book of 1944. Its author counted Britain as a third one. Within a few years few people did.'
        ],
        ask: 'Why did the author of 1944 count Britain?',
        listenFor: 'It was still winning a war and ruling an empire. The bill had not come yet.'
      }
    },
    {
      phase: 'chart2', kind: 'growing-chart', eyebrow: 'IV · Two Allies Come Out on Top · Your Chart So Far', kc: SHIFT,
      title: 'Two rows in. One went down, one went up.',
      footer: 'Read **across** a row to see a change. Read **down** a column to see a moment.',
      template: chart(['empires'], ['allies']),
      notes: {
        minutes: 1,
        keys: ['Check rows 1 and 2', 'Leave row 3 empty', 'Across: change over time', 'Down: one moment, three groups'],
        land: [
          'Students check the first two rows against their own. The last column of row 1 comes from sections V and VI, so some will not have it yet.',
          'The third row waits for section V.'
        ],
        ask: 'Read the middle column. What did the war do to each group?',
        listenFor: 'It took from one and gave to the other, and the Soviet Union had both.'
      }
    },
    {
      phase: 'comeback', kind: 'story-steps', eyebrow: 'V · The Empires Try to Come Back', kc: HOPE,
      title: 'France and the Netherlands try to come back.',
      footer: 'This is **continuity**: old rulers still wanted to rule.',
      template: {
        steps: [
          { label: '1945', text: 'About **750 million** people, almost a third of the world, live under colonial rule.' },
          { label: 'Aug. 1945', text: '**Indonesia** declares independence. The Dutch send soldiers back.' },
          { label: '1945 to 46', text: 'The **French** return to Vietnam.' },
          { label: 'Dec. 1946', key: true, text: 'France and Ho Chi Minh\'s government are at **war**.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['750 million, almost a third', 'Not every empire: the US had a timetable to leave', 'Indonesia: 17 August 1945', 'The Dutch and French return', 'War in Vietnam by December 1946', 'Weaker, not finished'],
        land: [
          'The figure of 750 million is the United Nations\' own.',
          'British troops arrived first in both Indonesia and southern Vietnam, to take the Japanese surrender. The Dutch and the French came back behind them.',
          'A myth to correct: the empires did not end in 1945. They tried to return with less money and against people who had already declared themselves free.'
        ],
        ask: 'Why would a country as damaged as France fight to get a colony back?',
        listenFor: 'Pride, trade, and the wish to be a great power again.'
      }
    },
    {
      phase: 'manchester', kind: 'cine-quote', eyebrow: 'V · The Empires Try to Come Back · Manchester', kc: HOPE,
      title: 'Delegates in Manchester answer the empires.',
      template: {
        quote: 'We are determined to be free. We want education. We want the right to earn a decent living ...',
        who: 'Fifth Pan-African Congress, “The Challenge to the Colonial Powers”',
        when: 'October 1945. Pan-African: people of African descent everywhere share one struggle.',
        question: 'Compare this with the **list of 1919**. Is this asking, or telling? Which word shows it?'
      },
      notes: {
        minutes: 2,
        keys: ['Africa and the Caribbean, in England', 'Determined: not a request', 'Force "as a last resort"', 'Anti-imperialist sentiment, in words', 'Nkrumah and Kenyatta were there'],
        land: [
          'The picture is a reconstruction made with AI, not a photograph, and nobody in it is a real person.',
          'Delegates from Africa and the Caribbean met in a town hall in Manchester. Among them were Kwame Nkrumah and Jomo Kenyatta, who would later lead Ghana and Kenya. They return in 8.5.',
          'The same statement says that if the Western world is still "determined to rule mankind by force," then Africans, "as a last resort," may have to use force to win freedom.',
          'Compare two documents, not two generations. The list from Paris in 1919 made requests. This statement tells the colonial powers what the delegates are going to do. Not everyone was polite in 1919: that March Koreans declared independence from Japan, and Japan crushed the protests. A second statement from the same meeting speaks to workers and farmers in the colonies.'
        ],
        ask: 'Is this asking, or telling? Which word shows it?',
        listenFor: 'Telling. "Determined."',
        ap: 'KC-6.2.II: "increasing anti-imperialist sentiment."'
      }
    },
    {
      phase: 'newstates', kind: 'timeline', eyebrow: 'V · The Empires Try to Come Back · New States', kc: HOPE,
      title: 'Empires begin to dissolve. New states take their place.',
      footer: '**Decolonization** had only begun. In 1950 most of **Africa** was still ruled from Europe.',
      template: {
        range: [1945, 1950], tick: 1,
        events: [
          { year: 1946.5, label: 'July 1946', text: 'The Philippines, from the United States' },
          { year: 1947.6, label: 'Aug. 1947', text: 'India and Pakistan, from Britain' },
          { year: 1948.05, label: '1948', text: 'Burma and Ceylon, from Britain' },
          { year: 1949.95, label: 'Dec. 1949', text: 'Indonesia, declared in 1945: the Dutch accept it' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Six of the new states, 1946 to 1949', 'Three empires\' lands, one direction', 'Ceylon is now Sri Lanka', 'Africa 1950: the continuity', 'Fill in row 3 of the chart'],
        land: [
          'In India people organized, went on strike and refused orders, which made British rule harder to keep up. Britain\'s debts and the deadlock in talks between Indian leaders added to the pressure to leave. Indonesians fought. That is how the feeling helped to break up empires. The Philippines are different: a United States law of 1934, after a long Filipino campaign, had already set a timetable.',
          'This is the "dissolution of empires and the restructuring of states" in the Key Concept. It is not a full list: Transjordan, for example, left British control in 1946.',
          'Burma became independent in January 1948 and Ceylon in February. Burma is now Myanmar, and Ceylon is Sri Lanka. Indonesia had declared its independence in 1945 and fought for four years before the Netherlands accepted it.',
          'In 1950 the independent states of Africa were Ethiopia, Liberia, Egypt and South Africa, where a white minority ruled. Libya followed in 1951.',
          'How these countries won independence is Topic 8.5. India\'s partition is 8.6.'
        ],
        ask: 'Which part of this slide is change, and which is continuity?',
        listenFor: 'The timeline is change. Africa in 1950 is continuity.'
      }
    },
    {
      phase: 'twodays', kind: 'telegram-stack', eyebrow: 'VI · Two Days in February', kc: LO,
      title: 'February 1947: the two stories meet.',
      template: {
        effectLabel: 'What it tells us',
        messages: [
          { date: '20 February 1947', from: 'British government', to: 'Parliament', quoted: true, text: '... transference of power into responsible Indian hands by a date not later than June, 1948.', effect: 'Britain sets a date to leave **India**.' },
          { date: '21 February', from: 'British embassy', to: 'US State Department', quoted: true, key: true, text: '... impossible to grant further financial assistance to Greece.', effect: 'Britain had been paying to help keep out **Soviet influence**. Will the United States take over?' },
          { date: '12 March', from: 'President Truman', to: 'Congress', quoted: true, text: '... reducing or liquidating its commitments in several parts of the world ...', effect: 'He says this of **Britain**, and asks for the money. Congress agrees in **May**.' }
        ],
        source: 'Hansard; Foreign Relations of the United States, 1947, vol. V; Avalon Project, Yale Law School.'
      },
      notes: {
        minutes: 3,
        keys: ['One day apart', 'India: a date to leave', 'Greece: no more money. Turkey: no new loans', 'Truman uses Churchill\'s word', 'One steps back, one steps in'],
        land: [
          'Slip one: Prime Minister Attlee\'s government to Parliament. Slip two: a note handed over in Washington the next day. There was a second note, which said that Britain could offer Turkey no further credits. Britain still offered some equipment and advisers. What it could no longer do was pay.',
          'Slip three: "liquidating" is Churchill\'s word of November 1942, less than five years later.',
          'Truman\'s speech also set out a policy. That is Topic 8.2. Use it here only for what it says about Britain.'
        ],
        ask: 'What does one power stepping back make possible for another?',
        listenFor: 'It leaves a gap, and someone will fill it. Then add: new states are appearing, and their own governments now decide whom to trade with, whose soldiers to let in, and whose side to take, if any. Why would that matter to two strong allies who do not trust each other? Do not write the full context sentence for them: the Skill Builder asks for it.'
      }
    },
    {
      phase: 'partners', kind: 'story-scene', eyebrow: 'VI · Two Days in February · Partners, Not Friends', kc: LO,
      title: 'The two allies had never fully trusted each other.',
      template: {
        caption: 'An American and a Soviet officer pose near Torgau, Germany, soon after their armies met, April 1945',
        steps: [
          { label: 'Until 1933', text: 'The United States refuses to **recognize** the Soviet government.' },
          { label: '1941 to 45', text: 'They are partners because they have the same **enemy**.' },
          { label: 'Feb. 1945', text: 'At **Yalta** they repeat the Charter\'s promise. Freed Europe will choose its own governments.' },
          { label: 'After', key: true, text: 'In much of Eastern Europe, where the Soviet army stands, the promise is **not kept**.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['A posed photograph: say so', 'Distrust is older than the war', 'Yalta repeats the Charter\'s promise', 'Broken in the colonies and in Europe', 'What they disagreed about: 8.2'],
        land: [
          'The officers are William Robertson and Alexander Silvashko. The armies met on 25 April 1945. This picture was taken a day or two later for the newspapers.',
          'At Yalta Roosevelt, Churchill and Stalin signed a statement that named the Atlantic Charter and repeated its promise in nearly the same words ("all people," not "all peoples"). This is the third time students meet the promise: announced in 1941, claimed in Africa in 1943, repeated for Europe in 1945.',
          'Ask who it was for each time.'
        ],
        ask: 'Three times we have met this promise. Each time, whom was it for, and who says so?',
        listenFor: 'Mainly Europe under Hitler, according to Churchill. The whole world, according to Roosevelt in 1942. Africans too, according to Azikiwe and the ANC. Freed Europe, at Yalta.'
      }
    },
    {
      phase: 'model', kind: 'cine-context', eyebrow: 'VII · Zoom Out · Model It', kc: LO,
      title: 'Put one event inside the bigger picture.',
      template: {
        event: { text: 'On 2 September 1945 **Ho Chi Minh** declares Vietnam independent.' },
        bigger: { text: 'Since 1919 requests like Ho Chi Minh\'s had gone unanswered. In the war **Japan** pushed the French aside, and then Japan lost.' },
        connect: { text: 'In August the **Viet Minh**, his movement, took control in Hanoi before Allied troops arrived in force.' },
        so: { text: 'A hope that was already old finally had its **chance**.' }
      },
      notes: {
        minutes: 3,
        keys: ['Already going on: the hope', 'Changed: France out, Japan beaten', 'Made possible: a declaration', 'Cover the last box; let pairs finish', 'Same three questions in the Skill Builder'],
        land: [
          'Point to the three questions as you read. Already going on: requests unanswered since 1919. Changed: Japan took over from the French in March 1945 and surrendered in August. Made possible: his movement, the Viet Minh, took Hanoi on 19 August, and nobody there stopped the declaration. Japanese soldiers were still in the city and did not step in. Chinese and French forces came later.',
          'Say the full sentence aloud: "Ho Chi Minh declared independence in a world where the French had been pushed aside and Japan had just lost. This mattered because his movement could take control in Hanoi before anyone arrived to stop it."',
          'The Skill Builder uses the same moves on a different event. Do not work through that one here.'
        ],
        ask: 'Which box would a weak answer leave out?',
        listenFor: 'The connection. A weak answer lists what else was happening and stops.',
        ap: 'Contextualization 4.B: situate a development within a broader historical context.'
      }
    },
    {
      phase: 'retell', kind: 'growing-chart', eyebrow: 'VII · Zoom Out · Retell It', kc: LO,
      retelling: true,
      title: 'The war moved the power.',
      footer: 'Pick one row: say what **changed** and what **kept going**.',
      template: chart(['empires', 'allies'], ['colonized']),
      notes: {
        minutes: 5,
        keys: ['Check row 3', 'Hide the slide; rebuild from memory', 'Across a row: a change sentence', 'Add one thing that kept going', 'Correct the myths from the rows'],
        land: [
          'This is the slide the lesson drives toward. Check row 3, then hide it and have pairs rebuild the chart from memory.',
          'One partner reads across a row: "Before the war ... The war ... By 1947 ..." The other adds one thing that kept going: the empires still wanted to rule, the two allies still did not trust each other, the hope was old.',
          'Correct the myths here. Did every winner gain? Look at row 1. Did the empires end in 1945? Look at the last box of row 1.'
        ],
        ask: 'What does the last column make possible?',
        listenFor: 'A contest between two superpowers in a world where new governments now make their own choices. Take it as an idea, not as a finished paragraph: Checkpoint 2 asks for that.'
      }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Work Time · Modules 05, 06, 10',
      title: 'Now you do the history.',
      footer: 'In this order. Checkpoint 2 not finished in class? It is homework.',
      template: {
        modules: [
          { code: 'Module 05', name: 'Skill Builder', note: 'Zoom out from one note, February 1947.', url: LESSON },
          { code: 'Module 06', name: 'Checkpoint 1', note: 'On your own, no coach.', url: LESSON },
          { code: 'Module 10', name: 'Checkpoint 2', note: 'Draft, work with Socrates, revise.', url: LESSON }
        ]
      },
      notes: {
        minutes: 23,
        keys: ['All three required today, in order', 'Skill Builder: 4.B, one event', 'Checkpoint 1: how the balance shifted', 'Checkpoint 2: the context of the Cold War', 'Unfinished Checkpoint 2 = homework'],
        land: [
          'Modules 05, 06 and 10 are required today, with the First & 10. Each button opens the lesson page.',
          'The Skill Builder (Module 05) uses the three questions on Britain\'s note of 21 February 1947.',
          'Checkpoint 1 (Module 06), with no coach, asks how the war shifted the balance of power. Checkpoint 2 (Module 10) asks for the context of the Cold War. Socrates is told the skill is Contextualization.',
          'Early finishers, optional: the Evidence Lab (07), the Primary Source (08), which is the Atlantic Charter, or BeInTheRoom (09), London in February 1947.'
        ],
        ask: 'Does your answer say how the bigger picture shaped the event, or only what else was happening?',
        listenFor: 'Checkpoint 1: a gain and a loss. Checkpoint 2: the words "this mattered because."'
      }
    },
    {
      phase: 'close', kind: 'frame-subtitle', kc: LO,
      title: 'Two strong allies, and they do not trust each other.',
      subtitle: 'Next, Topic 8.2: what did they disagree about?',
      notes: {
        minutes: 2,
        keys: ['Photograph: Yalta, February 1945', 'Churchill, Roosevelt, Stalin', 'Say the topic in one sentence', 'Hand off to 8.2'],
        land: [
          'Left to right in front: Churchill, Roosevelt and Stalin at Yalta, February 1945. Roosevelt died two months later.',
          'Ask for the topic in one sentence. The wall version is a good one: the war moved the power; old empires weaker, two allies stronger, colonized people done waiting.',
          'Leave the 8.2 question open.'
        ],
        ask: 'What kind of world did the Cold War begin in? One sentence.',
        listenFor: 'A world where the war had moved power from the old empires to two allies, while colonized people insisted on ruling themselves.'
      }
    }
  ]
};
})();
