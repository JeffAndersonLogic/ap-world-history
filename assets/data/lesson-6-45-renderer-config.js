(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  // Combined lesson: Topics 6.4 and 6.5 (docs/claude/combined-lessons.md).
  // Modules reuse the verified wording and pictures of the original pages where
  // they fit; both checkpoints are new, so each asks for both topics.
  // Story: docs/TOPIC-6-45-STORY-DRAFT.md.

  lesson.first10 = {
    ...lesson.first10,
    title: "First & 10: What the Land Gave, Who Set the Terms",
    embedUrl: "first-and-10-topic-6-45-what-the-land-gave-who-set-the-terms-capture.html",
    note: "Read the First & 10 story, answer the three questions, then return to the lesson path."
  };

  lesson.map = {
    ...lesson.map,
    key: [
      {
        label: "Egypt, cotton (arrow 3)",
        detail: "The land: Nile water and sun. The terms: loans from European banks, a commission acting for its creditors from 1876, and British occupation from 1882. Egypt kept its own ruler and was not annexed."
      },
      {
        label: "Niger Delta, palm oil (arrow 4)",
        detail: "The land: oil palms of the forest belt. The terms: African brokers ran the trade inland; British firms owned the ships and the market. Britain declared a protectorate over the coast in 1885 and exiled Jaja of Opobo in 1887."
      },
      {
        label: "Argentina, meat (arrow 2)",
        detail: "The land: the pampas, grass all year. The terms: Argentina was independent and invited British money, which built the Buenos Aires docks (1887 to 1897) and many railways."
      },
      {
        label: "Peru, guano",
        detail: "The land: a rainless coast and millions of seabirds. The terms: Peru's own government owned the guano and controlled its sale, from the 1840s."
      },
      {
        label: "China, tea",
        detail: "China sold tea to Britain. The terms: after the Opium Wars (1839 to 1842 and 1856 to 1860), unequal treaties set its tariffs and opened its ports. China was not a colony."
      },
      {
        label: "India, opium and cotton (arrow 1)",
        detail: "Ruled by the British. Opium grown in Bengal was sold for smuggling into China; raw cotton went to Britain, and British machine-made cloth came back."
      },
      {
        label: "The Amazon, the Congo basin, and Kimberley",
        detail: "The land: wild rubber trees, wild rubber vines, and diamonds in volcanic rock. In the Congo, King Leopold II's own state used force to get rubber."
      }
    ]
  };

  lesson.stableImages = {
    map: "../assets/images/instructional-maps/topic-6-45.svg",
    first10: "../assets/images/commons/nile-river-and-delta-from-orbit-593f82.jpg",
    contentDelivery: "../assets/images/commons/puerto-madero-silos-1900-fec157.jpg",
    beSurreal: "../assets/images/module-art/unit-6/topic-6-45/besurreal.svg",
    skill: "../assets/images/module-art/unit-6/topic-6-45/skill.svg",
    checkpoint1: "../assets/images/module-art/unit-6/topic-6-45/checkpoint1.svg",
    evidence: "../assets/images/commons/the-hon-e-i-co-iron-steam-ship-nemesis-with-boats-of-sulphur-calliope-30f381.jpg",
    source: "../assets/images/module-art/unit-6/topic-6-45/source.svg",
    beInTheRoom: "../assets/images/module-art/unit-6/topic-6-45/beintheroom.svg",
    checkpoint2: "../assets/images/module-art/unit-6/topic-6-45/checkpoint2.svg"
  };

  lesson.classPresentation = {
    title: "Class Slides: What the Land Gave, Who Set the Terms",
    desc: "What the land, water and climate of places around the world gave to sell between 1750 and 1900, who wanted it, and how warships, treaties, loans and control of the trade decided who set the terms.",
    url: 'presentation-topic-6-45-student.html'
  };

  lesson.beInTheRoom = {
    url: "../beintheroom/unit-6/the-customs-house-loan.html",
    topicKey: "6.5",
    desc: "Buenos Aires needs a real port. Congress must choose between two plans: the merchant Eduardo Madero's, drawn by a British engineer with the money raised in London, and the Argentine engineer Luis Huergo's. You sit with the people who must decide."
  };

  lesson.skillBuilder = {
    label: "Contextualization practice",
    title: "Put the Buenos Aires Docks Inside the Bigger Story",
    intro: "This skill is contextualization: take one specific thing, here the new docks of Buenos Aires, and explain the bigger historical story it is part of, and how that story helps explain it. Context is not just \"what came before.\" It has to explain why the specific thing happened. Watch the move on an example from everyday life, then use it on the docks.",
    steps: [
      {
        label: "Name the specific thing",
        text: "Say exactly what it is, who did it, where and when. Example: in 2023, a small town builds a big new parking lot next to its train station."
      },
      {
        label: "Name the bigger story",
        text: "Say what larger development was going on at the same time. Example: more and more people in the town were taking the train to jobs in the city."
      },
      {
        label: "Connect them",
        text: "Say how the bigger story explains the specific thing. Example: \"Because more people were commuting to the city by train, the town built a lot for the cars they left at the station.\""
      },
      {
        label: "Write it in one sentence",
        text: "Use this frame: \"[Specific thing] happened inside [bigger story]: [how the bigger story explains it].\""
      }
    ],
    prompt: "Now do it with the Buenos Aires docks. Use Section 6 of the First & 10. First, describe the specific thing in your own words: what was built, where, when, who designed it, and where the money came from. Second, name ONE bigger story the docks are part of: factories and growing cities that wanted food and raw materials from far away, or banks and investors looking for places to put their money abroad. Third, explain how that bigger story helps explain why the docks were built. Fourth, write one sentence with the frame.",
    criteria: [
      "I described the specific thing: what was built, where, when, who designed it, and where the money came from.",
      "I named one bigger story the docks are part of, with a detail from the lesson.",
      "I explained how that bigger story helps explain why the docks were built.",
      "I wrote one sentence with the frame."
    ]
  };

  lesson.checkpoints = [
    {
      title: "Checkpoint 1: The Land and the Terms",
      subtitle: "Checks Learning Targets 1 and 2 and Success Criteria 1 and 2.",
      cardDesc: "What factories and cities wanted, what the land gave, what the profits bought, and how industrial states and companies set the terms of trade without ruling.",
      learningTargets: [
        lesson.learningTargets[0].target,
        lesson.learningTargets[1].target
      ],
      successCriteria: [
        lesson.successCriteria[0].criteria,
        lesson.successCriteria[1].criteria
      ],
      prompt: "Answer in four steps. Lists are fine for step 2. (1) Name the TWO kinds of demand from the industrial countries and explain why each grew. Then say what places that sold raw goods bought with their profits. (2) Give ONE crop grown for factories, ONE resource taken from the land, and ONE food sold to cities. For each, say where it came from and what the land, water or climate gave. (3) Explain how economic imperialism is different from ruling a colony. Then use China: name the tool Britain used, TWO things China could no longer control, and one thing it kept. (4) Choose ONE commodity, opium or cotton. Explain which steps of its trade merchants or companies in Europe or the United States controlled, and how that gave them an advantage.",
      responseType: "Checkpoint 1",
      skill: "Causation",
      terms: [
        "raw materials",
        "factories",
        "food",
        "cities",
        "finished goods",
        "cotton",
        "Nile",
        "palm oil",
        "forest",
        "rubber",
        "vines",
        "guano",
        "rain",
        "diamonds",
        "volcanic",
        "meat",
        "pampas",
        "grass",
        "economic imperialism",
        "colony",
        "without ruling",
        "China",
        "opium",
        "war",
        "treaty",
        "tariff",
        "ports",
        "emperor",
        "merchants",
        "ships",
        "banks",
        "mills"
      ],
      focus: [
        "Name both kinds of demand, why each grew, and what the profits bought.",
        "Give one crop, one resource and one food, with what the land gave each.",
        "Explain economic imperialism against a colony, and use China.",
        "Explain which steps of one commodity's trade were controlled, and the advantage."
      ]
    },
    {
      title: "Checkpoint 2: From the Land to the Terms",
      subtitle: "Checks Learning Target 3 and Success Criterion 3, and Unit 6 Learning Objectives D and E: how environmental factors and economic factors contributed to the development of the global economy from 1750 to 1900.",
      cardDesc: "Follow one export from what the land gave to who set the terms, then name what continued and what changed since Unit 4.",
      learningTargets: [
        lesson.learningTargets[2].target
      ],
      successCriteria: [
        lesson.successCriteria[2].criteria
      ],
      prompt: "Explain how environmental factors and economic factors shaped the global economy between 1750 and 1900. Choose ONE export and follow it the whole way: Egyptian cotton, West African palm oil, or Argentine beef. (1) Explain what the land, water or climate gave, and who wanted the export and why. (2) Explain the economic push (what the industrial country, its merchants or its banks wanted) and the tool that let them set terms: loans and investment, control of the ships and markets, or force. (3) Explain who gained most, and one thing the people of that place kept or gained. (4) Name ONE thing about this trade that continued from Unit 4 and ONE thing that changed. Connect your steps with because, so, or which led to.",
      responseType: "Checkpoint 2",
      skill: "Causation",
      terms: [
        "because",
        "so",
        "led to",
        "land",
        "water",
        "climate",
        "Nile",
        "sun",
        "forest",
        "grass",
        "pampas",
        "factories",
        "mills",
        "soap",
        "cities",
        "banks",
        "investors",
        "loans",
        "debt",
        "ships",
        "market",
        "Liverpool",
        "London",
        "docks",
        "Suez",
        "1882",
        "Jaja",
        "exile",
        "landowners",
        "brokers",
        "continued",
        "changed"
      ],
      focus: [
        "Explain what the land gave, and who wanted the export and why.",
        "Explain the economic push and the tool.",
        "Explain who gained most, and what the people of that place kept or gained.",
        "Name one continuity and one change since Unit 4."
      ]
    }
  ];

  lesson.evidenceLab = {
    title: "Evidence Lab: The Land and the Terms",
    task: "Choose at least two evidence cards. Say what kind of source each one is and who made it, name one precise detail from each rather than summarizing it, explain what that detail shows about what the land gave or who set the terms, and name one thing each source cannot tell you. The caption identifies the source; it does not supply your conclusion.",
    prompt: "Make a claim about how the land, and the people who set the terms, shaped world trade between 1750 and 1900. Support it with one card about what a place could sell (the Kingsley or Congo rubber card) and one card about who set the terms (the treaty, the opium card, the docks card or the Nemesis print). Then explain how one maker's point of view shapes what the card can show."
  };

  lesson.images = [
    {
      title: "Mary Kingsley on wild rubber",
      label: "Book · Mary Kingsley, Travels in West Africa (abridged edition, 1897), chapter “Trade and Labour in West Africa”",
      sourceText: [
        "“Take rubber, for example, one of the main exports. Owing to the wasteful methods employed in its collection it gets stamped out of districts. ...”",
        "“... owing to his cutting down the vine, he clears it off, and every year he has to go further and further afield for a load.”"
      ],
      alt: "Text plate. Mary Kingsley, Travels in West Africa, abridged edition, 1897, chapter Trade and Labour in West Africa: “Take rubber, for example, one of the main exports. Owing to the wasteful methods employed in its collection it gets stamped out of districts. ... owing to his cutting down the vine, he clears it off, and every year he has to go further and further afield for a load.”",
      caption: "A British traveler who went to West Africa on two trips, in 1893 to 1894 and in 1894 to 1895, and traded along the way. She wrote for readers in Britain, and this chapter drew criticism from missionary societies. In the second excerpt, \"he\" is the person who collects the rubber.",
      prompt: "What does Kingsley say happens to wild rubber vines when the rubber is collected? What does that suggest would happen to a place that sold only wild rubber? Kingsley traded in West Africa herself. How might being a trader shape what she noticed?"
    },
    {
      title: "Congo rubber in the 1911 Britannica",
      label: "Encyclopedia · “Congo Free State,” Encyclopaedia Britannica, 11th edition (1910 to 1911)",
      sourceText: [
        "“The principal industry is the collection of caoutchouc ... from the rubber vines, which exist in seemingly inexhaustible quantities. The value of the rubber exported, which in 1886 was only £6000, had risen in 1900 to £1,158,000.”",
        "“... in 1891 ... a secret decree was issued (Sept. 21) reserving to the state the monopoly of ivory and rubber in the ‘vacant lands’ ...”"
      ],
      alt: "Text plate. “Congo Free State,” Encyclopaedia Britannica, 11th edition, 1910 to 1911: “The principal industry is the collection of caoutchouc ... from the rubber vines, which exist in seemingly inexhaustible quantities. The value of the rubber exported, which in 1886 was only £6000, had risen in 1900 to £1,158,000.” And: “in 1891 ... a secret decree was issued (Sept. 21) reserving to the state the monopoly of ivory and rubber in the ‘vacant lands’ ...”",
      caption: "Caoutchouc (say “COW-chook”) is raw rubber. The Congo Free State was ruled by King Leopold II of Belgium as his own state until 1908. A monopoly means only the state could take and sell the rubber.",
      prompt: "By about how many times did the value of Congo rubber exports grow between 1886 and 1900? Where did the rubber come from? The writer calls the vines “seemingly inexhaustible”: what did the supply look like to him, and what does Kingsley's card say happens to wild rubber vines?"
    },
    {
      title: "The Treaty of Nanjing",
      label: "Treaty · Britain and China, signed 29 August 1842, Articles 2 and 10 (the treaty's English text)",
      sourceText: [
        "“His Majesty the Emperor of China agrees, that British Subjects, with their families and establishments, shall be allowed to reside, for the purpose of carrying on their mercantile pursuits, without molestation or restraint, at the cities and towns of Canton, Amoy, Foochowfoo, Ningpo, and Shanghai ...”",
        "“His Majesty the Emperor of China agrees to establish at all the Ports which are ... to be thrown open for the resort of British Merchants, a fair and regular Tariff of Export and Import Customs and other Dues ...”"
      ],
      alt: "Text plate. Treaty of Nanjing, 29 August 1842, Article 2: “His Majesty the Emperor of China agrees, that British Subjects, with their families and establishments, shall be allowed to reside, for the purpose of carrying on their mercantile pursuits, without molestation or restraint, at the cities and towns of Canton, Amoy, Foochowfoo, Ningpo, and Shanghai.” Article 10: “His Majesty the Emperor of China agrees to establish at all the Ports which are ... to be thrown open for the resort of British Merchants, a fair and regular Tariff of Export and Import Customs and other Dues.”",
      caption: "Signed aboard a British warship at Nanjing after China lost the first Opium War. \"Mercantile pursuits\" means trading; a tariff is a tax on goods coming in or going out.",
      prompt: "What does China agree to in these two articles? Who gains from each? China signed this after losing a war. Does \"agrees\" mean China wanted this? Who decided what was \"fair\"?"
    },
    {
      title: "The opium trade in the 1911 Britannica",
      label: "Encyclopedia · “Opium,” Encyclopaedia Britannica, 11th edition (1910 to 1911)",
      sourceText: [
        "“... in 1776 the annual export reached 1000 chests, and 5054 chests in 1790. Although the importation was forbidden by the Chinese imperial authorities in 1796 ... the trade continued and had increased during 1820–1830 to 16,877 chests per annum.”",
        "“... 20,201 chests of opium ... valued at £2,000,000, were destroyed by the Chinese commissioner Lin ... The importation of opium continued and was legalized in 1858.”"
      ],
      alt: "Text plate. “Opium,” Encyclopaedia Britannica, 11th edition, 1910 to 1911: “In 1776 the annual export reached 1000 chests, and 5054 chests in 1790. Although the importation was forbidden by the Chinese imperial authorities in 1796 ... the trade continued and had increased during 1820-1830 to 16,877 chests per annum.” And: “20,201 chests of opium ... valued at £2,000,000, were destroyed by the Chinese commissioner Lin ... The importation of opium continued and was legalized in 1858.”",
      caption: "A British encyclopedia, written about seventy years after the first Opium War. \"The annual export\" means opium sent each year from Company-ruled India to China; \"per annum\" means each year. Commissioner Lin is Lin Zexu. Old counts differ: modern historians put the 1790 figure at about 4,000 chests.",
      prompt: "How did the opium trade change between 1776 and the 1820s? What did China's government do about it in 1796, and did it work? What happened to the opium trade after the first war, by 1858?"
    },
    {
      title: "The Buenos Aires docks in the 1911 Britannica",
      label: "Encyclopedia · “Buenos Aires (city),” Encyclopaedia Britannica, 11th edition (1910 to 1911)",
      sourceText: [
        "“Previously to the construction of the new port, ocean-going vessels of over 15 ft. draught were compelled to anchor in the outer roads some 12 m. from the city ...”",
        "“... in 1887 work was begun on plans executed by Sir John Hawkshaw for a series of four docks and two basins in front of the city ... The total cost of the new port works up to 1908 was about £8,000,000 sterling ($40,000,000 gold).”"
      ],
      alt: "Text plate. “Buenos Aires (city),” Encyclopaedia Britannica, 11th edition, 1910 to 1911: “Previously to the construction of the new port, ocean-going vessels of over 15 ft. draught were compelled to anchor in the outer roads some 12 m. from the city.” And: “In 1887 work was begun on plans executed by Sir John Hawkshaw for a series of four docks and two basins in front of the city. The total cost of the new port works up to 1908 was about £8,000,000 sterling ($40,000,000 gold).”",
      caption: "A British encyclopedia. \"15 ft. draught\" means ships that sat more than 15 feet deep in the water; \"12 m.\" is twelve miles; \"£8,000,000 sterling\" is eight million British pounds, and \"$40,000,000 gold\" is the same cost in Argentine gold pesos. Sir John Hawkshaw was a British engineer.",
      prompt: "What problem did big ships have at Buenos Aires before the new port? Who drew the plans for the docks, and where was he from? The article does not say who paid for the port: what other evidence would you need to find out?"
    },
    {
      title: "The Nemesis in Anson's Bay, 1841",
      label: "Print · by Edward Duncan, published in London, 30 May 1843 · National Maritime Museum, Greenwich",
      url: "../assets/images/commons/the-hon-e-i-co-iron-steam-ship-nemesis-with-boats-of-sulphur-calliope-30f381.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:The_Hon._E.I._Co._Iron_Steam_Ship_Nemesis,_..._with_boats_of_Sulphur,_Calliope,_Larne_and_Starling,_destroying_the_Chinese_War_Junks,_in_Anson's_Bay,_Jany_7th_1841_PAH8893.jpg",
      alt: "A print of a battle at sea. Wooden Chinese war junks fill the scene; one in the center blows apart in flames, and small boats full of sailors row among them. Off to the right lies a dark steamship with a smoking funnel.",
      caption: "Its title calls it the East India Company's iron steamship Nemesis, with boats from four British warships, destroying Chinese war junks on 7 January 1841, in the first Opium War. The print was dedicated to the Company's chairman and directors.",
      prompt: "What does the artist show the Nemesis doing? Who owned the ship, and who was the print made for? How might that shape the way the battle is shown?"
    }
  ];

})();
