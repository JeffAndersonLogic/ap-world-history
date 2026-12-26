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

// Combined lesson: Topics 7.6 and 7.7 on one page (docs/claude/combined-lessons.md).
// meta.topic is the internal id; students see "Topics 7.6 and 7.7", which the
// renderer derives from scripts/lib/combined-lessons.js. Story:
// docs/TOPIC-7-67-STORY-DRAFT.md. The original 7.6 and 7.7 pages are untouched.
window.BEHISTORICAL_LESSON = {
  meta: {
    course: "AP WORLD HISTORY",
    unit: "Unit 7: Global Conflict",
    topic: "Topic 7.67",
    title: "A Broken Peace and a Total War",
    subtitle: "The peace of 1919 was hated and weak. Hard times opened the door to dictators, and dictators took land by force. Then governments put whole nations to work for the war, and most of the people who died were civilians.",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },
  learningTargets: [
    {
      target: "I can explain the causes of World War II: a weak and hated peace, the Great Depression, countries that still wanted empires, and especially the rise of fascist and totalitarian governments such as Nazi Germany.",
      kc: "KC-6.2.IV.B.ii; Unit 7: Learning Objective F",
      theme: "Governance"
    },
    {
      target: "I can compare how governments got people at home and in the colonies to fight a total war, and explain how totalitarian states used the war to control daily life and take away basic freedoms.",
      kc: "KC-6.2.IV.A.ii; Unit 7: Learning Objective G",
      theme: "Governance"
    },
    {
      target: "I can explain how new weapons and new ways of fighting raised the number of dead, and name what came after the war.",
      kc: "KC-6.1.III.C.ii; Unit 7: Learning Objectives F and G",
      theme: "Technology and Innovation"
    }
  ],
  successCriteria: [
    {
      criteria: "I can explain four causes of the war with a specific fact for each, say which one mattered most, and show how it worked together with another cause.",
      kc: "KC-6.2.IV.B.ii; Unit 7: Learning Objective F",
      theme: "Governance"
    },
    {
      criteria: "I can name one method that a democracy and a totalitarian state both used, one important difference in what people were free to do, a fact for each, and a reason for the difference. I can also explain one way a government used people in a colony.",
      kc: "KC-6.2.IV.A.ii; Unit 7: Learning Objective G",
      theme: "Governance"
    },
    {
      criteria: "I can explain how a new weapon or way of bombing, together with the idea of total war, led to more deaths, most of them civilian, and explain one consequence of the war.",
      kc: "KC-6.1.III.C.ii; Unit 7: Learning Objectives F and G",
      theme: "Technology and Innovation"
    }
  ],
  collegeBoardKeyConcepts: [
    {
      code: "Unit 7: Learning Objective F",
      theme: "Learning Objective",
      text: "Explain the causes and consequences of World War II.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.IV.B.ii",
      theme: "Governance",
      text: "The causes of World War II included the unsustainable peace settlement after World War I, the global economic crisis engendered by the Great Depression, continued imperialist aspirations, and especially the rise to power of fascist and totalitarian regimes that resulted in the aggressive militarism of Nazi Germany under Adolf Hitler.",
      illustrativeExamples: []
    },
    {
      code: "Unit 7: Learning Objective G",
      theme: "Learning Objective",
      text: "Explain similarities and differences in how governments used a variety of methods to conduct war.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.IV.A.ii",
      theme: "Governance",
      text: "World War II was a total war. Governments used a variety of strategies, including political propaganda, art, media, and intensified forms of nationalism, to mobilize populations (both in the home countries and the colonies or former colonies) for the purpose of waging war. Governments used ideologies, including fascism and communism to mobilize all of their state’s resources for war and, in the case of totalitarian states, to repress basic freedoms and dominate many aspects of daily life during the course of the conflicts and beyond.",
      illustrativeExamples: [
        "Great Britain under Winston Churchill",
        "United States under Franklin Roosevelt",
        "Germany under Adolf Hitler",
        "USSR under Joseph Stalin"
      ]
    },
    {
      code: "KC-6.1.III.C.ii",
      theme: "Technology and Innovation",
      text: "New military technology and new tactics, including the atomic bomb, fire-bombing, and the waging of “total war” led to increased levels of wartime casualties.",
      illustrativeExamples: []
    }
  ],
  lecture: {
    title: "A Broken Peace and a Total War",
    intro: "These cards follow the story from the peace of 1919 to the end of the war in 1945. Cards 1 to 4 ask why the world went back to war after only twenty years. Cards 5 to 7 ask how governments got whole nations to fight it, and what it cost.",
    videos: [
      {
        title: "Heimler's History, AP World Topic 7.6",
        url: "https://www.youtube.com/watch?v=3WrJcvlc5AM",
        previewImage: "../assets/images/commons/munichagreement-025cfc.jpg",
        prompt: "Make a list of the causes as you hear them. Put a star by the one you think did the most to bring on the war."
      },
      {
        title: "Heimler's History, AP World Topic 7.7",
        url: "https://www.youtube.com/watch?v=YFs7R6kzVtE",
        previewImage: "../assets/images/commons/coventry-bomb-damage-h5600-0e3f50.jpg",
        prompt: "Watch for one thing that democracies and dictatorships both did to fight the war, and one thing that was different."
      }
    ],
    segments: [
      {
        title: "A Peace That Could Not Last, 1919",
        bullets: [
          "The **Treaty of Versailles** took from Germany about 13 percent of its land in Europe and all its colonies. It cut the army to 100,000 men, allowed no air force, and kept German soldiers out of the **Rhineland**.",
          "Germany had to accept **\"responsibility\"** for the loss and damage of the war. In 1921 the bill, called **reparations**, was set at 132 billion gold marks. Germans of almost every party hated the treaty.",
          "The peace was also **weak**. Germany paid only about a sixth of the bill, and in the 1930s the winners stopped making it obey the rules.",
          "Italian nationalists called their victory \"mutilated.\" At the peace conference Japan asked for racial equality in the rules of the new League of Nations and was turned down."
        ],
        image: {
          title: "The treaty, 1919",
          caption: "The British government's printed copy of the peace treaty with Germany, signed at Versailles on 28 June 1919.",
          url: "../assets/images/commons/treaty-of-versailles-english-version-21ea91.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Treaty_of_Versailles%2C_English_version.jpg"
        }
      },
      {
        title: "The Depression Opens the Door",
        bullets: [
          "In **1928**, with jobs coming back, Hitler's **Nazi Party** won only 2.6 percent of the German vote.",
          "Then came the crash, and the **Great Depression**. By **1932** about six million Germans were out of work, and many others were afraid of losing what they had.",
          "The Nazis promised work, order and a strong Germany. They blamed Jews, Communists and the treaty. The blame they put on Jews was a lie.",
          "In July 1932 they won about 37 percent, more than any other party but **not a majority**."
        ],
        image: {
          title: "Berlin, 4 May 1932",
          caption: "A crowd outside an employment office in Berlin. The German archive that keeps this photograph calls it \"unrest\" at the office. Photographer: Seiler. German Federal Archives.",
          url: "../assets/images/commons/bundesarchiv-bild-146-1976-033-23-unruhen-vor-dem-arbeitsamt-nordost-i-a7c577.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_146-1976-033-23%2C_Unruhen_vor_dem_Arbeitsamt_Nordost_in_Berlin.jpg"
        }
      },
      {
        title: "Dictators Take Power",
        bullets: [
          "Hitler was not voted into office as head of the government. On **30 January 1933** the president **appointed** him, because the men around the president thought they could control him.",
          "In six months he had suspended basic rights, made laws without parliament and banned every other party.",
          "Germany was now **fascist**, like Italy under Mussolini: one leader, one party, the nation above every person's rights. It was also **totalitarian**: it tried to control every part of life. So did the Soviet Union under Stalin, which was communist, not fascist.",
          "In public Hitler spoke of peace. In private, in November 1937, he told his commanders that Germany's problem could be solved \"only by the use of force.\" This is **militarism**. The College Board puts the word **especially** in front of one cause: the rise of fascist and totalitarian governments like this one."
        ],
        image: {
          title: "Nuremberg, 1935",
          caption: "Uniformed members of Nazi organizations stand in rows at the party's rally in Nuremberg, Germany, in 1935. The rally was planned to look like this: it was meant to be seen and photographed.",
          url: "../assets/images/commons/reichsparteitag-1935-gro-er-appell-28-1121m-original-88f414.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Reichsparteitag_1935_Gro%C3%9Fer_Appell_28-1121M_original.jpg"
        }
      },
      {
        title: "Land by Force, 1931 to 1941",
        bullets: [
          "**Japan** wanted coal, iron and farmland. It took Manchuria in 1931 and began a full war against China in July **1937**. Some historians say World War II began there.",
          "**Italy**'s leader wanted a new Roman Empire, and revenge for a defeat in 1896. Italy invaded **Ethiopia** in October 1935 and used poison gas. The League of Nations limited trade with Italy but left out oil.",
          "**Germany** sent troops into the Rhineland in 1936 and took Austria in March 1938. At **Munich** in September 1938 Britain and France let Hitler have part of Czechoslovakia. This was **appeasement**. Less than six months later he took Prague.",
          "In August 1939 Germany and the Soviet Union secretly agreed to divide Poland. On **1 September 1939** Germany invaded, and two days later Britain and France declared war. The Soviet Union invaded Poland from the east on 17 September.",
          "In June **1941** Germany broke its promise and invaded the Soviet Union. In December 1941 Japan attacked Pearl Harbor, Germany declared war on the United States, and the wars in Asia and Europe became one."
        ],
        image: {
          title: "Shanghai, September 1937",
          caption: "People from Shanghai, China, cross a bridge into the part of the city run by foreigners, to get away from the fighting between Japan and China.",
          url: "../assets/images/commons/citizens-of-shanghai-fleeing-into-shanghai-international-settlement-ba-24738f.png",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Citizens_of_Shanghai_fleeing_into_Shanghai_International_Settlement_-_Battle_of_Shanghai_(1937).png"
        }
      },
      {
        title: "Everyone Into the War",
        bullets: [
          "**Total war** means that a government uses all its people and resources to fight, and that enemy civilians become targets too.",
          "**Work:** Britain began to draft women in December 1941. American car factories switched to war goods in February 1942. The Soviet Union moved about 1,500 large factories east, away from the German army.",
          "**Words and pictures:** art such as posters, films and radio. Nearly 54 million Americans heard one talk by Roosevelt in May 1941. By about 1942 some 70 percent of German homes could listen to a radio.",
          "**Nationalism**, pride in your own nation and loyalty to it, was turned up on both sides. Stalin, a communist, called the fight a \"patriotic war.\"",
          "**Ideologies:** fascism told Germans that the nation came before any person. Communism had put Soviet factories and farms under the state, so it could order all of them into the war.",
          "**Colonies:** Britain's Indian Army grew to about 2.5 million, and more than 500,000 Africans served in British forces. Colonial governments also forced people to work, and in Bengal a famine tied to the war killed about 2 to 3 million people."
        ],
        image: {
          title: "Moscow, January 1942",
          caption: "N. V. Klimanova, a factory worker, shapes parts for artillery shells. Olga Ignatovich took the photograph for a Soviet newspaper. Look for the shells all around her.",
          url: "../assets/images/commons/76-825e56.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:%D0%A1%D1%82%D0%B0%D1%85%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0_%D0%9D.%D0%92._%D0%9A%D0%BB%D0%B8%D0%BC%D0%B0%D0%BD%D0%BE%D0%B2%D0%B0_%D0%B7%D0%B0_%D0%BE%D0%B1%D1%80%D0%B0%D0%B1%D0%BE%D1%82%D0%BA%D0%BE%D0%B9_%D0%B4%D0%B5%D1%82%D0%B0%D0%BB%D0%B5%D0%B9_76-%D0%BC%D0%BC_%D1%81%D0%BD%D0%B0%D1%80%D1%8F%D0%B4%D0%BE%D0%B2.jpg"
        }
      },
      {
        title: "What You Were Not Allowed to Say",
        bullets: [
          "**Germany:** listening to a foreign radio station was a crime. The **People's Court** sentenced more than 5,000 people to death. By August 1944 about 7.6 million foreigners worked in Germany, most of them by force.",
          "**Soviet Union:** the government took away private radios. Leaving a war job without permission could mean five to eight years in a camp. When Stalin died in 1953, about 2.5 million people were still in its camps and labor colonies.",
          "**Britain** locked up thousands of people from enemy countries, many of them Jewish refugees. **The United States** forced about 120,000 people of Japanese descent into camps; nearly 70,000 were citizens.",
          "The difference: in Britain and the United States people could still criticize the government and go to court. **Why?** One party ruled Germany and the Soviet Union, and nobody could remove it. British and American leaders had to answer to elected lawmakers and to voters.",
          "Nazi Germany also murdered six million Jewish people. That was not a way of fighting. It is the **Holocaust**, and Topic 7.8 is about it."
        ],
        image: {
          title: "The People's Court, Berlin, 1944",
          caption: "Roland Freisler (center), the head of the People's Court, gives the Nazi salute in the courtroom. An army general and the chief prosecutor stand beside him. German Federal Archives.",
          url: "../assets/images/commons/bundesarchiv-bild-151-39-23-volksgerichtshof-reinecke-freisler-lautz-0279ef.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_151-39-23%2C_Volksgerichtshof%2C_Reinecke%2C_Freisler%2C_Lautz.jpg"
        }
      },
      {
        title: "New Weapons, More Dead",
        bullets: [
          "Bombers could now reach cities far from any battlefield. German raids killed more than 43,000 people in Britain in 1940 and 1941.",
          "**Fire-bombing** used bombs made to start huge fires. In Hamburg in July 1943 about 35,000 to 40,000 people died. In Tokyo, in one night in March 1945, about 100,000 died.",
          "On 6 August 1945 one plane dropped one **atomic bomb** on **Hiroshima**: between 70,000 and 140,000 dead by the end of the year. **Nagasaki** followed three days later, with 40,000 to 70,000.",
          "At least **60 million** people died in the war, and most were civilians.",
          "**What came after:** the United Nations began in October 1945, two countries (the United States and the Soviet Union) were stronger than all the rest, and by 1960 about three dozen new countries in Asia and Africa ruled themselves."
        ],
        image: {
          title: "Hiroshima, 1945",
          caption: "The center of Hiroshima after the bomb, seen from the roof of the Red Cross Hospital. Photograph made for the United States government.",
          url: "../assets/images/commons/atomiceffects-hiroshima-ecb120.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:AtomicEffects-Hiroshima.jpg"
        }
      }
    ]
  },
  map: {
    title: "Map: From Broken Peace to Total War, 1931 to 1945",
    url: "../assets/images/instructional-maps/topic-7-67.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-7-67.svg",
    caption: "BeHistorical reference map. Shaded regions are approximate, and only some of the countries in the war are shown.",
    intro: "The gold countries took land by force in the 1930s. The green countries were fighting Germany by the end of 1941. The dots mark places in the story.",
    prompt: "Read the dates on the map. Which places had already been invaded before Germany invaded Poland in September 1939? Then look at how far apart all the places are. What does the map show about why this is called a world war?"
  },
  first10: {
    title: "First & 10: A Broken Peace and a Total War",
    embedUrl: "first-and-10-topic-7-67-a-broken-peace-and-a-total-war-capture.html",
    note: "Read the First & 10 story, answer the three questions, then return to the lesson path."
  },
  evidenceLab: {
    title: "Evidence Lab: A Broken Peace and a Total War",
    intro: "",
    prompt: "See the Evidence Lab cards.",
    items: []
  },
  primarySource: {
    title: "Primary Source: An Emperor Warns the World, 1936",
    intro: "On 30 June 1936 Emperor Haile Selassie of Ethiopia spoke to the League of Nations in Geneva, Switzerland. Italy had invaded his country in October 1935, and Italian troops had entered his capital, Addis Ababa, in May 1936. The League had limited trade with Italy, but not in oil, and its strongest members were now ready to stop even that. Two weeks after he spoke, the limits ended. He spoke in Amharic, a language of Ethiopia; this is an English translation (published by BlackPast). An ellipsis marks words left out. Some words to know: “aggression” means attacking another country; the “Covenant” is the League's set of rules, which promised that members would protect each other; “impunity” means without being punished; “drenched” means soaked; a “precedent” is an earlier example; “vaporize” means to turn into a fine mist; “collective security” means that all members protect each one; “integrity” here means keeping all of your land.",
    text: "I, Haile Selassie I, Emperor of Ethiopia, am here today to claim that justice which is due to my people, and the assistance promised to it eight months ago ... There is no precedent for a Head of State himself speaking in this assembly. ... Special sprayers were installed on board aircraft so that they could vaporize, over vast areas of territory, a fine, death-dealing rain. ... soldiers, women, children, cattle, rivers, lakes and pastures were drenched continually with this deadly rain. ... It is not merely a question of the settlement of Italian aggression. ... It is collective security: it is the very existence of the League of Nations. ... It is the value of promises made to small States that their integrity and their independence shall be respected and ensured. ... Should it happen that a strong Government finds it may with impunity destroy a weak people, then the hour strikes for that weak people to appeal to the League of Nations to give its judgment in all freedom. God and history will remember your judgment.",
    questions: [
      "Situation: What had already happened to Ethiopia when he gave this speech? Why does that matter for how you read it?",
      "Audience and purpose: Copy one sentence that is about Ethiopia and one that is about every small country in the world. Why did he need both to reach the people in that room?",
      "So what: He was a ruler who had lost his country to Italy. What is this speech strong evidence of? What would you want to check in another source before you relied on it? Then explain what Hitler could have learned from how the League answered."
    ]
  },
  beSurreal: {
    title: "BeSurreal: The Paper Balloon",
    desc: "A school in Japan, winter 1944. There are no lessons today. You and your classmates are building a weapon out of paper.",
    intro: "You are fourteen. A white band is tied around your forehead, and your hands are cold and sticky. All day you paste thin sheets of handmade paper together, layer on layer, with a paste made from a root vegetable you would rather eat. The work is secret, but everyone has guessed. The sheets will become a balloon as wide as a house. It will carry bombs, and the wind is supposed to blow it across the whole Pacific Ocean to America.",
    detail: "This scene imagines one student in a real place and time. From November 1944 Japan launched more than 9,000 of these paper balloons, and thousands of schoolgirls helped to make them. Most did no harm. In May 1945 one of them killed a woman and five children on a picnic in Oregon.",
    prompt: "Write what you would say that night to a younger sister who asks what you did at school. Then step out of the scene and use the words total war: explain how this one classroom shows what total war means, for the people making the weapon and for the people it was sent to."
  },
  beInTheRoom: {
    url: "../beintheroom/unit-7/the-munich-table.html",
    desc: "Step into Munich in September 1938. Hitler wants part of Czechoslovakia. Decide whether Britain and France should give it to him.",
    topicKey: "7.6"
  }
};
