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
 * Topic 6.3, Indigenous Responses to State Expansion. Hand-owned since the
 * 2026-12-12 build, as 6.1's and 6.2's lesson data are: scripts/build-unit6.js
 * no longer writes this file, and still writes 6.3's renderer config (Evidence
 * Lab cards, BeInTheRoom link, class presentation), First & 10, shell and room.
 *
 * Built from the CED (scripts/lib/ced-source/unit-6.js, p. 118) and
 * docs/TOPIC-6-3-STORY-DRAFT.md. Every material claim on this page is a row in
 * docs/TOPIC-6-3-CLAIM-LEDGER.md.
 */
window.BEHISTORICAL_LESSON = {

  meta: {
    course: "AP WORLD HISTORY",
    unit: "Unit 6: Consequences of Industrialization",
    topic: "Topic 6.3",
    title: "Indigenous Responses to State Expansion",
    subtitle: "Explain how and why internal and external factors have influenced the process of state building from 1750 to 1900.",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },

  learningTargets: [
    {
      target: "I can explain how people rose up inside empires and fought against conquest, and how some of their rebellions were shaped by religious ideas, with a specific example of each and what it built or broke.",
      kc: "KC-5.2.II.C and KC-5.3.III.E, direct resistance and religious rebellions"
    },
    {
      target: "I can explain how some people built new states on the edges of empires, and how growing questions about who had the right to rule, and growing nationalism, led to movements against colonial rule.",
      kc: "KC-5.2.II.C and KC-5.3.III.D, new states and questions of authority"
    },
    {
      target: "I can explain how and why internal and external factors influenced state building between 1750 and 1900, using what pushed from outside, what people had inside, and what their response built or broke.",
      kc: "Unit 6 Learning Objective C, internal and external factors in state building"
    }
  ],

  successCriteria: [
    {
      criteria: "I can describe one rising inside an empire or one fight against conquest, and one rebellion shaped by religious ideas, with a place, a date and what each one built or broke.",
      kc: "Fight and believe"
    },
    {
      criteria: "I can describe one new state built on the edge of an empire, and explain how the first Indian National Congress shows a new kind of claim about who should rule.",
      kc: "Build a state; who has the right to rule"
    },
    {
      criteria: "I can explain one external factor and one internal factor in each of two examples, how they worked together, and which one mattered more in one example and why.",
      kc: "Causation: outside, inside, and what it built or broke"
    }
  ],

  collegeBoardKeyConcepts: [
    {
      code: "Unit 6: Learning Objective C",
      theme: "Learning Objective",
      text: "Explain how and why internal and external factors have influenced the process of state building from 1750 to 1900.",
      illustrativeExamples: []
    },
    {
      code: "KC-5.3.III.D",
      theme: "Governance",
      text: "Increasing questions about political authority and growing nationalism contributed to anticolonial movements.",
      illustrativeExamples: []
    },
    {
      code: "KC-5.2.II.C",
      theme: "Governance",
      text: "Anti-imperial resistance took various forms, including direct resistance within empires and the creation of new states on the peripheries.",
      illustrativeExamples: ["Túpac Amaru II’s rebellion in Peru", "Samory Touré’s military battles in West Africa", "Yaa Asantewaa War in West Africa", "1857 rebellion in India", "Establishment of independent states in the Balkans", "Sokoto Caliphate in modern-day Nigeria", "Cherokee Nation", "Zulu Kingdom"]
    },
    {
      code: "KC-5.3.III.E",
      theme: "Governance",
      text: "Increasing discontent with imperial rule led to rebellions, some of which were influenced by religious ideas.",
      illustrativeExamples: ["Ghost Dance in the U.S.", "Xhosa Cattle-Killing Movement in Southern Africa", "Mahdist wars in Sudan"]
    }
  ],

  stableImages: {
    map:             '../assets/images/instructional-maps/topic-6-3.svg',
    first10:         '../assets/images/module-art/unit-6/topic-6-3/first10.svg',
    contentDelivery: '../assets/images/module-art/unit-6/topic-6-3/contentdelivery.svg',
    beSurreal:       '../assets/images/module-art/unit-6/topic-6-3/besurreal.svg',
    skill:           '../assets/images/module-art/unit-6/topic-6-3/skill.svg',
    checkpoint1:     '../assets/images/module-art/unit-6/topic-6-3/checkpoint1.svg',
    evidence:        '../assets/images/module-art/unit-6/topic-6-3/evidence.svg',
    source:          '../assets/images/module-art/unit-6/topic-6-3/source.svg',
    beInTheRoom:     '../assets/images/module-art/unit-6/topic-6-3/beintheroom.svg',
    checkpoint2:     '../assets/images/module-art/unit-6/topic-6-3/checkpoint2.svg'
  },

  map: {
    title: "Map: Pushed from Outside, Shaped from Inside, 1750 to 1900",
    intro: "This map marks the places this topic names. Each shaded region or dot is an example of one way people answered an expanding empire. Read the key to see which kind of response each place shows.",
    url: "../assets/images/instructional-maps/topic-6-3.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-6-3.svg",
    caption: "BeHistorical reference map. Shaded regions and dots mark places named in this topic, not borders. Regions are approximate.",
    notes: [
      "Find the Andes and India. In both, people rose up against an empire that already ruled them (Fight inside).",
      "Find West Africa and Ethiopia. Samory Touré and the Asante fought armies coming to conquer them; Ethiopia won at Adwa in 1896 (Fight the conquest).",
      "Find West Africa again, southern Africa and the United States. The Sokoto Caliphate, the Zulu Kingdom and the Cherokee Nation were states built on the edges of empires (Build a state).",
      "Find southern Africa, Khartoum and Wounded Knee. Each is tied to a movement shaped by religious hope (Believe).",
      "Find India once more. In 1885 the first Indian National Congress met in Bombay and asked who should govern India."
    ],
    key: [
      { label: "Andes", detail: "Fight inside: Túpac Amaru II's rebellion against Spanish rule, 1780 to 1781; he was executed in Cuzco in 1781." },
      { label: "India", detail: "Fight inside: the rebellion of 1857 began at Meerut. In 1885 the Indian National Congress first met in Bombay." },
      { label: "West Africa", detail: "Fight the conquest: Samory Touré fought France, 1882 to 1898; Yaa Asantewaa led the Asante war of 1900. Build a state: the Sokoto Caliphate, from 1804." },
      { label: "Ethiopia", detail: "Fight the conquest: Ethiopia defeated an invading Italian army at Adwa on 1 March 1896 and stayed independent." },
      { label: "Khartoum", detail: "Believe: the Mahdi's army took Khartoum in 1885; the Mahdist state ruled Sudan until 1898." },
      { label: "Southern Africa", detail: "Build a state: Shaka's Zulu Kingdom, 1810s and 1820s. Believe: the Xhosa cattle-killing, 1856 to 1857." },
      { label: "United States", detail: "Build a state: the Cherokee Constitution, 1827. Believe: the Ghost Dance; at Wounded Knee, in December 1890, soldiers killed about 250 to 300 Lakota." }
    ],
    prompt: "Find one place where people fought and one where they built a state. For each, what was pushing on them from outside? Do you see any pattern in where people won and where they lost?"
  },

  deepReading: {
    title: "What They Had Inside",
    desc: "A deeper companion on the four kinds of response and why what people had inside decided which were open to them: why the greased cartridge started 1857 but did not cause it, the Golden Stool and Samory Touré's smiths, three new states and why building one did not guarantee it would survive, three religious movements and how to read a source about one of them, and why Ethiopia won at Adwa while nationalism began to change the question. Optional.",
    url: "deep-reading-topic-6-3-indigenous-responses-to-state-expansion.html"
  },

  first10: {
    title: "First & 10: Pushed from Outside, Shaped from Inside",
    embedUrl: "first-and-10-topic-6-3-indigenous-responses-to-state-expansion-capture.html",
    note: "Read the First & 10 story, answer the three questions, then return to the 6.3 lesson path."
  },

  lecture: {
    title: "Lecture: Pushed from Outside, Shaped from Inside",
    intro: "Every map of empire was drawn over people who were already there, and they did not wait to be ruled. These cards follow four ways they pushed back between 1750 and 1900. For each, ask three questions: What pushed from outside? What did people have inside? What did it build or break?",
    segments: [
      {
        title: "Fight Inside: The Andes, 1780",
        bullets: [
          "**Outside push:** Spanish officials forced Native villages to buy goods at high prices, sent men to work in the mines, and raised taxes.",
          "**Inside:** José Gabriel Condorcanqui, a local Native leader with Inca ancestry, took the name **Túpac Amaru II**, after the last Inca ruler. His followers shared the grievances, and at first he blamed the officials, not the king.",
          "**What happened:** in November 1780 his followers seized and hanged a hated Spanish official. The rebellion spread across the southern Andes, but in 1781 Spanish forces captured him and executed him in Cuzco."
        ],
        image: {
          title: "",
          url: "",
          sourceUrl: "",
          caption: "BeHistorical topic artwork, not a historical picture."
        }
      },
      {
        title: "Fight Inside: India, 1857",
        bullets: [
          "**Outside push:** the East India Company had taken over Indian kingdoms, such as Awadh in 1856. A rumor spread that new rifle cartridges were greased with cow and pig fat, an insult to Hindu and Muslim soldiers alike.",
          "**Inside:** trained **sepoys**, Indian soldiers of the Company's army; princes who had lost their thrones; and an old symbol of who should rule. On 10 May 1857 sepoys rose at Meerut, marched to Delhi and declared the Mughal emperor, Bahadur Shah II, their leader.",
          "**Built or broke:** the British crushed the rising by 1858. Then Parliament ended Company rule, and the British government ruled India directly. A rebellion can fail and still change who governs."
        ],
        image: {
          title: "",
          url: "",
          sourceUrl: "",
          caption: "BeHistorical topic artwork, not a historical picture."
        }
      },
      {
        title: "Fight the Conquest: Samory Touré and the Asante",
        bullets: [
          "**Samory Touré** built a large Muslim state and army in West Africa. He bought modern rifles and had blacksmiths repair them and copy parts. As French armies advanced inland, he fought France from 1882 until he was captured in 1898.",
          "In the **Asante** kingdom, Britain exiled the king, Prempeh I, in 1896. In March 1900 the British governor demanded the **Golden Stool**, the sacred symbol believed to hold the nation's soul.",
          "**Yaa Asantewaa**, queen mother of Ejisu, led the war that followed. Britain won, exiled her to the Seychelles and in 1902 made Asante a separate colony, ruled through the governor of the Gold Coast. They never took the Golden Stool."
        ],
        image: {
          title: "",
          url: "",
          sourceUrl: "",
          caption: "BeHistorical topic artwork, not a historical picture."
        }
      },
      {
        title: "Fight the Conquest: Adwa, 1896",
        bullets: [
          "On **1 March 1896**, at **Adwa**, the army of Emperor **Menelik II** of Ethiopia defeated an invading Italian army.",
          "**Inside:** for years Ethiopia's strong central government had been buying modern rifles and artillery.",
          "**Built or broke:** later that year Italy recognized Ethiopia's independence, and Ethiopia stayed independent. The outside push was the same one others faced; what Ethiopia had inside was different."
        ],
        image: {
          title: "",
          url: "",
          sourceUrl: "",
          caption: "BeHistorical topic artwork, not a historical picture."
        }
      },
      {
        title: "Build a State: Sokoto, the Zulu and the Cherokee",
        bullets: [
          "In 1804 the Muslim scholar **Usman dan Fodio** began a holy war against the Hausa kings and founded the **Sokoto Caliphate**, one of the largest states in 19th-century Africa. Its roots were inside: a movement to reform Islam.",
          "**Shaka** built the **Zulu Kingdom** in the 1810s and 1820s around a powerful army. In January 1879 the Zulu destroyed a British force at Isandlwana; Britain won the war that July and broke the kingdom up.",
          "Facing settlers and Georgia, the **Cherokee** used a syllabary (Sequoyah's, 1821) and leaders who knew American law to write a **constitution** in 1827. The Supreme Court ruled for them in 1832, but the United States removed them anyway in 1838 and 1839, on the Trail of Tears."
        ],
        image: {
          title: "",
          url: "",
          sourceUrl: "",
          caption: "BeHistorical topic artwork, not a historical picture."
        }
      },
      {
        title: "Believe: Religious Hope Against Empire",
        bullets: [
          "**Xhosa, 1856 and 1857:** after wars, lost land and a cattle disease, the prophet **Nongqawuse** said the dead would rise if the people killed their cattle and destroyed their grain. The dead did not rise; tens of thousands starved, and the Cape Colony took much of their land.",
          "**Sudan, 1881 to 1898:** **Muhammad Ahmad** declared he was the **Mahdi** and led a rebellion against Egyptian rule. His army took Khartoum in 1885, and his followers ruled a Mahdist state until a British and Egyptian army destroyed it at Omdurman in 1898.",
          "**The American West, 1889 and 1890:** the Paiute prophet **Wovoka** taught the **Ghost Dance**. Lakota people took it up; U.S. officials saw a threat; in December 1890 soldiers killed about 250 to 300 Lakota at Wounded Knee."
        ],
        image: {
          title: "",
          url: "",
          sourceUrl: "",
          caption: "BeHistorical topic artwork, not a historical picture."
        }
      },
      {
        title: "Who Has the Right to Rule?",
        bullets: [
          "Under every case ran one question: who had the right to rule? Túpac Amaru II claimed Inca descent; the rebels of 1857 turned to the Mughal emperor; the Mahdi claimed God's authority.",
          "A newer answer was **nationalism**: a people who share a language, history or homeland should govern themselves. You saw it in Topic 5.2, when Balkan peoples broke away from the Ottoman Empire.",
          "In December 1885, 72 delegates met in Bombay as the **Indian National Congress**. They asked for Indians to be \"adequately represented\" and for elected members on the councils that made laws, not for independence. In the next century the Congress would lead India's independence movement."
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
        title: "Heimler's History: AP World Topic 6.3, Indigenous Responses to State Expansion (search)",
        url: "https://www.youtube.com/results?search_query=Heimler+AP+World+6.3+indigenous+responses+to+state+expansion",
        prompt: "Listen for one example of fighting an empire and one example of building a new state. For each, what was the cause?"
      }
    ]
  },

  beSurreal: {
    title: "BeSurreal: Setting a Nation in Type",
    desc: "New Echota, Cherokee Nation, February 1828. You are setting type for the first issues of the Cherokee Phoenix, and the pages in front of you are your nation's constitution.",
    intro: "You work in the print shop at New Echota, the capital of the Cherokee Nation. It is February 1828, and the nation's newspaper, the Cherokee Phoenix, is about to print its first issues. Some of its columns are in English. Some are in the Cherokee syllabary, the written symbols for the sounds of your own language. Letter by letter, you are setting the constitution your nation's delegates wrote last July. Your fingers find the words: the borders of the nation \"shall forever hereafter remain unalterably the same.\" Outside, the state of Georgia wants this land, and settlers are already on its edges.",
    detail: "A few years ago, almost nobody could write Cherokee. Now a whole nation's law is going to be printed in it, and in English too.",
    prompt: "Who will read the Cherokee columns of this newspaper, and who will read the English ones? Explain what the Cherokee were trying to show by printing their constitution in both. Then explain one thing a printed constitution could not do to protect their land."
  },

  skillBuilder: {
    label: "Sourcing and Situation practice",
    title: "Read the Cherokee Constitution as a Source",
    intro: "Topic 6.3's skill is sourcing: explaining a source's point of view, purpose, historical situation or audience, and how they might limit what the source can be used to prove. Watch the move on an everyday example, then use it on the Cherokee Constitution of 1827.",
    steps: [
      { label: "Who made it, and when?", text: "Example: in 2025 the student council of a high school writes a set of rules for the student lounge." },
      { label: "What was the situation?", text: "Say what was going on around the source when it was made. Example: the principal has been talking about closing the lounge." },
      { label: "Who was the audience, and what was the purpose?", text: "Say who the writers wanted to read it and what they wanted the readers to do or believe. Example: the rules are posted where the principal will see them, to show that students can run the lounge responsibly." },
      { label: "What can it prove, and what can it not?", text: "Say one thing the source is good evidence for, and one limit. Example: the rules show what the council wanted the lounge to look like. They cannot prove that students actually followed them." }
    ],
    prompt: "Now do it with the Cherokee Constitution. Use the Evidence Lab card and the reading. First, say who wrote it and when. Second, describe the situation: what was happening to Cherokee land at the time? Third, name an audience besides the Cherokee themselves, and explain how the opening words and the decision to print the constitution in English as well as Cherokee point to that audience. Fourth, name one thing the constitution can prove about the Cherokee Nation in 1827, and one thing it cannot prove.",
    criteria: [
      "I said who wrote the source and when.",
      "I described the historical situation it was written in.",
      "I named an audience besides the Cherokee and gave evidence from the source for it.",
      "I explained one thing the source can prove and one limit on what it can prove."
    ]
  },

  checkpoints: [
    {
      title: "Checkpoint 1: Fight, Build, Believe",
      subtitle: "Checks Learning Targets 1 and 2 and Success Criteria 1 and 2.",
      cardDesc: "How people answered expanding empires between 1750 and 1900: rising inside an empire, fighting a conquest, building new states, religious rebellions, and new claims about who should rule.",
      learningTargets: [
        "I can explain how people rose up inside empires and fought against conquest, and how some of their rebellions were shaped by religious ideas, with a specific example of each and what it built or broke.",
        "I can explain how some people built new states on the edges of empires, and how growing questions about who had the right to rule, and growing nationalism, led to movements against colonial rule."
      ],
      successCriteria: [
        "I can describe one rising inside an empire or one fight against conquest, and one rebellion shaped by religious ideas, with a place, a date and what each one built or broke.",
        "I can describe one new state built on the edge of an empire, and explain how the first Indian National Congress shows a new kind of claim about who should rule."
      ],
      prompt: "Answer in four steps. (1) Describe ONE rising inside an empire or ONE fight against a conquest: where, about when, and what it built or broke. (2) Describe ONE rebellion or movement shaped by religious ideas: where and about when, what believers hoped would happen, and what actually happened to them. (3) Describe ONE new state built on the edge of an empire, and say who built it and how. (4) The first Indian National Congress met in 1885. Explain what it asked for, how it showed growing nationalism, and how that was a different kind of answer to empire from a rebellion.",
      responseType: "Checkpoint 1",
      skill: "Causation",
      terms: ["Túpac Amaru", "Tupac Amaru", "Andes", "Peru", "Cuzco", "1780", "1781", "1857", "sepoy", "sepoys", "Meerut", "Delhi", "Bahadur Shah", "Awadh", "cartridge", "East India Company", "Crown", "Samory", "Touré", "Toure", "France", "French", "Asante", "Yaa Asantewaa", "Golden Stool", "Prempeh", "1900", "Adwa", "Menelik", "Ethiopia", "Italy", "1896", "Sokoto", "Usman dan Fodio", "1804", "Zulu", "Shaka", "Isandlwana", "Cherokee", "constitution", "syllabary", "Sequoyah", "1827", "Trail of Tears", "Xhosa", "Nongqawuse", "cattle", "Mahdi", "Mahdist", "Sudan", "Khartoum", "Omdurman", "Ghost Dance", "Wovoka", "Lakota", "Wounded Knee", "religious", "rebellion", "new state", "Indian National Congress", "Congress", "1885", "represented", "elected", "nationalism", "who should rule"],
      focus: ["Describe one rising or fight and what it built or broke.", "Describe one religious rebellion: the hope and the result.", "Describe one new state on the edge of an empire.", "Explain what the 1885 Congress asked for and why it was different."]
    },
    {
      title: "Checkpoint 2: Outside, Inside, Built or Broke",
      subtitle: "Checks Learning Target 3 and Success Criterion 3, and Unit 6 Learning Objective C: explain how and why internal and external factors have influenced the process of state building from 1750 to 1900.",
      cardDesc: "Explain how internal and external factors worked together to build or break states between 1750 and 1900, and weigh which mattered more.",
      learningTargets: [
        "I can explain how and why internal and external factors influenced state building between 1750 and 1900, using what pushed from outside, what people had inside, and what their response built or broke."
      ],
      successCriteria: [
        "I can explain one external factor and one internal factor in each of two examples, how they worked together, and which one mattered more in one example and why."
      ],
      prompt: "Explain how and why internal and external factors have influenced the process of state building from 1750 to 1900. (1) Choose TWO examples from different kinds of response (fight, build a state, believe, or claim the right to rule). (2) For each, name one external factor (what pushed from outside) and one internal factor (what the people had inside). (3) For each, explain how the two factors worked together to build, change or break a state or a people's independence. (4) Choose ONE of your examples and explain whether the internal or the external factor mattered more, and why.",
      responseType: "Checkpoint 2",
      skill: "Causation",
      terms: ["external", "internal", "outside", "inside", "because", "led to", "caused", "as a result", "therefore", "mattered more", "built", "broke", "state", "state building", "Túpac Amaru", "Tupac Amaru", "1857", "sepoys", "Samory", "Asante", "Yaa Asantewaa", "Golden Stool", "Adwa", "Menelik", "Ethiopia", "Sokoto", "Usman dan Fodio", "Zulu", "Shaka", "Cherokee", "constitution", "syllabary", "Georgia", "settlers", "Trail of Tears", "Xhosa", "Nongqawuse", "Mahdi", "Mahdist", "Sudan", "Ghost Dance", "Wounded Knee", "Indian National Congress", "nationalism", "taxes", "annexation", "army", "rifles", "faith", "religion", "writing", "leaders"],
      focus: ["Choose two examples from different kinds of response.", "Name an external and an internal factor for each.", "Explain how they worked together to build or break a state.", "Weigh which factor mattered more in one example, and why."]
    }
  ],

  images: [],

  evidenceLab: {
    title: "Evidence Lab: Documents of the Pushback",
    task: "The Evidence Lab cards are set in the renderer config.",
    prompt: "See the Evidence Lab cards."
  },

  primarySource: {
    title: "Primary Source: Wovoka's Message (1891)",
    intro: "In August 1891, Cheyenne and Arapaho delegates visited Wovoka, the Paiute prophet of the Ghost Dance, in Nevada. Wovoka also used the English name Jack Wilson. One delegate, Casper Edson, wrote down Wovoka's message in English, and in early 1892 a Cheyenne delegate gave it to James Mooney, a researcher for the U.S. government. Mooney printed it in 1896 with his own translation into standard English. These passages are from Mooney's translation. \"Grandfather\" is a title of respect. Mooney notes that it is \"here meaning the messiah\": Wovoka, whom the delegates had gone to hear.",
    text: "Grandfather says, when your friends die you must not cry. You must not hurt anybody or do harm to anyone. You must not fight. Do right always. It will give you satisfaction in life. ... Do not tell the white people about this. Jesus is now upon the earth. He appears like a cloud. The dead are all alive again. I do not know when they will be here; maybe this fall or in the spring. When the time comes there will be no more sickness and everyone will be young again. Do not refuse to work for the whites and do not make any trouble with them until you leave them. ... I want you to dance every six weeks. (James Mooney, The Ghost-Dance Religion and the Sioux Outbreak of 1890, 1896)",
    questions: [
      "What does Wovoka tell believers to do, and what does he promise will happen?",
      "The message says \"Do not tell the white people about this,\" yet a Cheyenne delegate gave it to a government researcher so Washington would see the religion was peaceful. How does that situation affect what this source can prove?",
      "U.S. officials saw the Ghost Dance as a threat. Does this message support their view? Use a line from the source."
    ]
  },

  beInTheRoom: {
    url: "",
    desc: "See the renderer config."
  }

};
