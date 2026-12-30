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
    topic: "Topic 7.9",
    title: "Causation in Global Conflict",
    subtitle: "Two world wars, one railway car: give every cause a job, put it through three tests, and argue which one mattered most",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },
  learningTargets: [
    {
      target: "I can explain the job a cause did in bringing on global conflict: it built the pressure, opened the door, chose war, or made the war bigger.",
      kc: "Unit 7: Learning Objective I",
      theme: "Causation"
    },
    {
      target: "I can compare the causes of the two world wars and say which causes were there both times and which were new.",
      kc: "Unit 7: Learning Objective I",
      theme: "Causation"
    },
    {
      target: "I can argue that one cause of global conflict mattered more than another, and corroborate, qualify or modify my claim with evidence.",
      kc: "Unit 7: Learning Objective I",
      theme: "Causation"
    }
  ],
  successCriteria: [
    {
      criteria: "I can choose one cause of World War I and one cause of World War II, name the job each one did, and use specific evidence to explain how it did that job.",
      kc: "Unit 7: Learning Objective I",
      theme: "Causation"
    },
    {
      criteria: "I can name one cause that was there before both wars and one that was new before the second, and explain why the new one could not have caused the first.",
      kc: "Unit 7: Learning Objective I",
      theme: "Causation"
    },
    {
      criteria: "I can claim that one cause mattered more than another, give evidence that agrees, answer evidence that argues back, and rewrite the claim to fit both.",
      kc: "Unit 7: Learning Objective I",
      theme: "Causation"
    }
  ],
  collegeBoardKeyConcepts: [
    {
      code: "Unit 7: Learning Objective I",
      theme: "Learning Objective",
      text: "Explain the relative significance of the causes of global conflict in the period 1900 to the present.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.1",
      theme: "Unit 7 Review",
      text: "Rapid advances in science and technology altered the understanding of the universe and the natural world and led to advances in communication, transportation, industry, agriculture, and medicine.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2",
      theme: "Unit 7 Review",
      text: "Peoples and states around the world challenged the existing political and social order in varying ways, leading to unprecedented worldwide conflicts.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.I",
      theme: "Unit 7 Review",
      text: "The West dominated the global political order at the beginning of the 20th century, but both land-based and maritime empires gave way to new states by the century's end.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.I.A",
      theme: "Unit 7 Review",
      text: "The older, land-based Ottoman, Russian, and Qing empires collapsed due to a combination of internal and external factors. These changes in Russia eventually led to communist revolution.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.II.D",
      theme: "Unit 7 Review",
      text: "States around the world challenged the existing political and social order, including the Mexican Revolution that arose as a result of political crisis.",
      illustrativeExamples: []
    }
  ],
  lecture: {
    title: "Causation in Global Conflict: The Same Railway Car, Twice",
    intro: "You already know the causes from Topics 7.1 to 7.7. Today you weigh them. For each cause ask what job it did. Then test it: did it help start the first war, or make it bigger? Did it do that in the second? If you take it away, what might have changed?",
    videos: [
      {
        title: "Heimler's History, AP World Topic 7.2: Causes of World War I",
        url: "https://www.youtube.com/watch?v=cLR-bgx-Egs",
        previewImage: "../assets/images/commons/armisticetrain-8067df.jpg",
        prompt: "Review the first war. Write down each cause the video names. Next to each one write its job: built the pressure, opened the door, chose war, or made the war bigger."
      },
      {
        title: "Heimler's History, AP World Topic 7.6: Causes of World War II",
        url: "https://www.youtube.com/watch?v=3WrJcvlc5AM",
        previewImage: "../assets/images/commons/fochs-railway-car-second-time-around-1940-5b5c3d.jpg",
        prompt: "Review the second war with your list beside you. Put a check next to every cause that was there before both wars. Circle the causes that are new."
      }
    ],
    segments: [
      {
        title: "I. One Car, Two Wars",
        bullets: [
          "**11 November 1918**: before dawn, in a railway car in a French forest near Compiègne, Germany's representatives signed the **armistice** that stopped World War I.",
          "**22 June 1940**: after beating France in six weeks, Hitler had the same car pulled out of its museum and made France sign its own defeat inside it.",
          "Why did the world end up back in that car? Every cause did a **job**. It built the pressure, opened the door, chose war, or made the war bigger.",
          "**Relative significance** means how much one cause mattered compared with the others."
        ],
        image: {
          title: "The car in 1918",
          caption: "Marshal Ferdinand Foch of France, front row with a cane, and other Allied officers beside the car after the armistice, 11 November 1918. The car's number, 2419 D, is on its side. Photographer not recorded. Public domain.",
          url: "../assets/images/commons/armisticetrain-8067df.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Armisticetrain.jpg"
        }
      },
      {
        title: "II. The Old Orders Break",
        bullets: [
          "The Qing fell in **1912**. The Russian tsar fell in **1917**, and communists took power that year. The Ottoman Empire was gone by **1922**.",
          "Broken orders **opened doors**. The Ottomans were pushed out of most of the Balkans, and Serbia nearly doubled in size. China's government was weak in the northeast, and officers of Japan's army invaded Manchuria there in **1931**.",
          "They did not always bring a world war. **Mexico's revolution**, from a political crisis in 1910, cost hundreds of thousands of lives and never became one.",
          "The arrow runs both ways: World War I finished off the Russian and Ottoman empires."
        ],
        image: {
          title: "The Balkans after the Ottomans lost them",
          caption: "Les Balkans, a Belgian wall map of about 1914, in French. The Ottoman Empire (Turquie) keeps only a small corner of Europe, on the right. Serbia (Serbie) is the brown shape in the center. Public domain.",
          url: "../assets/images/commons/pre-world-war-i-map-of-the-balkan-peninsula-showing-the-borders-after-826663.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Pre-World_War_I_map_of_the_Balkan_peninsula_showing_the_borders_after_the_treaty_of_Treaty_of_Bucharest_in_1913.jpg"
        }
      },
      {
        title: "III. The First War",
        bullets: [
          "**Built the pressure**: competition for empire (Morocco, 1905 and 1911), nationalism, and alliances.",
          "**Chose war**: after the murder in Sarajevo on 28 June 1914, leaders in several capitals made choices. Germany promised to stand by Austria-Hungary. Austria-Hungary attacked Serbia.",
          "**Made it bigger**: in under six weeks the promises and partnerships pulled in the great powers, and their empires sent soldiers from India and Africa.",
          "Historians still argue about how to share the blame."
        ],
        image: {
          title: "Der Stänker (The Troublemaker), 1914",
          caption: "A cartoon by Willibald Krain in the Berlin magazine Kladderadatsch, 9 August 1914. A small troublemaker, Serbia, starts a fight at a tavern table, and soon everyone joins in. It was drawn for German readers in the first week of the war, and it takes a side. Public domain.",
          url: "../assets/images/commons/kladderadatsch-1914-der-stanker-e4941e.png",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Kladderadatsch_1914_Der_St%C3%A4nker.png"
        }
      },
      {
        title: "IV. The Second War",
        bullets: [
          "**Still there**: competition for empire (Manchuria 1931, Ethiopia 1935, Hitler's aim of land in the east) and nationalism, now more extreme.",
          "**New, and it opened the door**: a weak peace that many Germans hated and that Britain and France did not use force to defend in 1936, and the Great Depression, with about six million Germans out of work by 1932.",
          "**Chose war**: extremist governments planned to take land by force. Germany invaded Poland on 1 September 1939. **Made it bigger**: Britain and France had promised to defend Poland.",
          "The College Board says **\"especially\"** when it gets to these governments. That one word gives them extra weight, for World War II."
        ],
        image: {
          title: "Berlin, 4 May 1932",
          caption: "A crowd outside an employment office in Berlin during the Great Depression. The German archive that keeps this photograph says the crowd gathered because payments to people out of work were delayed. Photographer: Seiler. German Federal Archives.",
          url: "../assets/images/commons/bundesarchiv-bild-146-1976-033-23-unruhen-vor-dem-arbeitsamt-nordost-i-a7c577.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_146-1976-033-23%2C_Unruhen_vor_dem_Arbeitsamt_Nordost_in_Berlin.jpg"
        }
      },
      {
        title: "V. Science: Bread and Bombs",
        bullets: [
          "The same years brought radio across oceans, flight across the Atlantic, and **penicillin**, which was saving wounded soldiers by 1944.",
          "**Ammonia** made with nitrogen from the air makes fertilizer, and today that fertilizer helps feed about half the people on Earth. Ammonia also makes explosives, and it helped Germany keep making shells in World War I.",
          "Scientists in Berlin split the uranium atom in December 1938. Less than seven years later one bomb destroyed most of Hiroshima.",
          "Science did not pick the enemies. It **made the wars bigger and deadlier**."
        ],
        image: {
          title: "A machine for making ammonia",
          caption: "An ammonia reactor being put together at the BASF company's works at Oppau, Germany, where factory production began in 1913. Find the worker standing at the bottom. BASF Corporate History. CC BY-SA 3.0.",
          url: "../assets/images/commons/ammoniak-reaktor-1913-oppau-retuschiert-060be9.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Ammoniak-Reaktor_1913_Oppau_(retuschiert).jpg"
        }
      },
      {
        title: "VI and VII. Weigh It, Then Argue It",
        bullets: [
          "**Three tests**: First war? Second war? Take it away? The last one never has a certain answer, so write \"might\" or \"probably.\"",
          "The causes worked on each other. The first war broke old empires and left an angry peace, and Hitler used that anger.",
          "**Corroborate** a claim with more evidence that agrees. **Qualify** it with evidence that argues back. **Modify** it so that it fits both.",
          "In 1945 two allies, the United States and the Soviet Union, were the strongest countries in the world. Which of these causes would still be there?"
        ],
        image: {
          title: "The same car, June 1940",
          caption: "German soldiers with the armistice car after it was taken from its museum, June 1940. This is a photograph of a printed page. Photographer not named, German armed forces. Public domain.",
          url: "../assets/images/commons/fochs-railway-car-second-time-around-1940-5b5c3d.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Fochs_Railway_Car_Second_Time_Around_1940.jpg"
        }
      }
    ]
  },
  map: {
    title: "Map: Where the Causes Were",
    url: "../assets/images/instructional-maps/topic-7-9.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-7-9.svg",
    caption: "A BeHistorical instructional map: places where the causes of the two world wars can be seen, and one revolution that never became a world war. Shaded regions are approximate, not borders.",
    intro: "Green marks trouble before the first war. Purple marks invasions of the 1930s; the last of them, in Poland, is where the war in Europe began. Tan marks Mexico, where a revolution never became a world war. One dot marks the railway car, which belongs to both wars.",
    prompt: "Choose one green place and one purple place. For each one, say which cause you can see there. Then look at the whole map. How many of the colored places are outside Europe? What does that tell you about the word \"global\" in this topic's title?",
    notes: [
      "**Green, before the first war**: Morocco, where Germany challenged France in 1905 and 1911, and the Balkans, where the Ottomans lost nearly all their land in Europe in 1912 and 1913.",
      "**Purple, invasions of the 1930s**: Manchuria (1931), Ethiopia (1935) and Poland (1939). The invasion of Poland began the war in Europe.",
      "**Tan**: Mexico, 1910 to 1920. The United States sent in troops more than once, but it never became a world war.",
      "**The dot**: Compiègne, in France, where the same railway car was used in 1918 and in 1940."
    ]
  },
  deepReading: {
    title: "The Car in the Clearing",
    desc: "A longer companion to the First & 10. Meet a revolution that never became a world war, see what the promises of 1914 did, look at the election that made the Nazis the largest party, follow one invention from the bakery to the shell factory, and listen to historians disagree about who and what to blame. Optional, for students who want to know more.",
    url: "deep-reading-topic-7-9-causation-global-conflict.html"
  },
  first10: {
    title: "First & 10: The Same Railway Car, Twice",
    note: "Read the First & 10, answer the three questions and rate your confidence, then return to the 7.9 lesson path."
  },
  images: [],
  evidenceLab: {
    title: "Evidence Lab: Build and Test a Claim",
    task: "Choose at least two cards that show different causes. Name a detail in each.",
    prompt: "My claim is... One card shows... The other card shows... What these cards cannot show is..."
  },
  primarySource: {
    title: "Primary Source: A Cause Hidden in Plain Sight, 1915",
    intro: "W. E. B. Du Bois was an American historian and a leader in the fight for the rights of Black Americans. In May 1915, nine months into World War I, he published an article called \"The African Roots of War\" in a magazine, the Atlantic Monthly. Many writers explained the war by looking only at Europe, and above all at the Balkans. These lines are quoted word for word; an ellipsis marks words left out. Some words to know: a \"prime cause\" is a main cause; \"Dark Continent\" was a name many writers then used for Africa; a \"magazine\" here is a room full of gunpowder; a \"conflagration\" is a huge fire; \"averted\" means stopped just in time; \"mere habit\" means only habit. Fashoda, in what is now South Sudan, and Agadir, in Morocco, were places where European powers nearly fought over African land, in 1898 and 1911.",
    text: "Yet in a very real sense Africa is a prime cause of this terrible overturning of civilization which we have lived to see; and these words seek to show how in the Dark Continent are hidden the roots, not simply of war to-day but of the menace of wars to-morrow. ...<br><br>From Fashoda to Agadir, repeatedly the spark has been applied to the European magazine and a general conflagration narrowly averted. We speak of the Balkans as the storm-centre of Europe and the cause of war, but this is mere habit. The Balkans are convenient for occasions, but the ownership of materials and men in the darker world is the real prize that is setting the nations of Europe at each other's throats to-day.",
    questions: [
      "Which place does Du Bois say people blame for the war only out of \"habit\"? What does he say is a deeper cause than the trouble there? Copy one phrase that shows him ranking one above the other.",
      "He uses the idea of a fire, as this lesson does: a spark, a room full of gunpowder, a huge fire. Where is the room full of gunpowder, and what were the sparks? Then look at \"the real prize.\" Which job does he give the fight over land and workers: built the pressure, opened the door, chose war, or made the war bigger?",
      "Now test him. Give one piece of evidence from this unit that corroborates (agrees with) his claim, and one that argues back. Why might a Black American writer in 1915 notice a cause that other writers missed?"
    ]
  },
  beSurreal: {
    title: "BeSurreal: The Day War Was Given Up",
    desc: "Paris, 27 August 1928.",
    intro: "Imagine you are in the room. Men in dark suits come forward one at a time and sign the same page with a gold pen. They speak for fifteen governments. The page says that they \"condemn recourse to war for the solution of international controversies, and renounce it, as an instrument of national policy in their relations with one another.\" In plain words, they promise each other to give up war as a way to get what they want. Germany's foreign minister signs. So do the men who speak for Italy and Japan.",
    detail: "The scene is imagined, but the pact is real. In time, most of the independent countries in the world joined it. Its opening lines said that a country that used war to get what it wanted should lose the benefits of the pact. It did not say who would stop that country, or how. Three years later Japan's army invaded Manchuria. In 1935 Italy invaded Ethiopia. In 1937 Japan's leaders began a full war against China. In 1939 Germany invaded Poland. The pact was never canceled.",
    prompt: "Was the pact of 1928 worth signing? Answer with the word \"because.\" Then use it to test one cause from today: Germany, Italy and Japan all promised to give up war, and all three started wars anyway. Does that make their leaders' choice a bigger cause, or a smaller one? Why?"
  }
};
