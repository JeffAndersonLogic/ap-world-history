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
    unit: "Unit 6: Consequences of Industrialization",
    topic: "Topic 6.1",
    title: "Rationales for Imperialism",
    subtitle: "How Social Darwinism, nationalism, the civilizing mission, and the desire to convert people to Christianity were used to justify empire, and how those arguments helped empire happen, from 1750 to 1900",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },

  learningTargets: [
    {
      target: "I can explain why governments building empires between 1750 and 1900 needed reasons that would persuade people at home.",
      kc: "Unit 6 Learning Objective A, the context: who an empire needed at home"
    },
    {
      target: "I can explain what Social Darwinism, nationalism, the civilizing mission, and the desire to convert people to Christianity each claimed about empire.",
      kc: "KC-5.2.III, the four ideologies used to justify imperialism"
    },
    {
      target: "I can explain how these ideologies contributed to imperialism, how they reinforced each other, what other causes worked alongside them, and what the arguments left out.",
      kc: "Unit 6 Learning Objective A, how ideologies contributed to imperialism"
    }
  ],

  successCriteria: [
    {
      criteria: "I can name at least two groups at home whose money, votes, service, or faith an empire needed, and explain why a government had to persuade them.",
      kc: "Context: persuading people at home"
    },
    {
      criteria: "I can explain what each of the four ideologies claimed, with one example of someone whose words show that idea.",
      kc: "The four ideologies"
    },
    {
      criteria: "I can explain how the ideologies helped cause imperialism by persuading people and how they reinforced each other, name another cause of imperialism, and name one thing the arguments left out.",
      kc: "Causation: one cause among several"
    }
  ],

  collegeBoardKeyConcepts: [
    {
      code: "Unit 6: Learning Objective A",
      theme: "Learning Objective",
      text: "Explain how ideologies contributed to the development of imperialism from 1750 to 1900.",
      illustrativeExamples: []
    },
    {
      code: "KC-5.2.III",
      theme: "Cultural Developments and Interactions",
      text: "A range of cultural, religious, and racial ideologies were used to justify imperialism, including Social Darwinism, nationalism, the concept of the civilizing mission, and the desire to religiously convert indigenous populations.",
      illustrativeExamples: []
    }
  ],

  stableImages: {
    map:             '../assets/images/instructional-maps/topic-6-1.svg',
    first10:         '../assets/images/commons/punch-rhodes-colossus-8330fa.png',
    contentDelivery: '../assets/images/commons/atelier-nadar-jules-ferry-1832-1893-ministerprasident-1880-1881-1883-1-b95d01.jpg',
    beSurreal:       '../assets/images/commons/georges-clemenceau-nadar-d28afd.jpg',
    skill:           '../assets/images/commons/atelier-nadar-jules-ferry-1832-1893-ministerprasident-1880-1881-1883-1-b95d01.jpg',
    checkpoint1:     '../assets/images/commons/herbert-spencer-ceac20.jpg',
    evidence:        '../assets/images/commons/the-first-step-toward-lightening-the-white-man-s-burden-in-through-tea-33acae.jpg',
    source:          '../assets/images/commons/rudyard-kipling-head-and-shoulders-portrait-facing-right-lccn89715806-1c9c4f.jpg',
    beInTheRoom:     '../assets/images/commons/georges-clemenceau-nadar-d28afd.jpg',
    checkpoint2:     '../assets/images/commons/david-livingstone-photograph-by-maull-polyblank-wellcome-v0026725-b2f686.jpg'
  },

  map: {
    title: "Map: Arguments for Empire, Where Made and Where Aimed",
    intro: "This topic is about arguments, and arguments have places too. Many were made in the capitals of the countries building empires, in speeches, books, and newspapers, and they were aimed at places those countries wanted to rule. This map marks only the places this topic names.",
    url: "../assets/images/instructional-maps/topic-6-1.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-6-1.svg",
    caption: "BeHistorical reference map. Dots mark places named in this topic; shaded regions mark places these arguments and events were about. Regions are approximate.",
    notes: [
      "Find Paris and Berlin, where Ferry and Bülow made their speeches, and London, where the London Missionary Society and the Church Missionary Society were founded.",
      "Follow arrow 1 from Paris to Madagascar: in 1885 Jules Ferry urged France's parliament to vote more money for France's war there.",
      "Follow arrow 2 from Berlin to China: in 1897 Bernhard von Bülow told Germany's parliament that Germany demanded its \"place in the sun.\"",
      "Find India, Vietnam, the Philippines, and southern Africa, and read what the key says happened or was argued about each.",
      "Notice the distance: the people each argument was about lived far from the rooms where it was made."
    ],
    key: [
      { label: "Paris", detail: "In July 1885 Jules Ferry urged the Chamber of Deputies to vote more money for a war in Madagascar that had begun in 1883, and Georges Clemenceau answered him." },
      { label: "Berlin", detail: "In 1897 Bernhard von Bülow told the German parliament that Germany demanded \"our place in the sun,\" in a speech about German claims in China." },
      { label: "London", detail: "The London Missionary Society (1795) and the Church Missionary Society (1799), paid for by churchgoers, sent missionaries to Asia, Africa, and the Pacific." },
      { label: "India", detail: "In 1835 Thomas Macaulay argued for English-language schools in British India." },
      { label: "Vietnam", detail: "In 1858 France and Spain sent warships, giving the execution of Catholic missionaries as a reason." },
      { label: "The Philippines", detail: "In 1899 Rudyard Kipling urged the United States, which had just taken the Philippines, to \"Take up the White Man's burden.\"" },
      { label: "Southern Africa", detail: "Cecil Rhodes made his fortune from diamonds there, beginning in the 1870s." }
    ],
    prompt: "Ferry spoke in Paris about Madagascar, and Bülow spoke in Berlin about China. Who was in the room when Ferry and Bülow spoke, and who was not? Why does that matter?"
  },

  deepReading: {
    title: "The Arguments Made Out Loud",
    desc: "A deeper companion on how each of the four arguments worked: why the man who coined \"survival of the fittest\" opposed empire, why a colony that would never pay could still be worth taking, a standard of \"civilization\" that almost nobody was allowed to meet, and missionaries who served empire and also exposed its worst abuses. Optional, and useful when a checkpoint asks you to explain an ideology rather than define it.",
    url: "deep-reading-topic-6-1-rationales-for-imperialism.html"
  },

  first10: {
    title: "First & 10: Selling Empire at Home",
    embedUrl: "first-and-10-topic-6-1-rationales-for-imperialism-capture.html?v=response-id-fix-v1",
    note: "Read the First & 10 story, answer the three questions, then return to the 6.1 lesson path."
  },

  lecture: {
    title: "Lecture: Selling Empire at Home",
    intro: "Industrial states had the power to take other people's land. But in countries with parliaments, taxpayers, newspapers, and churchgoers who paid for missions, power was not enough: empire had to be sold at home. These cards follow the four arguments the College Board names, who made them, who they persuaded, and what they left out.",
    segments: [
      {
        title: "Power Was Not Enough",
        bullets: [
          "By the late 1800s, parliaments **voted the money** for armies overseas, and voters chose those parliaments. Governments needed young men willing to serve as soldiers and officials, and churchgoers paid for missions.",
          "So a government that wanted an empire had to **persuade people at home**. The arguments it used were **ideologies**, ideas about how the world works and what is right.",
          "On 28 July 1885, Jules Ferry urged France's Chamber of Deputies to vote the government's request for more money for a war in Madagascar that had begun in 1883, and gave three kinds of reasons: economic, \"civilization,\" and \"political and patriotic\" (translated from French). The Chamber voted the money."
        ],
        image: {
          title: "Jules Ferry",
          url: "../assets/images/commons/atelier-nadar-jules-ferry-1832-1893-ministerprasident-1880-1881-1883-1-b95d01.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Atelier_Nadar_-_Jules_Ferry_(1832-1893),_Ministerpr%C3%A4sident_1880-1881,_1883-1885_(Zeno_Fotografie).jpg",
          caption: "Jules Ferry, photographed by the Nadar studio in Paris. Ferry was France's prime minister twice, the second time until March 1885."
        }
      },
      {
        title: "\"Science\" Says So: Social Darwinism",
        bullets: [
          "In 1859 Charles Darwin explained how living things change over many generations. In 1864 **Herbert Spencer** called the idea **\"survival of the fittest.\"**",
          "**Social Darwinism** carried the idea to human races and nations: they compete like animals, so the strong rightly rule the weak. It dressed an old **racial hierarchy** in the language of science.",
          "Its trick was to turn power into proof: ruling others was taken as evidence of being \"fitter.\" That ranking shows in **Cecil Rhodes**'s words of 1877: the British were \"the finest race in the world.\" **Spencer himself opposed imperialism all his life.**"
        ],
        image: {
          title: "Herbert Spencer",
          url: "../assets/images/commons/herbert-spencer-ceac20.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Herbert_Spencer.jpg",
          caption: "Herbert Spencer, the English writer who coined \"survival of the fittest\" in 1864. Others used his phrase to defend empire; he opposed it."
        }
      },
      {
        title: "A Place in the Sun: Nationalism",
        bullets: [
          "After Germany unified in 1871, the great powers measured themselves against each other, and **colonies became a way to keep score**.",
          "Ferry warned that a France that stayed home would fall \"from the first rank to the third or the fourth.\" In 1897 Germany's Bernhard von Bülow demanded \"our **place in the sun**\" (both translated).",
          "**Nationalism** made empire feel like patriotism: to doubt the empire was to doubt your own country."
        ],
        image: {
          title: "The Rhodes Colossus (Punch, 1892)",
          url: "../assets/images/commons/punch-rhodes-colossus-8330fa.png",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Punch_Rhodes_Colossus.png",
          caption: "Cecil Rhodes standing astride Africa, drawn by Edward Linley Sambourne for the British magazine Punch, December 1892."
        }
      },
      {
        title: "A Duty to \"Civilize\"",
        bullets: [
          "The **civilizing mission** claimed that ruling others was a duty that brought them schools, railways, law, and medicine. In British India in 1835, Thomas Macaulay argued for English-language schools.",
          "Ferry, 1885: \"The superior races have a right because they have a duty. They have the duty to civilize the inferior races.\" (Translated from French.) Kipling, 1899, to the United States: \"Take up the White Man's burden.\"",
          "That is **paternalism**, treating whole peoples as children who need a guardian. A few days after Ferry spoke, **Georges Clemenceau** answered: \"Superior races? Inferior races? That is easily said!\" (translated from French)"
        ],
        image: {
          title: "Rudyard Kipling, 1899",
          url: "../assets/images/commons/rudyard-kipling-head-and-shoulders-portrait-facing-right-lccn89715806-1c9c4f.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Rudyard_Kipling,_head-and-shoulders_portrait,_facing_right_LCCN89715806.jpg",
          caption: "Rudyard Kipling, the British writer, in a portrait print of 1899, the year he published \"The White Man's Burden\" (Library of Congress)."
        }
      },
      {
        title: "Saving Souls: Religious Conversion",
        bullets: [
          "From the 1790s, Protestant **missionary societies** in Britain, paid for by ordinary churchgoers, sent **missionaries** to Asia, Africa, and the Pacific. Catholic missions grew too.",
          "Most missionaries went for their faith. But the desire to convert people became an argument for empire: in 1857 David Livingstone was reported telling a Cambridge audience he would go back \"to try to make an open path for commerce and Christianity.\"",
          "An attack on missionaries could become a reason to act: in 1858 France and Spain sent warships to Vietnam, giving the execution of Catholic missionaries as a reason."
        ],
        image: {
          title: "David Livingstone",
          url: "../assets/images/commons/david-livingstone-photograph-by-maull-polyblank-wellcome-v0026725-b2f686.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:David_Livingstone._Photograph_by_Maull_%26_Polyblank._Wellcome_V0026725.jpg",
          caption: "David Livingstone, the Scottish missionary and explorer, photographed by the London studio Maull & Polyblank (Wellcome Collection)."
        }
      },
      {
        title: "How the Ideas Helped Cause Empire",
        bullets: [
          "The ideas were **one cause among several**: factories' needs (Topics 6.4 and 6.5) and industrial ships and weapons (Unit 5) mattered too.",
          "The ideas **persuaded**: parliaments to vote the money, young men to volunteer, churchgoers to give, officials to believe they were doing good. They **reinforced each other**, and they were **hard to argue with**.",
          "Every one of these arguments was about people who were not in the room when it was made."
        ],
        image: {
          title: "Georges Clemenceau",
          url: "../assets/images/commons/georges-clemenceau-nadar-d28afd.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Georges_Clemenceau_Nadar.jpg",
          caption: "Georges Clemenceau, photographed by Nadar, probably in the 1870s. In July 1885 he answered Ferry's speech in the Chamber of Deputies."
        }
      }
    ],
    videos: [
      {
        title: "Heimler's History: AP World Topic 6.1, Rationales for Imperialism (search)",
        url: "https://www.youtube.com/results?search_query=Heimler+AP+World+6.1+rationales+for+imperialism",
        prompt: "Listen for who each argument was meant to persuade, and for one cause of imperialism that was not an idea."
      }
    ]
  },

  beSurreal: {
    title: "BeSurreal: Before the Vote",
    desc: "Paris, July 1885. You are a deputy in France's parliament, and in a few days you vote on money for a war in Madagascar.",
    intro: "You are a deputy in France's Chamber of Deputies, elected by the men of a small town in the south. Tonight, 28 July 1885, you walk home along the Seine after a long sitting. This afternoon Jules Ferry spoke for more money for the war France has been fighting in Madagascar since 1883: new markets for French factories, France's rank among the great powers, and the \"duty to civilize the inferior races.\" The deputies around you cheered and shouted. Your voters back home are farmers and shopkeepers, and their taxes would pay for the war. Your priest reminds you that French missionaries work in Madagascar. The newspaper you read at breakfast says France must not fall behind Britain and Germany. In a few days, after Georges Clemenceau answers Ferry, you will vote on the money.",
    detail: "You have never been to Madagascar. Nobody from Madagascar sits in the Chamber. The only people you have to answer to tonight are in France.",
    prompt: "Which of Ferry's reasons would be hardest for you to vote against, and why? Who in your town would that reason persuade? Then name one question nobody in the Chamber asked the people of Madagascar. Use your answer to explain how an argument for empire did its work at home."
  },

  skillBuilder: {
    label: "Contextualization practice",
    title: "Put One Speech Inside the Bigger Story",
    intro: "Topic 6.1 asks you to contextualize: take one specific thing, here a speech, and explain the bigger historical story it is part of, and how that story helps explain it. Context is not just \"what came before.\" It has to explain why the specific thing happened. Watch the move on an example from everyday life, then use it on Jules Ferry's speech of 28 July 1885.",
    steps: [
      { label: "Name the specific thing", text: "Say exactly what it is, who made it, where and when. Example: in 2024, a school board member gives a speech asking the town to pay for a new stadium." },
      { label: "Name the bigger story", text: "Say what larger development was going on at the same time, in many places. Example: towns across the state were competing to attract families and businesses." },
      { label: "Connect them", text: "Say how the bigger story explains the specific thing. Example: \"Because towns were competing, the board member argued that a stadium would keep the town from falling behind its neighbors.\"" },
      { label: "Write it in one sentence", text: "Use this frame: \"[Specific thing] happened inside [bigger story]: [how the bigger story explains it].\"" }
    ],
    prompt: "Now do it with a real speech. On 28 July 1885, Jules Ferry urged France's Chamber of Deputies to vote the government's request for more money for its war in Madagascar, which had begun in 1883. He said that France's factories needed new places to sell their goods; that a great nation that stayed at home would \"descend from the first rank to the third or the fourth\"; and that the superior races had \"the duty to civilize the inferior races\" (translated from French). First, describe the specific thing: who spoke, where, when, and what he was asking for. Second, name ONE bigger story from the lesson that this speech is part of: rivalry among the great powers after 1871, industrial factories looking for markets (Unit 5), or a parliament that had to be persuaded to pay. Third, explain how that bigger story helps explain why Ferry said what he said. Fourth, write one sentence with the frame.",
    criteria: [
      "I described the specific thing: who spoke, where, when, and what he asked for.",
      "I named one bigger story the speech is part of, with a detail from the lesson.",
      "I explained how that bigger story helps explain what Ferry said.",
      "I wrote one sentence with the frame."
    ]
  },

  checkpoints: [
    {
      title: "Checkpoint 1: Who Had to Be Persuaded, and How",
      subtitle: "Checks Learning Targets 1 and 2 and Success Criteria 1 and 2.",
      cardDesc: "Why an empire needed reasons that persuaded people at home, and what each of the four ideologies claimed.",
      learningTargets: [
        "I can explain why governments building empires between 1750 and 1900 needed reasons that would persuade people at home.",
        "I can explain what Social Darwinism, nationalism, the civilizing mission, and the desire to convert people to Christianity each claimed about empire."
      ],
      successCriteria: [
        "I can name at least two groups at home whose money, votes, service, or faith an empire needed, and explain why a government had to persuade them.",
        "I can explain what each of the four ideologies claimed, with one example of someone whose words show that idea."
      ],
      prompt: "Answer in three steps. (1) Name TWO groups of people at home that a government building an empire in the late 1800s needed, and say what it needed from each. (2) Explain why that meant the government had to persuade them. (3) For EACH of the four ideologies (Social Darwinism, nationalism, the civilizing mission, and the desire to convert people to Christianity), say in one or two sentences what it claimed, and name one person from the lesson whose words show that idea (for Social Darwinism, the racial ranking it dressed up as science).",
      responseType: "Checkpoint 1",
      skill: "Contextualization",
      terms: ["persuade", "parliament", "voters", "taxpayers", "money", "soldiers", "enlist", "volunteer", "churchgoers", "missionaries", "newspapers", "officials", "Social Darwinism", "survival of the fittest", "Spencer", "Darwin", "racial hierarchy", "race", "Rhodes", "nationalism", "rank", "place in the sun", "Bülow", "Ferry", "civilizing mission", "duty", "civilize", "Macaulay", "Kipling", "burden", "paternalism", "conversion", "convert", "Christianity", "missionary", "Livingstone", "ideology", "justify"],
      focus: ["Name two groups at home an empire needed, and what it needed from each.", "Explain why the government had to persuade them.", "Say what each of the four ideologies claimed.", "Name one person whose words show each idea."]
    },
    {
      title: "Checkpoint 2: How the Ideas Helped Cause Empire",
      subtitle: "Checks Learning Target 3 and Success Criterion 3, and Unit 6 Learning Objective A: how ideologies contributed to the development of imperialism from 1750 to 1900.",
      cardDesc: "How the four ideologies contributed to imperialism, alongside its other causes, and what the arguments left out.",
      learningTargets: [
        "I can explain how these ideologies contributed to imperialism, how they reinforced each other, what other causes worked alongside them, and what the arguments left out."
      ],
      successCriteria: [
        "I can explain how the ideologies helped cause imperialism by persuading people and how they reinforced each other, name another cause of imperialism, and name one thing the arguments left out."
      ],
      prompt: "Explain how ideologies contributed to the development of imperialism from 1750 to 1900. (1) Choose TWO of the four ideologies and explain how each one helped empire happen: who did it persuade, and to do what? Use a specific example for each. (2) Explain how the two ideologies reinforced each other. (3) Name ONE cause of imperialism that was not an ideology. (4) Explain one thing these arguments left out, and why that mattered.",
      responseType: "Checkpoint 2",
      skill: "Causation",
      terms: ["contributed", "cause", "because", "led to", "persuade", "voters", "parliament", "money", "soldiers", "churchgoers", "officials", "Social Darwinism", "survival of the fittest", "racial hierarchy", "nationalism", "rank", "place in the sun", "civilizing mission", "duty", "burden", "paternalism", "conversion", "missionaries", "Ferry", "1885", "Clemenceau", "Rhodes", "Kipling", "Livingstone", "Bülow", "Macaulay", "reinforced", "factories", "raw materials", "markets", "steamships", "weapons", "left out", "never asked"],
      focus: ["Explain how two ideologies each helped empire happen, with an example.", "Explain how they reinforced each other.", "Name one cause that was not an ideology.", "Explain one thing the arguments left out."]
    }
  ],

  images: [],

  evidenceLab: {
    title: "Evidence Lab: The Arguments, in Their Own Words and Pictures",
    task: "The Evidence Lab cards are set in the renderer config.",
    prompt: "See the Evidence Lab cards."
  },

  primarySource: {
    title: "Primary Source: Kipling, \"The White Man's Burden\" (1899)",
    intro: "In 1899, as the United States decided whether to keep the Philippines, which it had taken from Spain in 1898, the British writer Rudyard Kipling published a poem urging Americans to rule them. This is its first stanza, in the poem's own words and punctuation. The full poem is in the public domain.",
    text: "Take up the White Man's burden— / Send forth the best ye breed— / Go bind your sons to exile / To serve your captives' need; / To wait in heavy harness, / On fluttered folk and wild— / Your new-caught, sullen peoples, / Half-devil and half-child. (Rudyard Kipling, \"The White Man's Burden,\" 1899)",
    questions: [
      "Kipling calls ruling the Philippines a \"burden.\" Which of the four ideologies does that word belong to, and how can you tell?",
      "What does the poem say about the people being ruled? Which words show it?",
      "Who was this poem written to persuade, and what did it ask them to do? Whose voice is missing from it?"
    ]
  },

  beInTheRoom: {
    url: "",
    desc: "See the renderer config."
  }

};
