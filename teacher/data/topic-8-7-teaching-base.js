/* Topic 8.7 Teaching OS deck: One Date, Three Answers.
 * Source: docs/TOPIC-8-7-STORY-DRAFT.md, built from scripts/lib/ced-source/unit-8.js (CED p. 151).
 * Objective I: explain various reactions to existing power structures in the period after 1900.
 * Key Concepts: KC-6.2.V, V.A, V.C and V.D. Reasoning move: causation. Suggested skill: 2.B, sourcing and situation.
 *
 * Wall version: same date, three answers: refuse, crush, terrorize. Each had a cause. Each had a cost.
 * The thread is one calendar page, 11 September, torn off three times, and two questions: who was hurt, and who was
 * meant to be watching? The date is a coincidence, and the deck says so out loud.
 *
 * The same page comes back three times (calendar-leaves): open in section I, half empty in section VI for the class to
 * fill by talking, and full as the retelling slide (retelling: true).
 * Skill 2.B is taught in steps: a letter read together (Gandhi, slide 11), a pair of audiences (Kissinger, slide 17),
 * a sentence frame (slide 24), then alone in the Skill Builder (Eisenhower).
 *
 * Bridge only, never told here: the Salt March as a story and India's independence (7.5, 8.5), the Non-Aligned Movement
 * (8.2), proxy wars (8.3), the Soviet war in Afghanistan (8.8), Pinochet's economics (9.4), the end of apartheid and the
 * US civil rights laws (9.5). Birmingham, 1963 is the BeInTheRoom, so this deck never says how that story ends.
 * No picture of the burning towers or of a dead body, on any slide.
 *
 * No class dates yet: 8.7 is not on the schedule. Required modules, proposed: 02, 05, 06 and 10.
 */
(function(){
'use strict';
const V = 'KC-6.2.V';
const A = 'KC-6.2.V.A';
const C = 'KC-6.2.V.C';
const D = 'KC-6.2.V.D';
const LO = 'Unit 8: Learning Objective I';
const LESSON = '../unit-8/lesson-8-7-global-resistance.html#modules';

window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '8.7',
    minutes: 90,
    title: 'Global Resistance to Established Power Structures After 1900',
    subtitle: 'Same date, three answers: refuse, crush, terrorize. Each had a cause. Each had a cost.',
    essentialQuestion: 'When people and states answered power and conflict after 1900, what did they do, and what did it cause?',
    apFocus: 'Causation, with Sourcing and Situation 2.B',
    endTarget: 'Students can explain how nonviolence put pressure on people in power, and how one person, group or country said no to war. They can explain how one military government or the arms buildup made a conflict bigger, and why one movement attacked civilians and what came of it.'
  },

  priorities: {
    must: [
      'Two questions all day: who was hurt, and who was meant to be watching?',
      'Nonviolence is pressure. It leaves the people in charge with no good choice.',
      'The Key Concept says "further intensified." There was already a conflict. Force made it bigger.',
      'Attacking civilians had a political aim. Explain the aim, and say what came of it.',
      'Each answer is a cause and effect story, not a name on a list.'
    ],
    should: [
      'Say that the date is a coincidence, more than once.',
      'Tell Mandela whole: nonviolence, then sabotage, then talks.',
      'Say plainly that Al-Qaeda is not Islam, and let the chief mufti of Saudi Arabia say it too.'
    ],
    could: [
      'Point students who want more depth to the deep reading.',
      'Offer the Evidence Lab, the Primary Source or the BeInTheRoom scenario to early finishers.',
      'Ask who in the class has family from a place in today\'s story, only if you already know that the question is welcome.'
    ]
  },

  outline: {
    required: ['02 First & 10', '05 Skill Builder', '06 Checkpoint 1', '10 Checkpoint 2'],
    sections: [
      { label: 'I', title: 'Three Septembers', kc: V, points: [
        'One date, three years. A coincidence',
        'Refuse, crush, terrorize',
        'Who was hurt? Who was watching?'
      ] },
      { label: 'II', title: '1906: Refuse', kc: A, points: [
        'Gandhi in South Africa: an oath and a fire',
        'The choice with no good choice',
        'King in Montgomery, Mandela\'s turns'
      ] },
      { label: 'III', title: 'No to war', kc: A, points: [
        'One person: King, 1967',
        'One group: Greenham Common, 1982',
        'One state: Costa Rica, 1948'
      ] },
      { label: 'IV', title: '1973: Crush', kc: C, points: [
        'Chile, and how far it spread',
        'The same pattern in Spain and Uganda',
        'The business behind the weapons'
      ] },
      { label: 'V', title: '2001: Terror', kc: D, points: [
        'Shining Path in Peru',
        'Al-Qaeda: Nairobi before New York',
        'Why attack civilians?'
      ] },
      { label: 'VI', title: 'Put it together', kc: LO, points: [
        'Who was hurt? Who was watching?',
        'Retell it: one date, three answers',
        'How to read a source for its audience'
      ] }
    ],
    wrap: {
      title: 'Put it together',
      columns: ['Refuse', 'Crush', 'Terrorize'],
      rows: [
        { label: 'Examples', cells: ['Gandhi, King, Mandela at first', 'Pinochet, Franco, Amin', 'Shining Path, Al-Qaeda'] },
        { label: 'What they did', cells: ['Broke unjust laws in public and did not hit back', 'Used soldiers and police against opponents', 'Attacked people who were not soldiers'] },
        { label: 'What it caused', cells: ['Pressure on leaders who had to care who was watching', 'A longer and wider conflict', 'A hard answer from states, and more civilians dead'] }
      ]
    },
    vocabulary: [
      { term: 'Nonviolence', def: 'Refusing in public to go along with something unjust, accepting the punishment, and not hitting back.' },
      { term: 'Mohandas Gandhi', def: 'The lawyer who led Indians in South Africa, and later India, in nonviolent protest.' },
      { term: 'Martin Luther King Jr.', def: 'The minister who led the Montgomery bus boycott and spoke against the war in Vietnam.' },
      { term: 'Apartheid', def: 'South African laws that separated people by race and kept almost all power for the white minority.' },
      { term: 'Nelson Mandela', def: 'The South African leader who used nonviolence, then helped start an armed group, then led talks.' },
      { term: 'Coup', def: 'A sudden takeover of a government, often by an army.' },
      { term: 'Augusto Pinochet', def: 'The general who ruled Chile after the coup of 1973.' },
      { term: 'Francisco Franco', def: 'The general who ruled Spain after winning a civil war in 1939.' },
      { term: 'Idi Amin', def: 'The general who ruled Uganda from 1971 to 1979.' },
      { term: 'Military-industrial complex', def: 'Eisenhower\'s name for a huge army and a huge weapons industry together.' },
      { term: 'Shining Path', def: 'A communist group in Peru that killed people who would not obey it.' },
      { term: 'Terrorism', def: 'Violence against civilians, to frighten many others and win a political aim.' },
      { term: 'Al-Qaeda', def: 'The group, led by Osama bin Laden, that attacked embassies in Africa in 1998 and the United States in 2001.' }
    ],
    watch: [
      { myth: '"Nonviolence means doing nothing."', fix: 'People went on strike, filled jails and emptied buses. It was planned to put pressure on someone.' },
      { myth: '"Mandela never used force."', fix: 'In 1961 he helped to start an armed group. He said why, in court.' },
      { myth: '"A dictator brings order."', fix: 'Chile\'s conflict spread to other countries and came back at home. Quiet is not the same as agreement.' },
      { myth: '"Terrorists are just crazy."', fix: 'They had aims and a plan. Explaining the plan does not excuse it.' },
      { myth: '"Al-Qaeda speaks for Muslims."', fix: 'Muslim leaders condemned the attacks, and dozens of the people killed were Muslims.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the objective, the cautions.', students: 'Not projected.', slide: 1 },
    { id: 'beready', label: 'BeReady', range: '0-4', minutes: 4, teacher: 'Retrieve 8.3 and 8.5.', students: 'Answer from memory.', slide: 2 },
    { id: 'question', label: 'The Question', range: '4-5', minutes: 1, teacher: 'One face, one question.', students: 'Predict one answer to power.', slide: 3 },
    { id: 'roadmap', label: 'Road Map', range: '5-6', minutes: 1, teacher: 'Read the six headers.', students: 'Draw three calendar pages.', slide: 4 },
    { id: 'first10', label: 'First & 10', range: '6-20', minutes: 14, teacher: 'Read "One Date, Three Answers" in class.', students: 'Read, answer three questions, rate confidence.', slide: 5 },
    { id: 'leaves', label: 'I: Three Septembers', range: '20-22', minutes: 2, teacher: 'Three pages. Say "coincidence."', students: 'Name each answer in one word.', slide: 6 },
    { id: 'oath', label: 'II: 1906, Refuse', range: '22-34', minutes: 12, teacher: 'Keep asking: what did it cost the people in charge?', students: 'Explain the pressure.', slide: 7 },
    { id: 'notowar', label: 'III: No to War', range: '34-37', minutes: 3, teacher: 'A person, a group, a state.', students: 'Say what each one risked.', slide: 12 },
    { id: 'santiago', label: 'IV: 1973, Crush', range: '37-49', minutes: 12, teacher: 'Find the word "further."', students: 'Trace how the conflict grew.', slide: 13 },
    { id: 'chuschi', label: 'V: 2001, Terror', range: '49-58', minutes: 9, teacher: 'Calm and plain. Aim, target, result.', students: 'Explain why civilians were attacked.', slide: 18 },
    { id: 'watching', label: 'VI: Put It Together', range: '58-64', minutes: 6, teacher: 'Empty boxes, then the full page.', students: 'Fill, retell, source.', slide: 22 },
    { id: 'worktime', label: 'Work Time', range: '64-88', minutes: 24, teacher: 'Launch three modules, then circulate.', students: 'Skill Builder, Checkpoint 1, Checkpoint 2.', slide: 25 },
    { id: 'close', label: 'Landing', range: '88-90', minutes: 2, teacher: 'One sentence, and the hand-off to 8.8.', students: 'Say the topic in one sentence.', slide: 26 }
  ],

  quickLaunch: [
    { label: 'Student Lesson 8.7', url: '../unit-8/lesson-8-7-global-resistance.html' },
    { label: 'First & 10', url: '../unit-8/first-and-10-topic-8-7-global-resistance-capture.html' },
    { label: 'Deep Reading', url: '../unit-8/deep-reading-topic-8-7-global-resistance.html' }
  ],
  projection: { storageKey: 'behistorical-topic-8-7-slide', title: 'Topic 8.7 Presentation', file: 'present-topic-8-7.html' },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'Same date, three answers: refuse, crush, terrorize. Each had a cause. Each had a cost.',
      subtitle: 'Causation, with Sourcing and Situation 2.B. One learning objective, four Key Concepts.',
      notes: {
        minutes: 2,
        keys: ['Spine: one date, three answers', 'Who was hurt? Who was watching?', 'The date is a coincidence', '"Further": force made it bigger', 'Al-Qaeda is not Islam', 'Know your room before section V'],
        land: [
          'CED p. 151. Learning objective I: "Explain various reactions to existing power structures in the period after 1900."',
          'KC-6.2.V: conflict dominated much of the century; many people and groups, including states, opposed this trend, and some intensified the conflicts.',
          'KC-6.2.V.A: people challenged the many wars of the century, and some, such as Gandhi, King and Mandela, promoted nonviolence. All three names are required.',
          'KC-6.2.V.C: militaries and militarized states often responded in ways that further intensified conflict. Chile, Spain, Uganda and the arms buildup are optional examples.',
          'KC-6.2.V.D: some movements used violence against civilians for political aims. Shining Path and Al-Qaeda are optional examples.',
          'Three cautions. Some students may have lost someone, or may have been blamed for these attacks because of their faith or their name: nobody in the room speaks for a group. No slide shows the burning towers or a body. And this lesson explains violence without excusing it: say that sentence aloud in section V.'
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
          { label: 'Topic 8.3', text: 'How did the two superpowers fight each other without fighting each other directly?' },
          { label: 'Topic 8.5', text: 'Name one colony that left its empire by talks and one that left by war.' },
          { label: 'Topic 8.5', text: 'In Algeria, who was hurt by bombs in cafés and by torture?' }
        ],
        turn: 'New flags, old armies, and weapons everywhere. When people thought that power was wrong, **what could they do about it?**'
      },
      notes: {
        minutes: 4,
        keys: ['Fast answers, no reteaching', '8.3: proxy wars, weapons, allies', '8.5: talks and war', 'Civilians were hurt: hold on to that'],
        land: [
          'No notes. Take fast answers and do not reteach.',
          'Accept: proxy wars, sending weapons and advisers, alliances (8.3); for example Ghana and Algeria (8.5); civilians on both sides, and prisoners (8.5).',
          'The third answer matters today. People who were not soldiers were hurt on purpose, by a movement and by a state.'
        ],
        ask: 'If you thought that a law was wrong, what is the first thing you would do?',
        listenFor: 'Complain, vote, march, break it, leave. Keep the list on the board.',
        ap: 'Retrieval plus bridge: new countries, old borders and armed superpowers.'
      }
    },
    {
      phase: 'question', kind: 'frame-question', eyebrow: 'Today\'s Question',
      title: 'What do you do when you think power is wrong?',
      subtitle: 'After 1900, people and states gave very different answers. What did each answer cause?',
      notes: {
        minutes: 1,
        keys: ['One question for the whole day', 'The man in the picture is a lawyer', 'Take one prediction'],
        land: [
          'Read the two questions aloud.',
          'The picture is Mohandas Gandhi in Johannesburg in 1906. Most students know an old man in white cloth. He was a lawyer in a suit, in his thirties, in South Africa.',
          'Take one prediction and move on.'
        ],
        ask: 'Do you recognize this person?',
        listenFor: 'Usually not. Good. That is the point of the picture.'
      }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Today\'s Road Map', title: 'Where we are going today.',
      template: {
        question: 'When people and states answered power and conflict, what did they do, and what did it cause?',
        stops: [
          { label: 'I', text: 'Three Septembers' },
          { label: 'II', text: '1906: Refuse' },
          { label: 'III', text: 'No to war' },
          { label: 'IV', text: '1973: Crush' },
          { label: 'V', text: '2001: Terror' },
          { label: 'VI', text: 'Put it together' }
        ],
        thenLabel: 'Then',
        then: 'Skill Builder · Checkpoint 1 · Checkpoint 2'
      },
      notes: {
        minutes: 1,
        keys: ['Read the six headers aloud', 'Page: three calendar pages', 'Five rows under each', 'Leave a strip at the bottom'],
        land: [
          'Read the headers aloud. Every story slide names its section.',
          'Have students draw three calendar pages across the top of a sheet: 1906, 1973, 2001. Under each, five rows: they faced, they did, who was hurt, who was meant to be watching, what it caused. Leave a strip at the bottom for the people who said no to war. Slide 22 and the retelling slide fill the same rows.'
        ],
        ask: 'What do you already know about one of these three years?',
        listenFor: 'Almost always 2001. Ask what they know about the other two, and leave it open.'
      }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10',
      title: 'Read to find out what each answer caused.',
      subtitle: 'Each time somebody acts, ask: who was hurt, and who was meant to be watching?',
      action: { label: 'Open First & 10', url: '../unit-8/first-and-10-topic-8-7-global-resistance-capture.html' },
      notes: {
        minutes: 14,
        keys: ['Read "One Date, Three Answers" in class', 'Two questions, every time', 'Question 1: how was it pressure?', 'Listen for "because"', 'Answers reach Canvas via Gather'],
        land: [
          'Students read in class. The slides that follow retell the reading with evidence, so they are retrieval, not a first telling.',
          'Section 5 of the reading tells about attacks on civilians. It is plain and has no graphic detail. Watch for a student who goes quiet.',
          'Question 01 asks how nonviolence put pressure on power. Question 02 asks how a conflict got bigger. Question 03 asks who was hurt and who was meant to be watching.'
        ],
        ask: 'Which answer to power surprised you?',
        listenFor: 'Often Costa Rica, or that Mandela changed his mind.'
      }
    },
    {
      phase: 'leaves', kind: 'calendar-leaves', eyebrow: 'I · Three Septembers', kc: V,
      title: 'One date. All three were Tuesdays.',
      footer: 'It is a **coincidence**. The date caused nothing. But it lets us put three answers side by side.',
      template: {
        month: 'September', day: '11',
        leaves: [
          { year: '1906', word: 'Refuse', where: 'Johannesburg, South Africa', text: 'A packed theater. People raise their hands and swear to **disobey a law**.' },
          { year: '1973', word: 'Crush', where: 'Santiago, Chile', text: 'Chile\'s own air force **bombs the palace** of Chile\'s own president.' },
          { year: '2001', word: 'Terrorize', where: 'New York, Washington and Pennsylvania', text: 'Hijackers turn four **passenger planes** into weapons.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Say "coincidence" out loud', 'Three answers to power or conflict', 'Not equal, and not the same', 'Two questions: hurt? watching?'],
        land: [
          'In a century full of wars, people kept running into power that they thought was wrong: a law, a government, an enemy. These are three answers.',
          'Putting them side by side does not mean that they are alike. The work of the day is to say how they are different.',
          'Write the two questions on the board and leave them there: Who was hurt? Who was meant to be watching?'
        ],
        ask: 'What is the difference between disobeying a law and attacking the people who made it?',
        listenFor: 'Who gets hurt. That is the first of the two questions.',
        ap: 'KC-6.2.V: some people and groups, including states, opposed the trend toward conflict. Some intensified it.'
      }
    },
    {
      phase: 'oath', kind: 'story-scene', eyebrow: 'II · 1906: Refuse · Gandhi in South Africa', kc: A,
      title: 'First an oath. Then a fire.',
      template: {
        steps: [
          { label: '1906', text: 'A planned law: Indians must register, give **fingerprints** and carry a certificate.' },
          { label: '1908', text: 'More than 2,000 certificates go into an iron pot and **burn**, in public.' },
          { label: '1913', text: 'Women join. Then thousands of miners and farm workers go on **strike**.' },
          { label: '1914', key: true, text: 'The government **gives in on several points**. Other unfair laws stay.' }
        ]
      },
      notes: {
        minutes: 3,
        keys: ['An oath, with God as witness', 'August 1908: the pot', 'November 1913: the march', '1914: a partial win', 'Some were left out'],
        land: [
          'The oath: Gandhi warned the crowd first. You could be jailed, beaten, ruined. Then everyone stood with a raised hand. We know this mostly from Gandhi\'s own book, written years later.',
          'The law was passed in 1907. It covered Chinese people too, and some of them resisted.',
          'What 1914 gave: the end of a tax of three pounds a year on former contract workers, and legal recognition of Hindu and Muslim marriages.',
          'Tell the whole story if it comes up. The campaign was for Indians. Gandhi did not ask Black South Africans to join, and some of what he wrote about them in those years was racist. Historians disagree about how far his views changed.',
          'The picture: marchers pass through Volksrust, just inside the Transvaal, in November 1913. Someone wrote the caption on the photograph.'
        ],
        ask: 'Why burn the certificates in public? They could have thrown them away at home.',
        listenFor: 'To be seen. So that the government could not pretend that nothing had happened.'
      }
    },
    {
      phase: 'trap', kind: 'no-good-choice', eyebrow: 'II · 1906: Refuse · How It Works', kc: A,
      title: 'Put the people in charge in a corner.',
      footer: 'It put the most pressure on leaders who **had to care about who was watching**.',
      template: {
        act: 'They break an unjust law **in public**, accept the punishment, and do not hit back.',
        who: 'What does the government do now?',
        costLabel: 'What it costs',
        arms: [
          { does: 'Arrest everybody', cost: 'The jails fill up, the work stops, and newspapers far away write about it.' },
          { does: 'Leave them alone', cost: 'Everyone can see that **the law is dead**.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Both answers cost the ruler', 'It is pressure, not politeness', 'It needs discipline and numbers', 'What if nobody is watching?'],
        land: [
          'This is the mechanism for the whole section. Use the word pressure.',
          'The picture: on 6 November 1913 a policeman stops Gandhi, who is leading striking miners toward the Transvaal. Look at the line of people behind them.',
          'Gandhi\'s name for the method was satyagraha, "suht-YAH-gruh-huh," holding on to the truth.'
        ],
        ask: 'What kind of ruler could this not work against?',
        listenFor: 'One who does not care who is watching, or who can keep everyone from finding out. Keep that thought for Sharpeville and for Chile.',
        ap: 'KC-6.2.V.A: "promoted the practice of nonviolence as a way to bring about political change."'
      }
    },
    {
      phase: 'montgomery', kind: 'cine-lower', eyebrow: 'II · 1906: Refuse · It Crosses an Ocean', kc: A,
      title: 'Montgomery, Alabama: 381 days of empty seats.',
      template: {
        beats: [
          { label: '1 Dec. 1955', text: '**Rosa Parks** keeps her seat on this bus. She is arrested.' },
          { label: 'The answer', text: 'Black riders, most of the riders, **stop riding**. They walk and share cars.' },
          { label: 'The test', text: 'Someone bombs **King\'s** house. He asks an angry crowd to go home in peace.' },
          { label: 'Dec. 1956', key: true, text: 'After a Supreme Court ruling, they ride again and **sit where they like**.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['More than a year of walking', 'The bus company lost most riders', 'King was 26', '"Gandhi in India showed it could work"', 'Boycott and court case together'],
        land: [
          'The Henry Ford Museum, where the bus stands now, says that this is the bus. It has been restored.',
          'King said: "Christ showed us the way, and Gandhi in India showed it could work."',
          'Thousands of people carried this. Women in Montgomery printed the first leaflets overnight, and drivers ran a carpool.',
          'The boycott and the court case worked together. Do not let one of them take all the credit.',
          'The police report of the arrest is in the Evidence Lab. There is a surprise in it: look at the name of the place.'
        ],
        ask: 'Who was hurt by this protest, and who felt the pressure?',
        listenFor: 'The people who walked were hurt: lost jobs, arrests, bombs. The bus company and the city felt the pressure.'
      }
    },
    {
      phase: 'mandela', kind: 'cause-chain', eyebrow: 'II · 1906: Refuse · Mandela\'s Turns', kc: A,
      title: 'One man, and a choice he had to make again.',
      footer: '"Fifty years of non-violence had brought the African people nothing but more and more repressive legislation, and fewer and fewer rights." Mandela, in court, 1964. "Repressive" laws take freedom away.',
      template: {
        steps: [
          { label: '1952', text: 'The Defiance Campaign. More than 8,000 people break apartheid laws and go to jail.' },
          { label: '1960', text: 'Sharpeville. Police kill at least 69 people at a protest. Mandela\'s party is banned.' },
          { label: '1961', text: 'Mandela helps to start an armed group. It attacks power lines and offices.', key: true },
          { label: '1990', text: 'After 27 years in prison, he leads his side in talks that end apartheid.' }
        ],
        links: ['then', 'so', 'later']
      },
      notes: {
        minutes: 3,
        keys: ['Nonviolence, sabotage, then talks', 'The state\'s answer changed his', 'At first: no loss of life', 'The CED names him for nonviolence', '"Repressive": laws that take freedom'],
        land: [
          'Apartheid, "uh-par-tide," separated people by race and kept almost all power for the white minority.',
          'Read the quotation slowly. "Repressive legislation" means laws that take freedom away. He said this on trial for his life, to a judge, and for the world to read.',
          'Say it plainly: the CED names Mandela for nonviolence, and that is true of the 1950s and of the talks. It is not the whole story. He chose sabotage because, he said, it "did not involve loss of life." Later attacks by the same group did kill civilians.',
          'How apartheid ended belongs to 9.5.'
        ],
        ask: 'What did Sharpeville cause?',
        listenFor: 'The state\'s violence helped to turn a peaceful movement into an armed one. Hold on to that pattern: it is section IV.'
      }
    },
    {
      phase: 'letter', kind: 'fine-print', eyebrow: 'II · 1906: Refuse · Read a Letter Together', kc: A,
      title: 'Who warns an opponent first?',
      footer: 'He had told his opponent the day, the law and the reason. **Why would anyone do that?**',
      template: {
        docTitle: 'Letter, Gandhi to the British ruler of India, 2 March 1930',
        quoted: true, notesLabel: 'Ask the page',
        clauses: [
          { n: '1', text: 'DEAR FRIEND,', note: '**Audience.** He is writing to Lord Irwin, who can put him in jail.' },
          { n: '2', text: '... my ambition is no less than to convert the British people through non-violence, and thus to make them see the wrong they have done to India.', note: '**Purpose.** To change minds, not to beat an army. Whose minds?', key: true },
          { n: '3', text: 'But if you cannot see your way to deal with these evils ... on the eleventh day of this month, I shall proceed ... to disregard the provisions of the salt laws.', note: '**Situation.** A tax on salt that even the poorest had to pay.' }
        ],
        missing: { text: '(Not part of the letter.) Who else would read this, if it were printed in newspapers?', label: 'One more reader?', note: 'A letter can have an audience that is **not** on the envelope.' },
        source: 'Gandhi to Lord Irwin, the viceroy of India, as printed in his Selected Letters. "Provisions" are the parts of a law.'
      },
      notes: {
        minutes: 2,
        keys: ['Skill 2.B, together', 'Audience, purpose, situation', 'A second audience: the world', 'The march itself is 7.5'],
        land: [
          'This is the first of three sources for the same skill. Here you do it together. With Kissinger, in section IV, they do it in pairs. In the Skill Builder they do it alone.',
          'The Salt March itself was Topic 7.5. Use the letter, not the march. The march set out on 12 March.',
          'Gandhi was 60 now, not the lawyer of 1906.'
        ],
        ask: 'Why give your opponent a warning and a date?',
        listenFor: 'So that the government has time to change its mind, and so that everyone else is watching when the day comes.',
        ap: 'Skill 2.B: explain the point of view, purpose, historical situation, and/or audience of a source.'
      }
    },
    {
      phase: 'notowar', kind: 'cine-trio', eyebrow: 'III · No to War', kc: A,
      title: 'A preacher, a fence and a hammer.',
      template: {
        claimLabel: 'One person, one group, one state',
        claim: 'They said no to **war itself**.',
        panels: [
          { label: 'Martin Luther King Jr.', note: 'New York, 4 April 1967', items: ['Speaks against his own country\'s war in Vietnam', 'Big newspapers and some friends turn on him'] },
          { label: 'Greenham Common', note: 'England, 12 December 1982', items: ['30,000 women hold hands around a missile base', 'The missiles come anyway. By 1991 they are gone'] },
          { label: 'Costa Rica', note: '1 December 1948', items: ['Its leader swings a hammer at a fort\'s wall', 'The army is abolished'] }
        ]
      },
      notes: {
        minutes: 3,
        keys: ['"Including states": Costa Rica', 'King was murdered one year later', 'Historians disagree about Greenham', 'Figueres had two reasons'],
        land: [
          'This is the half of the Key Concept that is easy to skip: people "challenged the many wars of the century."',
          'King said that young Black men were being sent "eight thousand miles away to guarantee liberties in Southeast Asia which they had not found in southwest Georgia and East Harlem." He was murdered on 4 April 1968.',
          'Greenham: in 1987 the United States and the Soviet Union signed a treaty to get rid of missiles like these. How much did the women do to cause it? Historians disagree, so do not promise students that protest did it.',
          'José Figueres, "fee-geh-res," had just won a civil war. A country with no army also has no generals to overthrow him. Nine days later armed men crossed from Nicaragua. Neighbors helped, and the army did not come back.',
          'The BeSurreal module tells the hammer story. The National Museum shows a hammer; a museum on Figueres\'s farm says that it has the real one.'
        ],
        ask: 'What did each of them risk?',
        listenFor: 'King: friends, support, his safety. The women: jail, cold, being laughed at. Costa Rica: being invaded.',
        ap: 'KC-6.2.V: "individuals and groups—including states—opposed this trend."'
      }
    },
    {
      phase: 'santiago', kind: 'story-scene', eyebrow: 'IV · 1973: Crush · Chile', kc: C,
      title: 'Santiago: an army turns on its own government.',
      template: {
        side: 'left',
        steps: [
          { label: '1970', text: 'Chileans elect **Salvador Allende**, a socialist, with about a third of the votes.' },
          { label: 'By 1973', text: 'A deeply divided country: prices, strikes, and **secret US money** against him.' },
          { label: '11 Sept.', key: true, text: 'The armed forces take over: a **coup**. Allende dies in the palace.' },
          { label: 'After', text: '**Pinochet** rules for more than 16 years. Over 3,000 are killed or disappear.' }
        ]
      },
      notes: {
        minutes: 3,
        keys: ['There was already a conflict', '"Ah-yen-day," "pee-no-chet"', 'US paid to weaken him; no proof it joined in', 'Who counted: Chile itself'],
        land: [
          'Start with the conflict that came first. The Key Concept says "further intensified."',
          'The United States spent about eight million dollars in secret against Allende between 1970 and the coup. A US Senate investigation found no evidence that it took a direct part in the coup of 1973.',
          'Chile\'s own commissions later counted more than 3,000 people killed or disappeared, and tens of thousands who were tortured or jailed for politics. The national stadium was used as a prison.',
          'The picture was printed in a pro-government newspaper on the first anniversary, in 1974. That is a sourcing question too: why would they want to show it?',
          'How Pinochet changed the economy belongs to 9.4.'
        ],
        ask: 'If an army takes power to end a conflict, how would you check if it worked?',
        listenFor: 'Look at what happened next. Did people stop fighting, or only stop talking? Go to the next slide.'
      }
    },
    {
      phase: 'spread', kind: 'ripple', eyebrow: 'IV · 1973: Crush · Did It End the Conflict?', kc: C,
      title: 'How far did it travel?',
      footer: 'In 1988 Pinochet asked for eight more years. **56 in every 100** voters said No.',
      template: {
        center: { name: 'The coup', text: '1973' },
        listLabel: 'From Santiago outward',
        rings: [
          { name: 'Inside Chile', text: 'Prisoners in the **national stadium**. In the 1980s some Chileans take up guns. In 1986 they nearly kill Pinochet.' },
          { name: 'South America', text: '1975: Chile and four other governments agree to **hunt one another\'s enemies** across borders.' },
          { name: 'Washington, D.C.', text: '1976: Chile\'s secret police set off a **car bomb**. Two people die.', key: true }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Force moved the conflict', 'Operation Condor, 1975', 'Washington, 21 September 1976', '1988: 56 No, 44 Yes', 'Some refused without violence'],
        land: [
          'The agreement of 1975 is called Operation Condor.',
          'The bomb in Washington killed Orlando Letelier, who had been a minister under Allende, and Ronni Moffitt, an American who worked with him.',
          'Others in Chile refused without violence. Women whose sons and husbands had disappeared stood in the street with photographs. Students will meet them at the end of the lesson.',
          'Pinochet left the presidency in March 1990.'
        ],
        ask: 'Did the coup end the conflict? Use one ring as proof.',
        listenFor: 'It made people quiet for a while. It also spread the conflict to other countries and later brought armed resistance at home.'
      }
    },
    {
      phase: 'pattern', kind: 'conflict-grew', eyebrow: 'IV · 1973: Crush · The Same Pattern', kc: C,
      title: 'Force went in. What came out?',
      footer: 'Force can make people **quiet**. That is not the same as making them **agree**.',
      template: {
        rows: [
          { place: 'Chile', who: 'Augusto Pinochet', dispute: 'A country split over its elected president', force: 'A coup, prisons, secret police', grew: '?' },
          { place: 'Spain', who: 'Francisco Franco', dispute: 'A civil war, won in 1939', force: 'Tens of thousands executed. The **Basque** language kept out of schools', grew: '?' },
          { place: 'Uganda', who: 'Idi Amin', dispute: 'Leaders already fighting over who will rule', force: 'A coup. Ugandans killed. The country\'s **Asians** ordered out', grew: '?' }
        ]
      },
      notes: {
        minutes: 3,
        keys: ['Students fill the last column', 'Chile: killings abroad, armed groups', 'Spain: ETA, from 1959', 'Uganda: war with Tanzania, 1978', 'They must explain the "so"'],
        land: [
          'The last column is blank on purpose. Students fill it from the First & 10. Do Chile together: Pinochet\'s police killed opponents in other countries, and armed groups formed at home. Then pairs take Spain or Uganda and say the row as one sentence with "so" in it.',
          'Spain: in 1959 young Basques started ETA, which later killed more than 800 people. Most of them died after Franco was dead. A conflict can outlive the person who fed it.',
          'Uganda: estimates of the dead run from 80,000 to 500,000. Nobody ever made a full count. At least 50,000 Asians were ordered out in 1972. Many had been born in Uganda or had lived there for generations.',
          'Uganda, first column: in 1966 Milton Obote, who had just made himself president, sent the army under Amin against the king of Buganda. Amin overthrew Obote in 1971. Last column: Obote had taken refuge in Tanzania, and thousands of Ugandans had fled there. In 1978 Amin\'s army invaded Tanzania, and in April 1979 Tanzanian soldiers and Ugandan exiles took his capital. Say "ee-dee ah-meen."'
        ],
        ask: 'Pick a row. What would you have to show to prove that force caused the bigger dispute?',
        listenFor: 'That the people who fought back gave the force as their reason, or that it happened because of what the ruler did. "It came after" is not enough.',
        ap: 'KC-6.2.V.C: "often responded to the proliferation of conflicts in ways that further intensified conflict."'
      }
    },
    {
      phase: 'machine', kind: 'feedback-loop', eyebrow: 'IV · 1973: Crush · The Business Behind It', kc: C,
      title: 'Somebody has to make the weapons.',
      footer: 'By 1986 there were about **70,000 nuclear weapons** in the world.',
      template: {
        centerLabel: 'Eisenhower, 1961',
        center: 'A "military-industrial complex"',
        nodes: [
          { tag: 'One side', name: 'Builds more', text: 'It says it must, to be safe', key: true },
          { tag: 'The other side', name: 'Feels less safe', text: 'So it builds more too' },
          { tag: 'At home', name: 'Factories grow', text: 'Jobs, companies and generals now depend on new orders' },
          { tag: 'Abroad', name: 'Weapons travel', text: 'Given and sold to governments and rebels in other wars' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Each step feeds the next', 'A general gave the warning', '"Unwarranted influence"', 'The Soviet Union had its own', 'His page is in the Skill Builder'],
        land: [
          'The military-industrial complex is a huge army and a huge weapons industry together. The name is from President Dwight Eisenhower\'s last speech, 17 January 1961. He had been a five-star general.',
          'He warned of "unwarranted influence," more power than it should have. He did not say that the country needed no army.',
          'The Skill Builder uses a page of the copy that was made for him to read from, with words underlined by hand. Do not analyze the speech here.',
          'Topic 8.3 told where the weapons went.'
        ],
        ask: 'Where could somebody break this loop?',
        listenFor: 'A treaty, as in 1987. People refusing, as at Greenham Common. A state deciding to have no army. Connect back to section III.'
      }
    },
    {
      phase: 'rooms', kind: 'two-rooms', eyebrow: 'IV · 1973: Crush · One Man, Two Audiences', kc: C,
      title: 'What changes when the audience changes?',
      template: {
        speaker: { name: 'Henry Kissinger', role: 'US Secretary of State, in Santiago, Chile' },
        date: '8 June 1976',
        rooms: [
          { time: 'Noon', place: 'A private meeting', audience: 'General Pinochet and a few officials. The notes are stamped **secret**.', quote: '"The speech is not aimed at Chile. I wanted to tell you about this."' },
          { time: 'That afternoon', place: 'The speech', audience: 'The governments of the Americas, reporters, and a US Congress that had limited **aid to Chile**.', quote: '"The condition of human rights ... has impaired [damaged] our relationship with Chile and will continue to do so."' }
        ],
        question: 'Same man, same day. What did he want **each** audience to do? Which page would you trust to tell you what he planned?'
      },
      notes: {
        minutes: 2,
        keys: ['Skill 2.B, in pairs', 'Audience changes the message', '"Impaired" means damaged', 'Secret notes, opened years later', 'Neither page is simply "the truth"'],
        land: [
          'Pairs take one room each, then trade: who is listening, and what does he want from them?',
          'In the private meeting he also said, "We are sympathetic with what you are trying to do here," and that he had to speak about human rights or Congress would pass stricter laws.',
          'The speech did say that the human rights report had damaged relations. Both things are true at once.',
          'The left-hand words are from the US government\'s own notes of the meeting. The right-hand words are from the printed speech, in the papers of President Ford\'s press secretary. The dots leave out "as assessed by the OAS Human Rights Commission." The OAS is the Organization of American States.'
        ],
        ask: 'Who was meant to be watching the speech?',
        listenFor: 'Congress and the American public, as well as Chile. The private talk tells Pinochet not to worry about it.',
        ap: 'Skill 2.B: audience and purpose explain why the same speaker says different things.'
      }
    },
    {
      phase: 'chuschi', kind: 'story-scene', eyebrow: 'V · 2001: Terror · Peru', kc: D,
      title: 'Why would rebels for the poor attack a poor village?',
      template: {
        steps: [
          { label: 'May 1980', text: 'The night before an election, masked men burn **ballot boxes** in the village of Chuschi.' },
          { label: 'Who', text: '**Shining Path**, communists who want to destroy the state and build a new one.' },
          { label: 'Why here?', key: true, text: 'A village with its own mayor **does not need them**. So they kill people who refuse.' },
          { label: 'Then', text: 'The **army** comes, and it kills villagers too.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Say: explaining is not excusing', '"Choos-chee"', 'They attacked a vote', 'Led by a professor, Guzmán', 'The army killed villagers too'],
        land: [
          'Say it aloud before this section: historians explain why people did terrible things. That does not make them right.',
          'The newspaper in Lima gave the burned ballot boxes a few lines. Nobody knew what had begun.',
          'The picture: a memorial in Lima called The Eye That Cries. The stone beside the white rose says Tarata, a street in Lima where Shining Path set off a car bomb in July 1992.',
          'Abimael Guzmán taught philosophy at a university in Ayacucho. Police caught him in September 1992.'
        ],
        ask: 'Who was meant to be watching when they burned the ballots?',
        listenFor: 'The villagers, who should be afraid to vote. Perhaps the whole country.'
      }
    },
    {
      phase: 'dead', kind: 'per-hundred', eyebrow: 'V · 2001: Terror · Who Were the Dead?', kc: D,
      title: 'They said that they fought for these people.',
      template: {
        panels: [
          { n: 75, of: 'in every 100 of the dead and missing', text: 'had grown up speaking **Quechua** or another Indigenous language.', rest: 'In the whole country, far fewer people did: about 16 in every 100.' },
          { n: 54, of: 'in every 100 deaths reported', text: 'were blamed on **Shining Path**.', rest: 'Most of the others were blamed on soldiers, police and armed village groups.' }
        ],
        source: 'Peru\'s Truth and Reconciliation Commission, 2003. It estimated about **69,000** dead and missing from 1980 to 2000.'
      },
      notes: {
        minutes: 2,
        keys: ['Three in four', 'Poor, rural, Indigenous', 'The state killed many too', 'A commission counted, in 2003', 'Villages armed against Shining Path'],
        land: [
          'Read the left panel first. Three in every four of the dead came from the people that Shining Path said it was fighting for.',
          'The second panel is a share of the deaths that people reported to the commission, not of all 69,000.',
          'Some researchers think that 69,000 is too high. Nobody doubts who suffered most.',
          'Many villages formed armed patrols against Shining Path. It did not get the new state that it wanted.'
        ],
        ask: 'What does the left panel tell you about the group\'s claim to speak for poor farmers?',
        listenFor: 'The people it claimed to fight for were the ones who died. Many of them turned against it.'
      }
    },
    {
      phase: 'nairobi', kind: 'split-scenes', eyebrow: 'V · 2001: Terror · Al-Qaeda', kc: D,
      title: 'Nairobi came before New York.',
      footer: 'Its leader, **Osama bin Laden**, wanted US troops out of the region and governments there brought down.',
      template: {
        left: { name: 'Kenya and Tanzania', items: ['7 August 1998: truck bombs at two US embassies', 'More than 220 killed. Twelve were Americans'] },
        right: { name: 'The United States', items: ['11 September 2001: four hijacked planes', '2,977 killed, from about 90 countries'] },
        bothLabel: 'Both times', both: ['Most of the dead were civilians', 'A political aim', 'Meant to be seen']
      },
      notes: {
        minutes: 2,
        keys: ['Two memorials, no explosions', '1998: most were Africans', 'Al-Qaeda: about 1988', 'Dozens of Muslims died on 9/11', 'Give it a quiet moment'],
        land: [
          'Both pictures are memorials. Left: a stone at Arlington National Cemetery, near Washington. Right: names at the 9/11 Memorial in New York.',
          'Ask the two questions. Hurt: Kenyans and Tanzanians having an ordinary morning; office workers, passengers, firefighters. Watching: the US government, governments in the Middle East, and people who might join.',
          'In February 1998 bin Laden and four others had declared that it was a duty to kill Americans, "civilians and military."',
          'Al-Qaeda began around 1988 among men who had gone to fight the Soviet army in Afghanistan. That war is Topic 8.8.'
        ],
        ask: 'Why do many Americans know the second date and not the first?',
        listenFor: 'Who the victims were, where it happened, how many died, how much was on television. Accept more than one reason.'
      }
    },
    {
      phase: 'hitback', kind: 'cause-chain', eyebrow: 'V · 2001: Terror · What Did It Cause?', kc: D,
      title: 'A small group attacks a big state. What happens next?',
      footer: 'The chief mufti of **Saudi Arabia**, 15 September 2001: "terrorizing innocent people" is "a form of injustice that cannot be tolerated by Islam."',
      template: {
        steps: [
          { label: 'Attack', text: 'Kill civilians where everyone will see it.' },
          { label: 'The state hits back', text: 'Peru sends its army. The US and its allies go to war in Afghanistan.', key: true },
          { label: 'More people die', text: 'Villagers in Peru. Tens of thousands of Afghan civilians.' },
          { label: 'The group', text: 'Some people join it. But it does not get the government it wanted.' }
        ],
        links: ['so', 'and', 'then']
      },
      notes: {
        minutes: 3,
        keys: ['What did bin Laden expect? Debated', 'Afghanistan: 2001 to 2021', 'Neither got the government it wanted', 'A mufti: a senior expert in Islamic law', 'He spoke as bin Laden\'s countryman'],
        land: [
          'Compare it with slide 8. Nonviolence also gives the state a hard choice. The difference is who pays for it.',
          'Did the groups want the state to hit back? Peru\'s truth commission found that Shining Path meant to provoke the army. Historians disagree about Al-Qaeda. Bin Laden said later that he had wanted a long war. Papers found in his house suggest that he expected a few air strikes, and hoped that Americans would demand that their soldiers come home.',
          'What came of it: Shining Path was broken after 1992. Al-Qaeda lost its bases in Afghanistan, and bin Laden was killed in 2011. Neither got the new government it wanted.',
          'Read the footer slowly. Bin Laden said that he acted for Muslims. The chief religious official of his own country said that this was a crime. The organization of the world\'s mostly Muslim countries condemned it too.'
        ],
        ask: 'Who was the mufti speaking to?',
        listenFor: 'Muslims, who should not be fooled. The rest of the world, which should not blame them. That is audience again.',
        ap: 'KC-6.2.V.D: "in an effort to achieve political aims." Trying is not the same as succeeding.'
      }
    },
    {
      phase: 'watching', kind: 'calendar-leaves', eyebrow: 'VI · Put It Together · Two Questions', kc: LO,
      title: 'Who was hurt? Who was meant to be watching?',
      footer: 'All three were meant to be seen. **They were not the same.**',
      template: {
        month: 'September', day: '11', labels: ['What they did', 'Who was hurt?', 'Who was watching?'],
        leaves: [
          { year: '1906', word: 'Refuse', where: 'Johannesburg', rows: ['Swore to break an unjust law and take the punishment', '?', '?'] },
          { year: '1973', word: 'Crush', where: 'Santiago', rows: ['Took power with tanks and planes', '?', '?'] },
          { year: '2001', word: 'Terrorize', where: 'New York, Washington, Pennsylvania', rows: ['Turned passenger planes into weapons', '?', '?'] }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Talk first, then the next slide', '1906: themselves; the government', '1973: their own people; anyone else', '2001: people outside the fight; the world'],
        land: [
          'Six empty boxes. Give each group one calendar page.',
          '1906: the protesters were hurt, and they had agreed to it. The government was watching, and everyone who might tell it to stop.',
          '1973: a country\'s own people were hurt. Anyone who might think of speaking up was watching.',
          '2001: people who had no part in the fight were hurt. Governments were watching, and people who might join.',
          'A good line to end on: the first asks you to change your mind, the second tells you to be quiet, the third tries to make you afraid.'
        ],
        ask: 'In which of the three had the people who were hurt agreed to the risk?',
        listenFor: '1906. That is one of the deepest differences between them.'
      }
    },
    {
      phase: 'retell', kind: 'calendar-leaves', eyebrow: 'VI · Put It Together · Retell It', kc: LO, retelling: true,
      title: 'One date, three answers.',
      template: {
        month: 'September', day: '11', labels: ['They faced', 'They did', 'Who was hurt', 'What it caused'],
        leaves: [
          { year: '1906', word: 'Refuse', where: 'Gandhi, King, Mandela at first', rows: ['Unfair laws', 'Broke them in public and did not hit back', 'The protesters', 'Pressure, and some laws changed. In South Africa, harsher laws. Then police killed protesters, and Mandela turned to sabotage'] },
          { year: '1973', word: 'Crush', where: 'Pinochet, Franco, Amin', rows: ['Opponents at home', 'Used soldiers, prisons and killing', 'A country\'s own people', 'A bigger conflict: Washington, ETA, a war with Tanzania'] },
          { year: '2001', word: 'Terrorize', where: 'Shining Path, Al-Qaeda', rows: ['Governments they wanted to bring down', 'Attacked people who were not soldiers', 'People outside the fight', 'States hit back, and more civilians died. No new government'] }
        ],
        strip: { label: 'And some said no to war', items: [
          { name: 'One person', text: 'King, against the war in Vietnam, 1967' },
          { name: 'One group', text: 'Women at Greenham Common, 1982' },
          { name: 'One state', text: 'Costa Rica, which gave up its army, 1948' }
        ] }
      },
      notes: {
        minutes: 3,
        keys: ['Groups of three: one page each', 'Blank the screen; retell it', 'Use "because" and "so"', 'Finish with the bottom strip'],
        land: [
          'Give groups of three a minute to study, one calendar page each. Then blank the screen. Each student retells a page from top to bottom as a story, with "so" before the last row.',
          'Then together: name one person, one group and one state that said no to war.',
          'Correct these if you hear them: nonviolence is doing nothing; Mandela never used force; the dictators brought peace; Al-Qaeda speaks for Muslims.'
        ],
        ask: 'Read one page as a single sentence with "because" in it.',
        listenFor: 'A cause and an effect, with a name in it.'
      }
    },
    {
      phase: 'frame', kind: 'sentence-frame', eyebrow: 'VI · Put It Together · Read a Source for Its Audience', kc: LO,
      title: 'Do not stop at "who wrote it."',
      footer: 'You will use this in the Skill Builder, on a page that was typed for a president to read aloud.',
      template: {
        largeLabels: true,
        frame: '{{who}} was speaking to {{audience}} at a time when {{situation}}. So the purpose was to {{purpose}}. I can tell because {{words from the source}}.',
        exampleLabel: 'Filled in, for Gandhi\'s letter of 1930',
        example: '**Gandhi** was speaking to **the British ruler of India** at a time when **Britain taxed salt**. So the purpose was to **make the British see they were wrong**. I can tell because **he wants to "convert the British people through non-violence."**'
      },
      notes: {
        minutes: 1,
        keys: ['Skill 2.B', 'Audience, situation, purpose, proof', '"So" joins them', 'The Skill Builder uses a new source'],
        land: [
          'The word "so" is the move. The purpose makes sense because of who was listening and what was going on.',
          'Read the example once and go to work.'
        ],
        ask: 'Which blank do students usually leave out?',
        listenFor: 'The proof from the source, or the situation.',
        ap: 'Skill 2.B: explain the point of view, purpose, historical situation, and/or audience of a source.'
      }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Work Time · Modules 05, 06, 10',
      title: 'Now you do the history.',
      footer: 'In this order. Checkpoint 2 not finished in class? It is homework.',
      template: {
        modules: [
          { code: 'Module 05', name: 'Skill Builder', note: 'A general\'s last speech. Which words are underlined, and who needed to hear them?', url: LESSON },
          { code: 'Module 06', name: 'Checkpoint 1', note: 'How nonviolence put pressure on power, and who said no to war. On your own, no coach.', url: LESSON },
          { code: 'Module 10', name: 'Checkpoint 2', note: 'How force made a conflict bigger, and why a movement attacked civilians. Draft, work with Socrates, revise.', url: LESSON }
        ]
      },
      notes: {
        minutes: 24,
        keys: ['Skill Builder first', 'Checkpoint 1 alone, no coach', 'Checkpoint 2 can go home', 'Early finishers: 07, 08 or 09'],
        land: [
          'Launch all three at once, then circulate. Skill Builder about five minutes, Checkpoint 1 about ten, Checkpoint 2 with the rest.',
          'Checkpoint 1 is an independent check: no Socrates and no coach.',
          'Early finishers, optional: the Evidence Lab (07), the Primary Source (08), from King\'s Letter from Birmingham Jail, or BeInTheRoom (09), a hard decision in Birmingham, Alabama, in the last days of April 1963. Do not tell them how it came out.'
        ],
        ask: 'Does your answer say how it worked, or only what happened?',
        listenFor: 'Checkpoint 1: pressure, on whom, and how. Checkpoint 2: a conflict that was already there, then what made it bigger.'
      }
    },
    {
      phase: 'close', kind: 'frame-subtitle', kc: LO,
      title: 'Every 11 September, people in Santiago carry photographs. In New York they read names.',
      subtitle: 'Next, Topic 8.8: the Soviet Union had one of the largest armies on earth, and it was losing a war in Afghanistan. How does a superpower with all those weapons fall apart?',
      notes: {
        minutes: 2,
        keys: ['Say the topic in one sentence', 'The signs say "Where are they?"', 'Hand off to 8.8'],
        land: [
          'The picture: women whose relatives had disappeared protest in front of the government palace in Santiago, while Pinochet was still in power. The signs say "¿Dónde están?", "Where are they?" That is an answer to power too. Ask which page of the calendar it belongs on.',
          'Ask for the topic in one sentence. Leave the 8.8 question open.'
        ],
        ask: 'These women stood in front of a dictator\'s palace. Which of the three answers is this?',
        listenFor: 'Refuse. In the middle of 1973\'s story, people were giving 1906\'s answer.'
      }
    }
  ]
};
})();
