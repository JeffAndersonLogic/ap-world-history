(() => {
  const brandCss = '../assets/css/behistorical-brand-lock.css';
  if (!document.querySelector(`link[href="${brandCss}"]`)) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = brandCss;
    document.head.appendChild(link);
  }
})();

/*
 * Topic 6.4, Global Economic Development. Hand-owned since the 2026-12-13
 * build, as 6.1's to 6.3's lesson data are: scripts/build-unit6.js no longer
 * writes this file, and still writes 6.4's renderer config (Evidence Lab cards,
 * BeInTheRoom link, class presentation), First & 10, shell and room.
 *
 * Built from the CED (scripts/lib/ced-source/unit-6.js, p. 119) and
 * docs/TOPIC-6-4-STORY-DRAFT.md. Every material claim on this page is a row in
 * docs/TOPIC-6-4-CLAIM-LEDGER.md.
 */
window.BEHISTORICAL_LESSON = {

  meta: {
    course: "AP WORLD HISTORY",
    unit: "Unit 6: Consequences of Industrialization",
    topic: "Topic 6.4",
    title: "Global Economic Development",
    subtitle: "Explain how various environmental factors contributed to the development of the global economy from 1750 to 1900.",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },

  learningTargets: [
    {
      target: "I can explain how factories' need for raw materials and cities' need for food led regions around the world to specialize in exports, and how the profits bought finished goods.",
      kc: "KC-5.1.II.A, demand, export economies and finished goods"
    },
    {
      target: "I can describe export economies built on different environments (a crop grown for factories, a resource taken from the land, and food for cities) and say what the land, water or climate gave each one.",
      kc: "KC-5.1.II.A, three kinds of export economy"
    },
    {
      target: "I can explain how various environmental factors contributed to the development of the global economy from 1750 to 1900, and what continued and what changed from the older pattern of trade.",
      kc: "Unit 6 Learning Objective D, environmental factors and the global economy"
    }
  ],

  successCriteria: [
    {
      criteria: "I can name both kinds of demand (raw materials for factories and food for cities), give one export that met each, and say what the profits bought.",
      kc: "Two kinds of demand, and what came back"
    },
    {
      criteria: "I can describe three export economies from different environments (one crop, one resource taken from the land and one food), with where, about when and what the land gave each.",
      kc: "What the land gave"
    },
    {
      criteria: "I can explain how the environment shaped two export economies, and name one thing that continued from the older pattern of trade and one thing that changed.",
      kc: "Continuity and Change: an old pattern at a new scale"
    }
  ],

  collegeBoardKeyConcepts: [
    {
      code: "Unit 6: Learning Objective D",
      theme: "Learning Objective",
      text: "Explain how various environmental factors contributed to the development of the global economy from 1750 to 1900.",
      illustrativeExamples: []
    },
    {
      code: "KC-5.1.II.A",
      theme: "Humans and the Environments",
      text: "The need for raw materials for factories and increased food supplies for the growing population in urban centers led to the growth of export economies around the world that specialized in commercial extraction of natural resources and the production of food and industrial crops. The profits from these raw materials were used to purchase finished goods.",
      illustrativeExamples: ["Cotton production in Egypt", "Rubber extraction in the Amazon and the Congo basin", "The palm oil trade in West Africa", "The guano industries in Peru and Chile", "Meat from Argentina and Uruguay", "Diamonds from Africa"]
    }
  ],

  stableImages: {
    map:             '../assets/images/instructional-maps/topic-6-4.svg',
    first10:         '../assets/images/module-art/unit-6/topic-6-4/first10.svg',
    contentDelivery: '../assets/images/module-art/unit-6/topic-6-4/contentdelivery.svg',
    beSurreal:       '../assets/images/module-art/unit-6/topic-6-4/besurreal.svg',
    skill:           '../assets/images/module-art/unit-6/topic-6-4/skill.svg',
    checkpoint1:     '../assets/images/module-art/unit-6/topic-6-4/checkpoint1.svg',
    evidence:        '../assets/images/module-art/unit-6/topic-6-4/evidence.svg',
    source:          '../assets/images/module-art/unit-6/topic-6-4/source.svg',
    beInTheRoom:     '../assets/images/module-art/unit-6/topic-6-4/beintheroom.svg',
    checkpoint2:     '../assets/images/module-art/unit-6/topic-6-4/checkpoint2.svg'
  },

  map: {
    title: "Map: Raw Goods Out, Finished Goods Back, 1750 to 1900",
    intro: "This map marks the six export economies this topic follows. Shaded regions mark five of them, labeled with what each sold (rubber is shaded twice, in the Amazon and the Congo basin). The key says what each place's land, water or climate gave. Three dots mark places named in the topic: Kimberley (the sixth export, diamonds), the Chincha Islands and Fray Bentos. The two numbered arrows show where some of the goods went.",
    url: "../assets/images/instructional-maps/topic-6-4.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-6-4.svg",
    caption: "BeHistorical reference map. Shaded regions mark the export economies named in this topic, not borders; dots mark places named in the topic. Places are approximate.",
    notes: [
      "Find Egypt and the Nile. River water and sun grew cotton for British textile mills.",
      "Find PALM OIL in West Africa. Oil palms of the forest belt gave palm oil for soap, candles and machine grease.",
      "Find the two regions labeled RUBBER: the Amazon in South America and the Congo basin in Africa. Wild rubber trees and vines grew in the rainforest.",
      "Find GUANO and the Chincha Islands on the coast of Peru. A coast where it almost never rains kept seabird guano dry, and farmers overseas bought it as fertilizer.",
      "Find Kimberley in South Africa, then MEAT and Fray Bentos in Argentina and Uruguay. Volcanic rock held diamonds; the grassland of the pampas fed cattle all year.",
      "Follow the two numbered arrows. Where did the meat and the palm oil go?"
    ],
    key: [
      { label: "Egypt", detail: "Cotton: Nile water, sun and summer canals. Grown for textile mills, from the 1820s; a boom in the American Civil War, 1861 to 1865." },
      { label: "West Africa (Niger Delta)", detail: "Palm oil: oil palms of the forest belt. Sold for soap, candles and machine grease, especially after 1807." },
      { label: "Amazon and Congo basin", detail: "Rubber: wild trees (Amazon) and wild vines (Congo). Wanted by factories, and for bicycle tires from 1888." },
      { label: "Peru and Chile", detail: "Guano: a rainless coast and millions of seabirds. Dug from the 1840s and sold as fertilizer to farms in Britain and the United States." },
      { label: "Kimberley, South Africa", detail: "Diamonds: pipes of old volcanic rock. Diggers rushed there in 1871." },
      { label: "Argentina and Uruguay", detail: "Meat: the pampas grasslands. Salted beef, then meat extract (1860s), then frozen meat on refrigerated ships (from 1877)." },
      { label: "Britain (where the arrows end)", detail: "Factories and growing cities that wanted the goods, and made the finished goods sent back. Buyers in the United States and Europe wanted them too." }
    ],
    prompt: "Find one export that was grown, one that was taken from what was already in the land, and one that was food for cities. For each, what did the land give, and who wanted it?"
  },

  deepReading: {
    title: "What the Land Could Give",
    desc: "A deeper companion on why each of the six export economies grew where it did: water and sun on the Nile, the forest belt and the African brokers of the palm oil trade, why wild rubber pushed toward force and why seeds carried to London ended the Amazon boom, a rainless coast and a president's message about guano, volcanic rock at Kimberley, and grass and the cold ship on the pampas. It ends on what was old and what was new. Optional.",
    url: "deep-reading-topic-6-4-global-economic-development.html"
  },

  first10: {
    title: "First & 10: Raw Goods Out, Finished Goods Back",
    embedUrl: "first-and-10-topic-6-4-global-economic-development-capture.html",
    note: "Read the First & 10 story, answer the three questions, then return to the 6.4 lesson path."
  },

  lecture: {
    title: "Lecture: Raw Goods Out, Finished Goods Back",
    intro: "Factories needed raw materials and growing cities needed food, so whole regions of the world came to sell one or two things abroad. These cards follow six of those export economies. For each, ask three questions: What did the land give? Who wanted it, and why? What came back?",
    segments: [
      {
        title: "Hungry Factories, Hungry Cities",
        bullets: [
          "**Factories:** Britain's factories made cloth, soap, machines and rails. They needed **raw materials**, and many of them could not be grown or dug in Britain: cotton, oils, and later rubber.",
          "**Cities:** by 1851 more than half the people of England and Wales lived in towns. People in towns buy their food rather than grow it.",
          "**Export economies:** around the world, whole regions came to specialize in one or two goods grown or dug for sale abroad. What each could sell depended on its land, water and climate."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "Egypt: Cotton on the Nile",
        bullets: [
          "**What the land gave:** Nile water and strong sun. From the 1820s the ruler, **Muhammad Ali**, made farmers grow a long-fibered cotton British spinners prized, and had canals dug to water it in summer, when the Nile ran low.",
          "**Who wanted it:** British textile mills. From 1861 to 1865 the **American Civil War** cut off cotton from the United States South, where most of Britain's cotton had come from.",
          "**What happened:** prices soared and Egyptian farmers planted far more cotton. When the war ended, American cotton came back and prices fell."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "West Africa: Palm Oil and the Brokers",
        bullets: [
          "**What the land gave:** oil palms in the forest belt near the coast, many of them in groves the villages around them tended. People there had cooked with palm oil for centuries.",
          "**Who wanted it:** after Britain ended its own slave trade in 1807, British merchants turned more and more to **palm oil**, to make soap and candles and to grease machines. Britain's imports rose from under 200 tons a year in the late 1790s to more than 30,000 tons a year by the early 1850s.",
          "**Who did the work:** African producers gathered and pressed the fruit, and African **brokers**, the middlemen of the trade, carried the oil down the rivers to the European ships at the coast."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "Rubber: Wild Trees and Wild Vines",
        bullets: [
          "**What the land gave:** rubber trees growing wild and scattered in the **Amazon** rainforest, and wild rubber vines in the **Congo basin**.",
          "**Who wanted it:** factories, once Charles Goodyear's process (1839) made rubber tough and stretchy, and far more once the air-filled tire arrived, for bicycles in 1888 and later for cars.",
          "**The Congo:** King **Leopold II** of Belgium ruled the Congo as his own state. From 1891 his state claimed the forests' rubber, and its agents forced villages to bring it in, punishing those who brought too little with beatings, hostage-taking and killing. Rubber exports rose from about £6,000 in 1886 to over £1,100,000 in 1900."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "Peru: Guano from a Rainless Coast",
        bullets: [
          "**What the land gave:** on Peru's coast it almost never rains, so the droppings of millions of seabirds, called **guano**, piled up on offshore islands and dried. Guano is rich in nitrogen, a powerful **fertilizer**.",
          "**Who wanted it:** from the 1840s, farmers in Britain and the United States, whose worn-out fields fed growing cities. In 1850 President Millard Fillmore told Congress it was the government's duty to get guano \"at a reasonable price.\"",
          "**Who sold it:** Peru's government owned the guano and controlled its sale. Farther south, the rainless Atacama coast also held guano and nitrates (another fertilizer), and Chile took most of that coast from Peru and Bolivia in the War of the Pacific (1879 to 1884). Peru went on selling guano, but Chile now held the nitrates."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "South Africa: Diamonds in Volcanic Rock",
        bullets: [
          "**What the land gave:** diamonds, held in pipes of old volcanic rock, narrow columns that had risen from deep underground.",
          "**What happened:** after a diamond was found near the Orange River in 1867, miners rushed to **Kimberley** in 1871 and dug an enormous pit, the \"Big Hole.\"",
          "**Who wanted them:** wealthy buyers in Britain and the rest of Europe, who wanted diamonds for jewelry. By 1889 one company, Cecil Rhodes's **De Beers**, controlled all the Kimberley mines."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "Argentina and Uruguay: Grass and the Cold Ship",
        bullets: [
          "**What the land gave:** the **pampas**, flat grasslands where cattle could graze all year.",
          "**At first:** hides and salted beef, much of it shipped to feed enslaved workers in Brazil and Cuba.",
          "**Then:** in the 1860s, at Fray Bentos in Uruguay, a company boiled beef into meat extract for European kitchens. From 1877, **refrigerated ships** carried frozen meat across the Atlantic, and from the 1880s frozen beef and mutton went to Britain's cities. The grass was old; the cold ship was new."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "Raw Goods Out, Finished Goods Back",
        bullets: [
          "**What came back:** exporters spent their earnings on **finished goods** from the industrial countries: cloth, tools, guns, rails and locomotives. On the Niger Delta, European traders gave African brokers cloth, salt, pots and guns on credit, to be paid back in palm oil.",
          "**What continued:** since the 1500s, silver and sugar had flowed from the Americas to Europe (Unit 4). Raw goods out, finished goods back was an old pattern.",
          "**What changed:** what the goods were for (factories and city food), how much moved and how fast (steamships, railways, refrigeration), and the places drawn in, many of them not colonies. And a one-export economy depended on its land: the richest guano islands were dug out by the 1870s, and rubber grown in Asia from Henry Wickham's seeds (carried from Brazil in 1876) ended the Amazon boom by the 1910s."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      }
    ],
    videos: [
      {
        title: "Heimler's History: AP World Topic 6.4, Global Economic Development (search)",
        url: "https://www.youtube.com/results?search_query=Heimler+AP+World+6.4+global+economic+development",
        prompt: "Listen for two exports from different places. For each, what did the land give, and who wanted it?"
      }
    ]
  },

  beSurreal: {
    title: "BeSurreal: A Bar of Soap",
    desc: "London, the 1880s. You pick up a cheap bar of soap in a corner shop, and it starts to tell you where it came from.",
    intro: "It is a wet evening in London in the 1880s. You work in a factory, and on the way home you stop at a corner shop and buy a bar of soap, cheap enough for a factory worker to afford. As you hold it, it seems to speak. It was made in a soap works in England, it says, but it did not start there. Its oil was pressed from the fruit of palm trees in the forests of West Africa, carried in canoes down the rivers of the Niger Delta by African traders, poured into barrels at the coast and shipped to Liverpool. And the cloth those traders took home in exchange, it adds, was woven in a cotton mill in Lancashire, in the north of England.",
    detail: "In the late 1790s Britain bought under 200 tons of palm oil a year. By the early 1850s it bought more than 30,000 tons a year.",
    prompt: "Trace the bar of soap back to where it began. What did the land give, and who in West Africa did the work? Then explain what traveled the other way, back to West Africa, and why that makes this soap an example of raw goods out, finished goods back."
  },

  skillBuilder: {
    label: "Sourcing and Situation practice",
    title: "Read Mary Kingsley as a Source",
    intro: "Topic 6.4's skill is sourcing: explaining a source's point of view, purpose, historical situation or audience. Watch the move on an everyday example, then use it on what a British traveler wrote about palm oil and wild rubber in 1897.",
    steps: [
      { label: "Who made it, and when?", text: "Example: in 2025 the owner of a pizza shop writes a letter to the town newspaper." },
      { label: "What was their point of view?", text: "Say where the writer stood and what that let them see. Example: the owner runs a business on Main Street and depends on customers who drive there." },
      { label: "What was the situation, and the purpose?", text: "Say what was going on and what the writer wanted. Example: the town is voting on closing Main Street to cars. The owner writes to persuade readers to vote no." },
      { label: "What can it show, and what might it leave out?", text: "Say one thing the source is good evidence for, and one thing the writer's point of view or purpose might lead them to stress or skip. Example: the letter shows how a shop owner sees the plan. It might not mention people who want to walk there safely." }
    ],
    prompt: "Now do it with Mary Kingsley. Open the Mary Kingsley card in Module 07, the Evidence Lab, and use this background: Kingsley was a British writer who traveled in West Africa on two trips, in 1893 to 1894 and in 1894 to 1895, trading along the way. She wrote Travels in West Africa (1897) for readers in Britain, and missionary societies criticized the chapter these words come from. First, say who wrote the source and when. Second, describe her point of view: where did she stand, and what did that let her see? Third, explain her purpose: what did she want her British readers to believe? Fourth, name one thing her words about the Oil Rivers and palm oil can show, and one thing her purpose might lead her to stress or leave out.",
    criteria: [
      "I said who wrote the source and when.",
      "I described Kingsley's point of view and how it shaped what she saw.",
      "I explained her purpose and who her readers were.",
      "I explained one thing the source can show about palm oil and one thing her purpose might lead her to stress or leave out."
    ]
  },

  checkpoints: [
    {
      title: "Checkpoint 1: What the Land Gave",
      subtitle: "Checks Learning Targets 1 and 2 and Success Criteria 1 and 2.",
      cardDesc: "Why factories and cities turned regions around the world into export economies between 1750 and 1900, what the land gave each one, and what the profits bought.",
      learningTargets: [
        "I can explain how factories' need for raw materials and cities' need for food led regions around the world to specialize in exports, and how the profits bought finished goods.",
        "I can describe export economies built on different environments (a crop grown for factories, a resource taken from the land, and food for cities) and say what the land, water or climate gave each one."
      ],
      successCriteria: [
        "I can name both kinds of demand (raw materials for factories and food for cities), give one export that met each, and say what the profits bought.",
        "I can describe three export economies from different environments (one crop, one resource taken from the land and one food), with where, about when and what the land gave each."
      ],
      prompt: "Answer in four steps. (1) Name the TWO kinds of demand from the industrial countries, give one export that met each, and explain why each grew. (2) Describe ONE crop grown for factories (cotton or palm oil): where, about when, and what the land, water or climate gave it. (3) Describe ONE resource taken from what was already in the land (rubber, guano or diamonds): where, about when, and what the land gave it. (4) Describe ONE food export for cities (meat from Argentina and Uruguay): where, about when, what the land gave, and what new way of shipping opened a bigger market. Finish with one sentence on what exporters bought with their profits.",
      responseType: "Checkpoint 1",
      skill: "Causation",
      terms: ["raw materials", "factories", "factory", "food", "cities", "city", "towns", "1851", "export economy", "export", "cotton", "Egypt", "Nile", "Muhammad Ali", "canals", "Civil War", "1861", "palm oil", "West Africa", "Niger", "Oil Rivers", "forest", "oil palms", "soap", "candles", "brokers", "1807", "rubber", "Amazon", "Congo", "Leopold", "vines", "wild", "Goodyear", "tire", "tires", "1888", "guano", "Peru", "Chile", "seabirds", "rain", "fertilizer", "nitrogen", "diamonds", "Kimberley", "De Beers", "volcanic", "1871", "meat", "beef", "Argentina", "Uruguay", "pampas", "grassland", "grass", "cattle", "refrigerated", "frozen", "1877", "Fray Bentos", "finished goods", "cloth", "tools", "rails", "profits"],
      focus: ["Name both kinds of demand and why each grew.", "Describe one crop and what the land gave it.", "Describe one resource taken from the land and what the land gave it.", "Describe meat from the pampas, and what the profits bought."]
    },
    {
      title: "Checkpoint 2: An Old Pattern at a New Scale",
      subtitle: "Checks Learning Target 3 and Success Criterion 3, and Unit 6 Learning Objective D: explain how various environmental factors contributed to the development of the global economy from 1750 to 1900.",
      cardDesc: "Explain how the land, water and climate of places around the world shaped the global economy between 1750 and 1900, and what continued and what changed from the older pattern of trade.",
      learningTargets: [
        "I can explain how various environmental factors contributed to the development of the global economy from 1750 to 1900, and what continued and what changed from the older pattern of trade."
      ],
      successCriteria: [
        "I can explain how the environment shaped two export economies, and name one thing that continued from the older pattern of trade and one thing that changed."
      ],
      prompt: "Explain how various environmental factors contributed to the development of the global economy from 1750 to 1900. (1) Choose TWO export economies from different environments. (2) For each, name the environmental factor (what the land, water or climate gave) and explain how it decided what that place could sell. (3) For each, explain who wanted the export and why. (4) Raw goods had flowed from the Americas to Europe since Unit 4. Name ONE thing that continued from that older pattern and ONE thing that changed between 1750 and 1900, and use one of your exports as an example.",
      responseType: "Checkpoint 2",
      skill: "Continuity and Change",
      terms: ["environment", "environmental", "land", "water", "climate", "rain", "rainless", "river", "Nile", "forest", "rainforest", "grassland", "pampas", "volcanic", "continued", "continuity", "changed", "change", "still", "new", "old pattern", "Unit 4", "silver", "sugar", "scale", "steamships", "railways", "refrigerated", "factories", "cities", "raw materials", "food", "finished goods", "cotton", "Egypt", "palm oil", "West Africa", "rubber", "Amazon", "Congo", "guano", "Peru", "Chile", "diamonds", "Kimberley", "meat", "Argentina", "Uruguay", "because", "so", "decided"],
      focus: ["Choose two exports from different environments.", "Name the environmental factor and how it decided what was sold.", "Explain who wanted each export and why.", "Name one continuity and one change from Unit 4's pattern of trade."]
    }
  ],

  images: [],

  evidenceLab: {
    title: "Evidence Lab: What the Land Gave",
    task: "The Evidence Lab cards are set in the renderer config.",
    prompt: "See the Evidence Lab cards."
  },

  primarySource: {
    title: "Primary Source: President Fillmore on Peruvian Guano (1850)",
    intro: "Every year the president of the United States sends Congress a message about the state of the country. In his first one, on 2 December 1850, President Millard Fillmore wrote about guano: dried seabird droppings, dug on islands off the rainless coast of Peru and sold as fertilizer. Peru's government controlled the sale of its guano. This is the paragraph, whole. Some of his words, in plain English: \"the agricultural interest\" means farmers; \"restraints\" means limits; \"this traffic\" means this trade; \"means\" means ways.",
    text: "Peruvian guano has become so desirable an article to the agricultural interest of the United States that it is the duty of the Government to employ all the means properly in its power for the purpose of causing that article to be imported into the country at a reasonable price. Nothing will be omitted on my part toward accomplishing this desirable end. I am persuaded that in removing any restraints on this traffic the Peruvian Government will promote its own best interests, while it will afford a proof of a friendly disposition toward this country, which will be duly appreciated. (Millard Fillmore, First Annual Message to Congress, 2 December 1850)",
    questions: [
      "What does Fillmore want, and for whom?",
      "Fillmore says Peru would \"promote its own best interests\" by removing \"restraints on this traffic\" (limits on this trade). Peru's government owned the guano and took most of the profit from selling it. Why might Peru's leaders have disagreed with him?",
      "Guano came from a coast where it almost never rains. Use this source and that fact to explain how an environmental factor helped connect Peru to farmers in the United States."
    ]
  },

  beInTheRoom: {
    url: "",
    desc: "See the renderer config."
  }

};
