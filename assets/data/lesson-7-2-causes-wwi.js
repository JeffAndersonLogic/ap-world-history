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
    topic: "Topic 7.2",
    title: "Causes of World War I",
    subtitle: "How imperialist competition, territorial and regional conflicts, a flawed alliance system, and intense nationalism escalated one assassination into global war",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },

  learningTargets: [
    {
      target: "I can explain how imperialist expansion and competition for resources increased tensions among European powers.",
      kc: "KC-6.2.IV.B.i",
      theme: "Governance"
    },
    {
      target: "I can explain how territorial and regional conflicts combined with a flawed alliance system to escalate a regional crisis into a global war.",
      kc: "KC-6.2.IV.B.i",
      theme: "Governance"
    },
    {
      target: "I can explain how intense nationalism contributed to the outbreak of World War I.",
      kc: "KC-6.2.IV.B.i",
      theme: "Governance"
    }
  ],

  successCriteria: [
    {
      criteria: "I can use specific evidence, such as the claiming of Africa, the Moroccan crises of 1905 and 1911, and the naval race between Britain and Germany, to explain how competition for colonies, resources and markets made the great powers rivals.",
      kc: "KC-6.2.IV.B.i",
      theme: "Governance"
    },
    {
      criteria: "I can explain, step by step, how the Balkan quarrels, the murder of Archduke Franz Ferdinand and the alliance commitments of the Triple Alliance and the Triple Entente turned a regional conflict into a global war, naming the decisions leaders made along the way.",
      kc: "KC-6.2.IV.B.i",
      theme: "Governance"
    },
    {
      criteria: "I can explain how intense nationalism, South Slav nationalism in the Balkans, Austria-Hungary's fear for its survival and the great powers' pride, made war more likely and harder to stop.",
      kc: "KC-6.2.IV.B.i",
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
      code: "Unit 7: Learning Objective B",
      theme: "Learning Objective",
      text: "Explain the causes and consequences of World War I.",
      illustrativeExamples: []
    },
    {
      code: "KC-6.2.IV.B.i",
      theme: "Governance",
      text: "The causes of World War I included imperialist expansion and competition for resources. In addition, territorial and regional conflicts combined with a flawed alliance system and intense nationalism to escalate the tensions into global conflict.",
      illustrativeExamples: []
    }
  ],

  lecture: {
    title: "Causes of World War I: One Murder, a World War",
    intro: "Use these cards to answer the question that drives this topic: why did one murder in Sarajevo become a world war? The College Board's answer has two parts. Competing for empire built the tension between the great powers. Then quarrels over land, a web of promises and fierce national pride escalated it, until a quarrel in the Balkans became a war of empires around the world.",
    videos: [
      {
        title: "Heimler's History: AP World Topic 7.2",
        url: "https://www.youtube.com/results?search_query=Heimler+AP+World+7.2+Causes+of+World+War+I",
        previewImage: "../assets/images/commons/map-europe-alliances-1914-en-45b938.svg",
        prompt: "Watch for the two parts of the answer: where the tension between the great powers came from, and what escalated it in 1914."
      }
    ],
    segments: [
      {
        title: "One Murder, a World War",
        bullets: [
          "On **28 June 1914** Gavrilo Princip, a nineteen-year-old Bosnian Serb, shot **Archduke Franz Ferdinand**, the man next in line to rule Austria-Hungary, and his wife **Sophie** in Sarajevo.",
          "Just over five weeks later every great power in Europe but Italy was at war. By November the war had reached Africa, the Middle East and the Pacific.",
          "The College Board's answer has two parts: **tension** (the great powers were empires, competing all over the world) and **escalation** (quarrels over land, a web of promises and fierce national pride turned the tension into a general war)."
        ],
        image: {
          title: "The murder at Sarajevo, as an Italian weekly drew it",
          caption: "Achille Beltrame's front page for La Domenica del Corriere, dated 5 to 12 July 1914. The artist imagined the scene; it is not a photograph.",
          url: "../assets/images/commons/dc-1914-27-d-sarajevo-ba0790.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:DC-1914-27-d-Sarajevo.jpg"
        }
      },
      {
        title: "Tension: Competing for Empire",
        bullets: [
          "By 1914 seven European states had claimed almost all of Africa. There was little left to take without **taking it from a rival**.",
          "The powers wanted **land, raw materials and markets**. **Germany**, united only in 1871, came late and wanted its share. Twice it challenged France over **Morocco**: in 1905, and in 1911, when a German gunboat anchored at **Agadir**. Britain backed France both times, and both crises ended without war.",
          "At sea, Germany built a battle fleet. Britain, which depended on its navy to hold its empire, launched **HMS Dreadnought** (1906) and raced to build more great battleships. Britain stayed ahead, but it now saw Germany as its main rival."
        ],
        image: {
          title: "The Rhodes Colossus",
          caption: "Edward Linley Sambourne's cartoon for the British magazine Punch, 1892: Cecil Rhodes astride Africa. From Unit 6, a reminder of what the great powers were competing for.",
          url: "../assets/images/commons/punch-rhodes-colossus-8330fa.png",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Punch_Rhodes_Colossus.png"
        }
      },
      {
        title: "Escalation 1: Quarrels Over Land",
        bullets: [
          "France had lost **Alsace** and part of **Lorraine** to Germany in 1871 and wanted them back.",
          "The hottest quarrel was in the **Balkans**, where the Ottoman Empire was retreating (Topic 7.1). **Austria-Hungary** annexed **Bosnia** in 1908. Serbia, which wanted Bosnia's South Slavs, was furious, and in 1909 Russia, Serbia's protector, had to back down.",
          "In the **Balkan Wars** of 1912 and 1913, Serbia and its neighbors took almost all of the Ottomans' land in Europe, and **Serbia nearly doubled in size**. Austria-Hungary, an empire of many peoples, saw a bigger Serbia as a danger to its survival. Russia did not want to back down a second time."
        ],
        image: {
          title: "The Balkans after the Balkan Wars",
          caption: "Les Balkans, a Belgian wall map of about 1914 showing the borders set by the Treaty of Bucharest in 1913. Serbie is Serbia; Turquie is the Ottoman Empire.",
          url: "../assets/images/commons/pre-world-war-i-map-of-the-balkan-peninsula-showing-the-borders-after-826663.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Pre-World_War_I_map_of_the_Balkan_peninsula_showing_the_borders_after_the_treaty_of_Treaty_of_Bucharest_in_1913.jpg"
        }
      },
      {
        title: "Escalation 2: A Web of Promises",
        bullets: [
          "**Germany and Austria-Hungary** were allies from 1879, and Italy joined them in 1882: the **Triple Alliance**. **France and Russia** became allies in 1894, and **Britain** settled its quarrels with France (1904) and Russia (1907): the **Triple Entente**.",
          "The alliances were meant to scare rivals away from war. Their flaws: they tied every local quarrel to the whole of Europe; some promises were secret; and Britain had promised neither France nor Russia that it would fight, so Germany could hope Britain would stay out.",
          "The war plans ran on timetables. If Germany had to fight Russia, its plan was to beat **France first**, by marching through neutral **Belgium**, before Russia's huge army was ready."
        ],
        image: {
          title: "European alliances, 1914",
          caption: "A modern historical map of the two groups in 1914, drawn for Wikimedia Commons; not a document from the period.",
          url: "../assets/images/commons/map-europe-alliances-1914-en-45b938.svg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Map_Europe_alliances_1914-en.svg"
        }
      },
      {
        title: "Escalation 3: Pride in the Nation",
        bullets: [
          "In the Balkans, nationalism meant peoples who wanted a nation of their own. Princip belonged to **Young Bosnia**, students who wanted Bosnia's South Slavs out of Austria-Hungary and united with Serbia and the other South Slavs. Members of a secret Serbian society, the **Black Hand**, including a Serbian army officer, gave them pistols and bombs.",
          "To the rulers of **Austria-Hungary**, that same nationalism threatened to break their empire apart.",
          "In the great powers, nationalism meant pride, newspapers that sneered at rival nations, and leaders who believed that **backing down** would cost them their standing."
        ],
        image: {
          title: "Der Stänker (The Troublemaker)",
          caption: "Willibald Krain's caricature for the Berlin satirical weekly Kladderadatsch, 9 August 1914: a small troublemaker starts a tavern brawl, Austria is stabbed, the Russian turns out the light, and everyone joins in. Drawn for German readers in the first week of the war, it takes a side.",
          url: "../assets/images/commons/kladderadatsch-1914-der-stanker-e4941e.png",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Kladderadatsch_1914_Der_St%C3%A4nker.png"
        }
      },
      {
        title: "Five Weeks: The Escalation, Step by Step",
        bullets: [
          "**5 and 6 July:** Germany promises to stand by Austria-Hungary and leaves the decision about Serbia to Vienna: the **Blank Check**.",
          "**23 July:** Austria-Hungary sends Serbia an **ultimatum** with 48 hours to answer; its leaders expected it to be refused. **25 July:** Serbia's reply accepts some demands, many with conditions, and refuses one outright. **28 July:** Austria-Hungary declares war on Serbia.",
          "**30 July:** Russia orders its whole army to **mobilize**. **1 August:** Germany declares war on Russia, and France mobilizes. **3 August:** Germany declares war on France. **4 August:** German armies cross into **Belgium**, and Britain declares war.",
          "**Italy**, Germany's ally, declared itself neutral. The alliances did not decide alone: at every step a leader made a choice, but the promises and the war plans made each choice harder to stop."
        ],
        image: {
          title: "France orders general mobilization",
          caption: "The French general mobilization poster of 1 August 1914, printed in advance and dated by hand for Sunday, 2 August.",
          url: "../assets/images/commons/ordre-de-mobilisation-generale-affiche-imprimerie-nationale-1er-aout-1-ed58c5.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Ordre_de_mobilisation_g%C3%A9n%C3%A9rale._Affiche._Imprimerie_nationale._%281er_ao%C3%BBt_1914%29._%2812085204525%29.jpg"
        }
      },
      {
        title: "Into Global Conflict",
        bullets: [
          "Because the great powers were **empires**, a European war was a world war almost at once. When Britain declared war, **India, Canada, Australia, New Zealand and South Africa** were at war too, which Britain spoke for.",
          "Fighting began in German **Togoland** in West Africa in August. **Japan**, Britain's ally, declared war on Germany on 23 August and took its base in China and its islands in the north Pacific; Australia and New Zealand took Germany's other Pacific colonies. The **Ottoman Empire**, Germany's secret ally since 2 August, entered the war at the end of October.",
          "Competing for empire built the tension; now the empires carried the war around the world. What the war left is told in other topics: the fall of the Russian and Ottoman empires in Topic 7.1, and the fighting, the peace and its debts in Topics 7.3 to 7.6."
        ],
        image: {
          title: "Empires and colonies of the world, 1898",
          caption: "A modern map of the world's empires in 1898, sixteen years before the war. Several borders changed by 1914: France took Morocco, Italy took Libya, and Britain conquered the Boer republics, which became part of British South Africa.",
          url: "../assets/images/commons/world-1898-empires-colonies-territory-8ea39f.png",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:World_1898_empires_colonies_territory.png"
        }
      }
    ]
  },

  map: {
    title: "Map: The European Alliance System, 1914",
    url: "../assets/images/commons/map-europe-alliances-1914-en-45b938.svg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Map_Europe_alliances_1914-en.svg",
    caption: "A modern historical map of Europe in 1914: the Triple Alliance, the Triple Entente, and Serbia and Montenegro marked as Slavic allies of Russia; the other countries are left uncolored, with the Balkans between Austria-Hungary, Russia and the Ottoman Empire.",
    intro: "Use the map to see how a quarrel in one corner of Europe could reach every great power: two groups of allies faced each other across the continent, and the Balkans sat where Austria-Hungary and Russia both had stakes.",
    prompt: "Find Serbia, Austria-Hungary, Russia, Germany, France, and Britain (labeled United Kingdom) on the map. Using the alliance blocs shown, trace how a war between Austria-Hungary and Serbia could pull in every great power in Europe.",
    notes: [
      "The **Triple Alliance** bound Germany, Austria-Hungary and Italy; the **Triple Entente** linked France, Russia and Britain.",
      "The **Balkans** sat between Austria-Hungary, Russia and the shrinking Ottoman Empire: small new states with big neighbors.",
      "**Germany** sits between France and Russia. Its plan for a war with Russia was to beat France first, through **Belgium** (the small unlabeled country between France and Germany, just south of the Netherlands), which is what brought **Britain** in.",
      "The alliances were meant to prevent war by scaring rivals off. Their flaw was that they tied any war to all of Europe, and in 1914 one ally, **Italy**, stayed out."
    ]
  },

  deepReading: {
    title: "The Month There Was No Time",
    desc: "A textbook-depth companion that treats the causes as conditions rather than a full explanation, then shows why four earlier crises were settled without war and what was different in July <span class=\"num\">1914</span>. Explains mobilization timetables and Germany's war plan as the reason a Balkan quarrel reached Belgium. Optional, for students who want to go further after class.",
    url: "deep-reading-topic-7-2-causes-wwi.html"
  },

  first10: {
    title: "First & 10: One Murder, a World War",
    note: "Read the First & 10, answer the three questions and rate your confidence, then return to the 7.2 lesson path."
  },

  // The Evidence Lab pool lives in lesson-7-2-renderer-config.js (lesson.images),
  // and only there; see docs/claude/module-07-evidence-lab.md.
  images: [],

  evidenceLab: {
    title: "Evidence Lab: Build and Test a Claim",
    task: "The cards and the task are set in the renderer config.",
    prompt: "Build a causal explanation of the First World War."
  },

  primarySource: {
    title: "Primary Source: The \u201cBlank Check\u201d Telegram (6 July 1914)",
    intro: "A week after the murder in Sarajevo, Austria-Hungary's ambassador brought Kaiser Wilhelm II a letter from Emperor Franz Joseph asking whether Germany would back Austria-Hungary against Serbia. The Kaiser answered yes on 5 July. The next day the German chancellor, Theobald von Bethmann Hollweg, sent it in this telegram to Germany's ambassador in Vienna. Historians call the promise the \u201cBlank Check.\u201d \u201cPanslavic agitation\u201d means campaigns to unite the Slavic peoples, such as Serbs and Russians. The lines below are quoted word for word from the English translation in Outbreak of the World War: German Documents Collected by Karl Kautsky (Carnegie Endowment for International Peace, 1924), No. 15; an ellipsis marks words left out.",
    text: "The Austro-Hungarian Ambassador yesterday delivered to the Emperor a confidential personal letter from the Emperor Franz Joseph, which depicts the present situation from the Austro-Hungarian point of view, and describes the measures which Vienna has in view. ... In the meantime His Majesty desires to say that he is not blind to the danger which threatens Austria-Hungary and thus the Triple Alliance as a result of the Russian and Serbian Panslavic agitation. ... Finally, as far as concerns Serbia, His Majesty, of course, can not interfere in the dispute now going on between Austria-Hungary and that country, as it is a matter not within his competence. The Emperor Franz Joseph may, however, rest assured that His Majesty will faithfully stand by Austria-Hungary, as is required by the obligations of his alliance and of his ancient friendship.",
    questions: [
      "What does Germany promise Austria-Hungary in this telegram, and what does it say it will not do about Serbia?",
      "Use this source to explain how the alliance system helped escalate the crisis of July 1914. What did this promise make easier for Austria-Hungary to do next?",
      "This was a confidential telegram from one German official to another, not a public speech. How does that shape what we can use it to show?"
    ]
  }
};
