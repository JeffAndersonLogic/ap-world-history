// lesson-7-2-renderer-config.js
// Topic 7.2, Causes of World War I
// RUNTIME-AUTHORITATIVE: all College Board CED text below is verbatim from the
// AP World History: Modern CED and must not be paraphrased or truncated.
(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  lesson.collegeBoardKeyConcepts = [
    {
      "code": "Unit 7: Learning Objective B",
      "theme": "Learning Objective",
      "text": "Explain the causes and consequences of World War I.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2.IV.B.i",
      "theme": "Governance",
      "text": "The causes of World War I included imperialist expansion and competition for resources. In addition, territorial and regional conflicts combined with a flawed alliance system and intense nationalism to escalate the tensions into global conflict.",
      "illustrativeExamples": []
    }
  ];

  lesson.first10 = {
    ...lesson.first10,
    title: 'First & 10: One Murder, a World War',
    embedUrl: 'first-and-10-topic-7-2-causes-wwi-capture.html?v=response-id-fix-v1',
    note: 'Read the First & 10, answer the three questions and rate your confidence, then return to the 7.2 lesson path.'
  };

  lesson.classPresentation = {
    title: 'Class Slides: One Murder, a World War',
    desc: 'Why did one murder in Sarajevo become a world war? Competing for empire built the tension between the great powers. Quarrels over land, a web of promises and fierce national pride escalated it, and in five weeks of summer 1914 a quarrel in the Balkans became a war of empires around the world.',
    url: 'presentation-topic-7-2-student.html'
  };

  lesson.map = {
    ...lesson.map,
    key: [
      { label: 'Triple Alliance', detail: 'Germany and Austria-Hungary, allies since 1879, joined by Italy in 1882. On 6 July 1914 Germany promised to stand by Austria-Hungary and left the decision about Serbia to Vienna (the Blank Check). Italy declared itself neutral in August 1914.' },
      { label: 'Triple Entente', detail: 'France and Russia, allies since 1894, and Britain, which settled its quarrels with France in 1904 and with Russia in 1907 but promised neither of them that it would fight. Russia backed Serbia, and France backed Russia.' },
      { label: 'The Balkans', detail: 'As the Ottoman Empire retreated (Topic 7.1), Serbia and its neighbors took almost all of its European land in the Balkan Wars of 1912 and 1913. Austria-Hungary, Serbia’s neighbor, saw a bigger Serbia as a danger; Russia saw itself as Serbia’s protector.' },
      { label: 'Geographic takeaway', detail: 'Germany sits between France and Russia. Its plan for a war with Russia was to beat France first by marching through neutral Belgium (the small unlabeled country between France and Germany, just south of the Netherlands), which is how a quarrel in the Balkans reached Belgium and brought Britain in on 4 August 1914.' }
    ]
  };

  lesson.stableImages = {
    map: '../assets/images/commons/map-europe-alliances-1914-en-45b938.svg',
    first10: '../assets/images/commons/dc-1914-27-d-sarajevo-ba0790.jpg',
    contentDelivery: '../assets/images/commons/map-europe-alliances-1914-en-45b938.svg',
    beSurreal: '../assets/images/commons/dc-1914-27-d-sarajevo-ba0790.jpg',
    skill: '../assets/images/commons/world-1898-empires-colonies-territory-8ea39f.png',
    checkpoint1: '../assets/images/commons/punch-rhodes-colossus-8330fa.png',
    evidence: '../assets/images/commons/punch-rhodes-colossus-8330fa.png',
    source: '../assets/images/commons/map-europe-alliances-1914-en-45b938.svg',
    beInTheRoom: '../assets/images/commons/dc-1914-27-d-sarajevo-ba0790.jpg',
    checkpoint2: '../assets/images/commons/map-europe-alliances-1914-en-45b938.svg'
  };

  lesson.beInTheRoom = {
    url: '../beintheroom/unit-7/the-july-crisis-telegram.html',
    desc: 'Enter the July Crisis of 1914 and decide, telegram by telegram, how Vienna, Berlin, St. Petersburg, and London can look strong enough to be taken seriously without starting a war across Europe.'
  };

  lesson.beSurreal = {
    title: 'BeSurreal: The Wrong Turn in Sarajevo',
    text: 'The murder that started a world war almost did not happen. On the morning of 28 June 1914 one of the young conspirators threw a bomb at Archduke Franz Ferdinand’s open car. It missed him and wounded people in the car behind. The visit went on. After a reception at the town hall, the Archduke decided to visit the wounded in the hospital. On the way, his car turned into a side street, someone shouted that it was the wrong way, and the driver stopped to back up. The car had stopped a few steps from Gavrilo Princip, a nineteen-year-old who had stayed in the crowd. He fired twice, and the Archduke and his wife Sophie were killed.',
    prompt: 'If the murder depended on a wrong turn, does that mean the war was an accident? Use what you know about the tension between the great powers before 1914 to explain why a war might have come anyway, or why it might not.'
  };

  lesson.skillBuilder = {
    label: 'Developments and processes practice',
    title: 'Explain the Escalation, Step by Step',
    intro: 'Explaining a process means saying what happened at each step, who decided it, and why that step led to the next one. Try it on something ordinary first: one student shoves another in the hallway, a friend jumps in, then a friend of the other one, and soon it is a fight of ten. To explain it you name each step, who chose to join, and why. Historians do the same thing with July 1914. In class you followed the telegrams. Now explain the process yourself, and at each step name which of the four causes is at work: competition for empire, quarrels over land, a web of promises, or pride in the nation.',
    steps: [
      { label: 'The step', text: 'Say what happened and when: one dated event from the five weeks, 28 June to 4 August 1914.' },
      { label: 'The decision', text: 'Name who decided it. A government, a leader or a general staff made a choice; say what they chose.' },
      { label: 'The cause at work', text: 'Name which of the four causes this step shows, and explain how it led to the next step.' }
    ],
    prompt: 'Explain how the war between Austria-Hungary and Serbia became a war of every great power in Europe but Italy. Use at least three steps, in order, and for each step name the decision and the cause at work. Harder option: explain the next part of the process, how a war that began in Europe was being fought in Africa and the Pacific by the end of 1914.'
  };

  lesson.checkpoints = [
    {
      title: 'Checkpoint 1: Competing for Empire',
      subtitle: 'Checks Learning Target 1 and Success Criteria 1.',
      cardDesc: 'Imperialist expansion and competition for resources: why the great powers saw each other as rivals.',
      learningTargets: [lesson.learningTargets[0].target],
      successCriteria: [lesson.successCriteria[0].criteria],
      prompt: 'Explain how imperialist expansion and competition for resources raised tensions among the great powers before 1914. Use at least two specific examples, such as the claiming of Africa, the Moroccan crises of 1905 and 1911, or the naval race between Britain and Germany, and explain how each one made the powers see each other as rivals.',
      responseType: 'Checkpoint 1',
      terms: ['imperialist expansion', 'competition for resources', 'raw materials', 'markets', 'colonies', 'Morocco', 'Agadir', 'naval race', 'Dreadnought', 'rival'],
      focus: ['Use at least two specific examples of competition for empire.', 'Name the great powers involved in each example.', 'Explain how each example made the powers rivals, not just what happened.']
    },
    {
      title: 'Checkpoint 2: From One Murder to a World War',
      subtitle: 'Checks Learning Targets 2 and 3 and Success Criteria 2 and 3.',
      cardDesc: 'Quarrels over land, the flawed alliance system and intense nationalism: how the tension became a world war.',
      learningTargets: [lesson.learningTargets[1].target, lesson.learningTargets[2].target],
      successCriteria: [lesson.successCriteria[1].criteria, lesson.successCriteria[2].criteria],
      prompt: 'Explain how the murder of Archduke Franz Ferdinand became a world war. Your answer must show how territorial and regional conflicts, the flawed alliance system and intense nationalism combined to escalate the crisis, as the Key Concept says, and must name at least one decision a leader made.',
      responseType: 'Checkpoint 2',
      terms: ['Balkans', 'Balkan Wars', 'Bosnia', 'Franz Ferdinand', 'Gavrilo Princip', 'Blank Check', 'ultimatum', 'mobilization', 'Triple Alliance', 'Triple Entente', 'Belgium', 'nationalism'],
      focus: ['Trace the steps in order, from 28 June to 4 August 1914.', 'Show where each of the three escalating causes pushed the crisis forward.', 'Show that the alliances did not act by themselves: name a decision and who made it.']
    }
  ];


  // ── Module 07, Evidence Lab ───────────────────────────────────────────────
  lesson.evidenceLab = {
    title: 'Evidence Lab: Build and Test a Claim',
    task: "Work this as an evidence pool, not a worksheet. Choose at least two cards that genuinely fit the claim you want to make, name a specific detail in each, explain the inference you draw from that detail, and say whether your cards corroborate or complicate one another. Reject a card that does not fit rather than forcing it in, and state one limitation of the evidence you kept. Captions identify the object and its provenance. The conclusion is yours.",
    prompt: 'Build a causal explanation of the First World War. Use one card for the tension before 1914 and one for the escalation of 1914, and explain how the first helps explain the second. Then say what your cards cannot show.'
  };

  lesson.images = [
    {
      title: 'European alliances, 1914',
      url: '../assets/images/commons/map-europe-alliances-1914-en-45b938.svg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Map_Europe_alliances_1914-en.svg',
      caption: 'A modern historical map of Europe in 1914, showing the Triple Alliance, the Triple Entente, and Serbia and Montenegro marked as Slavic allies of Russia; the other countries are left uncolored. Drawn for Wikimedia Commons, CC BY-SA 2.5; not a document from the period.',
      prompt: 'NOTICE where Germany sits between its two rivals, and which group Italy is colored as. INFER what Germany\'s position meant for any war with Russia. Then remember what Italy actually did in August 1914: what does that tell you about what a map of alliances can and cannot predict?'
    },
    {
      title: 'The Rhodes Colossus',
      url: '../assets/images/commons/punch-rhodes-colossus-8330fa.png',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Punch_Rhodes_Colossus.png',
      caption: 'Cartoon published in the British magazine Punch, 1892, showing Cecil Rhodes astride Africa. A commentary made for a British readership, not a neutral record.',
      prompt: 'NOTICE what the cartoonist has exaggerated and what is left out of the frame. INFER what British readers were expected to find admirable about claiming a whole continent. How does this help explain why, by 1914, the great powers saw each other\'s colonies as a threat, and what can a cartoon not measure?'
    },
    {
      title: 'The assassination at Sarajevo',
      url: '../assets/images/commons/dc-1914-27-d-sarajevo-ba0790.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:DC-1914-27-d-Sarajevo.jpg',
      caption: 'Achille Beltrame\'s illustration of the murder of Archduke Franz Ferdinand and his wife Sophie, 28 June 1914, on the front page of the Italian weekly La Domenica del Corriere, dated 5 to 12 July 1914. An artist imagined the scene for a mass audience; it is not a photograph.',
      prompt: 'NOTICE how the artist has staged the moment and who is at the center of it. INFER why an Italian weekly put this murder on its cover within days. What can this card explain that the alliance map cannot, and why is it not enough, on its own, to explain a world war?'
    },
    {
      title: 'The Balkans after the Balkan Wars, about 1914',
      url: '../assets/images/commons/pre-world-war-i-map-of-the-balkan-peninsula-showing-the-borders-after-826663.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pre-World_War_I_map_of_the_Balkan_peninsula_showing_the_borders_after_the_treaty_of_Treaty_of_Bucharest_in_1913.jpg',
      caption: 'Les Balkans, a Belgian wall map (second edition, Perin, Brussels, about 1914) showing the borders set by the Treaty of Bucharest in 1913. The names are in French: Serbie is Serbia, Bulgarie Bulgaria, Roumanie Romania, Grèce Greece, Albanie Albania, Turquie the Ottoman Empire. Public domain.',
      prompt: 'NOTICE how little land in Europe the Ottoman Empire (Turquie) still holds, and how far south Serbia (Serbie) now reaches. INFER why a bigger Serbia alarmed Austria-Hungary, its neighbor to the north and west. What does this map show about the regional conflict that a map of the alliances leaves out?'
    },
    {
      title: 'Der Stänker (The Troublemaker), 1914',
      url: '../assets/images/commons/kladderadatsch-1914-der-stanker-e4941e.png',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kladderadatsch_1914_Der_St%C3%A4nker.png',
      caption: 'A five-panel caricature by Willibald Krain in the Berlin satirical weekly Kladderadatsch, 9 August 1914, drawn for German readers in the first week of the war. The captions, translated from the German: panels 1 and 2, "The neighbors (every five minutes): This really cannot go on any longer!"; panel 3, "Austria: Pull the knife out at once!"; panel 4, "(The Russian suddenly turns out the light)"; panel 5, "Everyone shouts at once, full of misunderstanding: Out with the knife! At the noise a new guest comes running." German readers would have recognized the small troublemaker as Serbia. A cartoon takes a side; it is not a record of what happened.',
      prompt: 'NOTICE what the small troublemaker (Serbia) does at the table, what happens to the Austrian soldier, and what the Russian does in panel 4. INFER what German readers in August 1914 were meant to believe about who started the war and who made it spread. What can a cartoon like this show about nationalism, and what can it not show about the decisions made in July?'
    },
    {
      title: 'France orders general mobilization, 1 August 1914',
      url: '../assets/images/commons/ordre-de-mobilisation-generale-affiche-imprimerie-nationale-1er-aout-1-ed58c5.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ordre_de_mobilisation_g%C3%A9n%C3%A9rale._Affiche._Imprimerie_nationale._%281er_ao%C3%BBt_1914%29._%2812085204525%29.jpg',
      caption: 'Poster ordering the general mobilization of the French army and navy, posted across France on 1 August 1914. The printer\'s line at the bottom reads 1904; the date was written in by hand: "Le premier jour de la mobilisation est le dimanche deux août 1914" ("The first day of mobilization is Sunday, 2 August 1914"). Scan by the BDIC (now La contemporaine), Nanterre, via Wikimedia Commons, CC BY 2.0.',
      prompt: 'NOTICE which words were printed and which were written in by hand, and who the order calls up (find TOUS LES HOMMES, "all men", and TROUPES COLONIALES, "colonial troops"). INFER what a poster printed years ahead, with only the date left blank, tells you about how ready the great powers were for war. Which step of the five weeks is this, and what did Germany do the same day?'
    }
  ];

})();
