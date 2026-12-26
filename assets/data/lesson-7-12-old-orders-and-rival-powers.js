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

// Combined lesson: Topics 7.1 and 7.2 on one page (docs/claude/combined-lessons.md).
// meta.topic is the internal id; students see "Topics 7.1 and 7.2", which the
// renderer derives from scripts/lib/combined-lessons.js. Story:
// docs/TOPIC-7-12-STORY-DRAFT.md. The original 7.1 and 7.2 pages are untouched.
window.BEHISTORICAL_LESSON = {
  meta: {
    course: "AP WORLD HISTORY",
    unit: "Unit 7: Global Conflict",
    topic: "Topic 7.12",
    title: "Old Orders and Rival Powers",
    subtitle: "In 1900 a few great powers sat on top of the world, and old orders stood beside them. Two of those old orders broke. Then the great powers went to war with each other, and the war finished two more. Much kept going.",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },
  learningTargets: [
    {
      target: "I can explain how pressure from inside and pressure from outside worked together to break the Qing Empire, and how a political crisis in Mexico became a revolution.",
      kc: "KC-6.2.I; KC-6.2.I.A; KC-6.2.II.D",
      theme: "Governance"
    },
    {
      target: "I can explain four causes of World War I (competing for empire, quarrels over land, a flawed system of alliances, and intense nationalism) and how each one raised the danger of war.",
      kc: "KC-6.2.IV.B.i",
      theme: "Governance"
    },
    {
      target: "I can explain how one murder in 1914 became a world war, how the war helped bring down the Russian or the Ottoman Empire, how change in Russia led to a communist revolution, and what changed and what kept going after the old orders fell.",
      kc: "KC-6.2.I.A; Unit 7: Learning Objectives A and B",
      theme: "Governance"
    }
  ],
  successCriteria: [
    {
      criteria: "I can name one pressure from inside and one from outside the Qing Empire, with a fact for each, explain how they helped break it, and explain how a political crisis in Mexico became a revolution.",
      kc: "KC-6.2.I.A; KC-6.2.II.D",
      theme: "Governance"
    },
    {
      criteria: "I can name the four causes of World War I, give one specific fact for each, and say how it raised the danger of war.",
      kc: "KC-6.2.IV.B.i",
      theme: "Governance"
    },
    {
      criteria: "I can connect the murder in Sarajevo to a world war through decisions leaders made, explain how the war helped break the Russian or Ottoman Empire, name one change and one thing that kept going, with a fact for each, and explain how the fall of the tsar led to a communist revolution.",
      kc: "KC-6.2.I.A; KC-6.2.IV.B.i; Unit 7: Learning Objectives A and B",
      theme: "Governance"
    }
  ],
  collegeBoardKeyConcepts: [
    {
      code: "Unit 7: Learning Objective A",
      theme: "Learning Objective",
      text: "Explain how internal and external factors contributed to change in various states after 1900.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.I",
      theme: "Governance",
      text: "The West dominated the global political order at the beginning of the 20th century, but both land-based and maritime empires gave way to new states by the century’s end.",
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
    },
    {
      code: "Unit 7: Learning Objective B",
      theme: "Learning Objective",
      text: "Explain the causes and consequences of World War I.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.IV.B.i",
      theme: "Governance",
      text: "The causes of World War I included imperialist expansion and competition for resources. In addition, territorial and regional conflicts combined with a flawed alliance system and intense nationalism to escalate the tensions into global conflict.",
      illustrativeExamples: []
    }
  ],
  lecture: {
    title: "Old Orders and Rival Powers",
    intro: "These cards follow the story in time order. For each old order, look for a pressure from inside, a pressure from outside, and something that kept going. For the war, look for the four causes, and for the leader who made a choice at each step.",
    videos: [
      {
        title: "Heimler's History, AP World Topic 7.1",
        url: "https://www.youtube.com/results?search_query=Heimler+AP+World+7.1+Shifting+Power+After+1900",
        previewImage: "../assets/images/commons/world-1898-empires-colonies-territory-8ea39f.png",
        prompt: "Watch for a pressure from inside and a pressure from outside on each old order, and for one thing that kept going after each fell."
      },
      {
        title: "Heimler's History: AP World Topic 7.2",
        url: "https://www.youtube.com/results?search_query=Heimler+AP+World+7.2+Causes+of+World+War+I",
        previewImage: "../assets/images/commons/map-europe-alliances-1914-en-45b938.svg",
        prompt: "Watch for the two parts of the answer: where the tension between the great powers came from, and what escalated it in 1914."
      }
    ],
    segments: [
      {
        title: "The World in 1900",
        bullets: [
          "In 1900 **the West dominated the global political order**: Britain, France, Germany, the other industrial powers of Western Europe and the United States ruled colonies on every inhabited continent.",
          "Beside them stood four old orders: the **Qing** in China, the **Romanov** tsars in Russia, the **Ottoman** sultans, and **Porfirio Díaz** in Mexico. Between 1911 and 1923 all four fell.",
          "Two kinds of pressure worked together. **Internal factors** came from inside, such as people who wanted land, a vote or a nation of their own. **External factors** came from outside, such as foreign armies, foreign loans and foreign owners."
        ],
        image: {
          title: "Empires and colonies of the world, 1898",
          caption: "A modern map drawn from the borders of 1898: where power sat at the start of the century.",
          url: "../assets/images/commons/world-1898-empires-colonies-territory-8ea39f.png",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:World_1898_empires_colonies_territory.png"
        }
      },
      {
        title: "China: The Cure Brought Down the Patient",
        bullets: [
          "Outside: Japan beat China in 1895, and eight foreign powers beat it in the **Boxer War** of 1900. China then owed them an **indemnity**, a payment for the war, of **450 million taels** of silver, with interest.",
          "Inside: the court tried to save itself with reforms: a **New Army**, new schools and elected assemblies. The reforms trained the officers and students who turned on it, and the assemblies gave local leaders a voice.",
          "New Army soldiers rebelled at **Wuchang** on 10 October 1911, and the court gave up the throne for the child emperor Puyi on 12 February 1912. China was now a republic. Kept going: Yuan Shikai, the emperor's own army commander, took power, and foreign powers kept their special rights."
        ],
        image: {
          title: "The Boxer War, 1900",
          caption: "A colored print of a battle in China in 1900 between Chinese forces and the foreign armies; its artist is not recorded.",
          url: "../assets/images/commons/boxer-rebellion-3e23f3.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Boxer_Rebellion.jpg"
        }
      },
      {
        title: "Mexico: A Stolen Election Becomes a Revolution",
        bullets: [
          "Mexico was a republic, but Porfirio Díaz had run it for decades. Foreign companies owned much of its mines and oil, and big **estates** had swallowed village land.",
          "The **political crisis**: in 1910 Díaz had his challenger, **Francisco Madero**, arrested and declared himself the winner. Díaz resigned in May 1911, but **Emiliano Zapata** and the villagers of Morelos fought on for their land.",
          "The **Constitution of 1917** challenged the old order: large estates could be broken up, and workers got an eight-hour day. Kept going: power for generals. Díaz had been one, and by the end of 1920 another was president. The largest handouts of land came only in the 1930s."
        ],
        image: {
          title: "Emiliano Zapata, 1914",
          caption: "A posed studio portrait of Emiliano Zapata, leader of the villagers of Morelos, dated 1914 on its Wikimedia Commons page, which names no archive or photographer.",
          url: "../assets/images/commons/emiliano-zapata-1914-1e927e.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Emiliano_Zapata,_1914.jpg"
        }
      },
      {
        title: "Rivals: Competing for Empire",
        bullets: [
          "By 1914 European states had claimed almost all of Africa. The great powers wanted land, raw materials and markets, and there was little left to take without **taking it from a rival**.",
          "Twice Germany challenged France over **Morocco**, in 1905 and in 1911. Britain backed France both times, and both crises ended without war.",
          "At sea, Germany built a battle fleet. Britain launched **HMS Dreadnought** in 1906 and raced to build more. Competing for empire did not start the war. It made the great powers **rivals**."
        ],
        image: {
          title: "The Rhodes Colossus",
          caption: "Edward Linley Sambourne's cartoon for the British magazine Punch, 1892: Cecil Rhodes astride Africa. From Unit 6, a reminder of what the great powers were competing for.",
          url: "../assets/images/commons/punch-rhodes-colossus-8330fa.png",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Punch_Rhodes_Colossus.png"
        }
      },
      {
        title: "Land, Promises and Pride",
        bullets: [
          "**Quarrels over land:** as the Ottoman Empire lost the Balkans, Austria-Hungary annexed **Bosnia** (1908) and **Serbia** nearly doubled in size (1912 to 1913). An old empire's retreat opened the quarrel in which the war began.",
          "**A web of promises:** Germany, Austria-Hungary and Italy were allies; so were France and Russia. Britain was friendly with France and Russia but had not promised to fight. If Germany had to fight Russia, it planned to beat **France first, through Belgium**.",
          "**Pride in the nation:** many South Slavs wanted a nation of their own, Austria-Hungary feared it would break apart, and the great powers feared looking weak."
        ],
        image: {
          title: "European alliances, 1914",
          caption: "A modern map of the two groups in 1914, drawn for Wikimedia Commons; not a document from the period. One group: Germany, Austria-Hungary and Italy. The other: France, Russia and Britain. The map colors Britain like its two friends, but Britain had not promised to fight. It also calls Serbia an ally of Russia: Russia backed Serbia, but no treaty made it fight.",
          url: "../assets/images/commons/map-europe-alliances-1914-en-45b938.svg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Map_Europe_alliances_1914-en.svg"
        }
      },
      {
        title: "Five Weeks, 1914",
        bullets: [
          "**28 June:** Gavrilo Princip shoots Archduke **Franz Ferdinand** and his wife Sophie in Sarajevo. **5 and 6 July:** Germany promises Austria-Hungary its support, the **Blank Check**.",
          "**23 July:** Austria-Hungary sends Serbia an **ultimatum**. **28 July:** it declares war on Serbia. **30 July:** Russia orders its whole army to **mobilize**.",
          "**1 to 4 August:** Germany declares war on Russia and on France, and marches into **Belgium**. Britain declares war. Each step was a **choice**.",
          "Because the great powers were empires, fighting reached Africa, Asia and the Pacific within months, and soldiers came from the colonies."
        ],
        image: {
          title: "France orders general mobilization",
          caption: "The French general mobilization poster of 1 August 1914, printed in advance and dated by hand for Sunday, 2 August.",
          url: "../assets/images/commons/ordre-de-mobilisation-generale-affiche-imprimerie-nationale-1er-aout-1-ed58c5.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Ordre_de_mobilisation_g%C3%A9n%C3%A9rale._Affiche._Imprimerie_nationale._%281er_ao%C3%BBt_1914%29._%2812085204525%29.jpg"
        }
      },
      {
        title: "The War Breaks Two More",
        bullets: [
          "**Russia:** the tsar survived a lost war and a revolution in 1905. In March 1917, with millions of soldiers killed, wounded or captured and bread short in the cities, he did not. The **Provisional Government** stayed in the war, and in November Lenin's **Bolsheviks** seized power: a **communist revolution**.",
          "**The Ottomans:** the empire had lost land and owed money for decades. It joined Germany's side in 1914 and lost. **Mustafa Kemal** led a national army from Ankara; the sultanate ended in 1922, and the **Republic of Turkey** was declared in October 1923.",
          "**What kept going:** the emperor's own commander ruled China's republic, generals ruled Mexico, Russia had rulers no one could vote out, Ottoman officers led Turkey, and Britain and France ruled more land than before."
        ],
        image: {
          title: "Mustafa Kemal",
          caption: "Mustafa Kemal, the Ottoman officer who became the first president of the Republic of Turkey in 1923.",
          url: "../assets/images/commons/kemal-ataturk-portrait-d0bfe1.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Kemal_Atat%C3%BCrk_portrait.jpg"
        }
      }
    ]
  },
  map: {
    title: "Map: Where the Old Orders Broke, and Where the War Began and Spread",
    url: "../assets/images/instructional-maps/topic-7-12.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-7-12.svg",
    caption: "BeHistorical reference map. The shaded regions mark roughly where the four old orders stood; the dots mark places in the story. Regions are approximate.",
    intro: "Start with the four shaded regions: the old orders that fell between 1911 and 1923. Then find Sarajevo, where the murder of June 1914 took place, and the places far from Europe where the war was fought within months.",
    prompt: "Find Sarajevo and read its note. Which old order once ruled there, and which empire annexed the land in 1908? Then find Togoland and Qingdao. Why would a war that began over Sarajevo reach a place in Africa and a place in China?"
  },
  first10: {
    title: "First & 10: Old Orders and Rival Powers",
    embedUrl: "first-and-10-topic-7-12-old-orders-and-rival-powers-capture.html",
    note: "Read the First & 10 story, answer the three questions, then return to the lesson path."
  },
  evidenceLab: {
    title: "Evidence Lab: Old Orders and Rival Powers",
    intro: "",
    prompt: "See the Evidence Lab cards.",
    items: []
  },
  primarySource: {
    title: "Primary Source: Two Promises, 1914 and 1917",
    intro: "Two short documents, one from each half of the story. SOURCE A is a telegram of 6 July 1914, eight days after the murder in Sarajevo. Germany's chancellor, Theobald von Bethmann Hollweg, sent it to Germany's ambassador in Vienna, the capital of Austria-Hungary. Historians call the promise in it the “Blank Check.” (English translation in Outbreak of the World War: German Documents Collected by Karl Kautsky, Carnegie Endowment for International Peace, 1924, No. 15.) SOURCE B is from Lenin's April Theses, published in the Bolshevik newspaper Pravda on 7 April 1917 (20 April by our calendar), weeks after the tsar fell. (English translation in Lenin's Collected Works, Volume 24, Progress Publishers, 1964, as published on marxists.org.) An ellipsis marks words left out. Some words to know: in Source A, “His Majesty” is Germany's emperor, Kaiser Wilhelm II, and Franz Joseph is the emperor of Austria-Hungary; “not within his competence” means it is not his business to decide. In Source B, a soviet was a council elected by workers, soldiers or peasants; “confiscation” means taking property without paying for it.",
    text: "SOURCE A: Finally, as far as concerns Serbia, His Majesty, of course, can not interfere in the dispute now going on between Austria-Hungary and that country, as it is a matter not within his competence. The Emperor Franz Joseph may, however, rest assured that His Majesty will faithfully stand by Austria-Hungary, as is required by the obligations of his alliance and of his ancient friendship. / SOURCE B: 3) No support for the Provisional Government; the utter falsity of all its promises should be made clear ... 6) ... Confiscation of all landed estates. Nationalisation of all lands in the country, the land to be disposed of by the local Soviets of Agricultural Labourers' and Peasants' Deputies.",
    questions: [
      "Source A: Copy the words that make the promise, and copy the words that say what Germany will not do about Serbia. Put each one into your own words. Which of the four causes of the war does this telegram show?",
      "Source B: What does Lenin want done about the Provisional Government and about the land? Why might a peasant who had no land, in the third year of a war, like these words?",
      "Put the two sources in one chain. Using the lesson, explain in three steps how Germany's promise in Source A helped lead to a world war, how the war helped bring down the tsar, and why many people in Russia were then ready to listen to Lenin in Source B."
    ]
  },
  beSurreal: {
    title: "BeSurreal: The Palace Sweeper",
    desc: "Beijing, November 1914. You have worked in the Forbidden City for twenty years. There is no empire now, but there is still a boy emperor in the palace.",
    intro: "You sweep courtyards in the Forbidden City in Beijing. In August 1900 you hid behind a gate and watched the soldiers of eight foreign powers march through the palace. In 1912 the court gave up the throne. But the boy who was the last emperor, Puyi, is eight years old now, and he still lives in the back half of the palace, with servants who still bow to him. Out in the city, soldiers and officials answer to a president who used to be a general. This month a newspaper says that Japan has taken Qingdao, a port on China's coast, from Germany. In 1900 the Japanese and the Germans marched past you in the same parade.",
    detail: "This scene imagines one worker in a real place. Under the agreement of 1912, the former emperor kept his title and could go on living in the palace for a time. Qingdao surrendered to Japan on 7 November 1914.",
    prompt: "Make two lists: what has changed in China since 1900, and what has kept going? Use at least one thing you can see from inside the palace and one thing from the newspaper. Then answer: two of the powers that marched past you together in 1900 have just fought each other, on China's land. What does that tell you about the powers on top of the world, and about how much power China's new republic has?"
  },
  beInTheRoom: {
    url: "../beintheroom/unit-7/the-petrograd-order.html",
    desc: "Join the Petrograd Soviet in March 1917 and decide how soldiers, workers, ministers, and revolutionaries should handle war, land, food, and divided authority.",
    topicKey: "7.1"
  }
};
