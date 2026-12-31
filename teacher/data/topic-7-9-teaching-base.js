/*
 * Topic 7.9 canonical Teaching OS source.
 * CED: Fall 2026 p. 138 (scripts/lib/ced-source/unit-7.js). Learning objective
 * I: explain the relative significance of the causes of global conflict in the
 * period 1900 to the present. Review Key Concepts: KC-6.1, KC-6.2, KC-6.2.I,
 * KC-6.2.I.A and KC-6.2.II.D. Reasoning process: Causation. Suggested skill:
 * 6.D Argumentation (corroborate, qualify, or modify). No thematic focus and no
 * illustrative examples are printed; the evidence is retrieved from 7.1 to 7.7.
 * Story: docs/TOPIC-7-9-STORY-DRAFT.md, approval delegated to the independent
 * reviewer loop (Jeff's standing rule of 2026-10-12). First & 10 "The Same
 * Railway Car, Twice" is written from the same story, and this deck retells it.
 * Spine: causes did different jobs (built the pressure, opened the door, chose
 * war, made the war bigger). Test each one (first war? second war? take it
 * away?), then let the evidence argue back.
 * Retelling slide: the cause board (phase 'retell'), which grows by rows after
 * sections II, III and IV.
 *
 * Built in the lesson shape (docs/PRESENTATION-AUTHORING.md section 7). Class
 * dates: none; 7.9 is not on the schedule. When it is, its modules must match
 * outline.required and the Work Time pad. 7.9 is the unit's summary topic, so
 * it has no BeInTheRoom (Jeff, 2026-11-11).
 *
 * 6.D is modeled on one claim (competition for empire, phase 'redline'). The
 * Skill Builder tests a different claim, and Checkpoint 2 asks for a third.
 * "Take it away" answers are always worded as arguments, never as facts.
 * Pictures: topic-7-9-presentation-assets.js.
 */
window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '7.9',
    minutes: 90,
    title: 'Causation in Global Conflict',
    subtitle: 'Give every cause a job. Then test it: First war? Second war? Take it away?',
    essentialQuestion: 'Which causes of global conflict after 1900 mattered most, and how do you prove it?',
    apFocus: 'Causation, with Argumentation 6.D',
    endTarget: 'Students can say what job each cause did in bringing on the two world wars (built the pressure, opened the door, chose war, made the war bigger), test each cause (did it help start the first war or make it bigger, did it do that in the second, what might change without it), and argue that one cause mattered more than another, then corroborate, qualify or modify that claim with evidence that agrees and evidence that argues back.'
  },

  priorities: {
    must: [
      'Answer the objective\'s word "relative": not a list of causes, but which mattered more, which less, and why.',
      'Give every cause a job, then put it through three tests: First war? Second war? Take it away?',
      'Teach all five review Key Concepts as causes: KC-6.2.I.A and KC-6.2.I old orders breaking, KC-6.2.II.D Mexico, KC-6.1 science, KC-6.2 the whole argument.',
      'Model 6.D once in the open on the redline: corroborate, qualify, modify.',
      'Land the spine on the cause board: six causes, four columns, rebuilt from memory.'
    ],
    should: [
      'Keep "take it away" honest: might, probably, maybe. Nobody can run history again.',
      'Keep the wars global: Morocco, Manchuria and Ethiopia carry as much weight as Sarajevo and Poland.',
      'Correct the myths on the cause board: one murder caused World War I; Versailles made World War II certain; science starts wars; a list is an argument.'
    ],
    could: [
      'Offer the Primary Source: in 1915 W. E. B. Du Bois ranked competition for Africa above the Balkans as a cause of the war.',
      'Offer the Causation Matrix to students who want to rank all six causes.',
      'Point students who want more depth to the deep reading, "The Car in the Clearing."'
    ]
  },

  outline: {
    required: ['02 First & 10', '05 Skill Builder', '06 Checkpoint 1', '07 Evidence Lab', '10 Checkpoint 2'],
    sections: [
      { label: 'I', title: 'One car, two wars', kc: 'Unit 7: Learning Objective I', points: [
        'Compiègne, 11 November 1918 and 22 June 1940',
        'Four jobs: built the pressure, opened the door, chose war, made it bigger',
        'Three tests: First war? Second war? Take it away?'
      ] },
      { label: 'II', title: 'The old orders break', kc: 'KC-6.2.I.A, KC-6.2.I, KC-6.2.II.D', points: [
        'Qing 1912, Romanov 1917, Ottoman 1922',
        'Doors opened in the Balkans and in Manchuria',
        'Mexico: a broken order that never became a world war'
      ] },
      { label: 'III', title: 'The first war', kc: 'Unit 7: Learning Objective I', points: [
        'Pressure: competition for empire, nationalism, alliances',
        'Sarajevo, then choices in several capitals',
        'Historians still argue about the blame'
      ] },
      { label: 'IV', title: 'The second war', kc: 'Unit 7: Learning Objective I', points: [
        'Still there: competition for empire, nationalism',
        'New: a weak peace and hard times opened the door',
        'Extremist governments chose war: the CED says "especially"'
      ] },
      { label: 'V', title: 'Science: bread and bombs', kc: 'KC-6.1', points: [
        'Radio, flight, penicillin, fission',
        'Ammonia: fertilizer and explosives',
        'It made the wars bigger; it did not pick the enemies'
      ] },
      { label: 'VI', title: 'Weigh it', kc: 'KC-6.2', points: [
        'The causes worked on each other',
        'Take one away: what might change?'
      ] },
      { label: 'VII', title: 'Make the argument', kc: 'Unit 7: Learning Objective I', points: [
        'One claim, corroborated, qualified and modified',
        'The sentence frame: more than, because, although',
        'The cause board, from memory'
      ] }
    ],
    wrap: {
      title: 'Put it together: the cause board',
      columns: ['Its job', 'First war?', 'Second war?', 'Take it away?'],
      rows: [
        { label: 'Old orders breaking', cells: ['Opened the door', 'Yes: the Balkans', 'Yes: China, Manchuria', 'Fewer openings, perhaps'] },
        { label: 'Competition for empire', cells: ['Built the pressure', 'Yes: Morocco', 'Yes: Manchuria, Ethiopia, land in the east', 'Less to fight over, probably'] },
        { label: 'Nationalism and alliances', cells: ['Built the pressure; made it bigger', 'Yes: Serbia, Germany\'s promise', 'Yes: nationalism, more extreme; a promise to defend Poland', '1914 might stay a Balkan war'] },
        { label: 'Weak peace, hard times', cells: ['Opened the door', 'No: they came after', 'Yes: Versailles, six million out of work', 'No Depression: the Nazis might have stayed a small party'] },
        { label: 'Governments choosing war', cells: ['Chose war', 'Yes: risks in several capitals', 'Yes: conquest by force', 'Pressure, but maybe no war'] },
        { label: 'Science and technology', cells: ['Made it bigger', 'Yes: ammonia, made from 1913', 'Yes: fission, 1938; then the bomb', 'War probably still comes, but smaller'] }
      ]
    },
    vocabulary: [
      { term: 'Armistice', def: 'An agreement to stop fighting.' },
      { term: 'Relative Significance', def: 'How much one cause mattered compared with the others.' },
      { term: 'Competition for Empire', def: 'Rivalry between countries that all want land and power in other parts of the world.' },
      { term: 'Nationalism', def: 'The belief that a people should have its own strong nation.' },
      { term: 'Alliance', def: 'A promise between countries to help each other in a war.' },
      { term: 'Treaty of Versailles', def: 'The 1919 peace treaty that took land, colonies and most of its army from Germany.' },
      { term: 'Great Depression', def: 'The worldwide economic collapse that began in 1929.' },
      { term: 'Extremist Government', def: 'A government that will use any means, violence included, to force its idea of how a country should be.' },
      { term: 'Ammonia', def: 'A chemical that can be made into fertilizer or into explosives.' },
      { term: 'Fission', def: 'Splitting the center of an atom, which releases huge energy.' },
      { term: 'Corroborate', def: 'Find more evidence that agrees with a claim.' },
      { term: 'Qualify', def: 'Admit the evidence that argues back, and limit the claim to fit it.' },
      { term: 'Modify', def: 'Rewrite a claim so that it fits all the evidence.' }
    ],
    watch: [
      { myth: '"One murder caused World War I."', fix: 'Franz Ferdinand\'s murder gave leaders a reason to choose. Earlier crises, such as Morocco in 1911, were settled. In 1914 leaders chose differently.' },
      { myth: '"The Treaty of Versailles made World War II certain."', fix: 'Many Germans hated the treaty in 1928 too, and the Nazis won under 3 percent of the vote. Hard times and choices came in between.' },
      { myth: '"The treaty said Germany alone was guilty."', fix: 'Article 231 says "the responsibility of Germany and her allies." It uses neither "alone" nor "guilt."' },
      { myth: '"Science causes wars."', fix: 'Science made the wars bigger and deadlier. The same ammonia also helps feed about half the people alive.' },
      { myth: '"A list of causes is an argument."', fix: 'The objective says "relative." An answer that names four causes and ranks none has not answered it.' },
      { myth: '"Without X the war would not have happened."', fix: 'Nobody can run history again. Write might or probably, and say what your answer rests on.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the objective, the five Key Concepts, the myths.', students: 'Not projected.', slide: 1 },
    { id: 'beready', label: 'BeReady', range: '0-4', minutes: 4, teacher: 'Retrieve 7.1, 7.2 and 7.6. Bridge from 7.8.', students: 'Answer from memory.', slide: 2 },
    { id: 'question', label: 'The Question', range: '4-5', minutes: 1, teacher: 'A real photograph, June 1940. Pose the question.', students: 'Guess whose car it is.', slide: 3 },
    { id: 'roadmap', label: 'Road Map', range: '5-6', minutes: 1, teacher: 'Read the seven headers.', students: 'Draw the empty cause board.', slide: 4 },
    { id: 'first10', label: 'First & 10', range: '6-20', minutes: 14, teacher: 'Read "The Same Railway Car, Twice" in class.', students: 'Read, answer three questions, rate confidence.', slide: 5 },
    { id: 'car', label: 'One Car, Two Wars', range: '20-22', minutes: 2, teacher: 'Two real photographs of one car.', students: 'What changed? Who is standing there?', slide: 6 },
    { id: 'jobs', label: 'Four Jobs', range: '22-24', minutes: 2, teacher: 'The fire: wood, door, match, wind.', students: 'Give one cause a job.', slide: 7 },
    { id: 'tests', label: 'Three Tests', range: '24-25', minutes: 1, teacher: 'First war? Second war? Take it away?', students: 'Which test can never be certain?', slide: 8 },
    { id: 'orders', label: 'Three Old Orders', range: '25-27', minutes: 2, teacher: 'Qing, Romanov, Ottoman: inside and outside.', students: 'Name one cause from inside.', slide: 9 },
    { id: 'doors', label: 'Doors Opened', range: '27-29', minutes: 2, teacher: 'The Balkans and Manchuria, one job.', students: 'Who walked through each door?', slide: 10 },
    { id: 'mexico', label: 'Mexico', range: '29-30', minutes: 1, teacher: 'A broken order without a world war.', students: 'What does Mexico do to the claim?', slide: 11 },
    { id: 'board1', label: 'Board: Row 1', range: '30-31', minutes: 1, teacher: 'Check row 1.', students: 'Fix their own row.', slide: 12 },
    { id: 'pressure', label: 'The Pressure', range: '31-33', minutes: 2, teacher: 'Empire, nationalism, alliances over Agadir.', students: 'Which one would you worry about?', slide: 13 },
    { id: 'murder', label: 'Murder to World War', range: '33-35', minutes: 2, teacher: 'Five links, each one a choice.', students: 'Which link could have been cut?', slide: 14 },
    { id: 'blame', label: 'Two Historians', range: '35-37', minutes: 2, teacher: 'Fischer and Clark, one question.', students: 'Whose argument needs more evidence?', slide: 15 },
    { id: 'board2', label: 'Board: Rows 2, 3', range: '37-38', minutes: 1, teacher: 'Check rows 2 and 3, first war only.', students: 'Leave the second war column open.', slide: 16 },
    { id: 'both', label: 'Which Were There Twice?', range: '38-40', minutes: 2, teacher: 'Sort the causes.', students: 'Say which circle first.', slide: 17 },
    { id: 'door', label: 'The Door in Germany', range: '40-42', minutes: 2, teacher: 'Treaty, crash, votes. A real photograph.', students: 'What did 1928 look like?', slide: 18 },
    { id: 'force', label: 'Only by Force', range: '42-44', minutes: 2, teacher: 'Hitler in private, 1937, and "especially".', students: 'Find the words that show force was needed.', slide: 19 },
    { id: 'board3', label: 'Board: Rows 4, 5', range: '44-45', minutes: 1, teacher: 'Check rows 4 and 5.', students: 'Fix their own rows.', slide: 20 },
    { id: 'advances', label: 'The Same Years', range: '45-46', minutes: 1, teacher: 'Discoveries to scale.', students: 'Which ones saved lives?', slide: 21 },
    { id: 'ammonia', label: 'Bread and Bombs', range: '46-48', minutes: 2, teacher: 'One discovery, two uses.', students: 'What job did it do?', slide: 22 },
    { id: 'loop', label: 'Causes on Causes', range: '48-50', minutes: 2, teacher: 'Go along the chain.', students: 'Say one arrow with "because".', slide: 23 },
    { id: 'remove', label: 'Take One Away', range: '50-52', minutes: 2, teacher: 'Four causes, four maybes.', students: 'Disagree with one card.', slide: 24 },
    { id: 'redline', label: 'The Redline', range: '52-55', minutes: 3, teacher: 'Model 6.D: corroborate, qualify, modify.', students: 'Why is the smaller claim stronger?', slide: 25 },
    { id: 'frame', label: 'Sentence Frame', range: '55-56', minutes: 1, teacher: 'More than, because, although.', students: 'Start their own sentence.', slide: 26 },
    { id: 'retell', label: 'The Cause Board', range: '56-60', minutes: 4, teacher: 'Hide it; rebuild it. Correct the myths here.', students: 'Rebuild six rows from memory.', slide: 27 },
    { id: 'worktime', label: 'Work Time', range: '60-88', minutes: 28, teacher: 'Modules 05, 06, 07 and 10, in that order.', students: 'Skill Builder, Checkpoint 1, Evidence Lab, Checkpoint 2.', slide: 28 },
    { id: 'close', label: 'Landing', range: '88-90', minutes: 2, teacher: 'Hand off to Unit 8.', students: 'Say the topic in one sentence.', slide: 29 }
  ],

  quickLaunch: [
    { label: 'Student Lesson 7.9', url: '../unit-7/lesson-7-9-causation-global-conflict.html' },
    { label: 'First & 10', url: '../unit-7/first-and-10-topic-7-9-causation-global-conflict-capture.html' },
    { label: 'Deep Reading', url: '../unit-7/deep-reading-topic-7-9-causation-global-conflict.html' }
  ],

  projection: { storageKey: 'behistorical-topic-7-9-slide', title: 'Topic 7.9 Presentation', file: 'present-topic-7-9.html' },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'Give every cause a job. Then test it: First war? Second war? Take it away?',
      subtitle: 'Causation, with Argumentation 6.D. One learning objective, five review Key Concepts, two world wars.',
      notes: { minutes: 2,
        keys: ['Spine: jobs, tests, then argue back', '"Relative": which mattered more, and why', 'Class argues empire; students argue another cause', 'Every "take it away" is a maybe', 'Six rows, four columns: the cause board', 'Mexico is the limit case'],
        land: ['CED p. 138. Learning objective I: explain the relative significance of the causes of global conflict in the period 1900 to the present. The five Key Concepts printed as review are KC-6.1, KC-6.2, KC-6.2.I, KC-6.2.I.A and KC-6.2.II.D. The CED gives no examples, so all the evidence comes from 7.1 to 7.7.',
          'The story: the same railway car was used in two wars. Why did the world end up back in it? Students give each cause a job, test it, and argue.',
          'The class tests one claim in the open: competition for empire mattered most. The Skill Builder tests another, about dictators. In Checkpoint 2 students must choose a cause other than competition for empire.',
          'Myths to listen for: one murder caused World War I; the Treaty of Versailles made World War II certain; science causes wars; a list is an argument. Correct them on the cause board.'],
        ask: 'Which cause would you pick, and what is the best evidence against you?',
        listenFor: 'For you, not for students.',
        ap: 'The CED\'s reasoning process is Causation. The suggested skill is 6.D: corroborate, qualify, or modify an argument.' }
    },
    {
      phase: 'beready', kind: 'beready-recall', eyebrow: 'BeReady · No Notes',
      title: 'Pull the causes back from memory.',
      template: { questions: [
        { label: 'Topic 7.1', text: 'Name one old empire that broke apart after 1900.' },
        { label: 'Topic 7.2', text: 'Name one thing that built up pressure in Europe before 1914.' },
        { label: 'Topic 7.6', text: 'Name one cause of World War II.' }
      ], turn: 'You have seen what caused the wars, and what caused the atrocities. **Which causes of global conflict mattered most?**' },
      notes: { minutes: 4,
        keys: ['Fast answers, no reteaching', '7.1: Ottoman, Russian or Qing', '7.2: empire, nationalism, alliances, arms', '7.6: treaty, Depression, empire, dictators', 'Write their causes on the board'],
        land: ['No notes. Take fast answers and do not reteach. Write every cause students name on the board and leave the list up.',
          'Accept: Ottoman, Russian or Qing (7.1); competition for empire, nationalism, alliances, or the arms race (7.2); the unsustainable peace, the Depression, imperial aims, or fascist and totalitarian governments (7.6).',
          'Then point at the list and ask whether every cause on it did the same thing. That is the lesson.'],
        ask: 'You have a list. Is a list an answer?',
        listenFor: 'No, it does not say which mattered more. Keep that for the sentence frame.',
        ap: 'Retrieval plus bridge: from naming causes to weighing them.' }
    },
    {
      phase: 'question', kind: 'frame-subtitle',
      title: 'Why did the world end up back in this railway car?',
      subtitle: 'German soldiers with a French railway car in a forest near Compiègne, France, June 1940.',
      notes: { minutes: 1,
        keys: ['A real photograph, June 1940', 'The car had been in a museum', 'Used in 1918 to end World War I', 'Take guesses; do not answer yet'],
        land: ['The photograph is real, taken in June 1940, when German forces had the car moved out of its museum. The day and hour are not recorded. This copy is a photograph of a printed page.',
          'Let students guess why soldiers would take a railway car out of a museum. Do not give the whole story: the reading does it in its first two paragraphs.'],
        ask: 'Why would an army bother with an old railway car?',
        listenFor: 'It must mean something. Someone wants to make a point.' }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Today\'s Road Map', title: 'Where we are going today.',
      template: { question: 'Which causes of global conflict after 1900 mattered most, and how do you prove it?', stops: [
        { label: 'I', text: 'One car, two wars' },
        { label: 'II', text: 'The old orders break' },
        { label: 'III', text: 'The first war' },
        { label: 'IV', text: 'The second war' },
        { label: 'V', text: 'Science: bread and bombs' },
        { label: 'VI', text: 'Weigh it' },
        { label: 'VII', text: 'Make the argument' }
      ], thenLabel: 'Then', then: 'Skill Builder · Checkpoint 1 · Evidence Lab · Checkpoint 2' },
      notes: { minutes: 1,
        keys: ['Read the seven headers aloud', 'Students draw the board: 6 rows, 4 columns', 'Columns: job, first war, second war, take away', 'They fill it from the reading'],
        land: ['Read the headers aloud. Every story slide names its section.',
          'Have students draw the cause board now. Rows: old orders breaking; competition for empire; nationalism and alliances; weak peace and hard times; governments that chose war; science and technology. Columns: Its job, First war?, Second war?, Take it away?',
          'They start it from the reading and check it on the slides.'],
        ask: 'Which section will be hardest to argue about?',
        listenFor: 'Any reason. Come back to it at the end.' }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10',
      title: 'Read for two things: what job each cause did, and in which war.',
      subtitle: 'Your board has six rows: old orders breaking · competition for empire · nationalism, alliances · weak peace, hard times · governments choosing war · science. For each: Its job? First war? Second war? Take it away?',
      action: { label: 'Open First & 10', url: '../unit-7/first-and-10-topic-7-9-causation-global-conflict-capture.html' },
      notes: { minutes: 14,
        keys: ['Read "The Same Railway Car, Twice" in class', 'Board: a few words in each box', 'Q1 and Q2 Causation; Q3 Argumentation', 'Q3: not competition for empire', 'Answers reach Canvas via Gather'],
        land: ['Students read in class. The slides that follow retell it with pictures and evidence, so they are retrieval, not a first telling.',
          'Circulate for boards where every cause has the same job. Point them to the fire in section 1.',
          'Question 03 asks for a claim about a cause other than competition for empire, because the reading argues that one.'],
        ask: 'Which box was hardest to fill in?',
        listenFor: 'Often "Take it away?" That is right: it is always an argument.' }
    },
    {
      phase: 'car', kind: 'cine-mirror', eyebrow: 'I · One Car, Two Wars', kc: 'Unit 7: Learning Objective I',
      title: 'The same car, not quite 22 years apart.',
      template: { left: { name: '11 November 1918' }, right: { name: 'June 1940' }, rows: [
        { label: 'Who has to sign', left: '**Germany**, to stop World War I', right: '**France**, on 22 June, after six weeks of fighting' },
        { label: 'Who is in charge', left: 'Marshal **Foch** of France', right: '**Hitler**, who had the car moved here' },
        { label: 'The message', left: 'A stone put up later: the "criminal pride of the German Empire" beaten', right: 'We remember 1918' }
      ] },
      notes: { minutes: 2,
        keys: ['Two real photographs of one car', 'Left: Foch, front row, with a cane', 'Right: moved out of its museum', '1918: signed before dawn', '21 June 1940: Hitler comes, then leaves', '22 June: Keitel and Huntziger sign'],
        land: ['Left: the photograph shows Marshal Ferdinand Foch (front row, with a cane) and other Allied officers after the signing. The car\'s number, 2419 D, is on its side.',
          'The French kept the car in a small museum in the same clearing. A granite stone there said, in French, that the "criminal pride of the German Empire" had been beaten there by the free peoples it tried to enslave.',
          'Right: the Germans moved the car out of the museum and set it where it had stood in 1918. Hitler came on 21 June and left before the terms were discussed. The next day General Huntziger signed for France and General Keitel for Germany, so do not say that Hitler signed. In 1918 Foch and the British admiral Wemyss signed for the Allies, and Matthias Erzberger led the Germans who signed. "We remember 1918" is our summary, not his words.',
          'If students ask what happened to the car: it did not survive the war, and accounts differ on how.'],
        ask: 'Why did it have to be this car?',
        listenFor: 'To turn 1918 around: the second war was fought partly over how the first one ended.' }
    },
    {
      phase: 'jobs', kind: 'split-matrix', eyebrow: 'I · One Car, Two Wars · Four Jobs', kc: 'Unit 7: Learning Objective I',
      title: 'Causes are not all the same kind of thing.',
      template: { columns: [{ name: 'Built the pressure' }, { name: 'Opened the door' }, { name: 'Chose war' }, { name: 'Made it bigger' }], rows: [
        { label: 'In a fire', cells: ['The dry wood', 'The door left open', 'The match', 'The wind'] },
        { label: 'Ask', cells: ['What had been building for years?', 'What gave trouble a way in?', 'Who decided to fight?', 'What made it spread, or kill more?'] }
      ], result: { label: 'So', text: 'First ask what a cause **did**. Then ask how much it mattered. One cause can do two jobs.' } },
      notes: { minutes: 2,
        keys: ['Pressure: the dry wood', 'Door: trouble gets a way in', 'Choice: a person strikes the match', 'Bigger: the wind', 'A tool for thinking, not a law', 'One cause can do two jobs'],
        land: ['Dry wood does not burn by itself. A match in an empty yard goes out. A fire needs more than one thing, and the things are different.',
          'This is a class tool for sorting causes, not a scheme historians agreed on. A cause can do two jobs: alliances built pressure for years and then made the war bigger in 1914.',
          'Go back to the list from BeReady. Give two of the causes on it a job.'],
        ask: 'Which job is done by people, on purpose?',
        listenFor: 'Chose war. That matters: pressure does not sign orders.' }
    },
    {
      phase: 'tests', kind: 'perspective-bands', eyebrow: 'I · One Car, Two Wars · Three Tests', kc: 'Unit 7: Learning Objective I',
      title: 'Three tests for every cause.',
      footer: '**Relative significance**: how much one cause mattered compared with the others.',
      template: { voices: [
        { name: 'First war?', label: 'Ask', priority: 'Did it help **start** the war, or make it **bigger**?', responseLabel: 'You need', response: 'Evidence with a **date**. If it helped start the war, the date is before the fighting began in **1914**' },
        { name: 'Second war?', label: 'Ask', priority: 'Did it help **start** the war, or make it **bigger**?', responseLabel: 'You need', response: 'Evidence with a **date**. Full-scale war began in **1937** in China and **1939** in Europe' },
        { name: 'Take it away?', label: 'Ask', priority: 'What might have changed without it?', responseLabel: 'You need', response: 'A reason, and the word **might** or **probably**' }
      ] },
      notes: { minutes: 1,
        keys: ['Two tests you can check with evidence', 'One test you can only argue', 'Never "would definitely"', 'There both times is strong, not a win'],
        land: ['The first two tests can be checked with dates: Austria-Hungary attacked Serbia at the end of July 1914, Japan began full-scale war in China in July 1937, and Germany invaded Poland on 1 September 1939. A cause that made a war bigger, such as the atomic bomb, can come later than the start. The third cannot. Nobody can run history again, so the best anyone can do is a better argument.',
          'Being there both times makes a cause a strong candidate. It does not settle it: something can always be there and never matter much.'],
        ask: 'Which test can never have a certain answer?',
        listenFor: 'Take it away.' }
    },
    {
      phase: 'orders', kind: 'cine-trio', eyebrow: 'II · The Old Orders Break', kc: 'KC-6.2.I.A',
      title: 'Three old empires fell within eleven years.',
      template: { claimLabel: 'Inside and outside', claim: 'Each one was pushed **from outside** and cracked **from inside**.', panels: [
        { label: 'Qing China', note: 'Gone in 1912', items: ['Lost wars, foreign demands', 'Its own officers rebelled'] },
        { label: 'Romanov Russia', note: 'Gone in 1917', items: ['World War I', 'Hunger; then communists take power'] },
        { label: 'Ottoman Empire', note: 'Gone in 1922', items: ['Lost the Balkans, then the war', 'Turkish nationalists end the sultan\'s rule'] }
      ] },
      notes: { minutes: 2,
        keys: ['KC-6.2.I.A: internal and external factors', 'Qing 1912, tsar 1917, sultan 1922', 'Russia: communist revolution', 'Retrieve from 7.1, do not reteach', 'World War I was cause and effect'],
        land: ['This is KC-6.2.I.A: the older, land-based Ottoman, Russian and Qing empires collapsed because of internal and external factors, and the changes in Russia led to communist revolution.',
          'Ask for one inside and one outside cause for one empire. That is all the retrieval you need.',
          'Notice the dates. China\'s empire fell before the world war. Russia\'s fell during it and the Ottoman after it. So the arrow runs both ways: broken empires helped cause the war, and the war broke empires.',
          'The pictures are reconstructions: Beijing about 1900, Petrograd in 1917, Ankara in 1923.'],
        ask: 'Which of these three empires did World War I finish off?',
        listenFor: 'The Russian and the Ottoman. The Qing had already fallen.' }
    },
    {
      phase: 'doors', kind: 'split-scenes', eyebrow: 'II · The Old Orders Break · Its Job', kc: 'KC-6.2.I',
      title: 'When an old order breaks, a door opens.',
      footer: 'Same job, two wars, two parts of the world.',
      template: { left: { name: 'The Balkans, 1912 to 1914', items: ['The Ottomans lose **almost all** their land in Europe', '**Serbia** nearly doubles; Austria-Hungary sees a danger'] },
        right: { name: 'Manchuria, 1931', items: ['China\'s government is **weak** in the northeast', 'Officers of Japan\'s army **invade**, and soon hold it all'] },
        both: ['An empire retreats or falls', 'No strong order is left', 'A neighbor moves in'] },
      notes: { minutes: 2,
        keys: ['Job: opened the door', 'Balkans: Serbia nearly doubles', 'Manchuria: Japan\'s army, 1931', 'Passes the first two tests', 'New states: Turkey, Poland, and others'],
        land: ['KC-6.2.I says that empires gave way to new states by the century\'s end. In the short run, a falling empire leaves a space, and a neighbor or a new state moves into it.',
          'Balkans: after the wars of 1912 and 1913 the Ottomans kept only a corner of Europe. Serbia nearly doubled in size, and Austria-Hungary, with millions of South Slavs of its own, saw a danger next door.',
          'Manchuria: the Qing fell in 1912, warlords fought over China from 1916, and by 1931 the national government still could not defend the northeast. Officers of Japan\'s army there invaded in September 1931 without orders from the government in Tokyo, and by early 1932 they held the region.',
          'Both pictures are reconstructions: a new Balkan border post in 1913, and people leaving Mukden in September 1931.'],
        ask: 'Who walked through each door?',
        listenFor: 'Serbia, with Austria-Hungary alarmed; Japan\'s army.' }
    },
    {
      phase: 'mexico', kind: 'story-scene', eyebrow: 'II · The Old Orders Break · The Limit', kc: 'KC-6.2.II.D',
      title: 'Mexico: a broken order that never became a world war.',
      footer: 'So a broken order is **not enough**. What was missing here?',
      template: { caption: 'Morelos, Mexico, about 1912', steps: [
        { label: '1910', text: 'President **Díaz** jails his opponent and declares himself the winner.' },
        { label: 'Revolution', text: 'A political crisis becomes ten years of fighting that cost **hundreds of thousands** of lives.' },
        { label: 'Outside', text: 'The United States sends in troops **more than once**.' },
        { label: 'But', key: true, text: 'It never becomes a **world war**.' }
      ] },
      notes: { minutes: 1,
        keys: ['KC-6.2.II.D: arose from political crisis', 'Díaz, Madero, the election of 1910', 'US troops: 1914, 1916, briefly 1919', 'No rival great powers on each side', 'This qualifies the "old orders" claim'],
        land: ['KC-6.2.II.D names the Mexican Revolution, which arose as a result of political crisis. Díaz had ruled for most of the years since 1876. In 1910 he jailed Francisco Madero and declared himself the winner.',
          'United States forces took the port of Veracruz in 1914 and chased Pancho Villa in northern Mexico in 1916 and 1917. They crossed again, briefly, in 1919, at Ciudad Juárez in June and near Candelaria, Texas, in August. None of these became a war between great powers.',
          'Historians\' counts of the dead vary widely, so say hundreds of thousands and no more.',
          'What was missing? A good answer: no two rival great powers were pulled in on opposite sides. It is an argument, not a fact to look up.'],
        ask: 'What did the Balkans have that Mexico did not?',
        listenFor: 'Great powers on both sides, tied by promises.' }
    },
    {
      phase: 'board1', kind: 'growing-chart', eyebrow: 'II · The Old Orders Break · Your Board', kc: 'KC-6.2.I',
      title: 'Check row 1.',
      footer: '"Take it away" is always a **maybe**.',
      template: null,
      notes: { minutes: 1,
        keys: ['Highlighted words are enough', 'Job: opened the door', 'There both times', 'Mexico: not enough by itself'],
        land: ['Students check their own first row against the slide and add what is missing.',
          'Point at the last column. It says "maybe" on purpose. A student who writes "no war" there has claimed to know something nobody can know.'],
        ask: 'Would the war of 1914 have come without the Balkan Wars?',
        listenFor: 'A maybe with a reason.' }
    },
    {
      phase: 'pressure', kind: 'cine-lower', eyebrow: 'III · The First War · Built the Pressure', kc: 'Unit 7: Learning Objective I',
      title: 'Three kinds of pressure, building for years.',
      template: { beats: [
        { label: 'Empire', text: 'Germany and France nearly fight over **Morocco**, 1905 and 1911.' },
        { label: 'Nationalism', text: 'Many **Serbs** want all South Slavs in one country.' },
        { label: 'Alliances', text: 'Promises and partnerships sort the powers into **two groups**.' },
        { label: 'But', key: true, text: 'From 1905 to 1913, Europe\'s great powers **settled** every crisis with each other.' }
      ] },
      notes: { minutes: 2,
        keys: ['Scene: Agadir, Morocco, July 1911', 'The far ship is the German gunboat', 'Three pressures, one job', 'Pressure alone did not start a war', 'Britain, France, Russia: partners by 1907'],
        land: ['The scene is a reconstruction of Agadir in July 1911, when Germany sent a gunboat to challenge France. It ended with a deal: Germany took land in central Africa, and France took control of most of Morocco.',
          'Austria-Hungary ruled millions of South Slavs. It feared that Serb nationalism would pull its empire apart.',
          'Germany and Austria-Hungary had an alliance. France and Russia had one. Britain had settled its colonial quarrels with France in 1904 and with Russia in 1907, but had not promised to fight.',
          'The dates and "with each other" matter. European great powers had fought each other before, as late as 1870 and 1871. There were wars in the Balkans in 1912 and 1913. And Russia and Japan fought over Manchuria and Korea in 1904 and 1905, which is good evidence for the empire claim.'],
        ask: 'If the pressure was there in 1911, why no war in 1911?',
        listenFor: 'Leaders chose to make a deal. That sets up the next slide.' }
    },
    {
      phase: 'murder', kind: 'cine-chain', eyebrow: 'III · The First War · Chose War', kc: 'Unit 7: Learning Objective I',
      title: 'In under six weeks, a murder became a world war.',
      footer: 'Pressure did not sign the orders. **People** did.',
      template: { steps: [
        { label: '28 June', text: 'The heir to Austria-Hungary\'s throne is shot in **Sarajevo**.' },
        { label: 'Germany', text: 'Promises to **stand by** Austria-Hungary.' },
        { label: 'Vienna', text: 'Austria-Hungary declares war on **Serbia**.' },
        { label: 'Russia', text: 'Orders its **whole army** to get ready, 30 July.' },
        { label: 'August', key: true, text: 'Germany attacks through **Belgium**; Britain joins.' }
      ], links: ['then', 'so', 'so', 'then'] },
      notes: { minutes: 2,
        keys: ['28 June to 4 August 1914', 'Each link is a decision', 'Germany\'s promise: 5 and 6 July', 'Empires bring in India and Africa', 'About nine million soldiers died'],
        land: ['Read each card as a choice made by people. Germany could have said no in early July. Austria-Hungary could have accepted Serbia\'s answer, which agreed to many of its demands and offered to let other countries settle the rest. Russia had begun secret preparations on 25 and 26 July; it could have waited before calling up its whole army on 30 July.',
          'Germany declared war on Russia on 1 August and on France on 3 August, and marched into Belgium on 4 August. Britain declared war that night.',
          'Because these powers ruled empires, soldiers from India and Africa were soon fighting. That is alliances and empire making the war bigger.',
          'The scene is a reconstruction of Paris in early August 1914: people read the order calling up the army.'],
        ask: 'Which link could someone have cut?',
        listenFor: 'Any link, with a reason. Every one is an argument about choice.' }
    },
    {
      phase: 'blame', kind: 'split-mirror', eyebrow: 'III · The First War · Historians Argue', kc: 'Unit 7: Learning Objective I',
      title: 'Whose choice was it? Two historians.',
      footer: 'Both write about **choices**. They do not even agree on the question.',
      template: { left: { name: 'Fritz Fischer, 1961' }, right: { name: 'Christopher Clark, 2012' }, rows: [
        { label: 'Argues', left: '**Germany\'s** leaders carry a large share of the blame: they were ready to risk a great war', right: 'Leaders in **several** capitals took the risks; asking who was guilty is the wrong question' },
        { label: 'Points to', left: 'Germany\'s promise in July, and its aims for more power', right: 'Risks taken in Vienna, Berlin, St. Petersburg, Paris and London' },
        { label: 'Watch for', left: 'Does it leave out the others?', right: 'Does it make Germany\'s part too small?' }
      ] },
      notes: { minutes: 2,
        keys: ['Fischer: a German historian, 1961', 'Clark: The Sleepwalkers, 2012', 'Both study the same July', 'Weighing causes is what historians do', 'Summaries, not quotations'],
        land: ['Fritz Fischer, a German historian, argued in a book of 1961 that Germany\'s leaders were willing to risk a big war to gain power. It caused a furious argument in Germany.',
          'Christopher Clark, in The Sleepwalkers (2012), looked at every capital and said that the leaders walked into the war without seeing what it would be. He does not want to name one guilty country, or to rank them. Other historians answered that this lets Germany off too lightly.',
          'These are our summaries of long books. The point for students is that relative significance is a real question that real historians still fight over.'],
        ask: 'What evidence would help you choose between them?',
        listenFor: 'What each government knew, and when it could have stopped.' }
    },
    {
      phase: 'board2', kind: 'growing-chart', eyebrow: 'III · The First War · Your Board', kc: 'Unit 7: Learning Objective I',
      title: 'Check rows 2 and 3, first war.',
      footer: 'Leave the **second war** boxes in these rows. We test them next.',
      template: null,
      notes: { minutes: 1,
        keys: ['Row 2: empire, Morocco', 'Row 3: Serbia, Germany\'s promise', 'Alliances did two jobs', 'Second war boxes: still open'],
        land: ['Students check the first-war boxes. Alliances did two jobs: they built the pressure and then made the war bigger.',
          'The second-war boxes are open on purpose. Ask for a prediction: will these causes still be there in the 1930s?'],
        ask: 'Will competition for empire still be there in the 1930s?',
        listenFor: 'Yes: Manchuria, Ethiopia. Some students will already have it.' }
    },
    {
      phase: 'both', kind: 'split-venn', eyebrow: 'IV · The Second War · What Was New?', kc: 'Unit 7: Learning Objective I',
      title: 'Which causes came back?',
      footer: 'A cause that came **after** 1918 cannot have caused a war that began in **1914**.',
      template: { left: { name: 'First war', items: ['A murder in Sarajevo', 'The Ottomans lose the Balkans'] }, right: { name: 'Second war', items: ['A weak peace', 'The Great Depression', 'Extremist governments'] },
        both: ['Competition for empire', 'Nationalism, alliances', 'Old orders breaking', 'Leaders\' choices, science'] },
      notes: { minutes: 2,
        keys: ['Cover it; let students sort first', 'Both: empire, nationalism, alliances, old orders, choice, science', 'New: weak peace, Depression, extremists', 'After 1918 cannot cause 1914', 'Nationalism grew more extreme'],
        land: ['Cover the slide and let students sort their own list into three groups first.',
          'Competition for empire: Morocco before the first war; Manchuria 1931, Ethiopia 1935 and Hitler\'s aim of land in the east before the second.',
          'Leaders chose war both times, but not in the same way. In 1914 leaders in several capitals took risks. In the 1930s a few governments wanted conquest. In Manchuria the choice was made by army officers, and Tokyo accepted it afterward.',
          'Alliances: in 1939 Britain and France had promised to defend Poland, and they declared war on Germany two days after it was invaded. Science made both wars bigger.',
          'The rule in the footer is the quickest test in causation: check the dates.'],
        ask: 'Is a cause that was there both times always more important than one that was new?',
        listenFor: 'No. The new causes may be why the second war came when it did.' }
    },
    {
      phase: 'door', kind: 'story-scene', eyebrow: 'IV · The Second War · Opened the Door', kc: 'Unit 7: Learning Objective I',
      title: 'Anger was there in 1928. The votes were not.',
      footer: 'What changed between **1928** and **1932**?',
      template: { caption: 'Employment office, Berlin, 4 May 1932', steps: [
        { label: '1919', text: 'The **Treaty of Versailles** takes land, colonies and most of the army.' },
        { label: '1928', text: 'Many Germans hate the treaty. The Nazis win **under 3 percent**.' },
        { label: '1932', text: 'The Depression: about **six million** out of work.' },
        { label: 'July 1932', key: true, text: 'The Nazis win **37 percent**.' }
      ] },
      notes: { minutes: 2,
        keys: ['A real photograph, 4 May 1932', 'Treaty anger alone: under 3 percent', 'Add hard times: 37 percent', '37 percent is not a majority', 'Votes for a party, not for Hitler\'s job', '1936: no force used over the Rhineland', 'Job: opened the door'],
        land: ['The photograph is from the German Federal Archives. It says the crowd gathered because payments to people out of work were delayed, and it calls the scene "unrest." It is not a line for jobs.',
          'This is the best evidence in the unit for how causes work together. The treaty was nine years old in 1928, and the Nazis won 2.6 percent. Then came the Depression. In July 1932 they won about 37 percent, more than any other party but not a majority. In January 1933 the president made Hitler chancellor.',
          'This was an election for the Reichstag, Germany\'s parliament. Germans voted for parties, and no vote made Hitler chancellor.',
          'The peace was also weak from the other side. France and Belgium had used force in 1923, when they occupied the Ruhr over unpaid reparations. But when Hitler sent troops into the Rhineland in 1936, Britain and France did not use force to stop him.',
          'So "Versailles caused World War II" is too simple. The treaty, then hard times, then choices.'],
        ask: 'Which mattered more here, the treaty or the Depression?',
        listenFor: 'Either, with the 1928 number as the test.' }
    },
    {
      phase: 'force', kind: 'cine-quote', eyebrow: 'IV · The Second War · Chose War', kc: 'Unit 7: Learning Objective I',
      title: 'An extremist government chose war.',
      template: { quote: 'Germany\'s problem can be solved only by the use of force, and this is never without attendant risk.', who: 'Hitler to his commanders, in private', when: 'From the record of a meeting, 5 November 1937', question: 'Which words show that Hitler thought force was needed?', caption: 'Picture: a road in Poland, September 1939' },
      notes: { minutes: 2,
        keys: ['Said in private, November 1937', 'Written up by Colonel Hossbach', 'Plan or big talk? Historians argue', 'Poland invaded: 1 September 1939', '"Especially" is about World War II only', 'Japan widened its war in 1937'],
        land: ['The "problem" was his wish for more land. "Attendant risk" means the danger that comes with it. Colonel Friedrich Hossbach wrote the record five days later. Historians argue about whether it shows a real plan, but it shows the aim.',
          'He was not the only one choosing. Japan\'s leaders widened their war in China in 1937. Italy had invaded Ethiopia in 1935.',
          'The College Board\'s sentence about the causes of World War II lists several and then says "especially the rise to power of fascist and totalitarian regimes." That one word gives these governments extra weight among the causes of World War II. It does not rank the causes of both wars, which is today\'s question. Students may disagree with it, with evidence.',
          'The scene is a reconstruction of a road in Poland in September 1939. At least 60 million people died in this war, most of them civilians.'],
        ask: 'The College Board says "especially." Do you agree?',
        listenFor: 'A yes or a no with evidence, and someone who asks how Hitler got the power to choose.' }
    },
    {
      phase: 'board3', kind: 'growing-chart', eyebrow: 'IV · The Second War · Your Board', kc: 'Unit 7: Learning Objective I',
      title: 'Rows 2 and 3 are full. Check rows 4 and 5.',
      footer: 'Read down **First war?** Only one answer is **no**.',
      template: null,
      notes: { minutes: 1,
        keys: ['Row 4: no in the first war', 'Row 5: chose war, both times', 'Rows 2 and 3 now have both wars', 'One row left: science'],
        land: ['Students check the second-war boxes in rows 2 and 3, then rows 4 and 5.',
          'Read down the "First war?" column. Only the weak peace and hard times say no. That does not make them unimportant. It means they need a careful claim: the most significant cause of the second war, perhaps, but not of both.'],
        ask: 'Could a cause that fails the first test still be the most significant?',
        listenFor: 'Yes, if you say which war you mean.' }
    },
    {
      phase: 'advances', kind: 'timeline', eyebrow: 'V · Science: Bread and Bombs', kc: 'KC-6.1',
      title: 'The same years were full of discovery.',
      footer: 'Communication, transportation, industry, agriculture, medicine: which of these **saved** lives?',
      template: { range: [1900, 1946], tick: 10, events: [
        { year: 1903, label: '1903', text: 'First controlled, powered airplane flight. Radio signals already cross the Atlantic.' },
        { year: 1913, label: '1913', text: 'Factory-made ammonia, using nitrogen from the air.' },
        { year: 1919, label: '1919', text: 'Two men fly the Atlantic nonstop.' },
        { year: 1928, label: '1928', text: 'A mold is seen making something that kills bacteria: penicillin.' },
        { year: 1938, label: '1938', text: 'Scientists in Berlin split the uranium atom.' },
        { year: 1945, label: '1945', text: 'One bomb destroys most of Hiroshima.' }
      ] },
      notes: { minutes: 1,
        keys: ['KC-6.1 names no weapon', 'Flight 1903; Atlantic nonstop 1919', 'Penicillin: 1928, soldiers by 1944', 'Fission to bomb: under seven years', 'New understanding, new power'],
        land: ['KC-6.1 says that science altered the understanding of the universe and the natural world (fission is the example here: a little matter can release enormous energy), and led to advances in communication, transportation, industry, agriculture and medicine. It does not name a weapon.',
          'Alexander Fleming noticed the mold in London in 1928. By 1944 penicillin was saving wounded soldiers.',
          'From splitting the atom in December 1938 to Hiroshima on 6 August 1945 was less than seven years.'],
        ask: 'Which of these would you keep, and could you keep it without the others?',
        listenFor: 'That the same knowledge does both jobs.' }
    },
    {
      phase: 'ammonia', kind: 'story-scene', eyebrow: 'V · Science: Bread and Bombs · Two Uses', kc: 'KC-6.1',
      title: 'One discovery. Bread, and bombs.',
      footer: 'Its job: it **made the wars bigger**. It did not pick the enemies.',
      template: { caption: 'Making ammonia: a reactor at Oppau, Germany', steps: [
        { label: 'The idea', text: 'Fritz **Haber** and Carl **Bosch** use nitrogen from the air to make **ammonia**.' },
        { label: 'Bread', text: 'Ammonia becomes **fertilizer**. Today it helps feed about half the people on Earth.' },
        { label: 'Bombs', text: 'When Britain\'s navy cuts off supplies, ammonia helps Germany **keep making shells**.' },
        { label: 'Its job', key: true, text: 'Without it, the first war **probably** still starts. It **might** have ended sooner.' }
      ] },
      notes: { minutes: 2,
        keys: ['A real photograph; find the worker', 'Factory production from 1913', 'Chile\'s nitrates cut off', '"Helped", never "saved" Germany', 'Some say battleships built pressure too'],
        land: ['The photograph shows an ammonia reactor being put together at the BASF company\'s works at Oppau. Find the worker near the bottom to see its size.',
          'Before the war Germany bought nitrates from Chile for fertilizer and explosives. Britain\'s navy cut that off by the end of 1914. Another way of capturing nitrogen, called cyanamide, mattered more at first, so say that ammonia from the air "helped."',
          '"Might have ended sooner" is an argument, not a fact. Historians differ on how much this mattered.',
          'A strong student may push back: the race to build battleships before 1914 built pressure. Accept it. A cause can do two jobs.',
          'Haber also led Germany\'s work on poison gas. Mention it only if asked.'],
        ask: 'Was this a good discovery?',
        listenFor: 'It is both. The people using it decided which.' }
    },
    {
      phase: 'loop', kind: 'cause-chain', eyebrow: 'VI · Weigh It · Causes on Causes', kc: 'KC-6.2',
      title: 'The causes worked on each other.',
      footer: 'The first war made causes of the second. After 1945, **overseas empires** cracked next.',
      template: { steps: [
        { tag: 'Before 1914', label: 'Old orders crack', text: 'The Ottomans lose the Balkans' },
        { tag: '1914 to 1918', label: 'The first war', text: 'Breaks the Russian, Ottoman and other empires' },
        { tag: '1919 to 1932', label: 'An angry peace', text: 'A hated treaty, then the Depression', key: true },
        { tag: '1931 to 1939', label: 'Leaders choose war', text: 'Manchuria, Ethiopia, China, Poland' },
        { tag: '1939 to 1945', label: 'The second war', text: 'Leaves Britain and France too weak to hold their empires' }
      ], links: ['so', 'then', 'then', 'so'] },
      notes: { minutes: 2,
        keys: ['KC-6.2: unprecedented worldwide conflicts', 'Go along the chain once', 'First war makes causes of the second', 'Manchuria: army officers chose', 'After 1945: overseas empires', 'That is why the car came back'],
        land: ['KC-6.2 says that peoples and states challenged the existing order in varying ways, leading to unprecedented worldwide conflicts. The chain shows that the challenges fed one another.',
          'Go along it once. Say each arrow with "because." The first war broke the empires of Russia, Austria-Hungary, Germany and the Ottomans, and left the peace that Hitler used.',
          'The last leaders on the chain did not all sit in a government. In Manchuria in 1931 army officers chose, without orders from Tokyo; Mussolini, Japan\'s leaders in 1937 and Hitler chose the rest.',
          'The footer looks ahead: after 1945 different empires crack. Britain, France and the Netherlands came out of the second war too weak to hold most of their overseas empires for long. That is Unit 8, and it is the end of KC-6.2.I: maritime empires gave way to new states by the century\'s end.',
          'The chain does not mean it had to happen. At every step someone chose.'],
        ask: 'Pick one arrow. Say it with "because."',
        listenFor: 'How one led to the other, not only that it came first.' }
    },
    {
      phase: 'remove', kind: 'equation-remove', eyebrow: 'VI · Weigh It · Take It Away', kc: 'Unit 7: Learning Objective I',
      title: 'Take one cause away. What might change?',
      footer: 'Nobody can run history again. The better **argument** wins.',
      template: { terms: [
        { word: 'Empire', without: 'Without competition for empire: probably less to fight over. But the quarrels over Morocco were settled.' },
        { word: 'Hard times', without: 'Without the Depression: the Nazis might have stayed a small party. In 1928 they won under 3 percent.' },
        { word: 'Leaders who chose war', without: 'Without them: the pressure is still there, but maybe no war.' },
        { word: 'Science', without: 'Without it: the wars probably still come, but smaller.' }
      ] },
      notes: { minutes: 2,
        keys: ['Each card is an argument, not a fact', 'Students disagree with one, with evidence', 'Listen for might and probably', 'Which removal changes most?', 'Take away one thing at a time'],
        land: ['Every line on this slide can be argued with, and should be. Ask pairs to choose one card and disagree with it, using evidence.',
          'Change one thing and keep the rest. The hard times card takes away the Depression and leaves the Treaty of Versailles in place, because 1928 shows what the treaty did without it.',
          'The cause whose removal changes the most is a strong candidate for "most significant." That is what the third test is for.',
          'Students usually split between competition for empire and the leaders who chose war. Good: the redline puts those two together.'],
        ask: 'Which card do you disagree with, and what is your evidence?',
        listenFor: 'Evidence with a place or a date in it, and a "might."' }
    },
    {
      phase: 'redline', kind: 'redline', eyebrow: 'VII · Make the Argument · Corroborate, Qualify, Modify', kc: 'Unit 7: Learning Objective I',
      title: 'Let the evidence argue back.',
      template: { claimLabel: 'One claim, revised', parts: [
        { text: 'Competition for empire' },
        { del: 'was the most significant cause of global conflict' },
        { ins: 'mattered more than the weak peace', mark: '3' },
        { text: 'because it' },
        { del: 'was there both times.' },
        { ins: 'built pressure before both wars,', mark: '1' },
        { ins: 'but it became world war only when', mark: '2' },
        { ins: 'governments chose to fight for what they wanted.' }
      ], notes: [
        { mark: '1', move: 'corroborate', text: 'Evidence that **agrees**: Morocco 1911, Manchuria 1931, Ethiopia 1935.' },
        { mark: '2', move: 'qualify', text: 'Evidence that **argues back**: the quarrels over Morocco were **settled**.' },
        { mark: '3', move: 'modify', text: 'Rewrite it to fit **both**: from "most" to "more than."' }
      ], result: 'Smaller, and **stronger**: it claims only what this evidence can show.' },
      notes: { minutes: 3,
        keys: ['6.D: corroborate, qualify, or modify', 'A claim being tested, not a fact', 'Agrees: Morocco, Manchuria, Ethiopia', 'Argues back: rivals became partners', 'Modify: fit both', 'Students must pick another cause'],
        land: ['Read the first claim without the red: "Competition for empire was the most significant cause of global conflict because it was there both times."',
          'Corroborate: more evidence that agrees. Morocco in 1911, Manchuria in 1931, Ethiopia in 1935, Hitler\'s aim of land in the east.',
          'Qualify: evidence that argues back. Morocco itself was settled. France and Russia, Britain\'s old rivals for colonies, became its partners. The second war came after governments that wanted war took power.',
          'Modify: rewrite it to fit both. The first claim said "most," but this evidence never tested empire against nationalism or against the leaders who chose war. So the new claim names the one rival it can beat: the weak peace, which came only before the second war.',
          'If a student says that the choice to fight mattered more than empire, that is a good claim. It is theirs to make in Checkpoint 2.',
          'The class has now used this cause. In Checkpoint 2 students must choose another one.'],
        ask: 'Why is the smaller claim stronger?',
        listenFor: 'It says only what the evidence shows, and it has already answered the other side.',
        ap: 'This is the complexity move on the essay rubrics: a claim that takes in evidence against itself.' }
    },
    {
      phase: 'frame', kind: 'sentence-frame', eyebrow: 'VII · Make the Argument · Sentence Frame', kc: 'Unit 7: Learning Objective I',
      title: 'Say it in one sentence.',
      footer: '**More than** makes it a ranking. **Although** lets the evidence argue back.',
      template: { frame: '{{My cause}} mattered more than {{another cause}} because {{the test it passed}}, although {{the evidence that argues back}}.', exampleLabel: 'Filled in', example: '**Competition for empire** mattered more than **the weak peace** because **it built pressure before both wars**, although **the quarrels over Morocco were settled without a great war**.' },
      notes: { minutes: 1,
        keys: ['"More than" answers "relative"', '"Because" names a test', '"Although" is the qualify move', 'The example uses the class claim'],
        land: ['The frame does the objective\'s work: a ranking, a reason and a limit.',
          'The example uses the class\'s cause. Students start their own with a different one and finish it in Checkpoint 2.'],
        ask: 'Cover the end of the example. What else could follow "although"?',
        listenFor: 'Any honest limit, such as rivals who became partners.' }
    },
    {
      retelling: true, phase: 'retell', kind: 'growing-chart', eyebrow: 'VII · Make the Argument · Retell It', kc: 'KC-6.2',
      title: 'Six causes, three tests.',
      footer: 'Pick **two rows**. Say which mattered **more**, and why.',
      template: null,
      notes: { minutes: 4,
        keys: ['Check row 6, then hide the slide', 'Rebuild it from memory in pairs', 'Across a row: a cause and its job', 'Two rows: a ranking with "more than"', 'Correct the myths from the rows', 'Other rankings can win'],
        land: ['This is the slide the lesson drives toward. Check row 6, then hide it and have pairs rebuild the board from memory: six rows, four columns, a few words each.',
          'Then one partner picks two rows and says which mattered more, with a "because." The other partner argues back with "although."',
          'Correct the myths here. One murder caused World War I? Read across row 5: leaders chose. Versailles made World War II certain? Row 4: hated in 1928 too, with under 3 percent of the vote. Science causes wars? Row 6: it made them bigger.',
          'The last column is our judgment. Students may write something else, if they can defend it.'],
        ask: 'Which row would you defend?',
        listenFor: 'A ranking with evidence, and an answer to the best evidence against it.' }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Work Time · Modules 05, 06, 07, 10', title: 'Now you do the history.',
      footer: 'In this order. Checkpoint 2 not finished in class? It is homework.',
      template: { modules: [
        { code: 'Module 05', name: 'Skill Builder', note: 'Test a claim about dictators.', url: '../unit-7/lesson-7-9-causation-global-conflict.html#modules' },
        { code: 'Module 06', name: 'Checkpoint 1', note: 'On your own, no coach.', url: '../unit-7/lesson-7-9-causation-global-conflict.html#modules' },
        { code: 'Module 07', name: 'Evidence Lab', note: 'Six causes, six real sources.', url: '../unit-7/lesson-7-9-causation-global-conflict.html#modules' },
        { code: 'Module 10', name: 'Checkpoint 2', note: 'Draft, work with Socrates, revise.', url: '../unit-7/lesson-7-9-causation-global-conflict.html#modules' }
      ] },
      notes: { minutes: 28,
        keys: ['All four, in this order', 'Skill Builder: corroborate, qualify, modify', 'Checkpoint 1: two wars, two jobs', 'Evidence Lab: one card per cause', 'Checkpoint 2: not competition for empire', 'Unfinished Checkpoint 2 = homework'],
        land: ['These four modules, with the First & 10, are the lesson\'s required work. Each button opens the lesson page.',
          'The Skill Builder (Module 05) repeats the redline moves on a different claim: that dictators mattered most because they chose war. The evidence that argues back is in AndersonLogic-OS (private), Assessments/Units-4-6-7-Teacher-Answer-Notes.md.',
          'Checkpoint 1 (Module 06), with no coach, asks for one cause of each war, its job, and how it did that job (the board does not say how), then what was new the second time. Checkpoint 2 (Module 10) is the learning objective: a ranking, tested. Socrates is told that the reasoning process is Causation; the AP skill students practice is 6.D, Argumentation.',
          'Early finishers, optional: the Primary Source (Module 08), Du Bois in 1915, or the Causation Matrix (Module 09).'],
        ask: 'Does your claim say "more than"?',
        listenFor: 'Checkpoint 1: a job and evidence for each cause. Checkpoint 2: an ending that is different from the beginning.' }
    },
    {
      phase: 'close', kind: 'frame-subtitle', kc: 'Unit 7: Learning Objective I',
      title: 'Two of these allies came out of the war stronger than everyone else. Which causes would still be there?',
      subtitle: 'Churchill of Britain, Roosevelt of the United States and Stalin of the Soviet Union at Yalta, February 1945.',
      notes: { minutes: 2,
        keys: ['A real photograph, Yalta, February 1945', 'Left to right: Churchill, Roosevelt, Stalin', 'Topic in one sentence: jobs, tests, claim', 'Hand off to Unit 8'],
        land: ['The photograph was taken at Yalta, in the Soviet Union, in February 1945. The war in Europe ended three months later.',
          'First have students say the topic in one sentence: causes did different jobs, and you prove which mattered most by testing it.',
          'The two are the United States and the Soviet Union. Britain won too, but came out deeply in debt, with an empire it could not hold for long. Leave the question open: Topic 8.1 starts there.'],
        ask: 'Which causes on your board would still be there in 1946?',
        listenFor: 'Rivalry for power, old orders breaking overseas, science. Let them argue.' }
    }
  ]
};

/* The cause board: one list, shown a few rows at a time (phases board1, board2
 * and board3) and in full on the retelling slide. */
(function () {
  const T = window.BEHISTORICAL_TEACHING;
  const columns = ['Its job', 'First war?', 'Second war?', 'Take it away?'];
  const full = [
    { name: 'Old orders breaking', cells: ['==Opened the door==', 'Yes: the ==Balkans==', 'Yes: China, ==Manchuria==', 'Fewer openings, ==maybe==. Mexico: not enough alone'] },
    { name: 'Competition for empire', cells: ['==Built the pressure==', 'Yes: ==Morocco==', 'Yes: ==Manchuria, Ethiopia==, land in the east', 'Less to fight over, ==probably=='] },
    { name: 'Nationalism, alliances', cells: ['Built the pressure; ==made it bigger==', 'Yes: ==Serbia==; Germany\'s promise', 'Yes: ==more extreme==; pact with ==Poland==', '1914 ==might== stay a Balkan war'] },
    { name: 'Weak peace, hard times', cells: ['==Opened the door==', '==No==: they came after', 'Yes: Versailles; ==six million== out of work', 'No Depression: Nazis ==might== stay small'] },
    { name: 'Governments choosing war', cells: ['==Chose war==', 'Yes: risks in ==several capitals==', 'Yes: ==conquest== by force', 'Pressure, but ==maybe== no war'] },
    { name: 'Science and technology', cells: ['==Made it bigger==', 'Yes: ==ammonia==, made from 1913', 'Yes: ==fission==, 1938; then the bomb', 'War ==probably== still comes, but smaller'] }
  ];
  const row = (i, state, cells) => ({ name: full[i].name, state: state, cells: cells || full[i].cells });
  const next = i => ({ name: full[i].name, state: 'next' });
  const firstWarOnly = i => [full[i].cells[0], full[i].cells[1], '...', full[i].cells[3]];
  const board = {
    board1: [row(0, 'now'), next(1), next(2), next(3), next(4), next(5)],
    board2: [row(0, 'done'), row(1, 'now', firstWarOnly(1)), row(2, 'now', firstWarOnly(2)), next(3), next(4), next(5)],
    board3: [row(0, 'done'), row(1, 'done'), row(2, 'done'), row(3, 'now'), row(4, 'now'), next(5)],
    retell: [row(0, 'done'), row(1, 'done'), row(2, 'done'), row(3, 'done'), row(4, 'done'), row(5, 'now')]
  };
  T.slides.forEach(s => { if (board[s.phase]) s.template = { rowLabel: 'Cause', columns: columns, rows: board[s.phase] }; });
})();
