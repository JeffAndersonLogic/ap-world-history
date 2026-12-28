/*
 * Topic 7.8 canonical Teaching OS source.
 * CED: Fall 2026 p. 137 (scripts/lib/ced-source/unit-7.js). Learning
 * objective H (Social Interactions and Organization): explain the various
 * causes and consequences of mass atrocities in the period from 1900 to the
 * present. One Key Concept, KC-6.2.III.C: "The rise of extremist groups in
 * power led to the attempted destruction of specific populations, notably the
 * Nazi killing of the Jews in the Holocaust during World War II, and to other
 * atrocities, acts of genocide, or ethnic violence."
 * Reasoning process: Causation. Suggested skill: 5.B, explain how a historical
 * development or process relates to another.
 * Story: docs/TOPIC-7-8-STORY-DRAFT.md, approval delegated to the independent
 * reviewer loop (Jeff's standing rule of 2026-10-12). First & 10 "A Crime
 * Without a Name" is written from the same story, and this deck retells it.
 * Wall version: Extremists used power against whole peoples. The world named the
 * crime. Naming it did not stop it.
 * Retelling slide: the case chart, five rows (phase 'retell').
 *
 * Note-taking: one chart, five cases, three questions (who held power, why this
 * group, why then). It appears after section II, after section III and full on
 * the retelling slide. The cases do NOT share one mechanism: the deep audit's
 * repair, and the reason the columns are questions and not a formula.
 *
 * 5.B is modeled on the thread from the Armenians to the word and the law
 * (phases 'thread' and 'connect'). The Skill Builder asks students to do it
 * from the Convention forward, so the deck never writes that sentence.
 *
 * Pictures: real photographs of places, objects and memorials, and one
 * portrait. No slide shows violence, a dead person or a person being harmed, and
 * there are no AI pictures. Credits: topic-7-8-presentation-assets.js.
 *
 * Class dates: none on the schedule yet. Required modules: 02 First & 10, 05
 * Skill Builder, 06 Checkpoint 1, 07 Evidence Lab and 10 Checkpoint 2. The
 * Primary Source and the Causes and Consequences Matrix are optional. There is
 * no role-play for this topic, on purpose. When the schedule lists 7.8, its
 * modules must match outline.required and the Work Time pad.
 */
(function(){
const KC = 'KC-6.2.III.C';
const LO = 'Unit 7: Learning Objective H';
const LESSON = '../unit-7/lesson-7-8-mass-atrocities.html#modules';
const ROWS = {
  armenians: { name: 'Armenians', note: '1915', cells: ['==Young Turks==, Ottoman Empire', 'Christians, in the way of a ==Turkish nation==', 'World war; ==blamed for a defeat==, January 1915'] },
  ukraine: { name: 'Ukraine', note: '1932 to 1933', cells: ['==Stalin== and the Soviet Communists', 'Peasants who fought back; ==fear of a separate Ukraine==. Still argued', '==Grain== wanted for cities and factories'] },
  holocaust: { name: 'Holocaust', note: '1933 to 1945', cells: ['==Hitler== and the Nazis', 'A ==false idea of race==: Jews as the enemy inside', '==War==: conquest puts millions of Jews under Nazi rule'] },
  cambodia: { name: 'Cambodia', note: '1975 to 1979', cells: ['The ==Khmer Rouge==', 'Did not fit a ==nation of farmers==: city people, monks, Vietnamese, Cham', 'They had just ==won a civil war==, and wanted a new society at once'] },
  rwanda: { name: 'Rwanda', note: '1994', cells: ['==Hutu extremists== in the government', 'Falsely blamed as ==helpers of the invading army==', 'War since 1990; a ==peace deal== they would not accept'] }
};
const ORDER = ['armenians', 'ukraine', 'holocaust', 'cambodia', 'rwanda'];
const chart = (done, now) => ({
  rowLabel: 'Case', columns: ['Who held power?', 'Why this group?', 'Why then?'],
  rows: ORDER.map(k => done.includes(k) ? { ...ROWS[k], state: 'done' } : now.includes(k) ? { ...ROWS[k], state: 'now' } : { name: ROWS[k].name, note: ROWS[k].note, state: 'next' })
});

window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '7.8',
    minutes: 90,
    title: 'Mass Atrocities After 1900',
    subtitle: 'Extremists used power against whole peoples. The world named the crime. Naming it did not stop it.',
    essentialQuestion: 'Why did mass atrocities happen after 1900, and what followed from them?',
    apFocus: 'Causation, with Making Connections 5.B',
    endTarget: 'Students can explain why extremist groups in power attacked particular groups of people, with a different reason and a different moment for each case (the Armenians, Ukraine, the Holocaust, Cambodia, Rwanda). They can explain the consequences: the dead and the survivors, the word genocide, the Convention of 1948 and the courts. They can explain how one development is connected to another.'
  },

  priorities: {
    must: [
      'The Holocaust is the case the Key Concept names. Give it the most time.',
      'Two causal questions for every case: why this group, and why then? The answers differ. Never teach one recipe for all five.',
      'Consequences are half the objective: people, a word, a law, courts.',
      'Say what is argued about. Most historians call the Armenian case genocide and Turkey\'s government does not. Historians still disagree about intent in Ukraine.',
      'Model 5.B on the thread: the Armenians, Lemkin\'s question, the word, the law.'
    ],
    should: [
      'Tell students before class starts that today is hard, and that they may step out.',
      'Use the victims\' own words where you can (Dawid Graber).',
      'Say "Hutu extremists," never "the Hutu"; "the Nazis and those who helped them," never "the Germans" alone.'
    ],
    could: [
      'Point students who want more depth to the deep reading.',
      'Offer the Primary Source (the Genocide Convention) or the Causes and Consequences Matrix to early finishers.',
      'Leave 7.9\'s question open: which causes of global conflict mattered most?'
    ]
  },

  outline: {
    required: ['02 First & 10', '05 Skill Builder', '06 Checkpoint 1', '07 Evidence Lab', '10 Checkpoint 2'],
    sections: [
      { label: 'I', title: 'A crime with no name', kc: LO, points: [
        'Berlin, 1921: Tehlirian and Talaat Pasha',
        'Raphael Lemkin\'s question',
        'Two questions for every case: why this group? why then?'
      ] },
      { label: 'II', title: 'Before the law: Armenians and Ukraine', kc: KC, points: [
        'Armenians, 1915: a nationalist idea, a defeat, a deportation',
        'What the world knew in 1915',
        'Ukraine, 1932 and 1933: grain taken, the border closed',
        'What did Stalin\'s government intend?'
      ] },
      { label: 'III', title: 'The Holocaust', kc: KC, points: [
        'What was there before: Jewish Warsaw',
        'A lie about race, then a law (1935), then violence (1938)',
        'War: shootings from June 1941, then killing centers',
        'The offices that did the work; two out of three Jews in Europe',
        'Resistance: with weapons and with paper'
      ] },
      { label: 'IV', title: 'A word and a law', kc: LO, points: [
        'Churchill, 1941; Lemkin, 1944: genocide',
        'Nuremberg: people on trial, not states',
        'The Convention, 1948: prevent and punish',
        'How one event is connected to another (5.B)'
      ] },
      { label: 'V', title: 'After the law: Cambodia and Rwanda', kc: KC, points: [
        'Cambodia, 1975 to 1979: a revolution in a hurry',
        'Rwanda: identity cards, a war, a peace deal, a radio station',
        'January 1994: a warning, and the answer'
      ] },
      { label: 'VI', title: 'What followed', kc: LO, points: [
        'Prevent and punish: check the promise',
        'Village courts; the first genocide verdict, 1998; a permanent court, 2002',
        'Retell it: five cases, three questions'
      ] }
    ],
    wrap: {
      title: 'Put it together',
      columns: ['Why this group?', 'Why then?'],
      rows: [
        { label: 'Armenians', cells: ['In the way of a Turkish nation', 'World war and a defeat, 1915'] },
        { label: 'Ukraine', cells: ['Peasants; a separate Ukraine (still argued)', 'Grain for cities and factories'] },
        { label: 'Holocaust', cells: ['A false idea of race', 'War and conquest'] },
        { label: 'Cambodia', cells: ['"Enemies" of a new society', 'Victory in a civil war'] },
        { label: 'Rwanda', cells: ['Tutsi called the enemy', 'War and a peace deal'] }
      ]
    },
    vocabulary: [
      { term: 'Mass Atrocity', def: 'Terrible violence, on purpose, against a very large number of people.' },
      { term: 'Extremist', def: 'A person who will use any means, violence included, to force their idea of how a country should be.' },
      { term: 'Young Turks', def: 'The nationalist group that controlled the Ottoman government during World War I.' },
      { term: 'Deportation', def: 'Forcing people to leave the place where they live.' },
      { term: 'Blacklist', def: 'In Ukraine, a list of villages cut off from all goods because they had not handed over enough grain.' },
      { term: 'Holocaust', def: 'The murder of six million Jews by Nazi Germany and those who helped it.' },
      { term: 'Antisemitism', def: 'Hatred of Jews.' },
      { term: 'Ghetto', def: 'A crowded, closed-off part of a city where the Nazis forced Jews to live.' },
      { term: 'Genocide', def: 'The attempt to destroy a group of people because of who they are.' },
      { term: 'Genocide Convention', def: 'The agreement of 1948 in which countries promised to prevent and punish genocide.' },
      { term: 'Khmer Rouge', def: 'The Communist army that ruled Cambodia from 1975 to 1979.' },
      { term: 'Tutsi', def: 'A minority group in Rwanda, the main target of the genocide of 1994.' },
      { term: 'International Criminal Court', def: 'A permanent court, open since 2002, that can try people for genocide and other grave crimes.' }
    ],
    watch: [
      { myth: '"All genocides happen for the same reasons."', fix: 'Extremists held power every time. Which group they chose, and what gave them the chance, was different.' },
      { myth: '"The Holocaust began with the camps."', fix: 'It began with lies and laws. Mass murder began during the war, with shootings in 1941.' },
      { myth: '"Jews did not resist."', fix: 'Many did: with weapons in Warsaw and elsewhere, and by hiding, helping and keeping records.' },
      { myth: '"Rwanda was an ancient tribal hatred."', fix: 'Hutu and Tutsi shared a language and lived as neighbors. Colonial rule hardened the line; extremists used it.' },
      { myth: '"Radio told all Hutu to kill, and all Hutu did."', fix: 'Many took part and many refused. Hutu who stood against the killing were murdered too.' },
      { myth: '"The 1948 law ended genocide."', fix: 'It did not prevent Cambodia or Rwanda. It did make trials for genocide possible.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the objective, the myths, care for the room.', students: 'Not projected.', slide: 1 },
    { id: 'beready', label: 'BeReady', range: '0-4', minutes: 4, teacher: 'Retrieve 7.7, 7.4 and 7.1.', students: 'Answer from memory.', slide: 2 },
    { id: 'question', label: 'The Question', range: '4-5', minutes: 1, teacher: 'A memorial, and the question.', students: 'Say what a memorial is for.', slide: 3 },
    { id: 'roadmap', label: 'Road Map', range: '5-6', minutes: 1, teacher: 'Read the six headers. Say today is hard.', students: 'Draw the empty chart.', slide: 4 },
    { id: 'first10', label: 'First & 10', range: '6-19', minutes: 13, teacher: 'Read "A Crime Without a Name" in class.', students: 'Read, answer three questions, rate confidence.', slide: 5 },
    { id: 'berlin', label: 'I: No Name', range: '19-22', minutes: 3, teacher: 'Berlin, then Lemkin\'s question.', students: 'Learn the two causal questions.', slide: 6 },
    { id: 'armenia', label: 'II: Before the Law', range: '22-33', minutes: 11, teacher: 'Two cases, two questions each.', students: 'Rows 1 and 2 of the chart.', slide: 8 },
    { id: 'warsaw', label: 'III: The Holocaust', range: '33-46', minutes: 13, teacher: 'Before, laws, war, offices, resistance.', students: 'Row 3 of the chart.', slide: 15 },
    { id: 'thread', label: 'IV: A Word, a Law', range: '46-52', minutes: 6, teacher: 'The word, the trial, the Convention; model 5.B.', students: 'Connect two events with "because."', slide: 23 },
    { id: 'phnompenh', label: 'V: After the Law', range: '52-59', minutes: 7, teacher: 'Cambodia, then Rwanda and the warning.', students: 'Rows 4 and 5.', slide: 27 },
    { id: 'promise', label: 'VI: What Followed', range: '59-65', minutes: 6, teacher: 'Check the promise; then the chart.', students: 'Retell in pairs.', slide: 32 },
    { id: 'worktime', label: 'Work Time', range: '65-88', minutes: 23, teacher: 'Launch four modules, then circulate.', students: 'Skill Builder, Checkpoint 1, Evidence Lab, Checkpoint 2.', slide: 35 },
    { id: 'close', label: 'Landing', range: '88-90', minutes: 2, teacher: 'One sentence, a quiet moment, the hand-off to 7.9.', students: 'Say the topic in one sentence.', slide: 36 }
  ],

  quickLaunch: [
    { label: 'Student Lesson 7.8', url: '../unit-7/lesson-7-8-mass-atrocities.html' },
    { label: 'First & 10', url: '../unit-7/first-and-10-topic-7-8-mass-atrocities-capture.html' },
    { label: 'Deep Reading', url: '../unit-7/deep-reading-topic-7-8-mass-atrocities.html' }
  ],
  projection: { storageKey: 'behistorical-topic-7-8-slide', title: 'Topic 7.8 Presentation', file: 'present-topic-7-8.html' },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'Extremists used power against whole peoples. The world named the crime. Naming it did not stop it.',
      subtitle: 'Causation, with Making Connections 5.B. One learning objective, one Key Concept, five cases.',
      notes: {
        minutes: 2,
        keys: ['Spine: power, a target, a word, a law', 'Two questions: why this group? why then?', 'Never one recipe for all five', 'The Holocaust gets the most time', 'Consequences are half the objective', 'Warn students; allow them to step out', 'No pictures of violence in this deck'],
        land: [
          'CED p. 137. Learning objective H: explain the various causes and consequences of mass atrocities in the period from 1900 to the present. KC-6.2.III.C: "The rise of extremist groups in power led to the attempted destruction of specific populations, notably the Nazi killing of the Jews in the Holocaust during World War II, and to other atrocities, acts of genocide, or ethnic violence."',
          'Only the Holocaust is required by name. The Armenians, Ukraine, Cambodia and Rwanda are optional examples. This lesson uses all four because the objective says "various causes," and each case has a different one.',
          'Care for the room. Some students may have family who lived through one of these events, or another like them. Say at the start what the lesson is about, that they may step out, and whom they can talk to. There is no role-play for this topic, on purpose, and no slide shows violence.',
          'Myths to listen for: all genocides have the same causes; the Holocaust began with the camps; Jews did not resist; Rwanda was an ancient tribal hatred; the 1948 law ended genocide.'
        ],
        ask: 'Which case do you know least about? Read its section of the deep reading before class.',
        listenFor: 'For you, not for students.',
        ap: 'The CED\'s reasoning process is Causation. The suggested skill is 5.B, explaining how one development relates to another.'
      }
    },
    {
      phase: 'beready', kind: 'beready-recall', eyebrow: 'BeReady · No Notes',
      title: 'Pull the last topics back from memory.',
      template: {
        questions: [
          { label: 'Topic 7.7', text: 'Name one way World War II put ordinary people, not only soldiers, in danger.' },
          { label: 'Topic 7.4', text: 'What did Stalin\'s government take from farmers, and what followed?' },
          { label: 'Topic 7.1', text: 'What kind of empire was the Ottoman Empire: one people, or many?' }
        ],
        turn: 'In Topic 7.7 governments used all their power to fight other countries. What happened when extremists turned that power on **a group of people**?'
      },
      notes: {
        minutes: 4,
        keys: ['Fast answers, no reteaching', '7.7: bombing, hunger, forced labor', '7.4: land and grain; famine', '7.1: many peoples', 'Then say what today is about'],
        land: [
          'No notes. Take fast answers and do not reteach.',
          'Accept: bombing of cities, hunger, forced labor or occupation (7.7); land, animals and grain, then a famine that killed at least 5 million people (7.4); many peoples and religions (7.1).',
          '7.1 and 7.4 return in section II, and 7.7 returns in section III. Then tell students plainly that today is about people who were killed because of the group they belonged to, and that they may step out if they need to.'
        ],
        ask: 'Why might a government with many peoples decide that one of them is a problem?',
        listenFor: 'An idea that the nation should be only one people. Keep it for section II.',
        ap: 'Retrieval plus bridge: the same total power, pointed at a group instead of an enemy country.'
      }
    },
    {
      phase: 'question', kind: 'frame-subtitle',
      title: 'Why did mass atrocities happen after 1900, and what followed from them?',
      subtitle: 'The Armenian Genocide Memorial in Yerevan, Armenia, photographed in April 2023.',
      notes: {
        minutes: 1,
        keys: ['A modern photograph, April 2023', 'A memorial is a consequence', 'Twelve slabs lean over a flame', 'Take ideas; do not answer yet'],
        land: [
          'The photograph is modern. The memorial opened in Yerevan, the capital of Armenia, in 1967. A tall spire stands beside a ring of twelve leaning slabs, at the bottom of the picture, and a flame burns inside the ring.',
          'Mass atrocity: terrible violence, on purpose, against a very large number of people. The question has two halves, causes and consequences. A memorial belongs to the second half.'
        ],
        ask: 'Who is a memorial for?',
        listenFor: 'The dead, the survivors, and people who were not there. All three answers are good.'
      }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Today\'s Road Map', title: 'Where we are going today.',
      template: {
        question: 'Why did mass atrocities happen after 1900, and what followed from them?',
        stops: [
          { label: 'I', text: 'A crime with no name' },
          { label: 'II', text: 'Before the law: Armenians and Ukraine' },
          { label: 'III', text: 'The Holocaust' },
          { label: 'IV', text: 'A word and a law' },
          { label: 'V', text: 'After the law: Cambodia and Rwanda' },
          { label: 'VI', text: 'What followed' }
        ],
        thenLabel: 'Then',
        then: 'Skill Builder · Checkpoint 1 · Evidence Lab · Checkpoint 2'
      },
      notes: {
        minutes: 1,
        keys: ['Read the six headers aloud', 'II, III, V: causes, case by case', 'I, IV, VI: the thread and what followed', 'Students draw a chart: 5 rows, 3 columns'],
        land: [
          'Read the headers aloud. Every story slide names its section.',
          'Have students draw the chart now: five rows (Armenians, Ukraine, Holocaust, Cambodia, Rwanda) and three columns (Who held power? Why this group? Why then?). They fill it from the reading and check it on the slides.'
        ],
        ask: 'Which word divides the road map into two halves?',
        listenFor: 'Law: before the law, after the law.'
      }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10',
      title: 'Read for two questions: why this group, and why then?',
      subtitle: 'Draw a chart: five cases down the side. Across the top: Who held power? Why this group? Why then?',
      action: { label: 'Open First & 10', url: '../unit-7/first-and-10-topic-7-8-mass-atrocities-capture.html' },
      notes: {
        minutes: 13,
        keys: ['Read "A Crime Without a Name" in class', 'Chart: who, why this group, why then', 'Q1 and Q2 Causation; Q3 Making Connections', 'Answers reach Canvas via Gather'],
        land: [
          'Students read in class. It is a hard reading. Let it be quiet. The slides that follow retell it with evidence, so they are retrieval, not a first telling.',
          'Circulate for students who write the same reason in every row. Point them to the callouts, which say how the cases differ.',
          'Question 01 asks for two cases. Question 02 asks about the steps of the Holocaust. Question 03 connects something after 1948 to a promise in the Convention.'
        ],
        ask: 'Which row was hardest to fill in?',
        listenFor: 'Often Ukraine, because historians still argue about why. That is a good answer.'
      }
    },
    {
      phase: 'berlin', kind: 'story-steps', eyebrow: 'I · A Crime With No Name', kc: LO,
      title: 'Two killings, two answers from the law.',
      footer: 'What did the law do about the **one** death? What did it do about the **many**?',
      template: {
        steps: [
          { label: '1915', text: 'Talaat Pasha\'s government deports and kills huge numbers of **Armenians**.' },
          { label: 'July 1919', text: 'An Ottoman court sentences him to **death**. He is already in Germany.' },
          { label: 'March 1921', text: 'Soghomon Tehlirian, an Armenian, **shoots Talaat** in Berlin.' },
          { label: 'June 1921', key: true, text: 'A German jury lets Tehlirian **go free**. No country has punished Talaat.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['Talaat Pasha: a top Ottoman leader', 'Sentenced in his absence, July 1919', 'Shot in Berlin, March 1921', 'Do not celebrate the killing', 'The gap: no law reached a government'],
        land: [
          'Talaat was one of the three most powerful men in the Ottoman government during World War I. After the defeat he escaped to Germany. In July 1919 a court in Constantinople sentenced him to death in his absence.',
          'Tehlirian shot him in Berlin on 15 March 1921 and was tried in June. The jury found him not guilty.',
          'The point is not that the shooting was right. It is that an Ottoman court had sentenced Talaat, but could not carry out the sentence, and no law between countries named what his government did.'
        ],
        ask: 'What was missing in 1921?',
        listenFor: 'A law, or a court, that could reach a leader for killing his own people.'
      }
    },
    {
      phase: 'lemkin', kind: 'source-quote', eyebrow: 'I · A Crime With No Name · The Question', kc: LO,
      title: 'A student asks a question.',
      footer: 'He wrote this down **many years later**, remembering his student days.',
      template: {
        quote: 'Why is a man punished when he kills another man, yet the killing of a million is a lesser crime than the killing of an individual?',
        attribution: { author: 'Raphael Lemkin', work: 'Totally Unofficial', year: 'autobiography, written in the 1950s' },
        notice: 'He is asking about **the law**. What answer would you give him?'
      },
      notes: {
        minutes: 2,
        keys: ['Polish Jewish student, later a lawyer', 'Remember this question all day', 'Two causal questions for each case', 'Why this group? Why then?'],
        land: [
          'Raphael Lemkin was a Polish Jew who was a student in the early 1920s and took his law degree a few years later. He wrote his life story near the end of his life, and it was published long after his death. So this is a memory, and the footer says so.',
          'In the book the question comes when he reads that Britain has freed the Ottoman suspects it was holding on the island of Malta. Then he tells the story of the Berlin trial, which made the question sharper.',
          'The answer Lemkin remembers getting was that a government could do as it liked with people under its own rule. No law between countries said otherwise.',
          'Now give students the two questions for every case. Why this group: what did the people in power say was wrong with them? Why then: what was happening that gave the leaders their chance?'
        ],
        ask: 'Why did the law have no answer?',
        listenFor: 'Laws punished people, and here a government was the killer.'
      }
    },
    {
      phase: 'armenia', kind: 'cause-chain', eyebrow: 'II · Before the Law · The Armenians', kc: KC,
      title: 'An idea, a war, a defeat, a deportation.',
      footer: 'Most Armenian soldiers had been **loyal**. Some Armenians had joined the Russians. The leaders blamed **them all**.',
      template: {
        steps: [
          { label: 'The idea', text: 'The **Young Turks** want a nation that is Turkish and Muslim. Armenians are Christians.' },
          { label: 'January 1915', text: 'Russia badly beats an Ottoman army near Armenian towns.' },
          { label: 'The blame', key: true, text: 'Leaders call Armenians **traitors**, as a people.' },
          { label: 'April and May', text: 'Leaders arrested; then families marched toward the **desert** of Syria.' }
        ],
        links: ['then', 'so', 'then']
      },
      notes: {
        minutes: 2,
        keys: ['About 1.5 million Armenians in the empire', 'Young Turks: nationalists in control', 'Why them: a Turkish, Muslim nation', 'Why then: war and a defeat', '664,000 to 1.2 million dead'],
        land: [
          'Why this group: a nationalist idea. The Young Turks wanted a nation that was Turkish and Muslim, and the Armenians, most of them Christians, lived in the east of the empire in large numbers.',
          'Why then: the war. In January 1915 the Ottoman Third Army lost more than half its soldiers to the Russians and the winter. Leaders blamed Armenian traitors. The United States Holocaust Memorial Museum says Armenian soldiers "generally fought loyally and bravely." Some Armenians had joined Russian forces, and an armed group held the city of Van that spring.',
          'On 24 April 1915 about 240 Armenian leaders were arrested in Constantinople. Deportations of families began that spring and spread across the empire, even far from the fighting. Many people were killed on the way; many died of hunger, thirst and disease.',
          'At least 664,000 people died, and possibly as many as 1.2 million. If a student has heard 1.5 million, that is the high end of the estimates, and close to the number of Armenians in the empire by the museum\'s count.'
        ],
        ask: 'Which box explains why this group? Which explains why then?',
        listenFor: 'The idea of the nation; the war and the defeat.'
      }
    },
    {
      phase: 'knew', kind: 'telegram-stack', eyebrow: 'II · Before the Law · What the World Knew', kc: KC,
      title: 'The world knew in 1915.',
      template: {
        messages: [
          { date: '24 May 1915', from: 'Britain, France, Russia', to: 'the Ottoman government', quoted: true, text: '... they will hold personally responsible [for] these crimes all members of the Ottoman Government ...', effect: 'A promise to **punish**.' },
          { date: '16 July 1915', from: 'The US ambassador', to: 'Washington', quoted: true, key: true, text: '... a campaign of race extermination is in progress under a pretext of reprisal against rebellion.', effect: 'Protests do **not** stop it. A **pretext** is a false reason.' },
          { date: '1919 to 1921', from: 'After the war', to: 'the leaders', text: 'Ottoman courts sentence several leaders to death. Most have already left the country.', effect: 'The Allies\' promise is **not kept**.' }
        ],
        source: 'Slip 1: Foreign Relations of the United States, 1915, Supplement. Slip 2: Henry Morgenthau, telegram 858, US National Archives.'
      },
      notes: {
        minutes: 2,
        keys: ['Three enemies of the Ottomans promise justice', 'Morgenthau: the US was still neutral', 'Pretext: a false reason', 'Most leaders escaped punishment'],
        land: [
          'Slip 1 is from Britain, France and Russia, who were at war with the Ottomans. The word in brackets was missing from the printed text.',
          'Slip 2 is from Henry Morgenthau, the American ambassador. In 1915 the United States was not in the war, which makes him a useful witness. He was reporting what eyewitnesses had told him.',
          'He sees through the government\'s explanation. The government said it was answering a rebellion; he says that reason is a pretext.'
        ],
        ask: 'Which of the first two sources would you trust more, and why?',
        listenFor: 'The ambassador, because his country was neutral. Or: both agree, although they had different reasons to write.'
      }
    },
    {
      phase: 'orphans', kind: 'story-scene', eyebrow: 'II · Before the Law · What Followed', kc: KC,
      title: 'The children who lived.',
      footer: 'That is what Turkey\'s **government** says. It does **not** mean historians are split in half.',
      template: {
        side: 'left',
        caption: 'They stand so that they spell "America we thank you." Alexandropol, now Gyumri, Armenia',
        steps: [
          { label: 'The dead', text: 'At least **664,000** people, possibly as many as 1.2 million.' },
          { label: 'The living', text: 'Survivors begin again in other lands. An American charity runs this **orphanage**.' },
          { label: 'The name', key: true, text: 'Most historians call it a **genocide**. The government of Turkey says it was not.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['A real photograph; year not certain', 'Children spell AMERICA WE THANK YOU', 'Near East Relief, an American charity', 'The argument about the name goes on'],
        land: [
          'The photograph is real. Hundreds of children at an orphanage in Alexandropol, now the Armenian city of Gyumri, stand so that they spell out AMERICA WE THANK YOU. The sign on the building says Near East Relief, an American charity. The year is not certain, so do not give one.',
          'Consequences: the dead, the orphans, families scattered across the world, and an argument about a name. Turkey\'s Foreign Ministry says it is "legally unfounded" to call the events of 1915 a genocide. Most scholars who study it disagree.'
        ],
        ask: 'Why would a government today still argue about a word for something that happened in 1915?',
        listenFor: 'The word means a crime, and someone is responsible for a crime.'
      }
    },
    {
      phase: 'ukraine', kind: 'story-steps', eyebrow: 'II · Before the Law · Ukraine', kc: KC,
      title: 'Ukraine: how policy became famine.',
      footer: 'Most historians agree on this part: the government\'s **own policies** caused the famine.',
      template: {
        steps: [
          { label: '1932', text: 'Villages are told to hand over **more grain** than they can spare.' },
          { label: 'November 1932', text: 'Villages that fall short go on a **blacklist**. No goods may reach them.' },
          { label: 'January 1933', key: true, text: 'Stalin orders police to stop peasants from **leaving Ukraine**.' },
          { label: 'By the end', text: 'About **3.5 to 3.9 million** people are dead in Ukraine.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['7.4 taught the farms; this is why', 'Quota, blacklist, closed border', 'Ukrainian writers and teachers arrested', 'Kazakhstan lost a larger share', 'Policy caused it: most agree'],
        land: [
          'Topic 7.4 told how the state took over the farms and how at least 5 million people died across the Soviet Union. It left one question for today: what did the government intend?',
          'The steps are in the documents. A decree of 18 November 1932 ordered "immediate suspension of delivery of goods" to blacklisted places. An order of 22 January 1933, signed by Stalin and Molotov, stopped peasants from leaving Ukraine and the Kuban, a region next to it where many Ukrainians lived.',
          'In the same years the police arrested thousands of Ukrainian writers, teachers and church leaders.',
          'Be fair to the whole Soviet Union: millions died outside Ukraine, and Kazakhstan lost about a quarter of its people, a larger share than Ukraine.'
        ],
        ask: 'Which step turned hunger into a trap?',
        listenFor: 'The order of January 1933: people could no longer leave to find food.'
      }
    },
    {
      phase: 'order', kind: 'fine-print', eyebrow: 'II · Before the Law · Read the Order', kc: KC,
      title: 'What the order says, and what it leaves out.',
      template: {
        docTitle: 'Order signed by Stalin and Molotov, 22 January 1933',
        quoted: true, notesLabel: 'What it means',
        clauses: [
          { n: '', text: '... the mass flight of peasants "for bread" ...', note: 'They know people are leaving **to find food**.' },
          { n: '', text: '... organized by enemies of Soviet rule ...', note: 'Hunger is called a **plot**.' },
          { n: '', text: '... to prevent the mass flight of peasants from Ukraine to other regions ...', note: 'The way out is **closed**.', key: true }
        ],
        missing: { text: 'The order\'s own words never say that people are starving.', note: 'A document can hide something by **not saying it**.' },
        source: 'Holodomor of 1932-33 in Ukraine (2008), excerpts, in the document reader of HREC, University of Alberta.'
      },
      notes: {
        minutes: 1,
        keys: ['Real words, translated from Russian', '"For bread": they knew', 'Hungry people called enemies', 'Not a word about starvation'],
        land: [
          'If you open the printed collection, its heading for this order says "starving villagers." That appears to be the modern editors\' heading. The order\'s own words say people leave "for bread."',
          'These are the order\'s own words in translation, shortened. The printed excerpt is not the whole order, so say "the parts we have."',
          'The leaders write "for bread" in quotation marks, as if it were an excuse. They blame "enemies of Soviet rule."',
          'A historian reads what a source says and also what it avoids.'
        ],
        ask: 'What do these words show the leaders knew?',
        listenFor: 'They knew peasants were leaving to look for bread.'
      }
    },
    {
      phase: 'intent', kind: 'balance', eyebrow: 'II · Before the Law · What Was Intended?', kc: KC,
      title: 'What did the government mean to do?',
      template: {
        jobLabel: 'The question', job: 'Intent',
        left: { tag: 'Some historians', name: 'Break the peasants', text: 'Famine struck **other regions** too. Stalin wanted grain and an end to resistance.' },
        right: { tag: 'Other historians', name: 'Destroy a people', text: 'The border was closed around **Ukraine**, and its writers and teachers were arrested.' },
        claimLabel: 'Why it matters',
        claim: 'Genocide means leaders **meant** to destroy a group. Ukraine\'s parliament said yes in 2006. Historians still argue.'
      },
      notes: {
        minutes: 2,
        keys: ['Both sides agree policy killed millions', 'The argument is about intent', 'Both sides have evidence', 'Ukraine calls it the Holodomor', 'Students may leave it open'],
        land: [
          'This is a real argument among historians, not a gap in what is known. Both sides agree that the government\'s policies killed millions of people.',
          'One side points to the hunger in Russia and Kazakhstan and to Stalin\'s fight with the peasants everywhere. The other points to the closed border and to the arrests of Ukrainian writers, teachers and church leaders in the same years. Some say it was both.',
          'Ukraine calls the famine the Holodomor, "death by hunger," and its parliament declared it a genocide in 2006. Raphael Lemkin, in 1953, called the whole attack on Ukraine a genocide.'
        ],
        ask: 'What kind of evidence would settle a question about intent?',
        listenFor: 'Words written by the leaders: orders, letters, diaries.'
      }
    },
    {
      phase: 'chart1', kind: 'growing-chart', eyebrow: 'II · Before the Law · Your Chart', kc: KC,
      title: 'Check rows 1 and 2.',
      footer: 'Same questions, **different answers**.',
      template: chart(['armenians'], ['ukraine']),
      notes: {
        minutes: 1,
        keys: ['Highlighted words are enough', 'Read down the last column', 'War in one; grain in the other', 'Leave rows 3 to 5'],
        land: ['Students check their own rows against the slide and add what is missing. The highlighted words are enough.', 'Read down the last column. The answers are not alike. That is the reason the chart has questions at the top and not a recipe.'],
        ask: 'What is different about "why then" in these two rows?',
        listenFor: 'War and a defeat; a plan that needed grain.'
      }
    },
    {
      phase: 'warsaw', kind: 'cine-lower', eyebrow: 'III · The Holocaust · Before', kc: KC,
      title: 'Before: Jewish Warsaw.',
      footer: 'Start with the people, not with how they died.',
      template: {
        beats: [
          { label: 'The picture', text: 'The **Great Synagogue** of Warsaw, Poland, before 1898.' },
          { label: 'The city', text: 'Before the war, about **3 in 10** people in Warsaw were Jewish: more than 350,000.' },
          { label: 'Germany, 1933', key: true, text: 'In Germany itself, Jews were **less than 1 in 100** people.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['Largest Jewish community in Europe', 'Schools, theaters, newspapers, shops', 'Germany: under one percent', 'Blown up, 16 May 1943'],
        land: [
          'Warsaw had the largest Jewish community in Europe, with its own newspapers, theaters, schools and political parties. Jews had lived in Poland for hundreds of years.',
          'In Germany, where the Nazis came to power, about 505,000 people were Jewish in 1933, less than one percent.',
          'This building is gone. A German general had it blown up on 16 May 1943, to mark the end of the ghetto uprising. Say that now or on the resistance slide.'
        ],
        ask: 'If Jews were less than one percent of Germany, what does that say about the claim that they were a danger to it?',
        listenFor: 'The claim was false. It was useful to the Nazis, not true.'
      }
    },
    {
      phase: 'citizen', kind: 'fine-print', eyebrow: 'III · The Holocaust · First, a Lie and a Law', kc: KC,
      title: 'How a lie became a law.',
      template: {
        docTitle: 'Reich Citizenship Law, Germany, 15 September 1935',
        quoted: true, notesLabel: 'What it means',
        clauses: [
          { n: '2.1', text: 'A Reich citizen is a subject of the state who is of German or related blood ...', note: 'Citizenship now depends on **"blood."** Jews are cut out.', key: true },
          { n: '2.3', text: 'The Reich citizen is the sole bearer of full political rights ...', note: 'No citizenship, **no vote and no full rights**.' }
        ],
        missing: { text: 'The word "Jew" is not in these two lines.', note: 'A later order said who counted as Jewish: mostly by **grandparents**, not by belief.' },
        source: 'Translation: United States Holocaust Memorial Museum.'
      },
      notes: {
        minutes: 2,
        keys: ['Antisemitism: hatred of Jews, centuries old', 'New lie: Jews as a race', 'No science behind it', 'Blamed for 1918 and hard times', 'A law, two years after 1933'],
        land: [
          'Antisemitism was centuries old in Europe. The Nazis changed it. They said that Jews were a separate race and an enemy inside the nation, and they blamed Jews for the defeat of 1918 and for the hard times that followed.',
          'None of it was true. The United States Holocaust Memorial Museum puts it plainly: "there was no scientifically valid basis to define Jews as a race."',
          'The law of September 1935 took citizenship from Jews in Germany. A second law, passed the same day, banned marriages between Jews and other Germans. In November an order defined who was Jewish mostly by the religion of a person\'s grandparents, whatever that person believed.'
        ],
        ask: 'Why would a government want to take away citizenship first?',
        listenFor: 'People without rights have nobody to protect them, and the next step is easier.'
      }
    },
    {
      phase: 'steps', kind: 'story-steps', eyebrow: 'III · The Holocaust · Step by Step', kc: KC,
      title: 'Six years of steps, before the war.',
      footer: 'At each step, **who could have said no**?',
      template: {
        steps: [
          { label: '1933', text: 'Hitler takes power. Jews are pushed out of **government jobs**.' },
          { label: '1935', text: 'The law takes away their **citizenship**.' },
          { label: 'July 1938', text: '32 countries meet at **Evian**. Almost none will take more refugees.' },
          { label: 'November 1938', key: true, text: 'More than **1,400 synagogues** burned; about 26,000 Jewish men sent to camps.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Not a plan followed step by step', 'Each step made the next easier', 'Evian: the Dominican Republic was the exception', 'November 1938: Kristallnacht', 'About 26,000, not 30,000'],
        land: [
          'Do not teach this as one plan written in 1933. Historians see policy growing harsher step by step, with each step making the next one possible.',
          'Hitler took power in January 1933 (Topic 7.6). In April a law removed Jews from government jobs. At Evian, in France, 32 countries talked about refugees; the Dominican Republic offered to take more, and no other country agreed to.',
          'On 9 and 10 November 1938 Nazis attacked Jews across Germany, Austria and the part of Czechoslovakia that Germany had taken: Kristallnacht, the night of broken glass. Police sent about 26,000 Jewish men to concentration camps because they were Jewish.'
        ],
        ask: 'Who, outside Germany, had a chance to act before the war?',
        listenFor: 'The countries at Evian. They could have taken in more people.'
      }
    },
    {
      phase: 'war', kind: 'cause-chain', eyebrow: 'III · The Holocaust · War and Murder', kc: KC,
      title: 'War turned persecution into murder.',
      footer: 'By 1945: **six million** Jews murdered, two out of every three in Europe.',
      template: {
        steps: [
          { label: 'September 1939', text: 'Germany conquers Poland. Jews are forced into **ghettos**.' },
          { label: 'June 1941', text: 'Germany invades the Soviet Union. Units shoot Jews **town by town**.' },
          { label: 'September 1941', text: 'Near **Kyiv**, 33,771 people are killed in two days.' },
          { label: 'From late 1941', key: true, text: 'Camps **built for killing**. Trains bring Jews from across Europe.' }
        ],
        links: ['then', 'so', 'then']
      },
      notes: {
        minutes: 2,
        keys: ['Conquest put millions under Nazi rule', 'Shooting came first: about 2 million', 'Kyiv: the killers\' own count', 'Killing centers: about 2.7 million', 'Wannsee planned it; did not decide it'],
        land: [
          'Why then: the war. Germany\'s conquests put millions of Jews under Nazi rule, and war hid what was done to them.',
          'The killing began with shootings, beside people\'s own towns, by German units with local helpers. About two million Jews were murdered in mass shootings and related massacres. The number for Babyn Yar, the ravine outside Kyiv, comes from the killers\' own report.',
          'Then came killing centers, camps whose purpose was murder. About 2.7 million Jews were killed in them. On 20 January 1942 fifteen officials met at Wannsee, near Berlin, to plan how offices would work together. The decision had already been made.',
          'Read the footer slowly, and stop for a moment.'
        ],
        ask: 'Why could this not have happened in 1935?',
        listenFor: 'Most of Europe\'s Jews lived outside Germany. War brought them under Nazi rule.'
      }
    },
    {
      phase: 'offices', kind: 'story-steps', eyebrow: 'III · The Holocaust · Who Did the Work?', kc: KC,
      title: 'It took far more than fanatics.',
      footer: 'Each person could say, "I only did **my part**." What is wrong with that answer?',
      template: {
        steps: [
          { label: 'Police offices', text: 'Planned the **deportations** and sent the orders.' },
          { label: 'Transport Ministry', text: 'Made the **train** timetables.' },
          { label: 'Foreign Office', text: 'Asked other governments to **hand over** their Jews.' },
          { label: 'Local helpers', key: true, text: 'Police, clerks and neighbors in many countries **took part**.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['Ordinary jobs, a terrible purpose', 'Causation: this explains how', 'Some people refused or hid Jews', 'Do not say "all Germans"'],
        land: [
          'The museum\'s own summary: the police headquarters "coordinated and directed the deportations; the Transport Ministry organized train schedules; and the Foreign Office negotiated with German-allied states about handing over their Jews."',
          'This is the causation point about scale. Hatred explains why. Offices explain how six million people could be murdered.',
          'Keep it fair. Some people hid Jews at the risk of their own lives. Many looked away. Many took part.'
        ],
        ask: 'What is wrong with "I only did my part"?',
        listenFor: 'The whole crime was made of parts. Without them it could not have happened.'
      }
    },
    {
      phase: 'victims', kind: 'ledger', eyebrow: 'III · The Holocaust · Who Was Killed', kc: KC,
      title: 'The people the Nazis murdered.',
      template: {
        open: true,
        rows: [
          { name: 'Jews', text: '**Six million**, two out of every three in Europe. This is the Holocaust.' },
          { name: 'Soviet prisoners', text: 'More than **3 million** captured soldiers, most by hunger and cold.' },
          { name: 'Roma', text: 'At least **250,000**, and perhaps twice as many.' },
          { name: 'Disabled people', text: 'At least **250,000**, children among them.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['Numbers from the Holocaust museum, Washington', 'Each number is people with names', 'Jews: marked for death everywhere', 'Others also murdered: say so'],
        land: [
          'Figures are from the United States Holocaust Memorial Museum. Roma: at least 250,000 and possibly as many as 500,000. People with disabilities: 250,000 to 300,000, including at least 10,000 children. Soviet prisoners of war: about 3.3 million.',
          'The Nazis meant to murder every Jew they could reach, in every country. That is why the word Holocaust is used for the murder of the Jews. The Nazis also killed millions of other people, Polish civilians among them.'
        ],
        ask: 'Why is it hard to think about a number this large?',
        listenFor: 'Any honest answer. Then go to the next slide, where one person speaks.'
      }
    },
    {
      phase: 'resist', kind: 'story-scene', eyebrow: 'III · The Holocaust · Resistance', kc: KC,
      title: 'Some fought with weapons. Some fought with paper.',
      template: {
        caption: 'A milk can from the buried archive, now in a museum in Washington',
        steps: [
          { label: 'Weapons', text: 'April 1943: about **700** young Jews in the Warsaw ghetto fight German forces for nearly a month.' },
          { label: 'Paper', text: 'Others collect diaries, letters and posters, and bury them in **boxes and milk cans**.' },
          { label: 'Dawid Graber, age 19', key: true, text: '"What we were unable to cry and shriek out to the world we **buried in the ground**."' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['A real milk can from the archive', 'Graber wrote this in August 1942', 'He helped bury the first part', 'He did not survive', 'Resistance: keeping the truth'],
        land: [
          'The photograph is modern; the milk can is real. It was dug up in Warsaw in December 1950 and is shown at the United States Holocaust Memorial Museum.',
          'A historian named Emanuel Ringelblum led a secret group in the ghetto that collected proof of what was being done. Dawid Graber, nineteen years old, helped bury the first part in August 1942 and left a note with it. This is his sentence. He did not live to see it found.',
          'Resistance took many forms: fighting, escaping, hiding children, teaching in secret, praying, and writing things down.'
        ],
        ask: 'How is burying papers a way to fight?',
        listenFor: 'The Nazis wanted no witnesses. The papers are witnesses.'
      }
    },
    {
      phase: 'chart2', kind: 'growing-chart', eyebrow: 'III · The Holocaust · Your Chart', kc: KC,
      title: 'Check row 3.',
      footer: 'War is in rows 1 and 3. Is it doing the **same job** in both?',
      template: chart(['armenians', 'ukraine'], ['holocaust']),
      notes: {
        minutes: 2,
        keys: ['Row 3, highlighted words', 'War in rows 1 and 3', 'Row 1: a defeat to blame on someone', 'Row 3: conquest brought victims under Nazi rule'],
        land: ['Students check row 3.', 'Use the footer question. In 1915 the war gave leaders a defeat to blame on Armenians. In 1941 conquest put millions of Jews under Nazi rule. The same word, "war," does two different jobs. That is what a good causation answer notices.'],
        ask: 'How is the war\'s job different in the two rows?',
        listenFor: 'A defeat to blame on a group; victories that put a group in reach.'
      }
    },
    {
      phase: 'thread', kind: 'diffusion-path', eyebrow: 'IV · A Word and a Law · The Thread', kc: LO,
      title: 'From a question to a law, in 27 years.',
      footer: '**Genocide**: from Greek "genos," a people, and Latin "-cide," killing.',
      template: {
        stops: [
          { place: 'The question', date: '1921', text: 'Why is a million a **lesser crime**?' },
          { place: 'No name', date: 'August 1941', text: 'Churchill on the radio: "a crime without a name."' },
          { place: 'The word', date: '1944', text: 'Lemkin, now in America, makes the word **genocide**.' },
          { place: 'The law', date: 'December 1948', text: 'The UN passes the Genocide Convention, 56 to 0.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Lemkin fled Poland in 1939', '49 of his family were murdered', 'Churchill meant shootings in the Soviet Union', 'Word 1944, law 1948'],
        land: [
          'Lemkin escaped from Poland in 1939 and reached the United States. The Nazis murdered 49 members of his family, his parents among them.',
          'Churchill said this on the radio on 24 August 1941 about German units shooting people across the Soviet Union. He did not say that Jews were the main victims.',
          'Lemkin printed the word in a book in 1944. It means the attempt to destroy a group of people because of who they are. Then he went from office to office at the new United Nations until it became law.',
          'His question is dated here to the years after 1921, as he remembered it.'
        ],
        ask: 'Why does a crime need a name before it can have a law?',
        listenFor: 'You cannot forbid, or charge someone with, something you cannot name.'
      }
    },
    {
      phase: 'nuremberg', kind: 'cine-lower', eyebrow: 'IV · A Word and a Law · Nuremberg', kc: LO,
      title: 'People on trial, not states.',
      template: {
        beats: [
          { label: 'Nuremberg, 1945 to 1946', text: '**22** Nazi leaders are tried. The court convicts 19 and acquits 3.' },
          { label: 'The judges', key: true, text: '"Crimes against international law are committed **by men, not by abstract entities** ..."' },
          { label: 'Still missing', text: 'Genocide was not yet a **crime in law**.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['A real photograph of the dock', 'Abstract entity: here, a state', 'You cannot hide behind a government', 'The word was in the charges, not the verdict'],
        land: [
          'The photograph is real: the defendants sit in two rows in front of a line of guards.',
          'An abstract entity is something you cannot put in a cell, such as a state. The judges are saying that people make the choices, so people answer for them. It is an answer to the problem of 1921.',
          'The word genocide was used in the charges. The judges did not use it in the verdict, because no law yet made it a crime.'
        ],
        ask: 'Put the judges\' sentence in your own words.',
        listenFor: 'Governments do not commit crimes; the people who run them do.'
      }
    },
    {
      phase: 'convention', kind: 'fine-print', eyebrow: 'IV · A Word and a Law · Read the Law', kc: LO,
      title: 'Two promises, and one hard word.',
      template: {
        docTitle: 'Genocide Convention, United Nations, 9 December 1948',
        quoted: true, notesLabel: 'What it means',
        clauses: [
          { n: 'Article 1', text: '... a crime under international law which they undertake to prevent and to punish.', note: 'Promise one: **prevent**. Promise two: **punish**.', key: true },
          { n: 'Article 2', text: '... committed with intent to destroy, in whole or in part, a national, ethnical, racial or religious group ...', note: 'You must prove **intent**. Four kinds of groups are named.' }
        ],
        missing: { text: 'Political groups are not on the list.', note: 'Some countries might not have joined if they were.' },
        source: 'Convention on the Prevention and Punishment of the Crime of Genocide.'
      },
      notes: {
        minutes: 2,
        keys: ['Undertake: promise', 'Prevent AND punish', 'Intent: remember Ukraine', 'Political groups left out: remember Cambodia'],
        land: [
          'Undertake means promise. Keep the two promises: section VI checks them.',
          'Article 2 is why intent matters so much, and why the argument about Ukraine is about intent.',
          'Political groups were in the early drafts. They were cut because some countries might have refused to join. This matters for Cambodia, where most victims were of the same nation as the killers.',
          'The United States signed in 1948 and did not ratify until 1988.'
        ],
        ask: 'Which of the two promises do you think is harder to keep?',
        listenFor: 'Prevent, because someone has to act before the crime, and in another country.'
      }
    },
    {
      phase: 'connect', kind: 'sentence-frame', eyebrow: 'IV · A Word and a Law · Make the Connection', kc: LO,
      title: 'Join two events with "because."',
      footer: 'In time order is not enough. Say **how** the first one led to the second.',
      template: {
        frame: '{{An event}} is connected to {{a later event}} because {{how the first led to the second}}.',
        exampleLabel: 'Filled in',
        example: '**The killing of the Armenians** is connected to **the word genocide** because **it made Lemkin ask why no law punished it, and he spent years looking for an answer**.'
      },
      notes: {
        minutes: 1,
        keys: ['5.B: how developments relate', 'After "because": a link, not a date', 'Skill Builder uses the same frame', 'They start from 1948 there'],
        land: [
          'This is skill 5.B: explain how one development relates to another. A weak answer says "first this, then that." A strong one says how the first led to the second.',
          'The Skill Builder gives students the same frame with two different events. Do not work through that pair here.'
        ],
        ask: 'Cover the end of the example. How would you finish it?',
        listenFor: 'A reason that names Lemkin or his question.',
        ap: 'Making Connections 5.B. The link after "because" is what earns credit.'
      }
    },
    {
      phase: 'phnompenh', kind: 'cause-chain', eyebrow: 'V · After the Law · Cambodia', kc: KC,
      title: 'Cambodia: a new society, at once.',
      footer: 'Between **1.5 and 2 million** people died, about one Cambodian in five or more.',
      template: {
        steps: [
          { label: '17 April 1975', text: 'The **Khmer Rouge** win a civil war and take the capital.' },
          { label: 'The same day', text: 'They begin to order **two million** people out to the countryside.' },
          { label: 'The aim', key: true, text: 'A nation of farmers: **no money, no religion**, no foreign ways.' },
          { label: 'The "enemies"', text: 'City people, teachers, monks, old officials, **Vietnamese and Cham**.' }
        ],
        links: ['then', 'because', 'so']
      },
      notes: {
        minutes: 2,
        keys: ['Communists who won a civil war', 'Why then: victory, and a hurry', 'Many killed; many starved or fell sick', 'Most victims were Khmer', 'Vietnam\'s army ended it, January 1979'],
        land: [
          'Why then: they had just won a war and had total control. Why these groups: anyone tied to the old society was an enemy of the new one. The Vietnamese and the Cham, a Muslim people, were attacked as groups.',
          'Many were killed. Many others died of hunger, overwork and disease. Most were Khmer, the same people as their rulers.',
          'Why the Khmer Rouge won is a Unit 8 question. One part of it: American bombing during the Vietnam War helped them find recruits. Historians disagree about how much it mattered.',
          'Vietnam\'s army drove them from the capital in January 1979. For more than ten years afterward the Khmer Rouge still held or shared Cambodia\'s seat at the United Nations.'
        ],
        ask: 'How is "why this group" different here from the Holocaust?',
        listenFor: 'Many victims were chosen for their job, class or past, not only for their people or religion.'
      }
    },
    {
      phase: 's21', kind: 'cine-lower', eyebrow: 'V · After the Law · Cambodia', kc: KC,
      title: 'A school became a prison.',
      template: {
        beats: [
          { label: 'Before 1975', text: 'A **high school** in Phnom Penh, Cambodia\'s capital.' },
          { label: '1975 to 1979', text: 'A secret prison called **S-21**. A court found that at least **12,272** prisoners died.' },
          { label: 'A saying survivors remember', key: true, text: '"To keep you is no gain; to lose you is **no loss**."' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['A modern photograph, 2009', 'Now a museum: a consequence', 'At least 12,272 deaths; two verdicts', 'A remembered saying, not a written order'],
        land: [
          'The photograph is from 2009. The buildings are now the Tuol Sleng Genocide Museum.',
          'The Holocaust museum in Washington says between 14,000 and 17,000 people were held there and only 12 are believed to have survived. The court in Cambodia found at least 12,272 dead in 2010, when it tried the prison\'s commander, and at least 11,742 in 2018, in a different case. Both are minimums. The Khmer Rouge\'s own members were among them.',
          'The saying was remembered by many survivors. The wording varies from one to another.'
        ],
        ask: 'What does the saying tell you about how the leaders saw people?',
        listenFor: 'As tools. A person had no value except as a worker.'
      }
    },
    {
      phase: 'rwanda', kind: 'cause-chain', eyebrow: 'V · After the Law · Rwanda', kc: KC,
      title: 'Rwanda: not an ancient hatred.',
      footer: 'Hutu and Tutsi spoke **one language** and lived as neighbors.',
      template: {
        steps: [
          { label: '1930s', text: 'Belgium puts each person\'s group on an **identity card**.' },
          { label: '1990', text: 'An army of **Tutsi exiles** attacks. War begins.' },
          { label: '1993', text: 'A **peace deal** says power will be shared.' },
          { label: 'The extremists', key: true, text: 'They reject it. Since 1990 they have spread a **lie**: every Tutsi helps the invaders.' }
        ],
        links: ['later', 'then', 'but']
      },
      notes: {
        minutes: 1,
        keys: ['Belgium favored Tutsi, then switched', 'After 1959: many Tutsi fled', 'Why then: war and a peace deal', 'RTLM: private, not state radio', 'Say "Hutu extremists"'],
        land: [
          'Under Belgian rule only Tutsi could be officials. Around independence Belgium switched its support to Hutu leaders. From 1959 thousands of Tutsi were killed and hundreds of thousands left the country.',
          'In October 1990 the Rwandan Patriotic Front, led by Tutsi exiles, attacked from Uganda. The peace deal was signed in August 1993.',
          'Extremists near the president were already preparing. A private radio station, RTLM, went on the air that summer.',
          'Why this group? From the first weeks of the war leaders called Tutsi "accomplices" of the invaders. The minister of justice used the word, ibyitso, in 1990. It was a lie about ordinary neighbors.'
        ],
        ask: 'Which box is the oldest cause, and which is the newest?',
        listenFor: 'The identity card; the peace deal that extremists would not accept.'
      }
    },
    {
      phase: 'warning', kind: 'telegram-stack', eyebrow: 'V · After the Law · The Warning', kc: KC,
      title: 'A warning, and what the world did.',
      template: {
        messages: [
          { date: '11 January 1994', from: 'General Dallaire, UN force', to: 'New York', quoted: true, key: true, text: '... he has been ordered to register all Tutsi in Kigali. He suspects it is for their extermination.', effect: 'Dallaire says he will seize **hidden weapons**. ("He" is an informer in the militia.)' },
          { date: 'The answer', from: 'UN headquarters', to: 'Dallaire', text: 'His orders **do not allow** it.', effect: 'The weapons stay where they are.' },
          { date: '6 April', from: 'Kigali', to: 'the world', text: 'The president\'s plane is **shot down**. Extremists take over.', effect: 'The killing of Tutsi begins within hours.' },
          { date: '21 April', from: 'UN Security Council', to: 'Rwanda', text: 'Votes to cut the force to about **270**.', effect: 'The promise to **prevent** is not kept.' }
        ],
        source: 'Slip 1: cable of 11 January 1994, National Security Archive, printed there in capital letters. The others are summarized.'
      },
      notes: {
        minutes: 2,
        keys: ['Dallaire: Canadian, led the UN force', '"He" is the informer', 'Who shot the plane: not settled', 'About 540 soldiers stayed anyway'],
        land: [
          'Roméo Dallaire, a Canadian general, led a small United Nations force that was there to watch over the peace deal. An informer told him about hidden weapons and lists of Tutsi. He told New York that he meant to act within 36 hours. New York told him not to: it was outside his orders. He also wrote that he had some doubts about the informer and could not rule out a trap.',
          'It is still not settled who shot down the plane. What is known is that extremists used it. They murdered the prime minister and other leaders who wanted peace, and took over the government.',
          'The vote on 21 April cut the force to 270. About 540 soldiers stayed.'
        ],
        ask: 'What did New York know in January?',
        listenFor: 'That someone was making lists of Tutsi and that the informer thought it was to kill them.'
      }
    },
    {
      phase: 'hundred', kind: 'cine-lower', eyebrow: 'V · After the Law · A Hundred Days', kc: KC,
      title: 'A hundred days, April to July 1994.',
      footer: 'These are the names of **some** of the people who were killed.',
      template: {
        beats: [
          { label: 'Who killed', text: 'Soldiers, militias, local officials, and **many ordinary people**.' },
          { label: 'Who was killed', key: true, text: 'Tutsi, and Hutu who stood against it. At least **500,000**; many estimates are 800,000 or more.' },
          { label: 'What ended it', text: 'The army led by Tutsi **won the war**. It killed civilians too.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['A modern photograph, 2007', 'Wall of names, Kigali', 'Orders came down to local officials', 'Many refused, some at great cost'],
        land: [
          'The photograph shows part of the wall of names at the Kigali memorial, taken in 2007. Let students look before you speak.',
          'Orders went from the national government down to town mayors. At roadblocks people had to show identity cards. Many ordinary people took part; some were forced, some wanted land or goods, some believed the radio. Many others refused or hid their neighbors.',
          'Numbers differ: Human Rights Watch says at least half a million; many estimates are 800,000; Rwanda\'s government says more than a million.',
          'The Rwandan Patriotic Front ended the genocide. Its soldiers also killed civilians. Both are true, and they are not the same size.'
        ],
        ask: 'Which old decision made it easy to find victims at a roadblock?',
        listenFor: 'The identity cards from the 1930s.'
      }
    },
    {
      phase: 'promise', kind: 'promise-check', eyebrow: 'VI · What Followed · Test the Promise', kc: LO,
      title: 'Two promises, checked.',
      template: {
        promise: { label: 'The promise', quoted: true, text: '... to prevent and to punish.', who: 'The Genocide Convention', when: '1948' },
        rows: [
          { item: 'Prevent', result: 'broken', text: 'Cambodia, 1975 to 1979. Rwanda, 1994, **after a warning**.' },
          { item: 'Punish', result: 'partly', text: '**1998**: a UN court convicts Jean-Paul Akayesu, a Rwandan mayor. **2018**: two old Khmer Rouge leaders are convicted.' }
        ],
        verdict: { label: 'Your verdict', text: 'Did the law keep **both** promises, **one**, or **neither**? Say why.' }
      },
      notes: {
        minutes: 2,
        keys: ['Akayesu: first genocide verdict by such a court', 'Fifty years after the Convention', 'Cambodia: nearly forty years later', 'ICC, 2002: US, Russia, China not members'],
        land: [
          'On 2 September 1998 the UN court for Rwanda found Jean-Paul Akayesu guilty of genocide. No international court had done that before.',
          'In November 2018 a court in Cambodia found Nuon Chea and Khieu Samphan guilty of genocide, the first against the Vietnamese and the Cham, the second against the Vietnamese. The killing of Khmer people was judged as crimes against humanity.',
          'Since 2002 there is a permanent International Criminal Court. About 125 countries belong. The United States, Russia and China do not. It cannot try crimes from before 2002.'
        ],
        ask: 'Did the law keep both promises, one, or neither? Defend your answer.',
        listenFor: 'Prevent was not kept. Punish was partly kept: some leaders were tried, late, and many never were. Do not finish the 1948 and 1998 connection here; it is the Skill Builder.'
      }
    },
    {
      phase: 'gacaca', kind: 'cine-lower', eyebrow: 'VI · What Followed · Living Side by Side', kc: LO,
      title: 'How do neighbors live together again?',
      template: {
        beats: [
          { label: 'The problem', text: 'More than **100,000** suspects in Rwanda\'s prisons, and few courts.' },
          { label: 'The answer', key: true, text: '**Gacaca**: village courts where neighbors spoke in the open. More than a million cases.' },
          { label: 'The judgment', text: 'Many learned how their family had died. Critics said many trials were **not fair**.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['A real photograph, July 2006', 'Say ga-CHA-cha', 'Truth for some families', 'Unfair trials for some accused', 'RPF crimes were left out'],
        land: [
          'The photograph shows a gacaca hearing in July 2006, seen from a distance.',
          'The courts closed in 2012. They heard well over a million cases, many of them about stolen property. Some families learned where their relatives were buried. Human Rights Watch praised the speed and the open talk, and also found many unfair trials. Crimes by the winning army were not heard.',
          'Other consequences to name: Jewish survivors who began again in new countries, memorials, museums and recorded testimony.'
        ],
        ask: 'What can a village court do that a court in another country cannot?',
        listenFor: 'Let neighbors speak to each other, and tell families what happened.'
      }
    },
    {
      retelling: true,
      phase: 'retell', kind: 'growing-chart', eyebrow: 'VI · What Followed · Retell It', kc: LO,
      title: 'Five cases, three questions.',
      footer: 'Pick one row: say **why**. Then join two rows: say **how they are connected**.',
      template: chart(['armenians', 'ukraine', 'holocaust'], ['cambodia', 'rwanda']),
      notes: {
        minutes: 3,
        keys: ['Check rows 4 and 5', 'Hide the slide; rebuild from memory', 'Across a row: a cause sentence', 'Two rows: a connection sentence', 'Correct the myths from the rows'],
        land: [
          'This is the slide the lesson drives toward. Check rows 4 and 5, then hide it and have pairs rebuild the chart from memory.',
          'One partner says a causation sentence from one row: "... attacked ... because ..., and it happened then because ..." The other says a connection sentence from two rows: "... is connected to ... because ..."',
          'Correct the myths here. Same causes every time? Read down the columns. Extremists held power in every row. War comes back in four rows, but it does a different job in each. Ukraine is the exception.'
        ],
        ask: 'What is the one thing true of every row?',
        listenFor: 'An extremist group held power and chose a group to destroy or break.'
      }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Work Time · Modules 05, 06, 07, 10',
      title: 'Now you do the history.',
      footer: 'In this order. Checkpoint 2 not finished in class? It is homework.',
      template: {
        modules: [
          { code: 'Module 05', name: 'Skill Builder', note: 'Connect two events with "because."', url: LESSON },
          { code: 'Module 06', name: 'Checkpoint 1', note: 'On your own, no coach.', url: LESSON },
          { code: 'Module 07', name: 'Evidence Lab', note: 'A law, an order, a warning, a verdict.', url: LESSON },
          { code: 'Module 10', name: 'Checkpoint 2', note: 'Draft, work with Socrates, revise.', url: LESSON }
        ]
      },
      notes: {
        minutes: 23,
        keys: ['All four required today, in order', 'Skill Builder: 5.B, from 1948 forward', 'Checkpoint 1: causes, two cases', 'Evidence Lab: real documents only', 'Checkpoint 2: consequences and a connection', 'Unfinished Checkpoint 2 = homework'],
        land: [
          'Modules 05, 06, 07 and 10 are required today, with the First & 10. Each button opens the lesson page.',
          'The Skill Builder (Module 05) uses the connection sentence students just saw, with the Convention and a later trial.',
          'Checkpoint 1 (Module 06), with no coach, asks for the causes of two cases. Checkpoint 2 (Module 10) asks for consequences and a connection. Socrates is told the skill is Causation.',
          'Early finishers, optional: the Primary Source (Module 08), the Genocide Convention, or the Causes and Consequences Matrix (Module 09).',
          'Watch the room. Some students may need a quiet minute before they write.'
        ],
        ask: 'Does your answer say why it happened then, or only that it happened?',
        listenFor: 'Checkpoint 1: a different reason for each case. Checkpoint 2: a link after "because."'
      }
    },
    {
      phase: 'close', kind: 'frame-subtitle', kc: LO,
      title: 'Extremists used power against whole peoples. The world named the crime. Naming it did not stop it.',
      subtitle: 'Next: you have seen what caused the wars, and what caused the atrocities. Which causes of global conflict mattered most?',
      notes: {
        minutes: 2,
        keys: ['A modern photograph: Kigali memorial gardens', 'Say the topic in one sentence', 'Leave a quiet moment', 'Hand off to 7.9'],
        land: [
          'The photograph shows the gardens of the Kigali Genocide Memorial in July 2012.',
          'The sentence on the slide answers learning objective H. Give the class a quiet moment before they pack up.',
          'Leave the 7.9 question open.'
        ],
        ask: 'What is the one-sentence answer to Topic 7.8?',
        listenFor: 'Extremist groups in power attacked whole groups they called enemies, for different reasons, and the world answered with a word, a law and, much later, courts.'
      }
    }
  ]
};
})();
