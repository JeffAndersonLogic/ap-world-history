/*
 * Topic 7.3 canonical Teaching OS source.
 * CED: Fall 2026 p. 132 (scripts/lib/ced-source/unit-7.js). Learning
 * objective C (Technology and Innovation): explain how governments used a
 * variety of methods to conduct war. Two Key Concepts:
 * KC-6.2.IV.A.i: "World War I was the first total war. Governments used a
 * variety of strategies, including political propaganda, art, media, and
 * intensified forms of nationalism, to mobilize populations (both in the home
 * countries and the colonies) for the purpose of waging war."
 * KC-6.1.III.C.i: "New military technology led to increased levels of
 * wartime casualties."
 * Reasoning process: Continuity and Change. Suggested skill: 3.B Claims and
 * Evidence in Sources, "Identify the evidence used in a source to support an
 * argument." No illustrative examples and no sample activity on the CED page,
 * so every named case is this story's choice, each inside one Key Concept.
 * Story: docs/TOPIC-7-3-STORY-DRAFT.md, approval delegated to the independent
 * reviewer loop (Jeff's standing rule of 2026-10-12). First & 10 "The First
 * Total War" is written from the same story, and this deck retells it.
 * Spine: the powers expected a short war. New weapons froze the front and
 * multiplied the dead, so governments mobilized everything, at home and in
 * the colonies, with propaganda, art, media and fierce nationalism: the first
 * total war. War changed from a contest of armies to a contest of whole
 * societies; empire and nationalism kept going.
 * Wall version: A short war froze. New weapons multiplied the dead. Whole
 * societies, and their colonies, were made to fight.
 * Retelling slide: rewired (phase 'retell').
 *
 * Built in the lesson shape (docs/PRESENTATION-AUTHORING.md section 7), with
 * Topics 4.4 and 7.2 as the models: `outline` is the teaching outline the
 * briefing opens on; a road map before the First & 10 shows the same section
 * headers; every story slide's eyebrow names its section; no projected slide
 * carries a minute count; the myths live in `outline.watch` and the retelling
 * notes; one Work Time launch pad follows the retelling slide.
 *
 * 3.B is modeled on the Bryce Report of May 1915 (section V, phase 'bryce'):
 * its claim, and the evidence it says it used, each named by kind and by where
 * it came from. The Skill Builder asks students to do the same with Gandhi's
 * letter of April 1918, which the deck reads in section VI (phase 'gandhi').
 *
 * Five slide templates were made for this topic (round 20 of the library,
 * 2026-12-17, Jeff's request): no-mans-land (phase 'nomansland'),
 * state-levers ('levers'), evidence-xray ('bryce'), asked-promised
 * ('colonies') and rewired ('retell').
 *
 * Class dates: none on the schedule yet (it ends at the Semester 1 Final,
 * 2026-12-18). Required modules (story draft decision 2): 02 First & 10, 05
 * Skill Builder, 06 Checkpoint 1, 07 Evidence Lab and 10 Checkpoint 2; the
 * Primary Source (Wilfred Owen) and the BeInTheRoom (The Ministry of
 * Information) are optional. When the schedule lists 7.3, its modules must
 * match outline.required and the Work Time pad.
 *
 * Pictures: AI reconstructions, each a different place, year and kind of
 * scene (docs/TOPIC-7-3-IMAGE-PROMPTS.md), labeled by the renderer exactly
 * "Historical Reconstruction - AI Generated", never in the Evidence Lab and
 * never called evidence; none shows a battle in progress or a wound. Real
 * photographs and posters carry the evidence. Pictures and credits:
 * topic-7-3-presentation-assets.js.
 */
window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '7.3',
    minutes: 90,
    title: 'Conducting World War I',
    subtitle: 'A short war froze. New weapons multiplied the dead. Whole societies, and their colonies, were made to fight.',
    essentialQuestion: 'How do you fight a war no one can win quickly?',
    apFocus: 'Continuity and Change, with Claims and Evidence in Sources 3.B',
    endTarget: 'Students can explain why the war the powers expected to be short froze into a stalemate (machine guns, quick-firing artillery, rifles, barbed wire and railways made defense stronger than attack), and how new weapons (gas, tanks, aircraft, submarines) raised casualties to about 9 million soldiers killed. They can explain total war: governments mobilized soldiers, industry, food, money and news at home, and soldiers and workers from their colonies, using political propaganda, art, media and intensified nationalism. They can identify the evidence a source uses to support its argument (the Bryce Report; Gandhi\'s 1918 letter), and say what changed in the way war was fought and what kept going.'
  },

  priorities: {
    must: [
      'Tell the topic as change: a short war of armies became a long war of whole societies.',
      'Give the mechanism for KC-6.1.III.C.i, not only the number: defense was stronger than attack, so armies dug in, and every attempt to break through cost lives on a new scale.',
      'Teach total war through the government\'s levers: conscription, munitions, women\'s work, rationing, bonds, censorship.',
      'Name the Key Concept\'s four strategies (propaganda, art, media, intensified nationalism), each with one example, and ask who made it and what it wanted people to do.',
      'Teach "both in the home countries and the colonies": India, French West Africa, China\'s workers, East Africa\'s carriers; pay, quotas, force and promises.',
      'Model 3.B on the Bryce Report: the claim, and the evidence the report says it used.'
    ],
    should: [
      'Read Gandhi\'s April 1918 letter in his own words: colonial nationalism used to recruit for an empire.',
      'Say what kept going: empire, nationalism, soldiers on foot and horses in their millions.',
      'Correct the myths on the retelling slide: "the machine gun did it alone"; "the generals were simply stupid"; "it was a white men\'s war in Europe"; "propaganda was all lies"; "radio spread the propaganda"; "the front never moved."'
    ],
    could: [
      'Point students who want more depth to the deep reading.',
      'Offer the Primary Source (Wilfred Owen, "Dulce et Decorum Est") or the BeInTheRoom, The Ministry of Information, as early-finisher options.',
      'Leave 7.4\'s question open: governments learned to run a whole economy. What would they do with that power?'
    ]
  },

  outline: {
    required: ['02 First & 10', '05 Skill Builder', '06 Checkpoint 1', '07 Evidence Lab', '10 Checkpoint 2'],
    sections: [
      { label: 'I', title: 'A short war that froze', kc: 'Unit 7: Learning Objective C', points: [
        'Most leaders expected a short war, as in 1866 and 1870',
        'By Christmas 1914, trenches from the Belgian coast to Switzerland',
        'Three places to look: the battlefield, the home front, the empire'
      ] },
      { label: 'II', title: 'New weapons, a frozen front', kc: 'KC-6.1.III.C.i', points: [
        'Machine guns, quick-firing artillery, rifles, wire and railways against men on foot',
        'Defense was stronger than attack; attrition',
        '1 July 1916: 57,470 British casualties, about 19,240 killed'
      ] },
      { label: 'III', title: 'Weapons to break the deadlock', kc: 'KC-6.1.III.C.i', points: [
        'Gas (Ypres, 22 April 1915), tanks (15 September 1916), aircraft, U-boats',
        'Each an answer, each a new way to die',
        'About 9 million soldiers killed, about 21 million wounded',
        'Kept going: soldiers on foot, horses, disease'
      ] },
      { label: 'IV', title: 'A whole society at war', kc: 'KC-6.2.IV.A.i', points: [
        'Total war: civilians, industry and government mobilized',
        'Conscription (Britain, 1916); Ministry of Munitions (1915); women\'s work',
        'Rationing, the blockade, war bonds, censorship (DORA, 1914)'
      ] },
      { label: 'V', title: 'Propaganda, art, media and nationalism', kc: 'KC-6.2.IV.A.i', points: [
        'Intensified nationalism: the sacred union and the party truce, 4 August 1914',
        'Propaganda: posters, secret writers; media: the Somme film; art: official war artists',
        'Identify the evidence (3.B): the Bryce Report, 1915'
      ] },
      { label: 'VI', title: 'Mobilizing the colonies', kc: 'KC-6.2.IV.A.i', points: [
        'India: about 1.4 million served; French West Africa: about 200,000 soldiers',
        'China\'s workers; East Africa\'s carriers, tens of thousands dead in British service',
        'Pay, quotas, force and promises; Gandhi\'s letter, April 1918'
      ] },
      { label: 'VII', title: 'What changed, and what kept going', kc: 'KC-6.2.IV.A.i', points: [
        'From a contest of armies to a contest of whole societies',
        'Kept going: empire, nationalism, much of the old way of fighting',
        'Retell it: rewired'
      ] }
    ],
    wrap: {
      title: 'Put it together',
      columns: ['What changed', 'What kept going'],
      rows: [
        { label: 'The battlefield', cells: ['Trenches, machine guns, artillery, gas, tanks, aircraft; casualties on a new scale', 'Soldiers on foot; horses pulling guns and wagons; disease'] },
        { label: 'The home front', cells: ['Conscription, munitions factories, women\'s work, rationing, bonds, censorship', 'The same governments, now reaching much further'] },
        { label: 'Minds', cells: ['Propaganda, official art and film, run by governments', 'Nationalism, made stronger (the party truces)'] },
        { label: 'The colonies', cells: ['Soldiers and workers from India, Africa, Indochina; workers from China', 'Empire: the colonies ruled from Europe, relied on more than ever'] }
      ]
    },
    vocabulary: [
      { term: 'Stalemate', def: 'A deadlock in which neither side can win or move forward.' },
      { term: 'Trench Warfare', def: 'Fighting from long lines of ditches dug into the ground, facing the enemy\'s ditches across open land.' },
      { term: 'Machine Gun', def: 'A gun that fires bullets one after another, hundreds a minute, as long as the trigger is held.' },
      { term: 'Artillery', def: 'Large guns that fire shells over long distances; in this war they caused most wounds.' },
      { term: 'Attrition', def: 'Wearing the enemy down, by killing and wounding his soldiers, until he runs out of men.' },
      { term: 'Poison Gas', def: 'Gas released or fired at the enemy to choke, blind or burn: chlorine, phosgene, mustard gas.' },
      { term: 'Tank', def: 'An armored fighting machine on tracks, built to cross barbed wire and trenches.' },
      { term: 'U-boat', def: 'A German submarine, which sank ships from under the water.' },
      { term: 'Total War', def: 'A war in which a government mobilizes civilians, industry and its own institutions, not only its army.' },
      { term: 'Conscription', def: 'A law requiring men to serve in the armed forces; also called the draft.' },
      { term: 'Home Front', def: 'The people and work at home, away from the fighting, that supply a war.' },
      { term: 'Rationing', def: 'A government limit on how much of a scarce good, such as food, each person may buy.' },
      { term: 'Censorship', def: 'A government controlling what may be printed, said or shown.' },
      { term: 'Propaganda', def: 'Information, true or false, spread on purpose to shape what people think and do.' },
      { term: 'Nationalism', def: 'Fierce loyalty to and pride in one\'s nation.' },
      { term: 'Colonial Troops', def: 'Soldiers recruited from a colony to fight for the empire that ruled it.' }
    ],
    watch: [
      { myth: '"The machine gun froze the front."', fix: 'Machine guns, quick-firing artillery, rifles, barbed wire and railways together made defense stronger than attack. Artillery, not the machine gun, caused most wounds.' },
      { myth: '"The generals were simply stupid; nothing ever changed."', fix: 'Every army hunted for a way through: gas, tanks, aircraft, new tactics. By 1918 the armies combined artillery, infantry, tanks and aircraft, and the front moved again.' },
      { myth: '"It was a European war fought by Europeans."', fix: 'About 1.4 million Indians served, about 200,000 soldiers came from French West Africa, about 140,000 workers came from China, and hundreds of thousands of African carriers worked in East Africa.' },
      { myth: '"Propaganda was all lies."', fix: 'Propaganda is persuasion; some of it was true, some exaggerated, some false. The German army really killed about 6,500 Belgian and French civilians in 1914; some of the Bryce Report\'s worst stories could not be confirmed. The skill is to identify the evidence and ask what it can show.' },
      { myth: '"Radio carried the war into people\'s homes."', fix: 'There was no public radio broadcasting in 1914 to 1918. Newspapers, posters, pamphlets, speeches and films did that work.' },
      { myth: '"The Western Front never moved."', fix: 'It hardly moved from late 1914 to early 1918, then moved a long way in 1918. The front in the east, far longer, moved much more throughout.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the objective, the two Key Concepts, the myths.', students: 'Not projected.', slide: 1 },
    { id: 'beready', label: 'BeReady', range: '0-4', minutes: 4, teacher: 'Retrieve 7.2 and 7.1. Bridge: the powers expected a short war.', students: 'Answer from memory.', slide: 2 },
    { id: 'question', label: 'The Question', range: '4-5', minutes: 1, teacher: 'Pose the topic question over a new trench line, December 1914.', students: 'Guess how you fight a war no one can win quickly.', slide: 3 },
    { id: 'roadmap', label: 'Road Map', range: '5-6', minutes: 1, teacher: 'Show the seven sections before the reading.', students: 'See where the story is going.', slide: 4 },
    { id: 'first10', label: 'First & 10', range: '6-19', minutes: 13, teacher: 'Module 02: students read "The First Total War" in class.', students: 'Keep a two-column list: changed, kept going.', slide: 5 },
    { id: 'shortwar', label: 'A Short War', range: '19-21', minutes: 2, teacher: 'What war had been, and what the powers expected.', students: 'Why did they expect a short war?', slide: 6 },
    { id: 'threeplaces', label: 'Three Places', range: '21-22', minutes: 1, teacher: 'The battlefield, the home front, the empire.', students: 'Where would you look for change?', slide: 7 },
    { id: 'nomansland', label: 'No Man\'s Land', range: '22-25', minutes: 3, teacher: 'Why defense was stronger than attack.', students: 'Which side had the advantage, and why?', slide: 8 },
    { id: 'somme', label: 'The Somme', range: '25-27', minutes: 2, teacher: 'The first day of the Somme, in numbers.', students: 'What does one day tell you?', slide: 9 },
    { id: 'deadlock', label: 'Breaking the Deadlock', range: '27-30', minutes: 3, teacher: 'Gas, tanks, aircraft, U-boats: each an answer, each a new way to die.', students: 'Which weapon reached civilians?', slide: 10 },
    { id: 'cost', label: 'The Cost', range: '30-32', minutes: 2, teacher: 'The totals, and what did not change.', students: 'What kept going on the battlefield?', slide: 11 },
    { id: 'levers', label: 'The Government\'s Levers', range: '32-35', minutes: 3, teacher: 'Total war: what the government took, and from whom.', students: 'Which lever touched your family?', slide: 12 },
    { id: 'munitions', label: 'The Factory Floor', range: '35-37', minutes: 2, teacher: 'Women in the munitions factories.', students: 'Why was a factory a front?', slide: 13 },
    { id: 'strategies', label: 'Four Strategies', range: '37-39', minutes: 2, teacher: 'Nationalism, propaganda, media, art: one example each.', students: 'Who made it, and what did it want?', slide: 14 },
    { id: 'posters', label: 'Two Posters', range: '39-41', minutes: 2, teacher: 'Kitchener, 1914, and Uncle Sam, 1917.', students: 'What does each ask the viewer to do?', slide: 15 },
    { id: 'cinema', label: 'The Somme Film', range: '41-43', minutes: 2, teacher: 'Media: an official film seen by millions.', students: 'Why would a government show its own losses?', slide: 16 },
    { id: 'bryce', label: 'Identify the Evidence', range: '43-46', minutes: 3, teacher: 'Model 3.B on the Bryce Report.', students: 'What evidence does the report use?', slide: 17 },
    { id: 'colonies', label: 'The Colonies', range: '46-49', minutes: 3, teacher: 'What the empires asked, how, and what they promised.', students: 'Which way of recruiting surprised you?', slide: 18 },
    { id: 'carriers', label: 'The Carriers', range: '49-51', minutes: 2, teacher: 'East Africa: the war\'s labor, carried on heads.', students: 'Why did so many carriers die?', slide: 19 },
    { id: 'gandhi', label: 'Gandhi\'s Letter', range: '51-53', minutes: 2, teacher: 'Read his words; set up the Skill Builder.', students: 'What does he argue, and why?', slide: 20 },
    { id: 'retell', label: 'Rewired', range: '53-58', minutes: 5, teacher: 'Students redraw it from memory; correct the myths here.', students: 'Retell the whole topic.', slide: 21 },
    { id: 'worktime', label: 'Work Time', range: '58-87', minutes: 29, teacher: 'Modules 05, 06, 07 and 10, in that order. Checkpoint 1 with no coach. Checkpoint 2 finishes at home if needed.', students: 'Skill Builder, Checkpoint 1, Evidence Lab, Checkpoint 2.', slide: 22 },
    { id: 'close', label: 'Landing Sentence', range: '87-89', minutes: 2, teacher: 'Land the answer and leave the 7.4 question open.', students: 'Say the topic in one sentence.', slide: 23 }
  ],

  quickLaunch: [
    { label: 'Student Lesson 7.3', url: '../unit-7/lesson-7-3-conducting-wwi.html' },
    { label: 'First & 10', url: '../unit-7/first-and-10-topic-7-3-conducting-wwi-capture.html' },
    { label: 'BeInTheRoom: The Ministry of Information', url: '../beintheroom/unit-7/the-ministry-of-information.html' },
    { label: 'Deep Reading', url: '../unit-7/deep-reading-topic-7-3-conducting-wwi.html' }
  ],

  projection: {
    storageKey: 'behistorical-topic-7-3-slide',
    title: 'Topic 7.3 Presentation',
    file: 'present-topic-7-3.html'
  },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'A short war froze. New weapons multiplied the dead. Whole societies, and their colonies, were made to fight.',
      subtitle: 'Continuity and Change, with Claims and Evidence in Sources 3.B. One learning objective, two Key Concepts: total war, and technology and casualties.',
      notes: {
        minutes: 2,
        keys: [
          'Spine: a short war froze; whole societies made to fight',
          'LO C: the METHODS governments used to conduct war',
          'KC 1: total war; four strategies; home AND colonies',
          'KC 2: technology raised casualties (give the mechanism)',
          'Reasoning: Continuity and Change, not Causation',
          'Model 3.B on Bryce; students do it on Gandhi',
          'Causes are 7.2\'s; the peace is 7.5\'s'
        ],
        land: [
          'CED p. 132. Learning objective C (Technology and Innovation): explain how governments used a variety of methods to conduct war. KC-6.2.IV.A.i: "World War I was the first total war. Governments used a variety of strategies, including political propaganda, art, media, and intensified forms of nationalism, to mobilize populations (both in the home countries and the colonies) for the purpose of waging war." KC-6.1.III.C.i: "New military technology led to increased levels of wartime casualties."',
          'The reasoning process is Continuity and Change: how the conduct of war changed, and what kept going. The CED\'s own words carry both: "the first total war" is a change; "intensified forms of nationalism" is a continuity, the nationalism of 7.2 made stronger. The story looks in three places (the battlefield, the home front, the empire) and lands on what changed and what did not.',
          'Three things in the Key Concepts are easy to drop. "Both in the home countries and the colonies": section VI is the colonies, with numbers. "Governments used ... to mobilize": the subject is the government, so keep asking who made the poster, film or painting and what it wanted people to do. "Increased levels of wartime casualties": give the mechanism (defense stronger than attack), not only the number.',
          'The suggested skill is 3.B: identify the evidence a source uses to support its argument. The deck models it on the Bryce Report (section V); the Skill Builder asks students to do it on Gandhi\'s letter of April 1918 (section VI). The skill is naming the evidence, not judging the source.',
          'The CED gives no illustrative examples for 7.3, so every case here is the story\'s choice, each inside one Key Concept.',
          'Owns: both Key Concepts and learning objective C. Bridge only: the causes (7.2); the Russian Revolution and the Ottoman collapse (7.1); the peace and the colonies\' postwar demands (7.5 and Unit 8); the interwar economy (7.4). The Armenian genocide happened during this war and is taught in 7.8; if a student raises it, say so and send it there.',
          'The pictures: AI reconstructions, each labeled on the slide and each a different place and year (a Flanders trench, 1914; a London night, 1915 to 1916; a munitions factory, 1917; a cinema, 1916; East Africa, 1917; a cemetery, 1919). They are scenes, never evidence, and none shows a battle or a wound. The real photographs and posters carry the evidence, and the Evidence Lab holds only real objects.'
        ],
        ask: 'What is the one sentence I want every student to leave with?',
        listenFor: 'The powers expected a short war, but new weapons froze the front and multiplied the dead, so governments mobilized everything, at home and in the colonies, with propaganda, art, media and nationalism: the first total war.',
        avoid: 'Avoid retelling the causes of the war (7.2) or the peace (7.5). Retrieve the one and name the other.'
      }
    },
    {
      phase: 'beready', kind: 'beready-recall', eyebrow: 'BeReady · No Notes',
      title: 'Pull the last topics back from memory.',
      template: {
        questions: [
          { label: 'Topic 7.2', text: 'Name two of the four causes of World War I.' },
          { label: 'Topic 7.2', text: 'Why did the war spread beyond Europe within weeks?' },
          { label: 'Topic 7.1', text: 'Name one old empire this war helped to finish off.' }
        ],
        turn: 'The powers expected a short war. Today: **how do you fight a war that uses up a whole society?**'
      },
      notes: {
        minutes: 4,
        keys: [
          'Fast answers, no reteaching',
          '7.2: empire, land, promises, pride',
          '7.2: the powers were empires',
          '7.1: Russia, the Ottomans',
          'Bridge: 7.2\'s hand-off'
        ],
        land: [
          'No notes. Take fast answers and do not reteach.',
          'Accept: competing for empire, quarrels over land, a web of promises (the alliances), pride in the nation (7.2\'s four causes); the great powers were empires, so their colonies, dominions and allies were at war too (7.2); the Russian Empire or the Ottoman Empire (7.1).',
          'Prompt 2 sets up section VI: the empires that carried the war around the world also used their colonies\' people to fight it.',
          'The bridge is 7.2\'s hand-off: the powers expected a short war. How do you fight a war that uses up a whole society?'
        ],
        ask: 'If you expected a war to last four months, what would you not bother to plan for?',
        listenFor: 'Food, shells, money, more soldiers, keeping people willing. That is sections IV and V.',
        ap: 'Retrieval plus bridge: 7.2 explained why the war began; 7.3 explains how governments fought it, and what changed.'
      }
    },
    {
      phase: 'question', kind: 'frame-subtitle',
      title: 'How do you fight a war no one can win quickly?',
      subtitle: 'Flanders, Belgium, December 1914: a new line of trenches, dug where the armies stopped.',
      notes: {
        minutes: 1,
        keys: [
          'An AI reconstruction, labeled on the slide',
          'A British trench in Flanders, winter 1914',
          'No helmets yet: steel helmets came in 1915 and 1916',
          'The war of movement has stopped'
        ],
        land: [
          'The picture is an AI reconstruction, not a photograph: a British front-line trench in Flanders in December 1914, with sandbags, duckboards and wire, soldiers in greatcoats and soft caps (steel helmets were not issued until 1915 and 1916), and a ruined farm behind. It is a scene, not evidence.',
          'Tell it plainly: in August 1914 most soldiers marched off expecting to be home by Christmas. By Christmas they were in holes like this one, in a line that ran from the coast of Belgium to Switzerland, and it hardly moved for more than three years.',
          'Do not answer the question yet. Let students guess, and keep the guesses: the lesson tests them in three places.'
        ],
        ask: 'If neither side can win quickly, what does each side need more of?',
        listenFor: 'More soldiers, more shells, more food, more money, more people willing to keep going. Keep the list; it is total war.'
      }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Today\'s Road Map',
      title: 'Where we are going today.',
      template: {
        question: 'How do you fight a war no one can win quickly?',
        stops: [
          { label: 'I', text: 'A short war that froze' },
          { label: 'II', text: 'New weapons, a frozen front' },
          { label: 'III', text: 'Weapons to break the deadlock' },
          { label: 'IV', text: 'A whole society at war' },
          { label: 'V', text: 'Propaganda, art, media and nationalism' },
          { label: 'VI', text: 'Mobilizing the colonies' },
          { label: 'VII', text: 'What changed, and what kept going' },
          { label: '✓', text: 'A short war froze. Whole societies were made to fight.', key: true }
        ],
        thenLabel: 'Then',
        then: 'Skill Builder · Checkpoint 1 · Evidence Lab · Checkpoint 2'
      },
      notes: {
        minutes: 1,
        keys: [
          'The whole day before the reading',
          'II and III: the battlefield (KC-6.1.III.C.i)',
          'IV to VI: total war (KC-6.2.IV.A.i)',
          'VII: what changed, what kept going',
          'Same headers as the reading and your outline'
        ],
        land: [
          'Read the seven headers aloud before the First & 10, so students know the story\'s shape before they meet its details. Every story slide\'s eyebrow names its section (I to VII).',
          'Sections II and III are the battlefield and the second Key Concept (technology and casualties). Sections IV, V and VI are the first Key Concept: the whole society (IV), the four strategies (V), and the colonies (VI). Section VII is the reasoning process: what changed, and what kept going.'
        ],
        ask: 'Which do you think changed most: the battlefield, the home front, or the empire?',
        listenFor: 'Any reasoned guess. Return to it on the retelling slide.'
      }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10',
      title: 'Read for what changed, and what kept going.',
      subtitle: 'Keep two columns as you read: what changed in the way the war was fought, and what kept going.',
      action: { label: 'Open First & 10', url: '../unit-7/first-and-10-topic-7-3-conducting-wwi-capture.html' },
      notes: {
        minutes: 13,
        keys: [
          'Read "The First Total War" in class',
          'Students keep two columns: changed, kept going',
          'Q1 and Q2 Continuity and Change; Q3 Claims and Evidence',
          'Answers reach Canvas via Gather'
        ],
        land: [
          'Students read "The First Total War" in class. The slides that follow retell it with evidence, so they are retrieval, not a first telling.',
          'Circulate for students who keep two columns as they read: "Changed" (trenches, new weapons, conscription, rationing, propaganda, colonial troops) and "Kept going" (empire, nationalism, soldiers on foot, horses).',
          'Questions 01 and 02 are Continuity and Change (why the first total war, with one thing that kept going; how technology raised casualties). Question 03 is Claims and Evidence in Sources: two pieces of evidence the Bryce Report used, and where each came from. The answers reach Canvas through Gather All My Work.'
        ],
        ask: 'What does "total war" mean, in your own words?',
        listenFor: 'A war in which the government puts the whole society to work for the war: civilians, factories, food, money and news, not only the army.'
      }
    },
    {
      phase: 'shortwar', kind: 'split-diagonal', eyebrow: 'I · A Short War That Froze',
      kc: 'KC-6.2.IV.A.i', title: 'A short war was expected. A frozen front arrived.',
      footer: 'The plans were for **weeks**. The war lasted **four years and three months**.',
      template: {
        date: '1914',
        before: { tag: 'August · a popular hope', title: '“Home by Christmas.”', text: 'The great powers\' most recent wars were short: **seven weeks** in 1866, about **six weeks** to break France\'s main armies in 1870.' },
        after: { tag: 'December', title: 'A line of trenches.', text: 'From the **Belgian coast** to **Switzerland**, more than 400 miles, and it hardly moved for more than three years.' }
      },
      notes: {
        minutes: 2,
        keys: [
          'What war had been: short contests of armies',
          '1866: Prussia beat Austria in seven weeks',
          '1870: France\'s main armies broken in about six weeks',
          'The Marne (September) and the race to the sea',
          'This is the change the topic is about'
        ],
        land: [
          'The wars Europe\'s leaders remembered were short. In 1866 Prussia beat Austria in seven weeks. In 1870 the German states broke France\'s main armies in about six weeks (the war itself went on into 1871). Each side in 1914 planned for a quick victory, and many soldiers expected to be home by Christmas. A few disagreed: Britain\'s war minister, Lord Kitchener, warned in 1914 that the war could last three years or more.',
          'It did not happen. The French and British stopped the German advance at the Marne in September 1914; each side then tried to get around the other\'s northern flank, toward the sea. By the end of the year the armies on the Western Front had dug in, along a line of trenches more than 400 miles long, from the coast of Belgium to the border of Switzerland.',
          'Say the change plainly: a short war of armies became a long war that used up whole societies. The rest of the lesson asks how, and what kept going.'
        ],
        ask: 'Why would a leader expect a short war in 1914?',
        listenFor: 'Because the wars they remembered were short, and each side planned to win quickly.',
        ap: 'Continuity and Change: name what war had been before you say what it became.'
      }
    },
    {
      phase: 'threeplaces', kind: 'branch-tree', eyebrow: 'I · A Short War That Froze · Three Places',
      kc: 'KC-6.2.IV.A.i', title: 'Look for the change in three places.',
      footer: 'In each place, ask: **what changed**, and **what kept going**?',
      template: {
        claimLabel: 'The question',
        claim: 'How did governments fight a war **no one could win quickly**?',
        branches: [
          { tag: 'II-III', label: 'The battlefield', note: 'New **weapons** froze the front and multiplied the dead' },
          { tag: 'IV-V', label: 'The home front', note: 'The government put **the whole society** to work, and worked on its **minds**' },
          { tag: 'VI', label: 'The empire', note: 'The **colonies\'** people became soldiers and workers' }
        ]
      },
      notes: {
        minutes: 1,
        keys: [
          'Three places: battlefield, home front, empire',
          'Each branch is one or two sections',
          'Same question in each: changed, kept going',
          'The Key Concept says "both in the home countries and the colonies"'
        ],
        land: [
          'The story looks in three places, and asks the same question in each: what changed in the way war was fought, and what kept going?',
          'The battlefield is sections II and III, the second Key Concept: new technology raised casualties. The home front is sections IV and V, the first Key Concept\'s "first total war" and its four strategies. The empire is section VI, the Key Concept\'s "both in the home countries and the colonies".'
        ],
        ask: 'Which place do you expect the biggest change in?',
        listenFor: 'Any reasoned guess; keep it for the retelling slide.'
      }
    },
    {
      phase: 'nomansland', kind: 'no-mans-land', eyebrow: 'II · New Weapons, a Frozen Front',
      kc: 'KC-6.1.III.C.i', title: 'Defense was stronger than attack.',
      footer: 'So the armies **dug in**, and tried to win by **attrition**: wear the enemy down until he ran out of men.',
      template: {
        attacker: { label: 'The attacker', has: ['Artillery to start', 'Then men on foot', 'Walking pace'] },
        defender: { label: 'The defender', tools: ['Machine guns', 'Quick-firing artillery', 'Rifles', 'Barbed wire', 'Railways behind the line'] },
        gap: 'No man\'s land',
        stats: [
          { value: '400+', label: 'miles of trenches by the end of 1914' },
          { value: 'Most', label: 'wounds were caused by artillery, not bullets' }
        ],
        result: 'An attack could **break in** to a trench, but not **break through**.'
      },
      notes: {
        minutes: 3,
        keys: [
          'The mechanism for KC-6.1.III.C.i',
          'Five defender\'s tools, not one',
          'Wire held attackers where the guns were aimed',
          'Railways: reserves arrived faster than attackers walked',
          'Artillery, not machine guns, caused most wounds',
          'Stalemate, then attrition'
        ],
        land: [
          'This is why the front froze, and it is the mechanism behind the second Key Concept. By 1914 a defender had weapons that killed at long range and fast: rifles that fired again and again, machine guns that could fire hundreds of bullets a minute, and quick-firing artillery that could drop shells on ground it had already measured. Barbed wire in front of the trenches held attackers still where the guns were aimed. Railways behind the line brought fresh soldiers to a threatened spot faster than an attacker could walk there.',
          'An attacker shelled the enemy first, but the shelling rarely cut all the wire or killed all the defenders; then its men crossed open ground on foot: no man\'s land, the strip between the two lines. So an attack could take a trench, sometimes a second, but not break through before the defender\'s reserves arrived. The armies dug in, and the war became a stalemate.',
          'The generals\' answer was attrition: wear the enemy down until he ran out of men. That is where the casualties came from. Most wounds were caused by artillery shells, not by machine-gun bullets.'
        ],
        ask: 'Why could an attack take one trench but not break through?',
        listenFor: 'The defender\'s guns and wire stopped the attackers in the open, and railways brought the defender\'s reserves faster than the attackers could walk.',
        avoid: 'Avoid "the machine gun froze the front." It was the whole system, and artillery did most of the killing.'
      }
    },
    {
      phase: 'somme', kind: 'cine-lower', eyebrow: 'II · New Weapons, a Frozen Front · The Somme',
      kc: 'KC-6.1.III.C.i', title: 'One day on the Somme.',
      footer: 'The worst day in the British Army\'s history. Across the war, shells did most of the killing.',
      template: {
        beats: [
          { label: '24 June 1916', text: 'British guns shell the German lines for **a week**.' },
          { label: '1 July, morning', text: 'British soldiers climb out and cross **no man\'s land**.' },
          { label: '1 July, night', key: true, text: '**57,470** British casualties; about **19,240** killed.' },
          { label: '18 November', text: 'The battle ends: more than **a million** casualties on both sides.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'A real photograph, July 1916',
          'Cheshire Regiment in a captured German trench',
          'The week-long bombardment had not cut the wire',
          'Casualties: dead, wounded, missing and captured',
          'More than a million casualties, July to November'
        ],
        land: [
          'The picture is a real photograph, not a reconstruction: men of A Company, 11th Battalion, the Cheshire Regiment, in a German trench they had captured near Ovillers-la-Boisselle, July 1916, during the Battle of the Somme; one keeps watch while the others sleep. It was taken by John Warwick Brooke, one of the British army\'s official photographers.',
          'The British guns shelled the German lines for a week before the attack, expecting to destroy the wire and the defenders. Many German soldiers survived in deep dugouts, and much of the wire was not cut. On 1 July 1916 the British Army suffered 57,470 casualties (dead, wounded, missing and captured), about 19,240 of them killed: the worst day in its history.',
          'The battle went on until 18 November. By then the British, French and German armies together had suffered more than a million casualties, for a few miles of ground. That is attrition, and it is the Key Concept\'s "increased levels of wartime casualties" in one place.'
        ],
        ask: 'What does "casualties" count, and why is it bigger than "killed"?',
        listenFor: 'The dead, the wounded, the missing and the captured: everyone lost to the army.'
      }
    },
    {
      phase: 'deadlock', kind: 'cine-chain', eyebrow: 'III · Weapons to Break the Deadlock',
      kc: 'KC-6.1.III.C.i', title: 'Each answer was a new way to die.',
      footer: 'German airships and airplanes bombed British towns: civilians killed **far from any front**.',
      template: {
        steps: [
          { label: 'Gas', text: '**22 April 1915**, near Ypres: chlorine gas from cylinders; then phosgene, then **mustard gas** (1917).' },
          { label: 'Tanks', text: '**15 September 1916**: British tanks cross wire and trenches.' },
          { label: 'Aircraft', key: true, text: 'First they watch; then they fight and **bomb towns**.' },
          { label: 'U-boats', text: '**7 May 1915**: a U-boat sinks the liner **Lusitania**; nearly **1,200** dead.' }
        ],
        links: ['then', 'then', 'and at sea']
      },
      notes: {
        minutes: 3,
        keys: [
          'An AI reconstruction: an airship over London',
          'Every army hunted for a way through',
          'Gas: Ypres, 22 April 1915; masks answered each gas',
          'Tanks: the Somme, 15 September 1916',
          'Aircraft and U-boats reached civilians',
          'Each new weapon added its own dead'
        ],
        land: [
          'The picture is an AI reconstruction, labeled on the slide: a German airship caught in searchlights over London at night, 1915 to 1916, seen from the rooftops. It is a scene, not evidence, and no bombing is shown.',
          'Every army hunted for a way through the deadlock, and each new weapon added its own way to die. Gas: on 22 April 1915, near Ypres in Belgium, German troops released chlorine gas from cylinders, the first large-scale use of a lethal gas; soon both sides used it, then deadlier phosgene and, from 1917, mustard gas, which burned the skin and lungs. Gas masks answered each new gas. Tanks: armored machines that could cross wire and trenches, first sent into battle by the British on 15 September 1916, during the Somme.',
          'Aircraft at first mostly watched the enemy; within months they fought each other and dropped bombs, and German airships and airplanes bombed British towns, killing civilians far from any front. U-boats, German submarines, sank merchant ships, and on 7 May 1915 sank the liner Lusitania off Ireland, killing nearly 1,200 people. The war had reached people who were not soldiers.'
        ],
        ask: 'Which of these weapons reached people who were not soldiers?',
        listenFor: 'Aircraft and airships bombing towns; U-boats sinking passenger and merchant ships.',
        avoid: 'Avoid describing gas wounds in detail. The point is the change: each answer to the deadlock was a new way to kill.'
      }
    },
    {
      phase: 'cost', kind: 'continuity-change', eyebrow: 'III · Weapons to Break the Deadlock · The Cost',
      kc: 'KC-6.1.III.C.i', title: 'The dead multiplied. Some things did not change.',
      footer: 'By 1918 the armies combined guns, infantry, tanks and aircraft, and **the front moved again**.',
      template: {
        date: '1914–18',
        before: { tag: 'Before', items: ['The great powers\' recent wars were short', 'Disease often killed more soldiers than wounds'] },
        after: { tag: 'Changed', items: ['About **9 million** soldiers killed', 'About **21 million** wounded', 'Civilians targeted: bombs, submarines, blockade'] },
        continued: { tag: 'Kept going', items: ['Soldiers walked into battle', 'Millions of **horses** pulled the guns', 'Disease still killed'] }
      },
      notes: {
        minutes: 2,
        keys: [
          'About 9 million soldiers killed, about 21 million wounded',
          'Civilian deaths: estimates 6 to 13 million',
          'Why the range: no one counted civilians carefully',
          'Kept going: men on foot, horses, disease',
          'The eastern front moved far more'
        ],
        land: [
          'By November 1918 about 9 million soldiers had been killed and about 21 million wounded. Estimates of the civilians who died, from hunger, disease and attacks, run from about 6 to 13 million, because no one counted them carefully. That is "increased levels of wartime casualties": the new weapons, used over four years by mass armies.',
          'In earlier wars disease usually killed more soldiers than wounds did. In this war on the Western Front, the weapons killed more. That is one way to see the change.',
          'Not everything changed. Soldiers still walked into battle, and millions of horses still pulled the guns and the supply wagons. Disease still killed, and the influenza of 1918 killed soldiers and civilians alike. The front in the east, far longer, moved much more than the front in the west. And by 1918 the armies had learned to combine artillery, infantry, tanks and aircraft, and the Western Front moved again.'
        ],
        ask: 'Name one thing that changed on the battlefield, and one that kept going.',
        listenFor: 'Changed: machine guns, artillery, gas, tanks, aircraft, casualties on a new scale. Kept going: soldiers on foot, horses, disease.',
        ap: 'Continuity and Change: a strong answer names a change and a continuity, each with evidence.'
      }
    },
    {
      phase: 'levers', kind: 'state-levers', eyebrow: 'IV · A Whole Society at War',
      kc: 'KC-6.2.IV.A.i', title: 'Total war: the government pulled every lever.',
      footer: '**Total war**: civilians, industry and the government itself, all mobilized for the war.',
      template: {
        plate: 'Britain, 1914 to 1918',
        levers: [
          { name: 'Men', year: '1916', took: 'Conscription: men had to serve', from: 'Families' },
          { name: 'Shells', year: '1915', took: 'A Ministry of Munitions directed what factories made', from: 'Factory owners', key: true },
          { name: 'Workers', year: 'By 1918', took: 'Almost a million women making munitions', from: 'Homes and old jobs' },
          { name: 'Food', year: '1918', took: 'Rationing', from: 'Every kitchen' },
          { name: 'Money', year: 'Lent', took: 'War bonds, bought by choice', from: 'Savers, to be paid back', pull: 0.7 },
          { name: 'News', year: '1914', took: 'Censorship under DORA', from: 'The press' }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'Total war defined: civilians, industry, government',
          'Britain: volunteers until 1916, then conscription',
          'Shell shortage, 1915: Ministry of Munitions',
          'Almost a million women in munitions by 1918',
          'Rationing; the blockade starved Germany',
          'DORA, 8 August 1914: censorship, takeovers'
        ],
        land: [
          'A long war of attrition needed more of everything: soldiers, shells, food, money. So governments did what no government had done on this scale. That is total war: a war in which civilians, industry and the government itself are all mobilized, organized and put to work for the war. It is the first Key Concept\'s first sentence.',
          'Read the levers. Most of the powers already drafted young men; Britain relied on volunteers until early 1916, then began conscription. In 1915 Britain ran short of shells, and the government set up a Ministry of Munitions to run the factories that made them; by 1918 almost a million British women worked making munitions. Governments took over railways, set prices and rationed food (Britain\'s general rationing came in 1918). Governments borrowed from their own people by selling war bonds. That is why the Money lever is only part of the way down: people were urged to buy bonds, not made to, and the government promised to pay the money back.',
          'Four days after Britain entered the war, Parliament passed the Defence of the Realm Act (DORA), which let the government censor the press and take over land and buildings. Britain\'s navy blockaded Germany, cutting off its food imports, and German families went hungry: total war aimed at the enemy\'s home front too.',
          'The levers are Britain\'s; France, Germany and the others pulled the same ones, some harder.'
        ],
        ask: 'Which lever would have touched your family first?',
        listenFor: 'Any lever with its reason: conscription takes a brother or father; rationing reaches every kitchen; factory work changes a mother\'s or sister\'s job.',
        avoid: 'Avoid "women gained the vote because of munitions work." Some did after the war, for many reasons; that is not this topic\'s claim.'
      }
    },
    {
      phase: 'munitions', kind: 'cine-lower', eyebrow: 'IV · A Whole Society at War · The Factory Floor',
      kc: 'KC-6.2.IV.A.i', title: 'The factory was a front too.',
      footer: 'A long war was won or lost by **output** as much as by battles.',
      template: {
        beats: [
          { label: 'May 1915', text: 'Britain runs short of **shells** at the front.' },
          { label: 'June 1915', key: true, text: 'A **Ministry of Munitions** takes charge of making munitions.' },
          { label: 'By 1918', text: 'Almost **a million** British women make munitions.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'An AI reconstruction: a filling factory, 1917',
          'The shell shortage of 1915',
          'The government directed the factories',
          'Women in jobs closed to them before the war',
          'Dangerous work: poisonous chemicals, explosions'
        ],
        land: [
          'The picture is an AI reconstruction, labeled on the slide: women in overalls and caps at work in a British munitions factory in 1917, filling shell cases at long benches. The cases in the picture look like brass; real shell bodies filled with explosive were steel, so treat the details as the artist\'s, not as evidence. It is a scene, not evidence.',
          'In May 1915 British newspapers reported that the army had run short of shells. The government responded by creating a Ministry of Munitions, which directed the factories that made shells and other weapons, built new ones and set wages. By 1918 almost a million British women worked making munitions, many in jobs closed to women before the war.',
          'The work was dangerous. The chemicals turned some workers\' skin yellow, and explosions in munitions factories killed workers. A factory was a front too: a war of attrition was won or lost by what the home front could make.'
        ],
        ask: 'Why would a government take charge of factories it did not own?',
        listenFor: 'Because a long war needed more shells than private factories were making, and the government needed to decide what was made, where and how fast.'
      }
    },
    {
      phase: 'strategies', kind: 'ledger', eyebrow: 'V · Propaganda, Art, Media and Nationalism',
      kc: 'KC-6.2.IV.A.i', title: 'Four strategies to mobilize minds.',
      footer: 'Ask of each one: **who made it**, and **what did it want people to do**?',
      template: {
        rows: [
          { name: 'Nationalism', tool: 'The **sacred union**, **1914**', result: 'party quarrels paused for the war' },
          { name: 'Propaganda', tool: 'Posters, **secret writers**', result: 'why to fight, whom to hate' },
          { name: 'Media', tool: 'Censored news; the **Somme film**', result: 'the war the government chose' },
          { name: 'Art', tool: 'Official **war artists**, **1916**', result: 'the war in paint, for the nation' }
        ],
        payoffLabel: 'Every one',
        payoff: 'Mobilized the population for war'
      },
      notes: {
        minutes: 2,
        keys: [
          'The Key Concept\'s four strategies, one row each',
          'Intensified nationalism: union sacrée, Burgfrieden',
          'Wellington House: Doyle, Hardy, Wells, published in secret',
          'No public radio in 1914 to 1918',
          'The subject is the government'
        ],
        land: [
          'A government could draft a man; it still needed millions of people to keep working, buying bonds, eating less and sending their sons. So governments used the strategies the Key Concept names.',
          'Intensified nationalism: on 4 August 1914 France\'s leaders called for a "sacred union" (union sacrée), and Germany\'s parties agreed to a party truce (Burgfrieden): the quarrels of politics would stop until victory. The nationalism of 7.2 kept going, made stronger by the government. That is the continuity inside the Key Concept.',
          'Political propaganda: posters, pamphlets, speeches and stories of the enemy\'s crimes. In September 1914 Britain\'s government secretly asked famous writers, among them Arthur Conan Doyle, Thomas Hardy and H. G. Wells, to write for the cause, and published their work through ordinary publishers so that readers would not know the government was behind it (the office was Wellington House). Media: newspapers printed what the censors allowed, and governments made films. There was no public radio broadcasting yet. Art: governments paid artists to paint the war; Britain sent official war artists to the front from 1916.'
        ],
        ask: 'For any one row: who made it, and what did it want people to do?',
        listenFor: 'The government, to get people to enlist, work, buy bonds, accept rationing, hate the enemy or keep going.',
        avoid: 'Avoid "radio broadcasts." Public broadcasting began in the 1920s.'
      }
    },
    {
      phase: 'posters', kind: 'frame-pair', eyebrow: 'V · Propaganda · Two Posters',
      kc: 'KC-6.2.IV.A.i', title: 'Two posters, one job.',
      template: {
        panels: [
          { tag: 'Britain, 1914 · before conscription', text: '"Britons: [Lord Kitchener] **Wants You**."' },
          { tag: 'United States, 1917 · after it joined the war', text: '"I Want You for **U.S. Army**."' }
        ],
        rows: [
          { label: 'Asks', text: 'Each asks the viewer to **enlist**, face to face, with a pointing finger.' },
          { label: 'Printed', text: 'By permission of the magazine **London Opinion**, **1914**; **U.S. Army** recruiting, **1917**.' }
        ],
        provesLabel: 'So what',
        proves: 'Recruiting posters, official and private, worked to **mobilize** men to fight.'
      },
      notes: {
        minutes: 2,
        keys: [
          'Two real posters, each named by its own words',
          'Britain 1914: volunteers, before conscription',
          'The US 1917: after it entered the war',
          '"Your Country Needs You" is another version',
          'Propaganda + art: the KC\'s strategies at work'
        ],
        land: [
          'Both pictures are real posters. On the left, Britain\'s "Britons: [Lord Kitchener] Wants You", 1914 (the poster shows Kitchener\'s face where his name would go, so the course puts the name in brackets), printed by permission of the magazine London Opinion from Alfred Leete\'s cover design; its footer says so. It was not one of the government\'s numbered recruiting posters, but it was made while Britain had no conscription (until 1916), when the army had to persuade men to volunteer. The words "Your Country Needs You" belong to a different version; name each poster by its own words.',
          'On the right, James Montgomery Flagg\'s "I Want You for U.S. Army", 1917, made after the United States entered the war. Do not put it in 1914.',
          'Both use the same move: a famous figure looking out and pointing at the viewer. Both are propaganda and art at once, made to mobilize men: the American one by the U.S. Army itself, the British one by a private printer from a magazine cover.'
        ],
        ask: 'What does each poster ask the viewer to do, and how does it try to make him do it?',
        listenFor: 'Enlist. It makes the request personal: the eyes and finger point at you, and a national figure (Kitchener, Uncle Sam) asks you by name of the nation.'
      }
    },
    {
      phase: 'cinema', kind: 'cine-lower', eyebrow: 'V · Media · The Somme Film',
      kc: 'KC-6.2.IV.A.i', title: 'An official film, seen by millions.',
      footer: 'Some of its scenes were **staged**. It was the government\'s picture of the war.',
      template: {
        beats: [
          { label: 'July 1916', text: 'Two official cameramen film the British army at the **Somme**.' },
          { label: 'August 1916', key: true, text: '**The Battle of the Somme** opens in cinemas across Britain.' },
          { label: 'Six weeks', text: 'About **20 million** tickets sold, by one estimate.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'An AI reconstruction: a cinema, 1916',
          'The Battle of the Somme film, August 1916',
          'About 20 million viewers in six weeks (an estimate)',
          'Some scenes staged; it also showed dead and wounded',
          'Media as a government strategy'
        ],
        land: [
          'The picture is an AI reconstruction, labeled on the slide: a British cinema audience in 1916 watching a war film, with a pianist beside the screen, since films were silent. It is a scene, not evidence.',
          'In August 1916 Britain\'s official film The Battle of the Somme, shot by two cameramen with the army, opened in cinemas across Britain. By one estimate it sold about 20 million tickets in its first six weeks. Some of its scenes were staged behind the lines.',
          'It is media as a government strategy: the government decided what the people at home would see of the war. Surprisingly, it showed British dead and wounded too; audiences came to see where their sons and brothers were.'
        ],
        ask: 'Why would a government show its own people a film of a battle where so many of its soldiers died?',
        listenFor: 'To bring the people at home closer to the soldiers, to make them proud, to keep them supporting the war, and to control the picture they saw.'
      }
    },
    {
      phase: 'bryce', kind: 'evidence-xray', eyebrow: 'V · Propaganda · Identify the Evidence',
      kc: 'KC-6.2.IV.A.i', title: 'What evidence did the report use?',
      template: {
        source: { kind: 'Government report', date: 'May 1915', title: 'The Bryce Report', by: 'A British government committee led by Viscount Bryce' },
        claimQuoted: true,
        claim: '... deliberate and systematically organised massacres of the civil population ...',
        pulls: [
          { kind: 'Witness statements', quoted: true, text: 'More than 1,200 depositions ...', from: 'Belgian witnesses and British soldiers' },
          { kind: 'How they were taken', quoted: true, text: '... had no authority to administer an oath ...', from: 'The lawyers who took them down' },
          { kind: 'Names left out', text: 'The witnesses\' names were not printed.', from: 'The committee' },
          { kind: 'Captured diaries', quoted: true, text: '... diaries taken from the German dead.', from: 'German soldiers killed in the fighting' }
        ],
        limit: 'Statements no one swore to, from people readers could not name, could not be checked by readers.'
      },
      notes: {
        minutes: 3,
        keys: [
          'Model 3.B: claim, then evidence by kind and origin',
          'The claim is quoted from the report',
          '1,200+ depositions; no oath; names left out; diaries',
          'Translated and spread around the world',
          'Historians: about 6,500 civilians killed in 1914',
          'Some of its worst stories could not be confirmed'
        ],
        land: [
          'This is the skill, 3.B: identify the evidence a source uses to support its argument. Propaganda argues, and an argument uses evidence. In May 1915 a committee appointed by Britain\'s government and led by Viscount Bryce published a report on what the German army had done in Belgium in 1914.',
          'Model it in two moves. First the claim, in the report\'s own words: that the German army carried out "deliberate and systematically organised massacres of the civil population." Then the evidence, each piece named by kind and by where it came from: "more than 1,200 depositions" (written statements) from Belgian witnesses and British soldiers; taken down by lawyers who, the report says, "had no authority to administer an oath"; with the witnesses\' names left out; and "a number of diaries taken from the German dead."',
          'The report was translated and spread around the world, the United States included. Historians later found that the German army really did kill about 6,500 Belgian and French civilians in 1914 (John Horne and Alan Kramer, German Atrocities, 1914, 2001), but that some of the report\'s worst stories could not be confirmed. Do not repeat those stories in class.',
          'The point for students: identifying the evidence shows both why the report persuaded people (a thousand witnesses, a famous historian\'s name) and why it needed checking (no oath, no names). Judging the source is a different skill; here we name the evidence.'
        ],
        ask: 'Name two pieces of evidence the report used, and where each came from.',
        listenFor: 'Depositions from Belgian witnesses and British soldiers; diaries taken from dead German soldiers. Strong answers add that the statements were not sworn and the names were left out.',
        ap: '3.B: name the claim, then each piece of evidence by kind and source. First & 10 question 03 asks exactly this.',
        avoid: 'Avoid "it was all lies" and "it was all true." Both are wrong, and neither is the skill.'
      }
    },
    {
      phase: 'colonies', kind: 'asked-promised', eyebrow: 'VI · Mobilizing the Colonies',
      kc: 'KC-6.2.IV.A.i', title: 'What the empires asked, and what they promised.',
      template: {
        columns: { promised: 'What was offered', after: 'Kept?' },
        openLabel: '7.5 and Unit 8',
        rows: [
          { place: 'India', who: 'British Empire', asked: 'About **1.4 million** served; about a million overseas', how: ['pay', 'quota', 'nation'], promised: '1917: "gradual" **self-government**', key: true },
          { place: 'French West Africa', who: 'French Empire', asked: 'About **200,000** soldiers; about 134,000 in Europe', how: ['force', 'quota', 'promise'], promised: '1918: better treatment; citizenship for some' },
          { place: 'China', who: 'Not a colony', asked: 'About **140,000** workers behind the lines in France', how: ['pay'], promised: 'Wages, under contract', after: 'A contract, not a promise' },
          { place: 'East Africa', who: 'British Empire', asked: 'Hundreds of thousands of carriers; **tens of thousands** died', how: ['force', 'pay'], promised: 'Wages, though most were taken by force', after: 'Much pay went unclaimed' }
        ],
        note: 'Whether the promises were kept is the story of **Topic 7.5** and **Unit 8**.'
      },
      notes: {
        minutes: 3,
        keys: [
          '"Both in the home countries and the colonies"',
          'India: about 1.4 million served in all',
          'French West Africa: the tirailleurs sénégalais',
          'Diagne\'s 1918 drive: promises',
          'China\'s workers: not a colony',
          'Pay, quotas, force, promises, nationalism'
        ],
        land: [
          'The Key Concept says governments mobilized populations "both in the home countries and the colonies." The great powers were empires (7.2), and they used their colonies\' people as soldiers and workers.',
          'India sent about a million soldiers and non-combatants overseas, to France, East Africa, Gallipoli, Egypt and Mesopotamia; in all, about 1.4 million Indians served. France recruited about 200,000 soldiers from French West Africa, the tirailleurs sénégalais, about 134,000 of whom fought in Europe, and many thousands more from Indochina and North Africa. Britain and France brought about 140,000 workers from China, which was not a colony, to work behind the lines in France.',
          'Read the "how" column. Some soldiers volunteered for pay; many were taken by chiefs and officials who had quotas to fill. Governments also used promises: in 1918 France sent Blaise Diagne, the first Black African elected to France\'s Chamber of Deputies, to recruit in West Africa, and tens of thousands joined in a few months on promises of better treatment for soldiers and their families, and French citizenship for some decorated veterans. In August 1917 Britain announced "the gradual development of self-governing institutions" in India.',
          'The last column stays open: whether the promises were kept is 7.5\'s story, and Unit 8\'s.'
        ],
        ask: 'Which way of getting people to serve surprises you most, and why would an empire need more than one?',
        listenFor: 'Any one with a reason. Empires needed more than one because pay and persuasion did not bring enough men, so they added quotas, force and promises.'
      }
    },
    {
      phase: 'carriers', kind: 'cine-lower', eyebrow: 'VI · Mobilizing the Colonies · East Africa',
      kc: 'KC-6.2.IV.A.i', title: 'In East Africa, the war was carried on heads.',
      footer: 'Most of the carriers who died were killed by **disease, hunger and overwork**, not by fighting.',
      template: {
        beats: [
          { label: 'The war', text: 'Britain fights to take **German East Africa**, 1914 to 1918.' },
          { label: 'No roads', text: 'Supplies go on foot: **carriers** bear the loads.' },
          { label: 'The cost', key: true, text: '**Tens of thousands** of carriers in British service die.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'An AI reconstruction: carriers, 1917',
          'Few roads and railways; animals died of disease',
          'Hundreds of thousands of men, many taken by force',
          'Tens of thousands dead in British service',
          'The empire\'s labor, mobilized'
        ],
        land: [
          'The picture is an AI reconstruction, labeled on the slide: a line of African carriers with loads on their heads, walking through the East African bush in 1917. It is a scene, not evidence.',
          'In East Africa, Britain and its allies fought from 1914 to 1918 to take Germany\'s colony. There were few roads or railways, and tsetse flies killed horses and oxen, so supplies moved on human heads. Hundreds of thousands of African men were made to carry them, many taken by chiefs and officials under orders.',
          'Tens of thousands of the carriers in British service died, most from disease, hunger and overwork. Counts made after the war said 40,000 to 50,000; the older figure of about 95,000 to 100,000 came from counting deserters and the missing as dead, and a 2025 study (Hay and Burke) puts the East Africans who died in British service at about 88,000, most of them carriers. It is the Key Concept\'s "the colonies" at its hardest: mobilized not as soldiers but as labor, and mostly by force.'
        ],
        ask: 'Why did so many carriers die when most were never in a battle?',
        listenFor: 'Disease, too little food, heavy loads over long distances, and no choice about going.'
      }
    },
    {
      phase: 'gandhi', kind: 'cine-quote', eyebrow: 'VI · Mobilizing the Colonies · Gandhi\'s Letter',
      kc: 'KC-6.2.IV.A.i', title: 'Serve the empire now, win self-rule later?',
      template: {
        side: 'right',
        quote: 'We must perceive that, if we serve to save the Empire, we have in that very act secured Home Rule. Whilst, therefore, it is clear to me that we should give to the Empire every available man for its defence ...',
        who: 'Mohandas Gandhi, letter to the Viceroy of India',
        when: 'April 1918',
        question: 'What does Gandhi **argue**, and what **reason** does he give?'
      },
      notes: {
        minutes: 2,
        keys: [
          'Real photograph: Indian cyclists on the Somme, 1916',
          'Gandhi recruited for the British army in 1918',
          'His reason: service now, Home Rule later',
          'Colonial nationalism used to mobilize for an empire',
          '"Hardly one or two" came forward at first',
          'The Skill Builder asks for his evidence'
        ],
        land: [
          'The picture behind the words is a real photograph: Indian cyclist troops at a crossroads on the Fricourt to Mametz road, on the Somme, July 1916, taken by John Warwick Brooke. It shows that Indian soldiers were in France; it is not about Gandhi.',
          'In April 1918, after a war conference called by the Viceroy of India, Mohandas Gandhi wrote to the Viceroy, Britain\'s ruler of India. Read the words aloud: Indians should give the empire "every available man for its defence," because "if we serve to save the Empire, we have in that very act secured Home Rule."',
          'This surprises students, and it should. Gandhi went from village to village asking men to enlist; "hardly one or two," he wrote later in his autobiography, would come forward at first. It shows colonial nationalism used to mobilize for an empire, in hope of self-rule. Do not judge it here; 7.5 and Unit 8 carry what came after.',
          'This is the Skill Builder\'s source. Today, name his first claim (soldiers) and its reason together. The Skill Builder gives students the rest of the letter and asks them to identify the evidence for his second claim, that India should give no more money.'
        ],
        ask: 'What does Gandhi argue, and what reason does he give for it?',
        listenFor: 'That Indians should serve in Britain\'s army, because serving to save the empire would win India Home Rule (self-government).'
      }
    },
    {
      retelling: true, phase: 'retell', kind: 'rewired', eyebrow: 'VII · What Changed, and What Kept Going · Retell It',
      kc: 'KC-6.2.IV.A.i', title: 'Armies at war, then whole societies.',
      footer: 'A short war froze. New weapons multiplied the dead. **Whole societies, and their colonies, were made to fight.**',
      template: {
        core: 'The state',
        before: { label: 'A war before 1914', wires: [{ name: 'Army', how: 'soldiers' }, { name: 'Treasury', how: 'taxes' }, { name: 'Navy', how: 'ships' }] },
        after: { label: 'The first total war', date: '1914 to 1918', wires: [
          { name: 'Soldiers', how: 'conscription' },
          { name: 'Factories', how: 'munitions' },
          { name: 'Workers', how: 'women\'s work' },
          { name: 'Food', how: 'rationing' },
          { name: 'Money', how: 'war bonds' },
          { name: 'News', how: 'censorship' },
          { name: 'Minds', how: 'propaganda, art' },
          { name: 'Colonies', how: 'soldiers, workers' }
        ] },
        kept: ['Empire', 'Nationalism', 'Soldiers on foot', 'Horses'],
        cost: { value: '9 million', label: 'soldiers killed, about 21 million wounded' }
      },
      notes: {
        minutes: 5,
        keys: [
          'Show it, hide it, redraw from memory',
          'Left: what a state reached before 1914',
          'Right: what it reached in total war',
          'The kept line is the continuity',
          'The cost stamp is KC-6.1.III.C.i',
          'Correct the myths from this slide'
        ],
        land: [
          'This is the slide the lesson drives toward. Show it, then hide it and have students redraw both diagrams from memory: the state wired to its army, treasury and navy before 1914, and wired to soldiers, factories, workers, food, money, news, minds and colonies in the first total war.',
          'The right-hand diagram is the first Key Concept: the government\'s methods (learning objective C) and its four strategies (the "minds" wire), at home and in the colonies. The cost stamp is the second Key Concept. The kept line is the reasoning process: empire and nationalism kept going, stronger than before, and so did much of the old way of fighting.',
          'Myths, corrected from this slide. "The machine gun froze the front": the whole defensive system did, and artillery did most of the killing. "The generals never changed anything": each new weapon was an attempt, and the front moved in 1918. "It was a European war": read the Colonies wire. "Propaganda was all lies": some true, some exaggerated, some false; the skill is to identify the evidence. "Radio spread it": there was no public broadcasting yet.'
        ],
        ask: 'Which wire changed people\'s lives most, and what kept going?',
        listenFor: 'Any wire defended with evidence (conscription, rationing, munitions work, colonial recruiting), and one continuity (empire, nationalism, soldiers on foot, horses).'
      }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Work Time · Modules 05, 06, 07, 10',
      title: 'Now you do the history.',
      footer: 'In this order. Checkpoint 2 not finished in class? It is homework.',
      template: {
        modules: [
          { code: 'Module 05', name: 'Skill Builder', note: 'Identify the evidence in Gandhi\'s letter.', url: '../unit-7/lesson-7-3-conducting-wwi.html#modules' },
          { code: 'Module 06', name: 'Checkpoint 1', note: 'On your own, no coach.', url: '../unit-7/lesson-7-3-conducting-wwi.html#modules' },
          { code: 'Module 07', name: 'Evidence Lab', note: 'Photographs, posters, a painting and a report, 1914 to 1919.', url: '../unit-7/lesson-7-3-conducting-wwi.html#modules' },
          { code: 'Module 10', name: 'Checkpoint 2', note: 'Draft, work with Socrates, revise.', url: '../unit-7/lesson-7-3-conducting-wwi.html#modules' }
        ]
      },
      notes: {
        minutes: 29,
        keys: [
          'All four required today, in order',
          'Skill Builder: identify the evidence (3.B)',
          'Checkpoint 1: no coach',
          'Evidence Lab: real objects only',
          'Checkpoint 2 unfinished = homework',
          'Early finishers: Primary Source or BeInTheRoom'
        ],
        land: [
          'Modules 05, 06, 07 and 10 are required today, with the First & 10 (the build\'s call, story draft decision 2). Each button opens the lesson page.',
          'The Skill Builder (Module 05) teaches 3.B and asks students to identify the evidence Gandhi uses in his April 1918 letter to support his second claim, that India should give no more money; the slide modeled only his first claim, about soldiers.',
          'Checkpoint 1 (Module 06), with no coach, checks the technology Key Concept: how new weapons raised casualties, with the mechanism. Give feedback in the room.',
          'The Evidence Lab (Module 07) holds no AI pictures: real photographs, posters, a painting and the words of a report, each captioned for what it is.',
          'Checkpoint 2 (Module 10) asks for the whole Continuity and Change argument: how the war changed the way governments fought, at home and in the colonies, and what kept going. Socrates is told the skill is Continuity and Change. The revised answer in the box is what goes to Canvas.',
          'Early finishers, optional: the Primary Source (Module 08), Wilfred Owen\'s "Dulce et Decorum Est", which argues against the propaganda, or the BeInTheRoom, The Ministry of Information.'
        ],
        ask: 'Does your answer name a change and a continuity, each with specific evidence?',
        listenFor: 'Skill Builder: the evidence Gandhi gives for his money claim, quoted, with where it comes from (his own contact with the farmers). Checkpoint 1: a weapon, the mechanism and the casualties. Checkpoint 2: total war at home and in the colonies, a strategy named, and what kept going.'
      }
    },
    {
      phase: 'close', kind: 'frame-subtitle',
      kc: 'Unit 7: Learning Objective C',
      title: 'A short war froze. New weapons multiplied the dead. Whole societies, and their colonies, were made to fight.',
      subtitle: 'Next: governments learned in the war how to run a whole economy. After the crash of 1929, how would they use that power?',
      notes: {
        minutes: 2,
        keys: [
          'An AI reconstruction: a cemetery being laid out, 1919',
          'Wooden crosses, before the stone headstones',
          'The cost of the change',
          'Armistice: 11 November 1918',
          'Hand off to 7.4'
        ],
        land: [
          'The picture is an AI reconstruction, labeled on the slide: a war cemetery in northern France in 1919, being laid out in rows of temporary wooden crosses by laborers and soldiers, before the stone headstones that replaced them in the 1920s. It is a scene, not evidence.',
          'The war ended with the armistice of 11 November 1918. This sentence answers learning objective C: governments fought the first total war by mobilizing whole societies and their colonies, with propaganda, art, media and nationalism, while new weapons multiplied the dead. War changed from a contest of armies to a contest of whole societies; empire and nationalism kept going.',
          'Leave the 7.4 question open: governments learned in the war how to run a whole economy. After the war, and after the crash of 1929, how would they use that power? Do not answer it.'
        ],
        ask: 'What is the one-sentence answer to Topic 7.3?',
        listenFor: 'The powers expected a short war, but new weapons froze the front and multiplied the dead, so governments mobilized everything, at home and in the colonies, with propaganda, art, media and nationalism: the first total war.'
      }
    }
  ]
};
