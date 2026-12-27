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
 * Topic 6.6, Causes of Migration. Hand-owned since the 2026-12-14 build, as
 * 6.1's to 6.5's lesson data are: scripts/build-unit6.js no longer writes this
 * file, and still writes 6.6's renderer config (Evidence Lab cards, BeInTheRoom
 * link, class presentation), First & 10, shell and room.
 *
 * Built from the CED (scripts/lib/ced-source/unit-6.js, pp. 121 and 122) and
 * docs/TOPIC-6-6-STORY-DRAFT.md. Every material claim on this page is a row in
 * docs/TOPIC-6-6-CLAIM-LEDGER.md.
 */
window.BEHISTORICAL_LESSON = {

  meta: {
    course: "AP WORLD HISTORY",
    unit: "Unit 6: Consequences of Industrialization",
    topic: "Topic 6.6",
    title: "Causes of Migration",
    subtitle: "Explain how various environmental factors contributed to the development of varied patterns of migration from 1750 to 1900. Explain how various economic factors contributed to the development of varied patterns of migration from 1750 to 1900.",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },

  learningTargets: [
    {
      target: "I can explain how changes in population and in the land pushed people to migrate, in both industrialized and unindustrialized societies, using the Irish famine and one other example.",
      kc: "KC-5.4.I, population change and the push to leave"
    },
    {
      target: "I can explain how steamships and railways carried migrants to cities and let many of them return home, using Buenos Aires and Italian, Japanese or Lebanese migrants.",
      kc: "KC-5.4.I.B, transportation, cities and return"
    },
    {
      target: "I can explain why many people chose freely to migrate, often for work, and how the world economy continued to rely on coerced and semicoerced labor: enslavement, Chinese and Indian indentured servitude, and convict labor.",
      kc: "KC-5.4.II.A and KC-5.4.II.B, chose to go and bound to go"
    },
    {
      target: "I can explain how various environmental and economic factors contributed to the development of varied patterns of migration from 1750 to 1900.",
      kc: "Unit 6 Learning Objectives F and G, environmental and economic factors"
    }
  ],

  successCriteria: [
    {
      criteria: "I can explain what pushed people to leave, with Ireland and the potato blight, and one other society that had few factories (southern China, Mount Lebanon or rural Japan).",
      kc: "The push"
    },
    {
      criteria: "I can explain two things steamships and railways changed: migrants went to cities (Buenos Aires), and many could come home (Italian, Japanese or Lebanese migrants).",
      kc: "The way: cities and return"
    },
    {
      criteria: "I can explain who chose to go and why, what an indentured servant agreed to and one way they were not fully free, and one other kind of coerced migration that continued (enslavement or convict labor).",
      kc: "Who decided"
    },
    {
      criteria: "I can explain one migration from start to finish: the environmental push, the economic pull, how the migrants traveled, and who decided whether they went.",
      kc: "Causation: push, way, pull, who decided"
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
      illustrativeExamples: ["Japanese agricultural workers in the Pacific", "Lebanese merchants in the Americas", "Italian industrial workers in Argentina"]
    },
    {
      code: "KC-5.4.II.A",
      theme: "Economic Systems",
      text: "Many individuals chose freely to relocate, often in search of work.",
      illustrativeExamples: ["Irish to the United States", "British engineers and geologists to South Asia and Africa"]
    },
    {
      code: "KC-5.4.II.B",
      theme: "Economic Systems",
      text: "The new global capitalist economy continued to rely on coerced and semicoerced labor migration, including enslavement Chinese and Indian indentured servitude, and convict labor.",
      illustrativeExamples: []
    }
  ],

  stableImages: {
    map:             '../assets/images/instructional-maps/topic-6-6.svg',
    first10:         '../assets/images/module-art/unit-6/topic-6-6/first10.svg',
    contentDelivery: '../assets/images/module-art/unit-6/topic-6-6/contentdelivery.svg',
    beSurreal:       '../assets/images/module-art/unit-6/topic-6-6/besurreal.svg',
    skill:           '../assets/images/module-art/unit-6/topic-6-6/skill.svg',
    checkpoint1:     '../assets/images/module-art/unit-6/topic-6-6/checkpoint1.svg',
    evidence:        '../assets/images/module-art/unit-6/topic-6-6/evidence.svg',
    source:          '../assets/images/module-art/unit-6/topic-6-6/source.svg',
    beInTheRoom:     '../assets/images/module-art/unit-6/topic-6-6/beintheroom.svg',
    checkpoint2:     '../assets/images/module-art/unit-6/topic-6-6/checkpoint2.svg'
  },

  map: {
    title: "Map: Who Moved, and Who Decided? 1750 to 1900",
    intro: "This map shows ten of the migrations in this topic. Each numbered arrow joins the place people left to the place they went, and its color says who decided: blue, the migrants chose; bronze, they went under a contract; plum, they were enslaved; slate, they were sentenced. The arrows are not routes.",
    url: "../assets/images/instructional-maps/topic-6-6.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-6-6.svg",
    caption: "BeHistorical reference map. Arrows join two places; they are not routes. Places are approximate.",
    notes: [
      "Find arrow 1, from Ireland to New York. After the potato blight of 1845, more than a million people left Ireland.",
      "Find arrow 2, from Italy to Buenos Aires. Many Italians who went to Argentina came home again.",
      "Find arrows 5 and 9. They leave the right edge of the map and cross the Pacific: the right edge and the left edge are the same ocean. Find Hawaii and Peru, where they arrive.",
      "Find Calcutta, Mauritius and Macao. Arrows 5 to 9 are workers under contracts. Most Japanese and Indian workers signed; many of the Chinese on arrows 8 and 9 were tricked or kidnapped into their contracts.",
      "Find arrow 10. Enslaved Africans were still carried to Brazil after Britain banned its slave trade in 1807.",
      "Find arrow 4. Britain sent convicts to Australia until 1868."
    ],
    key: [
      { label: "Blue arrows: chose", detail: "Irish to the United States; Italians to Argentina; Lebanese merchants to Brazil and the rest of the Americas. Many Italians and Lebanese came home." },
      { label: "Bronze arrows: a contract", detail: "Japanese to Hawaii (three-year contracts); Indians to Mauritius and the Caribbean (usually five years); Chinese to Cuba and Peru (eight years; many were tricked or kidnapped)." },
      { label: "Plum arrow: enslaved", detail: "Enslaved Africans carried to Brazil after 1807. The trade to Brazil and Cuba went on until the 1850s and 1860s." },
      { label: "Slate arrow: sentenced", detail: "British convicts sent to Australia, 1788 to 1868." }
    ],
    prompt: "Pick one blue arrow and one bronze arrow. For each, why did people leave, and who decided whether they went?"
  },

  deepReading: {
    title: "Why People Could Go",
    desc: "A deeper companion on the four things that had to be true before a reason to leave became a journey, why the potato blight killed so many in Ireland, how an indenture contract differed from both slavery and free work, and why some of the largest migrations of the age are the hardest to count. Optional.",
    url: "deep-reading-topic-6-6-causes-of-migration.html"
  },

  first10: {
    title: "First & 10: A Reason to Leave, a Way to Go",
    embedUrl: "first-and-10-topic-6-6-causes-of-migration-capture.html",
    note: "Read the First & 10 story, answer the three questions, then return to the 6.6 lesson path."
  },

  lecture: {
    title: "Lecture: A Reason to Leave, a Way to Go",
    intro: "More people moved between 1750 and 1900, and farther, than ever before. These cards follow the causes. For every migration, ask four questions: Why did they leave? How did they go? What pulled them? Who decided?",
    segments: [
      {
        title: "More People on the Move",
        bullets: [
          "**Migration:** moving to live or work in a new place, across an ocean or from a farm to a city.",
          "**Three streams:** from 1846 to 1940, a historian counted three great streams of long-distance migration, each of roughly fifty million people: Europeans to the Americas; Indians and southern Chinese to Southeast Asia, the Indian Ocean and the South Pacific; and northern Chinese, Russians, Koreans and Japanese to Manchuria, Siberia and Central Asia. The totals run to 1940, and the two Asian streams grew most after 1900, so they do not show each stream's size before 1900; they do show that the Atlantic was one of three great streams.",
          "**Two kinds of cause:** a **push factor** is a reason to leave home; a **pull factor** is a reason to go to one place in particular."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "Too Many People, Not Enough Land",
        bullets: [
          "**Population grew:** Europe had about 190 million people in 1800 and over 400 million by 1900; China's population about doubled in the 1700s, to about 300 million.",
          "**Land shrank:** in farming villages, family land was split among more children, until a piece could not feed a family.",
          "**In both kinds of society:** the College Board says this happened in industrialized and unindustrialized societies. Southern China (too little land, and war), Mount Lebanon (silk prices fell in the 1890s) and rural Japan (falling crop prices and heavy land taxes in the 1880s) had few factories, and all sent migrants."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "Ireland: The Potato Blight",
        bullets: [
          "**The environment:** in 1845 the **potato blight**, a disease of the potato, began to rot the crop most poor Irish families lived on. It came back year after year.",
          "**Why it was deadly:** poor families rented tiny plots, and only potatoes could feed a family from so little land.",
          "**The result, 1845 to 1852:** about a million people died and more than a million left, most for the United States, Britain and Canada. Ireland had 8.2 million people in 1841 and 6.6 million in 1851."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "Steam and Rails: Faster and Two-Way",
        bullets: [
          "**Faster:** Liverpool to New York took an emigrant about 40 days in the 1850s, under sail; by the late 1860s, on a **steamship**, about 14. Steamships left on a timetable.",
          "**To cities:** Buenos Aires grew from about 180,000 people in 1869 to well over 600,000 in 1895, and nearly half had been born in Europe. Millions more moved from farms to factory towns in their own countries. When a growing share of people live in towns and cities, that is **urbanization**.",
          "**And back:** a shorter trip could be made more than once. Going home again, for a season or for good, is **return migration**."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "Going for Work, and Coming Home",
        bullets: [
          "**Chose freely, often for work:** Irish men built railways and worked on docks and in factories in the United States; Irish women worked as servants; relatives often sent home the money for the next ticket.",
          "**Came home:** many Italians who worked in Argentina went home with their savings, and some crossed every year for the harvest (the *golondrinas*, swallows). About 29,000 Japanese went to Hawaii's sugar plantations from 1885 to 1894 on three-year contracts, and many went home with the wages they had saved. Many Lebanese merchants peddled goods in the Americas and went home to build houses.",
          "**Not only the poor:** British engineers built India's railways, and British geologists mapped its coal and minerals; others went to the mines of southern Africa."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "Enslavement Continued",
        bullets: [
          "**Continued:** the College Board says the new world economy **continued** to rely on coerced labor. Coerced labor is work people are forced to do.",
          "**After the bans:** Britain banned its slave trade in 1807, and from 1808 the United States banned bringing enslaved people in from abroad, but about 2.8 million more enslaved Africans were landed in the Americas before the trade ended in the 1860s, most in Brazil and Cuba.",
          "**Slavery itself** lasted in Cuba until 1886 and in Brazil until 1888."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "Indian Indenture: A Contract With Teeth",
        bullets: [
          "**Where slavery ended:** Britain ended slavery in most of its colonies in 1834, and the \"apprenticeship\" that kept freed people working for their former owners ended in 1838. Sugar planters in Mauritius, British Guiana and Trinidad wanted workers, and recruiters in India signed up poor men and women.",
          "**Indentured servitude:** a contract to work for one employer for a set number of years, usually five, for the voyage, a wage, a place to live and, after ten years, a free passage home. A worker who left the estate or refused to work could be fined or jailed, and the agreements recruits signed in India did not say so.",
          "**How many:** more than a million Indians between 1834 and 1917, almost half a million to Mauritius. Some went home; most stayed."
        ],
        image: {
          title: "Indian workers in Trinidad, photographed by Félix Morin, late 1800s",
          url: "../assets/images/commons/felix-morin-coolies-trinidad-3099109878-cc6a73.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Felix_Morin_-_Coolies,Trinidad_3099109878.jpg",
          caption: "Photograph by Félix Morin, a photographer working in Trinidad in the late 1800s: men, women and children standing and sitting in front of a rock face. The photographer titled it with \"coolies\", the word Europeans then used for Asian contract workers; it is an insult today."
        }
      },
      {
        title: "Chinese Indenture and Convict Labor",
        bullets: [
          "**Chinese indenture:** about 125,000 Chinese indentured workers reached Cuba from 1847 to 1874, and about 100,000 reached Peru from 1849 to 1874, on eight-year contracts, most shipped through Macao. Many were tricked or kidnapped, and many died on the voyage.",
          "**Guano:** in Peru some were sent to dig guano, dried bird droppings sold as fertilizer (Topic 6.4). The trade ended in 1874, the year a Chinese government commission questioned workers in Cuba.",
          "**Convict labor:** Britain shipped more than 162,000 convicts to Australia from 1788 to 1868; India's British rulers sent convicts to the Andaman Islands from 1858; Russia sent exiles to Siberia."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "A Reason to Leave, a Way to Go",
        bullets: [
          "**Three causes together:** a reason to leave (too many people, too little land, crop failure, war), a way to go (steamships and railways), and work at the other end (factories, mines, plantations, cities).",
          "**What sorted the patterns:** who decided. Many chose, often for work, and many came home. Many signed contracts that bound them. Many were sentenced or enslaved.",
          "**Many chose. Many did not.**"
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      }
    ],
    videos: [
      {
        title: "Heimler's History: AP World Topic 6.6, Causes of Migration (search)",
        url: "https://www.youtube.com/results?search_query=Heimler+AP+World+6.6+causes+of+migration",
        prompt: "Listen for one push factor and one pull factor. Then listen for one group that did not choose to go: who decided for them?"
      }
    ]
  },

  beSurreal: {
    title: "BeSurreal: A Letter With a Ticket Inside",
    desc: "A cabin in Ireland, 1849. A letter arrives from New York, and something falls out of it.",
    intro: "This is a made-up scene, built from things that really happened. It is 1849, in a cabin in the west of Ireland. The potatoes have rotted in the ground again. A letter arrives from your older brother, who left for New York two years ago. He is working on the docks. Folded inside the letter is a ticket: a paid passage from Liverpool to New York, for you. Your mother reads the letter twice. Your little sister asks if she can go too. The rent on the field is due, and the landlord's agent has already turned out the family down the road.",
    detail: "Ireland had 8.2 million people in 1841 and 6.6 million in 1851. More than a million left, and many crossings were paid for by relatives who had gone first.",
    prompt: "Do you go? List the push factors that make you want to leave and the pull factors waiting in New York. Then explain: who really decided, you, your brother, or the blight?"
  },

  skillBuilder: {
    label: "Making Connections practice",
    title: "Connect the Steamship to Return Migration",
    intro: "Topic 6.6's skill is making connections: explaining how one historical development relates to another. A strong connection names both developments and says how one changed the other, with a fact that shows it. Watch the move on an example from everyday life, then make a connection of your own from this topic.",
    steps: [
      { label: "Name the first development", text: "Say what it was, where and when. Example: in the 2000s, phones with cameras and the internet became cheap enough for most teenagers to own." },
      { label: "Name the second development", text: "Say what it was. Example: photo-sharing apps became one of the main ways teenagers talk to each other." },
      { label: "Say how one relates to the other", text: "Explain how the first changed the second, and give a fact that shows it. Example: \"Because nearly every teenager carried a camera that could post a picture in seconds, sharing photos became an easy, everyday way to talk.\"" },
      { label: "Write it in one sentence", text: "Use this frame: \"[First development] relates to [second development] because [how one changed the other], as [a fact] shows.\"" }
    ],
    prompt: "Now make a connection from this topic. Connect the steamship to return migration. First, describe the steamship's change: how long the crossing took in the 1850s under sail, and by the late 1860s by steam (the First & 10 gives both numbers). Second, describe return migration: name ONE group in the reading that came home (Italians from Argentina, Japanese from Hawaii, or Lebanese merchants from the Americas) and say what they came home with. Third, explain how the first development made the second possible. Fourth, write one sentence with the frame. Challenge: make a second connection, between cheap wheat from the Americas and emigration from southern Italy.",
    criteria: [
      "I described the steamship's change with the two crossing times from the reading.",
      "I named one group that came home and what they came home with.",
      "I explained how a faster trip made coming home possible.",
      "I wrote one sentence with the frame."
    ]
  },

  checkpoints: [
    {
      title: "Checkpoint 1: Why They Left, How They Went, Who Decided",
      subtitle: "Checks Learning Targets 1, 2 and 3 and Success Criteria 1, 2 and 3.",
      cardDesc: "How population change and crises like the potato blight pushed people to leave, how steamships and railways sent migrants to cities and let many come home, and who chose to go and who did not.",
      learningTargets: [
        "I can explain how changes in population and in the land pushed people to migrate, in both industrialized and unindustrialized societies, using the Irish famine and one other example.",
        "I can explain how steamships and railways carried migrants to cities and let many of them return home, using Buenos Aires and Italian, Japanese or Lebanese migrants.",
        "I can explain why many people chose freely to migrate, often for work, and how the world economy continued to rely on coerced and semicoerced labor: enslavement, Chinese and Indian indentured servitude, and convict labor."
      ],
      successCriteria: [
        "I can explain what pushed people to leave, with Ireland and the potato blight, and one other society that had few factories (southern China, Mount Lebanon or rural Japan).",
        "I can explain two things steamships and railways changed: migrants went to cities (Buenos Aires), and many could come home (Italian, Japanese or Lebanese migrants).",
        "I can explain who chose to go and why, what an indentured servant agreed to and one way they were not fully free, and one other kind of coerced migration that continued (enslavement or convict labor)."
      ],
      prompt: "Answer in four steps. (1) The push: explain what pushed people to leave: too many people for too little land, a crop failure, war, or falling prices. Use Ireland and the potato blight, and ONE other society with few factories (southern China, Mount Lebanon or rural Japan). Then say in one sentence whether countries with factories sent migrants too. (2) The way: explain TWO things steamships and railways changed, where migrants went and whether they could come home. Use Buenos Aires and one group that came home. (3) Chose to go: name one group that chose to go (the Irish, the Italians or the Lebanese, for example) and say what work pulled them. (4) Bound to go: explain what an indentured servant agreed to, and one way indentured workers were not fully free. Then name one other kind of coerced migration that continued (enslavement or convict labor) with one fact.",
      responseType: "Checkpoint 1",
      skill: "Causation",
      terms: ["migration", "migrate", "migrants", "push", "pull", "population", "grew", "land", "farm", "farms", "plots", "potato", "blight", "famine", "Ireland", "Irish", "1845", "million", "southern China", "Guangdong", "Fujian", "Taiping", "Mount Lebanon", "Lebanese", "silk", "Japan", "Japanese", "taxes", "industrialized", "unindustrialized", "factories", "steamship", "steamships", "steam", "railways", "railroads", "days", "timetable", "cities", "city", "urbanization", "Buenos Aires", "Argentina", "Italy", "Italians", "golondrinas", "return", "came home", "home", "Hawaii", "sugar", "contract", "contracts", "three-year", "work", "jobs", "wages", "chose", "freely", "engineers", "geologists", "merchants", "peddlers", "indenture", "indentured", "five years", "passage", "fined", "jailed", "penalties", "Mauritius", "Trinidad", "British Guiana", "India", "Indian", "Chinese", "Cuba", "Peru", "Macao", "guano", "kidnapped", "eight years", "slavery", "enslaved", "enslavement", "Brazil", "1807", "1888", "convict", "convicts", "Australia", "sentenced", "coerced"],
      focus: ["The push: Ireland, and one society with few factories.", "The way: to cities, and back home.", "Chose to go: one group and the work that pulled them.", "Bound to go: the indenture contract, and one more kind of coerced migration."]
    },
    {
      title: "Checkpoint 2: A Reason to Leave, a Way to Go",
      subtitle: "Checks Learning Target 4 and Success Criterion 4, and Unit 6 Learning Objectives F and G: explain how various environmental and economic factors contributed to the development of varied patterns of migration from 1750 to 1900.",
      cardDesc: "Explain one migration from start to finish: the environmental push, the economic pull, how the migrants traveled, and who decided, then explain how a different migration followed a different pattern.",
      learningTargets: [
        "I can explain how various environmental and economic factors contributed to the development of varied patterns of migration from 1750 to 1900."
      ],
      successCriteria: [
        "I can explain one migration from start to finish: the environmental push, the economic pull, how the migrants traveled, and who decided whether they went."
      ],
      prompt: "Explain how various environmental and economic factors contributed to the development of varied patterns of migration from 1750 to 1900. (1) Choose ONE migration from the topic (the Irish to the United States, Italians to Argentina, Indians to Mauritius or the Caribbean, or Chinese to Cuba or Peru). Explain one environmental factor (too many people for too little land, or a crop failure) that pushed people to leave. (2) Explain one economic factor that pulled them to where they went. (3) Explain how they traveled, using what the reading says about that group's journey (the crossing times, the railways to the ports, or a ship arranged by a recruiter), and say whether many came home. (4) Say who decided whether they went: did they choose, sign a contract, or were they forced? Then name ONE different migration that followed a different pattern, and explain the difference in one or two sentences. Connect each step with because, so, or which led to.",
      responseType: "Checkpoint 2",
      skill: "Causation",
      terms: ["environmental", "economic", "factor", "factors", "push", "pull", "because", "so", "led to", "which led to", "caused", "population", "land", "famine", "blight", "potato", "crop", "war", "prices", "taxes", "work", "jobs", "wages", "plantations", "sugar", "factories", "cities", "planters", "workers", "steamship", "steamships", "railways", "railroads", "faster", "return", "came home", "chose", "freely", "contract", "indenture", "indentured", "forced", "coerced", "enslaved", "convicts", "sentenced", "pattern", "patterns", "different", "Irish", "Ireland", "United States", "Italians", "Argentina", "Buenos Aires", "Japanese", "Hawaii", "Indians", "Mauritius", "Trinidad", "Chinese", "Cuba", "Peru", "guano"],
      focus: ["One environmental push.", "One economic pull.", "How they traveled, and whether many came home.", "Who decided, and how a different migration was different."]
    }
  ],

  images: [],

  evidenceLab: {
    title: "Evidence Lab: Why They Left, and Who Decided",
    task: "The Evidence Lab cards are set in the renderer config.",
    prompt: "See the Evidence Lab cards."
  },

  primarySource: {
    title: "Primary Source: An Indenture Agreement (1912)",
    intro: "A recruiter in India offered these terms to people who might sign up to work on Fiji's sugar plantations, in the Pacific. This form was used in Madras (today Chennai) in 1912, and was printed in English with Tamil and Telugu versions. Terms were much the same in other colonies and other years, though not identical. Some words, in plain English: \"Agent\" means the colony's emigration agent, who hired the recruiter; \"Colony\" means Fiji; \"remuneration\" means pay; \"time-work\" means pay by the day; \"task\" means a set amount of work; \"industrial residence\" means time spent working under the contract.",
    text: "Conditions of Service and Terms of Agreement which the Recruiter is authorized to offer on Behalf of the Agent to Intending Emigrants. 1. Period of Service. - Five years from Date of Arrival in the Colony. 2. Nature of labour. - Work in connection with the Cultivation of the soil or the manufacture of the produce on any plantation. 3. Number of days on which the Emigrant is required to labour in each Week. - Every day, excepting Sundays and authorized holidays. 4. Number of hours in every day during which he is required to labour without extra remuneration. - Nine hours on each of five consecutive days in every week commencing with the Monday of each week, and five hours on the Saturday of each week. 5. ... When employed at time-work every adult male Emigrant above the age of fifteen years will be paid not less than one shilling ... and every adult female Emigrant above that age not less than nine pence ... for every working day of nine hours ... 9. Conditions as to return passage. - Emigrants may return to India at their own expense after completing five years' industrial residence in the Colony. 10. After ten years' continuous residence every emigrant who was above the age of twelve years on introduction into the Colony and who during that period has completed an industrial residence of five years, shall be entitled to a free return passage if he claims it within two years after the completion of the ten years' continuous residence ... 13. Suitable dwelling will be assigned to Emigrants under indenture free of rent and will be kept in good repair by the employers. (Form of Agreement for Intending Emigrants, in force in Madras in 1912; printed in K. L. Gillion, A History of Indian Immigration and Settlement in Fiji, 1958, Appendix F)",
    questions: [
      "List three things the recruiter promises in this agreement. What does the worker give in return?",
      "When can a worker go home for free, and when only by paying the fare? How many years would a worker have to stay in Fiji to get a free passage home?",
      "Under the colony's law, a worker who left the plantation or refused to work could be fined or jailed, but this agreement does not say so. Why might the recruiter leave that out, and how does it change whether signing was a free choice?"
    ]
  },

  beInTheRoom: {
    url: "",
    desc: "See the renderer config."
  }

};
