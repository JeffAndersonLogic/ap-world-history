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
    topic: "Topic 8.4",
    title: "Spread of Communism After 1900",
    subtitle: "A promise of land helped communists win China. What happened when the state took control of that land, and who else was fighting over the same question?",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },
  learningTargets: [
    {
      target: "I can explain how trouble inside China and Japan's invasion helped the Chinese Communists take power.",
      kc: "KC-6.2.I.i",
      theme: "Economic Systems"
    },
    {
      target: "I can explain how China's communist government took control of the economy in the Great Leap Forward, and what that did to people.",
      kc: "KC-6.3.I.A.ii",
      theme: "Economic Systems"
    },
    {
      target: "I can explain the causes and effects of movements to share out land and resources in Africa, Asia and Latin America.",
      kc: "KC-6.2.II.D.i",
      theme: "Social Interactions and Organization"
    }
  ],
  successCriteria: [
    {
      criteria: "I can explain how trouble inside China and Japan's invasion each helped the Communists take power by 1949.",
      kc: "KC-6.2.I.i",
      theme: "Economic Systems"
    },
    {
      criteria: "I can explain, step by step, how government decisions in the Great Leap Forward helped to cause a famine.",
      kc: "KC-6.3.I.A.ii",
      theme: "Economic Systems"
    },
    {
      criteria: "I can explain a cause and an effect of two movements outside China to share out land.",
      kc: "KC-6.2.II.D.i",
      theme: "Social Interactions and Organization"
    },
    {
      criteria: "I can explain how the purpose or audience of a source limits what we can use it for.",
      kc: "Skill 2.C: Sourcing and Situation",
      theme: "Economic Systems"
    }
  ],
  collegeBoardKeyConcepts: [
    {
      code: "Thematic Focus, Economic Systems (ECN)",
      theme: "Economic Systems",
      text: "Economic Systems",
      illustrativeExamples: []
    },
    {
      code: "Unit 8: Learning Objective D",
      theme: "Learning Objective",
      text: "Explain the causes and consequences of China's adoption of communism.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.I.i",
      theme: "Economic Systems",
      text: "As a result of internal tension and Japanese aggression, Chinese communists seized power. These changes in China eventually led to communist revolution.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.3.I.A.ii",
      theme: "Economic Systems",
      text: "In communist China, the government controlled the national economy through the Great Leap Forward, often implementing repressive policies, with negative repercussions for the population.",
      illustrativeExamples: []
    },
    {
      code: "Thematic Focus, Social Interactions and Organization (SIO)",
      theme: "Social Interactions and Organization",
      text: "Social Interactions and Organization",
      illustrativeExamples: []
    },
    {
      code: "Unit 8: Learning Objective E",
      theme: "Learning Objective",
      text: "Explain the causes and effects of movements to redistribute economic resources.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.II.D.i",
      theme: "Social Interactions and Organization",
      text: "Movements to redistribute land and resources developed within states in Africa, Asia, and Latin America, sometimes advocating communism or socialism.",
      illustrativeExamples: [
        "Land and resource redistribution: Communist Revolution for Vietnamese independence",
        "Land and resource redistribution: Mengistu Haile Mariam in Ethiopia",
        "Land and resource redistribution: Land reform in Kerala and other states within India",
        "Land and resource redistribution: White Revolution in Iran"
      ]
    }
  ],
  lecture: {
    title: "Spread of Communism After 1900: Who Gets the Land?",
    intro: "In 1958 China told the world about a rice harvest that could not be real. Follow the story behind that number. Draw a line across the top of a page for China, with four stops: promised, shared, taken over, famine. Draw five boxes underneath for five other places. In each box, write who decided and what came of it.",
    videos: [
      {
        title: "The Spread of Communism After 1900 (Heimler's History, Topic 8.4)",
        url: "https://youtu.be/0lXT0v0uv6c",
        previewImage: "../assets/images/commons/mao-proclaiming-establishment-of-prc-ef8422.jpg",
        prompt: "Write down one cause and one consequence that the video gives for communism in China. Beside each, write where you met it in today's lesson, or write \"new to me.\""
      }
    ],
    segments: [
      {
        title: "I. The Field That Could Not Be",
        bullets: [
          "August **1958**. Peking Review, a magazine that the Chinese government prints in English for readers abroad, reports that a farm in Macheng County \"reaped 36,956 jin of early rice per mu.\"",
          "A **jin** is about a pound. A **mu** is about a sixth of an acre. The year before, the magazine says, the county got about 400 jin from a field that size.",
          "No field can give that much. The number was false, and the Communist Party's own newspaper had put it on the front page in China.",
          "Within three years millions of people in China had died in a famine. Keep the page. It is a poor source for one thing and a good source for another."
        ],
        image: {
          title: "The headline in China",
          caption: "The front page of People's Daily, 13 August 1958. The red headline claims more than 36,900 jin of early rice from one mu. Public domain in China.",
          url: "../assets/images/commons/people-s-daily-13-aug-1958-b450d2.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:People%27s_daily_13_Aug_1958_.jpg"
        }
      },
      {
        title: "II. A Country Pulled Apart",
        bullets: [
          "Most people in China were farmers. Many were **tenants**, who paid a large share of the crop to a **landlord**.",
          "The last emperor lost his throne in **1912**. The new republic was weak, and after 1916 generals called **warlords** fought over the pieces.",
          "The **Nationalists**, led by Sun Yat-sen, and the **Communists**, whose party was founded in 1921, worked together from 1924. After Sun died, Chiang Kai-shek led the Nationalists. In **1927** Chiang turned on the Communists, and thousands were killed.",
          "**Mao Zedong** looked at China and saw farmers, not factory workers. The Communists promised them land.",
          "In 1934, nearly surrounded, the Communists walked for about a year to the northwest: the **Long March**. Most of those who set out did not arrive."
        ],
        image: {
          title: "After the Long March",
          caption: "Survivors of the Long March listen to a Communist leader. The photographer is not recorded. Public domain in China.",
          url: "../assets/images/commons/long-march-ca4391.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Long-march.jpg"
        }
      },
      {
        title: "III. Japan Comes, and a Civil War Follows",
        bullets: [
          "Japan took Manchuria in **1931**. In **1937** fighting near Beijing grew into a full invasion of China.",
          "The Nationalist armies fought most of the big battles and took most of the losses. The Communists fought in small groups behind Japanese lines, organized villages and lowered rents. Their party grew.",
          "Japan surrendered in 1945. By 1946 the two Chinese sides were at war again. The Nationalists had the bigger army and American help, but they were worn out, some officials stole, and money lost its value.",
          "In the north, the Communists gave landlords' land to poor farmers, and many of those farmers helped their army.",
          "On **1 October 1949** Mao announced the **People's Republic of China**. The Nationalists went to Taiwan."
        ],
        image: {
          title: "Beijing, 1 October 1949",
          caption: "Mao Zedong announces the People's Republic of China in Beijing. This is a retouched picture, given out by China's official news agency. Public domain in China.",
          url: "../assets/images/commons/mao-proclaiming-establishment-of-prc-ef8422.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Mao_proclaiming_establishment_of_PRC.jpg"
        }
      },
      {
        title: "IV. One Field, Three Owners",
        bullets: [
          "**A landlord's field.** Tenants worked it and paid rent.",
          "**A family's field.** A law of **1950** took land from landlords and gave it to families. The government said that some 300 million people received land. Many landlords were beaten or killed.",
          "**A commune's field, run by officials.** In 1955 and 1956 families were pushed into shared farms. In **1958** these were joined into about 26,500 **people's communes**. Officials decided what to plant and when.",
          "Sharing out the land and taking control of it were two different steps, a few years apart."
        ],
        image: {
          title: "Working for the commune",
          caption: "Commune members work the fields at night by lamplight in Xinyang, Henan Province, 1959. The photographer is not recorded. Public domain in China.",
          url: "../assets/images/commons/xinyang-working-at-night-84defd.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Xinyang_working_at_night.jpg"
        }
      },
      {
        title: "V. The Number Goes Up",
        bullets: [
          "In **1958** Mao started the **Great Leap Forward**, a plan to make China an industrial power in a few years. Millions of farmers were sent to dig canals and make iron.",
          "Local officials were pushed to report record harvests. One party leader said that when the first figures came in, the offices above called them \"not final.\"",
          "In 1957 China grew about 195 million tons of grain and the state took 46 million. In **1959** it grew about 170 million, and the state took **64 million**.",
          "In July 1959 the defense minister, **Peng Dehuai**, wrote Mao a careful letter about the exaggeration. He lost his post.",
          "The famine lasted from 1959 to 1961. Many estimates of the dead run from **16.5 to 45 million**. They differ because the records are poor and historians count different years and different kinds of death. Bad weather played a part. The main causes were decisions."
        ],
        image: {
          title: "Furnaces in the fields",
          caption: "Small home-made furnaces stand in rows on farmland during the Great Leap Forward, 1958. The photographer is not recorded. Public domain in China.",
          url: "../assets/images/commons/backyard-furnace4-caf300.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Backyard_furnace4.jpg"
        }
      },
      {
        title: "VI. Not Only in China",
        bullets: [
          "**Vietnam.** From 1953 communists in the north gave landlords' land to poor farmers. Thousands of people were executed, many wrongly accused, and in 1956 the party admitted serious mistakes. By 1960 most farm families were in shared farms.",
          "**Ethiopia.** Soldiers removed the emperor in 1974. A 1975 law made farmland \"the collective property of the Ethiopian people,\" and rent ended. Under Mengistu Haile Mariam the state fought a civil war and took grain at low prices. Then drought came, and at least 400,000 people died from 1983 to 1985. During the famine the state also moved people by force.",
          "**Kerala, India.** Voters elected a communist government in 1957, and India's national government removed it in 1959. Parties led by communists won again in 1967, and a stronger law followed. About 1.3 million tenants became owners of land they had rented. Some of them had hired laborers to work it, and many of those laborers got only the plot under their hut.",
          "**Iran.** The shah, a king and no communist, began the **White Revolution** in the early 1960s. Nearly two million tenants gained land. Villagers who had never rented got none.",
          "**Guatemala.** In 1952 the elected president, Jacobo Árbenz, signed a law to share out land, mainly unused land on big estates. By 1954 about 100,000 families had received plots. That June rebels backed by the CIA overthrew him, and most of the land was taken back."
        ],
        image: {
          title: "The shah and a villager",
          caption: "The shah of Iran, in uniform, and a villager in a turban hold a white bundle between them. The picture's online record says that he was handing out land deeds. It gives no date and no photographer, and no deed can be seen. Public domain.",
          url: "../assets/images/commons/whiterevolution-32667b.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:WhiteRevolution.jpg"
        }
      },
      {
        title: "VII. Who Decided?",
        bullets: [
          "Look at your five boxes. In which places did communists share out the land? In which places was it somebody else?",
          "Now look for a pattern in the results. Who usually gained? Who was often left out? Where did the state end up in control?",
          "Go back to the page from August 1958. What is it good evidence for? What would you never use it to prove?",
          "In Vietnam the fight over land was also a fight to be free of France. **How did colonies leave their empires?** That is Topic 8.5."
        ],
        image: {
          title: "Spades in the air",
          caption: "Members of a campaign that sent students to the villages hold up spades and a sickle at a rally for the new government in Ethiopia, between 1974 and 1980. The photographer is not recorded. Public domain.",
          url: "../assets/images/commons/ethiopian-soldiers-at-a-pro-government-rally-6b28bd.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Ethiopian_soldiers_at_a_pro-government_rally.jpg"
        }
      }
    ]
  },
  map: {
    title: "Map: Who Gets the Land?",
    url: "../assets/images/instructional-maps/topic-8-4.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-8-4.svg",
    caption: "A BeHistorical instructional map: China and the five other places in today's story where a government shared out land. It is drawn with modern outlines, so its borders are not exactly those of the time.",
    intro: "Two colors: places where communists shared out the land, and places where somebody else did.",
    prompt: "Find China and the five other places. Which continents are they on? Now use the two colors. In how many places did a government that was not communist share out land? Find Kerala. Why might it matter that it is one state inside a larger country? Then name one thing about these places that a map cannot show you.",
    notes: [
      "**Purple** marks places where the land was shared out by communists, or by soldiers who then took up communism. **Green** marks places where it was a king or an elected president.",
      "China: land law of 1950, communes in 1958. Beijing, where the People's Republic was announced, and Macheng, the county in the false report, are both marked.",
      "The land reform in today's story began in 1953, in the parts of northern Vietnam that the communists held. In 1954 a line that was meant to be temporary divided the north from the south. Rival governments ran the two halves until 1976.",
      "Kerala is a state in the south of India. Its government shared out land. The government of India as a whole was not communist.",
      "These were not the only land reforms of the century. They are the ones in today's story."
    ]
  },
  deepReading: {
    title: "Land, and Who Holds It",
    desc: "A longer companion to the First & 10. Follow a stranger on a train, a village meeting, a general with a letter, a law that ended rent, a government that voters chose and Delhi removed, and a king who gave away villages. Optional, for students who want to know more.",
    url: "deep-reading-topic-8-4-spread-of-communism.html"
  },
  first10: {
    title: "First & 10: Who Gets the Land?",
    note: "Read the First & 10, answer the three questions and rate your confidence, then return to the 8.4 lesson path."
  },
  images: [],
  evidenceLab: {
    title: "Evidence Lab: Build and Test a Claim",
    task: "Choose one card about China and one about another place. Name a detail in each.",
    prompt: "My claim is... One card shows... The other card shows... What these cards cannot show is..."
  },
  primarySource: {
    title: "Primary Source: Peng Dehuai Writes to Mao, 1959",
    intro: "In July 1959 the leaders of the Communist Party met at Lushan, a mountain resort. Peng Dehuai, the minister of defense, had fought beside Mao for thirty years. He had visited villages and was worried. On 14 July he wrote Mao a private letter. \"Indisputable\" means nobody can argue with it. \"Prestige\" is respect. The \"Beidaihe Meeting\" was a meeting of party leaders in August 1958. Dots show where words are left out.",
    text: "The achievements of the Great Leap Forward in 1958 are indisputable. ... The people's communes which emerged in rural China in 1958 have great significance. They will free the peasants in our country from poverty ...<br><br>At the Beidaihe Meeting last year, the grain output was overestimated. This created a false impression and everyone thought that the food problem had been solved and that we could therefore go all out in industry. ... The exaggeration trend has become so common in various areas and departments that reports of unbelievable miracles have appeared in newspapers and magazines to bring a great loss of prestige to the Party. ... Though we were poor, we lived as if we were rich.<br><br>What is particularly serious in all this is that it was very hard for us to get to know the real situation for a fairly long period.",
    attribution: "Peng Dehuai to Mao Zedong, 14 July 1959. Translated from Chinese, in Memoirs of a Chinese Marshal (Beijing: Foreign Languages Press, 1984), appendix",
    sourceLinks: [
      {
        label: "The full memoirs at the Internet Archive",
        url: "https://archive.org/details/memoirspengdehuai"
      }
    ],
    questions: [
      "Peng starts with praise and only then comes to the problem. Find one sentence of each kind. Why might he write in that order to this reader?",
      "Peng says that \"everyone thought that the food problem had been solved.\" According to the letter, what did people do because they believed that? Why would that be dangerous?",
      "Mao had this private letter copied for the other leaders, attacked it, and Peng lost his post. Peng himself wrote that it was \"very hard for us to get to know the real situation.\" Explain why it would become even harder after July 1959."
    ]
  }
};
