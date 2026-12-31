/*
 * Topic 7.4 canonical Teaching OS source.
 * CED: Fall 2026 p. 133 (scripts/lib/ced-source/unit-7.js). Learning
 * objective D (Economics Systems): explain how different governments
 * responded to economic crisis after 1900. Two Key Concepts:
 * KC-6.3.I.B: "Following World War I and the onset of the Great Depression,
 * governments began to take a more active role in economic life."
 * KC-6.3.I.A.i: "In the Soviet Union, the government controlled the national
 * economy through the Five Year Plans, often implementing repressive
 * policies, with negative repercussions for the population."
 * Reasoning process: Comparison. Suggested skill: 2.C, the significance of a
 * source's point of view, purpose, historical situation and audience, and how
 * these might limit its use. The optional illustrative examples (the New
 * Deal, the fascist corporatist economy, Brazil and Mexico) are all used,
 * because a comparison needs cases that differ.
 * Story: docs/TOPIC-7-4-STORY-DRAFT.md, approval delegated to the independent
 * reviewer loop (Jeff's standing rule of 2026-10-12). First & 10
 * "Governments Take Charge" is written from the same story, and this deck
 * retells it.
 * Spine: the war showed that governments could run an economy, and the
 * Depression made many people demand that they do more. Five governments
 * took charge, some of them before the crash.
 * They differed in what they controlled, who gained and who paid, and whether
 * anyone could say no. The Soviet government took control of everything,
 * starting a year before the crash, and millions paid with their lives.
 * Wall version: The market broke. Governments took charge. Ask who gained,
 * who paid, and who could say no.
 * Retelling slide: the finished growing chart (phase 'retell').
 *
 * Note-taking (Jeff, 2026-12-27): students grow one chart, a row at a time,
 * copying the highlighted words. It returns at 'chartus', 'chartitaly' and
 * 'chartlatin', and comes back full as the retelling slide.
 *
 * 2.C is modeled on Lázaro Cárdenas's radio address of 18 March 1938 (phases
 * 'cardenas' and 'limit'); the Skill Builder asks students to do it on
 * Stalin's speech of 19 November 1928, so the deck names that speech's date
 * and never works through its audience or purpose.
 *
 * Pictures (Jeff, 2026-12-27): no new pictures were made. Real photographs
 * and posters carry the evidence; three reconstructions already made for 7.3
 * and for combined lesson 7.4 + 7.5 set scenes, labeled by the renderer
 * exactly "Historical Reconstruction - AI Generated". Pictures and credits:
 * topic-7-4-presentation-assets.js.
 *
 * Class dates: none on the schedule yet. Required modules: 02 First & 10, 05
 * Skill Builder, 06 Checkpoint 1, 07 Evidence Lab and 10 Checkpoint 2; the
 * Primary Source (Roosevelt, 1933) and the BeInTheRoom (The Oil Expropriation
 * Order) are optional. When the schedule lists 7.4, its modules must match
 * outline.required and the Work Time pad.
 */
(function(){
/* The chart students keep. Each phase shows the rows so far; ==highlighted==
   words are the ones students copy. One source, so the chart on the retelling
   slide is the same chart they built. */
const COLUMNS = ['What went wrong', 'What it took charge of', 'Who gained, who paid', 'Who could say no'];
const ROWS = {
  us: { name: 'United States', cells: ['==The crash, closed banks, no jobs==', '==Jobs, farm prices, pensions==', '==Millions got work; farm and household workers left out of pensions==', '==Courts and voters==: two big programs blocked in court'] },
  italy: { name: 'Italy', cells: ['==Strikes after the war==; then ==big banks nearly failed==', '22 ==corporations==; ==the banks\' companies==', '==Owners kept many firms; workers\' pay cut==', '==No strikes, no other parties==; only the king'] },
  brazil: { name: 'Brazil', cells: ['==The price of coffee collapsed==', '==Coffee==, bought and burned; a ==minimum wage==', '==City workers gained; farm workers got little==', '==1937 to 1945: no congress, no parties==, no strikes'] },
  mexico: { name: 'Mexico', cells: ['Old trouble: ==land and oil in few hands==', '==44 million acres; foreign oil==, 1938', '==Villages got land; foreign companies lost their oil==', 'One ruling party, but ==he left after one term=='] },
  soviet: { name: 'Soviet Union', cells: ['==1928, before the crash==: ==poor, short of grain, afraid==', '==Nearly everything==: factories, farms, prices', '==Some workers trained as engineers; at least 5 million died in the famine==', '==No one, safely=='] }
};
const chart = (done, now, next) => ({
  rowLabel: 'Government',
  columns: COLUMNS,
  rows: done.map(k => ({ ...ROWS[k], state: 'done' }))
    .concat(now.map(k => ({ ...ROWS[k], state: 'now' })))
    .concat(next.map(k => ({ name: ROWS[k].name, state: 'next' })))
});

window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '7.4',
    minutes: 90,
    title: 'Economy in the Interwar Period',
    subtitle: 'The market broke. Governments took charge. Ask who gained, who paid, and who could say no.',
    essentialQuestion: 'Why would a government burn its own country\'s coffee?',
    apFocus: 'Comparison, with Sourcing and Situation 2.C',
    endTarget: 'Students can explain why governments took a more active role in economic life after World War I (the war showed they could; the Great Depression made people demand it). They can compare how the United States, Fascist Italy, Brazil, Mexico and the Soviet Union responded, using the same four questions for each: what went wrong, what the government took charge of, who gained and who paid, and who could say no. They can explain that the Soviet Five-Year Plans began in 1928, before the crash, controlled the national economy, used repression, and led to a famine that killed at least 5 million people. They can explain how a source\'s audience and purpose matter, and how they limit its use.'
  },

  priorities: {
    must: [
      'Two causes: the war showed governments could run an economy; the Depression made many people demand that they do more. Then check the dates: Italy\'s strike ban (1926) and the Soviet plan (1928) came before the crash.',
      'Compare with the same four questions every time: what went wrong, what it took charge of, who gained and who paid, who could say no.',
      'The Soviet plan began on 1 October 1928, a year before the crash. It was not an answer to the Depression.',
      'KC-6.3.I.A.i has three parts, control, repression and harm to the population. Teach the factories and the famine as one story.',
      'Model 2.C on Cárdenas: audience, purpose, situation, and then what those limit.'
    ],
    should: [
      'Say who each government left out: farm and household workers (US), workers without unions (Italy), farm workers (Brazil).',
      'Have students copy the highlighted words into their own chart, one row at a time.',
      'Correct the myths on the retelling slide: "the New Deal ended the Depression"; "the Five-Year Plan was an answer to the crash"; "corporatism meant rule by companies"; "Brazil ran its trains on coffee."'
    ],
    could: [
      'Point students who want more depth to the deep reading.',
      'Offer the Primary Source (Roosevelt\'s First Inaugural Address) or the BeInTheRoom, The Oil Expropriation Order, as early-finisher options.',
      'Leave 7.5\'s question open: most people in Africa, and many in Asia, lived under someone else\'s government. What happened when they asked for a say?'
    ]
  },

  outline: {
    required: ['02 First & 10', '05 Skill Builder', '06 Checkpoint 1', '07 Evidence Lab', '10 Checkpoint 2'],
    sections: [
      { label: 'I', title: 'A country burns its coffee', kc: 'Unit 7: Learning Objective D', points: [
        'Brazil, June 1931: the government burns coffee; about 78 million sacks by 1944',
        'Four questions for every government'
      ] },
      { label: 'II', title: 'How the world economy broke', kc: 'KC-6.3.I.B', points: [
        'The war as rehearsal: governments ran railways, prices and factories',
        'The loan circle: US loans, German reparations, Allied war debts',
        'A US downturn from August 1929, the crash in October, about 9,000 banks closed, trade down two-thirds in value'
      ] },
      { label: 'III', title: 'The New Deal', kc: 'KC-6.3.I.B', points: [
        'Jobs (CCC, WPA), farm prices (cotton plowed up), pensions (1935)',
        'Left out: farm and household workers; sharecroppers pushed off the land',
        'Courts and voters could say no'
      ] },
      { label: 'IV', title: 'The fascist corporatist economy', kc: 'KC-6.3.I.B', points: [
        'On paper: owners and workers in one body, 22 corporations (1934)',
        'In practice: strikes banned (1926), pay cut, owners still running many firms',
        'IRI, 1933: the state rescues the big banks and takes over the companies they owned'
      ] },
      { label: 'V', title: 'Governments the crowds cheered', kc: 'KC-6.3.I.B', points: [
        'Brazil: Vargas, coffee, a minimum wage, then dictatorship (1937)',
        'Mexico: Cárdenas, 44 million acres, oil on 18 March 1938',
        'Source it (2.C): who is Cárdenas talking to?'
      ] },
      { label: 'VI', title: 'The Five-Year Plans', kc: 'KC-6.3.I.A.i', points: [
        '1 October 1928, before the crash; fear and a shortage of grain',
        'A command economy: targets for everything',
        'Collective farms, 1.8 million deported, at least 5 million dead'
      ] },
      { label: 'VII', title: 'Who could say no?', kc: 'Unit 7: Learning Objective D', points: [
        'Courts, voters and workers in five countries',
        'Retell it: the finished chart'
      ] }
    ],
    wrap: {
      title: 'Put it together',
      columns: ['Took charge of', 'Who could say no'],
      rows: [
        { label: 'United States', cells: ['Jobs, farm prices, pensions', 'Courts and voters'] },
        { label: 'Italy', cells: ['Corporations; the companies the big banks had owned', 'No court or voter; the king, in 1943'] },
        { label: 'Brazil', cells: ['Coffee, wages, unions', '1937 to 1945: no congress, no parties'] },
        { label: 'Mexico', cells: ['Land and oil', 'One strong party, but one term only'] },
        { label: 'Soviet Union', cells: ['Nearly everything, from 1928', 'No one, safely'] }
      ]
    },
    vocabulary: [
      { term: 'Market', def: 'Buyers and sellers deciding prices and what gets made, without a government telling them.' },
      { term: 'Reparations', def: 'Payments a defeated country makes for war damage; Germany paid them after World War I.' },
      { term: 'Stock Market Crash', def: 'The sudden, very large fall in prices on the New York stock market in October 1929.' },
      { term: 'Tariffs', def: 'Taxes on goods from other countries.' },
      { term: 'Great Depression', def: 'The worst economic collapse of the 20th century, from 1929 through the 1930s.' },
      { term: 'New Deal', def: 'Franklin Roosevelt\'s program of government jobs, farm payments, pensions and new rules, from 1933.' },
      { term: 'Social Security', def: 'The US law of 1935 that set up old-age pensions; farm and household workers were left out at first.' },
      { term: 'Fascism', def: 'A way of ruling that puts the nation and its leader above the rights of any person.' },
      { term: 'Corporatism', def: 'Fascist Italy\'s plan to put owners and workers of each industry in one body, with the state in charge.' },
      { term: 'Minimum Wage', def: 'The lowest pay an employer is allowed to give.' },
      { term: 'Ejidos', def: 'In Mexico, land held by a village community.' },
      { term: 'Nationalization', def: 'A government taking over property for the nation, as Mexico did with foreign oil in 1938.' },
      { term: 'Five-Year Plan', def: 'A Soviet plan that set targets for what the whole economy had to make in five years; the first began in 1928.' },
      { term: 'Command Economy', def: 'An economy in which the government decides what is made, how much, and at what price.' },
      { term: 'Collectivization', def: 'Forcing peasants to give up their land and animals and join large farms controlled by the state.' },
      { term: 'Kulaks', def: 'The Soviet name for "rich" peasants, used for many who were not rich.' },
      { term: 'Famine', def: 'Mass hunger that kills large numbers of people.' }
    ],
    watch: [
      { myth: '"The Five-Year Plan was Stalin\'s answer to the Depression."', fix: 'It began on 1 October 1928. The crash came in October 1929.' },
      { myth: '"The New Deal ended the Great Depression."', fix: 'It brought help and changed what people expected of government. About 19 percent of workers were still without a regular job in 1938.' },
      { myth: '"Corporatism means companies ran Italy."', fix: 'A corporation here was an official body of owners and workers under the state, not a company. In practice owners did keep control of their firms.' },
      { myth: '"The famine was just a bad harvest."', fix: 'The state kept taking grain, and kept selling some abroad, while people starved. Government policy caused it.' },
      { myth: '"The crash caused the Depression by itself."', fix: 'The US economy was already shrinking in August 1929, before the crash. Closed banks, vanishing loans and shrinking trade turned a downturn into a depression.' },
      { myth: '"Brazil ran its trains on coffee."', fix: 'It tested coffee as fuel in 1932. Most of the destroyed coffee was simply burned.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the objective, the two Key Concepts, the myths.', students: 'Not projected.', slide: 1 },
    { id: 'beready', label: 'BeReady', range: '0-4', minutes: 4, teacher: 'Retrieve 7.3 and 7.1. Bridge: governments learned to run an economy.', students: 'Answer from memory.', slide: 2 },
    { id: 'question', label: 'The Question', range: '4-5', minutes: 1, teacher: 'A line for free coffee in Chicago; a government burning coffee in Brazil.', students: 'Guess why.', slide: 3 },
    { id: 'roadmap', label: 'Road Map', range: '5-6', minutes: 1, teacher: 'Read the seven headers.', students: 'Head a chart with five rows.', slide: 4 },
    { id: 'first10', label: 'First & 10', range: '6-19', minutes: 13, teacher: 'Read "Governments Take Charge" in class.', students: 'Read, answer three questions, rate confidence.', slide: 5 },
    { id: 'puzzle', label: 'I: The Puzzle', range: '19-21', minutes: 2, teacher: 'Time\'s words, then the four questions.', students: 'Copy the four chart headings.', slide: 6 },
    { id: 'rehearsal', label: 'II: How It Broke', range: '21-26', minutes: 5, teacher: 'The war as rehearsal, the loan circle, the crash.', students: 'Trace the circle, then break it.', slide: 8 },
    { id: 'newdeal', label: 'III: The New Deal', range: '26-31', minutes: 5, teacher: 'What it did, who it missed, who could stop it.', students: 'Row 1 of the chart.', slide: 11 },
    { id: 'poster', label: 'IV: Fascist Italy', range: '31-35', minutes: 4, teacher: 'The poster, then paper against practice.', students: 'Row 2 of the chart.', slide: 14 },
    { id: 'coffee', label: 'V: Brazil and Mexico', range: '35-46', minutes: 11, teacher: 'Coffee answered, Vargas, Cárdenas; model 2.C.', students: 'Source a speech; rows 3 and 4.', slide: 17 },
    { id: 'before', label: 'VI: The Five-Year Plans', range: '46-55', minutes: 9, teacher: 'The date, the fear, the control, the cost.', students: 'Explain why the date matters.', slide: 23 },
    { id: 'brakes', label: 'VII: Who Could Say No?', range: '55-62', minutes: 7, teacher: 'Compare the five, then hide the chart.', students: 'Finish row 5; retell from the chart.', slide: 28 },
    { id: 'worktime', label: 'Work Time', range: '62-88', minutes: 26, teacher: 'Launch four modules, then circulate.', students: 'Skill Builder, Checkpoint 1, Evidence Lab, Checkpoint 2.', slide: 30 },
    { id: 'close', label: 'Landing', range: '88-90', minutes: 2, teacher: 'One sentence, and the hand-off to 7.5.', students: 'Say the topic in one sentence.', slide: 31 }
  ],

  quickLaunch: [
    { label: 'Student Lesson 7.4', url: '../unit-7/lesson-7-4-interwar-economy.html' },
    { label: 'First & 10', url: '../unit-7/first-and-10-topic-7-4-interwar-economy-capture.html' },
    { label: 'BeInTheRoom: The Oil Expropriation Order', url: '../beintheroom/unit-7/the-oil-expropriation-order.html' },
    { label: 'Deep Reading', url: '../unit-7/deep-reading-topic-7-4-interwar-economy.html' }
  ],

  projection: { storageKey: 'behistorical-topic-7-4-slide', title: 'Topic 7.4 Presentation', file: 'present-topic-7-4.html' },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'The market broke. Governments took charge. Ask who gained, who paid, and who could say no.',
      subtitle: 'Comparison, with Sourcing and Situation 2.C. One learning objective, two Key Concepts: governments step in, and the Soviet Five-Year Plans.',
      notes: {
        minutes: 2,
        keys: ['Spine: they could, people demanded it, they took charge', 'LO D: how DIFFERENT governments responded', 'KC 1: after the war AND the Depression', 'KC 2: Five-Year Plans, repression, harm', 'The Soviet plan came BEFORE the crash', 'Model 2.C on Cárdenas; students do it on Stalin', 'Famine intent is 7.8\'s; Hitler is 7.6\'s'],
        land: [
          'CED p. 133. Learning objective D (Economics Systems): explain how different governments responded to economic crisis after 1900. KC-6.3.I.B: "Following World War I and the onset of the Great Depression, governments began to take a more active role in economic life." KC-6.3.I.A.i: "In the Soviet Union, the government controlled the national economy through the Five Year Plans, often implementing repressive policies, with negative repercussions for the population."',
          'The reasoning process is Comparison. Students compare by asking every government the same four questions, and their chart holds the answers. It grows by a row or two at a time and comes back whole as the retelling slide. The highlighted words are the ones to copy.',
          'Three things are easy to drop. "Following World War I": start with the war, not the crash. "In the Soviet Union" is its own Key Concept, and it is not a response to the crash; the plan began a year earlier. "Repressive policies, with negative repercussions": teach the factories and the famine as one story, because one paid for the other.',
          'The suggested skill is 2.C: how a source\'s point of view, purpose, situation and audience matter, and how they limit its use. The deck models it on Cárdenas\'s radio address of 18 March 1938. The Skill Builder asks students to do it on Stalin\'s speech of November 1928, so do not work through that speech here.',
          'The New Deal, Italy, Brazil and Mexico are optional examples in the CED. This lesson uses all of them because a comparison needs cases that differ.',
          'Bridge only: the war economies (7.3), Mexico\'s and Russia\'s revolutions (7.1), colonies and mandates (7.5), Germany and Hitler (7.6), and whether the famine was meant to destroy a people (7.8).',
          'The pictures: most are real photographs and posters from the time. Three are AI reconstructions, each labeled on the slide (a British munitions factory, 1917; people bringing gifts in Mexico City, 1938; a workers\' camp at Magnitogorsk, about 1931). They set a scene and are never evidence.'
        ],
        ask: 'What is the one sentence I want every student to leave with?',
        listenFor: 'The war showed governments could run an economy, and the Depression made many people demand that they do more. Five governments took charge, some of them before the crash, and they differed in what they controlled, who gained and paid, and whether anyone could say no.',
        avoid: 'Avoid "four answers to one crash." Italy\'s strike ban (1926) and the Soviet plan (1928) both came before it.'
      }
    },
    {
      phase: 'beready', kind: 'beready-recall', eyebrow: 'BeReady · No Notes',
      title: 'Pull the last topics back from memory.',
      template: {
        questions: [
          { label: 'Topic 7.3', text: 'Name two things governments took charge of to fight World War I.' },
          { label: 'Topic 7.1', text: 'What did Mexico\'s Constitution of 1917 say about land and oil?' },
          { label: 'Topic 7.1', text: 'Which party took power in Russia in 1917?' }
        ],
        turn: 'Governments learned in the war how to run a whole economy. After the war, and after the crash of 1929, **how would they use that power?**'
      },
      notes: {
        minutes: 4,
        keys: ['Fast answers, no reteaching', '7.3: railways, factories, food, prices, news', '7.1: the nation can take back land and oil', '7.1: the Bolsheviks (Communists)', 'Bridge: 7.3\'s hand-off'],
        land: [
          'No notes. Take fast answers and do not reteach.',
          'Accept: soldiers, munitions factories, railways, food and rationing, prices, money, news (7.3); the nation could break up large estates and owned what is under the ground (7.1, Article 27); the Bolsheviks, who became the Communist Party (7.1).',
          'Prompt 2 returns in section V, when Cárdenas uses that constitution. Prompt 3 returns in section VI.',
          'The bridge is 7.3\'s own hand-off question.'
        ],
        ask: 'If a government can run the factories in a war, why not in peacetime?',
        listenFor: 'Any reasoned answer. Some will say people would not accept it. That is the fourth question of the day: who could say no?',
        ap: 'Retrieval plus bridge: 7.3 showed what governments could do; 7.4 compares what they chose to do.'
      }
    },
    {
      phase: 'question', kind: 'frame-subtitle',
      title: 'Why would a government burn its own country\'s coffee?',
      subtitle: 'Chicago, 1931: men with no work line up for free soup and coffee. That same year, Brazil\'s government began to burn coffee by the ton.',
      notes: {
        minutes: 1,
        keys: ['A real photograph: Chicago, February 1931', 'Read the sign: free soup, coffee, doughnuts', 'June 1931: Brazil starts burning coffee', 'Take guesses; do not answer yet'],
        land: [
          'The photograph is real: unemployed men outside a soup kitchen in Chicago in February 1931. The kitchen was opened by the gangster Al Capone; mention it only if someone asks.',
          'Read the sign aloud: free soup, coffee and doughnuts for the unemployed. Then say the second half: in June of the same year, on the mudflats beside the port of Santos, Brazil\'s government began to burn coffee.',
          'Take guesses and keep them. Section V answers the question.'
        ],
        ask: 'What would have to go wrong in the world for both of these to happen in the same year?',
        listenFor: 'People with no money to buy, and growers with too much to sell. Something between them broke.'
      }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Today\'s Road Map',
      title: 'Where we are going today.',
      template: {
        question: 'Why would a government burn its own country\'s coffee?',
        stops: [
          { label: 'I', text: 'A country burns its coffee' },
          { label: 'II', text: 'How the world economy broke' },
          { label: 'III', text: 'The New Deal' },
          { label: 'IV', text: 'The fascist corporatist economy' },
          { label: 'V', text: 'Governments the crowds cheered' },
          { label: 'VI', text: 'The Five-Year Plans' },
          { label: 'VII', text: 'Who could say no?' }
        ],
        thenLabel: 'Then', then: 'Skill Builder · Checkpoint 1 · Evidence Lab · Checkpoint 2'
      },
      notes: {
        minutes: 1,
        keys: ['The whole day before the reading', 'I and II: the puzzle and the cause', 'III to VI: five governments', 'VII: the comparison', 'Same headers as the reading and your outline'],
        land: [
          'Read the seven headers aloud before the First & 10. Every story slide\'s eyebrow names its section (I to VII).',
          'Sections II to V are the first Key Concept (governments take a more active role). Section VI is the second (the Soviet Five-Year Plans). Section VII is the reasoning process: the comparison.',
          'Have students draw an empty chart with five rows now: United States, Italy, Brazil, Mexico, Soviet Union. The column headings come after the reading.'
        ],
        ask: 'Which of these five countries do you already know something about?',
        listenFor: 'Anything. Return to it when that row comes up.'
      }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10',
      title: 'Read for who took charge, and how.',
      subtitle: 'For each government, ask: what did it take charge of, and could anyone say no?',
      action: { label: 'Open First & 10', url: '../unit-7/first-and-10-topic-7-4-interwar-economy-capture.html' },
      notes: {
        minutes: 13,
        keys: ['Read "Governments Take Charge" in class', 'Five governments, four questions', 'Q1 Cause and Effect; Q2 Comparison; Q3 Sourcing', 'Answers reach Canvas via Gather'],
        land: [
          'Students read "Governments Take Charge" in class. The slides that follow retell it with evidence, so they are retrieval, not a first telling.',
          'Circulate for students who are listing facts country by country. Point them back to the four questions in the first callout.',
          'Question 01 asks for both causes, the war and the Depression. Question 02 compares two governments. Question 03 uses the date of Stalin\'s words to show the Five-Year Plan was not an answer to the crash. The answers reach Canvas through Gather All My Work.'
        ],
        ask: 'Which government surprised you, and why?',
        listenFor: 'A specific detail from the reading, not only the name of a country.'
      }
    },
    {
      phase: 'puzzle', kind: 'source-quote', eyebrow: 'I · A Country Burns Its Coffee', kc: 'Unit 7: Learning Objective D',
      title: 'Coffee smoke, 1933',
      footer: 'By 1944 Brazil had destroyed about **78 million sacks**, about as much as the whole world drank in three years.',
      template: {
        quote: 'Day after day, month after month, clouds of oily, aromatic smoke billow up from the dumps on which Brazil\'s Government continues to burn coffee in a frantic effort to support its price.',
        attribution: { author: 'Time magazine', work: 'United States', year: '13 March 1933' },
        notice: '"**Support its price**" means keep the price from falling. How could smoke do that?'
      },
      notes: {
        minutes: 1,
        keys: ['Time magazine\'s own words, 1933', '"Support its price": keep it from falling', '78 million sacks, 1931 to 1944', 'About three years of world coffee', 'Coffee: about 70% of Brazil\'s export money'],
        land: [
          'Read it aloud. These are the magazine\'s own words. "Aromatic" means it smelled strongly; "support its price" means keep the price from falling.',
          'Give the size: about 78 million sacks destroyed between 1931 and 1944, most of it burned. A sack held about 60 kilograms, 132 pounds. That is about what the whole world drank in three years.',
          'Coffee earned Brazil about 70 percent of its export money in the late 1920s. The government was burning the thing the country lived on.',
          'If a student has heard that Brazil ran trains on coffee: it tested coffee as fuel in 1932. Most of the destroyed coffee was simply burned.'
        ],
        ask: 'Which words tell you why the government is doing this?',
        listenFor: '"To support its price." They may not see yet how burning does that. Leave it open.'
      }
    },
    {
      phase: 'fourquestions', kind: 'branch-tree', eyebrow: 'I · A Country Burns Its Coffee · Your Chart', kc: 'Unit 7: Learning Objective D',
      title: 'Ask every government the same four questions.',
      footer: 'These are the **four columns** of your chart. Five governments, one row each.',
      template: {
        claimLabel: 'To compare',
        claim: 'You can only compare when you ask **the same questions** each time.',
        branches: [
          { tag: '1', label: 'What went wrong?', note: 'Each country\'s own trouble, and **when** it started' },
          { tag: '2', label: 'What did it take charge of?', note: 'Jobs, prices, land, oil, or everything' },
          { tag: '3', label: 'Who gained, who paid?', note: 'Look for the people who were **left out**' },
          { tag: '4', label: 'Who could say no?', note: 'Courts, voters, workers, or no one' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['Students copy four column headings', 'Same question, different answers = comparison', 'Question 4 is the one to watch', 'Five rows to fill'],
        land: [
          'Students write the four headings across the top of the chart they drew: what went wrong, what it took charge of, who gained and who paid, who could say no.',
          'Say why: a list of facts about five countries is not a comparison. The same question asked of two countries is.',
          'The fourth question is the one that separates these governments most. Watch it all day.'
        ],
        ask: 'Who can say no to a government in the United States today?',
        listenFor: 'Courts, voters, Congress, newspapers, people who protest. Keep the list for section VII.',
        ap: 'Comparison: one category, two or more cases, and a reason for the difference.'
      }
    },
    {
      phase: 'rehearsal', kind: 'story-scene', eyebrow: 'II · How the World Economy Broke · The Rehearsal', kc: 'KC-6.3.I.B',
      title: 'The war showed what a government could do.',
      footer: 'People had **seen** a government run an economy. They would remember it.',
      template: {
        side: 'left', caption: 'A British munitions factory, 1917',
        steps: [
          { label: '1914 to 1918', text: 'Governments run **railways**, set **prices** and tell factories what to make.' },
          { label: '1917 to 1920', text: 'The United States government runs the country\'s **railroads**.' },
          { label: 'After the war', text: 'Most controls come off. Prices and jobs go back to **the market**.' },
          { label: 'Remember', key: true, text: 'The first cause: the war proved a government **could** do it.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['An AI reconstruction made for 7.3, labeled', 'First cause: "Following World War I"', 'US railroads: end of 1917 to March 1920', 'Most controls gone within a few years', 'Some New Deal agencies copied wartime ones'],
        land: [
          'The picture is an AI reconstruction, labeled on the slide: a British munitions factory in 1917, from Topic 7.3. It is a scene, not evidence.',
          'This is the first half of the Key Concept, "following World War I." In the war, governments ran railways, set prices and decided what factories made. The United States government ran the railroads from the end of 1917 until 1 March 1920.',
          'Most of these controls were taken off within a few years. But the people who ran them remembered. In 1933 some New Deal agencies were copied from wartime ones.'
        ],
        ask: 'Why start this topic in 1914 and not in 1929?',
        listenFor: 'Because the war is where governments learned to run an economy. The Key Concept names the war first.'
      }
    },
    {
      phase: 'circle', kind: 'feedback-loop', eyebrow: 'II · How the World Economy Broke · The Loan Circle', kc: 'KC-6.3.I.B',
      title: 'After the war, the money moved in a circle.',
      footer: 'By **1928** the loans were already slowing. What happens to a circle when one part stops?',
      template: {
        centerLabel: 'The circle',
        center: 'It all ran on **American loans**.',
        nodes: [
          { tag: 'United States', name: 'Banks lend', text: 'American banks lend money to Germany', key: true },
          { tag: 'Germany', name: 'Reparations', text: 'Germany pays Britain and France for war damage' },
          { tag: 'Britain, France', name: 'War debts', text: 'They pay back what they borrowed from the United States in the war' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Trace it with a finger, twice', 'Loans, reparations, war debts, back again', 'It ran on American loans', 'Loans slowing by 1928', 'Then ask: what if one part stops?'],
        land: [
          'Trace the circle twice. American banks lent to Germany. Germany paid reparations, payments for war damage, to Britain and France. Britain and France used that money to pay back what they had borrowed from the United States during the war.',
          'The circle worked as long as American banks kept lending. By 1928 the loans were already slowing, a year before the crash.',
          'Have a student stand in for each country and pass a paper around the circle. Then have the American bank stop.'
        ],
        ask: 'If American banks stop lending, who gets hurt first? Who is next?',
        listenFor: 'Germany first, then Britain and France, then the United States, which is not paid back. A problem in one place became a problem everywhere.'
      }
    },
    {
      phase: 'crash', kind: 'cause-chain', eyebrow: 'II · How the World Economy Broke · The Crash', kc: 'KC-6.3.I.B',
      title: 'How a downturn became a depression.',
      footer: 'People wanted someone to **act**. The government was the one thing big enough to try.',
      template: {
        steps: [
          { label: '1929', text: 'The US economy starts to shrink in **August**. In October the **stock market** crashes' },
          { label: 'Banks close', text: 'About **9,000** American banks, 1930 to 1933. Many families lose **savings**' },
          { label: 'Trade shrinks', text: 'Countries raise **tariffs**. World trade falls by about two-thirds in value' },
          { label: 'Prices fall', text: 'Brazil\'s coffee: about **22 cents** a pound in 1929, under **9** in 1931' },
          { label: 'No work', key: true, text: '**1 in 4** US workers, 1933. About **6 million** Germans, early 1932' }
        ],
        links: ['then', 'and', 'and', 'so']
      },
      notes: {
        minutes: 2,
        keys: ['Second cause: "the onset of the Great Depression"', 'US downturn: August 1929, before the crash', 'About 9,000 US banks closed, some for a time', 'Trade: two-thirds in VALUE', 'Coffee: 22 cents to under 9', 'Tariffs hurt trade; did not start it'],
        land: [
          'This is the second half of the Key Concept, "the onset of the Great Depression." Walk the chain. The United States economy was already shrinking when stocks crashed: the Federal Reserve\'s history dates the downturn to August 1929. The crash made it worse, and then closed banks, vanishing loans and shrinking trade turned it into the worst economic collapse of the century.',
          'The 9,000 counts every bank that closed its doors because of money trouble. Some opened again later. Many families lost savings, but not every family lost everything.',
          'Tariffs are taxes on goods from abroad. The United States raised its tariffs in 1930 and other countries raised theirs. Most historians think this helped shrink trade; they disagree about how much the American tariff deepened the slump. It did not start the Depression.',
          'Say "in value" about trade. Prices were falling too, so the amount of goods fell by less.',
          'Point to the coffee price, and get the order right. Brazil already had far more coffee than it could sell, and the price was falling before the Wall Street crash: Time reported a plunge in New York coffee prices on 21 October 1929. The Depression then made it much harder to sell the extra coffee or borrow money to hold it back.'
        ],
        ask: 'Brazil already had too much coffee. How did the Depression make that worse?',
        listenFor: 'Buyers had less money and loans dried up, so Brazil could not sell the extra coffee or pay to keep storing it, and the price kept falling.',
        avoid: 'Avoid "the crash caused the Great Depression." Say the economy was already shrinking, and the crash made it worse.'
      }
    },
    {
      phase: 'newdeal', kind: 'story-scene', eyebrow: 'III · The New Deal', kc: 'KC-6.3.I.B',
      title: 'The United States: jobs, prices, pensions.',
      footer: 'Paying farmers to destroy a crop: where did you see **that idea** earlier in this lesson?',
      template: {
        caption: 'Social Security is signed, 14 August 1935',
        steps: [
          { label: '1933', text: 'Franklin Roosevelt begins the **New Deal**.' },
          { label: 'Jobs', text: 'Government work for **millions**: planting trees, building roads and schools.' },
          { label: 'Prices', text: 'Cotton farmers are paid to **plow up** about 10 million acres.' },
          { label: '1935', key: true, text: '**Social Security**: pensions for old age.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['A real photograph: 14 August 1935', 'CCC: 2.5 million men, 3 billion trees', 'WPA: 8.5 million people over eight years', '1933: 10 million acres of cotton plowed up', 'Brazil was not alone in destroying crops', '1935: Social Security; the right to a union'],
        land: [
          'The photograph is real: Franklin Roosevelt signs the Social Security Act on 14 August 1935. The woman behind him is Frances Perkins, his Secretary of Labor.',
          'Jobs: the Civilian Conservation Corps took on more than 2.5 million young men, who planted about three billion trees. The Works Progress Administration gave work to about 8.5 million people in all between 1935 and 1943.',
          'Prices: in 1933 the government paid farmers to plow up about 10 million acres of growing cotton, and it bought and killed about 6 million young pigs. Stop here and connect it: this is the same idea as burning coffee. Less for sale, so the price should rise.',
          'Safety: the Wagner Act (1935) protected many workers\' right to join a union and to strike, and Social Security set up old-age pensions.',
          'Roosevelt said putting people to work should be treated "as we would treat the emergency of a war." That is the first cause and the second in one sentence.'
        ],
        ask: 'Why would a government pay farmers to destroy cotton?',
        listenFor: 'With less cotton for sale, the price goes up and farmers earn more. It is the same reason as the coffee.'
      }
    },
    {
      phase: 'leftout', kind: 'split-mirror', eyebrow: 'III · The New Deal · Who Gained, Who Paid', kc: 'KC-6.3.I.B',
      title: 'Help for millions, but not for everyone.',
      footer: '**Who could say no?** The Supreme Court blocked two of its biggest programs.',
      template: {
        left: { name: 'Who gained' }, right: { name: 'Who paid' },
        rows: [
          { label: 'Farms', left: '**Landowners**: checks for growing less', right: '**Sharecroppers**, Black and white: many pushed off the land' },
          { label: 'Pensions', left: 'Workers in **shops and factories**', right: '**Farm and household workers**, left out at first' },
          { label: 'Jobs', left: '**Millions** hired by the government', right: 'In 1938, about **19 percent** still without a regular job' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Read across each row', 'Sharecroppers: farmed someone else\'s land for a share', 'About two-thirds of Black workers left out at first', '1938: about 19 percent without a regular job', 'Court said no; voters could have'],
        land: [
          'Read each row across. Sharecroppers farmed someone else\'s land and paid with a share of the crop. When landowners were paid to grow less, many sharecroppers, Black and white, were pushed off the land.',
          'Social Security at first left out farm workers and household workers. That shut out about 65 percent of Black workers and 27 percent of white workers. Historians disagree about why Congress did it, so say what it did.',
          'The New Deal did not end the Depression. About 19 percent of workers were without a regular job in 1938. (That figure counts people in government relief jobs as unemployed. Counting them as employed gives about 12.5 percent.)',
          'The footer is the fourth question. The Supreme Court struck down the codes for industry made under the National Industrial Recovery Act (27 May 1935) and the farm payments of the Agricultural Adjustment Act (6 January 1936). Say "blocked two programs": other parts of the 1933 industry law, such as public works, went on. Voters could have removed Roosevelt in 1936; he won 523 electoral votes to 8. Many Black citizens in the South were kept from voting at all.'
        ],
        ask: 'Who in this country could tell the president no?',
        listenFor: 'The Supreme Court did, twice. Voters could have, and chose to keep him.',
        avoid: 'Avoid "the New Deal ended the Depression."'
      }
    },
    {
      phase: 'chartus', kind: 'growing-chart', eyebrow: 'III · The New Deal · Your Chart, Row 1', kc: 'Unit 7: Learning Objective D',
      title: 'Row 1: copy the highlighted words.',
      template: chart([], ['us'], ['italy', 'brazil', 'mexico', 'soviet']),
      notes: {
        minutes: 1,
        keys: ['Students copy highlighted words only', 'One row, four questions', 'Leave the other rows empty', 'Same chart all day'],
        land: [
          'Students fill in row 1. The highlighted words are enough: each one names the people and what happened to them.',
          'The chart comes back after Italy, after Mexico, and at the end. It is their notes for the day.'
        ],
        ask: 'Cover the last column. What would you put there?',
        listenFor: 'Courts and voters, with the example: two programs blocked in court.',
        ap: 'A comparison needs the same categories for every case. The columns are the categories.'
      }
    },
    {
      phase: 'poster', kind: 'story-scene', eyebrow: 'IV · The Fascist Corporatist Economy', kc: 'KC-6.3.I.B',
      title: 'How Italy\'s government drew its economy.',
      footer: 'A corporation here is **not a company**. Who is in charge of an eagle?',
      template: {
        side: 'left', caption: 'Italian poster, 1930s · The Wolfsonian · Public domain',
        steps: [
          { label: 'Since 1922', text: 'After a wave of strikes, **Mussolini** and his Fascists take power.' },
          { label: 'Fascism', text: 'The nation and its **leader** come above any person\'s rights.' },
          { label: 'The plan', key: true, text: 'Owners and workers of each industry join one **corporation**, with the state in charge.' },
          { label: 'The poster', text: 'It lists all **22 corporations** inside one eagle.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['A real poster, probably printed 1934 or later', 'Shows how the government wanted to be seen', 'Fascism: nation and leader above everyone', 'Mussolini in power since 1922', 'A corporation here is not a company'],
        land: [
          'The poster is real, printed as Fascist propaganda. The museum that holds it dates it 1931, but it lists 22 corporations, and those were set up in 1934, so it was probably printed then or later. Its title means "the corporate order of the Fascist State." It is a source about what the regime wanted people to believe, not proof of how the economy worked.',
          'Fascism puts the nation and its leader above the rights of any person. In 1919 and 1920 there were thousands of strikes, and workers took over factories; the Fascists said they would end that fight. Mussolini and his party had been in power since 1922, before the crash, and by the end of 1926 every other party was banned.',
          'Define the word: a corporation here is an official body that joins the owners and the workers of one industry, with the state in charge. It is not a company.'
        ],
        ask: 'What does it say about a worker to draw them as one feather on an eagle?',
        listenFor: 'The worker is a small part of something bigger, and the head decides where it goes.'
      }
    },
    {
      phase: 'paper', kind: 'promise-check', eyebrow: 'IV · The Fascist Corporatist Economy · Paper and Practice', kc: 'KC-6.3.I.B',
      title: 'On paper, everyone had a seat.',
      template: {
        promise: { label: 'The plan', text: 'Owners and workers of each industry, side by side in one corporation, with the state in charge and no more strikes.', who: 'The Fascist government\'s plan', when: '1926 to 1934' },
        rows: [
          { item: 'Workers have a voice', result: 'broken', text: 'Strikes and free unions **banned in 1926**. Pay cut by order in **1927, 1930 and 1934**.' },
          { item: 'Owners and workers decide together', result: 'broken', text: 'The 22 corporations of **1934** had little real power. **Owners** still ran their companies.' },
          { item: 'The state is in charge', result: 'partly', text: 'From **1933** a state company, **IRI**, rescues the big banks and takes over the companies they owned. By the late 1930s the state controls about **four-fifths** of shipbuilding.' }
        ],
        verdict: { label: 'Who could say no?', text: 'No court or election could stop Mussolini. The **king** could, and did not until **1943**.' }
      },
      notes: {
        minutes: 2,
        keys: ['The plan is summarized, not quoted', '1926: strikes and free unions banned', 'Owners stayed in control', '1933: IRI, because the big banks nearly failed', 'By late 1930s: shipbuilding, nearly half of steel', 'The king dismissed him in July 1943'],
        land: [
          'Check the plan against what happened, a row at a time. Workers had a seat, but no union of their own and no right to strike, so nothing to bargain with. Their pay was cut in 1927, 1930 and 1934. (Prices were falling too, so say "pay was cut," not "everyone got poorer.")',
          'Owners stayed in control of their companies, and big business came out ahead. Historians argue about how much the corporations did; few think they ran the economy.',
          'The Depression pushed the state in further. Italy\'s biggest banks owned large parts of industry. When they came close to failure, the government rescued them, and they stayed open. It created IRI (the Institute for Industrial Reconstruction) in January 1933 to take over the companies they had owned. By the late 1930s the state controlled about four-fifths of shipbuilding and nearly half of steelmaking.',
          'The fourth question: the king had the legal power to dismiss Mussolini, and used it in July 1943, during World War II.'
        ],
        ask: 'If workers had a seat at the table, why did their pay keep getting cut?',
        listenFor: 'They could not strike or choose their own union, so they had no way to refuse.',
        avoid: 'Avoid "corporation" as "company."'
      }
    },
    {
      phase: 'chartitaly', kind: 'growing-chart', eyebrow: 'IV · The Fascist Corporatist Economy · Your Chart, Row 2', kc: 'Unit 7: Learning Objective D',
      title: 'Row 2: now you can compare.',
      template: chart(['us'], ['italy'], ['brazil', 'mexico', 'soviet']),
      notes: {
        minutes: 1,
        keys: ['Fill row 2', 'Then read DOWN one column', 'Similar: a banking crisis, and the state steps in', 'Different: who could say no'],
        land: [
          'Students fill row 2, then read down the last column. In the United States a court blocked two big programs. Italy still had courts, but they could not stop Mussolini.',
          'Give them the similarity too: both governments stepped into a banking crisis. In the United States thousands of banks closed. In Italy the state rescued the biggest banks and took over the companies they owned.'
        ],
        ask: 'Read down one column. Say one thing that is the same or different.',
        listenFor: 'A sentence with both countries in it, about the same question.'
      }
    },
    {
      phase: 'coffee', kind: 'story-steps', eyebrow: 'V · Governments the Crowds Cheered · The Coffee, Answered', kc: 'KC-6.3.I.B',
      title: 'Less coffee for sale should mean a higher price.',
      footer: 'It may have **slowed the fall**. It did not bring the old price back.',
      template: {
        steps: [
          { label: 'Too much', text: 'Brazil has far more coffee than anyone will buy, and the price collapses.' },
          { label: 'Buy it', text: 'The government buys the extra coffee, at first mostly with a **new tax** on coffee sold abroad.' },
          { label: 'Burn it', key: true, text: 'It destroys the coffee, so **less is for sale**.' },
          { label: 'The catch', text: 'Growers in **Colombia** and other countries sell more.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Return to the opening guesses', 'Brazil had bought up coffee since 1906', 'Less for sale, price should rise', 'Same idea as US cotton, 1933', 'Paid for by a tax on exported coffee', 'Slowed the fall at best', 'Rivals sold more'],
        land: [
          'Go back to the guesses from the opening slide. Now walk the reasoning. When there is less of something for sale and people still want it, the price goes up.',
          'This was not a new idea in 1931. Governments in Brazil had bought up extra coffee to hold its price, off and on, since 1906. By 1929 there was too much to hold back, and the price was falling before Wall Street crashed. The Depression made it worse.',
          'At first the money came mostly from a new tax on coffee sold abroad; from 1933 the government relied more on credit. Historians disagree about who really paid the tax: the growers, or coffee buyers in other countries.',
          'Did it work? Time magazine wrote in 1933 that the results "barely" let Brazil\'s leaders say that it had prevented a bigger fall. The price did not come back in the 1930s, and other growers, Colombia above all, sold more. Economists still argue over how much the policy helped Brazil\'s economy as a whole.',
          'Connect it to the United States: the cotton plowed up in 1933 was the same idea.'
        ],
        ask: 'So why would a government burn its own country\'s coffee?',
        listenFor: 'To make coffee scarcer so its price would stop falling, because the country lived on coffee money.'
      }
    },
    {
      phase: 'vargas', kind: 'cine-banner', eyebrow: 'V · Governments the Crowds Cheered · Brazil', kc: 'KC-6.3.I.B',
      title: 'Getúlio Vargas gave, and took.',
      footer: 'Farm workers, the people who **grew the coffee**, got very little.',
      template: {
        left: { name: 'What he gave' }, right: { name: 'What he took' },
        rows: [
          { label: 'Workers', left: 'Labor laws, and in 1940 a **minimum wage**', right: 'The right to **strike**' },
          { label: 'Unions', left: 'Official unions the government approved', right: 'Any union **free** of the state' },
          { label: 'Voters', left: 'The vote for **women**, 1932', right: '**1937 to 1945**: no elections, no congress, no parties' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['A real photograph: Volta Redonda, 1940s', '1930: armed revolt', 'Popular, and in control', 'Minimum wage: 1 May 1940', '1937: dictator', 'Farm workers left out'],
        land: [
          'The photograph is real: the national steelworks at Volta Redonda being built in the 1940s. It belongs to the end of Vargas\'s rule, after the years between the wars; the government founded the company in 1941.',
          'Getúlio Vargas took power in an armed revolt in 1930, as coffee prices fell. An assembly elected him president in 1934. In November 1937 he closed congress, banned political parties and ruled as a dictator until 1945.',
          'He was truly popular with many city workers. He gave them labor laws and, on 1 May 1940, a minimum wage. The trade was control: the state ran the unions and strikes became illegal.',
          'The CED calls Brazil and Mexico "governments with strong popular support." Popular does not mean free. Both halves of this slide are true at once.'
        ],
        ask: 'Can a government be popular and still take away the power to say no?',
        listenFor: 'Yes. Vargas gave workers something real and took away their free unions and strikes.'
      }
    },
    {
      phase: 'mexico', kind: 'cine-lower', eyebrow: 'V · Governments the Crowds Cheered · Mexico', kc: 'KC-6.3.I.B',
      title: 'Mexico: an old promise, kept at last.',
      footer: '',
      template: {
        beats: [
          { label: '1917', text: 'The constitution says the nation can take back **land and oil**.' },
          { label: '1934 to 1940', text: '**Lázaro Cárdenas** gives out about **44 million acres**, mostly to villages.' },
          { label: '18 March 1938', key: true, text: 'He takes over the property of **foreign oil companies**.' },
          { label: 'April 1938', text: 'Women line up to give **jewelry and chickens** to help pay.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['An AI reconstruction, labeled: April 1938', 'BeReady question 2 comes back', '44 million acres; ejidos', 'Far more than all earlier presidents together', 'Oil: companies defied the Supreme Court', 'Nationalization; Mexico later paid'],
        land: [
          'The picture is an AI reconstruction, labeled on the slide: people bringing gifts to the Palace of Fine Arts in Mexico City in April 1938 to help pay the oil companies. It is a scene, not evidence. The gifts did not pay the debt; they showed how many people stood behind the decision.',
          'Bring back the second BeReady question. The Constitution of 1917 said the nation could divide large estates and owned what is under the ground. Cárdenas, president from 1934 to 1940, used it.',
          'Land: almost 18 million hectares, about 44 million acres, far more than all the presidents before him together. Most of it became ejidos, land held by a village community.',
          'Oil: in 1938 foreign companies refused to obey a Supreme Court ruling about workers\' pay and how the work was run. On 18 March the government took over their property. That is nationalization. Mexico later paid them. Say "foreign oil companies," not "all the oil companies."',
          'He also brought workers\' and farmers\' groups into the ruling party, which tied them to the government. But when his term ended in 1940, he left.'
        ],
        ask: 'How was Mexico\'s trouble different from the crash?',
        listenFor: 'It was older: land and oil in a few hands, from before the revolution. The constitution already allowed the fix.'
      }
    },
    {
      phase: 'cardenas', kind: 'source-hipp', eyebrow: 'V · Governments the Crowds Cheered · Source It', kc: 'KC-6.3.I.B',
      title: 'Who is he talking to?',
      template: {
        quote: 'In how many of the villages bordering on the oil fields is there a hospital, or school ...? ... I ask the entire Nation for moral and material support ...',
        attribution: { author: 'Lázaro Cárdenas', work: 'radio address', year: '18 March 1938' },
        situation: 'The oil companies have refused to obey the Supreme Court. He has just decided to take over their property.',
        audience: '**The whole nation**, by radio. He needs ordinary people behind him against rich companies.',
        purpose: 'To win **support**, and money, for a decision already made.',
        pov: 'The **president** who made the decision, defending it.'
      },
      notes: {
        minutes: 3,
        keys: ['Model 2.C out loud', 'Audience first: the whole nation', 'Why a question? It brings listeners in', 'Purpose: support, moral and material', 'Then ask what that limits (next slide)'],
        land: [
          'This is the skill, 2.C: explain how a source\'s audience, purpose, situation and point of view matter. Model it aloud. The words are from the official English translation the Mexican government published in 1940; the dots mark words left out.',
          'Start with the audience. He is on the radio, talking to the whole nation. That explains his words: he asks about hospitals and schools (and, in the full speech, clean water) so that listeners will ask how much of the oil money ever reached the villages near the wells.',
          'Then the purpose: he says it himself, "I ask the entire Nation for moral and material support." "Moral" support means people standing behind him; "material" means money and goods.',
          'Now say why it matters: a president who needs the crowd is telling you that the crowd has some power. Compare that with a leader who speaks only to party officials.',
          'Do not do the Skill Builder\'s source for them. It is Stalin\'s speech of November 1928, to a very different audience.'
        ],
        ask: 'Why does he ask a question instead of just making a statement?',
        listenFor: 'It makes listeners ask how much of the oil money reached the villages, and that pulls them to his side.',
        ap: '2.C is not only naming the audience. It is explaining why the audience matters.'
      }
    },
    {
      phase: 'limit', kind: 'sentence-frame', eyebrow: 'V · Governments the Crowds Cheered · What It Cannot Tell You', kc: 'KC-6.3.I.B',
      title: 'Audience and purpose are also limits.',
      footer: 'You will write this sentence about a different leader in the **Skill Builder**.',
      template: {
        frame: 'Because {{who is speaking}} was trying to {{purpose}}, this source is useful for showing {{what it shows well}}, but it cannot show {{what it leaves out}}.',
        exampleLabel: 'Filled in',
        example: 'Because **Cárdenas** was trying to **win the nation\'s support**, this source is useful for showing **why he said the oil should be taken**, but it cannot show **what the companies would have answered**.'
      },
      notes: {
        minutes: 1,
        keys: ['2.C\'s second half: limits', 'A limit is not "it\'s biased"', 'Name what is missing', 'Students reuse this frame'],
        land: [
          'The second half of 2.C: how these features "might limit the use(s) of a source." A limit is not "it is biased, so throw it out." It is a specific thing this source cannot tell you.',
          'Read the filled-in sentence, then ask for a second limit. For example, it cannot show whether every listener agreed with him.'
        ],
        ask: 'What else can this speech not show?',
        listenFor: 'Whether his facts about the villages were true everywhere; what the companies said; how people felt who disagreed.',
        avoid: 'Avoid "it\'s biased" as a finished answer.'
      }
    },
    {
      phase: 'chartlatin', kind: 'growing-chart', eyebrow: 'V · Governments the Crowds Cheered · Your Chart, Rows 3 and 4', kc: 'Unit 7: Learning Objective D',
      title: 'Rows 3 and 4: both popular, not the same.',
      template: chart(['us', 'italy'], ['brazil', 'mexico'], ['soviet']),
      notes: {
        minutes: 2,
        keys: ['Fill rows 3 and 4', 'Similar: crowds, workers\' laws or land', 'Different: 1937 and 1940', 'Four rows in, one to go'],
        land: [
          'Students fill rows 3 and 4. Then compare the pair the CED puts together, Brazil and Mexico. Both had strong popular support, and both tied workers\' groups to the government.',
          'The difference is in the last column. Vargas closed congress and stayed. Cárdenas left when his term ended.'
        ],
        ask: 'Brazil and Mexico: one thing the same, one thing different?',
        listenFor: 'Same: popular, and gave workers or farmers something real. Different: Vargas became a dictator in 1937; Cárdenas left in 1940.'
      }
    },
    {
      phase: 'before', kind: 'timeline-spans', eyebrow: 'VI · The Five-Year Plans · Check the Date', kc: 'KC-6.3.I.A.i',
      title: 'Which came first?',
      footer: 'A plan that starts in **1928** cannot be an answer to a crash in **1929**.',
      template: {
        range: [1925, 1945], tick: 5,
        spans: [
          { name: 'Soviet plans', note: 'The first three plans', start: 1928, end: 1941 },
          { name: 'Depression', note: 'Crash: October 1929', start: 1929, end: 1939 },
          { name: 'New Deal', note: 'United States', start: 1933, end: 1939 },
          { name: 'Cárdenas', note: 'Mexico', start: 1934, end: 1940 },
          { name: 'Coffee burned', note: 'Brazil', start: 1931, end: 1944 }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['Read the start of each bar', '1 October 1928 comes first', 'Not an answer to the crash', 'First & 10 question 03'],
        land: [
          'Have students read where each bar starts. The first Five-Year Plan is officially counted from 1 October 1928, a full year before the New York crash. The Party approved the finished plan in April 1929, still months before the crash.',
          'So the Soviet government was answering something else. The next slide shows what.',
          'The bars are drawn to the nearest year. The bar stops in 1941 because the German invasion cut short the third Five-Year Plan; a fourth followed in 1946. The New Deal has no official end; most historians stop it about 1938 or 1939.'
        ],
        ask: 'Which of these could NOT be a response to the crash?',
        listenFor: 'The Five-Year Plans, because they started first.',
        avoid: 'Avoid "Stalin\'s answer to the Depression."'
      }
    },
    {
      phase: 'fear', kind: 'story-scene', eyebrow: 'VI · The Five-Year Plans · What They Feared', kc: 'KC-6.3.I.A.i',
      title: 'If not the crash, then what?',
      footer: 'The poster\'s big words: **"Strengthen the defense of the USSR!"**',
      template: {
        side: 'left', caption: 'Soviet poster, 1930 · Public domain',
        steps: [
          { label: 'Poor', text: 'A country of farmers, with **cities short of grain** in 1928.' },
          { label: 'Alone', text: 'The only large **Communist** state, among richer capitalist countries.' },
          { label: 'Afraid', key: true, text: 'Its leaders say: catch up fast, or be **crushed**.' },
          { label: 'The poster', text: 'A **crocodile** made of tanks, a cannon and a frog close in on a red factory.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['A real Soviet poster, 1930', 'Swastikas on the crocodile: name them first', 'The monsters: enemies from abroad', 'Poor, farming country among rich ones', 'Cities short of grain in 1928', 'Do not work through Stalin\'s 1928 speech'],
        land: [
          'The poster is real, printed in 1930. The flag says "The Five-Year Plan in four years"; the words at the bottom say "Strengthen the defense of the USSR!" The monsters stand for enemies the government warned about: the crocodile built of tanks and marked with swastikas is the fascists, the cannon labeled "crusade" in a priest\'s cloth is the Church, and the frog whose tongue says "slander" is the Social Democrats, socialist parties in other countries that opposed the Communists.',
          'The crocodile wears swastikas. Say so before a student does: the Soviet artist put them there to mark an enemy. Hitler was not yet in power in 1930; Topic 7.6 tells that story.',
          'What went wrong in the Soviet Union was not the crash. It was a poor country of farmers, ruled by a Communist government, among richer capitalist countries. Its leaders believed they would be crushed if they did not catch up. And in 1928 its cities were short of grain.',
          'The poster is propaganda. It shows what the government wanted people to fear. The Skill Builder gives students Stalin\'s own words from November 1928, so leave that speech for them.'
        ],
        ask: 'What does this poster say the factories are for?',
        listenFor: 'Defense. The red factory protects the country from the monsters.'
      }
    },
    {
      phase: 'command', kind: 'state-levers', eyebrow: 'VI · The Five-Year Plans · A Command Economy', kc: 'KC-6.3.I.A.i',
      title: 'The government pulled every lever.',
      footer: 'The other four governments **steered** an economy mostly in private hands. This one **ran nearly all of it**.',
      template: {
        plate: 'Soviet Union, from 1928', tookLabel: 'What it did', fromLabel: 'Who felt it',
        levers: [
          { name: 'Factories', year: '1928', took: 'Sets targets for steel, coal and power', from: 'Managers', pull: 1 },
          { name: 'Land', year: 'By 1936', took: 'Puts more than 90 percent of peasant homes in collective farms', from: 'Peasants', pull: 0.9, key: true },
          { name: 'Grain', year: '1932', took: 'Takes a quota from every village; hiding grain is a crime', from: 'Villages', pull: 1, key: true },
          { name: 'Food', year: 'To 1935', took: 'Rations bread in the cities', from: 'City families', pull: 0.8 },
          { name: 'Unions', year: '1930s', took: 'Allows no free unions', from: 'Workers', pull: 1 },
          { name: 'News', year: '1930s', took: 'Prints only what the state allows', from: 'Everyone', pull: 1 }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Compare with 7.3\'s wartime levers', 'Command economy: the state decides', 'Targets from Moscow', 'Collective farms: 4% in 1929, over 90% by 1936', 'Steered versus ran'],
        land: [
          'Students saw this kind of control panel in 7.3, for Britain at war. This is peacetime, and the levers go further down.',
          'A command economy: the government decides what is made, how much, and at what price. Planners in Moscow set targets for steel, coal and electric power.',
          'Collectivization: the state forced peasants to give up their land and animals and join collective farms. About 4 percent of peasant households were in them in 1929; more than 90 percent by 1936.',
          'Give students the difference in one line. The other governments steered an economy mostly in private hands. The Soviet government ran nearly all of it.'
        ],
        ask: 'Which lever would change a village most?',
        listenFor: 'Land or grain, with a reason: it is how the village lives.'
      }
    },
    {
      phase: 'steel', kind: 'story-scene', eyebrow: 'VI · The Five-Year Plans · What Was Built', kc: 'KC-6.3.I.A.i',
      title: 'Steel rose out of the snow.',
      footer: 'The factories were real. So was the **price**, and that is the next slide.',
      template: {
        caption: 'A workers\' camp at Magnitogorsk, about 1931',
        steps: [
          { label: 'New cities', text: 'Magnitogorsk grows around a steel mill. The first workers live in **tents**.' },
          { label: 'Steel', key: true, text: 'About **4 million** tons in 1928, nearly **18 million** in 1937, by official figures.' },
          { label: 'The boast', text: 'The government says it has ended **unemployment**.' },
          { label: 'The small print', text: 'Many targets are **missed**, and pay buys less.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['An AI reconstruction, labeled', 'Magnitogorsk, about 1931', 'Always say "by official figures"', '"Ended unemployment" was the government\'s claim', 'Workers\' pay bought less'],
        land: [
          'The picture is an AI reconstruction, labeled on the slide: a workers\' camp at Magnitogorsk about 1931. It is a scene, not evidence. An American who worked there, John Scott, wrote that nearly all the workers lived in tents or temporary barracks.',
          'The growth in heavy industry was real. By official figures, steel went from about 4 million tons to nearly 18 million. Keep "by official figures" in the sentence. Many targets were missed.',
          'With the capitalist world out of work, the government said it had ended unemployment, and its trade office in New York reported more than 100,000 applications to move there in 1931. Those are the government\'s own claims. Some people did gain: the government sent tens of thousands of workers and Party members to college, and many became engineers. That is the "who gained" in the Soviet row of the chart. Bread was rationed until 1935 and workers\' pay bought less than before.'
        ],
        ask: 'Why would an American without a job in 1931 want to move there?',
        listenFor: 'It said it had work for everyone. They could not see the tents or the ration cards.'
      }
    },
    {
      phase: 'cost', kind: 'story-scene', eyebrow: 'VI · The Five-Year Plans · Who Paid', kc: 'KC-6.3.I.A.i',
      title: 'The plan ran on grain, and it was taken by force.',
      footer: 'At least **5 million** people died, worst of all in **Ukraine** and **Kazakhstan**. Government policy caused it.',
      template: {
        side: 'left', caption: 'A food market in Kharkiv, Ukraine, 1933',
        steps: [
          { label: 'The need', text: 'Grain for the new cities, and to **sell abroad** for machines.' },
          { label: 'The force', text: 'About **1.8 million** people called "rich peasants" are deported, 1930 and 1931.' },
          { label: 'The search', text: 'Brigades poke floors and walls with **metal rods** for hidden grain.' },
          { label: 'The famine', key: true, text: 'The state **keeps taking** grain, and keeps selling some, while people starve.' }
        ]
      },
      notes: {
        minutes: 3,
        keys: ['Slow down; these are people\'s lives', 'A real photograph: Kharkiv, 1933', '1.8 million deported; many were not rich', 'Law of August 1932: death for taking grain', 'At least 5 million dead', 'Intent is Topic 7.8\'s question'],
        land: [
          'Slow down. The photograph is real, taken in Kharkiv in 1933 by Alexander Wienerberger, an Austrian engineer who worked there.',
          'Walk the mechanism, because students must be able to explain it. The new factory cities needed food, and the state sold grain abroad to buy machines. So it took grain from the villages, by quota and by force.',
          'Peasants who resisted, or who were simply called kulaks, "rich" peasants, were arrested. About 1.8 million people were sent to distant regions in 1930 and 1931. Many were not rich.',
          'Brigades of activists searched homes with metal rods. A law of August 1932 made taking grain from a collective farm punishable by death. Grain exports were cut but never stopped.',
          'At least 5 million people died of hunger and the diseases that came with it in the early 1930s. The worst suffering was in Ukraine and Kazakhstan. In Kazakhstan the story is different: most Kazakhs lived by moving with their herds. The state took animals and grain and forced herders to settle on collective farms, about nine in ten animals were lost, and with the herds went the food. About 1.5 million people died there. More than 100,000 prisoners were also made to dig the White Sea canal, and thousands of them died.',
          'If a student asks whether the famine was a genocide: it is a serious question, Topic 7.8 takes it up, and the deaths and the government\'s part in them are not in doubt.'
        ],
        ask: 'How did a plan to build steel mills lead to starvation in villages?',
        listenFor: 'The state took grain to feed cities and buy machines, by force, and kept taking it after there was not enough left to live on. A student may also explain Kazakhstan: forced settlement and the loss of the herds.',
        ap: 'KC-6.3.I.A.i in one chain: control of the economy, repressive policies, harm to the population.',
        avoid: 'Avoid "bad weather caused the famine" and avoid reading it as the cost of any plan. Someone kept giving the order.'
      }
    },
    {
      phase: 'brakes', kind: 'yardstick', eyebrow: 'VII · Who Could Say No?', kc: 'Unit 7: Learning Objective D',
      title: 'When a plan hurts people, who can stop it?',
      footer: 'The bars are a **judgment** from the evidence. Would you move one?',
      template: {
        effectsLabel: 'Government',
        yardsticks: [
          { label: 'Courts', hint: 'Could a judge stop it?' },
          { label: 'Voters', hint: 'Could voters remove it?' },
          { label: 'Workers', hint: 'Could they strike?' }
        ],
        rows: [
          { name: 'United States', cells: [
            { level: 4, top: true, text: 'Blocked **two big programs**' },
            { level: 3, top: true, text: 'Free elections, but many Black southerners **kept from voting**' },
            { level: 3, top: true, text: 'Strikes protected for **many**' }
          ] },
          { name: 'Mexico', cells: [
            { level: 1, text: 'Companies could **appeal**; the Court ruled against them' },
            { level: 2, text: '**One party** wins; one term each' },
            { level: 2, text: 'Could strike, but **tied to the party**' }
          ] },
          { name: 'Brazil, 1937 to 1945', cells: [
            { level: 0, text: 'Vargas rules by **decree**' },
            { level: 0, text: '**No elections**, no parties' },
            { level: 0, text: 'Strikes **illegal**' }
          ] },
          { name: 'Italy', cells: [
            { level: 0, text: 'Could not stop Mussolini' },
            { level: 0, text: '**One legal party**' },
            { level: 0, text: 'Strikes banned in **1926**' }
          ] },
          { name: 'Soviet Union', cells: [
            { level: 0, text: 'Could not stop the plan' },
            { level: 0, text: '**One legal party**' },
            { level: 0, text: 'No free unions; protest was **dangerous**' }
          ] }
        ]
      },
      notes: {
        minutes: 3,
        keys: ['The chart\'s fourth column, opened up', 'Bars are a judgment; let students argue', 'US: real brakes, not for everyone', 'Italy and USSR look alike here; what differs?', 'Answer: how much they controlled'],
        land: [
          'This opens up the fourth column. The bars are a judgment from the evidence, not a measurement, so invite students to move one and defend it.',
          'The United States had real brakes, but not everyone could use them: many Black citizens in the South were kept from voting, and farm and household workers were left out of the law that protected strikes.',
          'Mexico sits in the middle. In the oil dispute the companies could appeal to the Supreme Court, which is something. But the Court ruled on the same side as the government, so it is weak evidence of a brake. One party won every presidential election until 2000, but a president served one term and left.',
          'Italy and the Soviet Union look the same here. Push on that. The difference is how much the government controlled: many Italian owners kept their companies; the Soviet state took nearly everything, down to a family\'s grain.',
          'Then the comparison the lesson wants: when a plan hurt people, a court or an election could stop it in the United States. In the Soviet Union it went on while millions starved.'
        ],
        ask: 'Italy and the Soviet Union have the same empty bars. So what made them different?',
        listenFor: 'How much the state took over. In Italy many owners kept their businesses. In the Soviet Union the state ran nearly the whole economy.',
        ap: 'A strong comparison gives a similarity, a difference, and a reason for the difference.'
      }
    },
    {
      retelling: true,
      phase: 'retell', kind: 'growing-chart', eyebrow: 'VII · Who Could Say No? · Retell It', kc: 'Unit 7: Learning Objective D',
      title: 'Five governments, four questions.',
      template: chart(['us', 'italy', 'brazil', 'mexico'], ['soviet'], []),
      notes: {
        minutes: 4,
        keys: ['Fill row 5, then hide the chart', 'Across a row: tell one story', 'Down a column: make a comparison', 'Redraw from memory', 'Correct the myths from these rows'],
        land: [
          'This is the slide the lesson drives toward: the students\' own chart, finished. Fill in the Soviet row. Then hide the slide and have them rebuild it from memory.',
          'Reading across a row tells one government\'s story. Reading down a column makes a comparison, which is the learning objective and the reasoning process together.',
          'Have pairs say one sentence that uses two rows: a similarity, a difference and a reason.',
          'Myths, corrected from these rows. "The Five-Year Plan was an answer to the Depression": read the date in the Soviet row. "The New Deal ended the Depression": it helped millions, and about 19 percent were still without a regular job in 1938. "Corporatism meant rule by companies": a corporation was an official body under the state. "The famine was just a bad harvest": the state kept taking grain. "The crash did it alone": the economy was already shrinking, and closed banks, lost loans and shrinking trade did the rest.'
        ],
        ask: 'Pick two rows. What is the same, what is different, and why?',
        listenFor: 'Both governments named, the same question used for both, and a reason, such as who could say no or what went wrong first.'
      }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Work Time · Modules 05, 06, 07, 10',
      title: 'Now you do the history.',
      footer: 'In this order. Checkpoint 2 not finished in class? It is homework.',
      template: {
        modules: [
          { code: 'Module 05', name: 'Skill Builder', note: 'Source a speech by Stalin, 1928.', url: '../unit-7/lesson-7-4-interwar-economy.html#modules' },
          { code: 'Module 06', name: 'Checkpoint 1', note: 'On your own, no coach.', url: '../unit-7/lesson-7-4-interwar-economy.html#modules' },
          { code: 'Module 07', name: 'Evidence Lab', note: 'Posters, photographs and a magazine report.', url: '../unit-7/lesson-7-4-interwar-economy.html#modules' },
          { code: 'Module 10', name: 'Checkpoint 2', note: 'Draft, work with Socrates, revise.', url: '../unit-7/lesson-7-4-interwar-economy.html#modules' }
        ]
      },
      notes: {
        minutes: 26,
        keys: ['All four required today, in order', 'Skill Builder: 2.C on Stalin, 1928', 'Checkpoint 1: Five-Year Plans, no coach', 'Evidence Lab: real objects only', 'Checkpoint 2: the comparison', 'Unfinished Checkpoint 2 = homework'],
        land: [
          'Modules 05, 06, 07 and 10 are required today, with the First & 10. Each button opens the lesson page.',
          'The Skill Builder (Module 05) asks students to do 2.C on Stalin\'s speech of 19 November 1928 to Communist Party leaders, with the sentence they saw filled in for Cárdenas.',
          'Checkpoint 1 (Module 06), with no coach, checks the Soviet Key Concept: control, repression, and harm to the population. Give feedback in the room.',
          'The Evidence Lab (Module 07) holds no AI pictures.',
          'Checkpoint 2 (Module 10) is the comparison: two governments, what each took charge of, who gained or paid and who could say no, with a similarity, a difference and a reason. Socrates is told the skill is Comparison. The revised answer in the box is what goes to Canvas.',
          'Early finishers, optional: the Primary Source (Module 08), Roosevelt\'s First Inaugural Address, or the BeInTheRoom, The Oil Expropriation Order.'
        ],
        ask: 'Does your comparison ask the same question of both governments?',
        listenFor: 'Skill Builder: who the audience is, and how that shapes what he says and leaves out. Specific answer: AndersonLogic-OS (private), Assessments/Units-4-6-7-Teacher-Answer-Notes.md. Checkpoint 1: control, a repressive policy, and its harm, linked. Checkpoint 2: similarity, difference, reason.'
      }
    },
    {
      phase: 'close', kind: 'frame-subtitle', kc: 'Unit 7: Learning Objective D',
      title: 'The market broke. Governments took charge. Ask who gained, who paid, and who could say no.',
      subtitle: 'Next: most people in Africa, and many in Asia, lived under someone else\'s government. What happened when they asked for a say?',
      notes: {
        minutes: 2,
        keys: ['A real photograph: Soviet Ukraine, 1933', 'Hungry peasants on the road', 'The people who paid', 'Say the topic in one sentence', 'Hand off to 7.5'],
        land: [
          'The photograph is real, taken in 1933 by Alexander Wienerberger. The caption printed with it in a 1935 book says that hunger is driving the peasants to wander. Let it sit a moment before you speak.',
          'The sentence on the slide answers learning objective D. Governments took charge after the war and the Depression, and they differed in what they controlled, who gained and who paid, and whether anyone could say no.',
          'Leave the 7.5 question open. Do not answer it.'
        ],
        ask: 'What is the one-sentence answer to Topic 7.4?',
        listenFor: 'The war showed governments could run an economy, and the Depression made many people demand that they do more. Five governments took charge, some of them before the crash, and they differed in what they controlled, who gained and paid, and who could say no.'
      }
    }
  ]
};
})();
