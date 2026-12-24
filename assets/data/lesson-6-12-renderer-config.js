(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  // Combined lesson: Topics 6.1 and 6.2 (docs/claude/combined-lessons.md).
  // Modules reuse the verified wording and pictures of the original pages where
  // they fit; the Skill Builder and both checkpoints are new, so each asks for
  // both topics. Story: docs/TOPIC-6-12-STORY-DRAFT.md.

  lesson.first10 = {
    ...lesson.first10,
    title: "First & 10: Reasons and Roads to Empire",
    embedUrl: "first-and-10-topic-6-12-reasons-and-roads-to-empire-capture.html",
    note: "Read the First & 10 story, answer the three questions, then return to the lesson path."
  };

  lesson.map = {
    ...lesson.map,
    key: [
      {
        label: "Paris, Madagascar, and Arrow 1",
        detail: "In July 1885 Jules Ferry urged France's Chamber of Deputies to vote more money for a war in Madagascar that had begun in 1883. A treaty ended that war in December 1885. France fought again in 1895, took the island's capital, and made it a colony in 1896 (Road 3, war and diplomacy)."
      },
      {
        label: "Berlin",
        detail: "At the Berlin Conference, 1884 to 1885, fourteen states agreed on rules for claiming African land. In 1897 Bernhard von Bülow told the German parliament that Germany demanded its \"place in the sun.\""
      },
      {
        label: "India and the Dutch East Indies",
        detail: "Road 1, a government takes over. The British government took over from the British East India Company in India in 1858; the Dutch government took over from the Dutch East India Company in 1799."
      },
      {
        label: "The Congo",
        detail: "Road 1: King Leopold II's own state from 1885; the Belgian parliament voted to take it over in 1908."
      },
      {
        label: "Taiwan and the Philippines",
        detail: "Road 2, new flags. China gave Taiwan to Japan in 1895; Spain gave the Philippines to the United States in 1898. In 1899 Rudyard Kipling urged the United States to \"Take up the White Man's burden\" there."
      },
      {
        label: "West Africa",
        detail: "Road 3: France and Britain took land by treaties and by war; French West Africa was formed beginning in 1895."
      },
      {
        label: "New Zealand",
        detail: "Road 4, settlers: a British settler colony after the Treaty of Waitangi, 1840."
      },
      {
        label: "The American West, Central Asia, and Hokkaido",
        detail: "Road 5, growing next door. The United States bought Louisiana (1803) and took California and the Southwest from Mexico (1848); Russia took Tashkent (1865) and Samarkand (1868); Japan annexed Hokkaido, just across a narrow strait, in 1869."
      }
    ]
  };

  lesson.stableImages = {
    map: "../assets/images/instructional-maps/topic-6-12.svg",
    first10: "../assets/images/commons/punch-rhodes-colossus-8330fa.png",
    contentDelivery: "../assets/images/commons/atelier-nadar-jules-ferry-1832-1893-ministerprasident-1880-1881-1883-1-b95d01.jpg",
    beSurreal: "../assets/images/module-art/unit-6/topic-6-12/besurreal.svg",
    skill: "../assets/images/commons/kongokonferenz-e96b3e.jpg",
    checkpoint1: "../assets/images/commons/herbert-spencer-ceac20.jpg",
    evidence: "../assets/images/commons/the-first-step-toward-lightening-the-white-man-s-burden-in-through-tea-33acae.jpg",
    source: "../assets/images/commons/rudyard-kipling-head-and-shoulders-portrait-facing-right-lccn89715806-1c9c4f.jpg",
    beInTheRoom: "../assets/images/commons/georges-clemenceau-nadar-d28afd.jpg",
    checkpoint2: "../assets/images/topics/5-6/kokunimasa-pyongyang-victory-1894.jpg"
  };

  lesson.classPresentation = {
    title: "Class Slides: Reasons and Roads to Empire",
    desc: "Four ideas that sold empire at home, the vote that became a conquest in Madagascar, and five ways states took and held land between 1750 and 1900.",
    url: 'presentation-topic-6-12-student.html'
  };

  lesson.beInTheRoom = {
    url: "../beintheroom/unit-6/the-madagascar-vote.html",
    topicKey: "6.1",
    desc: "On 28 July 1885 Jules Ferry urged France's Chamber of Deputies to vote the government's request for more money for its war in Madagascar, with reasons about French factories, France's rank among the great powers, and a “duty to civilize.” You are a deputy, and you must decide how to vote. Nobody from Madagascar sits in the Chamber. France had been at war there since 1883. In this lesson you know what came next: a treaty that ended that war in December 1885, and a conquest ten years later."
  };

  lesson.skillBuilder = {
    label: "Contextualization practice",
    title: "Put the Berlin Conference Inside the Bigger Story",
    intro: "Both of today's topics ask you to contextualize: take one specific thing and explain the bigger historical story it is part of, and how that story helps explain it. Context is not just \"what came before.\" It has to explain why the specific thing happened. Watch the move on an example from everyday life, then use it on the Berlin Conference.",
    steps: [
      {
        label: "Name the specific thing",
        text: "Say exactly what it is, who did it, where and when. Example: in 2024, a city council votes on rules for where food trucks may park downtown."
      },
      {
        label: "Name the bigger story",
        text: "Say what larger development was going on at the same time. Example: more and more food trucks were competing for the same busy corners."
      },
      {
        label: "Connect them",
        text: "Say how the bigger story explains the specific thing. Example: \"Because so many trucks were competing for the best corners, the council set rules for who could claim a spot, so the owners would not fight over them.\""
      },
      {
        label: "Write it in one sentence",
        text: "Use this frame: \"[Specific thing] happened inside [bigger story]: [how the bigger story explains it].\""
      }
    ],
    prompt: "Now do it with the Berlin Conference, which met in Berlin from November 1884 to February 1885. First, describe the specific thing in your own words, using the reading: who met, who was not invited, and what rules they agreed. Second, name ONE bigger story the conference is part of. Choose from today's ideas (great powers keeping score with colonies after 1871, or the claim that ruling others was a duty) or from Unit 5 (factories that needed raw materials and markets, or new tools such as steamships and quinine). Third, explain how that bigger story helps explain why the powers met, or what they wrote into their agreement. Fourth, write one sentence with the frame.",
    criteria: [
      "I described the specific thing: who met, who was not invited, where, when, and what they agreed.",
      "I named one bigger story the conference is part of, with a detail from the lesson or Unit 5.",
      "I explained how that bigger story helps explain the conference or its agreement.",
      "I wrote one sentence with the frame."
    ]
  };

  lesson.checkpoints = [
    {
      title: "Checkpoint 1: Four Ideas, Five Roads",
      subtitle: "Checks Learning Targets 1 and 2 and Success Criteria 1 and 2.",
      cardDesc: "Why an empire needed reasons at home, what each of the four ideas claimed, and one example of each of the five ways states took land.",
      learningTargets: [
        lesson.learningTargets[0].target,
        lesson.learningTargets[1].target
      ],
      successCriteria: [
        lesson.successCriteria[0].criteria,
        lesson.successCriteria[1].criteria
      ],
      prompt: "Answer in three steps. Lists are fine for steps 2 and 3. (1) Name ONE group of people at home that a government building an empire in the late 1800s needed, say what it needed from them, and explain why that meant it had to persuade them. (2) Four ideas: for Social Darwinism, nationalism, the civilizing mission, and the desire to convert people to Christianity, write one sentence each saying what the idea claimed about empire. (3) Five roads: give ONE example of each, and say who held power before and who held it after: a government taking over from a company or a king; a new power taking land in Asia or the Pacific from an older empire; land taken in Africa by diplomacy or war (say which); a settler colony; and a state growing next door.",
      responseType: "Checkpoint 1",
      terms: [
        "persuade",
        "parliament",
        "voters",
        "soldiers",
        "churchgoers",
        "Social Darwinism",
        "fittest",
        "nationalism",
        "rank",
        "civilizing mission",
        "duty",
        "convert",
        "missionaries",
        "company",
        "king",
        "government",
        "treaty",
        "war",
        "diplomacy",
        "settlers",
        "neighbors",
        "India",
        "Congo",
        "Taiwan",
        "Philippines",
        "Madagascar",
        "West Africa",
        "New Zealand",
        "Louisiana",
        "Hokkaido"
      ],
      focus: [
        "Name one group an empire needed, and why it had to be persuaded.",
        "Say what each of the four ideas claimed.",
        "Give one example of each of the five roads.",
        "For each example, say who held power before and after."
      ]
    },
    {
      title: "Checkpoint 2: One Idea, Two Roads",
      subtitle: "Checks Learning Target 3 and Success Criterion 3, and Unit 6 Learning Objectives A and B: how ideologies contributed to imperialism, and how the processes by which state power shifted compare, from 1750 to 1900.",
      cardDesc: "How one idea helped empire happen, and a comparison of two ways states took land: alike, different, and why.",
      learningTargets: [
        lesson.learningTargets[2].target
      ],
      successCriteria: [
        lesson.successCriteria[2].criteria
      ],
      prompt: "Explain how empires were justified and how they were built between 1750 and 1900. (1) Choose ONE of the four ideologies and explain how it helped empire happen: who was it meant to persuade, and what did it ask them to believe or do? Use a specific example. Then name ONE cause of empire that was not an idea. (2) Choose TWO of the five ways states took land, with a specific example of each, and explain one way they were alike. Choose a pair other than India and New Zealand, which the class compared together. (3) Explain one way they were different: who held power before, how it changed hands, or who moved in. (4) Explain why they were different.",
      responseType: "Checkpoint 2",
      skill: "Comparison",
      terms: [
        "persuaded",
        "voters",
        "money",
        "soldiers",
        "churchgoers",
        "Social Darwinism",
        "nationalism",
        "civilizing mission",
        "missionaries",
        "Ferry",
        "Kipling",
        "Bülow",
        "factories",
        "markets",
        "steamships",
        "alike",
        "different",
        "whereas",
        "because",
        "company",
        "king",
        "treaty",
        "war",
        "diplomacy",
        "settlers",
        "officials",
        "neighbors"
      ],
      focus: [
        "Explain who one idea persuaded, and to do what, with an example, and name a cause that was not an idea.",
        "Choose two ways states took land, with an example of each, and explain how they were alike.",
        "Explain one way they were different.",
        "Explain why they were different."
      ]
    }
  ];

  lesson.evidenceLab = {
    title: "Evidence Lab: Reasons and Roads",
    task: "Choose at least two evidence cards. Say what kind of source each one is and who made it, name one precise detail from each rather than summarizing it, explain what that detail shows about how empire was sold at home or how land changed hands, and name one thing each source cannot tell you. The caption identifies the source; it does not supply your conclusion.",
    prompt: "Make a claim about how empires were justified, or how land changed hands, between 1750 and 1900. Support it with one card that gives a reason for empire (the cartoon, the advertisement, or Article 6 of the Berlin agreement) and one card that shows land changing hands (the proclamation or a treaty). Then name one thing your two cards leave out."
  };

  lesson.images = [
    {
      title: "The Rhodes Colossus (Punch, 1892)",
      url: "../assets/images/commons/punch-rhodes-colossus-8330fa.png",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Punch_Rhodes_Colossus.png",
      caption: "A cartoon by Edward Linley Sambourne in the British magazine Punch, December 1892. Cecil Rhodes stands astride Africa from Cape Town in the south to Cairo in the north, holding a telegraph wire.",
      prompt: "NOTICE how big the cartoonist drew Rhodes and how Africa looks beneath him. INFER which of the four ideas this picture could stir in a British reader: pride in the nation, a belief in racial superiority, or both. What does the cartoon leave out about the people who lived on the land under his feet?",
      alt: "A black-and-white cartoon. A giant man in boots, with a rifle slung across him, stands with one foot at the southern tip of Africa and the other at the north. His arms are stretched wide. One hand holds up his helmet, and both hold a telegraph wire that runs down to his feet. The map of Africa beneath him is dark and shows no people."
    },
    {
      title: "A soap advertisement, 1899",
      url: "../assets/images/commons/the-first-step-toward-lightening-the-white-man-s-burden-in-through-tea-33acae.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:The_first_step_toward_lightening_the_White_man's_burden_in_through_teacing_the_virtues_of_cleanliness_LCCN2002715038.jpg",
      caption: "An advertisement for Pears' Soap in the advertising pages of the American magazine Cosmopolitan, 1899, the year of Kipling's poem. It shows a naval officer washing his hands (Library of Congress).",
      prompt: "NOTICE the words under the picture, the phrase they borrow from Kipling, and the small scene in the lower right corner. INFER which of the four ideas a soap company expected its readers to recognize. What does an advertisement like this suggest about how far that idea had spread by 1899?",
      alt: "A page from The Cosmopolitan. In an oval picture, a white-haired officer in a white uniform washes his hands at a basin in a ship's cabin. Around it are ships and crates of Pears' soap. At lower right a standing figure in a long coat and hat holds something out to a dark-skinned person, nearly unclothed, who crouches on the ground. The words read: The first step towards lightening The White Man's Burden is through teaching the virtues of cleanliness. Pears' Soap is a potent factor in brightening the dark corners of the earth as civilization advances, while amongst the cultured of all nations it holds the highest place. It is the ideal toilet soap."
    },
    {
      title: "A duty and a rule, in one agreement",
      label: "Treaty · General Act of the Berlin Conference, 26 February 1885, Articles 6 and 35",
      sourceText: [
        "Art. 6: the Powers must “care for the improvement of the conditions of [the native tribes’] moral and material well-being ...”",
        "Art. 35: the Powers must establish “authority in the regions occupied ... sufficient to protect existing rights ...”"
      ],
      alt: "Text plate. General Act of the Berlin Conference, 26 February 1885. Article 6: the Powers must “care for the improvement of the conditions of [the native tribes’] moral and material well-being ...” Article 35: the Powers must establish “authority in the regions occupied ... sufficient to protect existing rights ...”",
      caption: "Two of the articles that fourteen states, with no African state invited, agreed at Berlin. Article 6 covers the Congo region; Article 35 applies to new claims on the coast.",
      prompt: "Which of the four ideas can you hear in Article 6? What does Article 35 say a power must set up in the places it occupies? Why might governments want both sentences in the same agreement, and who was not there to answer Article 6?"
    },
    {
      title: "A new ruler for India",
      label: "Proclamation · Queen Victoria, read across India, 1 November 1858",
      sourceText: [
        "“We have resolved ... to take upon Ourselves the Government of the territories in India, heretofore administered ... by the Honourable East India Company ...”",
        "To the Native Princes: “... all treaties and engagements made with them by or under the authority of the ... Company are by Us accepted, and will be scrupulously maintained ...”"
      ],
      alt: "Text plate. Queen Victoria's proclamation, 1 November 1858: “We have resolved ... to take upon Ourselves the Government of the territories in India, heretofore administered ... by the Honourable East India Company ...” And, to the Native Princes of India: “... all treaties and engagements made with them by or under the authority of the ... Company are by Us accepted, and will be scrupulously maintained ...”",
      caption: "Issued in the Queen's name after Parliament ended the East India Company's rule in India in 1858.",
      prompt: "Who ruled India before, and who rules it now? What does the second quotation say the Queen will keep? Which road to empire does this document show?"
    },
    {
      title: "The Treaty of Waitangi",
      label: "Treaty · British Crown and Māori chiefs, Waitangi, New Zealand, 6 February 1840 (English text)",
      sourceText: [
        "Art. 1: the chiefs “cede to Her Majesty the Queen of England absolutely and without reservation all the rights and powers of Sovereignty” over their territories.",
        "Art. 2: the Queen “confirms and guarantees to the Chiefs and Tribes of New Zealand ... the full exclusive and undisturbed possession of their Lands ...”"
      ],
      alt: "Text plate. Treaty of Waitangi, English text, 6 February 1840. Article 1: the chiefs “cede to Her Majesty the Queen of England absolutely and without reservation all the rights and powers of Sovereignty” over their territories. Article 2: the Queen “confirms and guarantees to the Chiefs and Tribes of New Zealand ... the full exclusive and undisturbed possession of their Lands ...”",
      caption: "The English text. Most chiefs signed a text in the Māori language, which used a word closer to \"governorship\" and promised the chiefs full authority over their lands. Settlers outnumbered Māori by 1858.",
      prompt: "What does Article 1 give the Queen, and what does Article 2 promise the chiefs? Read the caption: why might the two texts lead to conflict once settlers wanted land? How is this road different from the one the India card shows?"
    },
    {
      title: "Taiwan changes hands",
      label: "Treaty · Treaty of Shimonoseki, Japan and Qing China, 17 April 1895, Article 2",
      sourceText: [
        "“China cedes to Japan in perpetuity and full sovereignty the following territories, together with all fortifications, arsenals, and public property thereon: ...”",
        "“(b) The island of Formosa, together with all islands appertaining or belonging to the said island of Formosa.”"
      ],
      alt: "Text plate. Treaty of Shimonoseki, 17 April 1895, Article 2: “China cedes to Japan in perpetuity and full sovereignty the following territories, together with all fortifications, arsenals, and public property thereon: ...” “(b) The island of Formosa, together with all islands appertaining or belonging to the said island of Formosa.”",
      caption: "The peace treaty that ended the war between Japan and Qing China, 1894 to 1895. Formosa is Taiwan.",
      prompt: "Who gives up the island, and who gets it? How did power change hands here: by a law, by a treaty after a war, or by settlement? What does this card show about who could build an empire by 1895?"
    }
  ];

})();
