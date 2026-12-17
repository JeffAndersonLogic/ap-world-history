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
 * Topic 6.5, Economic Imperialism. Hand-owned since the 2026-12-13 build, as
 * 6.1's to 6.4's lesson data are: scripts/build-unit6.js no longer writes this
 * file, and still writes 6.5's renderer config (Evidence Lab cards, BeInTheRoom
 * link, class presentation), First & 10, shell and room.
 *
 * Built from the CED (scripts/lib/ced-source/unit-6.js, p. 120) and
 * docs/TOPIC-6-5-STORY-DRAFT.md. Every material claim on this page is a row in
 * docs/TOPIC-6-5-CLAIM-LEDGER.md.
 */
window.BEHISTORICAL_LESSON = {

  meta: {
    course: "AP WORLD HISTORY",
    unit: "Unit 6: Consequences of Industrialization",
    topic: "Topic 6.5",
    title: "Economic Imperialism",
    subtitle: "Explain how various economic factors contributed to the development of the global economy from 1750 to 1900.",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },

  learningTargets: [
    {
      target: "I can explain how industrial states and their businesses practiced economic imperialism, primarily in Asia and Latin America, using China after the Opium Wars and the port of Buenos Aires.",
      kc: "KC-5.2.I.E, economic imperialism by states and businesses"
    },
    {
      target: "I can explain how trade in some commodities (opium, cotton and palm oil) was organized so that merchants and companies based in Europe and the United States had a distinct economic advantage.",
      kc: "KC-5.1.II.C, commodity trades organized for European and American advantage"
    },
    {
      target: "I can explain how various economic factors contributed to the development of the global economy from 1750 to 1900.",
      kc: "Unit 6 Learning Objective E, economic factors and the global economy"
    }
  ],

  successCriteria: [
    {
      criteria: "I can explain how Britain, and later France, gained power over China's trade (the opium trade, the Opium Wars and the unequal treaties) and how British money built the Buenos Aires docks and railways, and say what China and Argentina kept.",
      kc: "China and Argentina: control without ruling"
    },
    {
      criteria: "I can explain, for opium or palm oil, which steps of its trade (the ships, the loans, the market, the factories) merchants and companies in Europe or the United States controlled, and what happened when someone challenged them.",
      kc: "Who organized the trade"
    },
    {
      criteria: "I can explain the causal chain for two cases from different regions: the economic push, the tool, and who set the terms and gained.",
      kc: "Causation: push, tool, who set the terms"
    }
  ],

  collegeBoardKeyConcepts: [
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
      illustrativeExamples: ["Britain and France expanding their influence in China through the Opium Wars", "The construction of the Port of Buenos Aires with the support of British firms"]
    },
    {
      code: "KC-5.1.II.C",
      theme: "Economic Systems",
      text: "Trade in some commodities was organized in a way that gave merchants and companies based in Europe and the U.S. a distinct economic advantage.",
      illustrativeExamples: ["Opium produced in the Middle East or South Asia and exported to China", "Cotton grown in South Asia and Egypt and exported to Great Britain and other European countries", "Palm oil produced in sub-Saharan Africa and exported to European countries", "Copper extracted in Chile"]
    }
  ],

  stableImages: {
    map:             '../assets/images/instructional-maps/topic-6-5.svg',
    first10:         '../assets/images/module-art/unit-6/topic-6-5/first10.svg',
    contentDelivery: '../assets/images/module-art/unit-6/topic-6-5/contentdelivery.svg',
    beSurreal:       '../assets/images/module-art/unit-6/topic-6-5/besurreal.svg',
    skill:           '../assets/images/module-art/unit-6/topic-6-5/skill.svg',
    checkpoint1:     '../assets/images/module-art/unit-6/topic-6-5/checkpoint1.svg',
    evidence:        '../assets/images/module-art/unit-6/topic-6-5/evidence.svg',
    source:          '../assets/images/module-art/unit-6/topic-6-5/source.svg',
    beInTheRoom:     '../assets/images/module-art/unit-6/topic-6-5/beintheroom.svg',
    checkpoint2:     '../assets/images/module-art/unit-6/topic-6-5/checkpoint2.svg'
  },

  map: {
    title: "Map: Who Set the Terms? 1750 to 1900",
    intro: "This map marks the places this topic follows. Shaded regions mark China, Argentina, Egypt, India and the Niger Delta, and the key says what happened in each and who set the terms. Dots mark places named in the topic. The numbered arrows show four flows: opium, British money, cotton and palm oil. Notice which places were ruled as colonies and which were not.",
    url: "../assets/images/instructional-maps/topic-6-5.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-6-5.svg",
    caption: "BeHistorical reference map. Shaded regions mark places named in this topic, not borders; dots mark places named in the topic. Places are approximate.",
    notes: [
      "Find India and Calcutta. The East India Company controlled opium growing in Bengal and sold the opium at auction in Calcutta. India was ruled by the British.",
      "Follow arrow 1 to China. Find Canton, where Lin Zexu seized the opium in 1839, and Hong Kong, given to Britain in 1842. China was not a colony: it kept its emperor.",
      "Find Argentina and Buenos Aires. Follow arrow 2: British money built its docks and much of its railways. Argentina was not a colony either.",
      "Find Egypt. Follow arrow 3: cotton went to Britain. Egypt borrowed from European banks, and Britain occupied it in 1882.",
      "Find the Niger Delta and Opobo. Follow arrow 4: palm oil went to Britain, mostly to Liverpool. Jaja of Opobo was sent into exile in 1887.",
      "Use the key: which of these places kept their own governments, which were ruled by Britain, and which came under British protection or occupation?"
    ],
    key: [
      { label: "China (Qing Empire)", detail: "Not a colony. Opium smuggled in by British and American merchants; the Opium Wars, 1839 to 1842 and 1856 to 1860; unequal treaties set its tariffs and opened treaty ports." },
      { label: "Argentina", detail: "Not a colony. British money and a British engineer's plan built the Buenos Aires docks, 1887 to 1897; British companies owned many of its railways." },
      { label: "Egypt", detail: "Not a colony: an Ottoman province with its own ruler, the khedive. Loans from European banks for railways, canals and the Suez Canal (1869); a commission acting for its European creditors from 1876; occupied by Britain from 1882, but not annexed." },
      { label: "India", detail: "Ruled by the British. Opium grown in Bengal for China; raw cotton sent to Britain, British machine-made cloth sold back." },
      { label: "Niger Delta (West Africa)", detail: "African trading states, among them Jaja's Opobo. Palm oil gathered by African brokers, shipped and sold by British firms. Jaja signed a British treaty of protection in 1884; Britain declared a protectorate over the coast in 1885 and exiled Jaja in 1887." },
      { label: "Britain (where the arrows start and end)", detail: "The factories, banks, ships and markets: where the money came from and where most of the profit went." }
    ],
    prompt: "Pick two places on the map that kept their own governments: China, Argentina or Egypt (Egypt kept its own ruler even under British occupation). For each, who set the terms of its trade, and how?"
  },

  deepReading: {
    title: "Control Without a Flag",
    desc: "A deeper companion on the four cases of this topic: how the opium trade was organized and why the treaties that ended the Opium Wars were about tariffs and ports, how British money built the Buenos Aires docks and why historians still argue whether Argentina was part of an empire, how debt turned into occupation in Egypt, and why the British exiled Jaja of Opobo. It ends on copper in Chile, a reminder that the College Board says some commodities, not all. Optional.",
    url: "deep-reading-topic-6-5-economic-imperialism.html"
  },

  first10: {
    title: "First & 10: Who Set the Terms?",
    embedUrl: "first-and-10-topic-6-5-economic-imperialism-capture.html",
    note: "Read the First & 10 story, answer the three questions, then return to the 6.5 lesson path."
  },

  lecture: {
    title: "Lecture: Who Set the Terms?",
    intro: "An industrial country did not have to rule a place to control its trade. These cards follow four cases: China, Argentina, Egypt and the palm oil trade. For each, ask three questions: What was the push? What was the tool? Who set the terms?",
    segments: [
      {
        title: "A Trade Without a Flag",
        bullets: [
          "**The push:** by the 1800s Britain's factories sold much of what they made abroad, above all cotton cloth. Industrial countries wanted **buyers** for their goods, **cheap raw materials**, and places for **investment**: putting money into a business, a loan or a project abroad to earn a profit.",
          "**Economic imperialism:** when an industrial state or its businesses control another country's trade or money without ruling it as a colony.",
          "**Where:** the College Board says \"primarily in Asia and Latin America\". Two of the clearest cases are places whose own governments still ruled: China's Qing Empire and the new republics of Latin America. Primarily means mostly, not only: Egypt is a case too."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "China: Tea, Silver and Opium",
        bullets: [
          "**The push:** people in Britain drank more and more Chinese tea, but China wanted few British goods, so British merchants paid in silver. They needed something China would buy.",
          "**The trade, organized:** the **East India Company** controlled **opium** growing in Bengal as a monopoly and sold it at auction in Calcutta to private merchants, many of them British, who smuggled it into China, where it was banned. American merchants carried opium from the Ottoman Empire.",
          "**How much:** about 4,000 chests a year in 1790; about 40,000 by the late 1830s. Chinese officials blamed opium for addiction and for silver flowing out of China."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "Lin Zexu and the First Opium War",
        bullets: [
          "**1839:** the emperor's commissioner, **Lin Zexu**, seized more than 20,000 chests of opium from foreign merchants at Canton and destroyed it.",
          "**The war (1839 to 1842):** Britain sent warships. British steam warships and guns, among them the East India Company's iron steamship *Nemesis*, beat China's war junks and forts.",
          "**Notice:** a company controlled the opium, merchants carried it, and a company's warship helped win the war. Economic imperialism was practiced by states **and** businesses."
        ],
        image: {
          title: "The Nemesis destroying Chinese war junks, Anson's Bay, 7 January 1841",
          url: "../assets/images/commons/the-hon-e-i-co-iron-steam-ship-nemesis-with-boats-of-sulphur-calliope-30f381.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:The_Hon._E.I._Co._Iron_Steam_Ship_Nemesis,_..._with_boats_of_Sulphur,_Calliope,_Larne_and_Starling,_destroying_the_Chinese_War_Junks,_in_Anson's_Bay,_Jany_7th_1841_PAH8893.jpg",
          caption: "Print painted and engraved by Edward Duncan, published in London in 1843 and dedicated to the directors of the East India Company, whose iron steamship Nemesis it shows. National Maritime Museum, Greenwich. A British picture made for the Company: a point of view, not a neutral record."
        }
      },
      {
        title: "The Unequal Treaties",
        bullets: [
          "**Treaty of Nanjing (1842):** China opened five **treaty ports** to British merchants, gave Hong Kong to Britain, paid $21 million (six million for the opium), ended the old Canton system, and promised a fixed, published **tariff**.",
          "**1843:** low tariffs (five percent on goods the list did not name); **extraterritoriality** (British subjects tried in British consuls' courts, not Chinese courts); and any right China gave another country.",
          "**Second Opium War (1856 to 1860):** **Britain and France** forced eleven more treaty ports, foreign diplomats in Beijing, and a legal opium trade. China kept its emperor and its government, but could no longer set its own tariffs, judge foreigners on its soil, or keep opium out."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "Argentina: A Port Built With British Money",
        bullets: [
          "**The problem:** Buenos Aires sat on a wide, shallow river. Big ships anchored about twelve miles out, and goods came ashore in small boats or carts driven into the water.",
          "**The tool, investment:** in 1882 Argentina's Congress approved **Eduardo Madero**'s plan, drawn by the British engineer Sir John Hawkshaw, with money raised in London through **Barings** bank. The docks were built from 1887 to 1897. British companies built and owned many of Argentina's railways, most of them by the early 1900s, and the main lines ran to the port.",
          "**Who gained:** Argentina, independent since 1816, was no one's colony; its leaders invited the money and its landowners grew rich. But the loans were owed in London, and when the boom collapsed in 1890, Barings nearly went bankrupt and Argentina's economy shrank by about a tenth. Historians still argue whether this was empire."
        ],
        image: {
          title: "Dock 1 of the Madero port, Buenos Aires, about 1900",
          url: "../assets/images/commons/puerto-madero-silos-1900-fec157.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Puerto_madero_silos_1900.jpg",
          caption: "Photograph, about 1900, photographer unknown. Brick warehouses and hydraulic cranes along Dock 1 (the sign reads \"DIQUE-1 SECCION-4\"), with horse-drawn carts on the quay. The file is named \"silos\", but it shows warehouses."
        }
      },
      {
        title: "Cotton: India and Egypt",
        bullets: [
          "**India:** once the world's great maker of cotton cloth; by the mid-1800s it sent raw cotton to Britain and bought British machine-made cloth (Topic 5.4).",
          "**Egypt:** cotton became by far the largest part of what Egypt sold abroad. European firms ran the export houses of Alexandria, which bought the crop for shipment overseas, and the banks that financed them.",
          "**The organized advantage:** the steps that made the most money (lending, shipping, spinning and weaving) were in European hands."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "Egypt: Debt, Then an Army",
        bullets: [
          "**Loans:** Egypt's ruler, Isma'il, borrowed huge sums from European banks for railways and canals and to finish the Suez Canal, opened in 1869.",
          "**Debt:** in 1875 he sold Egypt's canal shares to Britain. In 1876 a commission acting for Egypt's European **creditors**, the banks and people the debt was owed to, began overseeing Egypt's debts.",
          "**Then force:** in 1882, after a revolt led by Ahmed Urabi, Britain invaded and occupied Egypt. Control through debt ended in an army."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "Palm Oil and Jaja of Opobo",
        bullets: [
          "**Who ran what:** African brokers ran the palm oil trade inland, but European firms owned the ships, and the oil was sold in Britain, above all in Liverpool.",
          "**The challenge:** when prices fell in the 1880s, British firms wanted to buy straight from the producers. **Jaja of Opobo**, enslaved as a boy and later a broker-king, sold palm oil directly to British buyers and taxed British traders.",
          "**The answer:** in 1887 a British vice-consul invited him to talks, seized him aboard a British ship, and had him exiled, in the end to the Caribbean. In 1886 Britain had chartered the Royal Niger Company to run the trade of the Niger."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "Whoever Set the Terms Kept the Advantage",
        bullets: [
          "**The push:** factories that needed buyers and raw materials, merchants who needed something to sell, banks with money to lend.",
          "**The tools:** warships and unequal treaties (China), loans and investment (Argentina, Egypt), control of the ships, credit and markets (opium, cotton, palm oil), and force when those were not enough.",
          "**What came next:** much of Asia, Latin America and Africa sold raw goods and bought finished goods, while the most profitable steps of the trade stayed in Europe and the United States. Not every trade worked this way: the College Board says \"some commodities\"."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      }
    ],
    videos: [
      {
        title: "Heimler's History: AP World Topic 6.5, Economic Imperialism (search)",
        url: "https://www.youtube.com/results?search_query=Heimler+AP+World+6.5+economic+imperialism",
        prompt: "Listen for one case in Asia and one in Latin America. For each, who set the terms of trade, and how?"
      }
    ]
  },

  beSurreal: {
    title: "BeSurreal: A Cup of Tea",
    desc: "London, the 1830s. You lift a cup of tea, and it starts to tell you what it cost.",
    intro: "It is a cold afternoon in London in the 1830s, and you sit down with a cup of tea, as people all over Britain do every day. As you lift it, it seems to speak. The leaves came from China, it says, and for years British merchants paid for them in silver, because China wanted few British goods. Then they found something China would buy: opium, grown in Bengal under the East India Company's monopoly, sold at auction in Calcutta, and smuggled into China by private merchants. Now, the tea says, the silver flows the other way. And China's emperor has just sent a commissioner to Canton to stop the opium.",
    detail: "About 4,000 chests of opium a year came into China in 1790. By the late 1830s it was about 40,000.",
    prompt: "Trace the cup of tea back through the trade. What did Britain want from China, and what did China want from Britain? How did opium change who paid whom? Then predict: what will happen when China tries to stop the opium, and who will set the terms?"
  },

  skillBuilder: {
    label: "Contextualization practice",
    title: "Put the Buenos Aires Docks Inside the Bigger Story",
    intro: "Topic 6.5's skill is contextualization: take one specific thing, here the new docks of Buenos Aires, and explain the bigger historical story it is part of, and how that story helps explain it. Context is not just \"what came before.\" It has to explain why the specific thing happened. Watch the move on an example from everyday life, then use it on the docks.",
    steps: [
      { label: "Name the specific thing", text: "Say exactly what it is, who did it, where and when. Example: in 2023, a small town builds a big new parking lot next to its train station." },
      { label: "Name the bigger story", text: "Say what larger development was going on at the same time. Example: more and more people in the town were taking the train to jobs in the city." },
      { label: "Connect them", text: "Say how the bigger story explains the specific thing. Example: \"Because more people were commuting to the city by train, the town built a lot for the cars they left at the station.\"" },
      { label: "Write it in one sentence", text: "Use this frame: \"[Specific thing] happened inside [bigger story]: [how the bigger story explains it].\"" }
    ],
    prompt: "Now do it with the Buenos Aires docks. Open the card \"The Buenos Aires docks in the 1911 Britannica\" in Module 07, the Evidence Lab. First, describe the specific thing in your own words: what was built, where, when, and who designed and paid for it (the card tells you who drew the plans; the First & 10 tells you who raised the money). Second, name ONE bigger story the docks are part of: Argentina's growing export trade with Europe, first in wool and hides, later in beef (Topic 6.4) and wheat, or British banks and investors looking for places to invest their money abroad. Third, explain how that bigger story helps explain why the docks were built, and why with British money. Fourth, write one sentence with the frame.",
    criteria: [
      "I described the specific thing: what was built, where, when, and who designed and paid for it.",
      "I named one bigger story the docks are part of, with a detail from Topic 6.4 or 6.5.",
      "I explained how that bigger story helps explain why the docks were built with British money.",
      "I wrote one sentence with the frame."
    ]
  },

  checkpoints: [
    {
      title: "Checkpoint 1: Control Without a Flag",
      subtitle: "Checks Learning Targets 1 and 2 and Success Criteria 1 and 2.",
      cardDesc: "How industrial states and their businesses set the terms of trade in China and Argentina without ruling them, and how the trade in opium, cotton or palm oil was organized to give merchants and companies in Europe and the United States the advantage.",
      learningTargets: [
        "I can explain how industrial states and their businesses practiced economic imperialism, primarily in Asia and Latin America, using China after the Opium Wars and the port of Buenos Aires.",
        "I can explain how trade in some commodities (opium, cotton and palm oil) was organized so that merchants and companies based in Europe and the United States had a distinct economic advantage."
      ],
      successCriteria: [
        "I can explain how Britain, and later France, gained power over China's trade (the opium trade, the Opium Wars and the unequal treaties) and how British money built the Buenos Aires docks and railways, and say what China and Argentina kept.",
        "I can explain, for opium or palm oil, which steps of its trade (the ships, the loans, the market, the factories) merchants and companies in Europe or the United States controlled, and what happened when someone challenged them."
      ],
      prompt: "Answer in four steps. (1) Explain what economic imperialism means, and how it is different from ruling a place as a colony. (2) China: explain how the opium trade, the Opium Wars and the unequal treaties let Britain, and later France, set the terms of China's trade. Name TWO things China could no longer control, and one thing it kept. (3) Argentina: explain how British engineers, banks and companies built the Buenos Aires docks and railways, say one thing Argentina kept, and say one reason historians argue about whether this was empire. (4) Choose ONE commodity: opium or palm oil. Explain which steps of its trade merchants or companies in Europe or the United States controlled, and what happened when someone challenged them.",
      responseType: "Checkpoint 1",
      skill: "Causation",
      terms: ["economic imperialism", "colony", "without ruling", "industrial", "states", "businesses", "company", "companies", "merchants", "China", "Qing", "emperor", "opium", "tea", "silver", "East India Company", "Bengal", "Calcutta", "smuggled", "Lin Zexu", "1839", "Canton", "Opium War", "Opium Wars", "Nemesis", "Treaty of Nanjing", "1842", "unequal treaty", "unequal treaties", "treaty port", "treaty ports", "Hong Kong", "tariff", "tariffs", "extraterritoriality", "France", "1856", "1860", "Argentina", "Buenos Aires", "docks", "port", "Madero", "Hawkshaw", "Barings", "London", "railways", "investment", "loans", "landowners", "1890", "cotton", "India", "Egypt", "Alexandria", "banks", "ships", "palm oil", "Liverpool", "Jaja", "Opobo", "1887", "exile", "advantage"],
      focus: ["Define economic imperialism against colonial rule.", "China: the opium trade, the wars and the treaties; what China lost and kept.", "Argentina: British money, docks and railways; why historians argue.", "One commodity: which steps were controlled, and what happened to a challenger."]
    },
    {
      title: "Checkpoint 2: Whoever Set the Terms",
      subtitle: "Checks Learning Target 3 and Success Criterion 3, and Unit 6 Learning Objective E: explain how various economic factors contributed to the development of the global economy from 1750 to 1900.",
      cardDesc: "Explain how economic factors pushed industrial states and their businesses to control trade they did not rule, the tools they used, and what that meant for the world economy by 1900.",
      learningTargets: [
        "I can explain how various economic factors contributed to the development of the global economy from 1750 to 1900."
      ],
      successCriteria: [
        "I can explain the causal chain for two cases from different regions: the economic push, the tool, and who set the terms and gained."
      ],
      prompt: "Explain how various economic factors contributed to the development of the global economy from 1750 to 1900. (1) Name TWO economic factors that pushed industrial states and their businesses to reach for other countries' trade (for example: factories that needed buyers or raw materials, merchants who needed something to sell, banks with money to lend). (2) Choose TWO cases from different regions (China, Argentina, Egypt or the palm oil trade). For each, explain the tool used to set the terms of trade: war and treaties, loans and investment, or control of the ships, credit and markets. (3) For each case, explain who gained most, and what the people of that place kept or gained. (4) Finish with one sentence on what the world economy looked like by 1900 because of this. Connect each step with because, so, or which led to.",
      responseType: "Checkpoint 2",
      skill: "Causation",
      terms: ["economic", "factor", "factors", "push", "because", "so", "led to", "which led to", "caused", "factories", "buyers", "markets", "raw materials", "merchants", "banks", "money", "invest", "investment", "loans", "lend", "debt", "creditors", "tool", "war", "warships", "treaty", "treaties", "unequal", "tariff", "ports", "ships", "credit", "control", "terms", "advantage", "profit", "profits", "gained", "China", "opium", "Argentina", "Buenos Aires", "Barings", "railways", "Egypt", "Suez", "1882", "cotton", "palm oil", "Liverpool", "Jaja", "world economy", "global economy", "finished goods", "Europe", "United States", "Britain", "colony", "flag"],
      focus: ["Name two economic factors behind the push.", "For two cases, explain the tool that set the terms.", "Say who gained most, and what the place kept or gained.", "End on what the world economy looked like by 1900."]
    }
  ],

  images: [],

  evidenceLab: {
    title: "Evidence Lab: Who Set the Terms?",
    task: "The Evidence Lab cards are set in the renderer config.",
    prompt: "See the Evidence Lab cards."
  },

  primarySource: {
    title: "Primary Source: The Treaty of Nanjing (1842)",
    intro: "The Treaty of Nanjing ended the first Opium War. Britain's and China's representatives signed it on 29 August 1842, aboard a British warship, the Cornwallis, at Nanjing (which the British spelled Nanking). These are parts of five of its articles, in the treaty's own English words. Some of the old words, in plain English: \"mercantile pursuits\" means trading; \"molestation\" means being bothered; \"cedes\" means gives up; \"in perpetuity\" means forever; \"delivered up\" means handed over; \"Hong Merchants (or Cohong)\" were the Chinese merchants licensed to trade with foreigners at Canton; \"Tariff\" means a list of taxes on goods coming in or going out; \"promulgated\" means announced.",
    text: "Article 2. His Majesty the Emperor of China agrees, that British Subjects, with their families and establishments, shall be allowed to reside, for the purpose of carrying on their mercantile pursuits, without molestation or restraint, at the cities and towns of Canton, Amoy, Foochowfoo, Ningpo, and Shanghai ... Article 3. ... His Majesty the Emperor of China cedes to Her Majesty the Queen of Great Britain, &c., the Island of Hong-Kong, to be possessed in perpetuity by Her Britannic Majesty, Her Heirs and Successors ... Article 4. The Emperor of China agrees to pay the sum of Six Millions of Dollars as the value of the opium which was delivered up at Canton in the month of March, 1839 ... Article 5. The Government of China, having compelled the British Merchants trading at Canton to deal exclusively with certain Chinese Merchants, called Hong Merchants (or Cohong) ... the Emperor of China agrees to abolish that practice in future at all Ports where British Merchants may reside, and to permit them to carry on their mercantile transactions with whatever persons they please ... Article 10. His Majesty the Emperor of China agrees to establish at all the Ports which are, by the 2nd Article of this Treaty, to be thrown open for the resort of British Merchants, a fair and regular Tariff of Export and Import Customs and other Dues, which Tariff shall be publicly notified and promulgated for general information ... (Treaty of Nanking, 29 August 1842)",
    questions: [
      "List what China agrees to do in these five articles. Which of them are about trade?",
      "Article 5 says China had \"compelled\" British merchants to trade only with the Hong Merchants. Whose point of view does the word \"compelled\" show, and what does that tell you about who set the terms?",
      "China kept its emperor and its government after this treaty. Use two articles to explain how Britain still gained power over China's trade without ruling China."
    ]
  },

  beInTheRoom: {
    url: "",
    desc: "See the renderer config."
  }

};
