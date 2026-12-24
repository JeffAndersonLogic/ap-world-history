(() => {
  const brandCss = '../assets/css/behistorical-brand-lock.css';
  if (!document.querySelector(`link[href="${brandCss}"]`)) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = brandCss;
    document.head.appendChild(link);
  }
  const topLogo = document.querySelector('.brand-mini');
  if (topLogo) {
    topLogo.href = '../index.html';
    topLogo.setAttribute('aria-label', 'Return to BeHistorical landing page');
  }
  const heroLogoFrame = document.querySelector('.hero .logo-frame');
  if (heroLogoFrame && !heroLogoFrame.closest('a')) {
    const homeLink = document.createElement('a');
    homeLink.href = '../index.html';
    homeLink.className = 'logo-home-link';
    homeLink.setAttribute('aria-label', 'Return to BeHistorical landing page');
    homeLink.style.display = 'inline-block';
    heroLogoFrame.parentNode.insertBefore(homeLink, heroLogoFrame);
    homeLink.appendChild(heroLogoFrame);
  }
})();

// Combined lesson: Topics 6.4 and 6.5 on one page (docs/claude/combined-lessons.md).
// meta.topic is the internal id; students see "Topics 6.4 and 6.5", which the
// renderer derives from scripts/lib/combined-lessons.js. Story:
// docs/TOPIC-6-45-STORY-DRAFT.md. The original 6.4 and 6.5 pages are untouched.
window.BEHISTORICAL_LESSON = {
  meta: {
    course: "AP WORLD HISTORY",
    unit: "Unit 6: Consequences of Industrialization",
    topic: "Topic 6.45",
    title: "What the Land Gave, Who Set the Terms",
    subtitle: "Factories and cities wanted what other places could grow, dig or graze. The land decided what a place could sell. Factories and cities decided how much. Whoever set the terms kept the advantage.",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },
  learningTargets: [
    {
      target: "I can explain how factories' need for raw materials and cities' need for food turned regions around the world into export economies, what the land, water or climate gave each one, and what the profits bought.",
      kc: "KC-5.1.II.A",
      theme: "Humans and the Environments"
    },
    {
      target: "I can explain how industrial states and their businesses practiced economic imperialism, primarily in Asia and Latin America, and how trade in some commodities was organized to give merchants and companies in Europe and the United States the advantage.",
      kc: "KC-5.2.I.E; KC-5.1.II.C",
      theme: "Economic Systems"
    },
    {
      target: "I can explain how environmental factors and economic factors together shaped the global economy from 1750 to 1900, and what continued and what changed from the older pattern of trade.",
      kc: "Unit 6: Learning Objectives D and E",
      theme: "Humans and the Environments; Economic Systems"
    }
  ],
  successCriteria: [
    {
      criteria: "I can name both kinds of demand, describe one crop, one resource taken from the land and one food sold abroad (where, and what the land gave each), and say what the profits bought.",
      kc: "KC-5.1.II.A",
      theme: "Humans and the Environments"
    },
    {
      criteria: "I can explain how economic imperialism is different from ruling a colony, use China to show what a country could lose and keep, and explain which steps of one commodity's trade were controlled from Europe or the United States.",
      kc: "KC-5.2.I.E; KC-5.1.II.C",
      theme: "Economic Systems"
    },
    {
      criteria: "I can follow one export from the land to the terms (what the land gave, who wanted it, the push, the tool, who gained most, and what its people kept or gained), and name one continuity and one change since Unit 4.",
      kc: "Unit 6: Learning Objectives D and E",
      theme: "Humans and the Environments; Economic Systems"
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
      illustrativeExamples: [
        "Cotton production in Egypt",
        "Rubber extraction in the Amazon and the Congo basin",
        "The palm oil trade in West Africa",
        "The guano industries in Peru and Chile",
        "Meat from Argentina and Uruguay",
        "Diamonds from Africa"
      ]
    },
    {
      code: "Unit 6: Learning Objective E",
      theme: "Learning Objective",
      text: "Explain how various economic factors contributed to the development of the global economy from 1750 to 1900.",
      illustrativeExamples: []
    },
    {
      code: "KC-5.2.I.E",
      theme: "Economic Systems",
      text: "Industrialized states and businesses within those states practiced economic imperialism primarily in Asia and Latin America.",
      illustrativeExamples: [
        "Britain and France expanding their influence in China through the Opium Wars",
        "The construction of the Port of Buenos Aires with the support of British firms"
      ]
    },
    {
      code: "KC-5.1.II.C",
      theme: "Economic Systems",
      text: "Trade in some commodities was organized in a way that gave merchants and companies based in Europe and the U.S. a distinct economic advantage.",
      illustrativeExamples: [
        "Opium produced in the Middle East or South Asia and exported to China",
        "Cotton grown in South Asia and Egypt and exported to Great Britain and other European countries",
        "Palm oil produced in sub-Saharan Africa and exported to European countries",
        "Copper extracted in Chile"
      ]
    }
  ],
  lecture: {
    title: "What the Land Gave, Who Set the Terms",
    intro: "Use these cards to follow the goods from the ground to the people who set the terms. For each export, ask what the land gave and who wanted it. Then ask who decided the price, the ships, the loans and the rules, and how.",
    videos: [
      {
        title: "Heimler's History: AP World Topic 6.4, Global Economic Development (search)",
        url: "https://www.youtube.com/results?search_query=Heimler+AP+World+6.4+global+economic+development",
        prompt: "Listen for two exports from different places. For each, what did the land give, and who wanted it?"
      },
      {
        title: "Heimler's History: AP World Topic 6.5, Economic Imperialism (search)",
        url: "https://www.youtube.com/results?search_query=Heimler+AP+World+6.5+economic+imperialism",
        prompt: "Listen for one case in Asia and one in Latin America. For each, who set the terms of trade, and how?"
      }
    ],
    segments: [
      {
        title: "Hungry Factories, Hungry Cities",
        bullets: [
          "**Factories:** Britain's factories made cloth, soap, machines and rails. They needed **raw materials**, and many could not be grown or dug in Britain: cotton, oils, and later rubber.",
          "**Cities:** by 1851 more than half the people of England and Wales lived in towns, and people in towns buy their food.",
          "**Export economies:** whole regions around the world came to specialize in one or two goods grown or dug for sale abroad. What each could sell depended on its land, water and climate."
        ],
        image: {
          title: "",
          url: "",
          sourceUrl: "",
          caption: "BeHistorical topic artwork, not a historical picture."
        }
      },
      {
        title: "Crops for Factories: Cotton and Palm Oil",
        bullets: [
          "**Egypt, cotton.** Nile water and strong sun. From the 1820s **Muhammad Ali** made farmers grow a long-fibered cotton British spinners prized. When the **American Civil War** (1861 to 1865) cut off cotton from the United States South, prices soared and Egypt planted far more. After the war, prices fell.",
          "**West Africa, palm oil.** Oil palms of the forest belt, many in groves that villages tended. After Britain ended its own slave trade in 1807, its merchants bought more and more, for soap, candles and machine grease: from under 200 tons a year in the late 1790s to more than 30,000 by the early 1850s.",
          "African producers pressed the oil, and African **brokers** carried it to the coast. Palm oil was old in West Africa. The buyer was new."
        ],
        image: {
          title: "",
          url: "",
          sourceUrl: "",
          caption: "BeHistorical topic artwork, not a historical picture."
        }
      },
      {
        title: "Taken From the Land: Rubber, Guano, Diamonds",
        bullets: [
          "**Rubber** came from wild trees in the Amazon and wild vines in the Congo basin. In the Congo, King **Leopold II**'s own state claimed the forests' rubber from 1891 and forced villages to bring it in, punishing those who brought too little with beatings, hostage-taking and killing.",
          "**Guano**, dried seabird droppings, piled up on Peru's coast because it almost never rains there. From the 1840s farmers in Britain and the United States bought it as **fertilizer**. **Peru's government owned the guano and controlled its sale.**",
          "**Diamonds** lay in old volcanic rock at **Kimberley** in South Africa, where miners rushed in 1871. By 1889 one company, De Beers, controlled all the Kimberley mines."
        ],
        image: {
          title: "",
          url: "",
          sourceUrl: "",
          caption: "BeHistorical topic artwork, not a historical picture."
        }
      },
      {
        title: "Food for Cities, and What Came Back",
        bullets: [
          "**Meat:** cattle grazed all year on the **pampas** of Argentina and Uruguay. At first they were worth their hides and salted beef. From 1877 ships with freezing machines carried frozen meat across the Atlantic, and from the 1880s to Britain's cities.",
          "**What the profits bought:** **finished goods** from the industrial countries, such as cloth, tools, guns, rails and locomotives.",
          "**Old:** raw goods out, finished goods back, as silver and sugar had flowed from the Americas since the 1500s (Unit 4). **New:** what the goods were for, how much moved and how fast, and the places drawn in, many of them not colonies."
        ],
        image: {
          title: "",
          url: "",
          sourceUrl: "",
          caption: "BeHistorical topic artwork, not a historical picture."
        }
      },
      {
        title: "A Trade Without a Flag",
        bullets: [
          "**The push:** industrial countries wanted buyers for what their factories made, cheap raw materials, and places for **investment**, putting money into a business, a loan or a project abroad to earn a profit.",
          "**Economic imperialism:** when an industrial state or its businesses control another country's trade or money without ruling it.",
          "**Where:** the College Board says \"primarily in Asia and Latin America.\" Primarily means mostly, not only."
        ],
        image: {
          title: "",
          url: "",
          sourceUrl: "",
          caption: "BeHistorical topic artwork, not a historical picture."
        }
      },
      {
        title: "China: Warships and Unequal Treaties",
        bullets: [
          "Britain paid silver for tea until its merchants found **opium**. The **East India Company** controlled opium growing in Bengal as a monopoly and sold it at auction; private merchants smuggled it into China, where it was banned. American merchants carried opium from the Ottoman Empire.",
          "In 1839 **Lin Zexu** destroyed more than 20,000 chests. Britain sent warships and won the first **Opium War**. The **Treaty of Nanjing** (1842) opened five ports, gave Hong Kong to Britain, and promised a fixed **tariff**, set low in 1843, when British subjects also got their own courts in China.",
          "In a second war, 1856 to 1860, **Britain, soon joined by France**, forced more: eleven more ports, and opium made legal. China kept its emperor and its government, but could no longer set its own tariffs, judge foreigners on its soil, or keep opium out."
        ],
        image: {
          title: "The Nemesis destroying Chinese war junks, Anson's Bay, 7 January 1841",
          url: "../assets/images/commons/the-hon-e-i-co-iron-steam-ship-nemesis-with-boats-of-sulphur-calliope-30f381.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:The_Hon._E.I._Co._Iron_Steam_Ship_Nemesis,_..._with_boats_of_Sulphur,_Calliope,_Larne_and_Starling,_destroying_the_Chinese_War_Junks,_in_Anson's_Bay,_Jany_7th_1841_PAH8893.jpg",
          caption: "Print painted and engraved by Edward Duncan, published in London in 1843 and dedicated to the directors of the East India Company, whose iron steamship Nemesis it shows. National Maritime Museum, Greenwich. A British picture, sold by a London print publisher: a point of view, not a neutral record."
        }
      },
      {
        title: "Argentina and Egypt: Loans and Debt",
        bullets: [
          "**Argentina** was independent. In 1882 its Congress approved a plan for new docks at Buenos Aires. A British engineer designed them, and the money was raised in London through **Barings** bank. British companies came to own many of its railways. Landowners grew rich on exports, but the loans were owed in London, and when the boom collapsed in 1890 the economy shrank by about a tenth. Historians still argue whether this was empire.",
          "**Egypt** borrowed heavily from European banks during its cotton boom and after it, for railways, canals and the **Suez Canal** (1869). Cotton prices fell; the loans still had to be repaid. In 1875 its ruler, Isma'il, sold Egypt's canal shares to Britain. In 1876 a commission acting for its European **creditors** began overseeing its debts.",
          "In 1882, after a revolt led by Ahmed Urabi, Britain invaded and occupied Egypt. Control through debt ended in an army."
        ],
        image: {
          title: "Dock 1 of the Madero port, Buenos Aires, about 1900",
          url: "../assets/images/commons/puerto-madero-silos-1900-fec157.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Puerto_madero_silos_1900.jpg",
          caption: "Photograph, about 1900, photographer unknown. Brick warehouses and hydraulic cranes along Dock 1 (the sign reads \"DIQUE-1 SECCION-4\"), with horse-drawn carts on the quay."
        }
      },
      {
        title: "Who Ran the Trade? Cotton and Palm Oil",
        bullets: [
          "**Follow the crop past the field.** Growing it was one step. Lending, shipping, selling, spinning and weaving were others.",
          "**Cotton:** India, once the world's great maker of cotton cloth, sent raw cotton to Britain and bought British machine-made cloth. In Egypt, European firms ran Alexandria's export houses and the banks that financed them.",
          "**Palm oil:** European firms owned the ships, and the oil was sold in Britain. British firms wanted to buy straight from the producers, but **Jaja of Opobo**, a broker-king, controlled the trade inland, shipped oil to Britain himself, and taxed British traders. In 1887 a British official invited him to talks, seized him, and had him exiled.",
          "Not every trade worked this way: the College Board says \"**some** commodities.\""
        ],
        image: {
          title: "",
          url: "",
          sourceUrl: "",
          caption: "BeHistorical topic artwork, not a historical picture."
        }
      }
    ]
  },
  map: {
    title: "Map: What the Land Gave, Who Set the Terms, 1750 to 1900",
    url: "../assets/images/instructional-maps/topic-6-45.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-6-45.svg",
    caption: "BeHistorical reference map. Shaded regions mark places this lesson follows, labeled with what each sold; dots mark places named in the lesson. Regions are approximate and are not borders.",
    intro: "Start with the shaded regions: each one is labeled with a good it sold. The key says what the land gave and who set the terms. Arrows 1, 3 and 4 show goods being sold. Arrow 2 shows British money going into Argentina.",
    prompt: "Choose one place whose own government set the terms of its trade and one place where someone else came to set them. For each, what did the land give, and who wanted it? Then follow arrow 2: what moved from Britain to Argentina, and how is it different from what moves on the other arrows?"
  },
  first10: {
    title: "First & 10: What the Land Gave, Who Set the Terms",
    embedUrl: "first-and-10-topic-6-45-what-the-land-gave-who-set-the-terms-capture.html",
    note: "Read the First & 10 story, answer the three questions, then return to the lesson path."
  },
  evidenceLab: {
    title: "Evidence Lab: The Land and the Terms",
    intro: "",
    prompt: "See the Evidence Lab cards.",
    items: []
  },
  primarySource: {
    title: "Primary Source: President Fillmore on Peruvian Guano (1850)",
    intro: "Every year the president of the United States sends Congress a message about the state of the country. In his first one, on 2 December 1850, President Millard Fillmore wrote about guano: dried seabird droppings, dug on islands off the rainless coast of Peru and sold as fertilizer. Peru's government controlled the sale of its guano. This is the paragraph, whole. Some of his words, in plain English: \"the agricultural interest\" means farmers; \"restraints\" means limits; \"this traffic\" means this trade; \"means\" means ways.",
    text: "Peruvian guano has become so desirable an article to the agricultural interest of the United States that it is the duty of the Government to employ all the means properly in its power for the purpose of causing that article to be imported into the country at a reasonable price. Nothing will be omitted on my part toward accomplishing this desirable end. I am persuaded that in removing any restraints on this traffic the Peruvian Government will promote its own best interests, while it will afford a proof of a friendly disposition toward this country, which will be duly appreciated. (Millard Fillmore, First Annual Message to Congress, 2 December 1850)",
    questions: [
      "Who is Fillmore, who is he speaking to, and whose wishes is he speaking for? What does he want?",
      "Fillmore says Peru would \"promote its own best interests\" by removing \"restraints on this traffic\" (limits on this trade). Peru's government owned the guano and controlled its sale. Who was setting the terms of this trade in 1850, and why might Peru's leaders have disagreed with him?",
      "Eight years earlier Britain had also wanted to change another country's terms of trade. Using the lesson, compare how Fillmore tries to get Peru to change its terms with how Britain got China to change its terms in the Treaty of Nanjing. What does the comparison show about how a buyer could change the terms?"
    ]
  },
  beSurreal: {
    title: "BeSurreal: A Bar of Soap",
    desc: "London, the 1880s. You pick up a cheap bar of soap in a corner shop, and it starts to tell you where it came from.",
    intro: "It is a wet evening in London in the 1880s. You work in a factory, and on the way home you stop at a corner shop and buy a bar of soap, cheap enough for a factory worker to afford. As you hold it, it seems to speak. It was made in a soap works in England, it says, but it did not start there. Its oil was pressed from the fruit of palm trees in the forests of West Africa, carried in canoes down the rivers of the Niger Delta by African traders, poured into barrels at the coast and shipped to Liverpool. And the cloth those traders took home in exchange, it adds, was woven in a cotton mill in Lancashire, in the north of England.",
    detail: "In the late 1790s Britain bought under 200 tons of palm oil a year. By the early 1850s it bought more than 30,000 tons a year.",
    prompt: "Trace the bar of soap back to where it began. What did the land give, and who in West Africa did the work? Then ask the soap a harder question, using the reading: who ran the trade on the river, who owned the ships, and what happened in 1887 to a broker-king who sold straight to buyers in Britain? Who was setting the terms by then?"
  },
  beInTheRoom: {
    url: "../beintheroom/unit-6/the-customs-house-loan.html",
    desc: "Buenos Aires needs a real port. Congress must choose between two plans: the merchant Eduardo Madero's, drawn by a British engineer with the money raised in London, and the Argentine engineer Luis Huergo's. You sit with the people who must decide.",
    topicKey: "6.5"
  }
};
