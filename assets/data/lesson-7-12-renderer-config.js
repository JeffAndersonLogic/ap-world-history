(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  // Combined lesson: Topics 7.1 and 7.2 (docs/claude/combined-lessons.md).
  // Modules reuse the verified wording and pictures of the original pages where
  // they fit; the Skill Builder, both checkpoints, the Primary Source pair and
  // BeSurreal are new, so each asks for both topics.
  // Story: docs/TOPIC-7-12-STORY-DRAFT.md.

  lesson.first10 = { ...lesson.first10 };

  lesson.map = {
    ...lesson.map,
    key: [
      {
        label: "Qing China, Wuchang",
        detail: "New Army soldiers rebelled in Wuchang in October 1911, and the court in Beijing gave up the throne in February 1912."
      },
      {
        label: "Mexico, Morelos",
        detail: "Porfirio Díaz declared himself the winner of a stolen election in 1910 and resigned in 1911. In Morelos, just south of Mexico City, Zapata's villagers fought to get their land back."
      },
      {
        label: "Agadir",
        detail: "In July 1911 a German gunboat anchored here, in Morocco, to challenge France. It was the second crisis over Morocco. Both ended without war, and both pushed Britain and France closer."
      },
      {
        label: "Sarajevo",
        detail: "The Ottomans had once ruled here. Austria-Hungary annexed Bosnia in 1908, and its neighbor Serbia was furious. Gavrilo Princip shot Archduke Franz Ferdinand here on 28 June 1914."
      },
      {
        label: "Togoland and Qingdao",
        detail: "Togoland was a German colony in West Africa; British and French forces took it in August 1914. Qingdao was a German naval base in China; Japan attacked it and took it that November."
      },
      {
        label: "Russian Empire, Petrograd",
        detail: "Women workers marched for bread here on 8 March 1917. Within days the tsar gave up the throne. In November Lenin's Bolsheviks seized power."
      },
      {
        label: "Ottoman Empire, Ankara",
        detail: "The empire was defeated in 1918. Mustafa Kemal led a national army from Ankara, where the Republic of Turkey was declared on 29 October 1923."
      }
    ]
  };

  lesson.stableImages = {
    map: "../assets/images/instructional-maps/topic-7-12.svg",
    first10: "../assets/images/commons/world-1898-empires-colonies-territory-8ea39f.png",
    contentDelivery: "../assets/images/commons/map-europe-alliances-1914-en-45b938.svg",
    beSurreal: "../assets/images/module-art/unit-7/topic-7-12/besurreal.svg",
    skill: "../assets/images/commons/dc-1914-27-d-sarajevo-ba0790.jpg",
    checkpoint1: "../assets/images/commons/emiliano-zapata-1914-1e927e.jpg",
    evidence: "../assets/images/commons/kladderadatsch-1914-der-stanker-e4941e.png",
    source: "../assets/images/commons/19170704-riot-on-nevsky-prosp-petrograd-12addc.jpg",
    beInTheRoom: "../assets/images/commons/19170704-riot-on-nevsky-prosp-petrograd-12addc.jpg",
    checkpoint2: "../assets/images/commons/kemal-ataturk-portrait-d0bfe1.jpg"
  };

  lesson.classPresentation = {
    title: "Class Slides: Old Orders and Rival Powers",
    desc: "Two old orders break, the great powers become rivals, one murder becomes a world war, and the war finishes two more empires. With note pages, a chart that grows and a diagram to draw.",
    url: 'presentation-topic-7-12-student.html'
  };

  lesson.beInTheRoom = {
    url: "../beintheroom/unit-7/the-petrograd-order.html",
    topicKey: "7.1",
    desc: "Join the Petrograd Soviet in March 1917 and decide how soldiers, workers, ministers, and revolutionaries should handle war, land, food, and divided authority."
  };

  lesson.skillBuilder = {
    label: "Contextualization practice",
    title: "Put the Murder at Sarajevo Inside the Bigger Story",
    intro: "To contextualize is to take one specific thing and explain the bigger historical story it is part of, and how that story helps explain it. Context is not just “what came before.” It has to explain something. Watch the move on an example from everyday life, then use it on the murder at Sarajevo.",
    steps: [
      {
        label: "Name the specific thing",
        text: "Say exactly what happened, who did it, where and when. Example: one spark from a campfire lands in the grass on a Tuesday in August."
      },
      {
        label: "Name the bigger story",
        text: "Say what larger development was going on at the same time. Example: it had not rained for three months, and the whole valley was dry."
      },
      {
        label: "Connect them",
        text: "Say how the bigger story explains what happened next. Example: “Because the valley was so dry, one spark became a fire that burned for a week. In a wet year it would have gone out.”"
      },
      {
        label: "Write it in one sentence",
        text: "Use this frame: “[Specific thing] happened inside [bigger story], which explains why [what happened next].”"
      }
    ],
    prompt: "Now do it with the murder at Sarajevo. Presidents, prime ministers and monarchs had been murdered before without a world war: the president of France in 1894, the king of Italy in 1900, the president of the United States in 1901, and the king of Greece in 1913. First, describe the specific thing in your own words: who was shot, by whom, where and when. Second, name ONE bigger story it was part of: the quarrel over land in the Balkans, the web of alliances, or nationalism. Give a detail from the lesson. Third, explain how that bigger story helps explain why THIS murder became a world war when the others did not. Fourth, write one sentence with the frame.",
    criteria: [
      "I described the murder: who, by whom, where and when.",
      "I named one bigger story it was part of, with a detail from the lesson.",
      "I explained how that bigger story helps explain why this murder became a world war.",
      "I wrote one sentence with the frame."
    ]
  };

  lesson.checkpoints = [
    {
      title: "Checkpoint 1: Two Old Orders, Four Causes",
      subtitle: "Checks Learning Targets 1 and 2 and Success Criteria 1 and 2.",
      cardDesc: "How two old orders broke before the war, in China and in Mexico, and one fact for each of the four causes of World War I.",
      learningTargets: [lesson.learningTargets[0].target, lesson.learningTargets[1].target],
      successCriteria: [lesson.successCriteria[0].criteria, lesson.successCriteria[1].criteria],
      prompt: "Answer in three steps. (1) Qing China: name one pressure from inside the empire and one pressure from outside it, with a specific fact for each. Then explain how they helped break the empire. (2) Mexico: in one or two sentences, explain how the political crisis of 1910 became a revolution. (3) World War I had four causes: competing for empire, quarrels over land, a flawed system of alliances, and intense nationalism. Write one sentence for each cause. Give a specific fact, and say how it raised the danger of war.",
      responseType: "Checkpoint 1",
      terms: [
        "inside",
        "outside",
        "indemnity",
        "Boxer War",
        "reforms",
        "New Army",
        "Wuchang",
        "Díaz",
        "Madero",
        "election",
        "estates",
        "Zapata",
        "foreign owners",
        "empire",
        "rivals",
        "Morocco",
        "Dreadnought",
        "Balkans",
        "Bosnia",
        "Serbia",
        "alliances",
        "Belgium",
        "nationalism",
        "South Slavs"
      ],
      focus: [
        "Name one pressure from inside, with a fact.",
        "Name one pressure from outside, with a fact.",
        "Explain how they helped break the empire.",
        "Explain how Mexico's political crisis of 1910 became a revolution.",
        "Give one fact for each of the four causes of the war, and say how it raised the danger."
      ]
    },
    {
      title: "Checkpoint 2: From One Murder to New States",
      subtitle: "Checks Learning Target 3 and Success Criterion 3, and Unit 7 Learning Objectives A and B: how internal and external factors contributed to change in states after 1900, and the causes and consequences of World War I.",
      cardDesc: "The steps from Sarajevo to a world war, how the war helped break one more empire, and what changed and what kept going.",
      learningTargets: [lesson.learningTargets[2].target],
      successCriteria: [lesson.successCriteria[2].criteria],
      prompt: "Explain how one murder led to a world war, and what the war helped bring down. (1) Connect the murder in Sarajevo to a world war in three steps. For each step, name a leader or government and the decision it made, and explain how that decision pushed the next government to act. Then name one of the four causes and say where you see it in your chain. (2) Choose the Russian OR the Ottoman Empire. Explain how World War I helped break it. Then name one trouble from inside that empire that it already had before the war, and explain how that trouble and the war worked together. (3) For the empire you chose, name one important thing that changed and one important thing that kept going, with a specific fact for each. (4) Russia had two revolutions in 1917. In one or two sentences, explain how the fall of the tsar led to a communist revolution.",
      responseType: "Checkpoint 2",
      skill: "Causation",
      terms: [
        "Franz Ferdinand",
        "Princip",
        "Blank Check",
        "ultimatum",
        "mobilize",
        "Belgium",
        "alliance",
        "nationalism",
        "because",
        "led to",
        "tsar",
        "1905",
        "bread",
        "Petrograd",
        "Provisional Government",
        "Bolsheviks",
        "communist",
        "peasants",
        "Young Turks",
        "Mustafa Kemal",
        "Ankara",
        "Republic of Turkey",
        "changed",
        "kept going"
      ],
      focus: [
        "Connect the murder to a world war in three steps, say how each decision pushed the next one, and name one cause at work.",
        "Explain how the war helped break the empire you chose.",
        "Name one trouble from inside that empire before the war, and explain how it and the war worked together.",
        "Name one change and one thing that kept going, with a fact for each.",
        "Explain how the fall of the tsar led to a communist revolution."
      ]
    }
  ];

  lesson.evidenceLab = {
    title: "Evidence Lab: Old Orders and Rival Powers",
    task: "Choose at least two evidence cards. Say what kind of source each one is and who made it (or say that the card does not tell you), name one precise detail from each rather than summarizing it, explain what that detail shows, and name one thing each source cannot tell you. The caption identifies the source; it does not supply your conclusion.",
    prompt: "Make a claim about how the old political order changed between 1900 and 1923. Support it with one card about an old order under pressure or breaking (the Boxer print, the Mexican Constitution, or the Decree on Land) and one card about the war (the Balkan map, the German cartoon, or the French poster). Then explain one connection between your two cards, or say why there is none."
  };

  lesson.images = [
    {
      title: "The Boxer Rebellion",
      url: "../assets/images/commons/boxer-rebellion-3e23f3.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Boxer_Rebellion.jpg",
      caption: "A colored print of a battle between Chinese forces and the foreign armies in 1900, probably the fighting at Tianjin. Its artist and the date it was printed are not recorded.",
      prompt: "NOTICE how the artist shows each side. INFER whose side the print was made for. Then use it: is this a pressure from inside China or from outside it, and what did the defeat of 1900 cost the Qing court afterward?",
      alt: "A colored print of a battle in China in 1900: on the right, ranks of foreign soldiers fire rifles and a cannon; on the left, crowded ranks of Chinese fighters with banners fire back while shells burst among them and some fall. A long wall stands under smoke at the upper left, and buildings burn at the upper right."
    },
    {
      title: "The Mexican Constitution of 1917",
      label: "Constitution · signed 31 January, promulgated 5 February 1917",
      sourceText: [
        "Article 27: The ownership of lands and waters ... is vested originally in the Nation ...",
        "... necessary measures shall be taken to divide large landed estates ...",
        "Article 123: Eight hours shall be the maximum limit of a day's work."
      ],
      alt: "A printed plate of the Mexican Constitution of 1917: Article 27: The ownership of lands and waters ... is vested originally in the Nation ... necessary measures shall be taken to divide large landed estates ... Article 123: Eight hours shall be the maximum limit of a day's work.",
      caption: "Lines from Articles 27 and 123, in the English translation by H. N. Branch published in The Mexican Review, Washington, D.C., March 1917. An ellipsis marks words left out.",
      prompt: "NOTICE who Article 27 says first owns the land and water, what it says about large estates, and what Article 123 gives workers. INFER which problems from Díaz's Mexico these lines were meant to answer. What can a constitution not tell you about whether its promises were carried out?"
    },
    {
      title: "The Balkans after the Balkan Wars, about 1914",
      url: "../assets/images/commons/pre-world-war-i-map-of-the-balkan-peninsula-showing-the-borders-after-826663.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Pre-World_War_I_map_of_the_Balkan_peninsula_showing_the_borders_after_the_treaty_of_Treaty_of_Bucharest_in_1913.jpg",
      caption: "Les Balkans, a Belgian wall map (second edition, Perin, Brussels, about 1914) showing the borders after the Balkan Wars of 1912 and 1913. The names are in French: Serbie is Serbia, Bulgarie Bulgaria, Roumanie Romania, Grèce Greece, Albanie Albania, Turquie the Ottoman Empire. Hongrie (Hungary) and Bosnie (Bosnia), top left, belonged to Austria-Hungary. Public domain.",
      prompt: "NOTICE how little land in Europe the Ottoman Empire (Turquie) still holds, and how far south Serbia (Serbie) now reaches. INFER why a bigger Serbia alarmed Austria-Hungary, its neighbor to the north and west. What does this map show about the regional conflict that a map of the alliances leaves out?",
      alt: "A colored wall map of the Balkan peninsula with French labels. Serbia is in the middle, Austria-Hungary's lands, labeled Hongrie and Bosnie, are at the top left, and the Ottoman Empire, labeled Turquie, holds only a small corner of Europe near Istanbul."
    },
    {
      title: "Der Stänker (The Troublemaker), 1914",
      url: "../assets/images/commons/kladderadatsch-1914-der-stanker-e4941e.png",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Kladderadatsch_1914_Der_St%C3%A4nker.png",
      caption: "A five-panel caricature by Willibald Krain in the Berlin satirical weekly Kladderadatsch, 9 August 1914, drawn for German readers in the second week of the war. The captions, translated from the German: panels 1 and 2, \"The neighbors (every five minutes): This really cannot go on any longer!\"; panel 3, \"Austria: Pull the knife out at once!\"; panel 4, \"(The Russian suddenly turns out the light)\"; panel 5, \"Everyone shouts at once, full of misunderstanding: Out with the knife! At the noise a new guest comes running.\" German readers would have recognized the small troublemaker as Serbia. A cartoon takes a side; it is not a record of what happened.",
      prompt: "NOTICE what the small troublemaker (Serbia) does at the table, what happens to the Austrian soldier, and what the Russian does in panel 4. INFER what German readers in August 1914 were meant to believe about who started the war and who made it spread. What can a cartoon like this show about nationalism, and what can it not show about the decisions made in July?",
      alt: "A cartoon in five panels. A small man makes trouble at a tavern table, stabs an Austrian soldier, and a Russian turns out the light. In the last panel everyone is fighting."
    },
    {
      title: "France orders general mobilization, 1 August 1914",
      url: "../assets/images/commons/ordre-de-mobilisation-generale-affiche-imprimerie-nationale-1er-aout-1-ed58c5.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Ordre_de_mobilisation_g%C3%A9n%C3%A9rale._Affiche._Imprimerie_nationale._%281er_ao%C3%BBt_1914%29._%2812085204525%29.jpg",
      caption: "Poster ordering the general mobilization of the French army and navy, posted across France on 1 August 1914. The printer's line at the bottom reads 1904; the date was written in by hand: \"Le premier jour de la mobilisation est le dimanche deux août 1914\" (\"The first day of mobilization is Sunday, 2 August 1914\"). Scan by the BDIC (now La contemporaine), Nanterre, via Wikimedia Commons, CC BY 2.0.",
      prompt: "NOTICE which words were printed and which were written in by hand, and who the order calls up (find TOUS LES HOMMES, \"all men\", and TROUPES COLONIALES, \"colonial troops\"). INFER what a poster printed years ahead, with only the date left blank, tells you about how ready France was for war. The poster went up on the afternoon of 1 August, a few hours before Germany declared war on Russia. Look at 30 July in the five weeks: what had France's ally Russia just done? Then use Germany's war plan: why would France expect to be attacked?",
      alt: "A printed French poster headed with crossed flags and the words Armée de Terre et Armée de Mer, Ordre de Mobilisation Générale. The date, 2 August 1914, is written in by hand."
    },
    {
      title: "The Decree on Land, Russia, 1917",
      label: "Decree · Second All-Russia Congress of Soviets, 26 October (8 November) 1917",
      sourceText: [
        "(1) Landed proprietorship is abolished forthwith without any compensation.",
        "(2) The landed estates ... shall be placed at the disposal of the volost land committees and the uyezd Soviets of Peasants' Deputies pending the convocation of the Constituent Assembly."
      ],
      alt: "A printed plate of the Decree on Land, 1917: (1) Landed proprietorship is abolished forthwith without any compensation. (2) The landed estates ... shall be placed at the disposal of the volost land committees and the uyezd Soviets of Peasants' Deputies pending the convocation of the Constituent Assembly.",
      caption: "The first two points of the land decree Lenin read to the Congress of Soviets the day after the Bolsheviks took power, in the English translation published on marxists.org. Some words to know: landed proprietorship means landlords owning the land; forthwith means at once; pending the convocation of means until the meeting of. A volost was a rural district; an uyezd was a county.",
      prompt: "NOTICE who loses land in point (1) and who decides what happens to it in point (2). INFER what the decree promised peasants. What would you need to know about the years after 1917 before you could say the promise was kept?"
    }
  ];

})();
