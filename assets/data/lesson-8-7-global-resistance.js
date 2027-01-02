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
    topic: "Topic 8.7",
    title: "Global Resistance to Established Power Structures After 1900",
    subtitle: "One date, 11 September, in three different years. A theater full of people refuses a law. An army crushes a government. Hijackers attack civilians. What did each answer cause?",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },
  learningTargets: [
    {
      target: "I can explain how people and groups challenged the wars of the century, and how some of them, such as Mohandas Gandhi, Martin Luther King Jr. and Nelson Mandela, used nonviolence to bring about political change.",
      kc: "KC-6.2.V.A",
      theme: "Cultural Developments and Interactions"
    },
    {
      target: "I can explain how militaries and militarized states answered conflict in ways that made the conflict bigger.",
      kc: "KC-6.2.V.C",
      theme: "Cultural Developments and Interactions"
    },
    {
      target: "I can explain how and why some movements used violence against civilians to reach political aims.",
      kc: "KC-6.2.V.D",
      theme: "Cultural Developments and Interactions"
    }
  ],
  successCriteria: [
    {
      criteria: "I can explain how two of these three leaders, Gandhi, King and Mandela, used nonviolence, and how it put pressure on the people in power.",
      kc: "KC-6.2.V.A",
      theme: "Cultural Developments and Interactions"
    },
    {
      criteria: "I can explain how one person, group or country said no to war, and what it risked.",
      kc: "KC-6.2.V",
      theme: "Cultural Developments and Interactions"
    },
    {
      criteria: "I can explain how one military government, or the buildup of weapons, made a conflict bigger.",
      kc: "KC-6.2.V.C",
      theme: "Cultural Developments and Interactions"
    },
    {
      criteria: "I can explain what one movement wanted, why it attacked civilians, and what came of it.",
      kc: "KC-6.2.V.D",
      theme: "Cultural Developments and Interactions"
    }
  ],
  collegeBoardKeyConcepts: [
    {
      code: "Thematic Focus, Cultural Developments and Interactions (CDI)",
      theme: "Cultural Developments and Interactions",
      text: "Cultural Developments and Interactions",
      illustrativeExamples: []
    },
    {
      code: "Unit 8: Learning Objective I",
      theme: "Learning Objective",
      text: "Explain various reactions to existing power structures in the period after 1900.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.V",
      theme: "Cultural Developments and Interactions",
      text: "Although conflict dominated much of the 20th century, many individuals and groups—including states—opposed this trend. Some individuals and groups, however, intensified the conflicts.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.V.A",
      theme: "Cultural Developments and Interactions",
      text: "Groups and individuals challenged the many wars of the century, and some, such as Mohandas Gandhi, Martin Luther King Jr., and Nelson Mandela, promoted the practice of nonviolence as a way to bring about political change.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.V.C",
      theme: "Cultural Developments and Interactions",
      text: "Militaries and militarized states often responded to the proliferation of conflicts in ways that further intensified conflict.",
      illustrativeExamples: [
        "Chile under Augusto Pinochet",
        "Spain under Francisco Franco",
        "Uganda under Idi Amin",
        "The buildup of the military–industrial complex and weapons trading"
      ]
    },
    {
      code: "KC-6.2.V.D",
      theme: "Cultural Developments and Interactions",
      text: "Some movements used violence against civilians in an effort to achieve political aims.",
      illustrativeExamples: [
        "Shining Path",
        "Al-Qaeda"
      ]
    }
  ],
  lecture: {
    title: "Global Resistance After 1900: One Date, Three Answers",
    intro: "Draw three calendar pages across the top of a sheet: 11 September 1906, 1973 and 2001. Under each page make five rows: they faced, they did, who was hurt, who was meant to be watching, what it caused. Leave a strip at the bottom for the people who said no to war itself. Fill it in as you go.",
    videos: [
      {
        title: "RESISTANCE to Power Structures After 1900 [AP World History Review, Unit 8 Topic 7]",
        url: "https://youtu.be/p_zjyvCB3Ek",
        youtubeId: "p_zjyvCB3Ek",
        prompt: "Write down one person who used nonviolence, one government that used force on its own people, and one group that attacked civilians. Beside each, write one thing it caused. Put a star next to anything that is not in today's lesson."
      }
    ],
    segments: [
      {
        title: "I. Three Septembers",
        bullets: [
          "**1906, Johannesburg.** Indians in a packed theater swear to disobey a planned law that would make them register, give fingerprints and carry a certificate. Call this answer **refuse**.",
          "**1973, Santiago.** Chile's armed forces bomb the president's palace and take over the government. Call this answer **crush**.",
          "**2001, New York, Washington and Pennsylvania.** Hijackers turn four passenger planes into weapons. Call this answer **terrorize**.",
          "The shared date is a coincidence. It did not cause anything. Putting the three side by side does not make them equal. Ask two questions of each one: **Who was hurt? Who was meant to be watching?**"
        ],
        image: {
          title: "A lawyer in Johannesburg",
          caption: "Mohandas Gandhi in 1906, the year of the meeting in the theater. Most people know him from pictures taken many years later, in India. The photographer is not recorded. Public domain.",
          url: "../assets/images/commons/mohandas-k-gandhi-in-south-africa-1906-01de49.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Mohandas_K._Gandhi_in_South_Africa%2C_1906.jpg"
        }
      },
      {
        title: "II. The Choice With No Good Choice",
        bullets: [
          "**Nonviolence**, or nonviolent resistance: you refuse in public to go along with something unjust, accept the punishment, and do not hit back.",
          "**Gandhi** in South Africa: more than 2,000 certificates burned in public in 1908, and strikes by thousands of workers in 1913. In 1914 the government gave in on several points. Other unfair laws stayed.",
          "How it puts on pressure: arrest everybody, and the jails fill up and the work stops. Leave them alone, and the law is dead. The people in charge have no good choice.",
          "**Martin Luther King Jr.** in Montgomery, Alabama, 1955 and 1956: Black riders stayed off the buses for more than a year. After a Supreme Court ruling they rode again and sat where they liked. King said that \"Gandhi in India showed it could work.\""
        ],
        image: {
          title: "Stopped on the road, 1913",
          caption: "A policeman halts Gandhi, who is leading striking miners across the border into the Transvaal on 6 November 1913. The line of marchers is behind them. The photographer is not recorded. Public domain.",
          url: "../assets/images/commons/gandhi-and-policeman-1913-d0fd76.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Gandhi_and_policeman_1913.jpg"
        }
      },
      {
        title: "III. Mandela's Turns",
        bullets: [
          "**Apartheid** was a set of laws in South Africa that separated people by race and kept almost all power for the white minority.",
          "**1952.** **Nelson Mandela** helps to lead the Defiance Campaign. More than 8,000 people break apartheid laws on purpose and go to jail. The government answers with harsher laws.",
          "**1960 and 1961.** Police kill at least 69 people at a protest in Sharpeville, and the government bans Mandela's party. He helps to start an armed group that attacks power lines and offices and, at first, tries not to kill anyone.",
          "**1990.** After 27 years in prison he leads his side in the talks that end apartheid. So nonviolence is a choice, made against a certain power at a certain time, and not a kind of person."
        ],
        image: {
          title: "Mandela in 1994",
          caption: "Nelson Mandela in Washington, D.C., in October 1994. He had been president of South Africa for five months. Photograph by Kingkongphoto and celebrity-photos.com, CC BY-SA 2.0.",
          url: "../assets/images/commons/nelson-mandela-1994-af2007.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Nelson_Mandela_1994.jpg"
        }
      },
      {
        title: "IV. A Preacher, a Fence and a Hammer",
        bullets: [
          "Some people said no to war itself.",
          "**One person.** On 4 April 1967 King spoke against his own country's war in Vietnam. Major newspapers and some of his friends turned on him. He was murdered one year later.",
          "**One group.** On 12 December 1982 about 30,000 women held hands around Greenham Common, a base in England that was going to hold American nuclear missiles. Many of the women who camped there were arrested, and some went to jail. The missiles came in 1983. After a treaty in 1987 they were removed. Historians disagree about how much the women did to cause that.",
          "**One state.** In December 1948 Costa Rica began to get rid of its army. Its leader, José Figueres, wanted peace, and he also wanted no generals who could overthrow him."
        ],
        image: {
          title: "Around the fence",
          caption: "Women along the fence at Greenham Common on 12 December 1982, the day that about 30,000 joined hands around it. Photograph by ceridwen, CC BY-SA 2.0.",
          url: "../assets/images/commons/embracing-the-base-greenham-common-december-1982-geograph-org-uk-75909-25d291.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Embracing_the_base%2C_Greenham_Common_December_1982_-_geograph.org.uk_-_759090.jpg"
        }
      },
      {
        title: "V. When the Army Is the Answer",
        bullets: [
          "**Chile.** Voters elected Salvador Allende, a socialist, in 1970. By 1973 the country was deeply divided, and the United States had secretly spent millions of dollars to weaken him. In the **coup** of 1973 the army took over. General **Augusto Pinochet** ruled for more than sixteen years. More than 3,000 people were killed or disappeared.",
          "Did that end the conflict? It reached other countries, even Washington, D.C., where his secret police set off a car bomb in 1976. In the 1980s some Chileans took up guns.",
          "**Spain and Uganda.** **Francisco Franco** won a civil war in 1939, had tens of thousands executed, and kept the Basque language out of schools. In 1959 young Basques started a group that later killed more than 800 people. In Uganda, where leaders were already fighting over who would rule, **Idi Amin** overthrew the president in 1971, ruled by killing, drove out the country's Asians in 1972, and invaded Tanzania in 1978. Tanzanian soldiers and Ugandans who had fled drove him from power.",
          "**The business behind it.** President Eisenhower called a huge army and a huge weapons industry together the **military-industrial complex**. Both superpowers gave and sold weapons for other people's wars."
        ],
        image: {
          title: "La Moneda, 11 September 1973",
          caption: "Smoke pours from Chile's presidential palace after the air force bombed it. This copy was printed in the newspaper La Patria one year later, while the military ruled. CC0.",
          url: "../assets/images/commons/la-moneda-en-llamas-11-09-1973-cde267.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:La_Moneda_en_llamas_11-09-1973.jpg"
        }
      },
      {
        title: "VI. When Civilians Are the Target",
        bullets: [
          "**Terrorism** is violence against civilians, to frighten many others and win a political aim. Explaining why a group did it does not excuse it.",
          "**Shining Path**, in Peru, wanted to destroy the government and build a communist state of poor farmers. It killed village mayors and teachers who would not obey, and the army that came after it killed villagers too. Three in every four of the dead had grown up speaking an Indigenous language.",
          "**Al-Qaeda**, led by Osama bin Laden, wanted American soldiers out of the region around Saudi Arabia and the governments there brought down. In 1998 it bombed two American embassies in Africa. Most of the dead were Africans. On 11 September 2001 it killed 2,977 people from about 90 countries.",
          "What came of it? The United States and its allies went to war in Afghanistan, and tens of thousands of Afghan civilians died. Neither group got the government it wanted. Muslim leaders around the world condemned the attacks of 2001."
        ],
        image: {
          title: "Nairobi and Dar es Salaam",
          caption: "A stone at Arlington National Cemetery, near Washington, to everyone who died in the embassy bombings of 7 August 1998. US government photograph. Public domain.",
          url: "../assets/images/commons/25th-anniversary-memorial-ceremony-for-the-1998-embassy-bombings-in-na-0304f0.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:25th_Anniversary_Memorial_Ceremony_for_the_1998_Embassy_Bombings_in_Nairobi%2C_Kenya%2C_and_Dar_Es_Salaam%2C_Tanzania.jpg"
        }
      },
      {
        title: "VII. Put It Together",
        bullets: [
          "Go back to your three calendar pages. Fill in who was hurt and who was meant to be watching.",
          "Retell each page as one sentence with \"because\" or \"so\" in it.",
          "Then the strip at the bottom: one person, one group and one state that said no to war.",
          "The Soviet Union had one of the largest armies on earth, and it was losing a war in Afghanistan. **How does a superpower with all those weapons fall apart?** That is Topic 8.8."
        ],
        image: {
          title: "\"Where are they?\"",
          caption: "Women whose relatives had been taken by the police or the army protest in front of the government palace in Santiago, while Pinochet was still in power. The signs say \"¿Dónde están?\" Photograph by Kena Lorenzini, Museum of Memory and Human Rights, CC BY-SA 3.0.",
          url: "../assets/images/commons/agrupacion-de-familiares-de-detenidos-desaparecidos-de-chile-de-kena-l-1cc003.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Agrupaci%C3%B3n_de_Familiares_de_Detenidos_Desaparecidos_de_Chile_(de_Kena_Lorenzini).jpg"
        }
      }
    ]
  },
  map: {
    title: "Map: Three Answers, Nine Countries",
    url: "../assets/images/instructional-maps/topic-8-7.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-8-7.svg",
    caption: "A BeHistorical instructional map of places in today's story, 1906 to 2001. It is drawn with modern outlines.",
    intro: "Each color is one kind of answer. Dots mark single events.",
    prompt: "Make predictions first. You will check them in the First & 10. Find the two places where Gandhi and King used nonviolence. How might an idea get from one to the other, with an ocean in between? Next, find Santiago and then Washington. What might link those two dots in the 1970s? Then find Nairobi. The embassy there was American. Who lived and worked around it? Name one thing about these events that a map cannot show you.",
    notes: [
      "**Green** marks South Africa and the United States, where Gandhi, King and Mandela led nonviolent protest.",
      "**Brown** marks three countries ruled by the military leaders in today's story: Chile, Spain and Uganda.",
      "**Purple** marks Peru, where Shining Path fought.",
      "The dots mark single events. San José and Greenham Common are where a state and a group said no to war. Nairobi, New York and Washington are places that were attacked.",
      "Gandhi also used nonviolence in India, which was Topic 7.5 and Topic 8.5. Dar es Salaam, in Tanzania, was bombed on the same day as Nairobi."
    ]
  },
  deepReading: {
    title: "Six Audiences",
    desc: "A longer companion to the First & 10. Somebody was always meant to be watching. Follow six audiences, from a bonfire in Johannesburg to an office window in Nairobi, and find out who looked and who looked away. Optional, for students who want to know more.",
    url: "deep-reading-topic-8-7-global-resistance.html"
  },
  first10: {
    title: "First & 10: One Date, Three Answers",
    note: "Read the First & 10, answer the three questions and rate your confidence, then return to the 8.7 lesson path."
  },
  images: [],
  evidenceLab: {
    title: "Evidence Lab: Build and Test a Claim",
    task: "Choose two cards from two different places. Name a detail in each.",
    prompt: "My claim is... One card shows... The other card shows... What these cards cannot show is..."
  },
  primarySource: {
    title: "Primary Source: A Letter From a Jail, 1963",
    intro: "In April 1963 Martin Luther King Jr. was in jail in Birmingham, Alabama, for leading a march against segregation. Eight white clergymen in the city had written in a newspaper that the protests were \"unwise and untimely.\" King answered them. A \"crisis\" is a moment when something has to be decided. To \"foster\" is to help something grow. To \"dramatize\" is to make people see and feel it. An \"oppressor\" holds others down by force. Dots show where words are left out.",
    text: "You may well ask: \"Why direct action? Why sit ins, marches and so forth? Isn't negotiation a better path?\" You are quite right in calling for negotiation. Indeed, this is the very purpose of direct action. Nonviolent direct action seeks to create such a crisis and foster such a tension that a community which has constantly refused to negotiate is forced to confront the issue. It seeks so to dramatize the issue that it can no longer be ignored. ...<br><br>We know through painful experience that freedom is never voluntarily given by the oppressor; it must be demanded by the oppressed. ... For years now I have heard the word \"Wait!\" It rings in the ear of every Negro with piercing familiarity. This \"Wait\" has almost always meant \"Never.\"",
    attribution: "Martin Luther King Jr., Letter from Birmingham Jail, 16 April 1963. \"Negro\" was the usual polite word for a Black American at the time",
    sourceLinks: [
      {
        label: "The full letter",
        url: "https://letterfromjail.com/"
      }
    ],
    questions: [
      "King was writing to eight clergymen. How can you tell, from the words, that he expects them to disagree with him? Who else might he have hoped would read it?",
      "King says that the protests are meant to make tension grow. Why would a person who believes in nonviolence want that? Use his own words in your answer.",
      "What was going on that made the word \"Wait\" so hard to hear? Explain how knowing the situation helps you understand why he wrote this letter."
    ]
  }
};
