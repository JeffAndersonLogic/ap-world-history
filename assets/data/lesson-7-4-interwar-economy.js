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
    topic: "Topic 7.4",
    title: "Economy in the Interwar Period",
    subtitle: "After a world war and a world depression, governments took charge of jobs, prices, land and factories: what each one controlled, who gained and who paid, and who could say no",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },

  learningTargets: [
    {
      target: "I can explain why governments took a more active role in economic life after World War I and the start of the Great Depression.",
      kc: "KC-6.3.I.B",
      theme: "Economic Systems"
    },
    {
      target: "I can explain how the Soviet government controlled the national economy through the Five-Year Plans, and how its repressive policies harmed the population.",
      kc: "KC-6.3.I.A.i",
      theme: "Economic Systems"
    },
    {
      target: "I can compare how different governments responded to economic crisis: what they took charge of, who gained and who paid, and who could say no.",
      kc: "KC-6.3.I.B",
      theme: "Economic Systems"
    }
  ],

  successCriteria: [
    {
      criteria: "I can use both causes, the war (governments had already run railways, prices and factories) and the Great Depression (failed banks, lost jobs, shrinking trade), to explain why people wanted governments to act.",
      kc: "KC-6.3.I.B",
      theme: "Economic Systems"
    },
    {
      criteria: "I can use specific evidence, such as targets set in Moscow, collective farms, deportations and the famine of the early 1930s, to explain how the Five-Year Plans controlled the economy and harmed the population.",
      kc: "KC-6.3.I.A.i",
      theme: "Economic Systems"
    },
    {
      criteria: "I can compare two governments with one similarity and one difference, support each with a detail from both countries, and give a reason for the difference.",
      kc: "KC-6.3.I.B",
      theme: "Economic Systems"
    }
  ],

  collegeBoardKeyConcepts: [
    {
      code: "Thematic Focus, Economic Systems (ECN)",
      theme: "Economic Systems",
      text: "As societies develop, they affect and are affected by the ways that they produce, exchange, and consume goods and services.",
      illustrativeExamples: []
    },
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
        "Government intervention in the economy:",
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
    }
  ],

  lecture: {
    title: "Economy in the Interwar Period: Governments Take Charge",
    intro: "Use these cards to compare five governments. Ask each one the same four questions: What went wrong? What did it take charge of? Who gained, and who paid? Who could say no?",
    videos: [
      {
        title: "Heimler's History, AP World Topic 7.4",
        url: "https://www.youtube.com/watch?v=7AlF1WByj1Y",
        previewImage: "../assets/images/commons/unemployed-men-queued-outside-a-depression-soup-kitchen-opened-in-chic-4934af.jpg",
        prompt: "Watch for what each government took charge of. Then check the date the Soviet plan began: was it before or after the crash?"
      }
    ],
    segments: [
      {
        title: "I. A Country Burns Its Coffee",
        bullets: [
          "In **June 1931**, near the port of Santos, Brazil's government began to burn coffee. By 1944 it had destroyed about **78 million sacks**, about as much as the whole world drank in three years.",
          "*Time* magazine wrote in 1933 that \"clouds of oily, aromatic smoke\" rose from the dumps in \"a frantic effort to **support its price**.\"",
          "The question of the topic: **why would a government burn its own country's coffee?** And why was a government running the coffee business at all?"
        ],
        image: {
          title: "Free coffee in Chicago, February 1931",
          caption: "Men without jobs wait outside a kitchen in Chicago that offered free soup, coffee and doughnuts, February 1931. That June, Brazil began to burn coffee it could not sell. U.S. National Archives. Public domain.",
          url: "../assets/images/commons/unemployed-men-queued-outside-a-depression-soup-kitchen-opened-in-chic-4934af.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Unemployed_men_queued_outside_a_depression_soup_kitchen_opened_in_Chicago_by_Al_Capone%2C_02-1931_-_NARA_-_541927.jpg"
        }
      },
      {
        title: "II. How the World Economy Broke",
        bullets: [
          "**The war came first.** From 1914 to 1918 governments ran railways, set prices and told factories what to make. Most of those controls came off within a few years, but people had seen what a government could do.",
          "**Then the money stopped.** American banks lent to Germany, Germany paid **reparations** to Britain and France, and they paid their war debts to the United States. The circle ran on American loans, and those were slowing by 1928.",
          "The United States economy began to shrink in August 1929. In **October 1929** prices on the New York **stock market** crashed. About **9,000** American banks closed from 1930 to 1933, some of them only for a time. Countries raised **tariffs**, and world trade fell by about two-thirds in value.",
          "In 1933 about **1 in 4** American workers had no job. This was the **Great Depression**, and people wanted someone to act."
        ],
        image: {
          title: "Wall Street, October 1929",
          caption: "Crowds in the street outside the New York Stock Exchange at the time of the crash, October 1929. Public domain.",
          url: "../assets/images/commons/crowd-outside-nyse-dd023c.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Crowd_outside_nyse.jpg"
        }
      },
      {
        title: "III. The United States: The New Deal",
        bullets: [
          "**Franklin Roosevelt** became president in March 1933 and began the **New Deal**. The government hired millions of people without jobs. The Civilian Conservation Corps alone planted about three billion trees.",
          "It paid farmers to grow less, so that prices would rise. In 1933 cotton farmers were paid to **plow up** about 10 million acres.",
          "In 1935 **Social Security** set up pensions for old age. At first it left out farm and household workers, which shut out most Black workers. Many landowners took the cotton money and pushed Black and white **sharecroppers** off the land.",
          "**Who could say no?** The Supreme Court blocked two of the New Deal's biggest programs, and voters could remove the president. In 1936 they kept him. The New Deal did not end the Depression: about 19 percent of workers were still without a regular job in 1938."
        ],
        image: {
          title: "Dorothea Lange's photograph of a mother in California, 1936",
          caption: "Florence Owens Thompson and three of her children at a camp of pea pickers in Nipomo, California, March 1936. Dorothea Lange took the picture for a New Deal agency, the Resettlement Administration. It is often called \"Migrant Mother.\" Library of Congress. Public domain.",
          url: "../assets/images/commons/lange-migrantmother02-99276b.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Lange-MigrantMother02.jpg"
        }
      },
      {
        title: "IV. Italy: The Fascist Corporatist Economy",
        bullets: [
          "**Benito Mussolini** and his Fascist Party had ruled Italy since 1922. **Fascism** put the nation and its leader above the rights of any person.",
          "**Corporatism**, on paper: owners and workers of each industry sit together in one body, a **corporation**, with the state in charge. The government banned strikes and independent unions in **1926** and set up 22 corporations in **1934**.",
          "In practice, many owners stayed in control of their companies. The government cut workers' pay in 1927, 1930 and 1934, and workers had no way to refuse. When the biggest banks came close to failure, the government rescued them and created a state company, **IRI**, in 1933 to take over the businesses they had owned.",
          "**Who could say no?** No court or election could stop Mussolini. The king could dismiss him, and did not until 1943."
        ],
        image: {
          title: "\"The Corporate Order of the Fascist State\"",
          caption: "Italian propaganda poster, 1930s: the parts of Italy's economy drawn inside one eagle, with the Fascist Party and the ministries near its head. The museum's file dates it 1931, but it lists 22 corporations, and those were set up in 1934. The Wolfsonian. Public domain.",
          url: "../assets/images/commons/ordinamento-corporativo-dello-stato-fascista-order-of-the-corporate-st-d072ee.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Ordinamento_Corporativo_dello_Stato_Fascista_(Order_of_the_Corporate_Structure_of_the_Fascist_State)_Edizioni_di_Propaganda%2C_Corporativa_Fascist_Italy_Mussolini_Eagle_poster_1931_Wolfsonian_WOLF018877_Unknown_designer_No_copyright.tif"
        }
      },
      {
        title: "V. Brazil and Mexico: Governments the Crowds Cheered",
        bullets: [
          "**Brazil.** Governments had bought up extra coffee to hold its price, off and on, since 1906. By 1929 there was too much. Coffee earned about 70 percent of the money Brazil made from selling abroad, and its price fell from about 22 cents a pound (1929) to under 9 (1931). **Getúlio Vargas** took power in 1930. His government bought the extra coffee and burned it, so that less was for sale. Growers in Colombia sold more instead.",
          "Vargas gave city workers labor laws and a **minimum wage** (1940), and many cheered him. The state ran the unions, and in **1937** he closed congress and ruled as a dictator. Farm workers got little.",
          "**Mexico.** Here the trouble was older than the crash. **Lázaro Cárdenas** (president, 1934 to 1940) used the Constitution of 1917 to give out about **44 million acres**, most of it as **ejidos**, land held by a village. On **18 March 1938** he took over the property of foreign oil companies: **nationalization**.",
          "**Who could say no?** From 1937 to 1945 no one could vote Vargas out. In Mexico one party won every presidential election until 2000, but Cárdenas left when his term ended."
        ],
        image: {
          title: "Lázaro Cárdenas, 1937",
          caption: "Mexico's president, Lázaro Cárdenas, in the dark suit and tie, among a crowd beside a train in 1937, the year his government took full control of the national railways, which it had partly owned. The oil followed in 1938. Photographer unknown. Public domain.",
          url: "../assets/images/commons/lazaro-cardenas-nacionaliza-ferrocarriles-1937-f41107.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Lazaro_Cardenas_nacionaliza_ferrocarriles_1937.jpg"
        }
      },
      {
        title: "VI. The Soviet Union: The Five-Year Plans",
        bullets: [
          "The first **Five-Year Plan** began on **1 October 1928**, a year **before** the crash. The Soviet Union was a poor country of farmers, its cities were short of grain, and its leaders feared richer enemies.",
          "In a **command economy** the government decides what is made, how much and at what price. Planners in Moscow set the targets. By official figures, steel went from about 4 million tons (1928) to nearly 18 million (1937), though many targets were missed. Some workers gained: tens of thousands were sent to college, and many became engineers.",
          "**Collectivization** forced peasants onto **collective farms**, so the state could take their grain to feed cities and to sell abroad for machines. About **1.8 million** people called \"rich peasants\" (**kulaks**) were deported in 1930 and 1931.",
          "The state kept taking grain while people starved. In the early 1930s at least **5 million** people died of hunger and the diseases that came with it, worst of all in **Ukraine** and **Kazakhstan**. In Kazakhstan the state also forced herding families to settle, and the loss of their animals left them without food. No one could safely say no."
        ],
        image: {
          title: "On the road, 1933",
          caption: "Country people walking in search of food, Soviet Ukraine, 1933. Photograph by Alexander Wienerberger, an Austrian engineer who worked there. A book printed in Vienna in 1935 gave it the caption \"Hunger drives the peasants to wander\" (translated from German). Public domain.",
          url: "../assets/images/commons/abb-10-der-hunger-treibt-die-bauern-auf-der-wanderung-045d72.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Abb._10._Der_Hunger_treibt_die_Bauern_auf_der_Wanderung.jpg"
        }
      },
      {
        title: "VII. Who Could Say No?",
        bullets: [
          "**The same:** all five governments did more in their economies than most governments had done in peacetime before 1914.",
          "**Different:** the American, Italian, Brazilian and Mexican governments steered economies that were mostly in private hands. The Soviet government ran nearly everything.",
          "**The question to carry:** when a plan hurt people, who could stop it? Courts and voters, a king, a term limit, or no one? Your chart holds the answers.",
          "Governments took charge at home. Most people in Africa, and many in Asia, lived under someone else's government. Topic 7.5 asks what happened when they asked for a say."
        ],
        image: {
          title: "Steel in Brazil, 1940s",
          caption: "Workers handle a cable in front of the national steelworks being built at Volta Redonda, Brazil, in the 1940s, a government project begun under Vargas. Arquivo Nacional. Public domain.",
          url: "../assets/images/commons/construcao-da-companhia-siderurgica-nacional-csn-0c47bb.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Constru%C3%A7%C3%A3o_da_Companhia_Sider%C3%BArgica_Nacional_(CSN).tif"
        }
      }
    ]
  },

  map: {
    title: "Map: Five Governments Take Charge",
    url: "../assets/images/instructional-maps/topic-7-4.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-7-4.svg",
    caption: "A BeHistorical instructional map: the five governments this topic compares, and places in the story. Shaded regions mark places, not borders.",
    intro: "Use the map to find the five governments you will compare and the places where the story happens. Look for the one country that is shaded differently, and use the key to see why.",
    prompt: "Find the five countries. The Soviet Union has its own color. Use the date in the key and the date beside New York to explain why the Soviet plan could not have been a response to the crash. Then choose Italy, Brazil or Mexico and name one place on the map that shows its government taking charge.",
    notes: [
      "The Depression spread to places that lived by selling one crop abroad. In Brazil the price of coffee was already falling, and the Depression made it much harder to sell.",
      "**Four governments** are shaded alike: the United States, Italy, Brazil and Mexico. Each one steered an economy that was mostly in private hands.",
      "The **Soviet Union** is shaded differently: its government ran nearly the whole economy through its Five-Year Plans.",
      "The famine of the early 1930s was worst in **Ukraine** and **Kazakhstan**, both inside the Soviet Union."
    ]
  },

  deepReading: {
    title: "Who Runs the Economy Now",
    desc: "A longer companion to the First & 10: how a downturn became a depression in most of the world, what the New Deal, fascist Italy, Vargas and Cárdenas really did, and how the Soviet plans built steel mills and starved villages. Optional, for students who want more depth.",
    url: "deep-reading-topic-7-4-interwar-economy.html"
  },

  first10: {
    title: "First & 10: Governments Take Charge",
    note: "Read the First & 10, answer the three questions and rate your confidence, then return to the 7.4 lesson path."
  },

  images: [
    {
      title: "\"Work Pays America!\"",
      url: "../assets/images/commons/wpa-work-pays-america-poster-f14854.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:WPA-Work-Pays-America-Poster.jpg",
      caption: "Poster for the Works Progress Administration, a New Deal jobs program, 1936 to 1941.",
      prompt: "What does this poster want Americans to believe about the government's jobs program?"
    },
    {
      title: "\"The Corporate Order of the Fascist State\"",
      url: "../assets/images/commons/ordinamento-corporativo-dello-stato-fascista-order-of-the-corporate-st-d072ee.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Ordinamento_Corporativo_dello_Stato_Fascista_(Order_of_the_Corporate_Structure_of_the_Fascist_State)_Edizioni_di_Propaganda%2C_Corporativa_Fascist_Italy_Mussolini_Eagle_poster_1931_Wolfsonian_WOLF018877_Unknown_designer_No_copyright.tif",
      caption: "Italian propaganda poster, 1930s.",
      prompt: "What does the shape of this chart say about who is in charge of owners and workers?"
    },
    {
      title: "Lázaro Cárdenas, 1937",
      url: "../assets/images/commons/lazaro-cardenas-nacionaliza-ferrocarriles-1937-f41107.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Lazaro_Cardenas_nacionaliza_ferrocarriles_1937.jpg",
      caption: "Mexico's president among a crowd beside a train, 1937.",
      prompt: "What does this photograph suggest about Cárdenas's support, and what can it not prove?"
    },
    {
      title: "At the food market in Kharkiv, 1933",
      url: "../assets/images/commons/abb-6-auf-dem-lebensmittelmarkt-in-charkow-c16d81.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Abb._6._Auf_dem_Lebensmittelmarkt_in_Charkow.jpg",
      caption: "Photograph by Alexander Wienerberger, Soviet Ukraine, 1933.",
      prompt: "How does this photograph help explain what the Five-Year Plans cost the population?"
    }
  ],

  evidenceLab: {
    title: "Evidence Lab: Reading Five Governments Through Evidence",
    task: "Choose one card and explain what it shows about how one government took charge of its economy, who gained or who paid.",
    prompt: "This card shows... It is evidence that... because... What it cannot show is..."
  },

  primarySource: {
    title: "Primary Source: Franklin D. Roosevelt, First Inaugural Address (4 March 1933)",
    intro: "Franklin Roosevelt became president of the United States on 4 March 1933. About one worker in four had no job, and banks across the country had closed their doors. He gave this speech at the Capitol in Washington, and millions of people heard it on the radio. Three dots (...) mark words left out, and square brackets [ ] hold words added to help you.",
    text: "This Nation asks for action, and action now. Our greatest primary task is to put people to work. ... It can be accomplished in part by direct recruiting by the Government itself, treating the task as we would treat the emergency of a war ... But in the event that the Congress shall fail to take one of these two courses [the two ways he hoped Congress would act], and in the event that the national emergency is still critical, I shall not evade the clear course of duty that will then confront me. I shall ask the Congress for the one remaining instrument to meet the crisis--broad Executive power to wage a war against the emergency, as great as the power that would be given to me if we were in fact invaded by a foreign foe.",
    questions: [
      "What does Roosevelt say the government itself should do about jobs?",
      "Twice Roosevelt compares the crisis to a war. What had Americans seen their government do in World War I that would make this comparison persuasive?",
      "Roosevelt says he will ask Congress for more power only if Congress fails to act and the emergency is still critical. What do those two conditions, and the fact that he has to ask, tell you about who could say no to him?"
    ]
  }
};
