/*
 * Topic 7.5 canonical Teaching OS source.
 * CED: Fall 2026 p. 134 (scripts/lib/ced-source/unit-7.js). Learning
 * objective E (Governance): explain the continuities and changes in
 * territorial holdings from 1900 to the present. One Key Concept:
 * KC-6.2.I.B: "Between the two world wars, Western and Japanese imperial
 * states predominantly maintained control over colonial holdings; in some
 * cases, they gained additional territories through conquest or treaty
 * settlement and in other cases faced anti-imperial resistance."
 * Reasoning process: Continuity and Change. Suggested skill: 2.C, the
 * significance of a source's point of view, purpose, historical situation and
 * audience, and how these might limit its use.
 * Story: docs/TOPIC-7-5-STORY-DRAFT.md, approval delegated to the independent
 * reviewer loop (Jeff's standing rule of 2026-10-12). First & 10 "They Asked
 * for a Say" is written from the same story, and this deck retells it.
 * Wall version: They asked for a say. Empires held on, and some grew. People
 * pushed back.
 * Retelling slide: eight events and four letters (phase 'retell').
 *
 * Note-taking: students mark events with four letters. H an empire held on,
 * T gained by treaty, C gained by conquest, P people pushed back. The letters
 * arrive at 'letters', are used at 'halfway', and carry the retelling slide.
 *
 * 2.C is modeled on Article 22 of the League Covenant (phases 'source22' and
 * 'limit'). The Skill Builder asks students to do it on Clemenceau's letter of
 * 16 June 1919, the source the CED's own sample activity names
 * (the CED dates it May 1919), so the deck never works through that letter.
 *
 * Pictures (Jeff, 2026-12-28): five AI reconstructions Jeff made for this topic,
 * three reused from the combined lesson, and photographs. Credits:
 * topic-7-5-presentation-assets.js.
 *
 * Class dates: none on the schedule yet. Required modules: 02 First & 10, 05
 * Skill Builder, 06 Checkpoint 1, 07 Evidence Lab and 10 Checkpoint 2. The
 * Primary Source and the BeInTheRoom (The Mandate Map) are optional. When the
 * schedule lists 7.5, its modules must match outline.required and the Work
 * Time pad.
 */
(function(){
const KC = 'KC-6.2.I.B';
const LO = 'Unit 7: Learning Objective E';
const LESSON = '../unit-7/lesson-7-5-unresolved-tensions.html#modules';
const CODES = [{ letter: 'H', name: 'Held' }, { letter: 'T', name: 'Gained by treaty' }, { letter: 'C', name: 'Gained by conquest' }, { letter: 'P', name: 'Pushed back' }];

window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '7.5',
    minutes: 90,
    title: 'Unresolved Tensions After World War I',
    subtitle: 'They asked for a say. Empires held on, and some grew. People pushed back.',
    essentialQuestion: 'What happened when people asked for a say in who ruled them?',
    apFocus: 'Continuity and Change, with Sourcing and Situation 2.C',
    endTarget: 'Students can explain how Western and Japanese empires kept control of most of their colonies between the wars (local people doing the work of ruling, laws and taxes, force), and how some gained land by treaty settlement (the mandates) or by conquest (Manchuria). They can explain how people in India and West Africa pushed back, and what that did and did not change. They can judge whether change or continuity was the bigger story by 1939, and explain how a source\'s point of view and purpose limit its use.'
  },

  priorities: {
    must: [
      'The main clause of the Key Concept is continuity: most colonies stayed colonies. Teach how a few held so many.',
      'Two ways to gain land: treaty settlement (mandates, 1919 and 1920) and conquest (Manchuria, 1931).',
      'Pushing back: Congress in India; a congress, a tax protest and a strike in West Africa. Say what each won and did not win.',
      'Four letters, H, T, C and P, carry the notes and the retelling.',
      'Model 2.C on Article 22: who wrote it, what they wanted, what it cannot show.'
    ],
    should: [
      'Say "Western and Japanese": Japan already ruled Taiwan and Korea.',
      'Give both counts when a number is disputed (Amritsar, Korea).',
      'Put "a sacred trust" beside the Co-Prosperity Sphere: the winners of 1919 and Japan both said they ruled for the good of the ruled.'
    ],
    could: [
      'Point students who want more depth to the deep reading.',
      'Offer the Primary Source (Two Voices on One Land) or the BeInTheRoom, The Mandate Map, as early-finisher options.',
      'Leave 7.6\'s question open: who tried it next?'
    ]
  },

  outline: {
    required: ['02 First & 10', '05 Skill Builder', '06 Checkpoint 1', '07 Evidence Lab', '10 Checkpoint 2'],
    sections: [
      { label: 'I', title: 'They asked for a say', kc: LO, points: [
        'Damascus, 2 July 1919: "absolutely complete political independence"',
        'Self-determination; Korea, Egypt and India the same spring',
        'Four letters: H, T, C, P'
      ] },
      { label: 'II', title: 'The winners divide the map', kc: KC, points: [
        'Mandates: Germany\'s colonies (May 1919), Ottoman Arab lands (April 1920)',
        'Cameroon: German rule, then French; the school language changes too',
        'Article 22: "a sacred trust of civilisation" (2.C)',
        'Syria asked; France took Damascus in July 1920'
      ] },
      { label: 'III', title: 'Most colonies stayed colonies', kc: KC, points: [
        'India, 350 million people: about 1,000 top officials, and the princes',
        'French West Africa: punishment without a court, tax, unpaid work',
        'Korea, March 1919: force'
      ] },
      { label: 'IV', title: 'Japan takes Manchuria', kc: KC, points: [
        'Mukden, 18 September 1931: a small explosion, a large conquest; 100,000 leave the city',
        'Manchukuo and Puyi: a puppet state',
        'The League votes 42 to 1; Japan leaves and keeps the land'
      ] },
      { label: 'V', title: 'India finds the weak point', kc: KC, points: [
        'War service, the law of 1919, Amritsar',
        'The empire runs on Indian work, buying and taxes',
        'Lahore, 31 December 1929: the Congress demands complete independence',
        'Salt, 1930; elections, 1937: what changed, what did not'
      ] },
      { label: 'VI', title: 'West Africa speaks, marches and strikes', kc: KC, points: [
        'Lamine Senghor, Brussels, 1927',
        'Lomé, January 1933: a tax protest led by women traders',
        'Thiès, September 1938: a railway strike'
      ] },
      { label: 'VII', title: '1939: what changed, what kept going?', kc: LO, points: [
        'Weigh the change against the continuity',
        '1900 to today: most of the change came after 1945 (Unit 8)',
        'Retell it: eight events, four letters'
      ] }
    ],
    wrap: {
      title: 'Put it together',
      columns: ['Where and when', 'How'],
      rows: [
        { label: 'H: held', cells: ['India, French West Africa, Korea', 'Local workers, laws and taxes, force'] },
        { label: 'T: by treaty', cells: ['Cameroon, Tanganyika, Syria, Iraq; 1919 to 1922', 'The winners chose; the League approved'] },
        { label: 'C: by conquest', cells: ['Manchuria, 1931 to 1932', 'The army took it and named a new country'] },
        { label: 'P: pushed back', cells: ['India; Brussels, Lomé, Thiès', 'Stop working, buying, paying'] }
      ]
    },
    vocabulary: [
      { term: 'Self-Determination', def: 'The idea that a people should choose who governs it.' },
      { term: 'Mandate', def: 'Land taken from Germany or the Ottoman Empire and ruled by one of the winners in the name of the League of Nations.' },
      { term: 'League of Nations', def: 'The organization of countries set up after World War I to keep the peace.' },
      { term: 'Treaty Settlement', def: 'An agreement at the end of a war that decides, among other things, who gets land.' },
      { term: 'Article 22', def: 'The part of the League\'s founding document that set the rules for mandates.' },
      { term: 'Princely States', def: 'More than 500 states in India ruled by Indian princes under British control.' },
      { term: 'Forced Labor', def: 'Work a government makes people do; in most of French West Africa, about 8 to 13 unpaid days a year.' },
      { term: 'Conquest', def: 'Taking land by force.' },
      { term: 'Manchukuo', def: 'The country Japan set up in Manchuria, northeast China, in 1932.' },
      { term: 'Puppet State', def: 'A country that looks independent but is controlled by another country.' },
      { term: 'Greater East Asia Co-Prosperity Sphere', def: 'Japan\'s name, from 1940, for a region of Asian countries under its leadership.' },
      { term: 'Indian National Congress', def: 'The largest movement for self-rule in British India, begun in 1885.' },
      { term: 'Amritsar', def: 'The Indian city where soldiers under a British officer shot into a crowd on 13 April 1919.' },
      { term: 'Civil Disobedience', def: 'Breaking a law in public, without violence, because you believe it is unjust.' }
    ],
    watch: [
      { myth: '"World War I ended the age of empires."', fix: 'It ended four empires. The winners\' empires held on, and some grew.' },
      { myth: '"The League of Nations handed out the mandates."', fix: 'The winning powers chose who got what. The League approved the terms and read yearly reports.' },
      { myth: '"British troops did the shooting at Amritsar."', fix: 'They were Indian Army soldiers, ordered to fire by a British officer.' },
      { myth: '"The Great Depression made Japan invade Manchuria."', fix: 'Army officers wanted it before the Depression. Hard times made more people ready to support them.' },
      { myth: '"The Salt March won independence."', fix: 'It drew huge numbers into the movement and won a small change in the salt rules in 1931. A wider vote came with a law of 1935, and independence in 1947.' },
      { myth: '"The protests in West Africa failed."', fix: 'They won some things (a tax put on hold, a promise of no punishment), not self-rule.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the objective, the Key Concept, the myths.', students: 'Not projected.', slide: 1 },
    { id: 'beready', label: 'BeReady', range: '0-4', minutes: 4, teacher: 'Retrieve 7.2, 6.2 and 7.3. Bridge from 7.4.', students: 'Answer from memory.', slide: 2 },
    { id: 'question', label: 'The Question', range: '4-5', minutes: 1, teacher: 'A crowd in Damascus.', students: 'Say what the crowd might want.', slide: 3 },
    { id: 'roadmap', label: 'Road Map', range: '5-6', minutes: 1, teacher: 'Read the seven headers.', students: 'Write H, T, C, P down the margin.', slide: 4 },
    { id: 'first10', label: 'First & 10', range: '6-18', minutes: 12, teacher: 'Read "They Asked for a Say" in class.', students: 'Read, answer three questions, rate confidence.', slide: 5 },
    { id: 'syria', label: 'I: They Asked', range: '18-22', minutes: 4, teacher: 'Damascus, then the same spring elsewhere.', students: 'Learn the four letters.', slide: 6 },
    { id: 'paris', label: 'II: By Treaty', range: '22-33', minutes: 11, teacher: 'Who chose, who got what; model 2.C on Article 22.', students: 'Source a rule; test its promise.', slide: 9 },
    { id: 'few', label: 'III: Holding On', range: '33-38', minutes: 5, teacher: 'How a few held so many.', students: 'Explain a continuity.', slide: 16 },
    { id: 'mukden', label: 'IV: By Conquest', range: '38-47', minutes: 9, teacher: 'Mukden, Manchukuo, two answers.', students: 'Check two claims; halfway notes.', slide: 19 },
    { id: 'amritsar', label: 'V: India', range: '47-55', minutes: 8, teacher: 'Amritsar, the weak point, Lahore, salt, 1937.', students: 'Weigh what changed.', slide: 26 },
    { id: 'senghor', label: 'VI: West Africa', range: '55-59', minutes: 4, teacher: 'A congress, a tax protest, a strike.', students: 'Say what each won.', slide: 31 },
    { id: 'balance', label: 'VII: The Balance', range: '59-65', minutes: 6, teacher: 'Change and continuity, then the letters.', students: 'Code eight events; retell.', slide: 34 },
    { id: 'worktime', label: 'Work Time', range: '65-88', minutes: 23, teacher: 'Launch four modules, then circulate.', students: 'Skill Builder, Checkpoint 1, Evidence Lab, Checkpoint 2.', slide: 37 },
    { id: 'close', label: 'Landing', range: '88-90', minutes: 2, teacher: 'One sentence, and the hand-off to 7.6.', students: 'Say the topic in one sentence.', slide: 38 }
  ],

  quickLaunch: [
    { label: 'Student Lesson 7.5', url: '../unit-7/lesson-7-5-unresolved-tensions.html' },
    { label: 'First & 10', url: '../unit-7/first-and-10-topic-7-5-unresolved-tensions-capture.html' },
    { label: 'BeInTheRoom: The Mandate Map', url: '../beintheroom/unit-7/the-mandate-map.html' },
    { label: 'Deep Reading', url: '../unit-7/deep-reading-topic-7-5-unresolved-tensions.html' }
  ],

  projection: { storageKey: 'behistorical-topic-7-5-slide', title: 'Topic 7.5 Presentation', file: 'present-topic-7-5.html' },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'They asked for a say. Empires held on, and some grew. People pushed back.',
      subtitle: 'Continuity and Change, with Sourcing and Situation 2.C. One learning objective, one Key Concept sentence with four parts.',
      notes: {
        minutes: 2,
        keys: ['Spine: asked, held on, some grew, pushed back', 'Main clause: most colonies STAYED colonies', 'Two gains: treaty (mandates), conquest (Manchuria)', '"Western AND Japanese"', 'Model 2.C on Article 22; students do Clemenceau', 'Hitler and Ethiopia are 7.6\'s'],
        land: [
          'CED p. 134. Learning objective E (Governance): explain the continuities and changes in territorial holdings from 1900 to the present. KC-6.2.I.B: "Between the two world wars, Western and Japanese imperial states predominantly maintained control over colonial holdings; in some cases, they gained additional territories through conquest or treaty settlement and in other cases faced anti-imperial resistance."',
          'The reasoning process is Continuity and Change. Students mark events with four letters: H (held), T (gained by treaty), C (gained by conquest) and P (people pushed back). H is the continuity. The letters return on the notes page and on the retelling slide.',
          'Three things are easy to drop. "Predominantly maintained control" is the main clause, so section III explains how a few held so many. "Western and Japanese" means Japan is in the story before Manchuria. "To the present" gets one slide; Unit 8 owns how the colonies became independent.',
          'The suggested skill is 2.C. The deck models it on Article 22. The Skill Builder asks students to do it on Clemenceau\'s letter to the German delegation, the source the CED\'s own sample activity names. The CED dates that letter May 1919; the letter is dated 16 June 1919, and the page prints 16 June. Do not work through it here.',
          'The mandates, Manchukuo, the Indian National Congress and West African resistance are optional examples in the CED. This lesson uses all four because each carries a different part of the Key Concept.',
          'Bridge only: how the four empires fell (7.1, 7.2), the Depression (7.4), Hitler, Italy, Ethiopia and appeasement (7.6), the Armenian genocide (7.8), and independence (Unit 8).',
          'The pictures: most are real photographs. Three are AI reconstructions made for the combined lesson (salt on the Gujarat shore, the market women of Lomé, the railway workers at Thiès), each labeled on the slide. They set a scene and are never evidence.'
        ],
        ask: 'What is the one sentence I want every student to leave with?',
        listenFor: 'People asked for a say. The empires held on to most of their colonies and some gained more, by treaty or by conquest. People pushed back, and in 1939 most colonies were still colonies.',
        avoid: 'Avoid "World War I ended empire," "nothing changed" and "the League handed out the mandates."'
      }
    },
    {
      phase: 'beready', kind: 'beready-recall', eyebrow: 'BeReady · No Notes',
      title: 'Pull the last topics back from memory.',
      template: {
        questions: [
          { label: 'Topic 7.2', text: 'Name two of the four empires that World War I broke.' },
          { label: 'Topic 6.2', text: 'What makes a place a colony?' },
          { label: 'Topic 7.3', text: 'What did many Indians hope to get for helping Britain in the war?' }
        ],
        turn: 'Governments took charge at home. But most people in Africa, and many in Asia, lived under **someone else\'s government**. What happened when they asked for a say?'
      },
      notes: {
        minutes: 4,
        keys: ['Fast answers, no reteaching', '7.2: German, Ottoman, Russian, Austro-Hungarian', '6.2: ruled by another country', '7.3: self-rule', 'Bridge: 7.4\'s hand-off'],
        land: [
          'No notes. Take fast answers and do not reteach.',
          'Accept: any two of the German, Ottoman, Russian and Austro-Hungarian empires (7.2); a place ruled by another country that makes its laws and takes its taxes or goods (6.2); self-government, or Home Rule (7.3).',
          'Prompt 1 returns in section II: two of those empires had land outside Europe, and the winners took it. Prompt 3 returns in section V.',
          'The bridge is 7.4\'s own hand-off question.'
        ],
        ask: 'Which two of the four empires had land in Africa, the Pacific or the Middle East?',
        listenFor: 'The German and the Ottoman empires.',
        ap: 'Retrieval plus bridge: 7.4 asked who could say no at home; 7.5 asks it about people ruled from abroad.'
      }
    },
    {
      phase: 'question', kind: 'frame-subtitle',
      title: 'What happened when people asked for a say in who ruled them?',
      subtitle: 'Damascus, Syria, 1920. A French news agency sold this picture with the title "The independence movement in Syria."',
      notes: {
        minutes: 1,
        keys: ['A real photograph: Damascus, 1920', 'Find the flags', 'Women in the front rows', 'Take guesses; do not answer yet'],
        land: [
          'The photograph is real, sold to newspapers by the French agency Rol in 1920. The exact day is not certain. Its title in French calls this the independence movement in Syria.',
          'Let students look before you talk. Point out the flags in the crowd, and the women in dark veils in the front rows.',
          'Take guesses about what the crowd wants and keep them. The next section gives the words of a congress that met in Damascus the year before this photograph.'
        ],
        ask: 'What do you think this crowd wants, and what makes you say so?',
        listenFor: 'A detail from the picture: the flags, the size of the crowd, who came.'
      }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Today\'s Road Map',
      title: 'Where we are going today.',
      template: {
        question: 'What happened when people asked for a say in who ruled them?',
        stops: [
          { label: 'I', text: 'They asked for a say' },
          { label: 'II', text: 'The winners divide the map' },
          { label: 'III', text: 'Most colonies stayed colonies' },
          { label: 'IV', text: 'Japan takes Manchuria' },
          { label: 'V', text: 'India finds the weak point' },
          { label: 'VI', text: 'West Africa speaks, marches and strikes' },
          { label: 'VII', text: '1939: what changed, what kept going?' }
        ],
        thenLabel: 'Then', then: 'Skill Builder · Checkpoint 1 · Evidence Lab · Checkpoint 2'
      },
      notes: {
        minutes: 1,
        keys: ['The whole day before the reading', 'I: the question', 'II to IV: how empires answered', 'V and VI: people push back', 'VII: the judgment'],
        land: [
          'Read the seven headers aloud before the First & 10. Every story slide\'s eyebrow names its section (I to VII).',
          'Sections II, III and IV are what empires did: gained by treaty, held on, gained by conquest. Sections V and VI are what people did. Section VII is the reasoning process.',
          'Have students write H, T, C and P down the margin of their notes. The reading tells them what the letters mean.'
        ],
        ask: 'Which header sounds like continuity?',
        listenFor: '"Most colonies stayed colonies."'
      }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10',
      title: 'Read for what changed, and what kept going.',
      subtitle: 'Mark each event with a letter: H held, T treaty, C conquest, P pushed back.',
      action: { label: 'Open First & 10', url: '../unit-7/first-and-10-topic-7-5-unresolved-tensions-capture.html' },
      notes: {
        minutes: 12,
        keys: ['Read "They Asked for a Say" in class', 'Mark events H, T, C, P', 'Q1 and Q2 Continuity and Change; Q3 Sourcing', 'Answers reach Canvas via Gather'],
        land: [
          'Students read "They Asked for a Say" in class. The slides that follow retell it with evidence, so they are retrieval, not a first telling.',
          'Circulate for students who mark every event T or C. Point them to section 3, where most colonies stay colonies.',
          'Question 01 asks for one gain by treaty and one by conquest. Question 02 asks how an empire held on and how people pushed back. Question 03 sources the words "a sacred trust of civilisation." The answers reach Canvas through Gather All My Work.'
        ],
        ask: 'Which letter did you write most often?',
        listenFor: 'Any answer with an event. Ask whether H was harder to spot, because "nothing changed" does not look like an event.'
      }
    },
    {
      phase: 'syria', kind: 'cine-lower', eyebrow: 'I · They Asked for a Say', kc: LO,
      title: 'Damascus, 2 July 1919',
      footer: 'How does their sentence use **his idea**?',
      template: {
        beats: [
          { label: 'The General Syrian Congress', key: true, text: '"We ask **absolutely complete political independence** for Syria ..."' },
          { label: 'Who they gave it to', text: 'An **American commission** that had come to ask people what they wanted.' },
          { label: 'President Wilson, 1918', text: 'He had said peoples may be governed "**only by their own consent**."' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['The picture is a reconstruction', 'The congress\'s own first point', 'About 400 years of Ottoman rule, now over', 'Wilson, February 1918: "their own consent"', 'Self-determination: a people chooses', 'Help from US or Britain, 20 years at most'],
        land: [
          'The picture is an AI reconstruction; the five men are invented. The words are real.',
          'Read it aloud. This is the first point of a program that delegates from across Syria wrote in Damascus and handed to an American commission led by Henry King and Charles Crane.',
          'Say why they hoped. The Ottomans, who had ruled Syria for about four hundred years, had lost the war. Wilson had said in February 1918 that "peoples may now be dominated and governed only by their own consent." The program names his principles as a reason for confidence.',
          'Name the idea: self-determination, a people choosing who governs it.',
          'The program also said they would accept help from the United States, or if not from Britain, for no more than twenty years, and nothing from France.',
          'Fair limit: the delegates were chosen by a small group of electors, not by the whole people. The commission\'s report says so.'
        ],
        ask: 'Whose idea are the Syrians using, and why is that clever?',
        listenFor: 'The American president\'s. It is hard to refuse someone who asks for what you promised.'
      }
    },
    {
      phase: 'spring', kind: 'story-steps', eyebrow: 'I · They Asked for a Say · The Same Year', kc: KC,
      title: 'In 1919 they were not the only ones asking.',
      footer: 'Koreans, Egyptians and Syrians asked for **independence**. Indians protested a **law** made without their consent.',
      template: {
        steps: [
          { label: 'Korea, March', text: 'Marches begin. **Hundreds of thousands** of people join. Japan rules Korea.' },
          { label: 'Egypt, March', text: 'Crowds, strikes, a **revolt**. Britain rules Egypt.' },
          { label: 'India, April', text: 'Protests against a harsh new **law**. Britain rules India.' },
          { label: 'Syria, July', key: true, text: 'A congress asks for **independence**. Ottoman rule there is over. Who comes next?' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['Same year, different demands', 'Korea: against Japan', 'Egypt and India: against Britain', 'Syria: no ruler decided yet'],
        land: [
          'Move fast. The point is the pattern: in one year, people in very different places said that they wanted a say. Three asked for independence. India\'s Congress did not demand complete independence until December 1929.',
          'Japan ruled Korea. Britain ruled Egypt and India. The Ottoman Empire had just lost Syria.',
          'Egypt, if asked: more than 800 Egyptians were killed by the summer. In 1922 Britain declared Egypt independent but kept control of its defense, among other things. Egypt was never a mandate.'
        ],
        ask: 'What is different about Syria?',
        listenFor: 'Its old ruler had lost the war, so its future was open. The others already had a ruler who was not leaving.'
      }
    },
    {
      phase: 'letters', kind: 'branch-tree', eyebrow: 'I · They Asked for a Say · Your Notes', kc: LO,
      title: 'Four letters sort the whole story.',
      footer: 'Write the letter in your margin **each time** you see one. Some events need two.',
      template: {
        claimLabel: 'The question',
        claim: 'Between the wars, who ruled whose land, and how did that happen?',
        branches: [
          { tag: 'H', label: 'Held', note: 'An empire kept a colony it already had' },
          { tag: 'T', label: 'Gained by treaty', note: 'An empire got land by an agreement after the war' },
          { tag: 'C', label: 'Gained by conquest', note: 'An empire took land by force' },
          { tag: 'P', label: 'Pushed back', note: 'People resisted being ruled' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['H held, T treaty, C conquest, P pushed back', 'H is the continuity', 'T and C are changes in who ruled', 'Some events need two letters'],
        land: [
          'These four letters are the Key Concept sentence taken apart: maintained control (H), treaty settlement (T), conquest (C), anti-imperial resistance (P).',
          'Students write the letters in the margin and tag events as the lesson goes. The same letters come back on the retelling slide.'
        ],
        ask: 'Which letter is continuity?',
        listenFor: 'H. The ruler stays the same.'
      }
    },
    {
      phase: 'paris', kind: 'cine-lower', eyebrow: 'II · The Winners Divide the Map · Who Decided', kc: KC,
      title: 'Germany and the Ottomans lost land. It was not set free.',
      footer: 'This is gaining land by **treaty settlement**. Write **T**.',
      template: {
        beats: [
          { label: '7 May 1919', text: 'These four leaders choose who will run most of **Germany\'s colonies**.' },
          { label: 'April 1920', text: 'Britain and France share out most of the **Ottomans\' Arab lands**.' },
          { label: 'The name', key: true, text: 'A **mandate**: land ruled by a winner in the name of the **League of Nations**.' },
          { label: 'The League', text: 'It approves the terms and reads **one report a year**.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Lloyd George, Orlando, Clemenceau, Wilson', 'The winners chose; the League approved', 'Mandate: ruled in the League\'s name', 'Treaty settlement = T'],
        land: [
          'The photograph is real: Lloyd George of Britain, Orlando of Italy, Clemenceau of France and Wilson of the United States in Paris, 27 May 1919.',
          'Be exact about the losers. Germany lost its colonies. The Ottomans had lost their Arab lands, but a sultan still sat in Istanbul until 1922.',
          'Say who decided. The winning powers chose who got what. On 7 May they left Togo and Cameroon for France and Britain to divide, which they did that summer. The League of Nations did not hand out the mandates; it approved the terms and read a report each year.',
          'The agreement on the Ottoman Arab lands came at a meeting in San Remo, Italy, in April 1920.',
          'Treaty settlement means gaining land by an agreement at the end of a war.'
        ],
        ask: 'Who is missing from this picture?',
        listenFor: 'Anyone from the lands being given out.'
      }
    },
    {
      phase: 'shares', kind: 'split-mirror', eyebrow: 'II · The Winners Divide the Map · Who Got What', kc: KC,
      title: 'The winners\' empires grew.',
      footer: 'Belgium, South Africa, Australia and New Zealand took mandates **too**.',
      template: {
        left: { name: 'From Germany' }, right: { name: 'From the Ottomans' },
        rows: [
          { label: 'Britain', left: '**Tanganyika** (most of German East Africa)', right: '**Iraq** and **Palestine**' },
          { label: 'France', left: 'Most of **Cameroon** and **Togo**', right: '**Syria** and **Lebanon**' },
          { label: 'Japan', left: 'Islands in the **North Pacific**', right: 'Nothing' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['Britain: Tanganyika, Iraq, Palestine', 'France: Cameroon, Togo, Syria, Lebanon', 'Japan: North Pacific islands', 'Japan gained by treaty too'],
        land: [
          'Tanganyika is the mainland of today\'s Tanzania. Britain also got small parts of Cameroon and Togo. Transjordan came with Palestine.',
          'Point to the bottom row. Japan was on the winning side and gained by treaty before it gained by conquest.',
          'South-West Africa, now Namibia, went to South Africa. It comes back at the end.'
        ],
        ask: 'Why is it fair to call these gains, even though they were called mandates?',
        listenFor: 'The winners now ruled land that they had not ruled before the war.'
      }
    },
    {
      phase: 'classroom', kind: 'cine-handover', eyebrow: 'II · The Winners Divide the Map · Cameroon', kc: KC,
      title: 'A new ruler, a new school language.',
      template: {
        from: { tag: 'Until the war', name: 'Germany rules', text: '**German** becomes the main language of teaching.' },
        act: { date: '1919', text: 'France is given most of Cameroon' },
        to: { tag: 'By 1921', name: 'France rules', text: 'A decree: "French is the **only language used in schools**."' },
        provesLabel: 'What it shows',
        proves: 'Cameroon changed hands. Its people were **still ruled by someone else**.'
      },
      notes: {
        minutes: 1,
        keys: ['The picture is a reconstruction', 'German first, then French', 'The same decree barred local languages', 'What a mandate meant in daily life'],
        land: [
          'The picture is an AI reconstruction of a classroom; the people are invented. Point to the oldest boy, at the left, who looks down while the class repeats after the teacher.',
          'Under German rule, German became the main language of teaching, though some mission schools also taught in African languages such as Duala.',
          'The decree of 25 July 1921 was written in French; this is a translation. It also said that teachers must not use the languages of the country with their pupils. An order of October 1920 had already allowed private schools to exist only if they taught in French.',
          'This is one example of what a change of ruler meant. It is not a claim about every mandate.'
        ],
        ask: 'If you were the older student, what has just happened to what you already learned?',
        listenFor: 'It counts for less. The language that opened doors yesterday is not the one that opens them today.'
      }
    },
    {
      phase: 'article22', kind: 'fine-print', eyebrow: 'II · The Winners Divide the Map · Read the Rule', kc: KC,
      title: 'What the rule says, and what it leaves out.',
      template: {
        docTitle: 'Covenant of the League of Nations, Article 22',
        quoted: true,
        notesLabel: 'What it means',
        clauses: [
          { n: 'The people', text: '... peoples not yet able to stand by themselves under the strenuous conditions of the modern world ...', note: 'The writers say these people are **not ready**.' },
          { n: 'The duty', text: '... a sacred trust of civilisation ...', note: 'Ruling them is called a **duty**, not a prize.' },
          { n: 'Ottoman lands', text: 'The wishes of these communities must be a principal consideration in the selection of the Mandatory.', note: 'The people\'s **wishes** must count when a ruler is chosen.', key: true },
          { n: 'Central Africa', text: '... the Mandatory must be responsible for the administration of the territory ...', note: 'The ruling country **runs** it.' }
        ],
        missing: { text: '(no clause)', note: 'Nothing about the **wishes** of people in the African and Pacific mandates.' },
        source: 'Avalon Project, Yale Law School. "Mandatory" means the country put in charge.'
      },
      notes: {
        minutes: 2,
        keys: ['"Not yet able": who says so?', '"Sacred trust": rule as a duty', '"Wishes": only for Ottoman lands', 'Hold on to the lit clause'],
        land: [
          'Read the four clauses aloud. They are word for word; the dots mark cuts. "Civilisation" keeps its British spelling.',
          'Slow down on the lit clause. The wishes of the people must be a principal consideration, but only for some of the former Ottoman lands. The next slides test that promise in Syria.',
          'The empty box is our observation, not a quotation: nothing like the wishes clause is said for the African and Pacific mandates.'
        ],
        ask: 'Which clause could the Syrians hold up and say, "Keep this one"?',
        listenFor: 'The wishes clause. They had already written their wishes down.'
      }
    },
    {
      phase: 'source22', kind: 'source-hipp', eyebrow: 'II · The Winners Divide the Map · Source It', kc: KC,
      title: 'Who wrote the rule?',
      template: {
        quote: '... peoples not yet able to stand by themselves ... a sacred trust of civilisation ...',
        attribution: { author: 'Covenant of the League of Nations', work: 'Article 22', year: '1919' },
        situation: 'The war is won. German and Ottoman land has **no ruler decided** yet.',
        audience: '**The world**: newspapers, voters at home, and people who had heard Wilson\'s words.',
        purpose: 'What did the writers want readers to **believe** about ruling this land?',
        pov: 'Who wrote these words? What were they **about to get**?'
      },
      notes: {
        minutes: 2,
        keys: ['Model 2.C out loud', 'Point of view: the winners', 'Purpose: explain why they will rule', 'Audience: people who had heard "consent"'],
        land: [
          'This is the model for the skill (2.C). The first two boxes are filled in: read them aloud. The last two are questions, because First & 10 Question 3 asks for the same thinking. Take answers aloud and do not write them on the board.',
          'Purpose: to explain why the winners would rule this land without calling it conquest. Point of view: the winners of the war, the countries about to receive the land.',
          'The key move is to connect the box to the words. The writers were about to receive the land, so a phrase like "not yet able" helps them. It explains why the people there cannot rule themselves yet, and why someone else should.',
          'Be fair: some of the writers believed it. A point of view is not the same as a lie.'
        ],
        ask: 'Which words would change if Syrians had written this rule?',
        listenFor: '"Not yet able." The Damascus program said they were no less ready than the Bulgarians, Serbians, Greeks and Romanians had been.'
      }
    },
    {
      phase: 'limit', kind: 'sentence-frame', eyebrow: 'II · The Winners Divide the Map · What It Cannot Tell You', kc: KC,
      title: 'Point of view is also a limit.',
      footer: 'You will write this sentence about a different document in the **Skill Builder**.',
      template: {
        frame: 'Because {{who wrote it}} wanted {{purpose}}, this source is useful for showing {{what it shows well}}, but it cannot show {{what it leaves out}}.',
        exampleLabel: 'Filled in for the Damascus program, 2 July 1919',
        example: 'Because **the Syrian delegates** wanted **independence**, this source is useful for showing **what the congress in Damascus asked for**, but it cannot show **that every Syrian agreed**.'
      },
      notes: {
        minutes: 1,
        keys: ['Same frame as the Skill Builder', 'Useful for one question, not for another', 'Never "biased, so useless"'],
        land: [
          'The sentence is filled in for the Damascus program, the first source of the day, and not for Article 22. That shows that every source has limits, including one the class may agree with. A source is not good or bad; it is useful for some questions and not for others.',
          'Then have pairs say the sentence aloud for Article 22. Do not write their version on the board: the Skill Builder asks for a similar one.',
          'Students use the same frame in the Skill Builder on Clemenceau\'s letter of June 1919. Do not name that letter\'s weak point here.'
        ],
        ask: 'What source would you need to find out what other Syrians thought?',
        listenFor: 'The petitions, letters, the photograph of the crowd.'
      }
    },
    {
      phase: 'damascus', kind: 'promise-check', eyebrow: 'II · The Winners Divide the Map · Test the Promise', kc: KC,
      title: 'Did Syria\'s wishes count?',
      template: {
        promise: { label: 'The rule', quoted: true, text: 'The wishes of these communities must be a principal consideration ...', who: 'Article 22', when: '1919' },
        itemLabel: 'When', stampLabel: 'Their wishes',
        rows: [
          { item: 'Summer 1919', result: 'partly', resultText: 'Asked', text: 'An **American** commission goes to ask. France refuses to send anyone, and Britain drops out.' },
          { item: 'August 1919', result: 'partly', resultText: 'Written down', text: 'More than **60 percent** of petitions protest against French rule. The report is not printed until **1922**.' },
          { item: 'April 1920', result: 'broken', resultText: 'Not followed', text: 'The winners give Syria to **France**.' },
          { item: 'July 1920', result: 'broken', resultText: 'Not followed', text: 'A French army beats a small Syrian force and takes **Damascus**.' }
        ],
        verdict: { label: 'Verdict', text: 'An agreement gave France the land. An **army** made it real.' }
      },
      notes: {
        minutes: 2,
        keys: ['They were asked', 'Report finished 28 August 1919; printed 1922', 'Damascus taken 25 July 1920', 'Not everyone in Syria agreed', 'Iraq: revolt 1920, independent 1932, bases'],
        land: [
          'This answers the question the lesson opened with. The Syrians asked, someone wrote it down, and France took Damascus a year later, on 25 July 1920.',
          'Be fair about the evidence. About 15 percent of the petitions made France their first choice, most of them from Lebanon. Say "most of the petitions," not "all Syrians."',
          'The French stayed until 1946. In October 1925 French guns and airplanes hit Damascus during a revolt and killed hundreds of people, perhaps more than a thousand; the number is disputed.',
          'Iraq went another way. Thousands of people died in a revolt against Britain in 1920. Britain gave Iraq a king in 1921, and in 1932 it became independent, with British air bases still there.'
        ],
        ask: 'T, C or both? How would you mark Syria?',
        listenFor: 'T, because an agreement gave it to France. Some will argue for both, because an army took the city. Praise the reason, not the letter.'
      }
    },
    {
      phase: 'few', kind: 'scale-ladder', eyebrow: 'III · Most Colonies Stayed Colonies · India', kc: KC,
      title: 'How did Britain hold an India of 350 million people?',
      footer: 'If the empire runs on **Indian work**, what happens if Indians stop?',
      template: {
        levels: [
          { label: 'About 1,000', change: 'Top officials, British and **Indian**', connection: 'They run the provinces Britain rules directly.' },
          { label: 'More than 500', change: 'Indian **princes**', connection: 'They rule their own states, two-fifths of the land, under British control.' },
          { label: 'Many more', change: 'Indian clerks, police and **soldiers**', connection: 'They do most of the daily work of ruling.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['H: easy to miss, so slow down', 'Two ways to rule: provinces and princes', 'Local people did most of the ruling', 'British Empire: a quarter of the world\'s land', 'Plant the question for section V'],
        land: [
          'Write H. Say it plainly: most of the land empires ruled in 1919 was the same land they had ruled before the war. With its mandates the British Empire was the largest in history, about a quarter of the world\'s land.',
          'The number 1,000 comes from a speech in the British Parliament in December 1931: the Indian Civil Service had "not more than 1,000 men, partly Indian and partly Englishmen." The Evidence Lab has the quotation.',
          'The census of 1931 counted about 353 million people. About three in four lived in the provinces that these officials ran. The rest lived in the princes\' states, so do not say that 1,000 men ruled all 350 million.',
          'The footer plants section V. Leave it open.'
        ],
        ask: 'Who really kept British India running every day?',
        listenFor: 'Indians: clerks, police, soldiers, princes. That is how it lasted, and also its weak point.'
      }
    },
    {
      phase: 'tools', kind: 'ledger', eyebrow: 'III · Most Colonies Stayed Colonies · French West Africa', kc: KC,
      title: 'The people who were ruled paid for it.',
      footer: 'Few of the people who paid had **a vote** on any of it.',
      template: {
        rows: [
          { name: 'Punishment', tool: 'An official could fine or jail', result: 'most Africans, with no court.' },
          { name: 'Tax', tool: 'A tax to be paid in cash', result: 'families had to earn coins.' },
          { name: 'Work', tool: 'About 8 to 13 unpaid days a year', result: 'healthy men, in most colonies.' },
          { name: 'Soldiers', tool: 'A call-up for the French army', result: 'young men from the villages.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['Punishment without a court', 'Tax in cash, plus unpaid work', 'Written by the ruler, not voted on', 'Forced labor made illegal in 1946'],
        land: [
          'The rules that let an official punish people without a court were called the indigenat. Students do not need the word.',
          'Say "most Africans." People born in four towns in Senegal were French citizens and were not under these rules.',
          'The days of unpaid work varied by colony; in Senegal they were cut to four in 1922. France ended the punishment rules and made forced labor illegal in 1946, though prisoners were made to work for a salt company in Senegal until 1956.'
        ],
        ask: 'Why would a tax in cash make a farmer work for someone else?',
        listenFor: 'To get coins you had to sell a crop or take a paid job.'
      }
    },
    {
      phase: 'korea', kind: 'face-off', eyebrow: 'III · Most Colonies Stayed Colonies · Korea', kc: KC,
      title: 'Korea marched. Japan stayed.',
      footer: 'Two counts, because **each side did its own counting**. Write **P** and **H**.',
      template: {
        left: { name: 'Koreans', note: 'From March 1919, hundreds of thousands of people march for independence.' },
        right: { name: 'Japan', note: 'It has ruled Korea since 1910. Police and soldiers crush the marches.' },
        between: { label: 'The question', name: 'Korea', note: 'Who rules it?' },
        disputes: [
          { tag: 'Japan\'s count', text: 'About **550** Koreans dead.' },
          { tag: 'A Korean count', text: 'About **7,500** dead.' },
          { tag: 'Afterward', text: 'A softer style, **the same ruler**.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['"Western AND Japanese"', 'From about 800,000 to 2 million marched', '550 or 7,500: say both', 'Japan ruled Korea from 1910', 'Softer style after, same ruler'],
        land: [
          'This is the Japanese half of "Western and Japanese imperial states." Japan had ruled Taiwan since 1895 and Korea since 1910.',
          'Counts of the marchers also differ, from about 800,000 to about 2 million.',
          'Give both counts of the dead and say who made each one. That is a small sourcing lesson on its own.',
          'Afterward Japan allowed some Korean newspapers again and changed its style. It did not let Koreans choose their government.'
        ],
        ask: 'Why are the two counts so far apart?',
        listenFor: 'The Japanese count came from the government that had crushed the marches. No one could count everyone.'
      }
    },
    {
      phase: 'mukden', kind: 'cause-chain', eyebrow: 'IV · Japan Takes Manchuria · Mukden', kc: KC,
      title: 'A small explosion, a large conquest.',
      footer: 'Taking land by force is **conquest**. Write **C**.',
      template: {
        steps: [
          { label: 'Before', text: 'Army officers want Manchuria: coal, iron, soybeans, a barrier against the Soviets' },
          { label: 'Hard times', text: 'The Depression hurts Japan. More people are ready to listen' },
          { label: '18 Sept. 1931', text: 'Officers blow up a bit of their own railway and blame the Chinese' },
          { label: 'Tokyo', text: 'The cabinet says the fighting must not spread. The army keeps going' },
          { label: '1932', key: true, text: 'The army holds a land about as big as France and Germany together' }
        ],
        links: ['then', 'so', 'but', 'so']
      },
      notes: {
        minutes: 2,
        keys: ['Officers wanted it BEFORE the Depression', 'They blew up their own railway', 'Tokyo said stop; the army did not', 'As big as France and Germany', 'C: gained by conquest'],
        land: [
          'Manchuria is the northeast of China. Japan\'s army already guarded a railway there.',
          'Watch the cause. The officers wanted Manchuria before the Depression began. Hard times gave them a public more ready to support them.',
          'The officers had no orders from Tokyo. The cabinet decided at once to keep the fighting from spreading, and the army ignored it. Within days the cabinet also agreed to pay for troops that had crossed from Korea without permission. Later in 1932 the government recognized Manchukuo.',
          'The explosion was so small that a train passed soon after and reached Mukden on time. BeSurreal tells that story.'
        ],
        ask: 'If they already wanted Manchuria, why bother with an explosion?',
        listenFor: 'They needed a reason, so that it would look like defense and not an attack.'
      }
    },
    {
      phase: 'leaving', kind: 'frame-subtitle', eyebrow: 'IV · Japan Takes Manchuria · The People There', kc: KC,
      title: 'More than 100,000 Chinese residents left Mukden by train.',
      subtitle: 'In the days after 19 September 1931, says the League of Nations report. Many who could not get away went into hiding.',
      notes: {
        minutes: 1,
        keys: ['The picture is a reconstruction', 'The number is from the League\'s report', 'Many others hid', 'Conquest happens to people'],
        land: [
          'The picture is an AI reconstruction; the family is invented. The number and the words about hiding come from the report of the League\'s commission, published in 1932.',
          'The report says the sudden attack caused a panic. Officials and wealthier families left first. Banks and shops closed, and the city government broke down.',
          'The report gives no number for those who came back. It says that a Japanese colonel was made mayor and that city services were running again within days, and that some of the poorer business owners were returning by 1932.'
        ],
        ask: 'What does this picture add that the chain of causes left out?',
        listenFor: 'The people who lived there. Conquest is not only a change on a map.'
      }
    },
    {
      phase: 'puyi', kind: 'story-scene', eyebrow: 'IV · Japan Takes Manchuria · A Puppet State', kc: KC,
      title: 'An emperor who did not rule.',
      footer: 'A country with a local face and a foreign master is called a **puppet state**.',
      template: {
        caption: 'Puyi as emperor of Manchukuo, about 1934 or 1935',
        steps: [
          { label: '1912', text: 'Puyi, aged six, loses the throne of **China**.' },
          { label: 'March 1932', text: 'A new country is announced: **Manchukuo**. He is its head.' },
          { label: '1934', text: 'He is named **emperor**.' },
          { label: 'In practice', key: true, text: '**Japanese officers** make the decisions.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['A real portrait, about 1934 or 1935', 'Last emperor of China, from 7.1', 'Head in 1932, emperor in 1934', 'Japanese officers decided'],
        land: [
          'The portrait is real. He is dressed in the uniform of the emperor of Manchukuo.',
          'Connect it to 7.1: this is the boy emperor who gave up the throne in February 1912.',
          'Ask what the uniform is for. The Evidence Lab returns to this portrait.'
        ],
        ask: 'Why would Japan want an emperor there at all?',
        listenFor: 'To make a conquest look like an independent country.'
      }
    },
    {
      phase: 'answers', kind: 'split-mirror', eyebrow: 'IV · Japan Takes Manchuria · Check the Claims', kc: KC,
      title: 'What was said, and what the League found.',
      footer: 'The commission has answered. **What will the League do about it?**',
      template: {
        left: { name: 'What was said' }, right: { name: 'What the League\'s commission found' },
        rows: [
          { label: 'The explosion', left: 'Chinese soldiers attacked the railway, and the army **defended** itself', right: 'The army\'s actions that night were **not** legitimate self-defense' },
          { label: 'The new country', left: 'Created "by **the will of the thirty million people**"', right: 'No "genuine and spontaneous **independence movement**"' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['Two claims, two findings', 'The Lytton report, October 1932', '1,550 letters, all but two against'],
        land: [
          'The commission was led by Lord Lytton of Britain. It visited China, Japan and Manchuria in 1932. The words in quotation marks are from the proclamation that announced Manchukuo and from the report. The report added that the officers on the spot may have believed they were acting in self-defense, and it did not say who set the explosion.',
          'The commission studied 1,550 letters from farmers, small traders, workers and students in Manchuria. All but two were strongly against the new government.',
          'Do not give away the vote. The next slide shows it.'
        ],
        ask: 'Why did Japan want to say that the people had chosen it?',
        listenFor: 'Because self-determination was now the idea that everyone had to answer to, even an army that ignored it.'
      }
    },
    {
      phase: 'geneva', kind: 'cine-lower', eyebrow: 'IV · Japan Takes Manchuria · Geneva, 24 February 1933', kc: KC,
      title: '42 to 1. Then Japan walked out.',
      template: {
        beats: [
          { label: 'The vote', text: '**42 to 1** for a new League report against Japan. The one vote against is Japan\'s.' },
          { label: 'The walkout', text: 'Japan\'s delegates leave the hall. In March, Japan gives notice that it will **leave the League**.' },
          { label: 'The result', key: true, text: 'No army comes. Japan **keeps Manchuria**.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['The picture is a reconstruction', '42 to 1, 24 February 1933', 'Siam did not vote yes or no', 'Notice given March 1933', 'No army came'],
        land: [
          'The picture is an AI reconstruction. The hall is imagined, and the Japanese delegates are seen only from behind.',
          'This was the Assembly\'s own report. It used the findings of the Lytton commission, from the last slide, and said Japan should withdraw its troops.',
          'The one vote against the report was Japan\'s. Siam did not vote yes or no. Japan\'s delegates walked out that day. Japan gave notice in March 1933, and its exit took effect in March 1935.',
          'Do not go further into why the League could not act. That is 7.6.'
        ],
        ask: 'What did the League\'s vote change, and what did it not change?',
        listenFor: 'It said openly that Japan was in the wrong. It did not move the army out of Manchuria.'
      }
    },
    {
      phase: 'names', kind: 'perspective-bands', eyebrow: 'IV · Japan Takes Manchuria · Two Friendly Names', kc: KC,
      title: 'Two friendly names for ruling other people.',
      footer: 'Put the two names side by side. **What do they have in common?**',
      template: {
        voices: [
          { name: 'The winners, 1919', label: 'What they called it', priority: '"A sacred trust of civilisation"', responseLabel: 'What they did', response: 'Ruled lands where people had asked to rule themselves' },
          { name: 'Japan, 1940', label: 'What it called it', priority: 'The **Greater East Asia Co-Prosperity Sphere**: Asian peoples doing well together, free of the West', responseLabel: 'What it did', response: 'Planned the region around Japan\'s own needs. Korea stayed a colony' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['Both say: for the good of the ruled', 'Co-Prosperity Sphere: named in 1940', 'Not a cause of 1931', 'Continuity under new words'],
        land: [
          'The name was announced in 1940, nine years after Mukden. It was a plan for a region under Japan\'s leadership, much of it not yet in Japan\'s hands, and not a reason for the invasion.',
          'Some people in Western colonies hoped that the promise was real. It did not free Korea or Taiwan.',
          'The pairing is the point: the winners of 1919 and Japan both described rule by outsiders as a gift. Japan was one of those winners too, and held a mandate.'
        ],
        ask: 'How are these two names alike?',
        listenFor: 'Both say that being ruled is good for the people who are ruled, and neither says those people were asked.'
      }
    },
    {
      phase: 'halfway', kind: 'notebook-page', eyebrow: 'Halfway · Your Notes', kc: KC,
      title: 'H, T and C so far.',
      template: {
        reveal: 'click',
        rows: [
          { cue: 'H: what did empires hold, and how?', lines: ['India, French West Africa, ==Korea==', '==Local workers==, laws and taxes, ==force=='] },
          { cue: 'T: what was gained by treaty?', lines: ['==Mandates==: Cameroon, Tanganyika, Syria, Iraq', 'The ==winners== chose; the League approved'] },
          { cue: 'C: what was gained by conquest?', lines: ['==Manchuria==, 1931 to 1932, by Japan', 'A puppet state: ==Manchukuo=='] }
        ],
        summary: 'Most colonies ___, and some empires gained land by ___ or by ___.'
      },
      notes: {
        minutes: 2,
        keys: ['Class answers before each click', 'H: the how matters most', 'T: winners chose', 'C: Manchuria', 'P comes next'],
        land: [
          'Ask each question before you show the notes. Students copy the highlighted words.',
          'Summary: Most colonies stayed colonies, and some empires gained land by treaty or by conquest.',
          'This is Checkpoint 1\'s content. Students who can fill this page can do the checkpoint.'
        ],
        ask: 'Which of the three was the hardest to explain?',
        listenFor: 'Often H, because it needs a "how," not an event.'
      }
    },
    {
      phase: 'amritsar', kind: 'story-steps', eyebrow: 'V · India Finds the Weak Point · 1919', kc: KC,
      title: 'India hoped for self-rule. First came a harsh law.',
      footer: 'In 1920 the **Indian National Congress** backed a nationwide campaign: refuse to work with British rule.',
      template: {
        steps: [
          { label: 'The war', text: 'More than a **million** Indians serve overseas. Many hope for self-rule.' },
          { label: 'March 1919', text: 'A new law lets the government jail people **without a trial**.' },
          { label: '13 April 1919', key: true, text: '**Amritsar**: a British officer orders soldiers to fire on a crowd in a walled garden.' },
          { label: 'The dead', text: '**379** by the official count. About **1,000**, said the Congress.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['P: pushing back begins', 'War service, then a harsh law', 'Indian Army soldiers, a British officer', '379 or about 1,000: say both', '1920: a nationwide campaign'],
        land: [
          'Be fair to the order of events: a second law, in December 1919, gave Indians a small share in governing the provinces. The harsh law came first.',
          'The harsh law is called the Rowlatt Act. The officer was General Reginald Dyer. The soldiers were Indian Army soldiers, not British troops.',
          'Many people in the crowd had come for a spring festival or to hear speeches. The garden, Jallianwala Bagh, had few ways out.',
          'Give both counts and who made them.',
          'Refusing was not a new idea: people in Bengal had boycotted British cloth from 1905. After Amritsar, much larger numbers backed it.',
          'Keep it calm and factual. Let the numbers do the work.'
        ],
        ask: 'Why would this turn people who had been asking into people who refused?',
        listenFor: 'They had helped in the war and hoped for self-rule. They got a harsh law, and soldiers fired on a crowd.'
      }
    },
    {
      phase: 'weakpoint', kind: 'equation-remove', eyebrow: 'V · India Finds the Weak Point · Gandhi\'s Idea', kc: KC,
      title: 'Gandhi\'s idea: take away the help.',
      footer: 'Breaking an unjust law in public, without violence, is **civil disobedience**.',
      template: {
        terms: [
          { word: 'Work', without: 'Without it: British offices, courts and schools lose the Indians who run them.' },
          { word: 'Buying', without: 'Without it: British cloth stays on the shelf.' },
          { word: 'Taxes', without: 'Without them: the people who are ruled stop paying for it.' },
          { word: 'Fear', without: 'Without it: jail stops working as a threat.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['Answers section III\'s question', 'The empire ran on Indian work', '1920: leave schools, courts, jobs, cloth', 'Called off in 1922 after 22 police killed'],
        land: [
          'Go back to the ladder in section III: a thousand top officials, the princes, and all the Indians who did the daily work. Gandhi saw that rule like that needs cooperation.',
          'The campaign of 1920 asked people to leave British schools, courts and government jobs and to stop buying British cloth.',
          'He called it off in February 1922, after a crowd burned a police station at Chauri Chaura and killed 22 policemen.'
        ],
        ask: 'Which of these four would be the hardest to give up if you lived there?',
        listenFor: 'A job or a school, because your family depends on it. That is why salt, which everyone could join, was such a good choice.'
      }
    },
    {
      phase: 'lahore', kind: 'frame-subtitle', eyebrow: 'V · India Finds the Weak Point · Lahore', kc: KC,
      title: 'Self-rule inside the empire is no longer enough. The Congress demands complete independence.',
      subtitle: 'Lahore, midnight, 31 December 1929. A year earlier it had given Britain one year to agree to self-rule inside the empire.',
      notes: {
        minutes: 1,
        keys: ['The picture is a reconstruction', 'One year\'s notice, December 1928', 'Complete independence, 31 December 1929', 'Next: which law to break first?'],
        land: [
          'The picture is an AI reconstruction; nobody in it is a real person. The Congress did meet at Lahore, and its flag was raised beside the river Ravi at midnight, on a bitterly cold night.',
          'The Congress had already named complete independence as its goal in December 1927. In December 1928 it agreed to accept self-rule inside the empire, like Canada\'s, if Britain agreed within a year. Britain did not, and at Lahore the waiting ended.',
          'The Congress also agreed that it could begin breaking laws in public. In February 1930 its leaders left Gandhi to choose when and how. The next slide is what he chose.',
          'The members were not all of one mind.'
        ],
        ask: 'What is the difference between self-rule inside an empire and complete independence?',
        listenFor: 'Inside the empire, Britain still stands above you. Independence means nobody does.'
      }
    },
    {
      phase: 'salt', kind: 'cine-lower', eyebrow: 'V · India Finds the Weak Point · Salt', kc: KC,
      title: 'He broke the law with a handful of salt.',
      footer: 'Everyone needs salt. So **everyone could join**.',
      template: {
        beats: [
          { label: 'The law', text: 'It is a crime to make salt without permission. Rich or poor, you pay the **tax**.' },
          { label: 'The walk', text: 'About **240 miles** to the sea, March to April 1930.' },
          { label: '6 April 1930', key: true, text: 'At Dandi, Gandhi picks up **salty mud**. All along the coast people make salt.' },
          { label: 'The price', text: 'More than **60,000** people are jailed in the campaign.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['The large picture is a reconstruction', 'The small photograph is real', '60,000 jailed in the campaign, not the march'],
        land: [
          'The large picture is an AI reconstruction of villagers gathering salt on the coast; none of them is Gandhi. The small photograph is real: Gandhi and marchers on the road, March 1930.',
          'Salt was the first law Gandhi chose to break after the demand at Lahore. He even wrote to the viceroy, the top British official, to warn him.',
          'The number jailed is for the whole campaign, not for the march.'
        ],
        ask: 'Why salt, and not something bigger?',
        listenFor: 'Everyone used it, the poorest felt the tax most, and anyone near the sea could break the law.'
      }
    },
    {
      phase: 'india37', kind: 'balance', eyebrow: 'V · India Finds the Weak Point · Weigh It', kc: KC,
      title: 'By 1937, what had changed?',
      template: {
        jobLabel: 'India in', job: '1937',
        left: { tag: 'Changed', name: 'Indians run provinces', text: 'A law of 1935 lets about 30 million vote. The Congress governs most of the provinces.' },
        right: { tag: 'Did not change', name: 'Britain rules India', text: 'Most adults cannot vote. Britain keeps the army and foreign affairs.' },
        claimLabel: 'Finish it',
        claim: 'Although Indians won ______, Britain still ______.'
      },
      notes: {
        minutes: 2,
        keys: ['Change AND continuity in one event', '30 million could vote; about half did', 'Most adults could not vote', 'The "although" sentence', 'Independence: 1947, Unit 8'],
        land: [
          'Do not jump from salt to votes. What the salt campaign itself won was small: in 1931 the government freed most of the prisoners and let people near the sea make salt, but it kept the tax.',
          'The wider vote came after years of protests and talks. A British law of 1935 widened the vote from about 5 million people to about 30 million. About 15 million voted in the elections of 1937.',
          'Students finish the "although" sentence themselves; do not fill it in on the board. Checkpoint 2 asks for this kind of judgment.',
          'Do not say the Salt March won independence. India became independent in August 1947.'
        ],
        ask: 'P, H or both?',
        listenFor: 'Both. People pushed back and won something, and Britain still held India.'
      }
    },
    {
      phase: 'senghor', kind: 'source-quote', eyebrow: 'VI · West Africa · A Congress, 1927', kc: KC,
      title: 'A veteran speaks.',
      footer: 'What had France **taken** from him, and what had it **not given**?',
      template: {
        quote: '... when we are needed to be slaughtered or to perform heavy labor, we are Frenchmen. But when it comes to giving us our rights, we are no longer Frenchmen ...',
        attribution: { author: 'Lamine Senghor of Senegal', work: 'congress against colonial rule, Brussels', year: 'February 1927' },
        notice: 'He fought for France in the war and was **gassed**.'
      },
      notes: {
        minutes: 1,
        keys: ['A real photograph from the congress\'s book', 'Gassed while fighting for France', 'Pensions: 15,390 francs or 1,800, he said', 'Not Léopold Senghor'],
        land: [
          'The portrait is real and was printed in the congress\'s own book. The quotation is from an English translation printed in 1927. It ends "we are Negroes," the word of the time; the slide stops before it.',
          'He told the congress that a badly wounded French soldier got 15,390 francs a year and an African soldier with the same wounds got 1,800. Those are his figures, for a man who could not move by himself.',
          'He died in November 1927. He is not Léopold Senghor, the poet who became Senegal\'s first president.'
        ],
        ask: 'How is this like what Indians expected after the war?',
        listenFor: 'Both served an empire in the war and were refused the rights they expected.'
      }
    },
    {
      phase: 'lome', kind: 'story-scene', eyebrow: 'VI · West Africa · A Tax Protest, 1933', kc: KC,
      title: 'The market women of Lomé.',
      footer: 'They won **a tax put on hold**. The city paid for it.',
      template: {
        side: 'left',
        caption: 'Reconstructed scene: Lomé, French-ruled Togo, January 1933',
        steps: [
          { label: 'The cause', text: 'Trade is down in the Depression, and the government wants **new taxes**.' },
          { label: 'The spark', text: 'Police arrest **two leaders** who spoke against them.' },
          { label: '24 January', key: true, text: 'Thousands fill the streets, about **four in five of them women**. The two men are freed.' },
          { label: 'After', text: 'The new taxes are **put on hold**. Then come soldiers, **killings**, fines and forced labor.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: ['Togo was a mandate', '3,000 to 5,000 people', 'Won: leaders freed, taxes on hold', 'Paid: fines and forced labor'],
        land: [
          'The picture is an AI reconstruction. It sets the scene; it is not evidence.',
          'Togo was a mandate, so this is resistance to French rule in land gained by treaty.',
          'In the first days of February people were shot dead in the city. The governor said that one soldier had gone mad. A labor newspaper of 1934 called that a lie, blamed the troops and counted 9 dead. A later account says 12.'
        ],
        ask: 'What did they want that day, and did they get it?',
        listenFor: 'Two men out of jail and no new tax. The men were freed and the tax was put on hold, and then the city was punished.'
      }
    },
    {
      phase: 'thies', kind: 'story-scene', eyebrow: 'VI · West Africa · A Strike, 1938', kc: KC,
      title: 'The trains stop at Thiès.',
      footer: 'No French colony in West Africa won **self-rule** before 1939.',
      template: {
        caption: 'Reconstructed scene: Thiès, Senegal, September 1938',
        steps: [
          { label: 'The workers', text: 'Day workers on the railway are paid **less** than permanent staff.' },
          { label: 'The spark', text: 'Their leader is **sent away** to another town.' },
          { label: 'Late September', key: true, text: 'Soldiers fire on the strikers and kill **at least six**.' },
          { label: 'The end', text: 'The government promises **not to punish** the strikers.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: ['Also a reconstruction', 'At least six killed', 'Won: no punishment', 'Not won: self-rule', 'Compare with salt: stop the work'],
        land: [
          'The picture is an AI reconstruction.',
          'The leader was Cheikh Diack. Sources disagree about whether the shooting was on 27 or 28 September. They also differ on the number killed (six or seven) and on whether pay went up, so say "at least six" and leave pay out.',
          'Close the section with the footer. The protests won some things. None of them won self-rule.'
        ],
        ask: 'How is a railway strike like refusing to buy salt?',
        listenFor: 'Both stop something the empire needs: work, money, transport.'
      }
    },
    {
      phase: 'balance', kind: 'continuity-change', eyebrow: 'VII · 1939 · Weigh It', kc: LO,
      title: 'What changed, and what kept going?',
      footer: 'Which is **the bigger story**? You will argue it in Checkpoint 2.',
      template: {
        date: '20 years',
        before: { tag: '1919', items: ['German and Ottoman lands have lost their rulers', 'Manchuria is part of China', 'People ask for a say'] },
        after: { tag: '1939', items: ['Britain, France and others rule the mandates', 'Japan rules Manchuria', 'In India the movement is bigger and better organized'] },
        continued: { tag: 'Kept going', items: ['Most colonies are still colonies', 'Local people do most of the work of ruling', 'Laws and taxes are made by the ruler'] }
      },
      notes: {
        minutes: 2,
        keys: ['Changes: T and C, and India\'s bigger movement', 'Continuity: H', 'Iraq is independent, with British bases', 'Do not give the judgment away'],
        land: [
          'Put the letters on it: the right-hand column is T, C and P. "Kept going" is H.',
          'Indians ran the provinces from 1937. Late in 1939 the Congress ministers resigned, because Britain had taken India into the new war without asking them.',
          'Iraq is the exception to add aloud: a mandate that became independent in 1932, with British air bases still there.',
          'Take one argument for change and one for continuity. Do not settle it; Checkpoint 2 asks for the judgment.'
        ],
        ask: 'If you count land, which wins? If you count what people had come to expect, which wins?',
        listenFor: 'By land, continuity. By what people expected and how well they were organized, a case for change.'
      }
    },
    {
      phase: 'present', kind: 'century-bookends', eyebrow: 'VII · 1939 · 1900 to the Present', kc: LO,
      title: 'The bigger change came later.',
      template: {
        from: { year: '1900', name: 'A world of empires', items: ['A few empires rule most of **Africa** and much of **Asia**'] },
        to: { year: 'Today', name: 'A world of countries', items: ['**193** countries belong to the United Nations'] },
        trackLabel: 'On the way',
        marks: [
          { year: '1919', text: 'The winners take mandates' },
          { year: '1932', text: 'Japan sets up Manchukuo' },
          { year: '1939', text: 'Most colonies are still colonies', key: true },
          { year: '1945', text: 'The United Nations begins with 51 countries' },
          { year: '1947', text: 'India becomes independent' },
          { year: '1990', text: 'Namibia, a mandate of 1919, becomes independent' }
        ],
        result: { label: 'Across the span', text: 'Most colonies became countries **after 1945**. Unit 8 explains why.' }
      },
      notes: {
        minutes: 1,
        keys: ['LO E says "to the present"', '51 members in 1945, 193 today', 'Namibia: 1919 mandate, free in 1990', 'Unit 8 owns the why'],
        land: [
          'The learning objective runs from 1900 to the present, so give it one slide. Do not explain why the colonies became independent; that is Unit 8.',
          'Not every new member of the United Nations was a colony, so say "many."',
          'Namibia is the old South-West Africa, the mandate given to South Africa.'
        ],
        ask: 'Which half of the line has more change in who ruled whose land?',
        listenFor: 'The half after 1945.'
      }
    },
    {
      retelling: true,
      phase: 'retell', kind: 'margin-codes', eyebrow: 'VII · 1939 · Retell It', kc: LO,
      title: 'Eight events, four letters.',
      template: {
        reveal: 'click',
        codes: CODES,
        rows: [
          { date: 'March 1919', text: '==Koreans== demand independence. Japan stays.', codes: ['P', 'H'], why: 'They asked; force held the colony.' },
          { date: 'May 1919', text: 'The winners share out ==German colonies==.', codes: ['T'], why: 'Mandates: land by agreement.' },
          { date: 'July 1920', text: 'A French army takes ==Damascus==.', codes: ['T'], why: 'A mandate, made real by an army.' },
          { date: 'April 1930', text: 'Gandhi makes ==salt== at Dandi.', codes: ['P'], why: 'He broke the law in public.' },
          { date: '1931 to 1932', text: 'Japan takes ==Manchuria==.', codes: ['C'], why: 'Land by force.' },
          { date: 'January 1933', text: 'Market women protest in ==Lomé==.', codes: ['P'], why: 'New taxes put on hold.' },
          { date: '1937', text: 'Indians run provinces. Britain keeps ==the army==.', codes: ['P', 'H'], why: 'A share, not the final power.' },
          { date: '1939', text: 'Most colonies are ==still colonies==.', codes: ['H'], why: 'The continuity.' }
        ]
      },
      notes: {
        minutes: 3,
        keys: ['Students write letters first', 'Reveal one row at a time', 'Then retell in pairs, no notes', 'Which letter never went away? H'],
        land: [
          'Students write a letter or letters for each event before you reveal it. Accept a good reason for a different letter, such as C for Damascus.',
          'Then pairs retell the topic aloud using the eight events. The frame: "People asked for a say. Empires ... Some gained ... People pushed back by ... By 1939 ..."',
          'Correct any myth from the preflight list here: the war did not end empire, and the League did not hand out the mandates.'
        ],
        ask: 'Which letter is there at the start and still there at the end?',
        listenFor: 'H. That is the continuity, and P never stops either.'
      }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Work Time · Modules 05, 06, 07, 10',
      title: 'Now you do the history.',
      footer: 'In this order. Checkpoint 2 not finished in class? It is homework.',
      template: {
        modules: [
          { code: 'Module 05', name: 'Skill Builder', note: 'Source a letter by Clemenceau, 1919.', url: LESSON },
          { code: 'Module 06', name: 'Checkpoint 1', note: 'On your own, no coach.', url: LESSON },
          { code: 'Module 07', name: 'Evidence Lab', note: 'Photographs, a speech, a letter and a report.', url: LESSON },
          { code: 'Module 10', name: 'Checkpoint 2', note: 'Draft, work with Socrates, revise.', url: LESSON }
        ]
      },
      notes: {
        minutes: 23,
        keys: ['All four required today, in order', 'Skill Builder: 2.C on Clemenceau, 1919', 'Checkpoint 1: held and gained, no coach', 'Evidence Lab: real objects only', 'Checkpoint 2: resistance, then the judgment', 'Unfinished Checkpoint 2 = homework'],
        land: [
          'Modules 05, 06, 07 and 10 are required today, with the First & 10. Each button opens the lesson page.',
          'The Skill Builder (Module 05) asks students to do 2.C on Clemenceau\'s letter of 16 June 1919, with the sentence they saw filled in for the Damascus program.',
          'Checkpoint 1 (Module 06), with no coach, checks how empires held on and how some gained land by treaty and by conquest. Give feedback in the room.',
          'The Evidence Lab (Module 07) holds no AI pictures.',
          'Checkpoint 2 (Module 10) asks how people in India and West Africa resisted, then for a judgment about change and continuity. Socrates is told the skill is Continuity and Change. The revised answer in the box is what goes to Canvas.',
          'Early finishers, optional: the Primary Source (Module 08), Two Voices on One Land, or the BeInTheRoom, The Mandate Map.'
        ],
        ask: 'Does your judgment have a reason, or only an opinion?',
        listenFor: 'Skill Builder: a limit that comes from the letter\'s purpose or situation. Specific answer: AndersonLogic-OS (private), Assessments/Units-4-6-7-Teacher-Answer-Notes.md. Checkpoint 1: a "how" for holding on. Checkpoint 2: one thing won, one thing not won, then "although."'
      }
    },
    {
      phase: 'close', kind: 'frame-subtitle', kc: LO,
      title: 'They asked for a say. Empires held on, and some grew. People pushed back.',
      subtitle: 'Next: the peace left Germany angry, and Japan had shown that a country could take land by force and keep it. Who tried it next?',
      notes: {
        minutes: 2,
        keys: ['A real photograph: the Salt March, 1930', 'Say the topic in one sentence', 'Hand off to 7.6', 'Do not answer the question'],
        land: [
          'The photograph is real: Gandhi and other marchers on the way to the sea, March 1930.',
          'The sentence on the slide answers learning objective E for the years between the wars.',
          'Leave the 7.6 question open.'
        ],
        ask: 'What is the one-sentence answer to Topic 7.5?',
        listenFor: 'After the war people asked for a say. Empires held most of their colonies and some gained land, by treaty or by conquest. People pushed back, and in 1939 most colonies were still colonies.'
      }
    }
  ]
};
})();
