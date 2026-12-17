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
    topic: "Topic 7.3",
    title: "Conducting World War I",
    subtitle: "The first total war: how governments mobilized whole societies, at home and in the colonies, and how new weapons raised casualties to a new level",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },

  learningTargets: [
    {
      target: "I can explain why World War I is called the first total war, and what changed and what kept going in the way war was fought.",
      kc: "KC-6.2.IV.A.i",
      theme: "Technology and Innovation"
    },
    {
      target: "I can explain how governments used propaganda, art, media and intensified nationalism to mobilize people at home and in the colonies.",
      kc: "KC-6.2.IV.A.i",
      theme: "Technology and Innovation"
    },
    {
      target: "I can explain how new military technology led to increased levels of wartime casualties.",
      kc: "KC-6.1.III.C.i",
      theme: "Technology and Innovation"
    }
  ],

  successCriteria: [
    {
      criteria: "I can define total war (civilians, industry and the government itself all mobilized), give specific evidence that World War I fits it, and name one thing that kept going.",
      kc: "KC-6.2.IV.A.i",
      theme: "Technology and Innovation"
    },
    {
      criteria: "I can use specific evidence, such as recruiting posters, the Somme film, official war art, the party truces of 1914, and soldiers and workers from India, Africa and China, to explain how governments mobilized people at home and in the colonies.",
      kc: "KC-6.2.IV.A.i",
      theme: "Technology and Innovation"
    },
    {
      criteria: "I can explain why defense was stronger than attack (machine guns, artillery, rifles, wire and railways against men on foot), and how that and new weapons such as gas, tanks, aircraft and submarines raised casualties.",
      kc: "KC-6.1.III.C.i",
      theme: "Technology and Innovation"
    }
  ],

  collegeBoardKeyConcepts: [
    {
      code: "Thematic Focus, Technology and Innovation (TEC)",
      theme: "Technology and Innovation",
      text: "Human adaptation and innovation have resulted in increased efficiency, comfort, and security, and technological advances have shaped human development and interactions with both intended and unintended consequences.",
      illustrativeExamples: []
    },
    {
      code: "Unit 7: Learning Objective C",
      theme: "Learning Objective",
      text: "Explain how governments used a variety of methods to conduct war.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.IV.A.i",
      theme: "Technology and Innovation",
      text: "World War I was the first total war. Governments used a variety of strategies, including political propaganda, art, media, and intensified forms of nationalism, to mobilize populations (both in the home countries and the colonies) for the purpose of waging war.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.1.III.C.i",
      theme: "Technology and Innovation",
      text: "New military technology led to increased levels of wartime casualties.",
      illustrativeExamples: []
    }
  ],

  lecture: {
    title: "Conducting World War I: The First Total War",
    intro: "Use these cards to follow the change: a short war of armies became a long war of whole societies. Look in three places, the battlefield, the home front and the empire, and ask what changed and what kept going.",
    videos: [
      {
        title: "Heimler's History: AP World Topic 7.3",
        url: "https://www.youtube.com/results?search_query=Heimler+AP+World+7.3+Conducting+World+War+I",
        previewImage: "../assets/images/commons/cheshire-regiment-trench-somme-1916-a90b72.jpg",
        prompt: "Watch for the meaning of total war, the strategies governments used to mobilize people at home and in the colonies, and how new technology raised casualties."
      }
    ],
    segments: [
      {
        title: "I. A Short War That Froze",
        bullets: [
          "In August 1914 most leaders expected a **short war**, like the wars Europe remembered: Prussia beat Austria in seven weeks in 1866, and France's main armies were broken in about six weeks in 1870. Britain's war minister, Lord Kitchener, was one of the few who warned it could last years.",
          "By Christmas the armies on the Western Front had **dug in**: a line of trenches more than 400 miles long, from the coast of Belgium to Switzerland, that hardly moved for more than three years.",
          "So the question of the topic: **how do you fight a war no one can win quickly?** Look for the answer on the battlefield, on the home front and in the empire."
        ],
        image: {
          title: "European alliances, 1914",
          caption: "A modern historical map of Europe in 1914, drawn for Wikimedia Commons (CC BY-SA 2.5): the two alliance blocs of 1914 before the war began. Italy, shown with Germany, stayed out in 1914 and joined the other side in 1915. Not a document from the period.",
          url: "../assets/images/commons/map-europe-alliances-1914-en-45b938.svg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Map_Europe_alliances_1914-en.svg"
        }
      },
      {
        title: "II. New Weapons, a Frozen Front",
        bullets: [
          "A defender had **machine guns**, **quick-firing artillery**, rifles, **barbed wire** in front and **railways** behind. An attacker could shell the trenches first, but then its men crossed open ground **on foot**. So **defense was stronger than attack**.",
          "An attack could take a trench, sometimes a second, but not break through. The war became a **stalemate**, and the generals tried **attrition**: wear the enemy down until he ran out of men.",
          "On **1 July 1916**, the first day of the Battle of the Somme, the British Army suffered **57,470** casualties, about **19,240** of them killed. Shells, more than bullets, did most of the killing and wounding."
        ],
        image: {
          title: "A captured trench on the Somme, July 1916",
          caption: "Men of A Company, 11th Battalion, the Cheshire Regiment, in a German trench they had captured at Ovillers-la-Boisselle, July 1916; one keeps watch while others sleep. Photograph by John Warwick Brooke, an official British army photographer. Public domain.",
          url: "../assets/images/commons/cheshire-regiment-trench-somme-1916-a90b72.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Cheshire_Regiment_trench_Somme_1916.jpg"
        }
      },
      {
        title: "III. Weapons to Break the Deadlock",
        bullets: [
          "**Poison gas**: chlorine near Ypres on **22 April 1915**, then phosgene and, from 1917, **mustard gas**. Gas masks answered each new gas.",
          "**Tanks**, first sent into battle by the British on **15 September 1916**, could cross wire and trenches. **Aircraft** went from watching the enemy to fighting and bombing, and German airships and airplanes bombed British towns.",
          "German **U-boats** sank merchant ships, and on **7 May 1915** the liner **Lusitania**, killing nearly 1,200 people.",
          "By November 1918 about **9 million** soldiers had been killed and about **21 million** wounded. Kept going: soldiers on foot, millions of **horses**, and disease."
        ],
        image: {
          title: "A British Mark I tank, September 1916",
          caption: "A British Mark I tank, named C-15, near Thiepval on the Somme, 25 September 1916, ten days after tanks first went into battle. The wire frame on its roof was meant to throw off grenades. Photograph by Ernest Brooks. Public domain.",
          url: "../assets/images/commons/british-mark-i-male-tank-somme-25-september-1916-81ff6c.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:British_Mark_I_male_tank_Somme_25_September_1916.jpg"
        }
      },
      {
        title: "IV. A Whole Society at War",
        bullets: [
          "**Total war**: a war in which **civilians, industry and the government itself** are all mobilized for the war, not only the army.",
          "Britain relied on volunteers until early 1916, then began **conscription**. After a shortage of shells in 1915, a **Ministry of Munitions** directed what the factories made; by 1918 almost a million British women made munitions.",
          "Governments took over railways, set prices, **rationed** food and sold **war bonds**. Britain's **Defence of the Realm Act** (8 August 1914) let the government censor the press. Britain's blockade cut Germany's food imports, and German families went hungry."
        ],
        image: {
          title: "The home front",
          caption: "BeHistorical illustration of the home front. It is artwork, not a historical picture.",
          url: "",
          sourceUrl: ""
        }
      },
      {
        title: "V. Propaganda, Art, Media and Nationalism",
        bullets: [
          "**Intensified nationalism**: on 4 August 1914 France's leaders called for a **\"sacred union\"** and Germany's parties agreed to a **party truce**. The nationalism of Topic 7.2 kept going, made stronger by governments.",
          "**Propaganda**: posters such as \"Britons: [Lord Kitchener] Wants You\" (1914), and writers such as Arthur Conan Doyle, Thomas Hardy and H. G. Wells, asked by Britain's government in secret to write for the cause.",
          "**Media**: newspapers printed what the censors allowed; the official film *The Battle of the Somme* (1916) sold about 20 million tickets in Britain in six weeks, by one estimate. **Art**: Britain sent official war artists to the front from 1916.",
          "Ask of each: **who made it**, and **what did it want people to do**?"
        ],
        image: {
          title: "\"Britons: [Lord Kitchener] Wants You\", 1914",
          caption: "British recruiting poster, 1914, after Alfred Leete's cover for the magazine London Opinion. Made when Britain still relied on volunteers. Public domain.",
          url: "../assets/images/commons/kitchener-britons-1b6165.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Kitchener-Britons.jpg"
        }
      },
      {
        title: "VI. Mobilizing the Colonies",
        bullets: [
          "The Key Concept says governments mobilized people **\"both in the home countries and the colonies.\"**",
          "**India**: about 1.4 million Indians served in the war, about a million of them overseas. **French West Africa**: about 200,000 soldiers, the *tirailleurs sénégalais*. Britain and France also brought about 140,000 workers from **China**, which was not a colony.",
          "In **East Africa**, hundreds of thousands of African men were made to carry supplies; tens of thousands of carriers in British service died, most from disease, hunger and overwork.",
          "Empires recruited with **pay, quotas, force and promises**. Whether the promises were kept is the story of Topic 7.5."
        ],
        image: {
          title: "Indian cyclist troops on the Somme, July 1916",
          caption: "Indian cyclist troops at a crossroads on the Fricourt to Mametz road, Somme, July 1916. Photograph by John Warwick Brooke. Public domain.",
          url: "../assets/images/commons/indian-bicycle-troops-somme-1916-iwm-q-3983-e6155c.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Indian_bicycle_troops_Somme_1916_IWM_Q_3983.jpg"
        }
      },
      {
        title: "VII. What Changed, and What Kept Going",
        bullets: [
          "**Changed**: war went from a contest of armies to a contest of **whole societies**. The government reached into factories, kitchens, newspapers, art and colonies, and new weapons multiplied the dead.",
          "**Kept going**: **empire**, relied on more than ever; **nationalism**, made stronger by governments; and much of the old way of fighting, soldiers on foot and horses in their millions.",
          "The war ended with the armistice of **11 November 1918**. Governments had learned to run a whole economy, and Topic 7.4 asks what they would do with that power."
        ],
        image: {
          title: "Gassed, by John Singer Sargent, 1919",
          caption: "John Singer Sargent's painting Gassed, finished in 1919 for Britain's War Memorials Committee, from what he saw near Arras in August 1918. Official war art, painted after the fighting it shows. Imperial War Museum. Public domain.",
          url: "../assets/images/commons/sargent-john-singer-ra-gassed-google-art-project-b9d67a.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Sargent%2C_John_Singer_%28RA%29_-_Gassed_-_Google_Art_Project.jpg"
        }
      }
    ]
  },

  map: {
    title: "Map: A European War Fought by the World",
    url: "../assets/images/instructional-maps/topic-7-3.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-7-3.svg",
    caption: "A BeHistorical instructional map: the two fronts in Europe, and the colonies and countries whose soldiers and workers were brought into the war. Shaded regions mark places, not borders.",
    intro: "Use the map to see both parts of the Key Concept: the fronts in Europe where the war froze, and the places far from Europe whose people the empires mobilized to fight it.",
    prompt: "Find the Western Front and the three arrows that point to it. Using the map, explain why a war fought in Europe needed soldiers and workers from India, West Africa and China, and name one place where Africans worked for the war in Africa itself.",
    notes: [
      "The **Western Front** froze into a line of trenches across Belgium and France; the **Eastern Front**, far longer, moved much more.",
      "The arrows show people brought to France: **Indian soldiers**, **West African soldiers** and **Chinese workers**. They show where people came from, not the routes they traveled; most came by sea.",
      "In **East Africa**, Britain fought to take Germany's colony, and hundreds of thousands of African carriers moved its supplies.",
      "The fronts were in Europe; the people who fought and worked for the war came from around the world."
    ]
  },

  deepReading: {
    title: "When a War Stops Being Fought by Armies",
    desc: "A longer companion to the First & 10: why the front froze and what finally moved it, how governments ran whole societies for the war, and how the empires mobilized their colonies. Optional, for students who want more depth.",
    url: "deep-reading-topic-7-3-conducting-wwi.html"
  },

  first10: {
    title: "First & 10: The First Total War",
    note: "Read the First & 10, answer the three questions and rate your confidence, then return to the 7.3 lesson path."
  },

  images: [
    {
      title: "\"Britons: [Lord Kitchener] Wants You\", 1914",
      url: "../assets/images/commons/kitchener-britons-1b6165.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Kitchener-Britons.jpg",
      caption: "British recruiting poster, 1914, made when Britain still relied on volunteers.",
      prompt: "What does this poster ask the viewer to do, and which of the Key Concept's strategies does it show?"
    },
    {
      title: "A captured trench on the Somme, July 1916",
      url: "../assets/images/commons/cheshire-regiment-trench-somme-1916-a90b72.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Cheshire_Regiment_trench_Somme_1916.jpg",
      caption: "British soldiers in a captured German trench at Ovillers-la-Boisselle, July 1916. Official photograph.",
      prompt: "What does this photograph show about how the armies on the Western Front lived and fought?"
    },
    {
      title: "Indian cyclist troops on the Somme, July 1916",
      url: "../assets/images/commons/indian-bicycle-troops-somme-1916-iwm-q-3983-e6155c.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Indian_bicycle_troops_Somme_1916_IWM_Q_3983.jpg",
      caption: "Indian soldiers in France, 1916. Official photograph.",
      prompt: "How does this photograph support the claim that governments mobilized people \"both in the home countries and the colonies\"?"
    },
    {
      title: "Gassed, by John Singer Sargent, 1919",
      url: "../assets/images/commons/sargent-john-singer-ra-gassed-google-art-project-b9d67a.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Sargent%2C_John_Singer_%28RA%29_-_Gassed_-_Google_Art_Project.jpg",
      caption: "Official war art, painted for a British government committee after the war.",
      prompt: "This painting is official war art and a picture of a new weapon's cost. How can one source be evidence for both Key Concepts?"
    }
  ],

  evidenceLab: {
    title: "Evidence Lab: Reading Total War Through Evidence",
    task: "Choose one card and explain which part of this topic it is evidence for: total war (mobilizing people at home or in the colonies) or new military technology and its casualties.",
    prompt: "This card shows... It is evidence of... because... What it cannot show is..."
  },

  primarySource: {
    title: "Primary Source: Wilfred Owen, \"Dulce et Decorum Est\" (written 1917 to 1918)",
    intro: "Wilfred Owen was a British officer on the Western Front. He wrote this poem in 1917 and 1918 and was killed on 4 November 1918, a week before the armistice; it was published after his death. The poem describes a gas attack and then turns on the people at home who told children that war is glorious. Its Latin title and last lines quote the Roman poet Horace: \"It is sweet and fitting to die for one's country.\"",
    text: "Gas! GAS! Quick, boys! ... Fitting the clumsy helmets just in time; / But someone still was yelling out and stumbling / And flound'ring like a man in fire or lime ... // If you could hear, at every jolt, the blood / Come gargling from the froth-corrupted lungs, ... / My friend, you would not tell with such high zest / To children ardent for some desperate glory, / The old Lie: Dulce et decorum est / Pro patria mori.",
    questions: [
      "What new weapon does Owen describe, and what does he say it did to a man?",
      "Owen calls the old motto \"the old Lie.\" What is his argument, and what evidence from the poem does he use to support it?",
      "Owen wrote as an officer who had been in the fighting. How does that make the poem useful as evidence about the war, and what might it leave out?"
    ]
  }
};
