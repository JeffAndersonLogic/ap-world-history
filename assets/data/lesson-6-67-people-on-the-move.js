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

// Combined lesson: Topics 6.6 and 6.7 on one page, closing with 6.8
// (docs/claude/combined-lessons.md). meta.topic is the internal id; students see
// "Topics 6.6 and 6.7, with 6.8", which the renderer derives from
// scripts/lib/combined-lessons.js. Story: docs/TOPIC-6-67-STORY-DRAFT.md. The
// original 6.6, 6.7 and 6.8 pages are untouched.
window.BEHISTORICAL_LESSON = {
  meta: {
    course: "AP WORLD HISTORY",
    unit: "Unit 6: Consequences of Industrialization",
    topic: "Topic 6.67",
    title: "People on the Move, and What Mattered Most",
    subtitle: "People moved when they had a reason to leave, a way to go, and work at the other end. Both ends changed. How much did it matter? Weigh it.",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },
  learningTargets: [
    {
      target: "I can explain what pushed people to leave home between 1750 and 1900, how steamships and railways changed where they went and whether they came back, and who chose to go and who did not.",
      kc: "KC-5.4.I; KC-5.4.I.B; KC-5.4.II.A; KC-5.4.II.B",
      theme: "Humans and the Environments; Economic Systems"
    },
    {
      target: "I can explain how migration changed the places people left and the places they reached: new roles for women, ethnic enclaves, prejudice, and laws that tried to keep migrants out.",
      kc: "KC-5.4.III.A; KC-5.4.III.B; KC-5.4.III.C",
      theme: "Social Interactions and Organization"
    },
    {
      target: "I can use a yardstick (how many, how long, how deep) to argue how much migration mattered compared with another effect of imperialism, and change my claim when evidence argues back.",
      kc: "KC-5.1; KC-5.2; KC-5.3; KC-5.4",
      theme: "Humans and the Environments; Economic Systems; Social Interactions and Organization"
    }
  ],
  successCriteria: [
    {
      criteria: "I can explain the push from Ireland and from one other place, say how steam and rails changed where people went and whether they came back, and give one group that chose to go and two that were not fully free.",
      kc: "KC-5.4.I; KC-5.4.I.B; KC-5.4.II.A; KC-5.4.II.B",
      theme: "Humans and the Environments; Economic Systems"
    },
    {
      criteria: "I can name one new role a woman took on at home and one thing that stayed the same, describe one enclave (the need it met and the culture it carried), and give one example of prejudice and one law.",
      kc: "KC-5.4.III.A; KC-5.4.III.B; KC-5.4.III.C",
      theme: "Social Interactions and Organization"
    },
    {
      criteria: "I can rank migration against one other effect with a named yardstick, support both with evidence, and rewrite my claim to fit a piece of evidence that argues against it.",
      kc: "KC-5.1; KC-5.2; KC-5.3; KC-5.4",
      theme: "Humans and the Environments; Economic Systems; Social Interactions and Organization"
    }
  ],
  collegeBoardKeyConcepts: [
    {
      code: "Unit 6: Learning Objective F",
      theme: "Learning Objective",
      text: "Explain how various environmental factors contributed to the development of varied patterns of migration from 1750 to 1900.",
      illustrativeExamples: []
    },
    {
      code: "Unit 6: Learning Objective G",
      theme: "Learning Objective",
      text: "Explain how various economic factors contributed to the development of varied patterns of migration from 1750 to 1900.",
      illustrativeExamples: []
    },
    {
      code: "KC-5.4.I",
      theme: "Humans and the Environment",
      text: "Migration in many cases was influenced by changes in demographics in both industrialized and unindustrialized societies that presented challenges to existing patterns of living.",
      illustrativeExamples: []
    },
    {
      code: "KC-5.4.I.B",
      theme: "Humans and the Environment",
      text: "Because of the nature of new modes of transportation, both internal and external migrants increasingly relocated to cities. This pattern contributed to the significant global urbanization of the 19th century. The new methods of transportation also allowed for many migrants to return, periodically or permanently, to their home societies.",
      illustrativeExamples: [
        "Japanese agricultural workers in the Pacific",
        "Lebanese merchants in the Americas",
        "Italian industrial workers in Argentina"
      ]
    },
    {
      code: "KC-5.4.II.A",
      theme: "Economic Systems",
      text: "Many individuals chose freely to relocate, often in search of work.",
      illustrativeExamples: [
        "Irish to the United States",
        "British engineers and geologists to South Asia and Africa"
      ]
    },
    {
      code: "KC-5.4.II.B",
      theme: "Economic Systems",
      text: "The new global capitalist economy continued to rely on coerced and semicoerced labor migration, including enslavement Chinese and Indian indentured servitude, and convict labor.",
      illustrativeExamples: []
    },
    {
      code: "Unit 6: Learning Objective H",
      theme: "Learning Objective",
      text: "Explain how and why new patterns of migration affected society from 1750 to 1900.",
      illustrativeExamples: []
    },
    {
      code: "KC-5.4.III.A",
      theme: "Social Interactions and Organization",
      text: "Migrants tended to be male, leaving women to take on new roles in the home society that had been formerly occupied by men.",
      illustrativeExamples: []
    },
    {
      code: "KC-5.4.III.B",
      theme: "Social Interactions and Organization",
      text: "Migrants often created ethnic enclaves in different parts of the world that helped transplant their culture into new environments.",
      illustrativeExamples: [
        "Chinese in Southeast Asia, the Caribbean, South America, and North America",
        "Indians in East and Southern Africa, the Caribbean, and Southeast Asia",
        "Irish in North America",
        "Italians in North and South America"
      ]
    },
    {
      code: "KC-5.4.III.C",
      theme: "Social Interactions and Organization",
      text: "Receiving societies did not always embrace immigrants, as seen in the various degrees of ethnic and racial prejudice and the ways states attempted to regulate the increased flow of people across their borders.",
      illustrativeExamples: [
        "Chinese Exclusion Act",
        "White Australia policy"
      ]
    },
    {
      code: "Unit 6: Learning Objective I",
      theme: "Learning Objective",
      text: "Explain the relative significance of the effects of imperialism from 1750 to 1900.",
      illustrativeExamples: []
    },
    {
      code: "KC-5.1",
      theme: "Unit 6 Synthesis",
      text: "The development of industrial capitalism led to increased standards of living for some, and to continued improvement in manufacturing methods that increased the availability, affordability, and variety of consumer goods.",
      illustrativeExamples: []
    },
    {
      code: "KC-5.2",
      theme: "Unit 6 Synthesis",
      text: "As states industrialized, they also expanded existing overseas empires and established new colonies and transoceanic relationships.",
      illustrativeExamples: []
    },
    {
      code: "KC-5.3",
      theme: "Unit 6 Synthesis",
      text: "The 18th century marked the beginning of an intense period of revolution and rebellion against existing governments, leading to the establishment of new nation-states around the world.",
      illustrativeExamples: []
    },
    {
      code: "KC-5.4",
      theme: "Unit 6 Synthesis",
      text: "As a result of the emergence of transoceanic empires and a global capitalist economy, migration patterns changed dramatically, and the numbers of migrants increased significantly.",
      illustrativeExamples: []
    }
  ],
  lecture: {
    title: "People on the Move, and What Mattered Most",
    intro: "The first six cards follow the migrants. For every migration, ask four questions: Why did they leave? How did they go? Who decided? What changed? The last two cards set migration beside the other effects of imperialism, so you can judge how much it mattered.",
    videos: [
      {
        title: "Heimler's History: AP World Topic 6.6, Causes of Migration (search)",
        url: "https://www.youtube.com/results?search_query=Heimler+AP+World+6.6+causes+of+migration",
        prompt: "Listen for one push factor and one pull factor. Then listen for one group that did not choose to go: who decided for them?"
      },
      {
        title: "Heimler's History: AP World Topic 6.7, Effects of Migration (search)",
        url: "https://www.youtube.com/results?search_query=Heimler+AP+World+6.7+effects+of+migration",
        prompt: "Listen for one effect in the place migrants left and one effect in the place they reached. Then listen for one way a receiving society tried to keep migrants out."
      },
      {
        title: "Heimler's History: AP World Topic 6.8, Causation in the Imperial Age (search)",
        url: "https://www.youtube.com/results?search_query=Heimler+AP+World+6.8+causation+in+the+imperial+age",
        prompt: "Listen for the effects of imperialism the video names. Which one does it treat as most significant, and what yardstick does it use, even if it never says the word?"
      }
    ],
    segments: [
      {
        title: "A Reason to Leave",
        bullets: [
          "**Three streams:** from 1846 to 1940, a historian counted three great streams of migration, each of roughly fifty million journeys: from Europe to the Americas; from India and southern China to Southeast Asia and the Indian Ocean; and from northern China, Russia, Korea and Japan into Manchuria, Siberia and Central Asia. The two Asian streams grew most after 1900.",
          "**Too many people, too little land:** Europe had about 190 million people in 1800 and over 400 million by 1900. Family land was split until a piece could not feed a family. This happened in countries **with** many factories, such as Britain and Germany, and in countries **with few**, such as China.",
          "**Then a crisis:** the **potato blight** struck Ireland in 1845. By 1852 about a million people had died and more than a million had left. In Mount Lebanon the price of silk fell in the 1890s; in rural Japan crop prices fell and land taxes were heavy in the 1880s."
        ],
        image: {
          title: "",
          url: "",
          sourceUrl: "",
          caption: "BeHistorical topic artwork, not a historical picture."
        }
      },
      {
        title: "A Way to Go, and a Way Back",
        bullets: [
          "**Faster:** from Liverpool to New York took an emigrant about 40 days in the 1850s, under sail, and about 14 by the late 1860s, by **steamship**. The fare did not get cheaper, but the trip got much shorter.",
          "**To cities:** ships and railways ran to cities, so migrants from abroad and from farms nearby went there. Buenos Aires grew from about 180,000 people in 1869 to well over 600,000 in 1895. When a growing share of people live in towns and cities, that is **urbanization**.",
          "**And back:** many Italians came home from Argentina, and some crossed every year for the harvest. Many Lebanese merchants and Japanese farm workers went home too. This is **return migration**."
        ],
        image: {
          title: "",
          url: "",
          sourceUrl: "",
          caption: "BeHistorical topic artwork, not a historical picture."
        }
      },
      {
        title: "Many Chose",
        bullets: [
          "**Often for work:** Irish men worked on docks and railways in the United States, and Irish women as servants. Italians built and farmed in Argentina. British engineers went to India to build railways.",
          "**California:** most Chinese who went there in these years chose to go, many on borrowed money they had to pay back from their wages.",
          "**A pull factor** is a reason to go to one place in particular. For most of these migrants it was a job, and often a relative who had gone first and sent the money for the ticket."
        ],
        image: {
          title: "",
          url: "",
          sourceUrl: "",
          caption: "BeHistorical topic artwork, not a historical picture."
        }
      },
      {
        title: "Many Did Not",
        bullets: [
          "**Enslaved:** the College Board says the new world economy **continued** to rely on coerced labor. About 2.8 million more enslaved Africans were landed in the Americas after Britain banned its slave trade (1807) and the United States banned bringing enslaved people in from abroad (1808), most in Brazil and Cuba.",
          "**Under a contract:** where Britain had ended slavery, planters turned to **indentured servitude**. More than a million Indians went overseas between 1834 and 1917, usually for five years. A worker who left the plantation could be fined or jailed, and the written contract offered to workers going to Fiji did not say so. About 125,000 Chinese reached Cuba and about 100,000 reached Peru on eight-year contracts, and many had been tricked or kidnapped.",
          "**Sentenced:** Britain shipped more than 162,000 **convicts** to Australia from 1788 to 1868."
        ],
        image: {
          title: "Indian workers in Trinidad, photographed by Félix Morin, late 1800s",
          url: "../assets/images/commons/felix-morin-coolies-trinidad-3099109878-cc6a73.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Felix_Morin_-_Coolies,Trinidad_3099109878.jpg",
          caption: "Photograph by Félix Morin, a photographer working in Trinidad in the late 1800s: men, women and children standing and sitting in front of a rock face. The photographer titled it with \"coolies\", the word Europeans then used for Asian contract workers; it is an insult today."
        }
      },
      {
        title: "The Place They Left",
        bullets: [
          "**Migrants tended to be men.** In 1890 there were more than 25 Chinese men in the United States for every Chinese woman. The word \"tended\" matters: Irish women left in about the same numbers as Irish men.",
          "**Sicily:** in the town of Sutera, wives had always handled the everyday money. While their husbands were in America they also made the big decisions alone, with the **remittances** (money sent home), and dealt with officials themselves. Some bought or built a house on their own. (Most of Sutera's men left just after 1900.)",
          "**Taishan:** \"Gold Mountain wives\" in southern China raised their children without their husbands, often for decades, while the men worked in California. Some ran the whole household.",
          "**The limit:** the money still came from the men, and most Taishan wives still lived in their husbands' families."
        ],
        image: {
          title: "",
          url: "",
          sourceUrl: "",
          caption: "BeHistorical topic artwork, not a historical picture."
        }
      },
      {
        title: "The Place They Reached",
        bullets: [
          "**Ethnic enclaves:** neighborhoods where people from one homeland lived together. In San Francisco's Chinatown, associations housed newcomers and lent money, and the streets had temples, theaters and newspapers. In Trinidad, Indian workers carried on the Muharram procession, called **Hosay** there.",
          "**Degrees of prejudice:** words (\"The Chinese must go!\"), Irish Catholic churches burned by mobs (Philadelphia, 1844), and killings (Rock Springs, Wyoming, 1885, at least 28 Chinese miners).",
          "**Walls of law:** the Page Act (1875) kept most Chinese women out of the United States, and the **Chinese Exclusion Act** (1882) stopped Chinese laborers. Canada (1885), Natal (1897) and Australia (1901) built walls of their own."
        ],
        image: {
          title: "A Holiday in Chinatown, San Francisco, by Paul Frenzeny, Harper's Weekly, 20 March 1880",
          url: "../assets/images/commons/a-holiday-in-chinatown-san-francisco-p-frenzeny-harper-s-1880-03-20-52fa82.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:A_Holiday_in_Chinatown,_San_Francisco_(P._Frenzeny,_Harper%27s,_1880-03-20).jpg",
          caption: "A wood engraving by Paul Frenzeny, printed in Harper's Weekly, a New York magazine, in March 1880. Chinese men on balconies hold long strings of firecrackers out over a narrow street, lanterns hang from the balconies, and Chinese men and white visitors watch from below."
        }
      },
      {
        title: "One Effect of Four",
        bullets: [
          "**New rulers:** older empires grew and new ones were built. British India held about 230 million people under direct rule around 1900. In 1870 Europeans held mostly the edges of Africa; by 1914 only Ethiopia and Liberia were independent.",
          "**A world economy built around the factories:** factory goods became cheaper, easier to find, and came in more kinds, and life got better **for some**. Even Argentina and China, which were no one's colonies, were pulled in.",
          "**Pushback:** new nations had been born in revolution since the late 1700s, such as Haiti. Empires met pushback too: a rising in India in 1857, the Indian National Congress, first held in 1885, and Ethiopia's victory at Adwa in 1896.",
          "**How long?** India stayed under British rule until 1947 and most African colonies until the 1960s. China did not win back the power to set its tariffs until about 1930. The Congress went on to lead India's movement for independence.",
          "**People on the move:** empires and the world economy helped set migration off. You have this evidence already, in the first six cards."
        ],
        image: {
          title: "Dock 1 of the Madero port, Buenos Aires, about 1900",
          url: "../assets/images/commons/puerto-madero-silos-1900-fec157.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Puerto_madero_silos_1900.jpg",
          caption: "Photograph, about 1900, photographer unknown. Brick warehouses and hydraulic cranes along Dock 1 (the sign reads \"DIQUE-1 SECCION-4\"), with horse-drawn carts on the quay."
        }
      },
      {
        title: "What Mattered Most?",
        bullets: [
          "**Relative significance** means how much one effect mattered compared with the others.",
          "**A yardstick** is a measure you use on all of them. **How many** people or places did it reach? **How long** did it last? **How deep** did it go, into daily life and into who made the decisions?",
          "**Then let the evidence argue back.** **Corroborate:** find evidence that agrees. **Qualify:** find evidence that limits your claim. **Modify:** rewrite the claim so it fits both.",
          "**What comes next:** the empires were built in competition, and in Unit 7 that competition helps push the great powers toward war."
        ],
        image: {
          title: "The Berlin Conference, 1884",
          url: "../assets/images/commons/kongokonferenz-e96b3e.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Kongokonferenz.jpg",
          caption: "A wood engraving of the Berlin Conference after a drawing by the German artist Adalbert von Roessler, published in the magazine Über Land und Meer in 1884 or 1885. The delegates' names are printed under the picture."
        }
      }
    ]
  },
  map: {
    title: "Map: Who Moved, Who Decided, and Where the Walls Went Up",
    url: "../assets/images/instructional-maps/topic-6-67.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-6-67.svg",
    caption: "BeHistorical reference map. Seven numbered arrows join a place people left to a place they went; the color says who decided. Grey areas passed laws against Asian migrants, in the years shown. Arrows are not routes, and places are approximate.",
    intro: "Start with the color of each arrow. Blue: the migrants chose. Bronze: they went under a contract. Plum: they were forced. Then find the grey areas, where governments passed laws to keep migrants out, and the two dots marked \"wives stayed\".",
    prompt: "Choose one blue arrow and one arrow of another color. For each, who moved, and who decided? Then find arrow 3, which crosses the Pacific to San Francisco: which grey area does it reach, and what years are written on that area?"
  },
  first10: {
    title: "First & 10: People on the Move, and What Mattered Most",
    embedUrl: "first-and-10-topic-6-67-people-on-the-move-capture.html",
    note: "Read the First & 10 story, answer the three questions, then return to the lesson path."
  },
  evidenceLab: {
    title: "Evidence Lab: Moving, Meeting, Measuring",
    intro: "",
    prompt: "See the Evidence Lab cards.",
    items: []
  },
  primarySource: {
    title: "Primary Source: Dadabhai Naoroji Weighs British Rule (1871)",
    intro: "Dadabhai Naoroji (1825 to 1917) was an Indian merchant, teacher and writer from Bombay who later helped found the Indian National Congress. In a statement dated 1871 he set out, like an accountant, the benefits and the \"detriments\" (harms) of British rule in India, and then added them up. He was arguing that British rule was draining India's wealth. Below are parts of his list and his summary, quoted exactly; \"...\" marks words left out.",
    attribution: "Dadabhai Naoroji, \"The Benefits of British Rule,\" 1871, in Essays, Speeches, Addresses and Writings (Bombay: Caxton Printing Works, 1887), as given in the Internet Modern History Sourcebook, Fordham University",
    text: "<strong>The Benefits of British Rule</strong><br><br>Politically: Peace and order. Freedom of speech and liberty of the press. ... Security of life and property. ... Equal justice between man and man (sometimes vitiated by partiality to Europeans). ...<br><br>Materially: Loans for railways and irrigation. Development of a few valuable products, such as indigo, tea, coffee, silk, etc. Increase of exports. Telegraphs.<br><br><strong>The Detriments of British Rule</strong><br><br>Politically: Repeated breach of pledges to give the natives a fair and reasonable share in the higher administration of their own country ...<br><br>Materially: The political drain, up to this time, from India to England ... The consequent continuous impoverishment and exhaustion of the country ... The famines that were in their power to prevent ... An increase of exports without adequate compensation; loss of manufacturing industry and skill.<br><br><strong>Summary</strong><br><br>To sum up the whole, the British rule has been: morally, a great blessing; politically, peace and order on one hand, blunders on the other; materially, impoverishment, relieved as far as the railway and other loans go. The natives call the British system \"Sakar ki Churi,\" the knife of sugar. That is to say, there is no oppression, it is all smooth and sweet, but it is the knife, notwithstanding.",
    sourceNote: "Word help: <em>vitiated by partiality to Europeans</em> means spoiled by favoring Europeans. <em>Breach of pledges</em> means broken promises. <em>Natives</em> here means Indians. <em>Higher administration</em> means the top government jobs. <em>The political drain</em> is Naoroji's name for wealth flowing out of India to Britain. <em>Impoverishment</em> means being made poor. <em>Without adequate compensation</em> means without being paid enough in return.",
    sourceLinks: [
      {
        label: "Fordham University, Internet Modern History Sourcebook",
        url: "https://sourcebooks.fordham.edu/mod/1871britishrule.asp"
      }
    ],
    questions: [
      "Find one benefit and one detriment in Naoroji's list. Which effect of imperialism does each one belong to: new rulers, a world economy built around the factories, pushback, or people on the move?",
      "Naoroji weighs British rule three ways: morally, politically and materially. By which one does he judge it most harshly? Quote the words that show it.",
      "Naoroji's list says nothing about the Indians who were leaving under contracts. How does his purpose, to argue that British rule was taking India's wealth, help explain what he put in and what he left out? If you added migration to his list, would you put it under benefits, detriments or both? Say why, with one fact from today."
    ]
  },
  beSurreal: {
    title: "BeSurreal: A Letter With a Ticket Inside",
    desc: "A cabin in Ireland, 1849. A letter arrives from New York, and something falls out of it.",
    intro: "This is a made-up scene, built from things that really happened. It is 1849, in a cabin in the west of Ireland. The potatoes have rotted in the ground again. A letter arrives from your older brother, who left for New York two years ago. He is working on the docks. Folded inside the letter is a ticket: a paid passage from Liverpool to New York, for you. Your mother reads the letter twice. Your little sister asks if she can go too. The rent on the field is due, and the landlord's agent has already turned out the family down the road.",
    detail: "Ireland had 8.2 million people in 1841 and 6.6 million in 1851. More than a million left, and many crossings were paid for by relatives who had gone first.",
    prompt: "Do you go? List the push factors that make you want to leave and the pull factors waiting in New York. Then explain: who really decided, you, your brother, or the blight?"
  },
  beInTheRoom: {
    url: "../beintheroom/unit-6/the-exclusion-hearing.html",
    desc: "In May 1882 Congress passed the Chinese Exclusion Act. A laborer from Taishan has worked in California for eight years and sends money home to his wife and son. He has come to his district association for advice: should he stay, or go home? You are in the room when the association talks it over.",
    topicKey: "6.7"
  }
};
