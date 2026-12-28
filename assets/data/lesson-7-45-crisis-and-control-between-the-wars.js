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

// Combined lesson: Topics 7.4 and 7.5 on one page (docs/claude/combined-lessons.md).
// meta.topic is the internal id; students see "Topics 7.4 and 7.5", which the
// renderer derives from scripts/lib/combined-lessons.js. Story:
// docs/TOPIC-7-45-STORY-DRAFT.md. The original 7.4 and 7.5 pages are untouched.
window.BEHISTORICAL_LESSON = {
  meta: {
    course: "AP WORLD HISTORY",
    unit: "Unit 7: Global Conflict",
    topic: "Topic 7.45",
    title: "Crisis and Control Between the Wars",
    subtitle: "Between the two world wars, empires held on, and some grew. The world economy crashed. Governments took charge of prices, jobs and farms. And people under foreign rule pushed back.",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },
  learningTargets: [
    {
      target: "I can explain why governments began to take a more active role in economic life after World War I and the start of the Great Depression, and compare how two of them did it.",
      kc: "KC-6.3.I.B; Unit 7: Learning Objective D",
      theme: "Economic Systems"
    },
    {
      target: "I can explain how the Soviet government controlled the economy through the Five-Year Plans, and what that control cost the people who lived under it.",
      kc: "KC-6.3.I.A.i; Unit 7: Learning Objective D",
      theme: "Economic Systems"
    },
    {
      target: "I can explain what changed and what stayed the same in who ruled whose land between the wars: how empires held on, how some gained land by treaty settlement or by conquest, and how people resisted.",
      kc: "KC-6.2.I.B; Unit 7: Learning Objective E",
      theme: "Governance"
    }
  ],
  successCriteria: [
    {
      criteria: "I can give two reasons governments did more after 1918, and explain one similarity and one difference between two of them (the United States, Italy, Brazil, Mexico), with a fact for each and a reason for the difference.",
      kc: "KC-6.3.I.B",
      theme: "Economic Systems"
    },
    {
      criteria: "I can describe what the Soviet government controlled, name one thing the plan built and one thing it cost, and explain why it was not an answer to the Great Depression.",
      kc: "KC-6.3.I.A.i",
      theme: "Economic Systems"
    },
    {
      criteria: "I can name a colony an empire kept, land gained by treaty settlement and land gained by conquest, explain how people resisted in India and in West Africa, and say what had changed and what had not by 1939.",
      kc: "KC-6.2.I.B; Unit 7: Learning Objective E",
      theme: "Governance"
    }
  ],
  collegeBoardKeyConcepts: [
    {
      code: "Unit 7: Learning Objective D",
      theme: "Learning Objective",
      text: "Explain how different governments responded to economic crisis after 1900.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.3.I.B",
      theme: "Economic Systems",
      text: "Following World War I and the onset of the Great Depression, governments began to take a more active role in economic life.",
      illustrativeExamples: [
        "The New Deal",
        "The fascist corporatist economy",
        "Governments with strong popular support in Brazil and Mexico"
      ]
    },
    {
      code: "KC-6.3.I.A.i",
      theme: "Economic Systems",
      text: "In the Soviet Union, the government controlled the national economy through the Five Year Plans, often implementing repressive policies, with negative repercussions for the population.",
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
        "Transfer of former German colonies to Great Britain and France under the system of League of Nations mandates",
        "Manchukuo/Greater East Asia Co-Prosperity Sphere",
        "Indian National Congress",
        "West African resistance (strikes/congresses) to French rule"
      ]
    }
  ],
  lecture: {
    title: "Crisis and Control Between the Wars",
    intro: "These cards follow the story from the peace of 1919 to 1939. Two questions run through them. How much should a government control what people make, buy and sell? And who gets to rule whose land?",
    videos: [
      {
        title: "Heimler's History, AP World Topic 7.4",
        url: "https://www.youtube.com/watch?v=7AlF1WByj1Y",
        previewImage: "../assets/images/commons/unemployed-men-queued-outside-a-depression-soup-kitchen-opened-in-chic-4934af.jpg",
        prompt: "Watch for what each government took control of. Then check the date the Soviet plan began: was it before or after the crash?"
      },
      {
        title: "Heimler's History, AP World Topic 7.5",
        url: "https://www.youtube.com/watch?v=vh-0VnSFb-0",
        previewImage: "../assets/images/commons/world-1936-empires-colonies-territory-6d7758.png",
        prompt: "Watch for three things that could happen to a colony between the wars: it stayed under the same empire, it was handed to a new one, or its people pushed back."
      }
    ],
    segments: [
      {
        title: "The Peace and the Map, 1919",
        bullets: [
          "The war broke four empires, but the winners' empires **held on**. Britain still ruled India, France still ruled much of West Africa, and Japan still ruled Korea and Taiwan.",
          "Some also grew **by treaty settlement**. The winners divided Germany's colonies and the Ottomans' Arab lands among themselves as **mandates**: land ruled by a stronger country, which was supposed to report to the **League of Nations**.",
          "**France** took most of Cameroon and Togo, and Syria and Lebanon. **Britain** took most of German East Africa (it became Tanganyika), and Palestine and Iraq. **Japan** took Germany's islands in the North Pacific.",
          "In July 1919 a congress in Damascus asked for \"absolutely complete political independence.\" In July 1920 a French army beat Syrian forces outside the city and marched in."
        ],
        image: {
          title: "Damascus, 1920",
          caption: "A crowd with flags in Damascus, Syria, in a photograph sold by the French press agency Rol in 1920. The agency's title calls it \"the independence movement in Syria.\"",
          url: "../assets/images/commons/le-mouvement-d-independance-en-syrie-a-damas-la-foule-manifeste-dans-l-913c41.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Le_mouvement_d'ind%C3%A9pendance_en_Syrie%2C_%C3%A0_Damas_la_foule_manifeste_dans_les_rues_-_btv1b530514603.jpg"
        }
      },
      {
        title: "The Crash, 1929",
        bullets: [
          "In the war, governments had **run railways, set prices and rationed food**. When peace came, many handed the controls back, but people had now seen what a government could do.",
          "American loans to Europe slowed, and the United States economy began to shrink in August 1929. New York stock prices collapsed in **October 1929**, and about 9,000 American banks closed in the years that followed, some only for a time. Countries taxed each other's goods, and the **value of world trade fell by about two-thirds**.",
          "It reached everyone who sold to the world: about one American worker in four had no job, about six million Germans were out of work, and the price of **rice in Burma** fell by about half in a year.",
          "People turned to their governments. That pushed governments much further into a **more active role** in the economy."
        ],
        image: {
          title: "Chicago, February 1931",
          caption: "Men without jobs wait outside a kitchen in Chicago that offered free soup, coffee and doughnuts. The gangster Al Capone had opened it. Photograph in the U.S. National Archives.",
          url: "../assets/images/commons/unemployed-men-queued-outside-a-depression-soup-kitchen-opened-in-chic-4934af.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Unemployed_men_queued_outside_a_depression_soup_kitchen_opened_in_Chicago_by_Al_Capone%2C_02-1931_-_NARA_-_541927.jpg"
        }
      },
      {
        title: "Governments Take Charge",
        bullets: [
          "**United States:** Roosevelt's **New Deal** (from 1933) paid for jobs, set rules for banks and began **Social Security** in 1935. At first its pensions left out farm and house workers, which shut out about two-thirds of Black workers.",
          "**Italy:** Mussolini's **fascist** government banned strikes, then in 1934 set up 22 **corporations** that joined owners and workers under the state. Workers had already lost the power to bargain.",
          "**Brazil:** Vargas bought and destroyed coffee to raise its price, built up industry and gave city workers new protections. He also controlled the unions and, from 1937, ruled without an elected congress.",
          "**Mexico:** Cárdenas gave about 44 million acres of land to villages and in March 1938 took over the property of foreign oil companies, an **expropriation**.",
          "Read down the four. What is the **same** about what these governments did? What is **different**, and why?"
        ],
        image: {
          title: "Lázaro Cárdenas, 1937",
          caption: "Mexico's president, Lázaro Cárdenas, in the dark suit and tie, among villagers beside a train in 1937, the year his government took full control of the national railways, which it had partly owned. The oil followed in 1938.",
          url: "../assets/images/commons/lazaro-cardenas-nacionaliza-ferrocarriles-1937-f41107.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Lazaro_Cardenas_nacionaliza_ferrocarriles_1937.jpg"
        }
      },
      {
        title: "The Soviet Plan, 1928",
        bullets: [
          "The first **Five-Year Plan** began in October **1928**, a year **before** the crash. It was not an answer to the Depression. Stalin wanted to catch up with richer countries in ten years.",
          "The government owned the big factories and set a target for each one. By official figures, steel went from about 4 million tons (1928) to nearly 18 million (1937).",
          "Farmers were forced onto **collective farms**. About 1.8 million people were sent away by force in 1930 and 1931.",
          "The state took grain to feed cities and to sell abroad. **Famine** in 1932 and 1933 killed at least 5 million people, with the worst suffering in Ukraine and Kazakhstan."
        ],
        image: {
          title: "On the road, 1933",
          caption: "Country people walking away in search of food, near Kharkiv in Soviet Ukraine, 1933. The Austrian engineer Alexander Wienerberger, who worked there, took photographs like this in secret. A book printed in Vienna in 1935 gave it the caption \"Hunger drives the farmers to migrate.\"",
          url: "../assets/images/commons/abb-10-der-hunger-treibt-die-bauern-auf-der-wanderung-045d72.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Abb._10._Der_Hunger_treibt_die_Bauern_auf_der_Wanderung.jpg"
        }
      },
      {
        title: "Japan Takes Manchuria, 1931",
        bullets: [
          "Japan already ruled Korea and Taiwan. When sales of silk to America collapsed, more people in Japan were willing to follow officers who had long wanted **Manchuria** for its soybeans, coal and iron.",
          "On 18 September 1931 officers blew up a small piece of their own railway near **Mukden**, blamed China and began to take the region. Tokyo had not ordered it and said that the fighting must not spread, but the army kept going.",
          "In 1932 they declared a new country, **Manchukuo**, with China's last emperor, Puyi, as its head. Japanese officers made the decisions. This is land gained **by conquest**.",
          "The League of Nations voted 42 to 1 against Japan. Japan left the League and kept the land. In 1940 it announced a **Greater East Asia Co-Prosperity Sphere**: an Asia run by Japan."
        ],
        image: {
          title: "The League's investigators, 1932",
          caption: "The Lytton Commission, the team the League of Nations sent to find out what had happened in Manchuria, arriving in Shanghai in 1932.",
          url: "../assets/images/commons/lytton-commission-in-shanghai-2a4202.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Lytton_Commission_in_Shanghai.jpg"
        }
      },
      {
        title: "People Push Back",
        bullets: [
          "**India:** the **Indian National Congress** (founded 1885) moved from polite requests to mass protest after the shooting at **Amritsar** in 1919. On 6 April 1930 **Gandhi** broke the salt law, and more than 60,000 people went to jail in the campaign.",
          "In 1937 Indians elected governments in their provinces. Britain kept the army and foreign affairs.",
          "**West Africa under French rule:** **Lamine Senghor** spoke at a congress in Brussels in 1927. Market women led a march against new taxes in **Lomé** in 1933, and the taxes were suspended. Railway workers went on strike at **Thiès** in 1938, soldiers shot at least six dead, and within days the government promised not to punish the strikers and to look into their demands."
        ],
        image: {
          title: "The Salt March, 1930",
          caption: "Gandhi, with the walking stick, and other marchers on the way to the sea at Dandi, March 1930. The photographer is not recorded.",
          url: "../assets/images/commons/gandhi-during-the-salt-march-30-c2-12-105-n-d0655a.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Gandhi_during_the_Salt_March_30_C2-12-105_n.jpg"
        }
      },
      {
        title: "1939: What Changed, What Kept Going",
        bullets: [
          "**Changed:** Germany's colonies and the Ottomans' Arab lands had new rulers, Japan held Manchuria, governments did far more in the economy, and protest movements had millions of supporters.",
          "**Kept going:** most of the colonies of 1919 were **still colonies in 1939**. The empires overseas would break up only after another world war.",
          "**Next:** the peace had left angry losers and unhappy winners, and the crash had left millions without work. Why did that lead to a second world war?"
        ],
        image: {
          title: "Empires and colonies of the world, 1936",
          caption: "A modern map drawn from the borders of 1936. Each empire has its own color. It has gaps: it leaves out France's mandate in Syria and Lebanon, and it colors Egypt and Iraq as British, although both were officially independent by then.",
          url: "../assets/images/commons/world-1936-empires-colonies-territory-6d7758.png",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:World_1936_empires_colonies_territory.png"
        }
      }
    ]
  },
  map: {
    title: "Map: Who Took Control, and Who Pushed Back, 1919 to 1939",
    url: "../assets/images/instructional-maps/topic-7-45.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-7-45.svg",
    caption: "BeHistorical reference map. Shaded regions are approximate; the dots mark places in the story.",
    intro: "Two stories are on this map. The shaded countries show governments that took charge of their economies, and land that empires gained. The dots mark places where people gave orders, broke them, or both.",
    prompt: "Find the two kinds of land that empires gained, by treaty settlement and by conquest. Name one place for each. Then find Dandi, Lomé and Thiès. What do those three places have in common, even though they are on two continents?"
  },
  first10: {
    title: "First & 10: Crisis and Control Between the Wars",
    embedUrl: "first-and-10-topic-7-45-crisis-and-control-between-the-wars-capture.html",
    note: "Read the First & 10 story, answer the three questions, then return to the lesson path."
  },
  evidenceLab: {
    title: "Evidence Lab: Crisis and Control Between the Wars",
    intro: "",
    prompt: "See the Evidence Lab cards.",
    items: []
  },
  primarySource: {
    title: "Primary Source: Two Voices on One Land, 1919",
    intro: "Two documents about the same places, written weeks apart in 1919. SOURCE A is from Article 22 of the Covenant, the rules of the League of Nations. The winners of the war wrote it at the peace conference in Paris, and it became part of the Treaty of Versailles, signed on 28 June 1919. (Avalon Project, Yale Law School.) SOURCE B is from a resolution passed in Damascus on 2 July 1919 by the General Syrian Congress, delegates from across Syria, including Lebanon and Palestine. They handed it to an American commission that had been sent to ask people what they wanted. (Papers Relating to the Foreign Relations of the United States, 1919, The Paris Peace Conference, Volume XII, document 380.) An ellipsis marks words left out; the full resolution has other points. Some words to know: “tutelage” means teaching and guiding someone as if they were a child; a “Mandatory” is the country put in charge; “provisionally” means for now; the “Turkish Empire” is the Ottoman Empire. Bulgaria, Serbia, Greece and Romania, named in Source B, were four countries that had won their independence from the Ottoman Empire in the hundred years or so before 1919.",
    text: "SOURCE A: To those colonies and territories ... which are inhabited by peoples not yet able to stand by themselves under the strenuous conditions of the modern world, there should be applied the principle that the well-being and development of such peoples form a sacred trust of civilisation ... The best method of giving practical effect to this principle is that the tutelage of such peoples should be entrusted to advanced nations ... Certain communities formerly belonging to the Turkish Empire have reached a stage of development where their existence as independent nations can be provisionally recognized subject to the rendering of administrative advice and assistance by a Mandatory until such time as they are able to stand alone. The wishes of these communities must be a principal consideration in the selection of the Mandatory. / SOURCE B: 1. We ask absolutely complete political independence for Syria within these boundaries. ... 3. Considering the fact that the Arabs inhabiting the Syrian area are not naturally less gifted than other more advanced races and that they are by no means less developed than the Bulgarians, Serbians, Greeks, and Roumanians at the beginning of their independence, we protest against Article 22 of the Covenant of the League of Nations ... 6. We do not acknowledge any right claimed by the French Government in any part whatever of our Syrian country ...",
    questions: [
      "Source A: Copy the words that describe the people being ruled, and the words that describe the countries that will rule them. What does this choice of words tell you about how the writers saw the world?",
      "Source B: Which idea in Source A are the delegates answering in point 3? Explain the comparison they make, and why they would choose those four countries.",
      "Sourcing: Who wrote each document, who was each one for, and what did each group want? Then use the lesson: which voice got its way in 1920, and which sentence in Source A did that break?"
    ]
  },
  beSurreal: {
    title: "BeSurreal: The Coffee Fire",
    desc: "Near the port of Santos, Brazil, 1932. Your job is to burn good coffee. The government pays you to do it.",
    intro: "You used to carry sacks of coffee onto ships. Now the warehouses are full of coffee that sells for too little. In New York a pound that sold for more than 20 cents in 1929 brings about half of that. So the government of Getúlio Vargas buys up the extra coffee, and you shovel it onto a fire. The smoke smells like breakfast. Sack after sack goes in, and your own family drinks its coffee weak, to save money. A man from the ministry says officials have even tested coffee as fuel in a railway engine.",
    detail: "This scene imagines one worker in a real place and time. Between 1931 and 1944 Brazil destroyed about 78 million sacks of coffee, roughly what the whole world drank in three years. The railway test, in 1932, was only a test.",
    prompt: "Explain to a ten-year-old why a government would pay people to burn good food. Use the words price and control. Then name one person this plan helps and one person it does not help. Finally, compare: what did ONE other government in the lesson do about the same crisis?"
  },
  beInTheRoom: {
    url: "../beintheroom/unit-7/the-oil-expropriation-order.html",
    desc: "Step into Mexico in March 1938. The oil companies have refused to obey the Supreme Court. Decide what the government should do, and what it will cost.",
    topicKey: "7.4"
  }
};
