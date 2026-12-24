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

// Combined lesson: Topics 6.1 and 6.2 on one page (docs/claude/combined-lessons.md).
// meta.topic is the internal id; students see "Topics 6.1 and 6.2", which the
// renderer derives from scripts/lib/combined-lessons.js. Story:
// docs/TOPIC-6-12-STORY-DRAFT.md. The original 6.1 and 6.2 pages are untouched.
window.BEHISTORICAL_LESSON = {
  meta: {
    course: "AP WORLD HISTORY",
    unit: "Unit 6: Consequences of Industrialization",
    topic: "Topic 6.12",
    title: "Reasons and Roads to Empire",
    subtitle: "Empire had to be sold at home and taken abroad. Four ideas did the selling: science, the nation, duty, and faith. Five roads did the taking, and every road ended with one state ruling land that other people had ruled.",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },
  learningTargets: [
    {
      target: "I can explain why governments needed to persuade people at home before they built empires between 1750 and 1900, and what Social Darwinism, nationalism, the civilizing mission, and the desire to convert people to Christianity each claimed.",
      kc: "KC-5.2.III",
      theme: "Cultural Developments and Interactions"
    },
    {
      target: "I can explain five ways states took or tightened control of land: a government taking over from a company or a king, new powers taking land in Asia and the Pacific as Spain and Portugal faded, war and diplomacy in Africa, settler colonies, and conquering and settling the land next door.",
      kc: "KC-5.2.I.A; KC-5.2.I.B; KC-5.2.I.C; KC-5.2.I.D; KC-5.2.II.B",
      theme: "Governance"
    },
    {
      target: "I can explain how an idea helped empire happen, alongside other causes, and compare two of the ways state power shifted: one way they were alike, one way they were different, and why.",
      kc: "Unit 6: Learning Objectives A and B",
      theme: "Cultural Developments and Interactions; Governance"
    }
  ],
  successCriteria: [
    {
      criteria: "I can name a group at home that an empire needed, explain why a government had to persuade it, and say what each of the four ideologies claimed.",
      kc: "KC-5.2.III",
      theme: "Cultural Developments and Interactions"
    },
    {
      criteria: "I can give one specific example of each of the five ways, and say who held power before and who held it after.",
      kc: "KC-5.2.I.A; KC-5.2.I.B; KC-5.2.I.C; KC-5.2.I.D; KC-5.2.II.B",
      theme: "Governance"
    },
    {
      criteria: "I can explain who one ideology persuaded and to do what, name one cause of empire that was not an idea, and compare two ways state power shifted, with an example of each, one similarity, one difference, and a reason for the difference.",
      kc: "Unit 6: Learning Objectives A and B",
      theme: "Cultural Developments and Interactions; Governance"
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
    },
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
      illustrativeExamples: [
        "Shift from the private ownership of the Congo by King Leopold II to the Belgium government",
        "Shift from the Dutch East India Company to Dutch government control in Indonesia and Southeast Asia"
      ]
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
      illustrativeExamples: [
        "Britain in West Africa",
        "Belgium in the Congo",
        "French in West Africa"
      ]
    },
    {
      code: "KC-5.2.I.D",
      theme: "Governance",
      text: "Europeans established settler colonies in some parts of their empires.",
      illustrativeExamples: [
        "New Zealand"
      ]
    },
    {
      code: "KC-5.2.II.B",
      theme: "Governance",
      text: "The United States, Russia, and Japan expanded their land holdings by conquering and settling neighboring territories.",
      illustrativeExamples: []
    }
  ],
  lecture: {
    title: "Reasons and Roads to Empire",
    intro: "Use these cards to follow both halves of the story. First, the ideas that sold empire at home: for each one, ask who it was meant to persuade. Then the roads by which states took land: for each one, ask who held power before, how it changed hands, and who moved in.",
    videos: [
      {
        title: "Heimler's History: AP World Topic 6.1, Rationales for Imperialism (search)",
        url: "https://www.youtube.com/results?search_query=Heimler+AP+World+6.1+rationales+for+imperialism",
        prompt: "Listen for who each argument was meant to persuade, and for one cause of imperialism that was not an idea."
      },
      {
        title: "Heimler's History: AP World Topic 6.2, State Expansion (search)",
        url: "https://www.youtube.com/results?search_query=Heimler+AP+World+6.2+state+expansion",
        prompt: "Listen for two different ways a state gained land, and for one example that was not in Africa."
      }
    ],
    segments: [
      {
        title: "Power Was Not Enough",
        bullets: [
          "By the late 1800s, elected parliaments in Britain, France and Germany **voted money** for armies overseas, and voters chose those parliaments. Governments needed young men willing to serve as soldiers and officials, and churchgoers paid for missions.",
          "So a government that wanted an empire had to **persuade people at home**. Many of the arguments it used were **ideologies**, ideas about how the world works and what is right.",
          "On 28 July 1885, Jules Ferry urged France's Chamber of Deputies to vote more money for a war France had been fighting in Madagascar since 1883. He gave three kinds of reasons: economic, \"civilization,\" and \"political and patriotic\" (translated from French). The Chamber voted the money."
        ],
        image: {
          title: "Jules Ferry",
          url: "../assets/images/commons/atelier-nadar-jules-ferry-1832-1893-ministerprasident-1880-1881-1883-1-b95d01.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Atelier_Nadar_-_Jules_Ferry_(1832-1893),_Ministerpr%C3%A4sident_1880-1881,_1883-1885_(Zeno_Fotografie).jpg",
          caption: "Jules Ferry, photographed by the Nadar studio in Paris. Ferry was France's prime minister twice, the second time until March 1885."
        }
      },
      {
        title: "Two Ideas: Science and the Nation",
        bullets: [
          "**Social Darwinism** took a phrase from the study of living things, Herbert Spencer's \"survival of the fittest\" (1864), and carried it to human races and nations: they compete like animals, so the strong rightly rule the weak. It dressed an old **racial hierarchy** in the language of science.",
          "In 1900 the scientist **Karl Pearson** told a British lecture audience that a nation stays strong by contest, \"chiefly by way of war with inferior races.\" Spencer ranked races too, but **he opposed conquering them**.",
          "**Nationalism** made colonies a way to keep score. After Germany unified in 1871 the great powers measured themselves against each other. In 1897 Germany's Bernhard von Bülow demanded \"our **place in the sun**\" (translated from German). Supporters could say that anyone who doubted the empire doubted the country."
        ],
        image: {
          title: "The Rhodes Colossus (Punch, 1892)",
          url: "../assets/images/commons/punch-rhodes-colossus-8330fa.png",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Punch_Rhodes_Colossus.png",
          caption: "Cecil Rhodes standing astride Africa, drawn by Edward Linley Sambourne for the British magazine Punch, December 1892."
        }
      },
      {
        title: "Two More Ideas: Duty and Faith",
        bullets: [
          "The **civilizing mission** claimed that ruling others was a duty that brought them schools, railways, law, and medicine. Ferry, 1885: \"The superior races have a right because they have a duty\" (translated). Kipling, 1899, to the United States: \"Take up the White Man's burden.\"",
          "That is **paternalism**, treating whole peoples as children who need a guardian. The people being \"civilized\" were never asked.",
          "**Religious conversion:** from the 1790s churchgoers paid for **missionaries**. Most went for their faith, not for a flag. But the desire to convert people became an argument for empire: in 1858 France and Spain sent warships to Vietnam, giving the execution of Catholic missionaries as a reason."
        ],
        image: {
          title: "Rudyard Kipling, 1899",
          url: "../assets/images/commons/rudyard-kipling-head-and-shoulders-portrait-facing-right-lccn89715806-1c9c4f.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Rudyard_Kipling,_head-and-shoulders_portrait,_facing_right_LCCN89715806.jpg",
          caption: "Rudyard Kipling, the British writer, in a portrait print of 1899, the year he published \"The White Man's Burden\" (Library of Congress)."
        }
      },
      {
        title: "From a Vote to a Conquest: Madagascar",
        bullets: [
          "A few days after Ferry spoke, **Georges Clemenceau** answered him: \"Superior races? Inferior races? That is easily said!\" (translated from French). He lost: the money was voted.",
          "That December a treaty ended the war and gave France control of Madagascar's dealings with other countries. In 1895 a second war took the capital, and in 1896 France made the island a colony. War, a vote, a treaty, a second war, a colony: selling the empire at home and taking it abroad went on together.",
          "The ideas were **one cause among several**: factories' needs (Topics 6.4 and 6.5) and industrial ships and weapons (Unit 5) mattered too. And some land was taken long before some of these ideas existed: the United States bought Louisiana in 1803.",
          "To compare the ways states took land, ask three questions: **Who held power before? How did it change hands? Who moved in?**"
        ],
        image: {
          title: "Georges Clemenceau",
          url: "../assets/images/commons/georges-clemenceau-nadar-d28afd.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Georges_Clemenceau_Nadar.jpg",
          caption: "Georges Clemenceau, photographed by Nadar, probably in the 1870s. In July 1885 he answered Ferry's speech in the Chamber of Deputies."
        }
      },
      {
        title: "Roads 1 and 2: Takeovers and New Flags",
        bullets: [
          "**Road 1, a government takes over.** The Dutch government took over the Dutch East India Company's lands in 1799. After the rebellion of 1857 Britain's Parliament ended company rule in India, and in 1858 Queen Victoria's **proclamation** announced it. States also tightened control of colonies they already held, as the Dutch did across what is now Indonesia.",
          "**The Congo** was King Leopold II's **own state** from 1885, not Belgium's. His agents forced people to collect rubber, with beatings, hostage-taking and killing. In 1908 Belgium's parliament voted to **annex** it. Forced labor went on under Belgian rule.",
          "**Road 2, new flags over Asia and the Pacific.** Spain and Portugal faded. Britain took Burma; France took Vietnam, Cambodia and Laos. **Japan** took Taiwan from China in 1895, and the **United States** took the Philippines from Spain in 1898, each by a treaty at the end of a war."
        ],
        image: {
          title: "Japan's army at Pyongyang, 1894",
          url: "../assets/images/topics/5-6/kokunimasa-pyongyang-victory-1894.jpg",
          sourceUrl: "https://www.loc.gov/pictures/item/2008660405/",
          caption: "\"Our army's great victory at Pyongyang Castle,\" one sheet of a three-sheet Japanese woodblock print by Utagawa Kokunimasa, 1894, celebrating a victory in the war with China that ended with Taiwan becoming Japanese (Library of Congress)."
        }
      },
      {
        title: "Road 3: War and Diplomacy in Africa",
        bullets: [
          "**Diplomacy:** at the **Berlin Conference**, 1884 to 1885, fourteen states, with no African state invited, agreed on **rules** for claiming African land. The conference **did not draw Africa's borders**; most were drawn in later treaties.",
          "One of the four ideas was written into the agreement: in Article 6 the powers with land or influence in the Congo region promised to care for the \"moral and material well-being\" of the people living there.",
          "**Warfare:** France sent armies inland from Senegal and formed **French West Africa** beginning in 1895. Britain fought the Asante kingdom more than once. Steamships, quinine against malaria and faster-firing rifles (Unit 5) made many of these wars short and one-sided. By 1914 only Ethiopia and Liberia were still independent."
        ],
        image: {
          title: "The Berlin Conference, 1884",
          url: "../assets/images/commons/kongokonferenz-e96b3e.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Kongokonferenz.jpg",
          caption: "A wood engraving of the Berlin Conference after a drawing by the German artist Adalbert von Roessler, published in 1884 or 1885, with a map of Africa on the wall."
        }
      },
      {
        title: "Roads 4 and 5: Settlers and Neighbors",
        bullets: [
          "**Road 4, settlers who came to stay.** India was **not** one of these: around 1900 about a thousand British men in the top civil service, with Indian clerks and soldiers, ruled most of it, and most British people there expected to go home. A **settler colony** was different: newcomers took land and stayed. In New Zealand, after the **Treaty of Waitangi** (1840), settlers outnumbered Māori by 1858, and wars over authority and land were fought from 1845 to 1872.",
          "**Road 5, growing next door.** The **United States, Russia and Japan** conquered and settled the land beside them. The United States bought Louisiana (1803), forced Native nations west after 1830, and took California and the Southwest from Mexico (1848). Russia took Tashkent (1865) and Samarkand (1868). Japan sent settlers to Hokkaido from 1869, onto Ainu land.",
          "Two roads can start in different places and still end in the same one. To compare them, use the three questions from the Madagascar card."
        ],
        image: {
          title: "The Registan, Samarkand",
          url: "../assets/images/commons/registan-square-samarkand-29049e.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Registan_square_Samarkand.jpg",
          caption: "The Registan square in Samarkand, a modern photograph (Ekrem Canli, CC BY-SA 3.0). Its three madrasas were built between the 1400s and the 1600s; Russian troops took the city in 1868."
        }
      }
    ]
  },
  map: {
    title: "Map: Where Empire Was Sold, and Where It Was Taken",
    url: "../assets/images/instructional-maps/topic-6-12.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-6-12.svg",
    caption: "BeHistorical reference map. The dots in Europe mark cities where arguments for empire were made or rules for claiming land were agreed. The shaded regions and other dots mark places where a state took land. Regions are approximate.",
    intro: "Start with the dots in Europe: Paris and Berlin, where people argued for empire and agreed on rules for claiming land. Then find the places that were taken. The key says which road each place traveled.",
    prompt: "Follow the arrow from Paris to Madagascar and use the key to say what was decided in Paris and what happened on the island. Then choose ONE place that a state took from right next door and ONE it took from across an ocean. How might that difference change who moved in?"
  },
  first10: {
    title: "First & 10: Reasons and Roads to Empire",
    embedUrl: "first-and-10-topic-6-12-reasons-and-roads-to-empire-capture.html",
    note: "Read the First & 10 story, answer the three questions, then return to the lesson path."
  },
  evidenceLab: {
    title: "Evidence Lab: Reasons and Roads",
    intro: "",
    prompt: "See the Evidence Lab cards.",
    items: []
  },
  primarySource: {
    title: "Primary Source: Kipling, \"The White Man's Burden\" (1899)",
    intro: "In 1899, as the United States decided whether to keep the Philippines, which it had taken from Spain in 1898, the British writer Rudyard Kipling published a poem urging Americans to rule them. This is its first stanza, in the poem's own words (printings differ slightly in punctuation). The full poem is in the public domain.",
    text: "Take up the White Man's burden— / Send forth the best ye breed— / Go bind your sons to exile / To serve your captives' need; / To wait in heavy harness, / On fluttered folk and wild— / Your new-caught, sullen peoples, / Half-devil and half-child. (Rudyard Kipling, \"The White Man's Burden,\" 1899)",
    questions: [
      "Kipling calls ruling the Philippines a \"burden.\" Which of the four ideas (science, the nation, duty, or faith) does that word belong to, and how can you tell?",
      "What does the poem say about the people being ruled? Which words show it?",
      "The poem gives a reason for ruling. Using the lesson, explain how the Philippines had actually changed hands in 1898: who held them before, who took them, and how. Whose voice is missing from both the poem and that change?"
    ]
  },
  beSurreal: {
    title: "BeSurreal: Same Desk, New Ruler",
    desc: "Calcutta, 1 November 1858. You are a clerk in the East India Company's offices, and today a proclamation says your employer no longer rules India.",
    intro: "You are a clerk in the offices of the East India Company in Calcutta, and you have copied its letters and accounts for eleven years. This morning, 1 November 1858, a proclamation from Queen Victoria is read in the city. It says the Queen has taken upon herself the government of the territories the Company ruled, and that everyone now working for the Company keeps their post. You walk back to your desk. The same ledgers are stacked on it, the same cloth fan swings overhead, the same rains will come next year. Only the name at the top of the paper has changed.",
    detail: "Last year a great rebellion shook northern India, and Parliament in London decided that a company should no longer rule it. Nobody in your office was asked.",
    prompt: "Make a list: what changed in your office today, and what stayed the same? Then explain why a change of ruler can matter even when the border, the land and the clerks stay the same. Last, look back at the four ideas that sold empire at home. Which one might a speaker in London use to explain why the Queen should rule India, and what would you want to ask that speaker?"
  },
  beInTheRoom: {
    url: "../beintheroom/unit-6/the-madagascar-vote.html",
    desc: "On 28 July 1885 Jules Ferry urged France's Chamber of Deputies to vote the government's request for more money for its war in Madagascar, with reasons about French factories, France's rank among the great powers, and a “duty to civilize.” You are a deputy, and you must decide how to vote. Nobody from Madagascar sits in the Chamber.",
    topicKey: "6.1"
  }
};
