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
    unit: "Unit 7: Global Conflict",
    topic: "Topic 7.1",
    title: "Shifting Power After 1900",
    subtitle: "How pressure from inside and pressure from outside broke the Qing, Russian and Ottoman empires and the old order in Mexico, and what changed and what kept going when they fell",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },

  learningTargets: [
    {
      target: "I can explain how internal and external factors worked together to bring down the Qing, Russian and Ottoman empires.",
      kc: "KC-6.2.I.A",
      theme: "Governance"
    },
    {
      target: "I can explain how a political crisis in Russia led, in two revolutions in 1917, to communist revolution, and what changed and what kept going.",
      kc: "KC-6.2.I.A",
      theme: "Governance"
    },
    {
      target: "I can explain how a political crisis in Mexico became a revolution that challenged the existing political and social order, and what kept going.",
      kc: "KC-6.2.II.D",
      theme: "Governance"
    }
  ],

  successCriteria: [
    {
      criteria: "I can name one pressure from inside and one pressure from outside for an empire that fell, each with a specific fact, and explain how the two worked together.",
      kc: "KC-6.2.I.A",
      theme: "Governance"
    },
    {
      criteria: "I can explain how the political crisis of February 1917 brought down the tsar and led, in October, to communist revolution, and name one change and one continuity, each with a fact.",
      kc: "KC-6.2.I.A",
      theme: "Governance"
    },
    {
      criteria: "I can explain how the political crisis of 1910 in Mexico became a revolution, and name one change and one continuity, each with a fact.",
      kc: "KC-6.2.II.D",
      theme: "Governance"
    }
  ],

  collegeBoardKeyConcepts: [
    {
      code: "Thematic Focus, Governance (GOV)",
      theme: "Governance",
      text: "A variety of internal and external factors contribute to state formation, expansion, and decline. Governments maintain order through a variety of administrative institutions, policies, and procedures, and governments obtain, retain, and exercise power in different ways and for different purposes.",
      illustrativeExamples: []
    },
    {
      code: "Unit 7: Learning Objective A",
      theme: "Learning Objective",
      text: "Explain how internal and external factors contributed to change in various states after 1900.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.I",
      theme: "Governance",
      text: "The West dominated the global political order at the beginning of the 20th century, but both land-based and maritime empires gave way to new states by the century's end.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.I.A",
      theme: "Governance",
      text: "The older, land-based Ottoman, Russian, and Qing empires collapsed due to a combination of internal and external factors. These changes in Russia eventually led to communist revolution.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.II.D",
      theme: "Governance",
      text: "States around the world challenged the existing political and social order, including the Mexican Revolution that arose as a result of political crisis.",
      illustrativeExamples: []
    }
  ],

  lecture: {
    title: "Shifting Power After 1900: Pressure Inside, Pressure Outside",
    intro: "Use these cards after the class slides. Each card takes one old order and asks the topic's two questions: what pushed from inside and from outside, and when it fell, what changed and what kept going.",
    videos: [
      {
        title: "Heimler's History, AP World Topic 7.1",
        url: "https://www.youtube.com/results?search_query=Heimler+AP+World+7.1+Shifting+Power+After+1900",
        previewImage: "../assets/images/commons/world-1898-empires-colonies-territory-8ea39f.png",
        prompt: "Watch for a pressure from inside and a pressure from outside on each old order, and for one thing that kept going after each fell."
      }
    ],
    segments: [
      {
        title: "The World in 1900",
        bullets: [
          "In 1900 **the West dominated the global political order**: Britain, France, Germany, the other industrial powers of Western Europe and the United States ruled colonies on every inhabited continent.",
          "Beside them stood four old orders: the **Qing** in China, the **Romanov** tsars in Russia, the **Ottoman** sultans, and **Porfirio Díaz** in Mexico. Between 1911 and 1923 all four fell.",
          "The three empires each broke when **internal factors** (pressure from inside) met **external factors** (pressure from outside); neither kind alone brought one down. In Mexico, a **political crisis** became a revolution."
        ],
        image: {
          title: "Empires and colonies of the world, 1898",
          caption: "A modern map drawn from the borders of 1898: where power sat at the start of the century.",
          url: "../assets/images/commons/world-1898-empires-colonies-territory-8ea39f.png",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:World_1898_empires_colonies_territory.png"
        }
      },
      {
        title: "China: Reform Too Late",
        bullets: [
          "Outside: unequal treaties, defeat by Japan in 1895, and the **Boxer War** of 1900, after which China owed **450 million taels** of silver, with interest, over 39 years.",
          "Inside: the court's own reforms (a **New Army**, new schools, the end of the exams in 1905, elected assemblies in 1909) trained the people who turned on it.",
          "New Army soldiers rebelled at Wuchang on **10 October 1911**; the court gave up the throne for Puyi on **12 February 1912**. Kept going: Yuan Shikai, then **warlords**, and foreign privileges."
        ],
        image: {
          title: "The Boxer War, 1900",
          caption: "A colored print of a battle in China in 1900 between Chinese forces and the foreign armies; its artist is not recorded.",
          url: "../assets/images/commons/boxer-rebellion-3e23f3.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Boxer_Rebellion.jpg"
        }
      },
      {
        title: "Mexico: A Political Crisis",
        bullets: [
          "Díaz, in power since 1876, brought railways and **foreign investment**; by 1910 most rural families owned no land of their own.",
          "The **political crisis**: in 1910 Díaz had his challenger, Francisco Madero, arrested and declared himself the winner. Díaz resigned in May 1911, and **Zapata** and **Villa** fought on for most of a decade.",
          "The **Constitution of 1917** challenged the existing order: the nation's first claim to land and oil, land for villages, an eight-hour day. Kept going: generals in power; the first big land handouts came only in the 1930s."
        ],
        image: {
          title: "Emiliano Zapata, 1914",
          caption: "A posed studio portrait of Emiliano Zapata, leader of the villagers of Morelos, dated 1914 on its Wikimedia Commons page, which names no archive or photographer.",
          url: "../assets/images/commons/emiliano-zapata-1914-1e927e.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Emiliano_Zapata,_1914.jpg"
        }
      },
      {
        title: "Russia: War Breaks the Tsar",
        bullets: [
          "In 1905 defeat by Japan and **Bloody Sunday** shook Nicholas II; he allowed a Duma but kept the final say, and he survived.",
          "**Contextualize it:** the First World War explains why he fell in 1917 and not in 1905, on top of the old troubles. Millions of soldiers were killed, wounded or captured, and the cities went short of bread. In **February 1917** the crowds and then the soldiers turned on him.",
          "The **Provisional Government** stayed in the war; in **October 1917** Lenin's **Bolsheviks** seized power, the communist revolution. New: one party held all power. Kept going: rulers no one could vote out, a secret police, no free elections."
        ],
        image: {
          title: "Nevsky Prospekt, Petrograd, 4 July 1917",
          caption: "Viktor Bulla's photograph of a crowd scattering under fire on 4 July 1917 (17 July by our calendar), between the February and October revolutions.",
          url: "../assets/images/commons/19170704-riot-on-nevsky-prosp-petrograd-12addc.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:19170704_Riot_on_Nevsky_prosp_Petrograd.jpg"
        }
      },
      {
        title: "The Ottomans: An Empire Becomes a Nation",
        bullets: [
          "Outside: a default in 1875 and a council for foreign lenders from 1881; Libya lost in 1911 and 1912 and nearly all European land in 1912 and 1913. Inside: nationalist movements and the **Young Turks** of 1908.",
          "On Germany's side in the First World War, the empire was defeated in 1918. **Mustafa Kemal** led a national army from Ankara; the sultanate ended in 1922 and the **Republic of Turkey** was declared on 29 October 1923.",
          "Kept going: Ottoman officers led the new state, and most of the Arab lands went to Britain and France as **mandates** (Topic 7.5)."
        ],
        image: {
          title: "Mustafa Kemal",
          caption: "Mustafa Kemal, the Ottoman officer who became the first president of the Republic of Turkey in 1923.",
          url: "../assets/images/commons/kemal-ataturk-portrait-d0bfe1.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Kemal_Atat%C3%BCrk_portrait.jpg"
        }
      },
      {
        title: "What Changed, What Kept Going",
        bullets: [
          "This topic's reasoning move is **continuity and change**. Changed: four old orders gave way to states that claimed to rule for the people, the nation or the workers instead of for a ruling family or one strongman.",
          "Kept going: **strong rulers and armies**, **foreign pressure**, and the West on top. Britain and France ruled more land after the war than before it.",
          "For every fall, ask both questions: **what changed, and what kept going?** The answers are how you explain change in a state after 1900."
        ],
        image: {
          title: "What changed, what kept going",
          caption: "Course artwork, not a historical picture.",
          url: "",
          sourceUrl: ""
        }
      }
    ]
  },

  map: {
    title: "Map: Empires and Colonies, 1898",
    url: "../assets/images/commons/world-1898-empires-colonies-territory-8ea39f.png",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:World_1898_empires_colonies_territory.png",
    caption: "A modern map of empires and colonies drawn from the borders of 1898, at the start of the century this unit covers.",
    intro: "Use the map to see where power sat as the century turned (it shows 1898 just before the war with Spain, in which the United States took the Philippines, Guam and Puerto Rico), and to find the four old orders this topic follows: Qing China, the Russian Empire, the Ottoman Empire and Mexico.",
    prompt: "Find the Qing, Russian and Ottoman empires and Mexico. For each, name one neighbor or foreign power that could press on it from outside. Then use what you know from the reading: by 1923, what had changed on this map, and what had not?",
    notes: [
      "In 1900 the **West dominated the global political order**: industrial powers held colonies on every inhabited continent.",
      "The **Qing**, **Russian** and **Ottoman** empires were huge land-based states ruled by dynasties, with foreign powers pressing on their borders and coasts.",
      "**Mexico** was a republic ruled by one man, Porfirio Díaz, with foreign money from the United States and Britain in its railways, mines and oil.",
      "By 1923 all four old orders had fallen, but Britain and France still ruled most of their empires."
    ]
  },

  deepReading: {
    title: "The Bill Comes Due",
    desc: "A textbook-depth companion that explains why three empires collapsed within a few years of each other, not because they were old but because each was buying an industrial-age army out of an agrarian tax base. Traces the Ottoman debt administration, the Qing decision to abolish the examinations that had manufactured its own supporters, and the Russian chain from Bloody Sunday to October. Optional, and useful when a checkpoint asks how internal and external factors reinforced each other.",
    url: "deep-reading-topic-7-1-shifting-power.html"
  },

  first10: {
    title: "First & 10: Pressure Inside, Pressure Outside",
    note: "Read the First & 10 narrative, answer the three questions, then return to the 7.1 lesson path."
  },

  images: [
    {
      title: "Empires and colonies of the world, 1898",
      url: "../assets/images/commons/world-1898-empires-colonies-territory-8ea39f.png",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:World_1898_empires_colonies_territory.png",
      caption: "A modern map drawn from the borders of 1898: the West dominated the global political order at the start of the century.",
      prompt: "Which of the four old orders in this topic had a foreign power pressing on its border or coast, and which power was it?"
    },
    {
      title: "The Boxer War, 1900",
      url: "../assets/images/commons/boxer-rebellion-3e23f3.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Boxer_Rebellion.jpg",
      caption: "A colored print of a battle in China in 1900. Its artist is not recorded; after the war the foreign powers made the Qing pay 450 million taels of silver.",
      prompt: "Is this picture better evidence of a pressure from inside the Qing empire or from outside it? Can it be both?"
    },
    {
      title: "Nevsky Prospekt, Petrograd, 4 July 1917",
      url: "../assets/images/commons/19170704-riot-on-nevsky-prosp-petrograd-12addc.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:19170704_Riot_on_Nevsky_prosp_Petrograd.jpg",
      caption: "Viktor Bulla's photograph of a crowd scattering under fire on 4 July 1917 (17 July by our calendar), between the February and October revolutions.",
      prompt: "What does this street photograph suggest about how much control the Provisional Government had over Petrograd in the summer of 1917?"
    },
    {
      title: "Emiliano Zapata, 1914",
      url: "../assets/images/commons/emiliano-zapata-1914-1e927e.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Emiliano_Zapata,_1914.jpg",
      caption: "A posed portrait of Emiliano Zapata, who led the villagers of Morelos in their fight to win back land.",
      prompt: "How does Zapata's fight for land help explain what challenging the existing political and social order meant in Mexico?"
    }
  ],

  evidenceLab: {
    title: "Evidence Lab: Pressure Inside, Pressure Outside",
    task: "Choose one picture or document and explain what it shows about a pressure from inside, a pressure from outside, or a challenge to the existing political and social order after 1900.",
    prompt: "This shows... It is evidence of a pressure from [inside/outside] because... It helps explain change in [state] after 1900 because..."
  },

  primarySource: {
    title: "Primary Source: Lenin's April Theses (1917)",
    intro: "Lenin returned to Petrograd in April 1917, weeks after the February Revolution had forced the tsar out. Most socialists were willing to work with the new Provisional Government. Lenin was not. His theses, published in the Bolshevik newspaper Pravda on 7 April 1917 (20 April by our calendar), laid out the program that carried his party to power in October. The lines below are quoted word for word from the English translation in Lenin's Collected Works, Volume 24 (Progress Publishers, 1964), as published on marxists.org; an ellipsis marks words left out. Some words to know: a soviet was a council elected by workers or soldiers; Lvov was the head of the Provisional Government; \u201crevolutionary defencism\u201d meant going on fighting the war to defend the new, free Russia.",
    text: "1) In our attitude towards the war, which under the new [provisional] government of Lvov and Co. unquestionably remains on Russia's part a predatory imperialist war owing to the capitalist nature of that government, not the slightest concession to \u201crevolutionary defencism\u201d is permissible. ... 3) No support for the Provisional Government; the utter falsity of all its promises should be made clear ... 4) ... we preach the necessity of transferring the entire state power to the Soviets of Workers' Deputies, so that the people may overcome their mistakes by experience. ... 6) ... Confiscation of all landed estates. Nationalisation of all lands in the country, the land to be disposed of by the local Soviets of Agricultural Labourers' and Peasants' Deputies.",
    questions: [
      "What does Lenin say about the war and about the Provisional Government, and why would those words appeal to soldiers and peasants in 1917?",
      "Use this source to explain how the political crisis after February 1917 led to communist revolution in October.",
      "Lenin wrote this to win his own party and its readers to a plan. How should that purpose shape what we use this source to show?"
    ]
  }
};
