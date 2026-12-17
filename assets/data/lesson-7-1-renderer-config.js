// lesson-7-1-renderer-config.js
// Topic 7.1, Shifting Power After 1900
// RUNTIME-AUTHORITATIVE: all College Board CED text below is verbatim from the
// AP World History: Modern CED and must not be paraphrased or truncated.
(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  lesson.collegeBoardKeyConcepts = [
    {
      "code": "Unit 7: Learning Objective A",
      "theme": "Learning Objective",
      "text": "Explain how internal and external factors contributed to change in various states after 1900.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2.I",
      "theme": "Governance",
      "text": "The West dominated the global political order at the beginning of the 20th century, but both land-based and maritime empires gave way to new states by the century’s end.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2.I.A",
      "theme": "Governance",
      "text": "The older, land-based Ottoman, Russian, and Qing empires collapsed due to a combination of internal and external factors. These changes in Russia eventually led to communist revolution.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2.II.D",
      "theme": "Governance",
      "text": "States around the world challenged the existing political and social order, including the Mexican Revolution that arose as a result of political crisis.",
      "illustrativeExamples": []
    }
  ];

  lesson.first10 = {
    ...lesson.first10,
    title: 'First & 10: Pressure Inside, Pressure Outside',
    embedUrl: 'first-and-10-topic-7-1-shifting-power-capture.html?v=response-id-fix-v1',
    note: 'Read the First & 10 narrative, answer the three questions, then return to the 7.1 lesson path.'
  };

  lesson.classPresentation = {
    title: 'Class Slides: Pressure Inside, Pressure Outside',
    desc: 'Why the old orders broke between 1911 and 1923: the Qing in China, Díaz in Mexico, the tsars in Russia and the Ottoman sultans, each squeezed by pressure from inside and pressure from outside. New states took their place, and much kept going.',
    url: 'presentation-topic-7-1-student.html'
  };

  lesson.map = {
    ...lesson.map,
    key: [
      { label: 'Who sat on top in 1900', detail: 'Britain, France, Germany, the other industrial powers of Western Europe and the United States held colonies on every inhabited continent. This is KC-6.2.I: in 1900 the West dominated the global political order. By 1900 the United States had also taken the Philippines, Guam and Puerto Rico from Spain, which this map still shows as Spanish. It annexed Hawaii in 1898, and the map already colors Hawaii as American.' },
      { label: 'Four old orders beside them', detail: 'Find Qing China, the Russian Empire, the Ottoman Empire and Mexico. Three were huge land-based empires ruled by dynasties; Mexico was a republic ruled for decades by one man, Porfirio Díaz. All four fell between 1911 and 1923.' },
      { label: 'Where the pressure from outside came from', detail: 'Look at who surrounds each one: foreign powers along China\'s coast, Japan to Russia\'s east, European powers around the Ottoman lands, the United States to Mexico\'s north. Then ask what pressure each faced from inside.' },
      { label: 'What one year cannot show', detail: 'This is a modern map drawn from the borders of 1898. It shows where power sat at the start, not what came next: by 1923 China and Turkey were republics, Russia was a Soviet state, and Britain and France ruled most of the Ottomans\' former Arab lands as mandates.' }
    ]
  };

  lesson.stableImages = {
    map: '../assets/images/commons/world-1898-empires-colonies-territory-8ea39f.png',
    first10: '../assets/images/commons/19170704-riot-on-nevsky-prosp-petrograd-12addc.jpg',
    contentDelivery: '../assets/images/commons/boxer-rebellion-3e23f3.jpg',
    beSurreal: '../assets/images/commons/19170704-riot-on-nevsky-prosp-petrograd-12addc.jpg',
    skill: '../assets/images/commons/world-1898-empires-colonies-territory-8ea39f.png',
    checkpoint1: '../assets/images/commons/kemal-ataturk-portrait-d0bfe1.jpg',
    evidence: '../assets/images/commons/boxer-rebellion-3e23f3.jpg',
    source: '../assets/images/commons/19170704-riot-on-nevsky-prosp-petrograd-12addc.jpg',
    beInTheRoom: '../assets/images/commons/19170704-riot-on-nevsky-prosp-petrograd-12addc.jpg',
    checkpoint2: '../assets/images/commons/emiliano-zapata-1914-1e927e.jpg'
  };

  lesson.beInTheRoom = {
    url: '../beintheroom/unit-7/the-petrograd-order.html',
    desc: 'Join the Petrograd Soviet in March 1917 and decide how soldiers, workers, ministers, and revolutionaries should handle war, land, food, and divided authority.'
  };

  lesson.beSurreal = {
    title: 'BeSurreal: The Revolution That Started in a Bread Line',
    text: 'The revolution that ended three hundred years of Romanov rule did not begin with a battle plan. It began with bread. On 23 February 1917 by Russia\'s old calendar (8 March by ours), International Women\'s Day, women textile workers in Petrograd walked out of their factories to protest bread shortages and freezing queues. Strikes spread across the city, and the soldiers sent to stop the crowds joined them instead. A week later Tsar Nicholas II, who had taken personal command of his army in 1915, gave up the throne.',
    prompt: 'What does it reveal about the condition of the Russian state that a bread line, not an enemy army, set off the revolution that brought it down?'
  };

  lesson.skillBuilder = {
    label: 'Contextualization practice',
    title: 'Put One Fall Inside Its Bigger Story',
    intro: 'Contextualization means placing one event inside the bigger story that explains it. Try it on something ordinary first: a store runs out of bread on one Tuesday. On its own that is just bad luck. Put it inside a bigger story, a snowstorm that closed the highways all week, and now you can explain why it happened then. Historians do the same thing. In class you saw it done for Russia: the tsar\'s troubles were old, but the First World War explains why he fell in 1917 and not in 1905. Now do it yourself for a fall the slides did not model.',
    steps: [
      { label: 'The event', text: 'Name the event exactly: who fell, where and when.' },
      { label: 'The bigger story', text: 'Name the larger process it sits inside, from earlier in the course. Look back at Unit 6: who was pressing on this country from outside, and how?' },
      { label: 'The connection', text: 'Explain how the bigger story made this event more likely, or explains its timing. Use one specific fact, not just a label.' }
    ],
    prompt: 'Choose the fall of the Qing in 1912 or the fall of Díaz in 1911. In two to three sentences, name the event, place it inside a bigger story from Unit 6, and explain how that bigger story helps explain why the fall happened when it did. Harder option: contextualize the Ottoman Empire\'s fall inside the First World War. What did the war do that the debt and the lost wars before 1914 had not done?'
  };

  lesson.checkpoints = [
    {
      title: 'Checkpoint 1: Pressure Inside, Pressure Outside',
      subtitle: 'Checks Learning Target 1 and Success Criteria 1.',
      cardDesc: 'How internal and external factors worked together to bring down one old order.',
      learningTargets: [lesson.learningTargets[0].target],
      successCriteria: [lesson.successCriteria[0].criteria],
      prompt: 'Choose ONE of the three empires: the Qing, the Russian or the Ottoman. Name one pressure from inside the empire and one pressure from outside it, each with a specific fact, and explain how the two worked together to bring the empire down.',
      responseType: 'Checkpoint 1',
      terms: ['internal factor', 'external factor', 'dynasty', 'Boxers', 'New Army', 'Wuchang', 'Bloody Sunday', 'First World War', 'Young Turks', 'Mustafa Kemal'],
      focus: ['Name one pressure from inside AND one from outside.', 'Give each a specific fact: a name, a date, a number.', 'Explain how they worked together: did one make the other worse?']
    },
    {
      title: 'Checkpoint 2: What Changed, What Kept Going',
      subtitle: 'Checks Learning Target 2 and Success Criterion 2 if you choose Russia, or Learning Target 3 and Success Criterion 3 if you choose Mexico.',
      cardDesc: 'A political crisis becomes a revolution in Russia or Mexico: what changed, and what kept going.',
      skill: 'Continuity and Change',
      learningTargets: [lesson.learningTargets[1].target, lesson.learningTargets[2].target],
      successCriteria: [lesson.successCriteria[1].criteria, lesson.successCriteria[2].criteria],
      prompt: 'Choose Russia or Mexico. Explain how a political crisis there turned into a revolution after 1900. Then explain one important thing the revolution changed and one important thing that kept going, with a specific fact for each.',
      responseType: 'Checkpoint 2',
      terms: ['political crisis', 'Provisional Government', 'Bolsheviks', 'communism', 'Peace, Land, and Bread', 'Porfirio Díaz', 'Francisco Madero', 'Zapata', 'Constitution of 1917', 'continuity'],
      focus: ['Name the political crisis: who stopped accepting the government\'s right to rule, and why. In Russia, the crowds and soldiers of February 1917; in Mexico, the stolen election of 1910.', 'Trace how it became a revolution, in order. For Russia, February and then October 1917.', 'Name one change and one continuity, each with a fact.']
    }
  ];


  // ── Module 07, Evidence Lab ───────────────────────────────────────────────
  // One authored pool. Real objects first; a text plate only where the evidence
  // itself is a treaty or a state record with no picture to show.
  lesson.evidenceLab = {
    title: 'Evidence Lab: Build and Test a Claim',
    task: "Work this as an evidence pool, not a worksheet. Choose at least two cards that genuinely fit the claim you want to make, name a specific detail in each, explain the inference you draw from that detail, and say whether your cards corroborate or complicate one another. Reject a card that does not fit rather than forcing it in, and state one limitation of the evidence you kept. Captions identify the object and its provenance. The conclusion is yours.",
    prompt: 'Build a defensible claim about what changed, or what kept going, when the old orders fell after 1900. Use at least two cards from different countries, name the detail in each that supports your claim, and qualify the claim with one limitation.'
  };

  lesson.images = [
    {
      title: 'Empires and colonies of the world, 1898',
      url: '../assets/images/commons/world-1898-empires-colonies-territory-8ea39f.png',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:World_1898_empires_colonies_territory.png',
      caption: 'Reference map of imperial holdings in 1898, meant to show the world just before the Spanish-American War (it already colors Hawaii, annexed that July, as American). A modern reconstruction from historical borders, not a map drawn in 1898.',
      prompt: 'NOTICE which powers hold land on more than one continent. INFER what that tells you about who held power as the century turned. What claim can this map support, and what can a map of one year not show you about what changed next?'
    },
    {
      title: 'The Boxer Rebellion',
      url: '../assets/images/commons/boxer-rebellion-3e23f3.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Boxer_Rebellion.jpg',
      caption: 'A colored print of a battle between Chinese forces and the foreign armies in 1900, probably the fighting at Tianjin. Its artist and the date it was printed are not recorded.',
      prompt: 'NOTICE how the artist shows each side. INFER whose side the print was made for. What does China\'s defeat in 1900, and the indemnity it paid afterward, suggest about Qing authority?'
    },
    {
      title: 'Demonstrators on Nevsky Prospekt, Petrograd, 1917',
      url: '../assets/images/commons/19170704-riot-on-nevsky-prosp-petrograd-12addc.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:19170704_Riot_on_Nevsky_prosp_Petrograd.jpg',
      caption: 'Photograph by Viktor Bulla on Nevsky Prospekt in Petrograd, 4 July 1917 (17 July by our calendar), as a crowd scatters under fire, between the February and October revolutions.',
      prompt: 'NOTICE what the crowd is doing and what the street looks like. INFER what this suggests about who controlled public order in mid-1917. What does a single street photograph not tell you about why the Provisional Government fell?'
    },
    {
      title: 'Emiliano Zapata, 1914',
      url: '../assets/images/commons/emiliano-zapata-1914-1e927e.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Emiliano_Zapata,_1914.jpg',
      caption: 'A posed studio portrait of Emiliano Zapata, said to date from 1914; its Wikimedia Commons page names no archive or photographer. A posed portrait, not a candid record.',
      prompt: 'NOTICE how Zapata is dressed and posed in this studio portrait. INFER what image of him the photograph presents, and say what you cannot know about who chose it. Why does a posed portrait tell us more about how a leader was meant to be seen than about the land reform he fought for?'
    },
    {
      title: 'The Decree on Land, Russia, 1917',
      label: 'Decree · Second All-Russia Congress of Soviets, 26 October (8 November) 1917',
      sourceText: [
        '(1) Landed proprietorship is abolished forthwith without any compensation.',
        '(2) The landed estates ... shall be placed at the disposal of the volost land committees and the uyezd Soviets of Peasants\' Deputies pending the convocation of the Constituent Assembly.'
      ],
      alt: 'A printed plate of the Decree on Land, 1917: (1) Landed proprietorship is abolished forthwith without any compensation. (2) The landed estates ... shall be placed at the disposal of the volost land committees and the uyezd Soviets of Peasants\' Deputies pending the convocation of the Constituent Assembly.',
      caption: 'The first two points of the land decree Lenin read to the Congress of Soviets the day after the Bolsheviks took power, in the English translation published on marxists.org. A volost was a rural district; an uyezd was a county.',
      prompt: 'NOTICE who loses land in point (1) and who decides what happens to it in point (2). INFER what the decree promised peasants. Use or reject this card for a claim about what the revolution changed: what would you need to know about the years after 1917 before calling the promise kept?'
    },
    {
      title: 'The Mexican Constitution of 1917',
      label: 'Constitution · signed 31 January, promulgated 5 February 1917',
      sourceText: [
        'Article 27: The ownership of lands and waters ... is vested originally in the Nation ...',
        '... necessary measures shall be taken to divide large landed estates ...',
        'Article 123: Eight hours shall be the maximum limit of a day\'s work.'
      ],
      alt: 'A printed plate of the Mexican Constitution of 1917: Article 27: The ownership of lands and waters ... is vested originally in the Nation ... necessary measures shall be taken to divide large landed estates ... Article 123: Eight hours shall be the maximum limit of a day\'s work.',
      caption: 'Lines from Articles 27 and 123, in the English translation by H. N. Branch published in The Mexican Review, Washington, D.C., March 1917. An ellipsis marks words left out.',
      prompt: 'NOTICE who comes first in Article 27, the Nation or private owners, and what Article 123 gives workers. INFER which parts of the existing political and social order these lines challenged. What can a constitution not tell you about whether its promises were carried out?'
    }
  ];

})();
