/*
 * Topic 8.2 canonical Teaching OS source.
 * CED: Fall 2026 p. 145 (scripts/lib/ced-source/unit-8.js). Learning
 * objective B (Cultural Developments and Interactions): explain the causes and
 * effects of the ideological struggle of the Cold War. Two Key Concepts:
 * KC-6.2.IV.C.ii: "The global balance of economic and political power shifted
 * during and after World War II and rapidly evolved into the Cold War. The
 * democracy of the United States and the authoritarian communist Soviet Union
 * emerged as superpowers, which led to ideological conflict and a power
 * struggle between capitalism and communism across the globe."
 * KC-6.2.V.B: "Groups and individuals, including the Non-Aligned Movement,
 * opposed and promoted alternatives to the existing economic, political, and
 * social orders."
 * Reasoning process: Causation. Suggested skill: 2.B, explain the point of
 * view, purpose, historical situation, and/or audience of a source.
 * Story: docs/TOPIC-8-2-STORY-DRAFT.md, approval delegated to the independent
 * reviewer loop (Jeff's standing rule of 2026-10-12). First & 10 "An Argument
 * in a Kitchen" is written from the same story, and this deck retells it.
 * Wall version: Two powers. Two answers. "Choose a side." A third answer: "We
 * choose for ourselves."
 * Retelling slide: the fault line (phase 'retell').
 *
 * 2.B is modeled on Zhdanov's speech (phase 'zhdanov'). The Skill Builder asks
 * students to source Truman's speech, so no slide sources it for them. The
 * deck names the causes; the paragraph that joins them is Checkpoint 1.
 *
 * Bridge only: alliances, nuclear weapons and wars fought through others (8.3),
 * China (8.4), how each colony won independence (8.5), how new governments ran
 * their economies (8.6). Pictures and credits: topic-8-2-presentation-assets.js.
 *
 * Class dates: none on the schedule yet. Required modules: 02 First & 10, 05
 * Skill Builder, 06 Checkpoint 1 and 10 Checkpoint 2. When the schedule lists
 * 8.2, its modules must match outline.required and the Work Time pad.
 */
(function(){
const RIVALS = 'KC-6.2.IV.C.ii';
const THIRD = 'KC-6.2.V.B';
const LO = 'Unit 8: Learning Objective B';
const LESSON = '../unit-8/lesson-8-2-the-cold-war.html#modules';

window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '8.2',
    minutes: 90,
    title: 'The Cold War',
    subtitle: 'Two powers. Two answers. Choose a side. A third answer: we will decide for ourselves.',
    essentialQuestion: 'Why did an argument about how to live spread across the whole world, and who refused to take a side?',
    apFocus: 'Causation, with Sourcing and Situation 2.B',
    endTarget: 'Students can explain what caused the ideological struggle of the Cold War (power, ideas and fear working together), what it did to particular places and people, and how groups and individuals such as the Non-Aligned Movement, Sukarno and Nkrumah opposed being ruled or lined up and offered something else.'
  },

  priorities: {
    must: [
      'Teach both answers fairly: what each side promised, and what each promise left out.',
      'Three causes work together: power, ideas, fear. The ideas were older than 1945. The power was new.',
      'In 1947 both sides cut the world in two. Truman said nearly every nation must choose; Zhdanov said that countries far from Europe already leaned his way.',
      'Effects happen to someone. Every effect on a slide has a place and people in it.',
      'The Non-Aligned Movement is half of this topic. Say what people opposed and what they wanted instead.'
    ],
    should: [
      'Keep the thread: the kitchen, and the people who were not in it.',
      'Source a speech before believing it. Zhdanov is the model; Truman is the students\' turn.',
      'Leave alliances, weapons and wars for 8.3.'
    ],
    could: [
      'Point students who want more depth to the deep reading.',
      'Offer the Evidence Lab, the Primary Source or the BeInTheRoom scenario to early finishers.',
      'Show the map: where the argument went.'
    ]
  },

  outline: {
    required: ['02 First & 10', '05 Skill Builder', '06 Checkpoint 1', '10 Checkpoint 2'],
    sections: [
      { label: 'I', title: 'An argument in a kitchen', kc: LO, points: [
        'Moscow, 24 July 1959: Nixon and Khrushchev',
        'Ideology: a set of ideas about how a society should work',
        'The question: how should people live?'
      ] },
      { label: 'II', title: 'Two big ideas', kc: RIVALS, points: [
        'Capitalism and democracy: the promise of freedom',
        'Communism: the promise of equality',
        'What each promise left out'
      ] },
      { label: 'III', title: 'Why allies became rivals', kc: RIVALS, points: [
        'Power, ideas, fear: three causes together',
        'March 1946: Churchill says control, Stalin says security'
      ] },
      { label: 'IV', title: '1947: choose a side', kc: RIVALS, points: [
        'Truman: "nearly every nation must choose"',
        'The Marshall Plan: help with a purpose',
        'Zhdanov: "two major camps"',
        'One move, two names'
      ] },
      { label: 'V', title: 'The struggle spreads', kc: LO, points: [
        'Germany becomes two states, 1949',
        'Help becomes a contest',
        'Culture becomes a weapon: books under balloons',
        'New countries are pressed to choose'
      ] },
      { label: 'VI', title: 'The people nobody asked', kc: THIRD, points: [
        'Bandung, April 1955: 29 governments',
        'They do not all agree about the Cold War',
        'They do agree about colonialism'
      ] },
      { label: 'VII', title: 'A third answer', kc: THIRD, points: [
        'Sukarno at the United Nations, 1960',
        'Belgrade, 1961: the Non-Aligned Movement',
        'What they opposed, what they wanted instead',
        'Retell it: the fault line'
      ] }
    ],
    wrap: {
      title: 'Put it together',
      columns: ['Causes', 'Effects'],
      rows: [
        { label: 'Power', cells: ['Two countries far stronger than the rest, and a broken Europe between them', 'Germany becomes two states'] },
        { label: 'Ideas', cells: ['Capitalism and communism, each said to be right for everybody', 'Help and culture become contests'] },
        { label: 'Fear', cells: ['Each side sees its own moves as defense', 'New states are pressed to choose, and many refuse'] }
      ]
    },
    vocabulary: [
      { term: 'Ideology', def: 'A set of ideas about how a society should work.' },
      { term: 'Cold War', def: 'The long struggle between the United States and the Soviet Union, from soon after 1945 until about 1990.' },
      { term: 'Capitalism', def: 'A system in which private people and companies own farms, factories and shops and compete to sell.' },
      { term: 'Communism', def: 'In the Soviet Union, a system in which the state owned the factories, controlled the farms and planned what to make.' },
      { term: 'Authoritarian', def: 'Power is held at the top, and people cannot vote it out or safely oppose it.' },
      { term: 'Iron Curtain', def: 'Churchill\'s name for the line between communist Eastern Europe and the West.' },
      { term: 'Containment', def: 'The American plan to keep communism from spreading.' },
      { term: 'Marshall Plan', def: 'American money, about $13 billion over four years, to rebuild Europe.' },
      { term: 'Bandung Conference', def: 'The meeting of 29 governments of Asia and Africa in Indonesia in April 1955.' },
      { term: 'Non-Aligned Movement', def: 'The group, begun at Belgrade in 1961, of states that would not line up with either superpower.' }
    ],
    watch: [
      { myth: '"The Cold War was only about weapons."', fix: 'It was an argument about how people should live. Weapons come in Topic 8.3.' },
      { myth: '"One side started it."', fix: 'Historians still argue about who did more. Each side saw its own moves as defense.' },
      { myth: '"One side was for democracy and the other said it was not."', fix: 'Zhdanov called his own side "democratic." Ask what each speaker meant by the word.' },
      { myth: '"Everyone at Bandung was neutral."', fix: 'Several of the 29 had security treaties with Western powers, and two had communist governments.' },
      { myth: '"Non-aligned means silent, or not involved."', fix: 'The leaders wrote to both superpowers and carried the letters themselves.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the objective, the myths.', students: 'Not projected.', slide: 1 },
    { id: 'beready', label: 'BeReady', range: '0-4', minutes: 4, teacher: 'Retrieve 7.1, 8.1 and 7.5.', students: 'Answer from memory.', slide: 2 },
    { id: 'question', label: 'The Question', range: '4-5', minutes: 1, teacher: 'Two men, one microphone.', students: 'Guess what they are arguing about.', slide: 3 },
    { id: 'roadmap', label: 'Road Map', range: '5-6', minutes: 1, teacher: 'Read the seven headers.', students: 'Set up a page: causes, effects, a third answer.', slide: 4 },
    { id: 'first10', label: 'First & 10', range: '6-19', minutes: 13, teacher: 'Read "An Argument in a Kitchen" in class.', students: 'Read, answer three questions, rate confidence.', slide: 5 },
    { id: 'kitchen', label: 'I: The Kitchen', range: '19-20', minutes: 1, teacher: 'What are they really arguing about?', students: 'Name the two ideas.', slide: 6 },
    { id: 'offers', label: 'II: Two Big Ideas', range: '20-24', minutes: 4, teacher: 'Both promises, both sets of small print.', students: 'Say what each offer leaves out.', slide: 7 },
    { id: 'why', label: 'III: Allies to Rivals', range: '24-29', minutes: 5, teacher: 'Three causes; then Churchill and Stalin.', students: 'Take one cause away and argue.', slide: 9 },
    { id: 'truman', label: 'IV: 1947', range: '29-38', minutes: 9, teacher: 'Truman, a poster, Zhdanov; model 2.B.', students: 'Find what the two speeches agree on.', slide: 11 },
    { id: 'germany', label: 'V: It Spreads', range: '38-45', minutes: 7, teacher: 'Four effects, each with people in it.', students: 'Choose at the crossroads.', slide: 15 },
    { id: 'bandung', label: 'VI: Bandung', range: '45-50', minutes: 5, teacher: 'The voiceless ones, the roll call, the agreement.', students: 'Count who is tied to whom.', slide: 19 },
    { id: 'forgotten', label: 'VII: A Third Answer', range: '50-58', minutes: 8, teacher: 'Sukarno, Belgrade, the envoys, three orders.', students: 'Pair each "no" with a "yes."', slide: 22 },
    { id: 'retell', label: 'Retell It', range: '58-62', minutes: 4, teacher: 'Hide the fault line; rebuild it.', students: 'Retell in pairs.', slide: 27 },
    { id: 'worktime', label: 'Work Time', range: '62-88', minutes: 26, teacher: 'Launch three modules, then circulate.', students: 'Skill Builder, Checkpoint 1, Checkpoint 2.', slide: 28 },
    { id: 'close', label: 'Landing', range: '88-90', minutes: 2, teacher: 'One sentence, and the hand-off to 8.3.', students: 'Say the topic in one sentence.', slide: 29 }
  ],

  quickLaunch: [
    { label: 'Student Lesson 8.2', url: '../unit-8/lesson-8-2-the-cold-war.html' },
    { label: 'First & 10', url: '../unit-8/first-and-10-topic-8-2-cold-war-capture.html' },
    { label: 'Deep Reading', url: '../unit-8/deep-reading-topic-8-2-the-cold-war.html' }
  ],
  projection: { storageKey: 'behistorical-topic-8-2-slide', title: 'Topic 8.2 Presentation', file: 'present-topic-8-2.html' },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'Two powers. Two answers. Choose a side. A third answer: we will decide for ourselves.',
      subtitle: 'Causation, with Sourcing and Situation 2.B. One learning objective, two Key Concepts.',
      notes: {
        minutes: 2,
        keys: ['Spine: two answers, then a third', 'Causes: power, ideas, fear', 'Be fair to both promises', 'Model 2.B on Zhdanov, not Truman', 'Non-alignment is half the topic', 'Leave weapons and alliances for 8.3'],
        land: [
          'CED p. 145. Learning objective B: explain the causes and effects of the ideological struggle of the Cold War.',
          'KC-6.2.IV.C.ii: "The global balance of economic and political power shifted during and after World War II and rapidly evolved into the Cold War. The democracy of the United States and the authoritarian communist Soviet Union emerged as superpowers, which led to ideological conflict and a power struggle between capitalism and communism across the globe."',
          'KC-6.2.V.B: "Groups and individuals, including the Non-Aligned Movement, opposed and promoted alternatives to the existing economic, political, and social orders."',
          'The CED\'s optional examples are Sukarno in Indonesia and Kwame Nkrumah in Ghana. This lesson uses both.',
          'Myths to listen for: the Cold War was only about weapons; one side simply started it; everyone at Bandung was neutral; non-aligned means silent.'
        ],
        ask: 'Can you say the wall version from memory before the bell?',
        listenFor: 'For you, not for students.',
        ap: 'The CED\'s reasoning process is Causation. The suggested skill is 2.B: explain the point of view, purpose, historical situation, and/or audience of a source.'
      }
    },
    {
      phase: 'beready', kind: 'beready-recall', eyebrow: 'BeReady · No Notes',
      title: 'Pull the story back from memory.',
      template: {
        questions: [
          { label: 'Topic 7.1', text: 'In October 1917 the Bolsheviks took power in Russia. What did they want to change about who owned land and factories?' },
          { label: 'Topic 8.1', text: 'Which two countries came out of the Second World War far stronger than the rest?' },
          { label: 'Topic 7.5', text: 'What did many people in the colonies hope for after the First World War, and did they get it?' }
        ],
        turn: 'Two strong allies are left, and they **do not trust each other**. What do you think they **disagreed** about?'
      },
      notes: {
        minutes: 4,
        keys: ['Fast answers, no reteaching', '7.1: end private ownership', '8.1: the US and the Soviet Union', '7.5: self-government; mostly no', 'Then ask what they disagreed about'],
        land: [
          'No notes. Take fast answers and do not reteach.',
          'Accept: end private ownership of land and factories (7.1); the United States and the Soviet Union (8.1); self-government, and mostly they did not get it (7.5).',
          'Each answer comes back: 7.1 in section II, 8.1 in section III, 7.5 in sections VI and VII.',
          'The last question is the one that Topic 8.1 ended with.'
        ],
        ask: 'Is it possible to disagree with someone and not be afraid of them? What makes the difference?',
        listenFor: 'Power. An idea you dislike becomes a threat when the other person is strong enough to act on it.',
        ap: 'Retrieval plus bridge: the last line is 8.1\'s hand-off.'
      }
    },
    {
      phase: 'question', kind: 'frame-subtitle',
      title: 'Why did an argument about how to live spread across the whole world?',
      subtitle: 'Moscow, 24 July 1959: Nikita Khrushchev and Richard Nixon argue at an American exhibition.',
      notes: {
        minutes: 1,
        keys: ['Khrushchev: hat. Nixon: at the microphone', 'Who leads the Soviet Union?', 'An exhibition of American life', 'Guess first; do not answer yet'],
        land: [
          'A real photograph by Thomas J. O\'Halloran, 24 July 1959. Khrushchev, in the hat, leads the Soviet Union. Nixon, by the microphone, is vice president of the United States.',
          'Say that they are at an exhibition in Moscow, built to show Russians how Americans lived. This picture was taken at a microphone in front of a curtain, not in the model kitchen.'
        ],
        ask: 'Look at the hands. What do you think is going on?',
        listenFor: 'An argument, in public, with people taking notes.'
      }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Today\'s Road Map', title: 'Where we are going today.',
      template: {
        question: 'Why did an argument about how to live spread across the whole world, and who refused to take a side?',
        stops: [
          { label: 'I', text: 'An argument in a kitchen' },
          { label: 'II', text: 'Two big ideas' },
          { label: 'III', text: 'Why allies became rivals' },
          { label: 'IV', text: '1947: choose a side' },
          { label: 'V', text: 'The struggle spreads' },
          { label: 'VI', text: 'The people nobody asked' },
          { label: 'VII', text: 'A third answer' }
        ],
        thenLabel: 'Then',
        then: 'Skill Builder · Checkpoint 1 · Checkpoint 2'
      },
      notes: {
        minutes: 1,
        keys: ['Read the seven headers aloud', 'II to IV look back: causes', 'V to VII look forward: effects', 'Three boxes: causes, effects, a third answer'],
        land: [
          'Read the headers aloud. Every story slide names its section.',
          'Have students set up a page with three boxes: causes, effects, a third answer. They fill it from the reading and check it on the slides.'
        ],
        ask: 'Which headers sound like causes, and which sound like effects?',
        listenFor: 'II and III are causes. IV is the turning point. V to VII are effects.'
      }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10',
      title: 'Read for causes, effects and a third answer.',
      subtitle: 'Make three boxes. What brought the struggle on? What did it do, and to whom? Who said no to both sides?',
      action: { label: 'Open First & 10', url: '../unit-8/first-and-10-topic-8-2-cold-war-capture.html' },
      notes: {
        minutes: 13,
        keys: ['Read "An Argument in a Kitchen" in class', 'Three boxes in the notes', 'Q1 and Q2 Causation', 'Q3 Sourcing and Situation', 'Answers reach Canvas via Gather'],
        land: [
          'Students read in class. The slides that follow retell the reading with evidence, so they are retrieval, not a first telling.',
          'Circulate for effects with nobody in them, such as "tension grew." Ask: who, where, how?',
          'Question 01 joins two causes. Question 02 asks for one effect on a place or a group. Question 03 gives a first try at sourcing.'
        ],
        ask: 'Who in this reading was never asked?',
        listenFor: 'The peoples of Asia and Africa, and later Sukarno says so himself.'
      }
    },
    {
      phase: 'kitchen', kind: 'story-scene', eyebrow: 'I · An Argument in a Kitchen', kc: LO,
      title: 'Not really about kitchens.',
      footer: 'An **advocate** speaks up for an idea.',
      template: {
        steps: [
          { label: 'Khrushchev, at the camera', key: true, text: '"You are an advocate of capitalism, I am an advocate of communism! So let\'s compete!"' },
          { label: 'Nixon, in the kitchen', text: '"It is like those of our houses in California."' },
          { label: 'Khrushchev, shown a washing machine', text: '"We have such things."' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['Camera first, kitchen after', 'Nixon: look what our workers can buy', 'Khrushchev: we have that too', 'Ideology: how a society should work', 'The question: how should people live?'],
        land: [
          'Top: a real picture, taken from a television recording, July 1959. Khrushchev is on the left, Nixon behind the microphone. Bottom: an AI reconstruction of visitors at a model kitchen. It shows no real person, and it is not evidence.',
          'They spoke at the camera first and walked on to the model kitchen after. The first line comes from the camera, and the last two from the kitchen. The real kitchen was in a model house, cut in half so that visitors could see in.',
          'No complete record of the visit exists, and printed versions differ a little.',
          'Ideology: a set of ideas about how a society should work.'
        ],
        ask: 'What is Nixon trying to prove with a kitchen? Then: what question do both ideas try to answer?',
        listenFor: 'That capitalism gives ordinary people a better life. The question is how people should live.'
      }
    },
    {
      phase: 'offers', kind: 'rival-offers', eyebrow: 'II · Two Big Ideas', kc: RIVALS,
      title: 'Two offers to the whole world.',
      footer: 'Both sides said that their way was right for **everybody**, in every country.',
      template: {
        question: 'How should people live?',
        left: { tag: 'United States', name: 'Capitalism and democracy', promise: '**Freedom**, and with it a better life.', how: ['**Private** people and companies own the farms, factories and shops', 'They **compete** to sell', 'Voters choose between parties'], fine: 'In many states, laws kept Black Americans in **separate schools** and kept many of them from **voting**.' },
        right: { tag: 'Soviet Union', name: 'Communism', promise: '**Equality**: a job, a home, a school and a doctor for everybody.', how: ['The **state** owns the factories and controls the farms', 'The state **plans** what to make', 'One legal party'], fine: 'No free elections. Critics could be sent to **prison camps**. That is **authoritarian** rule.' }
      },
      notes: {
        minutes: 3,
        keys: ['Give both promises a fair hearing', 'Who owns? Who decides?', 'Then read the small print', 'Authoritarian: cannot vote it out', 'Right for everybody: the key point'],
        land: [
          'Read the two promises first, and let students say what is attractive in each. A student who cannot say why people believed in communism cannot explain the struggle.',
          'Then read the small print. Laws in many American states kept Black students in separate schools until the 1950s and 1960s, and poll taxes and unfair tests kept many Black citizens from voting.',
          'In the Soviet Union the state controlled the newspapers as well. Millions of people passed through the camps.',
          'This is the Key Concept\'s pair: the democracy of the United States, and the authoritarian communist Soviet Union.'
        ],
        ask: 'Why would two countries with different ideas not simply leave each other alone?',
        listenFor: 'Because each said that its idea was right for everybody. A promise to the whole world gives you a reason to act far from home.'
      }
    },
    {
      phase: 'watching', kind: 'source-quote', eyebrow: 'II · Two Big Ideas · The World Is Watching', kc: RIVALS,
      title: 'The contest reaches an American courtroom.',
      footer: 'Government lawyers wrote this in the case that became **Brown v. Board of Education**.',
      template: {
        quote: 'Racial discrimination furnishes grist for the Communist propaganda mills, and it raises doubts even among friendly nations as to the intensity of our devotion to the democratic faith.',
        attribution: { author: 'Lawyers for the United States government', work: 'Brief to the Supreme Court', year: 'December 1952' },
        notice: '**Grist** is grain that a mill grinds into flour. What are the lawyers afraid the Communists will make?'
      },
      notes: {
        minutes: 1,
        keys: ['1952: segregation before the Supreme Court', 'Grist: grain for a mill', 'Ideology presses on home', 'An effect, not the only reason'],
        land: [
          'In plain words: segregation gives the Communists something to use against us, and it makes even our friends wonder whether we mean what we say about democracy.',
          'The struggle put pressure on both countries to live up to their promises.',
          'Do not say that the Cold War ended segregation. Black Americans had fought it for generations. This was one more argument in their favor.'
        ],
        ask: 'Why would lawyers bring the Cold War into a case about schools?',
        listenFor: 'To show the judges that segregation hurt the country abroad as well as at home.'
      }
    },
    {
      phase: 'why', kind: 'convergence', eyebrow: 'III · Why Allies Became Rivals', kc: RIVALS,
      title: 'The ideas were old. Why did the struggle start after 1945?',
      footer: 'Historians still argue about which side did more to turn allies into enemies.',
      template: {
        drivers: [
          { label: 'Power', text: 'Two countries far stronger than the rest, with a broken Europe between them.' },
          { label: 'Ideas', text: 'Each believes the other\'s system is a danger to people everywhere.' },
          { label: 'Fear', text: 'Each sees its own moves as defense, and the other side\'s as attack.' }
        ],
        resultLabel: 'Three causes',
        result: 'Allies become rivals',
        link: 'Take one away. Would the other two have been enough?'
      },
      notes: {
        minutes: 2,
        keys: ['1917: the ideas already clash', '1945: the balance of power shifts', 'Fear turns moves into threats', 'Causes work together', 'Do not write the paragraph for them'],
        land: [
          'The United States had been at odds with Russia\'s communists since they took power in the revolution of 1917. What was new after 1945 was the power. That is the shift from Topic 8.1.',
          'Let pairs remove one cause and argue about what is left. There is no single right answer.',
          'Checkpoint 1 asks students to join a power cause and an ideas cause. Discuss it here, but do not write the finished paragraph on the board.'
        ],
        ask: 'Which cause would you take away to stop the Cold War?',
        listenFor: 'Any choice with a reason that uses a fact.',
        ap: 'Causation: explain how causes work together, not just that there were several.'
      }
    },
    {
      phase: 'curtain', kind: 'cine-mirror', eyebrow: 'III · Why Allies Became Rivals · March 1946', kc: RIVALS,
      title: 'Same countries, two words.',
      template: {
        left: { name: 'Winston Churchill' },
        right: { name: 'Joseph Stalin' },
        rows: [
          { label: 'He says', left: '"... an **iron curtain** has descended across the Continent."', right: 'What is "**surprising**" about wanting loyal governments nearby?' },
          { label: 'His word', left: '**Control**', right: '**Security**' },
          { label: 'He points to', left: 'Communist rule spreading across Eastern Europe', right: 'The German invasion and millions of Soviet dead' }
        ]
      },
      notes: {
        minutes: 3,
        keys: ['5 March, Missouri; 14 March, Pravda', 'Communists take power, 1945 to 1948', 'Unfair elections, arrests, pressure', 'German invasions in both world wars', 'Both men are pointing at facts'],
        land: [
          'Churchill was no longer prime minister. He spoke in Fulton, Missouri, on 5 March 1946, with President Truman in the audience. Stalin answered in the newspaper Pravda, printed on 14 March.',
          'Stalin\'s sentence, as the New York Times printed it: "... what can be surprising in the fact that the Soviet Union, in a desire to ensure its security for the future, tries to achieve that these countries should have governments whose relations to the Soviet Union are loyal?"',
          'Both words are their own. Two sentences later Churchill spoke of an "increasing measure of control from Moscow." Stalin spoke of security.',
          'About 27 million Soviet people had died. Stalin gave a much lower number at the time. Between 1945 and 1948 communists took control of one Eastern European country after another.',
          'The portraits are older than the argument: Churchill in 1941, Stalin in about 1942.'
        ],
        ask: 'Can both men be telling the truth about what they see?',
        listenFor: 'Yes, in part. The fear was real, and so was the loss of freedom. That is why this is hard.'
      }
    },
    {
      phase: 'truman', kind: 'scene-case', eyebrow: 'IV · 1947: Choose a Side · Washington', kc: RIVALS,
      title: 'March 1947: "... nearly every nation must choose ..."',
      template: {
        steps: [
          { label: 'He asks for', text: '**$400 million** for Greece, fighting communist rebels, and Turkey, under Soviet pressure.' },
          { label: 'He says', key: true, text: '"At the present moment in world history nearly every nation must choose between alternative ways of life."' },
          { label: 'The plan', text: '**Containment**: keep communism from spreading.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['12 March 1947, to Congress', 'Two countries, then "nearly every nation"', 'Greece: rebels. Turkey: Soviet pressure', 'Containment: hold the line', 'Do not source him: that is Module 05'],
        land: [
          'A real photograph of Truman speaking to Congress on 12 March 1947.',
          'The next sentence of the speech is "The choice is too often not a free one." Later he says, "... it must be the policy of the United States to support free peoples who are resisting attempted subjugation by armed minorities or by outside pressures."',
          'Only Greece was fighting communist rebels. Turkey was under pressure from the Soviet Union over the straits by Istanbul.',
          'Students source this speech in the Skill Builder. Teach what it says, and leave the four sourcing questions for them.'
        ],
        ask: 'He is asking for money for two countries. Why talk about the whole world?',
        listenFor: 'Take one or two guesses and leave it open. The Skill Builder comes back to it.'
      }
    },
    {
      phase: 'marshall', kind: 'annotated', eyebrow: 'IV · 1947: Choose a Side · The Marshall Plan', kc: RIVALS,
      title: 'Help with a purpose.',
      template: {
        imageWidth: .36, ratio: .7316,
        pins: [
          { x: .62, y: .28, label: 'The blades', text: 'Each one is a flag from Europe. They only turn together.' },
          { x: .1, y: .49, label: 'The tail', text: 'The American flag. A windmill\'s tail points it into the wind.' },
          { x: .86, y: .62, label: 'Not in the picture', text: 'The Soviet Union refused to join, and kept Eastern Europe out.' },
          { x: .72, y: .87, label: 'The word in yellow', text: 'Together. Countries that work together can recover.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['About $13 billion over four years', 'Food, machines, rebuilt factories', 'Also: keep hungry countries from communism', 'The Soviets were invited, and refused', 'Who steers this windmill?'],
        land: [
          'Offered by Secretary of State George Marshall in June 1947. Beginning in 1948, Congress gave about $13 billion over four years.',
          'The poster is from 1950. E. Spreckmeester made it for the American office that ran the plan.',
          'The plan did real good and it had a purpose. Truman had said, "The seeds of totalitarian regimes are nurtured by misery and want." Students should be able to say both.',
          'That sentence is from his March speech.'
        ],
        ask: 'Is the artist being honest about who steers?',
        listenFor: 'The American flag is there, but small and at the back. Some will say honest, some will say sly. Ask for the detail.'
      }
    },
    {
      phase: 'zhdanov', kind: 'source-hipp', eyebrow: 'IV · 1947: Choose a Side · Source It', kc: RIVALS,
      title: 'September 1947: Moscow draws its own map.',
      footer: 'Now you try it. In the **Skill Builder** the source is Truman.',
      template: {
        quote: '... two major camps: the imperialist and anti-democratic camp, on the one hand, and the anti-imperialist and democratic camp, on the other.',
        attribution: { author: 'Andrei Zhdanov', work: 'Report to communist parties', year: 'September 1947' },
        situation: 'Truman has asked Congress for money against communism. The **Marshall Plan** is on offer in Europe.',
        audience: '**Communist parties** from nine countries, meeting in Poland.',
        purpose: 'To line those parties up behind Moscow and **against** American aid.',
        pov: 'He is one of **Stalin\'s** closest helpers. He keeps the good word, "democratic," for his own side.'
      },
      notes: {
        minutes: 3,
        keys: ['Model 2.B aloud, one box at a time', 'Situation: six months after Truman', 'Audience: already communists', 'Purpose: against the Marshall Plan', 'Say how it SHAPES the words'],
        land: [
          'Read the quotation once. Then uncover the reasoning aloud: "He is speaking to communist parties, so he does not need to prove that communism is good. He needs to tell them whose side they are on."',
          'The first camp is led by the United States, he says, with Britain and France. The second is led by the Soviet Union.',
          'A weak sourcing answer names the audience and stops. A strong one says how the audience shaped the words.',
          'Students do this on Truman in the Skill Builder. Do not do Truman here.'
        ],
        ask: 'Both men use a good word for their own side. What are the two words?',
        listenFor: 'Truman says "free." Zhdanov says "democratic."',
        ap: 'Sourcing and Situation 2.B: explain the point of view, purpose, historical situation, and/or audience of a source.'
      }
    },
    {
      phase: 'names', kind: 'mirror-moves', eyebrow: 'IV · 1947: Choose a Side · One Move, Two Names', kc: RIVALS,
      title: 'Each side calls its own move defense.',
      footer: 'They disagree about who is **good**. But both of them cut the world into **two sides**.',
      template: {
        left: { name: 'How Washington saw it' }, right: { name: 'How Moscow saw it' }, middle: 'The move',
        moves: [
          { date: '1945 to 1948', move: 'Communists take power across Eastern Europe', leftWord: 'Conquest', left: 'Unfair elections, arrests, pressure.', rightWord: 'Security', right: 'Loyal neighbors, after two German invasions.' },
          { date: 'March 1947', move: 'American money for Greece and Turkey', leftWord: 'Support', left: '"... support free peoples ..."', rightWord: 'Pressure', right: 'Relief used "as an instrument of political pressure."' },
          { date: 'June 1947', move: 'The Marshall Plan', leftWord: 'Recovery', left: 'Food and factories, so that people do not turn to communism.', rightWord: 'Control', right: 'Europe "under the economic and political control of the United States."' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Same event, two names', 'The big words are summaries', 'Words in quotes: Truman, then Vyshinsky', 'This is what fear looks like', 'Two sides: both agree on that'],
        land: [
          'The large words are our summaries. The words in quotation marks are real: Truman on 12 March 1947, and Andrei Vyshinsky, who spoke for the Soviet Union at the United Nations on 18 September 1947.',
          'Cover the right-hand column and let students predict it before you show it.',
          'The footer is the hinge of the lesson. The next sections ask what happens to people who are told that there are only two sides.'
        ],
        ask: 'What do Truman and Zhdanov agree about?',
        listenFor: 'That the world is divided in two.'
      }
    },
    {
      phase: 'germany', kind: 'causal-fork', eyebrow: 'V · The Struggle Spreads · Countries Split', kc: LO,
      title: 'It splits a country.',
      footer: 'An effect happens to **someone**. Families now lived in two different states.',
      template: {
        originLabel: 'Germany, 1945',
        origin: 'Beaten, and divided among the four winners.',
        branches: [
          { label: 'West Germany, 1949', outcome: 'Capitalist', why: 'Elections between parties, and Marshall Plan money.' },
          { label: 'East Germany, 1949', outcome: 'Communist', why: 'One party in charge, and an economy planned by the state.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['Four zones become two states', 'West: May 1949. East: October 1949', 'Berlin is split too', 'The same people, two systems'],
        land: [
          'The United States, Britain, France and the Soviet Union each took a zone. The three western zones became West Germany in May 1949, and the Soviet zone became East Germany in October.',
          'Berlin, inside East Germany, was divided as well. The next slide shows its western half.',
          'East Germany had other small parties, but the communist-led party controlled them.'
        ],
        ask: 'How did the struggle cause this split?',
        listenFor: 'Neither side would let the other decide Germany\'s future, so each built its own Germany.'
      }
    },
    {
      phase: 'captions', kind: 'two-captions', eyebrow: 'V · The Struggle Spreads · Help Becomes a Contest', kc: LO,
      title: 'One building site, two stories.',
      template: {
        ratio: 1.62,
        captions: [
          { who: 'The sign says · West Berlin', text: 'Work is being done here ... with Marshall Plan help.', quoted: true, note: 'Translated from the German on the left-hand board.' },
          { who: 'The caption says · East German news agency, 1952', text: 'Hotels like this one, banks and business buildings are going up with American capital. The people in the Nissen huts are left with nothing.', quoted: true, note: 'Translated. Nissen huts were metal shelters. The agency worked for the East German state.' }
        ],
        question: 'Same hotel. According to **each** writer, who is the American money helping?'
      },
      notes: {
        minutes: 2,
        keys: ['A real picture, sent out February 1952', 'The Hotel Kempinski going up', 'Sign: thank the Marshall Plan', 'Caption: hotels, not homes', 'A caption is a source too'],
        land: [
          'The left-hand board reads, in German, that work in the Berlin emergency program is being carried out with Marshall Plan help. Part of it is cut off by the edge of the picture.',
          'The caption was written by Zentralbild, the picture agency of East Germany. The date on it, 5 February 1952, is the day the picture was issued. The photographer is not recorded. It also says that for West Berlin\'s government "preparations for the American war" come first. The huts are Nissen huts, metal shelters where people who had lost their homes were living.',
          'The German Federal Archives, which keep the picture, warn that old captions like this one may be wrong or biased.',
          'This is the same skill as on Zhdanov\'s slide, with a picture.'
        ],
        ask: 'Which caption is lying?',
        listenFor: 'Perhaps neither. The hotel was real, the American help was real, and so were the huts. Each one chooses what to tell you.'
      }
    },
    {
      phase: 'balloons', kind: 'story-scene', eyebrow: 'V · The Struggle Spreads · Culture Becomes a Weapon', kc: LO,
      title: 'Books cross the iron curtain by balloon.',
      template: {
        caption: 'A crew launches a balloon',
        steps: [
          { label: '1951 to 56', text: 'An American-backed group sends up **hundreds of thousands** of balloons from West Germany.' },
          { label: 'Cargo', key: true, text: 'Millions of leaflets, and copies of **Animal Farm**.' },
          { label: 'Below', text: '**Czechoslovakia** sends up **jets** to shoot them down.' },
          { label: 'Also', text: 'Radio, music, exhibitions. The **kitchen** in Moscow was part of this too.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Free Europe Committee and its radio', 'Czechoslovakia, Hungary, Poland', 'Animal Farm: a story against Stalin\'s rule', 'Both sides did this', 'A Soviet exhibition went to New York'],
        land: [
          'The picture is an AI reconstruction, not a photograph, so do not use it as evidence. Real launches used gas balloons like these, and also plastic ones shaped like pillows.',
          'The group was the Free Europe Committee, which also ran Radio Free Europe. It was presented as a private group, but the CIA was paying for it. One detailed later study counts about 590,000 balloons carrying about 300 million items. Another count is lower, so the slide says hundreds of thousands.',
          'Animal Farm, by the British writer George Orwell, is about farm animals whose revolution ends with new masters. Readers in Eastern Europe knew what it meant.',
          'Soviet culture traveled too: ballet, books, films, and an exhibition in New York in 1959.'
        ],
        ask: 'Why would a government send a fighter plane after a book?',
        listenFor: 'Because an idea can be a danger to a government that does not allow people to disagree.'
      }
    },
    {
      phase: 'door', kind: 'decision-crossroads', eyebrow: 'V · The Struggle Spreads · New Countries Pressed to Choose', kc: LO,
      title: 'Two rich strangers at the door.',
      template: {
        contextLabel: 'You lead a new country',
        context: 'You have just left an empire. You need a dam, schools and engineers. Both superpowers offer help, and each wants something back.',
        options: [
          { label: 'One way', action: 'Take one side', tradeoff: 'More money, sooner. But who makes your decisions now?' },
          { label: 'Another way', action: 'Take neither side', tradeoff: 'You stay free to choose. But who will pay for the dam?' }
        ],
        question: 'Which would you choose, and what would it cost you?'
      },
      notes: {
        minutes: 2,
        keys: ['Dozens of colonies become independent', 'Each superpower wants them', 'A real problem, not a trick', 'Hands up; one reason from each side', 'Keep the vote for section VII'],
        land: [
          'Put it to pairs, then take a quick show of hands and one reason for each choice. Write the count on the board.',
          'This is the position that leaders such as Sukarno and Nkrumah were in. The next two sections show what they said and did.',
          'The scene is made up. The pressure was real.'
        ],
        ask: 'Is there a third way?',
        listenFor: 'Someone may say: take help from both. Say, "Remember that," and move on.'
      }
    },
    {
      phase: 'bandung', kind: 'scene-case', eyebrow: 'VI · The People Nobody Asked · Bandung', kc: THIRD,
      title: 'April 1955: the voiceless ones speak.',
      template: {
        steps: [
          { label: 'Bandung, Indonesia', text: '**29 governments** of Asia and Africa meet. Neither superpower is invited.' },
          { label: 'President Sukarno', key: true, text: '"For many generations our peoples have been the voiceless ones in the world. We have been ... the peoples for whom decisions were made by others ..."' },
          { label: 'Think back', text: 'Who was **not** in the kitchen in Moscow?' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['29 governments of Asia and Africa', 'Sukarno: at the tall lectern, black cap', 'Indonesia fought the Dutch until 1949', '"First intercontinental conference of coloured peoples"', 'Words are cut; dots show where'],
        land: [
          'A real photograph of Sukarno opening the conference at Bandung, Indonesia, on 18 April 1955. He is at the tall lectern, in a light jacket and a black cap.',
          'The full sentence: "We have been the unregarded, the peoples for whom decisions were made by others whose interests were paramount, the peoples who lived in poverty and humiliation."',
          'He also called it "the first intercontinental conference of coloured peoples in the history of mankind!" That word was common then. Today we would say people of color.'
        ],
        ask: 'Who had been making the decisions?',
        listenFor: 'The colonial rulers. And now, two superpowers who want to line everybody up.'
      }
    },
    {
      phase: 'rollcall', kind: 'roll-call', eyebrow: 'VI · The People Nobody Asked · Who Was in the Room', kc: THIRD,
      title: 'Twenty-nine governments, and not one team.',
      footer: 'Bandung was **not** a meeting of neutral countries. That is what makes the next slide surprising.',
      template: {
        groups: [
          { id: 'w', tone: 'blue', mark: 'W', label: 'were in a big **Western alliance**, or had a security treaty with the United States' },
          { id: 'c', tone: 'red', mark: 'C', label: 'had a **communist** government' },
          { id: 'r', tone: 'green', label: 'the rest: some had ties to one side too, some wanted **no part** of either' }
        ],
        names: [
          { name: 'Afghanistan', group: 'r' }, { name: 'Burma', group: 'r' }, { name: 'Cambodia', group: 'r' }, { name: 'Ceylon', group: 'r' }, { name: 'China', group: 'c' }, { name: 'Egypt', group: 'r' },
          { name: 'Ethiopia', group: 'r' }, { name: 'Gold Coast', group: 'r' }, { name: 'India', group: 'r' }, { name: 'Indonesia', group: 'r' }, { name: 'Iran', group: 'r' }, { name: 'Iraq', group: 'w' },
          { name: 'Japan', group: 'w' }, { name: 'Jordan', group: 'r' }, { name: 'Laos', group: 'r' }, { name: 'Lebanon', group: 'r' }, { name: 'Liberia', group: 'r' }, { name: 'Libya', group: 'r' },
          { name: 'Nepal', group: 'r' }, { name: 'North Vietnam', group: 'c' }, { name: 'Pakistan', group: 'w' }, { name: 'Philippines', group: 'w' }, { name: 'Saudi Arabia', group: 'r' }, { name: 'South Vietnam', group: 'r' },
          { name: 'Sudan', group: 'r' }, { name: 'Syria', group: 'r' }, { name: 'Thailand', group: 'w' }, { name: 'Turkey', group: 'w' }, { name: 'Yemen', group: 'r' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['29 governments', 'Six in the best-known Western pacts', 'Two communist: China, North Vietnam', 'Gold Coast: still a colony, soon Ghana', 'Do not call the whole group neutral'],
        land: [
          'Treaties by April 1955: Turkey in NATO; Iraq and Turkey in the Baghdad Pact; Pakistan, Thailand and the Philippines in SEATO; Japan with the United States. China had a treaty with the Soviet Union.',
          'The green group had ties too. Several had bases, bilateral defense agreements or aid from one side, and Libya and Jordan each had a treaty with Britain. The blue group is only the best-known Western pacts.',
          'The Gold Coast was still a British colony with its own elected government. In 1957 it became Ghana.',
          'China in this story belongs to Topic 8.4. Name it and move on.'
        ],
        ask: 'If they do not agree about the Cold War, what could all 29 agree about?',
        listenFor: 'Colonialism. They had nearly all lived with it or beside it.'
      }
    },
    {
      phase: 'agreed', kind: 'fine-print', eyebrow: 'VI · The People Nobody Asked · What They Agreed', kc: THIRD,
      title: 'They could agree on this.',
      template: {
        docTitle: 'Final statement of the Bandung Conference, 24 April 1955',
        quoted: true, notesLabel: 'No to what? Yes to what?',
        clauses: [
          { n: 'Political', text: '... colonialism in all its manifestations is an evil which should speedily be brought to an end ...', note: '**No** to rule from outside, in every form it takes.', key: true },
          { n: 'Social', text: 'Recognition of the equality of all races and of the equality of all nations large and small.', note: '**Yes** to a world not ranked by race or size.' },
          { n: 'Cold War', text: 'Abstention from the use of arrangements of collective defence to serve the particular interests of any of the big powers.', note: '**No** to using alliances to serve a big power\'s interests. To abstain is to hold back.' }
        ],
        source: 'Final Communiqué of the Asian-African Conference, Bandung, 24 April 1955.'
      },
      notes: {
        minutes: 2,
        keys: ['Manifestations: every form it takes', '"All" covers Soviet control too, said some', 'Equality of all races', 'Big powers: both of them', 'Also: share experts, trade more'],
        land: [
          'Three sentences from one long statement. The labels on the left are ours.',
          'The words "in all its manifestations" were a compromise. Some delegates, such as Ceylon\'s prime minister, wanted Soviet control of Eastern Europe called colonialism too. Others did not. Everyone could sign this wording.',
          'They also promised technical help to one another, such as experts and training, and more trade among themselves. They said that they did not mean to form a bloc.'
        ],
        ask: 'Which line could annoy Washington? Which could annoy Moscow?',
        listenFor: 'The defense line, both. "All its manifestations," both: Europe\'s colonies, and Eastern Europe.'
      }
    },
    {
      phase: 'forgotten', kind: 'third-answer', eyebrow: 'VII · A Third Answer · The United Nations, 1960', kc: THIRD,
      title: 'Sukarno answers a philosopher.',
      template: {
        left: { tag: 'Group one', name: 'Declaration of Independence', text: 'United States, 1776' },
        right: { tag: 'Group two', name: 'Communist Manifesto', text: 'Marx and Engels, 1848' },
        center: { quote: 'But pardon me, Lord Russell ... I think you have forgotten something.', number: '1,000 million', unit: 'people and more', text: 'who follow **neither**' },
        source: 'Sukarno to the UN General Assembly, New York, 30 September 1960. He was answering the British philosopher Bertrand Russell.'
      },
      notes: {
        minutes: 2,
        keys: ['Russell: mankind in two groups', '"More than 1,000 million people"', '"We admire both ... learned from both"', 'Five principles of his own', 'An alternative ideology, not just a no'],
        land: [
          'Sukarno said that Russell had divided mankind into two groups, and had forgotten "more than 1,000 million people, the people of Asia and Africa, and possibly also Latin America too, who follow neither."',
          'He was polite about both: "... we admire both, and we have learned much from both, and we have been inspired by both."',
          'Then he offered Indonesia\'s own five principles: belief in God, nationalism, internationalism, democracy and social justice.',
          'So this is more than a refusal. He is offering an alternative.'
        ],
        ask: 'What is Sukarno against here, and what is he for?',
        listenFor: 'Against being sorted into two boxes. For ideas that grow out of a country\'s own history.'
      }
    },
    {
      phase: 'belgrade', kind: 'annotated', eyebrow: 'VII · A Third Answer · Belgrade, 1961', kc: THIRD,
      title: 'Leaders who would not line up.',
      footer: '**Aligned** means lined up with one side. This meeting began the **Non-Aligned Movement**.',
      template: {
        imageWidth: .5, ratio: 1.343,
        pins: [
          { x: .568, y: .1, label: 'Tito, Yugoslavia', text: 'The host. A communist, but not Moscow\'s.' },
          { x: .29, y: .34, label: 'Bandaranaike, Ceylon', text: 'The world\'s first woman prime minister.' },
          { x: .28, y: .585, label: 'Nkrumah, Ghana', text: 'His country has been free for four years.' },
          { x: .845, y: .6, label: 'Nehru, India', text: 'He leads the largest country here.' },
          { x: .138, y: .82, label: 'Sukarno, Indonesia', text: 'The host at Bandung.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['September 1961, 25 countries', '24 portraits; Congo is missing', 'Cuba is here, close to Moscow', 'A movement, with leaders and a job', 'Non-aligned is not silent'],
        land: [
          'A printed sheet. The seal in the middle says Belgrade Conference, September 1961. Who made it is not recorded. The names are in Serbo-Croatian: Gana is Ghana, Cejlon is Ceylon, Indija is India.',
          'It has 24 portraits. Twenty-five countries took part; the Congo is the one without a picture.',
          'Yugoslavia was communist, but in 1948 Stalin\'s group of parties had expelled it. Cuba was there too, although it was already moving close to the Soviet Union. Members leaned different ways. If a student says "neutral": Nkrumah\'s own phrase was "positive neutrality," which meant acting for peace, not staying out of everything.',
          'Sirimavo Bandaranaike became prime minister of Ceylon in July 1960.'
        ],
        ask: 'Why would a communist leader like Tito want to join?',
        listenFor: 'He did not want Moscow to give him orders. Non-alignment was about who decides, not only about capitalism and communism.'
      }
    },
    {
      phase: 'envoys', kind: 'story-scene', eyebrow: 'VII · A Third Answer · A Letter to Each Side', kc: THIRD,
      title: 'Non-aligned did not mean silent.',
      template: {
        side: 'left',
        caption: 'Washington, 12 September 1961: Sukarno walks with President Kennedy. Modibo Keita of Mali is hidden behind Kennedy.',
        steps: [
          { label: 'Two letters', text: 'The leaders at Belgrade write to **both** superpowers.' },
          { label: 'They ask', key: true, text: 'Please **talk** to each other.' },
          { label: 'To Washington', text: 'Sukarno, and President **Keita** of Mali.' },
          { label: 'To Moscow', text: 'Nehru of India, and **Nkrumah** of Ghana.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['Two letters, one appeal', 'They ask for talks, not favors', 'Fear of war, September 1961', 'Small states speak to giants'],
        land: [
          'A real photograph by Cecil Stoughton, on the lawn of the White House. Left to right: Secretary of State Dean Rusk, a man who is not named, Sukarno, Kennedy, and Keita, mostly hidden.',
          'The summer of 1961 was tense: a wall had just gone up in Berlin. The wars and the weapons are Topic 8.3.',
          'The superpowers did not do what the letters asked right away. The point is who was now asking.'
        ],
        ask: 'Six years earlier Sukarno called his people voiceless. What has changed?',
        listenFor: 'They speak to both superpowers, and are let in at the front door.'
      }
    },
    {
      phase: 'orders', kind: 'perspective-bands', eyebrow: 'VII · A Third Answer · Not Only a No', kc: THIRD,
      title: 'What did they push against, and what did they want instead?',
      template: {
        voices: [
          { name: 'Political', label: 'Pushed against', priority: 'Rule from outside, and a world cut into two camps', responseLabel: 'Wanted instead', response: 'Clue: "... decisions were made by others ..."' },
          { name: 'Economic', label: 'Pushed against', priority: 'Economies run for someone else', responseLabel: 'Wanted instead', response: 'Clue: First & 10, what they promised one another' },
          { name: 'Social', label: 'Pushed against', priority: 'A world ranked by race', responseLabel: 'Wanted instead', response: 'Clue: the Social line at Bandung' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['KC-6.2.V.B, word by word', 'Economic, political, social orders', 'Opposed AND promoted', 'Checkpoint 2 needs both halves', 'Pairs fill the right side from the clues'],
        land: [
          'The Key Concept has two verbs: opposed, and promoted alternatives. Students usually give the first half and stop.',
          'The right-hand column holds clues, not answers, because Checkpoint 2 asks for this. Pairs say what goes there. Listen for: new states that decide for themselves; trade with one another, and help from both sides; the equality of all races.',
          'Sukarno at Bandung named "economic control" as one form of colonialism in "modern dress."',
          'How new governments ran their economies at home is Topic 8.6.'
        ],
        ask: 'Which "wanted instead" would be hardest to get?',
        listenFor: 'Often the economic one, because the money was still in other hands. That leads to the next slide.'
      }
    },
    {
      phase: 'ghana', kind: 'cine-lower', eyebrow: 'VII · A Third Answer · Ghana', kc: THIRD,
      title: 'Nkrumah takes help from both.',
      footer: 'It was not simple. Some non-aligned governments **leaned** to one side when they needed money or weapons.',
      template: {
        beats: [
          { label: 'April 1960', key: true, text: '"... we face neither **East** nor **West**: we face **forward**." Accra, soon after a **French** nuclear test in the Sahara.' },
          { label: 'Then, a dam', text: 'Loans from the **United States**, **Britain** and the **World Bank**. Ghana pays half.' },
          { label: 'And a cotton mill', text: '**Soviet** engineers come to plan it.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['Kennedy and Nkrumah, 8 March 1961', 'The dam is on the Volta River', 'Soviet engineers, 1962', 'Not a democrat just for saying no', 'Remember the class vote'],
        land: [
          'A real photograph: Nkrumah in Washington with President Kennedy on 8 March 1961.',
          'The order matters: he spoke in April 1960. The loans and the Soviet engineers came after that.',
          'Look back at the vote on the two strangers. Nkrumah\'s answer was to deal with both.',
          'Be honest about the limits. Saying no to both superpowers did not make a leader a democrat. In 1960 Sukarno shut down Indonesia\'s elected parliament, and Nkrumah\'s government jailed opponents without trial.'
        ],
        ask: 'Is taking money from both sides a way to stay free, or a way to end up owing everybody?',
        listenFor: 'A reason either way. Both are fair.'
      }
    },
    {
      phase: 'retell', kind: 'fault-line', eyebrow: 'VII · A Third Answer · Retell It', kc: LO,
      retelling: true,
      title: 'Two answers, and a third.',
      template: {
        causes: [
          { name: 'Power', text: 'Two countries far above the rest' },
          { name: 'Ideas', text: 'Capitalism or communism, for everybody' },
          { name: 'Fear', text: 'My move is defense, yours is attack' }
        ],
        middleLabel: '1947: choose a side',
        left: { name: 'United States', text: '"free peoples"' },
        right: { name: 'Soviet Union', text: 'the "democratic camp"' },
        both: 'Both cut the world in two.',
        effects: [
          { name: 'Countries split', text: 'Germany, 1949' },
          { name: 'Help is a contest', text: 'The Marshall Plan; loans and dams' },
          { name: 'Culture is a weapon', text: 'Radio, balloons, a kitchen' },
          { name: 'New states are pressed', text: 'Two strangers at the door' }
        ],
        path: { label: 'A third answer', text: 'We will decide for ourselves. **Bandung, 1955. Belgrade, 1961.** Sukarno, Nkrumah.' }
      },
      notes: {
        minutes: 4,
        keys: ['Hide it; rebuild it from memory', 'Left: what brought it on', 'Right: what it did, to whom', 'The path goes round the crack', 'Correct the myths from the board'],
        land: [
          'This is the slide the lesson drives toward. Give students a minute to study it, then hide it and have pairs draw it from memory.',
          'One partner tells it from left to right: "Three things brought it on ..." The other partner follows the green path: who would not choose, and what did they want instead?',
          'Correct the myths here. Was it only about weapons? There are none on the board. Was everyone at Bandung neutral? No.',
          'The words "We will decide for ourselves" are our summary, so they carry no quotation marks on the slide.'
        ],
        ask: 'Start at any effect on the right. Which cause on the left would you trace it back to?',
        listenFor: 'A link with a because in it. Take it aloud, not as a finished paragraph.'
      }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Work Time · Modules 05, 06, 10',
      title: 'Now you do the history.',
      footer: 'In this order. Checkpoint 2 not finished in class? It is homework.',
      template: {
        modules: [
          { code: 'Module 05', name: 'Skill Builder', note: 'Source one speech: Truman, March 1947.', url: LESSON },
          { code: 'Module 06', name: 'Checkpoint 1', note: 'The causes. On your own, no coach.', url: LESSON },
          { code: 'Module 10', name: 'Checkpoint 2', note: 'An effect, a third answer, and one speaker\'s words. Draft, work with Socrates, revise.', url: LESSON }
        ]
      },
      notes: {
        minutes: 26,
        keys: ['All three required today, in order', 'Skill Builder: 2.B on Truman', 'Checkpoint 1: power and ideas together', 'Checkpoint 2: effect, then alternative', 'Unfinished Checkpoint 2 = homework'],
        land: [
          'Modules 05, 06 and 10 are required today, with the First & 10. Each button opens the lesson page.',
          'The Skill Builder (Module 05) uses the four sourcing questions from Zhdanov\'s slide on Truman\'s speech.',
          'Checkpoint 1 (Module 06), with no coach, asks how a power cause and an ideas cause worked together. Checkpoint 2 (Module 10) asks for one effect on a place or group, for what Sukarno, Nkrumah or the Non-Aligned Movement opposed and wanted instead, and for one of two quotations, from Sukarno or Nkrumah, to be sourced. Socrates is told that the skill is Causation.',
          'Early finishers, optional: the Evidence Lab (07), the Primary Source (08), which is Sukarno\'s speech at Bandung, or BeInTheRoom (09), inside the conference.'
        ],
        ask: 'Is there a person or a place in your effect?',
        listenFor: 'Checkpoint 1: the word "because" between two causes. Checkpoint 2: both halves, against and instead.'
      }
    },
    {
      phase: 'close', kind: 'frame-subtitle', kc: LO,
      title: 'Their answer: we will decide for ourselves.',
      subtitle: 'Next, Topic 8.3: each superpower wanted friends, and each wanted to be safe. What did they build to get both?',
      notes: {
        minutes: 2,
        keys: ['Belgrade, September 1961', 'Title: our words for their answer', 'Say the topic in one sentence', 'Hand off to 8.3'],
        land: [
          'A real photograph from the Museum of Yugoslavia: the leaders at Belgrade in 1961, standing in one long line around the room.',
          'The title is our summary of the third answer, not a quotation.',
          'Ask for the topic in one sentence. Leave the 8.3 question open.'
        ],
        ask: 'Why did an argument about how to live spread across the world, and who refused to take a side?',
        listenFor: 'Two powers with rival ideas, each afraid of the other, cut the world into two sides; and many new states said that they would decide for themselves.'
      }
    }
  ]
};
})();
