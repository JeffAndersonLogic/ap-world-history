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
 * Topic 6.2, State Expansion. Hand-owned since the 2026-12-08 build, as 6.1's
 * lesson data is: scripts/build-unit6.js no longer writes this file, and still
 * writes 6.2's renderer config (Evidence Lab cards, BeInTheRoom link, class
 * presentation), First & 10, shell and room.
 *
 * Built from the CED (scripts/lib/ced-source/unit-6.js, p. 117) and
 * docs/TOPIC-6-2-STORY-DRAFT.md. Every material claim on this page is a row in
 * docs/TOPIC-6-2-CLAIM-LEDGER.md.
 */
window.BEHISTORICAL_LESSON = {

  meta: {
    course: "AP WORLD HISTORY",
    unit: "Unit 6: Consequences of Industrialization",
    topic: "Topic 6.2",
    title: "State Expansion",
    subtitle: "Compare processes by which state power shifted in various parts of the world from 1750 to 1900.",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },

  learningTargets: [
    {
      target: "I can explain how a state took direct control of a colony that a company or a king had held, and how European states used both war and diplomacy to expand their empires in Africa.",
      kc: "KC-5.2.I.A and KC-5.2.I.C, a government takes over; war and diplomacy in Africa"
    },
    {
      target: "I can explain how European states, the United States and Japan gained lands in Asia and the Pacific as Spain and Portugal faded, how Europeans built settler colonies, and how the United States, Russia and Japan grew by conquering and settling the land next to them.",
      kc: "KC-5.2.I.B, KC-5.2.I.D and KC-5.2.II.B, new powers, settlers and land empires"
    },
    {
      target: "I can compare two processes by which state power shifted between 1750 and 1900: one way they were alike, one way they were different, and why.",
      kc: "Unit 6 Learning Objective B, compare processes by which state power shifted"
    }
  ],

  successCriteria: [
    {
      criteria: "I can name a colony that passed from a company or a king to a government, say who held power before and after, and give one example each of diplomacy and of war in Africa.",
      kc: "A government takes over; war and diplomacy"
    },
    {
      criteria: "I can give a specific example of a new power taking land in Asia or the Pacific and the empire that lost it, of a settler colony, and of a state growing next door, and explain what happened in each.",
      kc: "New powers, settlers and land empires"
    },
    {
      criteria: "I can compare two of these processes with a specific example of each: one similarity, one difference (who held power before, how it changed hands, or who moved in), and a reason for the difference.",
      kc: "Comparison: alike, different, and why"
    }
  ],

  collegeBoardKeyConcepts: [
    {
      code: "Unit 6: Learning Objective B",
      theme: "Learning Objective",
      text: "Compare processes by which state power shifted in various parts of the world from 1750 to 1900.",
      illustrativeExamples: []
    },
    {
      code: "KC-5.2.I.A",
      theme: "Governance",
      text: "Some states with existing colonies strengthened their control over those colonies and in some cases assumed direct control over colonies previously held by non-state entities.",
      illustrativeExamples: ["Shift from the private ownership of the Congo by King Leopold II to the Belgium government", "Shift from the Dutch East India Company to Dutch government control in Indonesia and Southeast Asia"]
    },
    {
      code: "KC-5.2.I.B",
      theme: "Governance",
      text: "European states as well as the United States and Japan acquired territories throughout Asia and the Pacific, while Spanish and Portuguese influence declined.",
      illustrativeExamples: []
    },
    {
      code: "KC-5.2.I.C",
      theme: "Governance",
      text: "Many European states used both warfare and diplomacy to expand their empires in Africa.",
      illustrativeExamples: ["Britain in West Africa", "Belgium in the Congo", "French in West Africa"]
    },
    {
      code: "KC-5.2.I.D",
      theme: "Governance",
      text: "Europeans established settler colonies in some parts of their empires.",
      illustrativeExamples: ["New Zealand"]
    },
    {
      code: "KC-5.2.II.B",
      theme: "Governance",
      text: "The United States, Russia, and Japan expanded their land holdings by conquering and settling neighboring territories.",
      illustrativeExamples: []
    }
  ],

  stableImages: {
    map:             '../assets/images/instructional-maps/topic-6-2.svg',
    first10:         '../assets/images/commons/kongokonferenz-e96b3e.jpg',
    contentDelivery: '../assets/images/commons/voc-faaae0.jpg',
    beSurreal:       '../assets/images/module-art/unit-6/topic-6-2/besurreal.svg',
    skill:           '../assets/images/commons/kongokonferenz-e96b3e.jpg',
    checkpoint1:     '../assets/images/module-art/unit-6/topic-6-2/checkpoint1.svg',
    evidence:        '../assets/images/commons/kongokonferenz-e96b3e.jpg',
    source:          '../assets/images/module-art/unit-6/topic-6-2/source.svg',
    beInTheRoom:     '../assets/images/module-art/unit-6/topic-6-2/beintheroom.svg',
    checkpoint2:     '../assets/images/topics/5-6/kokunimasa-pyongyang-victory-1894.jpg'
  },

  map: {
    title: "Map: Five Roads to Empire, 1750 to 1900",
    intro: "This map marks the places this topic names. Each shaded region or dot is an example of one road by which a state took or held land. Read the key to see which road each place traveled.",
    url: "../assets/images/instructional-maps/topic-6-2.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-6-2.svg",
    caption: "BeHistorical reference map. Shaded regions and dots mark places named in this topic, not borders. Regions are approximate.",
    notes: [
      "Find India, the Dutch East Indies and the Congo. In each, a government took over land that a company or a king had held (Road 1).",
      "Find West Africa. France and Britain used treaties and war there (Road 3). Find Berlin, where the rules for claiming African land were agreed.",
      "Find Taiwan and the Philippines. Japan and the United States took them in treaties at the end of wars, in 1895 and 1898 (Road 2).",
      "Find New Zealand, where settlers came to stay (Road 4).",
      "Find the American West, Central Asia and Hokkaido. Each is next to the state that took it; Hokkaido lies just across a narrow strait from Japan's main island (Road 5)."
    ],
    key: [
      { label: "India", detail: "Road 1: in 1858 the British government took over rule from the British East India Company." },
      { label: "Dutch East Indies", detail: "Road 1: when the Dutch East India Company's charter ran out in 1799, the Dutch government took over its lands." },
      { label: "Congo", detail: "Road 1: King Leopold II's own state from 1885; the Belgian parliament voted to take it over in 1908." },
      { label: "West Africa", detail: "Road 3: France and Britain took land by treaties and by war; French West Africa was formed beginning in 1895." },
      { label: "Berlin", detail: "Road 3: at the Berlin Conference, 1884 to 1885, fourteen states agreed on rules for claiming African land." },
      { label: "Taiwan and the Philippines", detail: "Road 2: China gave Taiwan to Japan in 1895; Spain gave the Philippines to the United States in 1898." },
      { label: "New Zealand", detail: "Road 4: a British settler colony after the Treaty of Waitangi, 1840; by 1858 settlers outnumbered Māori." },
      { label: "American West", detail: "Road 5: the United States bought Louisiana (1803) and took California and the Southwest from Mexico (1848)." },
      { label: "Central Asia", detail: "Road 5: Russia took Tashkent (1865) and Samarkand (1868)." },
      { label: "Hokkaido", detail: "Road 5: Japan formally annexed all of Ezo in 1869, renamed it Hokkaido and sent settlers." }
    ],
    prompt: "Britain ruled India and New Zealand; Russia took Central Asia. Which of these places were far across the ocean from the state that took them, and which were next door? How might that difference change who moved in?"
  },

  deepReading: {
    title: "What Conquest Started to Cost",
    desc: "A deeper companion on what the Berlin Conference actually decided and why its rules started a race, how medicine, steamers, new rifles and taxes raised in the colonies made conquest cheaper, why the Congo Free State was different from an ordinary colony, how direct rule, indirect rule and settler colonies were chosen, and why Japan, Russia and the United States built empires too. Optional, and useful when a checkpoint asks you to compare processes rather than list annexations.",
    url: "deep-reading-topic-6-2-state-expansion.html"
  },

  first10: {
    title: "First & 10: Five Roads to Empire",
    embedUrl: "first-and-10-topic-6-2-state-expansion-capture.html",
    note: "Read the First & 10 story, answer the three questions, then return to the 6.2 lesson path."
  },

  lecture: {
    title: "Lecture: Five Roads to Empire",
    intro: "A map of the world in 1900 shows where empires ended up, not how they got there. These cards follow five roads by which states took and held land between 1750 and 1900. For each, ask three questions: Who held power before? How did it change hands? Who moved in?",
    segments: [
      {
        title: "Road 1: From Company to Government",
        bullets: [
          "Companies such as the **Dutch East India Company** and the **British East India Company** ruled land with their own soldiers. The first road was **a government taking over** from the company.",
          "When the Dutch East India Company's charter ran out on 31 December 1799, the **Dutch government** took over its lands and debts. After Britain held Java during the wars with France (1811 to 1816), the Dutch state ruled again from 1816 and pushed its rule across what is now Indonesia. Across the 1800s, states that held colonies also **tightened control** of them.",
          "After the rebellion of 1857, Parliament ended company rule in India. On 1 November 1858 Queen Victoria's **proclamation** was read across India: the same land, a new ruler. In 1900 Britain took over the Royal Niger Company's lands in West Africa too."
        ],
        image: {
          title: "The Dutch East India Company's warehouse and shipyard, Amsterdam",
          url: "../assets/images/commons/voc-faaae0.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Voc.jpg",
          caption: "An engraving by Joseph Mulder of the Dutch East India Company's warehouse and shipyard in Amsterdam, made for Caspar Commelin's history of the city (first published 1693 to 1694, reissued 1726). A company that ruled colonies was still a business."
        }
      },
      {
        title: "A King's Colony: The Congo",
        bullets: [
          "Before and during the Berlin Conference, 1884 to 1885, the United States and the European powers signed separate agreements accepting King Leopold II's claim to a huge territory in Central Africa. From 1885 the **Congo Free State** was **his own state**, not Belgium's.",
          "His agents forced people to collect wild rubber, with beatings, hostage-taking and killing. Reports from missionaries and from the British consul **Roger Casement** (1904) exposed it.",
          "In 1908 the Belgian parliament voted (the Chamber in August, the Senate in September) to **annex** the Congo. Forced labor went on under Belgian rule."
        ],
        image: {
          title: "",
          url: "",
          sourceUrl: "",
          caption: "BeHistorical topic artwork, not a historical picture. No picture is shown here on purpose."
        }
      },
      {
        title: "Road 2: New Flags over Asia and the Pacific",
        bullets: [
          "Spain and Portugal faded. Britain took Burma; France took Vietnam, Cambodia and Laos; Germany took part of New Guinea in 1884.",
          "**Japan** beat Qing China in 1894 and 1895, and China gave Japan **Taiwan** in the Treaty of Shimonoseki (1895).",
          "The **United States** beat Spain in 1898 and took the **Philippines** and Guam, paying Spain twenty million dollars. Spain sold most of its last Pacific islands to Germany in 1899."
        ],
        image: {
          title: "Japan's army at Pyongyang, 1894",
          url: "../assets/images/topics/5-6/kokunimasa-pyongyang-victory-1894.jpg",
          sourceUrl: "https://www.loc.gov/pictures/item/2008660405/",
          caption: "\"Our army's great victory at Pyongyang Castle,\" a Japanese woodblock print by Utagawa Kokunimasa, 1894 (one sheet of three), celebrating a victory in the war with China that ended with Taiwan becoming Japanese (Library of Congress)."
        }
      },
      {
        title: "Road 3: Africa, War and Diplomacy",
        bullets: [
          "**Diplomacy:** at the **Berlin Conference** fourteen states, with no African state invited, agreed on **rules** for claiming African land. The conference **did not draw Africa's borders**; later treaties did.",
          "**Warfare:** France sent armies inland from Senegal and formed **French West Africa** beginning in 1895. Britain fought the Asante kingdom more than once.",
          "Industrial tools from Unit 5, such as steamships, quinine against malaria and faster-firing rifles, made many of these wars short and one-sided. By 1914 only Ethiopia and Liberia were still independent."
        ],
        image: {
          title: "The Berlin Conference, 1884",
          url: "../assets/images/commons/kongokonferenz-e96b3e.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Kongokonferenz.jpg",
          caption: "A wood engraving of the Berlin Conference after a drawing by the German artist Adalbert von Roessler, 1884, with a map of Africa on the wall."
        }
      },
      {
        title: "Road 4: Settlers Who Came to Stay",
        bullets: [
          "In India around 1900, about a thousand British men in the top civil service, with Indian clerks and an army of mostly Indian soldiers, ruled about 230 million people directly (Indian princes under British oversight ruled about 60 million more), and most British people there expected to go home.",
          "In a **settler colony**, people from the ruling country moved in, took land and stayed. In New Zealand, British officials and Māori chiefs signed the **Treaty of Waitangi** on 6 February 1840. The English and Māori texts did not say the same thing.",
          "By 1858 settlers outnumbered Māori. Wars over authority and land were fought from 1845 to 1872, most in the 1860s, and the government took large areas of Māori land. France settled Algeria after 1830."
        ],
        image: {
          title: "",
          url: "",
          sourceUrl: "",
          caption: "BeHistorical topic artwork, not a historical picture."
        }
      },
      {
        title: "Road 5: Growing Next Door",
        bullets: [
          "The **United States, Russia and Japan** grew by **conquering and settling** the land next to them, building **land empires**.",
          "The United States bought Louisiana (1803), forced Native nations west after the Indian Removal Act (1830), and took California and the Southwest from Mexico (1848). Russia took Tashkent (1865) and Samarkand (1868).",
          "Japan renamed Ezo, just across a narrow strait from its main island, as Hokkaido in 1869 and sent settlers onto Ainu land, and made the Ryukyu kingdom Okinawa Prefecture in 1879."
        ],
        image: {
          title: "The Registan, Samarkand",
          url: "../assets/images/commons/registan-square-samarkand-29049e.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Registan_square_Samarkand.jpg",
          caption: "The Registan square in Samarkand, a modern photograph (Ekrem Canli, CC BY-SA 3.0). Its three madrasas were built between the 1400s and the 1600s; Russian troops took the city in 1868."
        }
      },
      {
        title: "Compare the Roads",
        bullets: [
          "**Alike:** every road ended with **one state ruling land that other people had ruled**.",
          "**Different:** who held power before, how it changed hands (a law, a treaty after a war, a sale, a conquest), and **who moved in** (officials, or settlers who stayed).",
          "One place could travel more than one road: the Congo went from a conference table, to a king's private state, to a government's colony."
        ],
        image: {
          title: "",
          url: "",
          sourceUrl: "",
          caption: "BeHistorical topic artwork, not a historical picture."
        }
      }
    ],
    videos: [
      {
        title: "Heimler's History: AP World Topic 6.2, State Expansion (search)",
        url: "https://www.youtube.com/results?search_query=Heimler+AP+World+6.2+state+expansion",
        prompt: "Listen for two different ways a state gained land, and for one example that was not in Africa."
      }
    ]
  },

  beSurreal: {
    title: "BeSurreal: Same Desk, New Ruler",
    desc: "Calcutta, 1 November 1858. You are a clerk in the East India Company's offices, and today a proclamation says your employer no longer rules India.",
    intro: "You are a clerk in the offices of the East India Company in Calcutta, and you have copied its letters and accounts for eleven years. This morning, 1 November 1858, a proclamation from Queen Victoria is read in the city. It says the Queen has taken upon herself the government of the territories the Company ruled, and that everyone now working for the Company keeps their post. You walk back to your desk. The same ledgers are stacked on it, the same cloth fan swings overhead, the same rains will come next year. Only the name at the top of the paper has changed.",
    detail: "Last year a great rebellion shook northern India, and Parliament in London decided that a company should no longer rule it. Nobody in your office was asked.",
    prompt: "Make a list: what changed in your office today, and what stayed the same? Then explain why a change of ruler can matter even when the border, the land and the clerks stay the same. Use your answer to explain one road by which state power shifted between 1750 and 1900."
  },

  skillBuilder: {
    label: "Contextualization practice",
    title: "Put the Berlin Conference Inside the Bigger Story",
    intro: "Topic 6.2 asks you to contextualize: take one specific thing, here the Berlin Conference, and explain the bigger historical story it is part of, and how that story helps explain it. Context is not just \"what came before.\" It has to explain why the specific thing happened. Watch the move on an example from everyday life, then use it on the Berlin Conference of 1884 to 1885.",
    steps: [
      { label: "Name the specific thing", text: "Say exactly what it is, who did it, where and when. Example: in 2024, a city council votes on rules for where food trucks may park downtown." },
      { label: "Name the bigger story", text: "Say what larger development was going on at the same time. Example: more and more food trucks were competing for the same busy corners." },
      { label: "Connect them", text: "Say how the bigger story explains the specific thing. Example: \"Because so many trucks were competing for the best corners, the council set rules for who could claim a spot, so the owners would not fight over them.\"" },
      { label: "Write it in one sentence", text: "Use this frame: \"[Specific thing] happened inside [bigger story]: [how the bigger story explains it].\"" }
    ],
    prompt: "Now do it with the Berlin Conference. Between November 1884 and February 1885, a conference about Africa met in Berlin. First, describe the specific thing in your own words, using the reading: who met, who was not invited, and what rules they agreed. Second, name ONE bigger story from Unit 5 or Topic 6.1 that the conference is part of: rivalry among the industrial powers after 1871, factories that needed raw materials and new markets, or new tools such as steamships and quinine that let Europeans reach inland Africa. Third, explain how that bigger story helps explain why the powers met and made rules. Fourth, write one sentence with the frame.",
    criteria: [
      "I described the specific thing: who met, where, when, and what they agreed.",
      "I named one bigger story the conference is part of, with a detail from Unit 5 or Topic 6.1.",
      "I explained how that bigger story helps explain the conference.",
      "I wrote one sentence with the frame."
    ]
  },

  checkpoints: [
    {
      title: "Checkpoint 1: Five Roads",
      subtitle: "Checks Learning Targets 1 and 2 and Success Criteria 1 and 2.",
      cardDesc: "How states took and held land between 1750 and 1900: a government taking over, war and diplomacy in Africa, new powers in Asia and the Pacific, settler colonies, and growing next door.",
      learningTargets: [
        "I can explain how a state took direct control of a colony that a company or a king had held, and how European states used both war and diplomacy to expand their empires in Africa.",
        "I can explain how European states, the United States and Japan gained lands in Asia and the Pacific as Spain and Portugal faded, how Europeans built settler colonies, and how the United States, Russia and Japan grew by conquering and settling the land next to them."
      ],
      successCriteria: [
        "I can name a colony that passed from a company or a king to a government, say who held power before and after, and give one example each of diplomacy and of war in Africa.",
        "I can give a specific example of a new power taking land in Asia or the Pacific and the empire that lost it, of a settler colony, and of a state growing next door, and explain what happened in each."
      ],
      prompt: "Answer in three steps. (1) Name ONE colony that passed from a company or a king to a government. Say who held power before, who held it after, and about when. (2) Explain how European states used diplomacy AND war to expand in Africa, with one example of each. (3) Give one specific example of EACH of these, and say in a sentence what happened: a new power taking land in Asia or the Pacific, and the empire that lost it; a settler colony; a state growing by conquering and settling the land next to it.",
      responseType: "Checkpoint 1",
      skill: "Comparison",
      terms: ["company", "Dutch East India Company", "British East India Company", "Royal Niger Company", "government", "direct control", "proclamation", "1858", "1799", "Leopold", "Congo", "Congo Free State", "annex", "1908", "Belgium", "Berlin Conference", "rules", "diplomacy", "treaty", "war", "warfare", "conquest", "French West Africa", "Asante", "Japan", "Taiwan", "1895", "United States", "Philippines", "1898", "Spain", "Portugal", "settler colony", "settlers", "New Zealand", "Waitangi", "Māori", "Maori", "Algeria", "Russia", "Central Asia", "Tashkent", "Hokkaido", "Ainu", "Louisiana", "Mexico", "neighboring", "land empire"],
      focus: ["Name a colony that passed from a company or king to a government.", "Give one example each of diplomacy and war in Africa.", "Give an example of a new power in Asia or the Pacific.", "Give an example of a settler colony and of growing next door."]
    },
    {
      title: "Checkpoint 2: Compare Two Roads",
      subtitle: "Checks Learning Target 3 and Success Criterion 3, and Unit 6 Learning Objective B: compare processes by which state power shifted in various parts of the world from 1750 to 1900.",
      cardDesc: "Compare two processes by which state power shifted: one way they were alike, one way they were different, and why.",
      learningTargets: [
        "I can compare two processes by which state power shifted between 1750 and 1900: one way they were alike, one way they were different, and why."
      ],
      successCriteria: [
        "I can compare two of these processes with a specific example of each: one similarity, one difference (who held power before, how it changed hands, or who moved in), and a reason for the difference."
      ],
      prompt: "Compare two processes by which state power shifted in various parts of the world from 1750 to 1900. (1) Choose TWO of the five roads, and give a specific example of each. (2) Explain one way the two processes were alike. (3) Explain one way they were different: who held power before, how power changed hands, or who moved in. (4) Explain why they were different.",
      responseType: "Checkpoint 2",
      skill: "Comparison",
      terms: ["compare", "comparison", "alike", "similar", "both", "different", "difference", "whereas", "while", "unlike", "because", "company", "king", "government", "direct control", "proclamation", "India", "Congo", "Leopold", "Dutch East India Company", "Berlin Conference", "diplomacy", "treaty", "war", "conquest", "West Africa", "Japan", "Taiwan", "United States", "Philippines", "Spain", "settler colony", "settlers", "New Zealand", "Waitangi", "Māori", "Russia", "Central Asia", "Hokkaido", "neighboring", "land empire", "officials", "moved in"],
      focus: ["Choose two roads with a specific example of each.", "Explain one way they were alike.", "Explain one way they were different.", "Explain why they were different."]
    }
  ],

  images: [],

  evidenceLab: {
    title: "Evidence Lab: The Documents of the Roads",
    task: "The Evidence Lab cards are set in the renderer config.",
    prompt: "See the Evidence Lab cards."
  },

  primarySource: {
    title: "Primary Source: Queen Victoria's Proclamation (1 November 1858)",
    intro: "After the rebellion of 1857, Parliament ended the East India Company's rule in India. On 1 November 1858 this proclamation, in Queen Victoria's name, was read in cities across India. These are two passages from it, in its own words. \"Divers\" means several; \"heretofore\" means until now; \"by these Presents\" means by this document. The Queen calls herself \"We.\"",
    text: "Whereas, for divers weighty reasons, We have resolved, by and with the advice and consent of the Lords Spiritual and Temporal, and Commons, in Parliament assembled, to take upon Ourselves the Government of the territories in India, heretofore administered in trust for Us by the Honourable East India Company: Now, therefore, We do by these Presents notify and declare that, by the advice and consent aforesaid, We have taken upon Ourselves the said Government. ... We hereby announce to the Native Princes of India that all treaties and engagements made with them by or under the authority of the Honourable East India Company are by Us accepted, and will be scrupulously maintained ... (Proclamation by the Queen in Council to the Princes, Chiefs, and People of India, 1 November 1858)",
    questions: [
      "Who ruled India before this proclamation, and who rules it after? Which words show the change?",
      "The proclamation keeps the Company's treaties with India's princes. What does that tell you about what changed and what stayed the same?",
      "Which of the five roads to empire does this document show? How is it different from the road New Zealand traveled?"
    ]
  },

  beInTheRoom: {
    url: "",
    desc: "See the renderer config."
  }

};
