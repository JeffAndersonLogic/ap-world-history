(() => {
  const brandCss = '../assets/css/behistorical-brand-lock.css';
  if (!document.querySelector(`link[href="${brandCss}"]`)) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = brandCss;
    document.head.appendChild(link);
  }
})();

/*
 * Topic 6.7, Effects of Migration. Hand-owned since the 2026-12-15 build, as
 * 6.1's to 6.6's lesson data are: scripts/build-unit6.js no longer writes this
 * file, and still writes 6.7's renderer config (Evidence Lab cards, BeInTheRoom
 * link, class presentation), First & 10, shell and room.
 *
 * Built from the CED (scripts/lib/ced-source/unit-6.js, p. 123) and
 * docs/TOPIC-6-7-STORY-DRAFT.md. Every material claim on this page is a row in
 * docs/TOPIC-6-7-CLAIM-LEDGER.md.
 */
window.BEHISTORICAL_LESSON = {

  meta: {
    course: "AP WORLD HISTORY",
    unit: "Unit 6: Consequences of Industrialization",
    topic: "Topic 6.7",
    title: "Effects of Migration",
    subtitle: "Explain how and why new patterns of migration affected society from 1750 to 1900.",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },

  learningTargets: [
    {
      target: "I can explain how migration that was mostly male left women in home societies to take on roles men had held, using Sicily or Taishan.",
      kc: "KC-5.4.III.A, the home society"
    },
    {
      target: "I can explain why migrants built ethnic enclaves and how those enclaves carried their culture into new places, using one Chinese, Indian, Irish or Italian example.",
      kc: "KC-5.4.III.B, ethnic enclaves"
    },
    {
      target: "I can explain how receiving societies met immigrants with various degrees of ethnic and racial prejudice, and how states tried to control who crossed their borders, using a law such as the Chinese Exclusion Act, Canada's head tax, Natal's language test or the dictation test of the White Australia policy.",
      kc: "KC-5.4.III.C, prejudice and walls of law"
    },
    {
      target: "I can explain how and why new patterns of migration affected society from 1750 to 1900, in the places migrants left and the places they reached.",
      kc: "Unit 6 Learning Objective H, both ends of the journey"
    }
  ],

  successCriteria: [
    {
      criteria: "I can explain who left (mostly young men, with the Irish as one exception) and one new role women took on at home, in Sicily or Taishan, and one thing that did not change for them.",
      kc: "The home end"
    },
    {
      criteria: "I can explain one need an ethnic enclave met for newcomers and one part of their culture it carried into the new place.",
      kc: "Enclaves"
    },
    {
      criteria: "I can explain one degree of prejudice with a fact (a riot, a killing or a law), and one law that regulated who could come in, with what it did.",
      kc: "Prejudice and laws"
    },
    {
      criteria: "I can explain one effect at home and one effect abroad, each with its cause, and say how one of them relates to the other.",
      kc: "Causation and Making Connections"
    }
  ],

  collegeBoardKeyConcepts: [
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
      illustrativeExamples: ["Chinese in Southeast Asia, the Caribbean, South America, and North America", "Indians in East and Southern Africa, the Caribbean, and Southeast Asia", "Irish in North America", "Italians in North and South America"]
    },
    {
      code: "KC-5.4.III.C",
      theme: "Social Interactions and Organization",
      text: "Receiving societies did not always embrace immigrants, as seen in the various degrees of ethnic and racial prejudice and the ways states attempted to regulate the increased flow of people across their borders.",
      illustrativeExamples: ["Chinese Exclusion Act", "White Australia policy"]
    }
  ],

  stableImages: {
    map:             '../assets/images/instructional-maps/topic-6-7.svg',
    first10:         '../assets/images/module-art/unit-6/topic-6-7/first10.svg',
    contentDelivery: '../assets/images/module-art/unit-6/topic-6-7/contentdelivery.svg',
    beSurreal:       '../assets/images/module-art/unit-6/topic-6-7/besurreal.svg',
    skill:           '../assets/images/module-art/unit-6/topic-6-7/skill.svg',
    checkpoint1:     '../assets/images/module-art/unit-6/topic-6-7/checkpoint1.svg',
    evidence:        '../assets/images/module-art/unit-6/topic-6-7/evidence.svg',
    source:          '../assets/images/module-art/unit-6/topic-6-7/source.svg',
    beInTheRoom:     '../assets/images/module-art/unit-6/topic-6-7/beintheroom.svg',
    checkpoint2:     '../assets/images/module-art/unit-6/topic-6-7/checkpoint2.svg'
  },

  map: {
    title: "Map: Enclaves and Walls of Law, 1845 to 1901",
    intro: "This map shows both ends of the journey. Each numbered blue arrow joins a home society to an enclave migrants built far away. The two home villages in this topic, in Taishan and Sicily, are marked where the wives stayed. The grey areas passed laws against migrants from Asia, and each is labeled with the year or years of its laws. The arrows are not routes.",
    url: "../assets/images/instructional-maps/topic-6-7.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-6-7.svg",
    caption: "BeHistorical reference map. Arrows join two places; they are not routes. Places are approximate.",
    notes: [
      "Find Taishan and Sicily. These are home societies: the men left, and the wives stayed.",
      "Find arrow 1. It leaves the right edge of the map and crosses the Pacific: the right edge and the left edge are the same ocean. Find San Francisco, where it arrives.",
      "Find arrows 3 and 4. Indian workers reached Trinidad, in the Caribbean, from 1845, and Natal, in southern Africa, from 1860.",
      "Find arrows 5, 6 and 7. Irish and Italian migrants built parishes, festivals and mutual aid societies in Boston, New York and Buenos Aires.",
      "Find the grey areas: the United States, Canada, Natal and Australia. Read the years. Which came first, and which came last?"
    ],
    key: [
      { label: "Blue arrows: a home society to an enclave", detail: "Chinese to San Francisco and Singapore; Indians to Trinidad and Natal; Irish to Boston and New York; Italians to New York and Buenos Aires." },
      { label: "Grey areas: a wall of law", detail: "Victoria (Australia), a tax on Chinese arrivals, 1855; the United States, the Page Act 1875 and the Chinese Exclusion Act 1882; Canada, a $50 head tax, 1885; Natal, a language test, 1897; Australia, a dictation test, 1901." },
      { label: "Home villages", detail: "Taishan, in southern China, and Sicily, in Italy: places where many men left and wives took on the roles they had held." }
    ],
    prompt: "Pick one blue arrow. What did the migrants build at the end of it, and what did they leave behind at the start? Then find the grey area closest to the end of your arrow, if there is one: what law did that place pass?"
  },

  deepReading: {
    title: "Two Societies, Both Changed",
    desc: "A deeper companion on how mostly male migration changed the villages it emptied, why an ethnic enclave is a set of institutions and not only a neighborhood, how prejudice came in degrees, and how a dictation test let a government keep people out without naming them. Optional.",
    url: "deep-reading-topic-6-7-effects-of-migration.html"
  },

  first10: {
    title: "First & 10: Both Ends of the Journey",
    embedUrl: "first-and-10-topic-6-7-effects-of-migration-capture.html",
    note: "Read the First & 10 story, answer the three questions, then return to the 6.7 lesson path."
  },

  lecture: {
    title: "Lecture: Both Ends of the Journey",
    intro: "Migration between 1750 and 1900 changed the places migrants left and the places they reached. These cards follow both ends. For every migration, ask four questions: Who left? Who stayed? What did the newcomers build? How were they met?",
    segments: [
      {
        title: "Who Left: Mostly Young Men",
        bullets: [
          "**Mostly men:** in 1890 there were more than 25 Chinese men in the United States for every Chinese woman. Indian indentured workers were mostly men too: from 1868 recruiters were required to send 40 women for every 100 men, a rule that shows how few women had been going.",
          "**Sicily:** more than a million Sicilians left their island between 1880 and 1914, most of them men, and many planned to come home.",
          "**\"Tended to be\":** the College Board says migrants **tended** to be male. Irish women left in about the same numbers as Irish men, and many went alone to work as servants. A pattern with an exception is still a pattern."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "Who Stayed, and What They Took On",
        bullets: [
          "**Home society:** the place a migrant left, and the family still living there. When the men left, someone still had to pay the debts and the rent, deal with officials and raise the children.",
          "**Sicily:** in the town of Sutera, a historian found, wives had always handled the everyday money; while their husbands were in America they also made the big decisions alone, such as buying or building a house with the **remittances** (money sent home), and dealt with officials themselves.",
          "**Taishan:** in this county of southern China, \"Gold Mountain wives\" raised their children without their husbands, often for decades, while the men worked in California and came home only for visits. Some ran the whole household.",
          "**New roles, with limits:** the money still came from the men abroad, and in Taishan most wives still lived in their husbands' families."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "A Home Away from Home: Chinatown",
        bullets: [
          "**Ethnic enclave:** a neighborhood where people from one homeland live together, keep their language and build their own institutions. Enclaves met newcomers' needs: a bed, a job, a loan, food from home, a place to worship.",
          "**San Francisco:** associations of men from the same districts of southern China, joined together as the Chinese Six Companies, housed newcomers, lent money, helped with legal trouble, settled disputes and spoke for the community.",
          "**Culture carried:** temples, stores, theaters and Chinese-language newspapers made Chinese life in California, not only Chinese work."
        ],
        image: {
          title: "A Holiday in Chinatown, San Francisco, by Paul Frenzeny, Harper's Weekly, 20 March 1880",
          url: "../assets/images/commons/a-holiday-in-chinatown-san-francisco-p-frenzeny-harper-s-1880-03-20-52fa82.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:A_Holiday_in_Chinatown,_San_Francisco_(P._Frenzeny,_Harper%27s,_1880-03-20).jpg",
          caption: "A wood engraving by Paul Frenzeny, printed in Harper's Weekly, a New York magazine, in March 1880. Chinese men on balconies hold long strings of firecrackers out over a narrow street, lanterns hang from the balconies, and Chinese men and white visitors watch from below."
        }
      },
      {
        title: "Enclaves Around the World",
        bullets: [
          "**Singapore:** a British port that drew so many Chinese migrants that most of its people were Chinese; clan associations, temples and shophouses lined its river.",
          "**Trinidad and Natal:** Indian workers reached Trinidad from 1845 and Natal from 1860, and brought their languages, religions and festivals.",
          "**Irish parishes:** in Boston, New York and Philadelphia the Catholic parish was a church, a school and help in hard times.",
          "**Italian mutual aid:** members of a **mutual aid society** paid small dues and got a doctor's care when sick and help with a funeral. In Buenos Aires, Unione e Benevolenza dates from 1858."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "Hosay: A Festival Carried from India",
        bullets: [
          "**Muharram:** a procession of mourning for Husayn, the grandson of the Prophet Muhammad. Indian workers carried it to Trinidad, where it was called **Hosay**, with drums and tall decorated models of Husayn's tomb.",
          "**Shared:** Hindu Indians, and some Trinidadians of African descent, joined in. A festival from India became Trinidad's.",
          "**1884:** the colonial government banned the processions from entering the town of San Fernando. When they came on, police fired: at least nine people were killed (one historian counts 22) and about a hundred were wounded."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "Not Always Welcome: Degrees of Prejudice",
        bullets: [
          "**Prejudice:** a judgment about a whole group made before knowing them. The College Board says it came in **various degrees**.",
          "**Words:** in San Francisco a party led by Denis Kearney, himself an immigrant from Ireland, made \"The Chinese must go!\" its slogan.",
          "**Riots and killings:** Philadelphia, 1844, mobs burned two Catholic churches. Rock Springs, Wyoming, 1885, white miners killed at least 28 Chinese miners; no one was convicted. New Orleans, 1891, a mob killed eleven Italian men held in the city jail.",
          "**Race as well as religion:** a European immigrant could become a citizen (**naturalization**); after 1882 the law said no court could make a Chinese immigrant a citizen."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "Walls of Law",
        bullets: [
          "**1855, Victoria (Australia):** a £10 tax on each Chinese man who came, and a limit on Chinese passengers per ship. **1875, the United States:** the Page Act, which kept most Chinese women from coming.",
          "**1882, the Chinese Exclusion Act:** stopped Chinese laborers from coming for ten years and barred Chinese immigrants from citizenship. Renewed in 1892, made permanent in 1902, repealed in 1943.",
          "**1885, Canada:** a $50 **head tax** on most Chinese immigrants, raised later. **1897, Natal:** a test in a European language that kept out Indians without naming them.",
          "**1901, Australia, just after this period:** a **dictation test** of 50 words in any European language the officer chose. From 1902 to 1909 only 52 of 1,359 people given it passed. The White Australia policy was built on it."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "Both Ends, Tied Together",
        bullets: [
          "**The connection:** the laws that kept Chinese wives out of the United States kept them in Taishan, raising children without their husbands for decades, and kept Chinatown mostly men, who leaned even harder on their associations.",
          "**The loop closed:** in 1892, the year exclusion was renewed, a House committee report said the Chinese \"as a rule, have no families here\", and used it as a reason to keep them out.",
          "**Women took over at home. Migrants built home away from home. Many hosts built walls.**"
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      }
    ],
    videos: [
      {
        title: "Heimler's History: AP World Topic 6.7, Effects of Migration (search)",
        url: "https://www.youtube.com/results?search_query=Heimler+AP+World+6.7+effects+of+migration",
        prompt: "Listen for one effect in the place migrants left and one effect in the place they reached. Then listen for one way a receiving society tried to keep migrants out."
      }
    ]
  },

  beSurreal: {
    title: "BeSurreal: The Letter From Gold Mountain",
    desc: "A village in Taishan, southern China, 1887. A letter arrives from California, with money folded inside, and you have to decide what to do with it.",
    intro: "This is a made-up scene, built from things that really happened. It is 1887, in a village in Taishan county, in southern China. Your husband left for California ten years ago, before the law of 1882 shut out new laborers, and he has been home once since then, with a paper that let him come back. You live with his parents and your two children. Today a letter arrives from him, with money folded inside. He writes that work is harder to find now, that he cannot send for you because American law will not let you in, and that he will come home for a visit when he has saved enough. Your father-in-law is old. The rice harvest was poor. A neighbor wants to sell a field. The money in your hand is more than the field costs.",
    detail: "Many families in Taishan lived on money sent from California. A wife whose husband was abroad was called a \"Gold Mountain wife\", and many raised their children without their husbands for years or decades. Some ran the whole household.",
    prompt: "What do you do with the money: buy the field, save it, or spend it on the family? Who do you have to ask first, and who decides? Then explain one way your life has changed because your husband left, and one way it has not."
  },

  skillBuilder: {
    label: "Making Connections practice",
    title: "Connect Two Effects of Migration",
    intro: "Topic 6.7's skill is making connections: explaining how one historical development relates to another. A strong connection names both developments and says how one changed the other, with a fact that shows it. Watch the move on an example from everyday life, then make a connection of your own from this topic.",
    steps: [
      { label: "Name the first development", text: "Say what it was, where and when. Example: a new highway is built past a small town, and drivers stop going down its main street." },
      { label: "Name the second development", text: "Say what it was. Example: stores on the main street close, and the town's young people move to the city for work." },
      { label: "Say how one relates to the other", text: "Explain how the first changed the second, and give a fact that shows it. Example: \"Because drivers took the highway instead of the main street, the stores lost their customers and closed, so young people had fewer jobs in town.\"" },
      { label: "Write it in one sentence", text: "Use this frame: \"[First development] relates to [second development] because [how one changed the other], as [a fact] shows.\"" }
    ],
    prompt: "Now make a connection from this topic. Choose ONE pair. Pair A: mostly male migration, and new roles for women in Sicily or Taishan. Pair B: an ethnic enclave (San Francisco's Chinatown, Indian Trinidad, an Irish parish or an Italian mutual aid society), and the prejudice its people met (the Exclusion Act, the Hosay killings of 1884, the burned churches of Philadelphia in 1844, or the New Orleans killings of 1891). First, describe the first development with one fact from the reading. Second, describe the second development with one fact. Third, explain how one relates to the other. Fourth, write one sentence with the frame. Do not choose the pairing of the Exclusion Act with the Gold Mountain wives: the First & 10 already asked you to connect those two. The Exclusion Act linked to an enclave, as in Pair B, is fine.",
    criteria: [
      "I described the first development with one fact from the reading.",
      "I described the second development with one fact from the reading.",
      "I explained how one development relates to the other.",
      "I wrote one sentence with the frame."
    ]
  },

  checkpoints: [
    {
      title: "Checkpoint 1: Who Left, What They Built, How They Were Met",
      subtitle: "Checks Learning Targets 1, 2 and 3 and Success Criteria 1, 2 and 3.",
      cardDesc: "How mostly male migration changed women's roles at home, why migrants built ethnic enclaves and what culture they carried, and how receiving societies met them with prejudice and with laws.",
      learningTargets: [
        "I can explain how migration that was mostly male left women in home societies to take on roles men had held, using Sicily or Taishan.",
        "I can explain why migrants built ethnic enclaves and how those enclaves carried their culture into new places, using one Chinese, Indian, Irish or Italian example.",
        "I can explain how receiving societies met immigrants with various degrees of ethnic and racial prejudice, and how states tried to control who crossed their borders, using a law such as the Chinese Exclusion Act, Canada's head tax, Natal's language test or the dictation test of the White Australia policy."
      ],
      successCriteria: [
        "I can explain who left (mostly young men, with the Irish as one exception) and one new role women took on at home, in Sicily or Taishan, and one thing that did not change for them.",
        "I can explain one need an ethnic enclave met for newcomers and one part of their culture it carried into the new place.",
        "I can explain one degree of prejudice with a fact (a riot, a killing or a law), and one law that regulated who could come in, with what it did."
      ],
      prompt: "Answer in three steps. (1) The home end: say who most migrants were, and name one group that was an exception, such as the Irish. Then explain one new role women took on in Sicily or Taishan, and one thing that did not change for them. (2) The enclave: choose ONE ethnic enclave (San Francisco's Chinatown, Chinese Singapore, Indian Trinidad or Natal, an Irish parish, or an Italian mutual aid society). Explain one need it met for newcomers and one part of their culture it carried into the new place. (3) How they were met: explain one degree of prejudice with a fact (a riot, a killing or a law). Then explain one law that controlled who could come in (the Chinese Exclusion Act, Canada's head tax, Natal's language test or Australia's dictation test) and what it did.",
      responseType: "Checkpoint 1",
      skill: "Causation",
      terms: ["men", "male", "young men", "women", "wives", "wife", "Irish", "exception", "servants", "Sicily", "Sicilian", "Sutera", "Taishan", "Gold Mountain", "remittance", "remittances", "money", "land", "houses", "officials", "household", "decisions", "family", "husband", "mother-in-law", "home society", "enclave", "ethnic enclave", "Chinatown", "San Francisco", "Six Companies", "associations", "district", "temple", "temples", "newspapers", "Singapore", "clan", "Trinidad", "Natal", "Hosay", "Muharram", "festival", "parish", "parishes", "Catholic", "church", "mutual aid", "Buenos Aires", "Italian", "Italians", "language", "religion", "culture", "prejudice", "riot", "Philadelphia", "1844", "Rock Springs", "1885", "New Orleans", "1891", "1884", "San Fernando", "Kearney", "killed", "citizen", "citizenship", "naturalization", "Chinese Exclusion Act", "1882", "laborers", "ten years", "Page Act", "head tax", "Canada", "$50", "language test", "dictation test", "Australia", "White Australia", "1901", "Victoria", "law", "laws"],
      focus: ["The home end: who left, and what women at home took on.", "The enclave: one need it met, and one part of culture it carried.", "How they were met: one degree of prejudice, and one law."]
    },
    {
      title: "Checkpoint 2: Both Ends of the Journey",
      subtitle: "Checks Learning Target 4 and Success Criterion 4, and Unit 6 Learning Objective H: explain how and why new patterns of migration affected society from 1750 to 1900.",
      cardDesc: "Explain one effect of migration in a place migrants left and one in a place they reached, each with its cause, then explain how the two ends were connected.",
      learningTargets: [
        "I can explain how and why new patterns of migration affected society from 1750 to 1900, in the places migrants left and the places they reached."
      ],
      successCriteria: [
        "I can explain one effect at home and one effect abroad, each with its cause, and say how one of them relates to the other."
      ],
      prompt: "Explain how and why new patterns of migration affected society from 1750 to 1900. (1) The place they left: explain one effect of migration on a home society (Sicily or Taishan), and its cause. (2) The place they reached: explain one effect on a receiving society, and its cause. Choose an enclave migrants built, or a way the receiving society met them with prejudice or with a law. (3) Connect the two ends: explain how something that happened at one end of the journey affected the other end. You may use the example from the First & 10, the Exclusion Act and the Gold Mountain wives, or make your own. Connect each step with because, so, or which led to.",
      responseType: "Checkpoint 2",
      skill: "Causation",
      terms: ["because", "so", "led to", "which led to", "caused", "effect", "effects", "home society", "receiving society", "both ends", "men", "male", "women", "wives", "roles", "Sicily", "Sutera", "Taishan", "Gold Mountain", "remittances", "money", "household", "land", "enclave", "Chinatown", "Six Companies", "associations", "Singapore", "Trinidad", "Natal", "Hosay", "parish", "mutual aid", "Buenos Aires", "culture", "language", "religion", "festival", "prejudice", "riot", "killed", "law", "laws", "Chinese Exclusion Act", "Page Act", "head tax", "dictation test", "White Australia", "citizen", "naturalization", "connection", "connects", "relates", "1892", "no families", "kept out", "families"],
      focus: ["One effect at home, with its cause.", "One effect abroad, with its cause.", "How the two ends were connected."]
    }
  ],

  images: [],

  evidenceLab: {
    title: "Evidence Lab: Both Ends of the Journey",
    task: "The Evidence Lab cards are set in the renderer config.",
    prompt: "See the Evidence Lab cards."
  },

  primarySource: {
    title: "Primary Source: The Chinese Exclusion Act (1882)",
    intro: "Congress passed this law, and President Chester Arthur signed it on 6 May 1882. It carried out a treaty the United States had made with China in 1880, which allowed the United States to limit the coming of Chinese laborers. Below are the opening and three of its fifteen sections, quoted from the act's own text; the dots (...) mark words left out. Some words, in plain English: \"endangers\" means puts in danger; \"localities\" means places; \"suspended\" means stopped for a time; \"the master of any vessel\" means a ship's captain; \"misdemeanor\" means a crime less serious than a felony; \"admit ... to citizenship\" means make a citizen; \"construed\" means understood.",
    text: "An Act to Execute Certain Treaty Stipulations Relating to Chinese. Whereas, in the opinion of the Government of the United States the coming of Chinese laborers to this country endangers the good order of certain localities within the territory thereof: Therefore, Be it enacted by the Senate and House of Representatives of the United States of America in Congress assembled, That from and after the expiration of ninety days next after the passage of this act, and until the expiration of ten years next after the passage of this act, the coming of Chinese laborers to the United States be, and the same is hereby, suspended; and during such suspension it shall not be lawful for any Chinese laborer to come, or having so come after the expiration of said ninety days, to remain within the United States. SEC. 2. That the master of any vessel who shall knowingly bring within the United States on such vessel, and land or permit to be landed, any Chinese laborer, from any foreign port or place, shall be deemed guilty of a misdemeanor, and on conviction thereof shall be punished by a fine of not more than $500 for each and every such Chinese laborer so brought, and may be also imprisoned for a term not exceeding one year. ... SEC. 14. That hereafter no State court or court of the United States shall admit Chinese to citizenship; and all laws in conflict with this act are hereby repealed. SEC. 15. That the words \"Chinese laborers,\" wherever used in this act, shall be construed to mean both skilled and unskilled laborers and Chinese employed in mining. (An Act to Execute Certain Treaty Stipulations Relating to Chinese, approved 6 May 1882; text as transcribed by the Avalon Project, Yale Law School; the act itself, kept by the National Archives, writes the fine in words, \"five hundred dollars\")",
    questions: [
      "What reason does the act give for stopping Chinese laborers from coming? What does the act say is in danger, and what does it say puts it in danger?",
      "What did the act's first section, which begins \"That from and after\", stop, and for how long? What did section 14 say about Chinese immigrants becoming citizens?",
      "The act never mentions women or wives. Using the First & 10, explain how a law about laborers could still keep Chinese families apart for years."
    ]
  },

  beInTheRoom: {
    url: "",
    desc: "See the renderer config."
  }

};
