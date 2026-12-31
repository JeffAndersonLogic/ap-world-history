(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  // Combined lesson: Topics 5.5 and 5.7 (docs/claude/combined-lessons.md).
  // Every module reuses the verified wording and pictures of the original 5.5
  // and 5.7 pages where it fits; the Skill Builder and both checkpoints are
  // new, so each asks for both topics. Story: docs/TOPIC-5-57-STORY-DRAFT.md.

  lesson.first10 = {
    ...lesson.first10,
    title: "First & 10: Power, Money, and Markets",
    embedUrl: 'first-and-10-topic-5-57-power-money-and-markets-capture.html?v=pilot-2027-01',
    note: 'Read the First & 10 story, answer the three questions, then return to the lesson path.'
  };

  lesson.map = {
    ...lesson.map,
    key: [
      { label: "Britain and Pennsylvania", detail: "Two places where coal and oil were mined. Britain mined about 225 million tons of coal in 1900. In Pennsylvania, Edwin Drake struck oil at Titusville in 1859. Britain also repealed its Corn Laws in 1846, a big step toward free trade." },
      { label: "Arrows 1 to 3: reach", detail: "Arrow 1: the first railroad across the United States, finished in 1869. Arrow 2: telegraph cables across the Atlantic, which carried messages without a lasting break from 1866. Arrow 3: steamships from Britain to Bombay through the Suez Canal, opened in 1869." },
      { label: "Germany", detail: "From 1879 Germany put tariffs back on imported grain and iron: cheap grain from the American prairies and Russia had driven grain prices down, and its iron makers had been hit by a slump." },
      { label: "Hong Kong and Shanghai, and Arrow 4", detail: "The bank known today as HSBC opened in Hong Kong in March 1865, and in Shanghai a month later. In July 1865 it opened an office in London (Arrow 4). Telegraph cables reached Hong Kong in 1871." },
      { label: "Reading the map", detail: "Each arrow joins two places; it is not an exact route. The map shows only the places this lesson names, and the shaded regions are approximate." }
    ]
  };

  lesson.stableImages = {
    map:             '../assets/images/instructional-maps/topic-5-57.svg',
    first10:         '../assets/images/topics/5-5/currier-ives-lightning-express-1874.jpg',
    contentDelivery: '../assets/images/topics/5-5/newcomen-engine-engraving-1740s.jpg',
    beSurreal:       '../assets/images/topics/5-7/lever-sunlight-self-washer-trademark-1886.jpg',
    skill:           '../assets/images/topics/5-7/worlds-exchanges-root-tinker-1886.jpg',
    checkpoint1:     '../assets/images/topics/5-7/adam-smith-mackenzie-after-tassie-1805.jpg',
    evidence:        '../assets/images/topics/5-5/currier-ives-across-the-continent-1868.jpg',
    source:          '',
    beInTheRoom:     '',
    checkpoint2:     '../assets/images/topics/5-7/liverpool-dock-fruit-stands-1893.jpg'
  };

  lesson.classPresentation = {
    title: "Class Slides: Power, Money, and Markets",
    desc: "Follow one chain: more power and new methods, longer reach, new rules for trade, and new money for bigger business, ending in cheaper goods, for some.",
    url: 'presentation-topic-5-57-student.html'
  };

  lesson.skillBuilder = {
    label: "Making connections practice",
    title: "How Does a Machine Relate to Money?",
    intro: "Today's lesson joins two stories: new technology, and new ways of trading and paying for things. The skill is to make a connection: explain how one historical development relates to another. One development can cause the other, make it possible, or be a response to it. To make the connection, name both developments, choose the kind of link, and give a detail for each side. Watch the move on an example from everyday life, then use it on the history.",
    steps: [
      { label: "Name the two developments", text: "Say exactly what changed in each one. Example: \"In September, the city added a bus route that stops at the mall. In November, the mall opened a food court.\"" },
      { label: "Choose the kind of link", text: "Did the first cause the second, make it possible, or answer it? Example: \"The bus route made the food court possible.\"" },
      { label: "Explain how, with a detail for each side", text: "Say how the link works. Example: \"The new route brought more shoppers, about twice as many on weekends, so the mall had enough customers to open a food court.\"" },
      { label: "Say the connection in one sentence", text: "Use this frame: \"[Development A] relates to [development B] because A [caused / made possible / answered] B: [how the link works, with a detail for each].\"" }
    ],
    prompt: "Now do it with the history. Choose ONE development from List A and ONE from List B. List A, technology: Watt's steam engine; Bessemer steel; railroads; steamships; the telegraph. List B, the economy: Britain's repeal of the Corn Laws (1846); limited liability (railway Acts, then the laws of 1855 and 1856); stock markets; HSBC (1865); Lever's Sunlight Soap and its sale of shares (1894); cheaper and more varied goods. First, say exactly what changed in each. Second, choose the kind of link: did one cause the other, make it possible, or answer it? Third, explain how the link works, with a detail from the lesson for each. Fourth, write the connection in one sentence using the frame.",
    criteria: [
      "I chose one technology from List A and one economic development from List B, and said exactly what changed in each.",
      "I chose the kind of link: caused, made possible, or answered.",
      "I explained how the link works, with a detail from the lesson for each development.",
      "I wrote the connection in one sentence using the frame."
    ]
  };

  lesson.checkpoints = [
    {
      title: "Checkpoint 1: More Power, New Rules",
      subtitle: "Checks Learning Targets 1 and 2 and Success Criteria 1 and 2.",
      cardDesc: "How a machine let people use the energy in coal or oil, what one new method made, what Adam Smith argued, why Britain changed its trade rules in 1846, and where tariffs stayed or came back.",
      learningTargets: [lesson.learningTargets[0].target, lesson.learningTargets[1].target],
      successCriteria: [lesson.successCriteria[0].criteria, lesson.successCriteria[1].criteria],
      prompt: "Answer in four steps. (1) Choose ONE machine: Newcomen's steam engine, Watt's steam engine, or the internal combustion engine. Explain step by step how it let people use the energy stored in coal or oil, and give ONE piece of evidence that the energy people had grew greatly. (2) Choose ONE new method of the second industrial revolution (steel, chemicals, electricity, or precision machinery) and explain what it let people make or do. (3) Explain ONE idea Adam Smith used to argue against mercantilism, and ONE cause of Britain's 1846 step toward free trade, the repeal of the Corn Laws. (4) Name ONE country where tariffs stayed high or came back by 1900, and say what happened there.",
      responseType: "Checkpoint 1",
      terms: ["energy", "fossil fuel", "coal", "oil", "steam engine", "Newcomen", "Watt", "separate chamber", "internal combustion", "Otto", "Benz", "Drake", "65 million", "225 million", "steel", "Bessemer", "chemicals", "dye", "Perkin", "BASF", "electricity", "Edison", "Pearl Street", "mercantilism", "tariff", "Adam Smith", "1776", "Wealth of Nations", "cheaper", "free trade", "Corn Laws", "Anti-Corn Law League", "Manchester", "Ireland", "famine", "1846", "repealed", "Germany", "1879", "United States", "partly"],
      focus: ["Explain one machine step by step, with evidence that energy grew.", "Explain one new method and what it made.", "Explain one of Smith's ideas and one cause of the 1846 change.", "Name one country where tariffs stayed high or came back."]
    },
    {
      title: "Checkpoint 2: Machines, Money, and Cheaper Goods",
      subtitle: "Checks Learning Target 3 and Success Criterion 3, and Unit 5 Learning Objectives F and H: how technology shaped economic production, and how economic systems and institutions developed and contributed to change, from 1750 to 1900.",
      cardDesc: "One chain of causes from a railroad, steamship, or telegraph, through banking and finance, to cheaper and more varied goods, and who gained.",
      learningTargets: [lesson.learningTargets[2].target],
      successCriteria: [lesson.successCriteria[2].criteria],
      prompt: "Explain how new technology and new ways of raising money worked together to change what people could buy between 1750 and 1900, as a chain of causes. (1) Choose ONE technology of reach (the railroad, the steamship, or the telegraph). Explain what it made possible in the interior of a continent (steamboats went up rivers, too), and how that led to more trade or more migration, with a detail from the lesson. (2) Explain why a railway needed more money than one family had, and how selling shares to many investors, with limited liability and a stock market, raised that money. (3) Use ONE business that crossed borders, HSBC (a bank) or Lever Brothers, to show a company that relied on both global trade and new banking or finance. (4) Explain how this chain made goods more available, more affordable, or more varied, and why living standards rose only for some. Then name ONE thing that did not change between 1750 and 1900.",
      responseType: "Checkpoint 2",
      skill: "Causation",
      terms: ["steam engine", "coal", "steel", "Bessemer", "railroad", "railway", "steamship", "telegraph", "interior", "1861", "1869", "Atlantic cable", "1866", "Hong Kong", "1871", "wheat", "Chicago", "Liverpool", "57.6", "15.6", "trade", "migration", "55 million", "family", "limited liability", "1855", "1856", "shares", "stock market", "investors", "railway shares", "bank", "HSBC", "1865", "Lever", "Sunlight", "soap", "1884", "1894", "Unilever", "transnational", "cotton", "cheaper", "affordable", "variety", "standard of living", "for some", "poor", "led to", "made it possible"],
      focus: ["Explain what one technology of reach made possible, and how it led to more trade or migration.", "Explain why a railway needed new money, and how selling shares raised it.", "Use HSBC or Lever Brothers as a business that relied on both.", "Explain how the chain made goods cheaper or more varied, why only for some, and one thing that did not change."]
    }
  ];

  // ── Module 07, Evidence Lab ───────────────────────────────────────────────
  lesson.evidenceLab = {
    title: "Evidence Lab: One Link in the Chain",
    task: "Choose at least two evidence cards. For each, say what kind of source it is and who made it (if the caption says), name one precise detail rather than summarizing it, explain what that detail shows about one link in the chain (more power, longer reach, new rules for trade, new money, or cheaper goods), and name one thing the source cannot tell you. The caption identifies the source; it does not supply your conclusion.",
    prompt: "Make a claim about how new technology and new ways of trading and paying for things changed what the world could make, sell, or buy between 1750 and 1900. Support it with evidence from at least two cards."
  };

  lesson.images = [
    {
      title: "A Newcomen Engine, 1740s",
      alt: "An engraving of a Newcomen steam engine in a brick engine house: a fire under a round boiler at the bottom, a tall cylinder above it, a great wooden beam rocking on the wall, and chains and pump rods hanging down on the left into the mine",
      url: "../assets/images/topics/5-5/newcomen-engine-engraving-1740s.jpg",
      sourceUrl: "https://wellcomecollection.org/works/gwv62367",
      caption: "An engraving from the 1740s of a Newcomen steam engine, with the parts numbered for a reader. Wellcome Collection.",
      prompt: "NOTICE where the fire is, and what hangs from the left end of the beam. INFER what job this engine did, and what the fire was for. An engraving made to explain a machine: what can it not tell you about how many engines like this there were?"
    },
    {
      title: "Across the Continent, 1868",
      alt: "A black-and-white print looking down on a new log-cabin town beside a railroad; a train puffs west past the town and a line of telegraph poles, covered wagons move along a road, and two Native American riders watch from the right",
      url: "../assets/images/topics/5-5/currier-ives-across-the-continent-1868.jpg",
      sourceUrl: "https://www.loc.gov/pictures/item/90708413/",
      caption: "A print published by Currier and Ives of New York in 1868, drawn by Fanny Palmer from a design by James M. Ives, called Across the Continent: \"Westward the Course of Empire Takes Its Way.\" It was made to sell, a year before the first railroad across the United States was finished. Library of Congress.",
      prompt: "NOTICE what runs beside the railroad, and what the settlers are building. INFER what the printmaker thought the railroad and the telegraph would bring to the interior of the continent. Look at the two riders on the right: whose view of the railroad does this print leave out?"
    },
    {
      title: "The World's Exchanges, 1886",
      alt: "A printed sheet of eight drawings of large stone buildings, each labeled: Stock Exchange New York, Bourse Paris, Bank of England London Stock Exchange, Board of Trade Chicago, Stock Exchange Hamburg, Stock Exchange Frankfort, Stock Exchange Berlin, and Bourse Brussels, above the title The World's Exchanges.",
      url: "../assets/images/topics/5-7/worlds-exchanges-root-tinker-1886.jpg",
      sourceUrl: "https://www.loc.gov/pictures/item/98516796/",
      caption: "A print published in New York in 1886 by Root and Tinker, showing the exchanges and trading halls of eight cities in the United States and Europe. The London panel is labeled Bank of England, London, Stock Exchange, but it draws the Bank of England and the Royal Exchange, not the Stock Exchange building. Library of Congress.",
      prompt: "NOTICE how many cities appear and how the buildings are drawn. INFER why a printer in New York would sell a picture of these buildings. A print sold as a picture: what can it not tell you about who owned shares, or how much they were worth?"
    },
    {
      title: "A Soap Advertisement Filed in Washington, 1891",
      alt: "A yellowed United States trademark filing for Lever Brothers, Limited, of Port Sunlight, England, registered May 5, 1891. Pasted in the middle is a printed advertisement headed Sunlight Soap, with a large drawing of two hands, a sign-language alphabet from A to Z with a slogan for each letter, and paragraphs of instructions for washing clothes the Sunlight way.",
      url: "../assets/images/topics/5-7/lever-sunlight-soap-trademark-1891.jpg",
      sourceUrl: "https://www.loc.gov/pictures/item/2020713351/",
      caption: "A United States trademark registration for Lever Brothers, Limited, of Port Sunlight, England, registered on May 5, 1891. This filing protected an advertising design, pictures of hands spelling out the alphabet in sign language with the word Sunlight. The company had first applied to register the Sunlight name in the United States in 1886. Library of Congress.",
      prompt: "NOTICE where the company is based, where the filing was made, and what the advertisement promises about washing day. INFER what this shows about a British business selling across the ocean, and about how soap was being sold. A company's own advertisement: what can it not tell you about who could afford the soap?"
    },
    {
      title: "Fruit Stands on the Dock, Liverpool, 1893",
      alt: "An old brown-toned photograph: a woman in a shawl sits beside a wooden stand piled with fruit on a cobbled dock, more stands line the quay, and well-dressed women and a child walk past on the pavement. Brick warehouses and a church spire stand behind.",
      url: "../assets/images/topics/5-7/liverpool-dock-fruit-stands-1893.jpg",
      sourceUrl: "https://www.loc.gov/pictures/item/2019637949/",
      caption: "One half of a stereo photograph (a card with two nearly identical photographs that look three-dimensional through a viewer) by William H. Rau, copyrighted 1893, on a card sold by Griffith and Griffith of Philadelphia, titled Fruit Stands on the Dock, Liverpool, England. Library of Congress.",
      prompt: "NOTICE who is selling and who is buying, and what they are wearing. INFER what this scene shows about goods reaching a British port city, and about who could buy them. A photograph sold to American viewers: what can it not tell you about where the fruit came from?"
    },
    {
      title: "Energy, Reach, and Trade in Numbers",
      label: "Figures from economic historians · NBER; O'Rourke and Williamson; Hatton and Williamson",
      sourceText: ["Coal mined in Britain: about 65 million tons (1854); about 225 million tons (1900).", "Wheat in Liverpool cost more than in Chicago by 57.6 percent (1870) and by 15.6 percent (1913).", "About 55 million Europeans moved to the Americas and Australia, 1850 to 1914."],
      caption: "Coal mined in Britain: about 65 million tons in 1854 and about 225 million tons in 1900. Wheat in Liverpool cost 57.6 percent more than in Chicago in 1870, and 15.6 percent more in 1913. About 55 million Europeans moved to the Americas and Australia between 1850 and 1914. Figures gathered by economic historians from records of the time.",
      prompt: "Choose ONE of the three facts (coal, wheat prices, or migration). INFER which link in the chain it shows, and what caused the change. A number counts something: what can it not tell you about the people behind it?"
    }
  ];

})();
