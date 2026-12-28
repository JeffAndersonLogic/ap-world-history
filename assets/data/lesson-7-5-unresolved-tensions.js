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
    topic: "Topic 7.5",
    title: "Unresolved Tensions After World War I",
    subtitle: "After the war, people across Asia and Africa asked for a say in who ruled them: how empires held on, how some gained more land by treaty or by conquest, and how people pushed back",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },

  learningTargets: [
    {
      target: "I can explain how Western and Japanese empires kept control of most of their colonies between the world wars, and how some gained more land by treaty settlement or by conquest.",
      kc: "KC-6.2.I.B",
      theme: "Governance"
    },
    {
      target: "I can explain how people in India and West Africa resisted imperial rule, and what their resistance changed and did not change.",
      kc: "KC-6.2.I.B",
      theme: "Governance"
    },
    {
      target: "I can explain what changed and what kept going in who ruled whose land after World War I, and judge which was the bigger story by 1939.",
      kc: "KC-6.2.I.B",
      theme: "Governance"
    }
  ],

  successCriteria: [
    {
      criteria: "I can explain one way an empire held on to a colony (local people doing the work of ruling, laws and taxes, or force), one gain by treaty settlement (a mandate) and one gain by conquest (Manchuria).",
      kc: "KC-6.2.I.B",
      theme: "Governance"
    },
    {
      criteria: "I can use one example from India and one from West Africa to explain how people resisted, and say one thing resistance won and one thing it did not win.",
      kc: "KC-6.2.I.B",
      theme: "Governance"
    },
    {
      criteria: "I can name one change and one continuity between 1919 and 1939, support each with evidence, and give a reason for my judgment about which was bigger.",
      kc: "KC-6.2.I.B",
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
      code: "Unit 7: Learning Objective E",
      theme: "Learning Objective",
      text: "Explain the continuities and changes in territorial holdings from 1900 to the present.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.I.B",
      theme: "Governance",
      text: "Between the two world wars, Western and Japanese imperial states predominantly maintained control over colonial holdings; in some cases, they gained additional territories through conquest or treaty settlement and in other cases faced anti-imperial resistance.",
      illustrativeExamples: [
        "Territorial gains:",
        "Transfer of former German colonies to Great Britain and France under the system of League of Nations mandates",
        "Manchukuo / Greater East Asia Co-Prosperity Sphere",
        "Anti-imperial resistance:",
        "Indian National Congress",
        "West African resistance (strikes/congresses) to French rule"
      ]
    }
  ],

  lecture: {
    title: "Unresolved Tensions After World War I: They Asked for a Say",
    intro: "Use these cards to sort what happened with four letters. H: an empire held on to a colony. T: an empire gained land by treaty. C: an empire gained land by conquest. P: people pushed back.",
    videos: [
      {
        title: "Heimler's History, AP World Topic 7.5",
        url: "https://www.youtube.com/watch?v=vh-0VnSFb-0",
        previewImage: "../assets/images/commons/big-four-f2dee7.jpg",
        prompt: "Watch for one place an empire gained by treaty and one place an empire gained by conquest. Then listen for who pushed back."
      }
    ],
    segments: [
      {
        title: "I. They Asked for a Say",
        bullets: [
          "On **2 July 1919** delegates from across Syria met in Damascus. Their first point: \"We ask absolutely complete political independence for Syria ...\" The Ottomans, who had ruled them for about four hundred years, had lost the war.",
          "They had a reason to hope. In 1918 President Wilson said that \"peoples may now be dominated and governed only by their own consent.\" This idea is **self-determination**.",
          "In the spring of 1919 there were crowds in the streets of **Korea**, **Egypt** and **India** too.",
          "One year later a French army marched into Damascus. The question of the topic: **what happened when people asked for a say in who ruled them?**"
        ],
        image: {
          title: "Damascus, 1920",
          caption: "A crowd with flags in Damascus, Syria, in a photograph sold by the French press agency Rol in 1920. The agency's title calls it \"the independence movement in Syria.\" National Library of France. Public domain.",
          url: "../assets/images/commons/le-mouvement-d-independance-en-syrie-a-damas-la-foule-manifeste-dans-l-913c41.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Le_mouvement_d'ind%C3%A9pendance_en_Syrie%2C_%C3%A0_Damas_la_foule_manifeste_dans_les_rues_-_btv1b530514603.jpg"
        }
      },
      {
        title: "II. The Winners Divide the Map (T)",
        bullets: [
          "In **May 1919** the leaders of Britain, France, the United States and Italy decided who would run most of Germany's colonies. In **April 1920** Britain and France shared out most of the Ottomans' Arab lands. Gaining land by an agreement at the end of a war is called **treaty settlement**.",
          "Each piece was a **mandate**: land ruled by one of the winners in the name of the **League of Nations**. **France** took most of Cameroon and Togo, and Syria and Lebanon. **Britain** took most of German East Africa (renamed Tanganyika, most of today's Tanzania), Palestine and Iraq. **Japan** took Germany's islands in the North Pacific.",
          "**Article 22** of the League's Covenant said mandates were for \"peoples not yet able to stand by themselves\" and called their care \"a sacred trust of civilisation.\" The winners wrote those words.",
          "The Syrians had refused French rule in writing. In **July 1920** a French army beat a small Syrian force and took Damascus. In Iraq thousands died in a revolt against Britain in 1920. Iraq became independent in **1932**, with British air bases still there."
        ],
        image: {
          title: "Four leaders in Paris, 1919",
          caption: "David Lloyd George of Britain, Vittorio Orlando of Italy, Georges Clemenceau of France and Woodrow Wilson of the United States at the peace conference in Paris, 27 May 1919. Photograph by Edward N. Jackson, U.S. Army Signal Corps. Public domain.",
          url: "../assets/images/commons/big-four-f2dee7.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Big_four.jpg"
        }
      },
      {
        title: "III. Most Colonies Stayed Colonies (H)",
        bullets: [
          "This part is easy to miss. Britain still ruled India, France still ruled most of West Africa, and Japan still ruled Korea and Taiwan. With its mandates, the **British Empire** was the largest in history, about a quarter of the world's land.",
          "**Local people did the work.** India had about **350 million** people. Only about **1,000** top officials, some of them Indian, ran the provinces that Britain ruled directly. Indian clerks, police and soldiers did most of the daily work, and more than 500 Indian princes ruled their own states under British control.",
          "**Laws and taxes.** In French West Africa an official could fine or jail most Africans without any court. People owed a tax in cash, and in most places healthy men also had to work about 8 to 13 days a year for no pay.",
          "**Force.** In **March 1919** Koreans began to march for independence, and hundreds of thousands of people joined, perhaps as many as two million. Japanese police and soldiers crushed the movement. Japan counted about 550 dead; a Korean count was about 7,500."
        ],
        image: {
          title: "Whose land?",
          caption: "A BeHistorical instructional map: some places that empires held, and some they gained by treaty and by conquest. The dots mark six places in this topic's story. Shaded regions are approximate, and not every colony or mandate is shown.",
          url: "../assets/images/instructional-maps/topic-7-5.svg",
          sourceUrl: "../assets/images/instructional-maps/topic-7-5.svg"
        }
      },
      {
        title: "IV. Japan Takes Manchuria (C)",
        bullets: [
          "Army officers wanted all of **Manchuria**, in the northeast of China: its coal, iron and soybeans, and a barrier against the Soviet Union. When the Depression hurt Japan, more people were ready to listen to them.",
          "On **18 September 1931** Japanese officers set off a small explosion on their own railway near **Mukden** and blamed the Chinese. They had no orders from Tokyo. The government said that the fighting must not spread, but the army kept going. Within months it held Manchuria, a land about as big as France and Germany together. This was gaining land **by conquest**.",
          "In 1932 a new country was announced: **Manchukuo**. Its ruler was **Puyi**, who had been China's last emperor as a child. Japanese officers made the decisions, so it was a **puppet state**. Later that year the government in Tokyo recognized it.",
          "The new state said it was made \"by the will of the thirty million people.\" A League commission found no \"genuine and spontaneous independence movement.\" The League voted 42 to 1 against Japan. Japan walked out, gave notice that it was leaving the League, and kept Manchuria. In 1940 it announced a plan for a region under its leadership, the **Greater East Asia Co-Prosperity Sphere**."
        ],
        image: {
          title: "The League's commission in Shanghai, 1932",
          caption: "The arrival in Shanghai, China, in 1932 of the commission the League of Nations sent to find out what had happened in Manchuria. Police and a crowd with signs stand around them. The commission was led by Lord Lytton of Britain. The photographer is not recorded. Public domain.",
          url: "../assets/images/commons/lytton-commission-in-shanghai-2a4202.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Lytton_Commission_in_Shanghai.jpg"
        }
      },
      {
        title: "V. India Finds the Weak Point (P)",
        bullets: [
          "The **Indian National Congress**, begun in **1885**, asked for Indians to have a say in their own government. More than a million Indians served overseas in the war, and many hoped for self-rule. A law of December 1919 gave Indians a small share in governing the provinces. But first, in March, came a law that let the government jail people without a trial.",
          "On **13 April 1919** in **Amritsar** a British officer ordered Indian Army soldiers to fire on a crowd in a walled garden. The official count was 379 dead; the Congress said about 1,000.",
          "**Gandhi** saw the weak point: the empire ran on Indian work. In 1920 he asked Indians to leave British schools, courts and jobs and stop buying British cloth. On **6 April 1930**, after a walk of about 240 miles, he broke the law by making salt. More than 60,000 people were jailed in that campaign.",
          "**Changed:** in 1931 the government let people near the sea make salt, but it kept the tax. After a British law of 1935, about 30 million Indians had the right to vote. In 1937 about half of them used it, and the Congress won control of most provinces. **Not changed:** most adults could not vote, and Britain kept the army and foreign affairs."
        ],
        image: {
          title: "Gandhi on the Salt March, 1930",
          caption: "Mohandas Gandhi, with the walking stick, and other marchers on the way to the sea at Dandi, March 1930. The photographer is not recorded. Public domain.",
          url: "../assets/images/commons/gandhi-during-the-salt-march-30-c2-12-105-n-d0655a.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Gandhi_during_the_Salt_March_30_C2-12-105_n.jpg"
        }
      },
      {
        title: "VI. West Africa Speaks, Marches and Strikes (P)",
        bullets: [
          "**A congress.** In **February 1927**, in Brussels, **Lamine Senghor** of Senegal, a veteran hurt by poison gas, told a congress against colonial rule: \"When we are needed to be slaughtered or to perform heavy labor, we are Frenchmen. But when it comes to giving us our rights, we are no longer Frenchmen ...\"",
          "**A tax protest.** In **January 1933**, in **Lomé** in French-ruled Togo, thousands of people protested against new taxes. About four in five were women. The new taxes were put on hold; then soldiers came, people were shot dead, and the city was punished with fines and forced labor.",
          "**A strike.** In **September 1938**, at **Thiès** in Senegal, railway workers went on strike when their leader was sent away. Soldiers shot at least six dead. The government promised not to punish the strikers.",
          "The protests won some things. **No French colony in West Africa won self-rule before 1939.**"
        ],
        image: {
          title: "Lamine Senghor, 1927",
          caption: "Lamine Senghor at the congress against colonial rule in Brussels, Belgium, February 1927. Printed in the congress's own book. The photographer is not recorded. Public domain.",
          url: "../assets/images/commons/lamine-senghor-a5855c.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Lamine_Senghor.jpg"
        }
      },
      {
        title: "VII. 1939: What Changed, What Kept Going?",
        bullets: [
          "**Changed by 1939:** German colonies and Ottoman Arab lands had new rulers. Japan held Manchuria. Iraq was independent, though British air bases stayed. From 1937 Indians ran provincial governments, and the movement in India was larger and better organized.",
          "**Kept going:** most of the colonies of 1919 were still colonies, ruled by people they had not chosen.",
          "**After 1945:** most colonies became independent. The United Nations began with 51 member countries and has 193 today. Namibia, one of the mandates of 1919, became independent only in 1990. Unit 8 tells that story.",
          "The peace had left Germany angry, and Japan had shown that a country could take land by force and keep it. **Who tried it next?** That is Topic 7.6."
        ],
        image: {
          title: "India becomes independent, 15 August 1947",
          caption: "Lord Mountbatten swears in Jawaharlal Nehru, a leader of the Congress, as the first prime minister of independent India, 15 August 1947. This is after the years in this topic. Public domain.",
          url: "../assets/images/commons/lord-mountbatten-swears-in-jawaharlal-nehru-as-the-first-prime-ministe-2938fb.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Lord_Mountbatten_swears_in_Jawaharlal_Nehru_as_the_first_Prime_Minister_of_free_India_on_Aug_15%2C_1947.jpg"
        }
      }
    ]
  },

  map: {
    title: "Map: Whose Land? Empires Between the World Wars",
    url: "../assets/images/instructional-maps/topic-7-5.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-7-5.svg",
    caption: "A BeHistorical instructional map: examples of land that empires held, gained by treaty settlement and gained by conquest. The dots mark six places in this topic's story. Shaded regions are approximate, and not every colony or mandate is shown.",
    intro: "Three colors show three ways an empire could have land between the wars: it already held it, it gained it by treaty, or it gained it by conquest. The dots mark places in the story, and the map key says what happened at each one.",
    prompt: "Use the key to find one place of each color. Then answer two questions. What do Damascus, Amritsar, Dandi, Lomé and Thiès have in common? And which empires on this map gained land in more than one part of the world?",
    notes: [
      "Three colors mark land that was **held**, gained by **treaty settlement** and gained by **conquest**. The map shows examples, not every colony or mandate.",
      "**Lomé** was in Togo, a mandate that France ruled. **Thiès** was in Senegal, a colony France had held since before the war.",
      "**Mukden** is where Japanese officers blew up a piece of their own railway in September 1931."
    ]
  },

  deepReading: {
    title: "Who Asked, and Who Answered",
    desc: "A longer companion to the First & 10: what a commission heard when it asked Syrians what they wanted, how a League committee questioned the empires, what Japan's soldiers and diplomats said about Manchuria, and how clerks, market women and railway workers pushed back. Optional, for students who want more depth.",
    url: "deep-reading-topic-7-5-unresolved-tensions.html"
  },

  first10: {
    title: "First & 10: They Asked for a Say",
    note: "Read the First & 10, answer the three questions and rate your confidence, then return to the 7.5 lesson path."
  },

  images: [
    {
      title: "A Crowd in Damascus, 1920",
      url: "../assets/images/commons/le-mouvement-d-independance-en-syrie-a-damas-la-foule-manifeste-dans-l-913c41.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Le_mouvement_d'ind%C3%A9pendance_en_Syrie%2C_%C3%A0_Damas_la_foule_manifeste_dans_les_rues_-_btv1b530514603.jpg",
      caption: "Photograph sold by the French press agency Rol, 1920.",
      prompt: "What does this photograph show about what people in Syria wanted?"
    },
    {
      title: "The Emperor of Manchukuo",
      url: "../assets/images/commons/image-0257bc.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%E6%BA%A5%E4%BB%AA.jpg",
      caption: "Portrait of Puyi, about 1934 or 1935.",
      prompt: "What was this portrait meant to make people believe about who ruled Manchukuo?"
    },
    {
      title: "Gandhi on the Salt March, 1930",
      url: "../assets/images/commons/gandhi-during-the-salt-march-30-c2-12-105-n-d0655a.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Gandhi_during_the_Salt_March_30_C2-12-105_n.jpg",
      caption: "Mohandas Gandhi walking with his followers, 1930.",
      prompt: "Why would walking to the sea be a way to push back against an empire?"
    },
    {
      title: "Lamine Senghor, Brussels, 1927",
      url: "../assets/images/commons/lamine-senghor-a5855c.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Lamine_Senghor.jpg",
      caption: "Lamine Senghor at a congress against colonial rule, February 1927.",
      prompt: "What does this photograph show about how West Africans pushed back?"
    }
  ],

  evidenceLab: {
    title: "Evidence Lab: Held, Gained or Pushed Back",
    task: "Choose one card and explain what it shows about an empire that held land, an empire that gained land, or people who pushed back.",
    prompt: "This card shows... It is evidence that... because... What it cannot show is..."
  },

  primarySource: {
    title: "Primary Source: Two Voices on One Land, 1919",
    intro: "Two documents about the same land, written a few months apart in 1919. SOURCE A is from Article 22 of the Covenant, the founding document of the League of Nations. The winners of the war wrote it at the peace conference in Paris. SOURCE B is from the paper that the delegates of the General Syrian Congress wrote in Damascus on 2 July 1919 and handed to an American commission. Three dots (...) mark words left out. Some words to know: \"tutelage\" means teaching and guiding someone as if they were a child; a \"Mandatory\" is the country put in charge; \"provisionally\" means for now; the \"Turkish Empire\" is the Ottoman Empire. Bulgarians, Serbians, Greeks and Romanians had all won their independence from the Ottoman Empire in the hundred years or so before 1919.",
    text: "SOURCE A: To those colonies and territories ... which are inhabited by peoples not yet able to stand by themselves under the strenuous conditions of the modern world, there should be applied the principle that the well-being and development of such peoples form a sacred trust of civilisation ... The best method of giving practical effect to this principle is that the tutelage of such peoples should be entrusted to advanced nations ... Certain communities formerly belonging to the Turkish Empire have reached a stage of development where their existence as independent nations can be provisionally recognized subject to the rendering of administrative advice and assistance by a Mandatory until such time as they are able to stand alone. The wishes of these communities must be a principal consideration in the selection of the Mandatory. / SOURCE B: 1. We ask absolutely complete political independence for Syria within these boundaries. ... 3. Considering the fact that the Arabs inhabiting the Syrian area are not naturally less gifted than other more advanced races and that they are by no means less developed than the Bulgarians, Serbians, Greeks, and Roumanians at the beginning of their independence, we protest against Article 22 of the Covenant of the League of Nations ... 6. We do not acknowledge any right claimed by the French Government in any part whatever of our Syrian country ...",
    questions: [
      "Source A: Find the words that describe the people who will be ruled, and the words that describe the countries that will rule them. What do these words tell you about how the writers saw the world?",
      "Source B: In point 3 the delegates compare themselves with four other peoples. Why would they choose those four?",
      "Who wrote each document, and what did each group want? Then use the lesson: which sentence in Source A should have counted when the winners gave Syria to France in April 1920? What happened in July?"
    ]
  }
};
