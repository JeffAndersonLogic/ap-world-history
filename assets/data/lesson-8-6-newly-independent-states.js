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

window.BEHISTORICAL_LESSON = {
  meta: {
    course: "AP WORLD HISTORY",
    unit: "Unit 8: Cold War and Decolonization",
    topic: "Topic 8.6",
    title: "Newly Independent States",
    subtitle: "In 1947 a grandmother in Lahore locked her door and walked away from a city that was about to change countries. When an empire leaves, who holds the keys, and what keeps going anyway?",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },

  learningTargets: [
    {
      target: "I can explain how new borders, drawn as empires left, created new states.",
      kc: "KC-6.2.III.A.i",
      theme: "Governance"
    },
    {
      target: "I can explain how new borders in some places led to conflict and forced people to move, as in the Partition of India and the creation of Israel.",
      kc: "KC-6.2.III.A.ii",
      theme: "Governance"
    },
    {
      target: "I can explain how governments in new states took charge of their economies, and what kept going anyway.",
      kc: "KC-6.3.I.C",
      theme: "Economic Systems"
    },
    {
      target: "I can explain how migration to the country that used to rule them kept old ties going.",
      kc: "KC-6.2.III.B",
      theme: "Economic Systems"
    }
  ],

  successCriteria: [
    {
      criteria: "I can explain how one new state got its border: who decided it, and how.",
      kc: "KC-6.2.III.A.i",
      theme: "Governance"
    },
    {
      criteria: "I can explain how a new border led to conflict, and name at least two groups of people who had to move and why.",
      kc: "KC-6.2.III.A.ii",
      theme: "Governance"
    },
    {
      criteria: "I can explain one thing in a new state's economy that changed because the government took charge, and one thing that kept going or was not solved.",
      kc: "KC-6.3.I.C",
      theme: "Economic Systems"
    },
    {
      criteria: "I can explain one economic or cultural tie that migration kept going after the empire ended.",
      kc: "KC-6.2.III.B",
      theme: "Economic Systems"
    }
  ],

  collegeBoardKeyConcepts: [
    {
      code: "Thematic Focus, Governance (GOV)",
      theme: "Governance",
      text: "Governance",
      illustrativeExamples: []
    },
    {
      code: "Unit 8: Learning Objective G",
      theme: "Learning Objective",
      text: "Explain how political changes in the period from c. 1900 to the present led to territorial, demographic, and nationalist developments.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.III.A.i",
      theme: "Governance",
      text: "The redrawing of political boundaries after the withdrawal of former colonial authorities led to the creation of new states.",
      illustrativeExamples: [
        "Israel",
        "Cambodia",
        "Pakistan"
      ]
    },
    {
      code: "KC-6.2.III.A.ii",
      theme: "Governance",
      text: "The redrawing of political boundaries in some cases led to conflict as well as population displacement and/or resettlements, including those related to the Partition of India and the creation of the state of Israel.",
      illustrativeExamples: []
    },
    {
      code: "Thematic Focus, Economic Systems (ECN)",
      theme: "Economic Systems",
      text: "Economic Systems",
      illustrativeExamples: []
    },
    {
      code: "Unit 8: Learning Objective H",
      theme: "Learning Objective",
      text: "Explain the economic changes and continuities resulting from the process of decolonization.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.3.I.C",
      theme: "Economic Systems",
      text: "In newly independent states after World War II, governments often took on a strong role in guiding economic life to promote development.",
      illustrativeExamples: [
        "Gamal Abdel Nasser's promotion of economic development in Egypt",
        "Indira Gandhi's economic policies in India",
        "Julius Nyerere's modernization in Tanzania",
        "Sirimavo Bandaranaike's economic policies in Sri Lanka"
      ]
    },
    {
      code: "KC-6.2.III.B",
      theme: "Economic Systems",
      text: "The migration of former colonial subjects to imperial metropoles (the former colonizing country), usually in the major cities, maintained cultural and economic ties between the colony and the metropole even after the dissolution of empires.",
      illustrativeExamples: [
        "South Asians to Britain",
        "Algerians to France",
        "Filipinos to the United States"
      ]
    }
  ],

  lecture: {
    title: "Newly Independent States: Who Holds the Keys?",
    intro: "Follow four keys: to the country, to the house, to the economy, and to the old ruler's city. Set up a page with four columns and three rows: who held it before, who holds it after, and what kept going.",
    videos: [
      {
        title: "Newly Independent States (Heimler's History, Topic 8.6)",
        url: "https://youtu.be/IlqIqvcWvF8",
        previewImage: "../assets/images/commons/a-refugee-train-punjab-1947-3a7305.jpg",
        prompt: "Write down one new border that the video explains and one thing that it says a government took charge of. Beside each, write one thing that kept going anyway. Put a star beside anything that is not in today's lesson."
      }
    ],
    segments: [
      {
        title: "I. The Keys at Her Waist",
        bullets: [
          "**Lahore, August 1947.** British rule in India is about to end, and the land will be split into two countries. Nobody has been told where the line will go.",
          "A Hindu grandmother is sure that Lahore will be in India. Then rioting breaks out. She \"locked up her house, tucked her keys into her waist and walked out,\" her granddaughter wrote.",
          "On 17 August the line is announced. Lahore is in Pakistan. \"She never returned.\"",
          "The question for today: when an empire leaves, **who holds the keys now**, to the country, to the houses and to the economy? And **what keeps going anyway**?"
        ],
        image: {
          title: "A refugee train, Punjab, 1947",
          caption: "People leave their homes on a crowded train. Trains like this ran in both directions across the new border. The photographer is not recorded. Public domain.",
          url: "../assets/images/commons/a-refugee-train-punjab-1947-3a7305.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:A_refugee_train,_Punjab,_1947.jpg"
        }
      },
      {
        title: "II. The Key to the Country",
        bullets: [
          "**Pakistan.** Cyril Radcliffe, a British lawyer who had never been to India, had about five weeks to cut two provinces, Punjab and Bengal, in two. Dividing one land into separate states is called **partition**. India and Pakistan became independent in the middle of August 1947. The **Radcliffe Line** was kept back until 17 August.",
          "**Israel.** Britain ruled Palestine, where about two thirds of the people were Arabs and one third were Jews. Both called it their homeland. In November 1947 the United Nations voted to divide it. Jewish leaders accepted the plan, and Arab leaders rejected it. War began.",
          "On **14 May 1948** Britain left and Jewish leaders declared the **State of Israel**. Armies of five Arab states joined the war. In 1949 Israel held about 78 percent of the land, and Jordan and Egypt held the rest. The Arab state in the plan was never set up.",
          "**Cambodia.** France had ruled Cambodia, Laos and Vietnam together, as French Indochina. In November 1953 Cambodia became independent, inside lines that France had drawn."
        ],
        image: {
          title: "Tel Aviv, 14 May 1948",
          caption: "David Ben-Gurion reads out the declaration of the State of Israel. The portrait on the wall is Theodor Herzl, who had called for a Jewish state fifty years before. Photograph by Rudi Weissenstein. Public domain.",
          url: "../assets/images/commons/declaration-of-state-of-israel-1948-f3deee.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Declaration_of_State_of_Israel_1948.jpg"
        }
      },
      {
        title: "III. The Key to the House",
        bullets: [
          "**Displacement** means being forced out of your home. **Resettlement** means being settled in a new one. The same border could do both.",
          "**Partition.** Muslims left for Pakistan. Hindus and Sikhs left for India. By 1951 about 14.5 million people had moved. Estimates of the dead run from 200,000 to 2 million. Many families were given houses that others had fled.",
          "**Palestinians.** About 700,000 Palestinian Arabs fled or were driven out in 1948 and 1949. Israel did not let most of them return. Palestinians call this the **Nakba**, the catastrophe. Israelis call the war their War of Independence.",
          "**Into Israel.** From 1948 to 1951 almost 700,000 Jews arrived. Many had survived the Holocaust. Many others left Arab countries where life had become dangerous. About 120,000 left Iraq after a law said that they could go if they gave up their citizenship."
        ],
        image: {
          title: "On the road to Lebanon, 1948",
          caption: "Palestinian refugees leave Galilee, in the north, in the fall of 1948. Photograph by Fred Csasznik. Public domain.",
          url: "../assets/images/commons/palestinian-refugees-1948-5baa2a.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Palestinian_refugees_1948.jpg"
        }
      },
      {
        title: "IV. The Key to the Economy",
        bullets: [
          "Many colonies had been run to send out a few raw goods, and much of what was worth owning belonged to outsiders. So new governments stepped in. To **nationalize** is to make something the property of the government.",
          "**Egypt.** In July 1956 the United States and Britain took back their offer of money for a dam at Aswan. A week later **Gamal Abdel Nasser** nationalized the Suez Canal company. The Soviet Union lent money. The **Aswan High Dam** was finished in 1970. Its lake drowned the homeland of about 100,000 Nubians.",
          "**India.** In 1969 **Indira Gandhi** nationalized the 14 largest Indian-owned private banks. Banks had to open branches in the countryside. But poverty did not end: more than half of all Indians were poor in 1974, and more than a third still were in 1994.",
          "**Sri Lanka** (then Ceylon). **Sirimavo Bandaranaike** was the first woman in the world elected prime minister. Her government took over property of American and British oil companies, and in 1975 the big tea estates. A year later tea still brought in 44 percent of what the country earned abroad.",
          "**Tanzania.** In 1967 **Julius Nyerere** and his party promised \"self-reliance.\" The government took over the banks. It asked families to move into shared villages, and from 1973 it ordered them to. Schools spread, and the economy grew slowly."
        ],
        image: {
          title: "Building the dam, March 1964",
          caption: "The building site of the Aswan High Dam. Work had begun four years before. Photograph by Manfred Niermann, CC BY-SA 4.0.",
          url: "../assets/images/commons/aswan-high-dam-construction-1964-2-88ca9b.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Aswan_High_Dam,_Construction,_1964_(2).jpg"
        }
      },
      {
        title: "V. The Old Door",
        bullets: [
          "The **metropole** is the country that ruled an empire. After independence, people from the old colonies kept moving to its big cities.",
          "**South Asians to Britain.** A law of 1948 let people from the empire and the former colonies live and work in Britain. A law of 1962 let fewer in. By 1971 about 450,000 people born in India or Pakistan lived in England and Wales.",
          "**Algerians to France.** Algeria fought France for more than seven years. Yet the number of Algerians in France grew from about 211,000 in 1954 to about 710,000 in 1975.",
          "**Filipinos to the United States.** The United States had ruled the Philippines and opened nursing schools there that taught in English. About 25,000 Filipino nurses came between 1966 and 1985.",
          "What kept going: **remittances** (money sent home) are an economic tie. Language, food, music and faith are cultural ties."
        ],
        image: {
          title: "Nanterre, near Paris, 1964",
          caption: "Homes that workers and their families built from scrap. Many of the people who lived here came from Algeria. Photograph by Jean Pottier, Archives of Hauts-de-Seine, CC BY-SA 4.0.",
          url: "../assets/images/commons/bidonville-de-nanterre-vers-1965-01-2deebc.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Bidonville_de_Nanterre,_vers_1965,_01.jpg"
        }
      },
      {
        title: "VI. Whose Argument Holds?",
        bullets: [
          "In 1965 **Kwame Nkrumah**, the leader of Ghana, argued that a new state may look independent, but \"in reality its economic system and thus its political policy is directed from outside.\" He called this **neo-colonialism**.",
          "Hold a fact up against an argument. It can **support** it (a reason to believe it), **refute** it (it shows that a part is wrong) or **modify** it (the argument is partly right and has to change).",
          "Try Egypt. The offer of money was taken back. Then Egypt took the canal. Then it borrowed from the Soviet Union. Which fact does what, and why?",
          "The \"because\" is the part that counts."
        ],
        image: {
          title: "Cairo, 1 August 1956",
          caption: "Crowds cheer Nasser six days after he announced that Egypt had taken over the Suez Canal company. The photographer is not recorded. Public domain.",
          url: "../assets/images/commons/nasser-cheered-by-supporters-in-1956-53bd2b.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Nasser_cheered_by_supporters_in_1956.jpg"
        }
      },
      {
        title: "VII. Put It Together",
        bullets: [
          "Use your chart to retell the four keys to yourself: the country, the house, the economy and the old door. For each one, say who held it before, who held it after, and what kept going.",
          "Which key changed hands the most completely? Which one changed the least? Give a place and a fact.",
          "Then look across the four. What is the largest change? What is the strongest thing that kept going?",
          "Governments changed. But inside new countries and old ones, many people still had no say. **What do you do about a power that will not listen?** That is Topic 8.7."
        ],
        image: {
          title: "A village that survived",
          caption: "A Nubian village on Heisa, an island near Aswan, photographed in 2018. Heisa is just below the High Dam, so the new lake did not cover it. An older dam had already flooded most of its fields. Photograph by Sherief H. Hassan, CC BY-SA 4.0.",
          url: "../assets/images/commons/heisa-island-aswan-3-8074d0.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Heisa_Island_Aswan_3.jpg"
        }
      }
    ]
  },

  map: {
    title: "Map: Who Holds the Keys?",
    url: "../assets/images/instructional-maps/topic-8-6.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-8-6.svg",
    caption: "A BeHistorical instructional map: new states, governments that took charge of the economy, and three roads to the country that used to rule. It is drawn with modern outlines, so its borders are not exactly those of the time.",
    intro: "Colors for two of the keys. Three arrows for the old door.",
    prompt: "Find Lahore. It sits where two colors meet. What does each color mean, and what happened there in 1947? Now find Jerusalem. What happened there a year later? Next, follow arrow 1 from end to end. Who ruled the place where it starts, before 1947? Now do the same for arrows 2 and 3, and say what the three arrows have in common. Then name one thing about a new border that this map cannot show you.",
    notes: [
      "**Gold** marks new states: India in 1947, Israel in 1948 and Cambodia in 1953. **Blue** marks Pakistan, which was cut out of British India in 1947. India, Pakistan and Israel got new borders. Cambodia kept lines that France had drawn. Israel is the very small gold shape by the label Jerusalem. The Palestinian territories beside it are not colored. India and Pakistan both claim Kashmir, in the north. The colors show who runs each part of it today.",
      "**Green** marks places where the government took charge of the economy in today's story: Egypt, Sri Lanka and Tanzania. India's government did too.",
      "**Purple arrows** show three migrations to the country that used to rule. An arrow joins two places. It is not a route.",
      "Pakistan had two parts. The eastern part became a separate country, Bangladesh, in 1971.",
      "Many more states became independent in these years. These are the ones in today's story."
    ]
  },

  deepReading: {
    title: "Three Keys and a One-Way Ticket",
    desc: "A longer companion to the First & 10. Follow four families out of four front doors: Lahore in 1947, Jerusalem in 1948, Baghdad in 1950 and a Nubian village in 1964. What did they take, who had the house afterward, and what do people do with a key that no longer opens anything? Optional, for students who want to know more.",
    url: "deep-reading-topic-8-6-newly-independent-states.html"
  },

  first10: {
    title: "First & 10: Who Holds the Keys?",
    note: "Read the First & 10, answer the three questions and rate your confidence, then return to the 8.6 lesson path."
  },

  images: [],

  evidenceLab: {
    title: "Evidence Lab: Build and Test a Claim",
    task: "Choose two cards from two different places. Name a detail in each.",
    prompt: "My claim is... One card shows... The other card shows... What these cards cannot show is..."
  },

  primarySource: {
    title: "Primary Source: The Arusha Declaration, 1967",
    intro: "In late January 1967 Julius Nyerere and his party, TANU, the only party allowed in mainland Tanzania, agreed on a plan for the country at a meeting in the town of Arusha. They published it on 5 February. Within days the government took over the banks. \"External\" means from outside. \"He who pays the piper calls the tune\" means that the person who pays gets to decide. \"Self-reliance\" means depending on yourself. Dots show where words are left out.",
    text: "... even if it were possible for us to get enough money for our needs from external sources, is this what we really want? Independence means self-reliance. Independence cannot be real if a nation depends upon gifts and loans from another for its development. ...<br><br>How can we depend upon gifts, loans, and investments from foreign countries and foreign companies without endangering our independence? The English people have a proverb which says, 'He who pays the piper calls the tune'. How can we depend upon foreign governments and companies for the major part of our development without giving to those governments and countries a great part of our freedom to act as we please? The truth is that we cannot. ...<br><br>... we are not saying that we will not accept, or even that we shall not look for, money from other countries for our development. This is not what we are saying. ...<br><br>Between money and people it is obvious that the people and their hard work are the foundation of development, and money is one of the fruits of that hard work. From now on we shall stand upright and walk forward on our feet rather than look at this problem upside down.",
    attribution: "The Arusha Declaration, TANU, 5 February 1967, in the English version at the Marxists Internet Archive",
    sourceLinks: [
      {
        label: "The full text at the Marxists Internet Archive",
        url: "https://www.marxists.org/subject/africa/nyerere/1967/arusha-declaration.htm"
      }
    ],
    questions: [
      "What is the claim in the first paragraph? Put it in your own words, in one sentence.",
      "Britain ruled the mainland of Tanzania until 1961. Why might an African leader choose an English proverb to make his point? Think about who might read the English version.",
      "Hold one fact from the lesson up against this argument. In 1958 Egypt took a loan from the Soviet Union to build its dam. Does that support, modify or refute the idea that \"independence cannot be real if a nation depends upon gifts and loans\"? Explain why."
    ]
  }
};
