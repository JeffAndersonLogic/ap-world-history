/*
 * Topic 6.1 canonical Teaching OS source.
 * CED: Fall 2026 p. 116 (scripts/lib/ced-source/unit-6.js). Learning objective
 * A: explain how ideologies contributed to the development of imperialism from
 * 1750 to 1900. KC-5.2.III. Reasoning process: Causation (pp. 113 and 114).
 * Suggested skill: 4.B Contextualization. No illustrative examples and no
 * sample activity are printed for 6.1.
 * Story: docs/TOPIC-6-1-STORY-DRAFT.md, approval delegated to the independent
 * reviewer loop (Jeff's standing rule of 2026-10-12). First & 10 "Selling
 * Empire at Home" is written from the same story, and this deck retells it.
 * Spine: empire had to be sold at home.
 * Wall version: Empire had to be sold at home. Four ideas sold it. None of
 * them asked the people it was about.
 * Retelling slide: the five-link cause chain (phase 'retell').
 *
 * Built new in the lesson shape (docs/PRESENTATION-AUTHORING.md section 7),
 * with Topics 4.4 and 5.9 as the model: `outline` below is the teaching
 * outline the briefing opens on; a road map before the First & 10 shows the
 * same section headers; every story slide's eyebrow names its section; no
 * projected slide carries a minute count; the myths live in `outline.watch`
 * and the retelling notes; and one Work Time launch pad follows the retelling
 * slide.
 *
 * One change from the story's beat 7: the story models 4.B on Ferry's speech,
 * but the Skill Builder (Module 05) asks students to contextualize that same
 * speech, so modeling it here would hand them the answer. The deck models the
 * move on the 1899 Pears' Soap advertisement instead (phase 'context'), and
 * students do Ferry themselves.
 *
 * Class dates: none on the schedule yet. Required modules (story draft call
 * 10): 02 First & 10, 05 Skill Builder (4.B on Ferry), 06 Checkpoint 1, 08
 * Primary Source (Kipling) and 10 Checkpoint 2; the Evidence Lab and the
 * BeInTheRoom (the Madagascar Vote) are optional. When the schedule lists 6.1,
 * its modules must match outline.required and the Work Time pad.
 *
 * Every picture is a real historical object; none is AI-generated (no
 * generator key was set). Pictures and credits: topic-6-1-presentation-assets.js.
 */
window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '6.1',
    minutes: 90,
    title: 'Rationales for Imperialism',
    subtitle: 'Empire had to be sold at home.',
    essentialQuestion: 'What reasons did people give for empire between 1750 and 1900, and how did those reasons help it happen?',
    apFocus: 'Causation, with Contextualization 4.B',
    endTarget: 'Students can explain why an empire needed reasons that persuaded people at home (parliaments, taxpayers, soldiers, churchgoers); what each of the four ideologies the CED names claimed (Social Darwinism, nationalism, the civilizing mission, the desire to convert indigenous populations), with one person who made each argument (KC-5.2.III); how those ideas contributed to imperialism by persuading, reinforcing each other and being hard to argue with, alongside causes that were not ideas (learning objective A); what the arguments left out; and can place one specific argument, such as Ferry\'s speech of 28 July 1885, inside the bigger story it was part of (4.B).'
  },

  priorities: {
    must: [
      'Answer the objective as Causation with the right verb: the ideologies "contributed to" imperialism. They were one cause among several, and they worked by persuading the people an empire needed at home.',
      'Teach all four ideologies the CED names, each with what it claimed and one person who made the argument: Social Darwinism (Spencer\'s phrase, Rhodes), nationalism (Ferry\'s "first rank," Bülow\'s "place in the sun"), the civilizing mission (Macaulay, Ferry, Kipling), conversion (the missionary societies, Livingstone).',
      'Show that the arguments were contested at home: Clemenceau answered Ferry in the same chamber.',
      'Land the spine with the cause chain: empire had to be sold at home; four ideas sold it; none of them asked the people it was about.'
    ],
    should: [
      'Model 4.B Contextualization once on the 1899 soap advertisement, then let students contextualize Ferry\'s speech in the Skill Builder.',
      'Name the twist: Spencer, who coined "survival of the fittest," opposed imperialism all his life.',
      'Correct the myths on the retelling slide: "racist ideas caused imperialism" on their own; "Darwin said empires were natural"; "everyone at home agreed"; "missionaries went to build empires."'
    ],
    could: [
      'Point students who want more depth to the deep reading, "The Arguments Made Out Loud."',
      'Offer the Evidence Lab or the BeInTheRoom, the Madagascar Vote, as early-finisher options.'
    ]
  },

  outline: {
    required: ['02 First & 10', '05 Skill Builder', '06 Checkpoint 1', '08 Primary Source', '10 Checkpoint 2'],
    sections: [
      { label: 'I', title: 'Why an empire needed reasons', kc: 'Unit 6: Learning Objective A', points: [
        'Parliaments voted the money; voters chose them',
        'Young men served as soldiers; churchgoers paid for missions',
        'Cheap newspapers reached millions',
        'So a government had to persuade people at home',
        'Ideology = ideas about how the world works and what is right',
        'Ferry, 28 July 1885: three kinds of reasons in one speech'
      ] },
      { label: 'II', title: '"Science" says so: Social Darwinism', kc: 'KC-5.2.III', points: [
        'Darwin, 1859: natural selection',
        'Spencer, 1864: "survival of the fittest"',
        'Others: races and nations compete, the strong rightly rule',
        'An old racial hierarchy dressed as science',
        'Power turned into proof',
        'Rhodes, 1877: "the finest race in the world"',
        'Twist: Spencer opposed imperialism'
      ] },
      { label: 'III', title: 'The nation\'s place: nationalism', kc: 'KC-5.2.III', points: [
        'Italy 1861, Germany 1871',
        'Colonies as a way to keep score among great powers',
        'Ferry: "from the first rank to the third or the fourth"',
        'Bülow, 1897: "our place in the sun"',
        'To doubt the empire was to doubt your country'
      ] },
      { label: 'IV', title: 'A duty to "civilize"', kc: 'KC-5.2.III', points: [
        'Ruling as a duty: schools, railways, law, medicine',
        'Macaulay, 1835: English-language schools in India',
        'Ferry: "the duty to civilize the inferior races"',
        'Kipling, 1899: "Take up the White Man\'s burden"',
        'Paternalism: whole peoples treated as children',
        'Clemenceau: "That is easily said!"'
      ] },
      { label: 'V', title: 'Saving souls: religious conversion', kc: 'KC-5.2.III', points: [
        'Missionary societies 1792, 1795, 1799, paid for by churchgoers',
        'Most missionaries went for their faith',
        'At home: Livingstone, 1857, "commerce and Christianity"',
        'Abroad: France and Spain, Vietnam, 1858'
      ] },
      { label: 'VI', title: 'How the ideas helped cause empire', kc: 'Unit 6: Learning Objective A', points: [
        'One cause among several (6.2, 6.4, 6.5)',
        'Persuaded: votes, recruits, donors, officials',
        'Reinforced each other',
        'Hard to argue with',
        'None asked the people it was about'
      ] }
    ],
    wrap: {
      title: 'Put it together',
      columns: ['What it claimed', 'Who made the argument', 'Who it persuaded'],
      rows: [
        { label: 'Social Darwinism', cells: ['Races and nations compete; the strong rightly rule', 'Others using Spencer\'s phrase; Rhodes, 1877', 'Readers who trusted science'] },
        { label: 'Nationalism', cells: ['Colonies show a nation is first-rank', 'Ferry, 1885; Bülow, 1897', 'Voters and deputies proud of their country'] },
        { label: 'Civilizing mission', cells: ['Ruling others is a duty that brings them something better', 'Macaulay, 1835; Ferry, 1885; Kipling, 1899', 'Officials, voters, readers'] },
        { label: 'Conversion', cells: ['People must be brought to Christianity', 'Missionary societies; Livingstone, 1857', 'Churchgoers who gave; states that acted'] }
      ]
    },
    vocabulary: [
      { term: 'Imperialism', def: 'One country taking control of other lands and peoples.' },
      { term: 'Ideology', def: 'A set of ideas that explains how the world works and says what is right.' },
      { term: 'Justification', def: 'A reason given to show that something is right.' },
      { term: 'Racial hierarchy', def: 'A ranking of peoples by race, with Europeans placed on top.' },
      { term: 'Social Darwinism', def: 'The claim that human races and nations compete like animals, so the strong rightly rule the weak.' },
      { term: 'Survival of the fittest', def: 'Herbert Spencer\'s 1864 phrase for natural selection.' },
      { term: 'Nationalism', def: 'Loyalty to a nation, and the belief that it should be strong and respected.' },
      { term: 'Civilizing mission', def: 'The claim that ruling other peoples was a duty that brought them something better.' },
      { term: 'Paternalism', def: 'Treating whole peoples as children who need a guardian.' },
      { term: 'Missionary', def: 'Someone sent to another land to spread a religion.' },
      { term: 'Religious conversion', def: 'Persuading people to take up a new religion.' }
    ],
    watch: [
      { myth: '"Racist ideas caused imperialism."', fix: 'They contributed: one cause among several, working by persuading people at home.' },
      { myth: '"Darwin said empires were natural."', fix: 'Natural selection describes change; it does not say who should rule. Others claimed it did. Spencer opposed imperialism.' },
      { myth: '"Everyone at home agreed."', fix: 'Clemenceau answered Ferry in the same chamber; the arguments had to win votes.' },
      { myth: '"Missionaries went to build empires."', fix: 'Most went for their faith; the desire to convert became an argument others used.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the objective\'s verb "contributed," the four ideologies, the myths.', students: 'Not projected.', slide: 1 },
    { id: 'beready', label: 'BeReady', range: '0-4', minutes: 4, teacher: 'Retrieve 5.10, 5.1 and 5.2. Bridge: power is not a reason.', students: 'Answer from memory.', slide: 2 },
    { id: 'question', label: 'The Question', range: '4-5', minutes: 1, teacher: 'Pose the topic question over the Rhodes Colossus.', students: 'Predict one reason people gave.', slide: 3 },
    { id: 'roadmap', label: 'Road Map', range: '5-6', minutes: 1, teacher: 'Show the six sections before the reading.', students: 'See where the story is going.', slide: 4 },
    { id: 'first10', label: 'First & 10', range: '6-18', minutes: 12, teacher: 'Module 02: students read "Selling Empire at Home" in class.', students: 'Four ideas: what each claimed, who it persuaded.', slide: 5 },
    { id: 'need', label: 'Why Reasons', range: '18-20', minutes: 2, teacher: 'Who an empire needed at home.', students: 'Name two groups.', slide: 6 },
    { id: 'ferry', label: 'One Speech, Three Reasons', range: '20-23', minutes: 3, teacher: 'Ferry, 28 July 1885, in his own words.', students: 'Sort his reasons.', slide: 7 },
    { id: 'science', label: 'Social Darwinism', range: '23-26', minutes: 3, teacher: 'Darwin, Spencer, the misuse, the twist.', students: 'Say how power became "proof."', slide: 8 },
    { id: 'rhodes', label: 'Rhodes, 1877', range: '26-28', minutes: 2, teacher: 'The racial claim in a private writing.', students: 'What does it assume?', slide: 9 },
    { id: 'nation', label: 'A Place in the Sun', range: '28-30', minutes: 2, teacher: 'Colonies as a scoreboard; Ferry and Bülow.', students: 'Why would a voter care?', slide: 10 },
    { id: 'duty', label: 'A Duty to "Civilize"', range: '30-33', minutes: 3, teacher: 'Macaulay, Ferry, Kipling; paternalism.', students: 'What did it hide?', slide: 11 },
    { id: 'clemenceau', label: '"Easily Said"', range: '33-35', minutes: 2, teacher: 'The argument contested at home.', students: 'What is he objecting to?', slide: 12 },
    { id: 'context', label: 'Contextualize It', range: '35-38', minutes: 3, teacher: 'Model 4.B on the 1899 soap advertisement.', students: 'Say the bigger story.', slide: 13 },
    { id: 'souls', label: 'Saving Souls', range: '38-41', minutes: 3, teacher: 'The societies, Livingstone, Vietnam 1858.', students: 'Two ways faith became an argument.', slide: 14 },
    { id: 'helped', label: 'How the Ideas Helped', range: '41-44', minutes: 3, teacher: 'Persuaded, reinforced, hard to argue with; one cause among several.', students: 'Name a cause that was not an idea.', slide: 15 },
    { id: 'retell', label: 'Sold at Home', range: '44-49', minutes: 5, teacher: 'Students redraw the chain from memory; correct the myths here.', students: 'Retell the whole topic.', slide: 16 },
    { id: 'worktime', label: 'Work Time', range: '49-87', minutes: 38, teacher: 'Modules 05, 06, 08 and 10, in that order. Checkpoint 1 with no coach. Checkpoint 2 finishes at home if needed.', students: 'Skill Builder, Checkpoint 1, Primary Source, Checkpoint 2.', slide: 17 },
    { id: 'close', label: 'Landing Sentence', range: '87-89', minutes: 2, teacher: 'Land the answer and leave the 6.2 question open.', students: 'Say the topic in one sentence.', slide: 18 }
  ],

  quickLaunch: [
    { label: 'Student Lesson 6.1', url: '../unit-6/lesson-6-1-rationales-for-imperialism.html' },
    { label: 'First & 10', url: '../unit-6/first-and-10-topic-6-1-rationales-for-imperialism-capture.html' },
    { label: 'BeInTheRoom: The Madagascar Vote', url: '../beintheroom/unit-6/the-madagascar-vote.html' },
    { label: 'Deep Reading', url: '../unit-6/deep-reading-topic-6-1-rationales-for-imperialism.html' }
  ],

  projection: {
    storageKey: 'behistorical-topic-6-1-slide',
    title: 'Topic 6.1 Presentation',
    file: 'present-topic-6-1.html'
  },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'Empire had to be sold at home. Four ideas sold it. None of them asked the people it was about.',
      subtitle: 'Causation, with Contextualization 4.B. One objective: how ideologies contributed to the development of imperialism. Four ideologies, each with what it claimed, who made it and who it persuaded.',
      notes: {
        minutes: 2,
        keys: [
          'Spine: empire had to be sold at home',
          'The verb is "contributed": one cause of several',
          'Four ideologies, all named by the CED',
          'Contested at home: Clemenceau',
          'Model 4.B on the soap advertisement',
          'Conquest is 6.2\'s: bridge only'
        ],
        land: [
          'CED p. 116. Learning objective A (Cultural Developments and Interactions): explain how ideologies contributed to the development of imperialism from 1750 to 1900. KC-5.2.III: a range of cultural, religious, and racial ideologies were used to justify imperialism, including Social Darwinism, nationalism, the concept of the civilizing mission, and the desire to religiously convert indigenous populations.',
          'The CED prints no illustrative examples and no sample activity for 6.1. Every person and quotation in this deck is the build\'s choice and is in the claim ledger.',
          'The reasoning process is Causation, and the objective\'s verb is "contributed to." The ideas did not cause empire on their own: they worked by persuading the people an empire needed at home, alongside factories\' needs (6.4, 6.5) and new tools (6.2).',
          'Owns: the four ideologies and how they contributed. Bridge only: nationalism\'s origins (5.1, 5.2), factories\' needs (5.10, then 6.4 and 6.5), the tools (Unit 5) and the conquests themselves (6.2), resistance (6.3).',
          'Myths, corrected on the retelling slide: "racist ideas caused imperialism" on their own; "Darwin said empires were natural"; "everyone at home agreed"; "missionaries went to build empires."',
          'Every picture in this deck is a real historical object. None is AI-generated. The Kipling poem, the Pears\' Soap advertisement and the Rhodes quotation use racist language: name it as the evidence, and keep the class on who said it and why.'
        ],
        ask: 'What is the one sentence I want every student to leave with?',
        listenFor: 'Empire had to be sold at home: four ideologies persuaded parliaments, voters, recruits and churchgoers, helping empire happen alongside other causes, and none asked the people it was about.',
        avoid: 'Avoid teaching the conquests, the Berlin Conference or resistance. They are 6.2\'s and 6.3\'s, and the old 6.1 pages carried Berlin items.'
      }
    },
    {
      phase: 'beready', kind: 'beready-recall', eyebrow: 'BeReady · No Notes',
      title: 'Pull the last topics back from memory.',
      template: {
        questions: [
          { label: 'Topic 5.10', text: 'By 1900, what did industrial factories need more of from the rest of the world?' },
          { label: 'Topic 5.1', text: 'What is nationalism?' },
          { label: 'Topic 5.2', text: 'Name one new nation-state that unified in the 1860s or 1870s.' }
        ],
        turn: 'Industrial states had the power to take other people\'s land. But power is not a reason. Today: **what reasons did people give for empire, and how did those reasons help it happen?**'
      },
      notes: {
        minutes: 4,
        keys: [
          'Fast answers, no reteaching',
          '5.10: raw materials and markets',
          '5.1: loyalty to a nation',
          '5.2: Italy 1861, Germany 1871',
          'Bridge: power is not a reason'
        ],
        land: [
          'No notes. Take fast answers and do not reteach.',
          'Accept: raw materials such as cotton and rubber, and markets to sell to (5.10); loyalty to a nation, a people who share a language, history or culture, and the belief that it should have its own state (5.1); Italy, 1861, or Germany, 1871 (5.2).',
          'The bridge is 5.10\'s hand-off: industrial states needed the world\'s raw materials and markets, and had new tools to take them. Having the power to take a place is not the same as having a reason.',
          'Prompts 2 and 3 set up section III: nationalism made empire a matter of national rank.'
        ],
        ask: 'If a government wanted to take a far-off place, who at home would it need to convince?',
        listenFor: 'Voters, parliaments, taxpayers, soldiers: today\'s section I.',
        ap: 'Retrieval plus bridge: 5.10 asked what industry needed; 6.1 asks what reasons were given.'
      }
    },
    {
      phase: 'question', kind: 'frame-subtitle',
      title: 'What reasons did people give for empire, and how did those reasons help it happen?',
      subtitle: 'Cecil Rhodes astride Africa, as the British magazine Punch drew him in 1892.',
      notes: {
        minutes: 1,
        keys: [
          'Punch, 10 December 1892, Sambourne',
          'Rhodes from Cape Town to Cairo',
          'Drawn for readers at home',
          'Predict one reason people gave'
        ],
        land: [
          'The picture is "The Rhodes Colossus," a cartoon by Edward Linley Sambourne in Punch, 10 December 1892, drawn after Rhodes announced plans for a telegraph line from Cape Town to Cairo. He stands astride the continent holding the wire.',
          'It sets the question because it was made for British readers at home: a picture of empire as a giant\'s stride, sold in a weekly magazine.',
          'Sourcing caution: a cartoon exaggerates. Ask who is in the picture and who is not.'
        ],
        ask: 'Predict one reason a British reader in 1892 might have been given for this.',
        listenFor: 'Pride in the nation, money, a sense of superiority, spreading Christianity: any of the four, in students\' words.'
      }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Today\'s Road Map',
      title: 'Where we are going today.',
      template: {
        question: 'What reasons did people give for empire, and how did those reasons help it happen?',
        stops: [
          { label: 'I', text: 'Why an empire needed reasons' },
          { label: 'II', text: '"Science" says so: Social Darwinism' },
          { label: 'III', text: 'The nation\'s place: nationalism' },
          { label: 'IV', text: 'A duty to "civilize"' },
          { label: 'V', text: 'Saving souls: religious conversion' },
          { label: 'VI', text: 'How the ideas helped cause empire' },
          { label: '✓', text: 'Put it together: empire had to be sold at home', key: true }
        ],
        thenLabel: 'Then',
        then: 'Skill Builder · Checkpoint 1 · Primary Source · Checkpoint 2'
      },
      notes: {
        minutes: 1,
        keys: [
          'The whole day before the reading',
          'Six sections, then put it together',
          'Same headers as your outline',
          'Each story slide names its section'
        ],
        land: [
          'Read the six headers aloud before the First & 10, so students know the story\'s shape before they meet its details. Every story slide\'s eyebrow names its section (I to VI).',
          'Sections II to V are the four ideologies the CED names, in the order the reading tells them. Section VI answers the objective.'
        ],
        ask: 'Which of the four ideas do you expect was the most persuasive?',
        listenFor: 'Any reasoned guess; return to it at the retelling chain.'
      }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10',
      title: 'Read with two questions in mind.',
      subtitle: 'For each idea: what did it claim, and who was it meant to persuade?',
      action: { label: 'Open First & 10', url: '../unit-6/first-and-10-topic-6-1-rationales-for-imperialism-capture.html?v=response-id-fix-v1' },
      notes: {
        minutes: 12,
        keys: [
          'Read "Selling Empire at Home" in class',
          'Four ideas: claim and audience',
          'Q1 is contextualization',
          'Q2 and Q3 are causation',
          'Answers reach Canvas via Gather'
        ],
        land: [
          'Students read "Selling Empire at Home" in class. The slides that follow retell it with evidence, so they are retrieval, not a first telling.',
          'Circulate for students who track the four ideas, and for each one what it claimed and who it was meant to persuade.',
          'Question 01 is contextualization; questions 02 and 03 are causation. The three answers reach Canvas through Gather All My Work.'
        ],
        ask: 'Which idea did the reading say Spencer himself rejected?',
        listenFor: 'Using "survival of the fittest" to justify empire: Spencer opposed imperialism.'
      }
    },
    {
      phase: 'need', kind: 'story-scene', eyebrow: 'I · Why an Empire Needed Reasons · 1',
      kc: 'Unit 6: Learning Objective A', title: 'Power was not enough.',
      footer: 'The arguments a government used are called **ideologies**: ideas about how the world works and what is right.',
      template: {
        caption: 'Jules Ferry, photographed by the Nadar studio, Paris',
        steps: [
          { label: 'Parliaments', text: 'Elected parliaments **voted the money** for many expeditions.' },
          { label: 'Voters', text: 'Voters chose the people who voted the money.' },
          { label: 'Soldiers', text: 'Governments needed young men to serve as soldiers and officials.' },
          { label: 'Churches', text: 'Churchgoers paid to send missionaries abroad.' },
          { label: 'So', key: true, text: 'A government that wanted an empire had to **persuade** people at home.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Parliaments voted the money',
          'Voters chose the deputies',
          'Recruits and donors needed too',
          'Newspapers reached millions',
          'So: persuade people at home'
        ],
        land: [
          'By the late 1800s the empire-building states were run more and more by elected parliaments: Britain widened the vote in 1867 and 1884; France\'s Chamber of Deputies was elected by universal male suffrage under the laws of 1875; Germany\'s Reichstag was elected by universal male suffrage from 1871. Taxpayers paid for many of the armies and fleets sent overseas, and voters chose the people who voted the money.',
          'Governments needed young men willing to serve as soldiers and officials, and churchgoers gave the money that sent missionaries abroad. Cheap newspapers carried colonial campaigns to millions of readers.',
          'So a government that wanted an empire had to persuade. The arguments it used are ideologies, and the CED names four that "were used to justify imperialism."',
          'The photograph is Jules Ferry, whose speech is the next slide: a politician who needed votes.'
        ],
        ask: 'Name two groups at home an empire needed, and what it needed from each.',
        listenFor: 'Parliament (the money), voters (their support), young men (to serve), churchgoers (to give).',
        ap: 'Causation starts with the mechanism: ideas could only contribute by changing what people at home did.'
      }
    },
    {
      phase: 'ferry', kind: 'split-matrix', eyebrow: 'I · Why an Empire Needed Reasons · 2',
      kc: 'KC-5.2.III', title: 'One speech, three reasons: Paris, 28 July 1885.',
      footer: 'Ferry urged the Chamber of Deputies to vote the government\'s request for more money for a war in Madagascar that had begun in 1883. The Chamber voted the money.',
      template: {
        columns: [{ name: 'Ferry said (translated from French)' }, { name: 'The kind of reason' }],
        rows: [
          { label: 'Factories', cells: ['French industry needed outlets: places to sell its goods', 'Economic (Topics 6.4 and 6.5)'] },
          { label: 'Rank', cells: ['Staying home would "descend from the first rank to the third or the fourth"', 'Nationalism'] },
          { label: 'Duty', cells: ['"The superior races have a right because they have a duty. They have the duty to civilize the inferior races."', 'The civilizing mission, built on a racial hierarchy'] }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'Ferry, 28 July 1885, Chamber of Deputies',
          'More money for the war in Madagascar',
          'His words: economic, civilization, patriotic',
          'Two of the three are ideologies',
          'He was trying to win a vote',
          'The Chamber voted the money'
        ],
        land: [
          'On 28 July 1885, Jules Ferry, prime minister of France until his government fell on 30 March 1885, spoke in the Chamber of Deputies in a debate on more money for the war in Madagascar, which had begun in 1883. A treaty ended that war in December 1885; France fought again in 1895 and annexed the island in 1896.',
          'He named his own three kinds of reasons: "economic ideas," "ideas of civilization," and ideas "of a political and patriotic order" (the Assemblée nationale\'s text; translations are the build\'s, and the "superior races" sentence is Ruth Kleinman\'s, in the Fordham Sourcebook, which misdates the speech to 1884).',
          'The economic reason belongs to 6.4 and 6.5; today is about the other two, which are ideologies. Ferry was not describing the world: he was trying to win a vote, and he won it.',
          'Ferry spoke in French; every quotation from him is a translation, and the slide says so.'
        ],
        ask: 'Why would a speaker who needed votes give three different kinds of reasons?',
        listenFor: 'Different deputies are moved by different reasons: money for some, national pride for others, duty for others.',
        ap: 'Each row is a cause offered in the room; the vote is the effect. That is the objective\'s "contributed."'
      }
    },
    {
      phase: 'science', kind: 'story-scene', eyebrow: 'II · "Science" Says So · Social Darwinism',
      kc: 'KC-5.2.III', title: '"Science" says the strong should rule.',
      footer: 'The twist: **Spencer himself opposed imperialism** all his life.',
      template: {
        caption: 'Herbert Spencer, who coined "survival of the fittest"',
        steps: [
          { label: '1859', text: 'Darwin: living things change over generations by **natural selection**.' },
          { label: '1864', text: 'Spencer calls it **"survival of the fittest."**' },
          { label: 'The misuse', text: 'Others: races and nations compete like animals, so the strong rightly rule.' },
          { label: 'Old belief', text: 'An older **racial hierarchy**, dressed in the language of science.' },
          { label: 'The trick', key: true, text: 'Power became **proof**: ruling others "showed" a people was fitter.' }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'Darwin 1859: natural selection',
          'Spencer 1864: "survival of the fittest"',
          'Others applied it to races and nations',
          'Old racial ranking, new scientific dress',
          'Power turned into proof',
          'Spencer opposed imperialism'
        ],
        land: [
          'In On the Origin of Species (1859) Charles Darwin argued that living things change over many generations because those best suited to their surroundings tend to survive and reproduce. In Principles of Biology (1864) Herbert Spencer called this "survival of the fittest."',
          'Darwin wrote about human ancestry and race himself in The Descent of Man (1871), and shared many prejudices of his time. But natural selection describes how living things change; it does not say who should rule. Social Darwinism claimed that it did: human races and nations, it said, compete like animals, so the strong rightly rule the weak. It took an older belief in a racial hierarchy, a ranking of peoples with Europeans on top, and dressed it as science at a time when many readers trusted science above almost anything (5.1).',
          'Its trick was to turn power into proof: if Britain ruled India, that "showed" the British were fitter, so British rule was natural.',
          'The twist: Spencer remained an opponent of imperialism and militarism all his life, and attacked the Boer War. Once an idea is out in the world, the people who use it decide what it is for.'
        ],
        ask: 'Why is "we rule them, so we must be fitter" a circular argument?',
        listenFor: 'It uses the result (ruling) as proof of the cause (being fitter); it never tests the claim.',
        avoid: 'Do not say natural selection justified empire, and do not say Darwin never wrote about race: he did, in 1871.'
      }
    },
    {
      phase: 'rhodes', kind: 'source-quote', eyebrow: 'II · "Science" Says So · Rhodes, 1877',
      kc: 'KC-5.2.III', title: 'A racial hierarchy, in one sentence.',
      footer: 'Rhodes made a fortune from South African diamonds. He wrote this privately; a version was printed only after he died in 1902.',
      template: {
        quote: 'I contend that we are the finest race in the world and that the more of the world we inhabit the better it is for the human race.',
        attribution: { author: 'Cecil Rhodes', work: 'Confession of Faith', year: '1877' },
        notice: 'What does "the finest race" assume about everyone else?'
      },
      notes: {
        minutes: 2,
        keys: [
          'Rhodes, "Confession of Faith," 1877',
          'Written at Oxford, age 23',
          'Private; printed after his death, 1902',
          'Racial hierarchy as a reason to rule more'
        ],
        land: [
          'Cecil Rhodes made a fortune in the South African diamond fields. He wrote his "Confession of Faith" at Oxford on 2 June 1877 and added to it later that year in Kimberley. He did not publish it. In 1891 he sent a copy to the journalist W. T. Stead, who printed a version after Rhodes died in 1902.',
          'The sentence ranks peoples and then turns the ranking into a reason: the more of the world "we" inhabit, the better for everyone.',
          'Because it is private, it shows what Rhodes believed, not what he thought would persuade an audience. A speech and a private writing are different kinds of evidence.'
        ],
        ask: 'What does "the finest race" assume about everyone else?',
        listenFor: 'That other peoples are lesser, and that their lands would be better off ruled by the British.',
        ap: 'Sourcing: audience and purpose. A private writing was not aimed at a public audience to persuade.'
      }
    },
    {
      phase: 'nation', kind: 'cause-chain', eyebrow: 'III · The Nation\'s Place · Nationalism',
      kc: 'KC-5.2.III', title: 'Colonies became a way to keep score.',
      footer: '**Nationalism** made empire feel like patriotism: to doubt the empire was to doubt your own country.',
      template: {
        steps: [
          { label: 'New nations', text: 'Italy unifies in 1861, Germany in 1871.' },
          { label: 'Rivals', text: 'The great powers measure themselves against each other.' },
          { label: 'The score', text: 'An empire means a **first-rank** power.' },
          { label: 'Ferry, 1885', text: 'France must not "descend from the first rank to the third or the fourth."' },
          { label: 'Bülow, 1897', key: true, text: 'Germany demands **"our place in the sun"** (translated from German).' }
        ],
        links: ['so', 'so', 'so', 'and']
      },
      notes: {
        minutes: 2,
        keys: [
          'Italy 1861, Germany 1871 (5.2)',
          'Great powers kept score',
          'Colonies = rank',
          'Ferry: "first rank"',
          'Bülow, 6 December 1897: "place in the sun"',
          'Doubting empire = doubting your country'
        ],
        land: [
          'Topics 5.1 and 5.2 showed nationalism building new states: Italy in 1861, Germany in 1871. After 1871 the great powers measured themselves against each other, and colonies became a way to keep score.',
          'Ferry used it: a France that stayed home would fall from the first rank. In Germany, a latecomer to empire, the foreign secretary Bernhard von Bülow told the Reichstag on 6 December 1897, in a speech about German claims in China: "In short, we do not want to put anyone in our shadow, but we also demand our place in the sun." The printed record notes that members called out "Bravo!"',
          'In the same speech he demanded that "German missionaries, merchants, goods, as well as the German flag and German vessels" be respected in China: nation and faith in one sentence, which section VI returns to.'
        ],
        ask: 'Why might a voter who would never see China cheer "our place in the sun"?',
        listenFor: 'National pride: it made empire a question of the country\'s rank, not of China.',
        ap: 'A cause that works through feeling: nationalism made the vote for empire a vote for the nation.'
      }
    },
    {
      phase: 'duty', kind: 'story-scene', eyebrow: 'IV · A Duty to "Civilize" · 1',
      kc: 'KC-5.2.III', title: 'Ruling others, called a duty.',
      footer: 'The argument hid two things: the people being "civilized" were never asked, and they had civilizations of their own.',
      template: {
        caption: 'Rudyard Kipling, 1899',
        steps: [
          { label: 'The claim', text: 'Ruling was a duty: **schools, railways, law, medicine**.' },
          { label: 'India, 1835', text: 'Macaulay argues for **English-language schools**.' },
          { label: 'Paris, 1885', text: 'Ferry: "the duty to civilize the inferior races."' },
          { label: 'Kipling, 1899', text: 'To the United States: **"Take up the White Man\'s burden."**' },
          { label: 'Paternalism', key: true, text: 'Whole peoples treated as **children who need a guardian**.' }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'Duty, even sacrifice, not gain',
          'Older than Darwin: Macaulay, 1835',
          'Ferry: right because duty',
          'Kipling, 1899, on the Philippines',
          'Paternalism',
          'What it hid'
        ],
        land: [
          'The civilizing mission claimed that ruling other peoples was a duty, even a sacrifice, because the rulers brought schools, railways, law, medicine, an end to the slave trade.',
          'It was older than Darwin. In his Minute on Indian Education of 2 February 1835, Thomas Macaulay argued for English-language schooling in British India to form "a class of persons, Indian in blood and colour, but English in taste, in opinions, in morals, and in intellect."',
          'In 1899, as the United States decided whether to keep the Philippines, taken from Spain in 1898, Rudyard Kipling published "The White Man\'s Burden," urging Americans to rule. Its first stanza calls the peoples the Americans were taking over "Half-devil and half-child." Students read that stanza in the Primary Source (Module 08), so name it here and do not analyze it.',
          'That is paternalism: treating whole peoples as children who need a guardian. The argument hid two things: the people being "civilized" were never asked, and they already had civilizations of their own.'
        ],
        ask: 'Why is calling rule a "burden" a powerful argument?',
        listenFor: 'It makes the ruler look generous and self-sacrificing, so taking land sounds like giving help.',
        ap: 'The civilizing mission persuaded officials and voters that empire was good for the ruled.'
      }
    },
    {
      phase: 'clemenceau', kind: 'source-quote', eyebrow: 'IV · A Duty to "Civilize" · 2',
      kc: 'KC-5.2.III', title: 'Not everyone at home was persuaded.',
      footer: 'Clemenceau answered Ferry in the same chamber a few days after his speech.',
      template: {
        quote: 'Superior races? Inferior races? That is easily said!',
        attribution: { author: 'Georges Clemenceau', work: 'Chamber of Deputies, translated from French', year: '1885' },
        notice: 'Which of Ferry\'s reasons is Clemenceau attacking?'
      },
      notes: {
        minutes: 2,
        keys: [
          'Clemenceau, Chamber of Deputies, July 1885',
          '"That is easily said!"',
          'Ferry\'s case: force before right',
          'The arguments had opponents',
          'They still had to win votes'
        ],
        land: [
          'A few days after Ferry\'s speech, Georges Clemenceau answered him in the same chamber: "Races supérieures ? races inférieures, c\'est bientôt dit !" ("Superior races? Inferior races? That is easily said!"). He called Ferry\'s case "the proclamation of the primacy of force over right."',
          'The Assemblée nationale dates the reply 31 July 1885; other sources say 30 July, so the slide says "a few days later."',
          'This slide corrects the myth that everyone at home agreed. Arguments for empire had to win, because they had opponents. The Chamber still voted the money.'
        ],
        ask: 'What is Clemenceau objecting to?',
        listenFor: 'The ranking of races: Ferry claims a right to rule from a ranking nobody has proved.',
        ap: 'Contested causes: an argument that persuades many does not persuade all, and the vote counts.'
      }
    },
    {
      phase: 'context', kind: 'story-scene', eyebrow: 'IV · A Duty to "Civilize" · Contextualize It',
      kc: 'KC-5.2.III', title: 'Contextualize: put one thing inside the bigger story.',
      footer: 'The skill is 4.B: one specific thing, the bigger story it sits in, and how they connect.',
      template: {
        caption: 'Pears\' Soap advertisement, Cosmopolitan, 1899 (Library of Congress)',
        steps: [
          { label: 'The thing', text: 'This soap advertisement of 1899 borrows Kipling\'s **"White Man\'s Burden."**' },
          { label: 'Bigger story', text: 'Arguments for empire filled **magazines and newspapers** at home.' },
          { label: 'Connect', text: 'A company borrows only a phrase its readers **already know**.' },
          { label: 'So', key: true, text: 'The **civilizing mission** had become an everyday idea.' }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'Model 4.B out loud',
          'Modeled on the 1899 soap advertisement',
          'Bigger story: empire sold in print at home',
          'Link: readers knew the phrase',
          'Students do Ferry in the Skill Builder'
        ],
        land: [
          'Model the move out loud with the advertisement on screen (it is also an Evidence Lab card): a Pears\' Soap advertisement printed in the advertising pages of the American magazine Cosmopolitan in 1899 (Library of Congress). A naval officer washes his hands; the words read "The first step towards lightening The White Man\'s Burden is through teaching the virtues of cleanliness."',
          'Specific thing: the advertisement. Bigger story: arguments for empire carried to millions of readers in print. Connection: a company only borrows a phrase its customers already know, so the advertisement is evidence of how far the civilizing mission had spread.',
          'Context has to explain, not just come before. "In 1899 there was imperialism" is not yet contextualization.',
          'The Skill Builder (Module 05) asks students to contextualize Ferry\'s speech of 28 July 1885 themselves, so this model uses a different object on purpose.'
        ],
        ask: 'What makes context more than "what was happening at the time"?',
        listenFor: 'It has to explain why the specific thing happened or looked the way it did.'
      }
    },
    {
      phase: 'souls', kind: 'story-scene', eyebrow: 'V · Saving Souls · Religious Conversion',
      kc: 'KC-5.2.III', title: 'Faith became an argument for empire.',
      footer: 'Most missionaries went for their faith, not for a flag. Others used that faith as a reason.',
      template: {
        caption: 'David Livingstone, missionary and explorer',
        steps: [
          { label: '1790s', text: 'British **missionary societies** founded in 1792, 1795, 1799.' },
          { label: 'Who paid', text: 'Ordinary churchgoers, to send **missionaries** abroad.' },
          { label: 'At home', text: 'Livingstone, 1857: "an open path for commerce and Christianity."' },
          { label: 'Abroad', key: true, text: 'France and Spain send warships to Vietnam, 1858, citing executed missionaries.' }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'BMS 1792, LMS 1795, CMS 1799',
          'Paid for by churchgoers',
          'Most went for their faith',
          'At home: empire as a mission of love',
          'Abroad: an attack became a reason'
        ],
        land: [
          'From the 1790s a Protestant revival in Britain founded missionary societies (the Baptist Missionary Society in 1792, the London Missionary Society in 1795, the Church Missionary Society in 1799), paid for by ordinary churchgoers. Catholic missions grew too, many of them French.',
          'Most missionaries went for their faith: they learned local languages, translated the Bible and ran schools, and some opposed what empires did. But the desire to convert became an argument for empire in two ways.',
          'At home: in 1857 David Livingstone ended a lecture at Cambridge with words reported as "I go back to Africa to try to make an open path for commerce and Christianity." Printed versions differ slightly, so students read "words reported as."',
          'Abroad: France and Spain sent warships to Vietnam in 1858, beginning as a punitive expedition over the execution of two Spanish Catholic missionaries.'
        ],
        ask: 'Name the two ways the desire to convert became an argument for empire.',
        listenFor: 'At home it made empire sound like an act of love; abroad an attack on missionaries became a reason for a state to act.',
        avoid: 'Avoid "missionaries were agents of empire." Most were not; the CED\'s point is that the desire to convert was used to justify empire.'
      }
    },
    {
      phase: 'helped', kind: 'branch-tree', eyebrow: 'VI · How the Ideas Helped Cause Empire',
      kc: 'Unit 6: Learning Objective A', title: 'How the ideas helped cause empire.',
      footer: 'One cause among several: factories\' needs (Topics 6.4, 6.5) and industrial tools (Unit 5) mattered too.',
      template: {
        claimLabel: 'The ideas contributed',
        claim: 'They worked on the **people an empire needed at home**.',
        branches: [
          { label: 'They persuaded', note: 'Votes, recruits, donors, officials', items: ['Votes for money', 'Recruits and donors'] },
          { label: 'They reinforced each other', note: 'More than one idea at once', items: ['Ferry: race, nation, duty', 'Bülow: flag and faith'] },
          { label: 'They were hard to argue with', note: 'Every result became evidence', items: ['Success: "proof"', 'Resistance: "proof" too'] }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'Contributed: one cause of several',
          'Persuaded the people an empire needed',
          'Reinforced each other',
          'Hard to argue with',
          'Other causes: 6.2, 6.4, 6.5'
        ],
        land: [
          'This is the objective\'s answer. The ideas were not the only cause: factories wanted cotton, rubber and markets (6.4 and 6.5), and industrial tools such as steamships, rifles and quinine made conquest easier (Unit 5\'s technology; Topic 6.2 shows the conquests).',
          'What the ideas did was different. They persuaded: parliaments to vote the money, young men to volunteer, churchgoers to give, officials to believe they were doing good.',
          'They reinforced each other: Ferry put race, nation and duty in one speech; Bülow put flag and faith in one sentence.',
          'They were hard to argue with: if a conquest succeeded, Social Darwinism called it proof; if a people resisted, the civilizing mission called it a sign they needed civilizing.'
        ],
        ask: 'Name one cause of imperialism that was not an idea.',
        listenFor: 'Factories\' need for raw materials and markets; steamships, rifles, quinine.',
        ap: 'Causation: say how a cause worked (the mechanism), and place it among the other causes.'
      }
    },
    {
      retelling: true, phase: 'retell', kind: 'cause-chain', eyebrow: 'Put It Together · The Whole Topic',
      title: 'Empire had to be sold at home.',
      footer: '**Empire had to be sold at home. Four ideas sold it. None of them asked the people it was about.**',
      template: {
        steps: [
          { label: 'Context', text: 'Industrial needs and power; rivalry; parliaments, taxpayers, newspapers.' },
          { label: 'The need', text: 'An empire needed people at home to **pay, serve, give and believe**.' },
          { label: 'Four ideas', text: '**Science, nation, duty, faith**.' },
          { label: 'The effect', text: 'Votes for money, men in uniform, missionaries abroad.' },
          { label: 'Result', key: true, text: 'Empire won votes, recruits and donors, and was **harder to oppose**.' }
        ],
        links: ['so', 'so', 'which', 'so']
      },
      notes: {
        minutes: 5,
        keys: [
          'Show it, hide it, redraw from memory',
          'Five links: context to result',
          '"Four ideas" = KC-5.2.III',
          'The middle is the mechanism: persuasion',
          'Correct the myths from these links'
        ],
        land: [
          'This is the slide the lesson drives toward. Show it, then hide it and have students redraw the five links from memory, and add who made each of the four arguments.',
          'The third link is KC-5.2.III: science (Social Darwinism), the nation (nationalism), duty (the civilizing mission), faith (conversion). The second and fourth links are the mechanism, which is what separates "the ideas helped cause empire" from "the ideas caused empire."',
          'Myths, corrected from these links. "Racist ideas caused imperialism": the chain starts with industrial power and needs persuasion in the middle; the ideas contributed. "Darwin said empires were natural": the "science" was others\' use of Spencer\'s phrase, and Spencer opposed imperialism. "Everyone at home agreed": the fourth link had to be won, and Clemenceau argued against it in the same chamber. "Missionaries went to build empires": most went for their faith, which others turned into an argument.',
          'The result line\'s last sentence is the topic\'s judgment: every argument was made about people who were not in the room.'
        ],
        ask: 'Which link would break the chain if it were missing?',
        listenFor: 'The need: without parliaments and voters to persuade, the arguments would not have mattered as much.'
      }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Work Time · Modules 05, 06, 08, 10',
      title: 'Now you do the history.',
      footer: 'In this order. Checkpoint 2 not finished in class? It is homework.',
      template: {
        modules: [
          { code: 'Module 05', name: 'Skill Builder', note: 'Contextualize Ferry\'s speech.', url: '../unit-6/lesson-6-1-rationales-for-imperialism.html#modules' },
          { code: 'Module 06', name: 'Checkpoint 1', note: 'On your own, no coach.', url: '../unit-6/lesson-6-1-rationales-for-imperialism.html#modules' },
          { code: 'Module 08', name: 'Primary Source', note: 'Kipling, "The White Man\'s Burden," 1899.', url: '../unit-6/lesson-6-1-rationales-for-imperialism.html#modules' },
          { code: 'Module 10', name: 'Checkpoint 2', note: 'Draft, work with Socrates, revise.', url: '../unit-6/lesson-6-1-rationales-for-imperialism.html#modules' }
        ]
      },
      notes: {
        minutes: 38,
        keys: [
          'All four required today, in order',
          'Skill Builder: Ferry in context',
          'Checkpoint 1: no coach',
          'Primary Source: Kipling\'s first stanza',
          'Checkpoint 2 unfinished = homework',
          'Early finishers: Evidence Lab or BeInTheRoom'
        ],
        land: [
          'Modules 05, 06, 08 and 10 are required today, with the First & 10 (the build\'s call, story draft call 10). Each button opens the lesson page.',
          'The Skill Builder (Module 05) teaches 4.B on an everyday example, then asks students to contextualize Ferry\'s speech of 28 July 1885 with one bigger story: great-power rivalry after 1871, factories looking for markets, or a parliament that had to be persuaded.',
          'Checkpoint 1 (Module 06), with no coach, asks for two groups at home an empire needed and why, then what each of the four ideologies claimed, with one person for each. Give feedback in the room.',
          'The Primary Source (Module 08) is the first stanza of Kipling\'s "The White Man\'s Burden," in its own words and punctuation: which ideology, what it says about the ruled, and whose voice is missing.',
          'Checkpoint 2 (Module 10) is the objective: two ideologies and how each helped empire happen, how they reinforced each other, one cause that was not an idea, and one thing the arguments left out. Socrates is told the skill is Causation. The revised answer in the box is what goes to Canvas.',
          'Early finishers, optional: the Evidence Lab (Module 07), six cards from the Rhodes Colossus to Livingstone, or the BeInTheRoom, the Madagascar Vote, where students cast a deputy\'s vote on the July 1885 credits.'
        ],
        ask: 'Does your answer say how the idea worked, and on whom?',
        listenFor: 'Skill Builder: a bigger story that explains Ferry\'s words. Checkpoint 1: two groups and four ideologies with a name each. Checkpoint 2: a mechanism (persuaded whom, to do what), another cause, and what the arguments left out.'
      }
    },
    {
      phase: 'close', kind: 'frame-subtitle',
      title: 'Empire had to be sold at home.',
      subtitle: 'Next: those were the reasons people gave. How did states actually take and hold the land?',
      notes: {
        minutes: 2,
        keys: [
          'Back to the Rhodes Colossus, Punch, 1892',
          'The opening picture, now with its arguments',
          'The sentence answers objective A',
          'Hand off to 6.2: how they took the land'
        ],
        land: [
          'The picture returns to the Rhodes Colossus from the opening slide. Students can now name the arguments a British reader of Punch brought to it: race, nation and duty. Next topic: how states like Britain actually took the land under his feet.',
          'This sentence answers learning objective A: the ideologies contributed to imperialism by persuading the people an empire needed at home, and none of them asked the people it was about.',
          'Leave the 6.2 question open; do not answer it. Topic 6.2 asks how states used their power to take and hold territory.'
        ],
        ask: 'What is the one-sentence answer to Topic 6.1?',
        listenFor: 'Empire had to be sold at home: Social Darwinism, nationalism, the civilizing mission and conversion persuaded voters, parliaments, recruits and churchgoers, helping empire happen alongside other causes.'
      }
    }
  ]
};
