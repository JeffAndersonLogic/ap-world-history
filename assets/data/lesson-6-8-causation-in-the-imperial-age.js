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
 * Topic 6.8, Causation in the Imperial Age. Hand-owned since the 2026-12-15
 * build, as 6.1's to 6.7's lesson data are: scripts/build-unit6.js no longer
 * writes this file, and still writes 6.8's renderer config (Evidence Lab cards,
 * class presentation), First & 10 and shell. 6.8 is the unit's summary topic, so
 * it has no BeInTheRoom scenario (Jeff, 2026-11-11).
 *
 * Built from the CED (scripts/lib/ced-source/unit-6.js, p. 124) and
 * docs/TOPIC-6-8-STORY-DRAFT.md. Every material claim on this page is a row in
 * docs/TOPIC-6-8-CLAIM-LEDGER.md.
 */
window.BEHISTORICAL_LESSON = {

  meta: {
    course: "AP WORLD HISTORY",
    unit: "Unit 6: Consequences of Industrialization",
    topic: "Topic 6.8",
    title: "Causation in the Imperial Age",
    subtitle: "Explain the relative significance of the effects of imperialism from 1750 to 1900.",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },

  learningTargets: [
    {
      target: "I can explain four effects of imperialism from 1750 to 1900 (new rulers, a world economy built around the factories, pushback that built and kept states, and people on the move) with one piece of evidence for each.",
      kc: "KC-5.1, KC-5.2, KC-5.3 and KC-5.4, the four effects"
    },
    {
      target: "I can measure how significant an effect was with a yardstick (how many people or places it reached, how long it lasted, how deep it went) and explain why a ranking changes when the yardstick changes.",
      kc: "Unit 6 Learning Objective I, relative significance"
    },
    {
      target: "I can explain how one effect of imperialism helped cause another.",
      kc: "Causation, effects that helped cause other effects"
    },
    {
      target: "I can argue which effect of imperialism mattered most, then corroborate, qualify or modify my claim with evidence that agrees or argues back.",
      kc: "Skill 6.D, Argumentation"
    }
  ],

  successCriteria: [
    {
      criteria: "I can name the four effects and give one accurate piece of evidence from the reading for each.",
      kc: "The four effects"
    },
    {
      criteria: "I can measure one effect with two yardsticks, with evidence for each, and explain how a second effect's rank changes when the yardstick changes.",
      kc: "Yardsticks"
    },
    {
      criteria: "I can explain one effect helping to cause another as a chain: \"Because ___, ___, which led to ___.\"",
      kc: "Causation"
    },
    {
      criteria: "I can write a claim with a sentence frame adapted from the College Board's and use one piece of evidence that argues back to qualify or modify it.",
      kc: "Argumentation"
    }
  ],

  collegeBoardKeyConcepts: [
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

  stableImages: {
    map:             '../assets/images/instructional-maps/topic-6-8.svg',
    first10:         '../assets/images/module-art/unit-6/topic-6-8/first10.svg',
    contentDelivery: '../assets/images/module-art/unit-6/topic-6-8/contentdelivery.svg',
    beSurreal:       '../assets/images/module-art/unit-6/topic-6-8/besurreal.svg',
    skill:           '../assets/images/module-art/unit-6/topic-6-8/skill.svg',
    checkpoint1:     '../assets/images/module-art/unit-6/topic-6-8/checkpoint1.svg',
    evidence:        '../assets/images/module-art/unit-6/topic-6-8/evidence.svg',
    source:          '../assets/images/module-art/unit-6/topic-6-8/source.svg',
    beInTheRoom:     '../assets/images/module-art/unit-6/topic-6-8/beintheroom.svg',
    checkpoint2:     '../assets/images/module-art/unit-6/topic-6-8/checkpoint2.svg'
  },

  map: {
    title: "Map: Four Effects of Imperialism, 1750 to 1900",
    intro: "This map puts the four effects of this topic on one world, using places you met in Topics 6.2 to 6.7. Each effect has its own colour: bronze for new rulers, green for the world economy in lands that kept their own governments, plum for pushback that kept a state, and blue for people on the move. The numbered arrows join two places; they are not routes.",
    url: "../assets/images/instructional-maps/topic-6-8.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-6-8.svg",
    caption: "BeHistorical reference map. Arrows join two places; they are not routes. Places are approximate.",
    notes: [
      "Find the bronze areas, India and the Congo. Both got new rulers: the British in India, King Leopold's agents in the Congo.",
      "Find the green areas, China and Argentina. Both kept their own governments, yet the world economy reached both.",
      "Find the green arrows. Arrow 1 carries Congo rubber to Antwerp, in Belgium; arrow 2 carries Argentine beef to Britain. Find Liverpool, where raw goods came in.",
      "Find Ethiopia, in plum. At Adwa in 1896 its army defeated an Italian army, and it stayed independent. Then find the dot for Bombay, inside bronze India, where the Indian National Congress first met in 1885: pushback inside a colony.",
      "Find the blue arrows: Indians to Trinidad, Chinese to San Francisco, Irish to the United States. Arrow 4 leaves the right edge of the map: the right edge and the left edge are the same ocean."
    ],
    key: [
      { label: "Bronze: new rulers", detail: "British India and King Leopold's Congo: places where outsiders made the laws and collected the taxes. The dot for Bombay, inside British India, marks where the Indian National Congress first met, in 1885." },
      { label: "Green: the world economy", detail: "China and Argentina show it reaching lands that kept their own governments; the green arrows carry Congo rubber to Antwerp and Argentine beef to Britain." },
      { label: "Plum: pushback that kept a state", detail: "Ethiopia, independent after its victory at Adwa in 1896." },
      { label: "Blue arrows: people on the move", detail: "Indians to Trinidad, Chinese to San Francisco's Chinatown, Irish to the United States." }
    ],
    prompt: "Choose bronze, green or blue. Which effect does it show? Name two places on the map where it appears. Then choose one place on the map that shows two effects at once, and explain how."
  },

  deepReading: {
    title: "Weighing the Effects of Empire",
    desc: "A deeper companion on how historians decide which effect of imperialism mattered most: why the answer depends on the yardstick, how one effect helped set off another, and how a strong claim takes in the evidence that argues against it. Optional.",
    url: "deep-reading-topic-6-8-causation-in-the-imperial-age.html"
  },

  first10: {
    title: "First & 10: Which Change Mattered Most?",
    embedUrl: "first-and-10-topic-6-8-causation-in-the-imperial-age-capture.html",
    note: "Read the First & 10 story, answer the three questions, then return to the 6.8 lesson path."
  },

  lecture: {
    title: "Lecture: Which Change Mattered Most?",
    intro: "Topic 6.8 adds no new empire and no new war. It asks you to judge: of all the things imperialism changed between 1750 and 1900, which mattered most? These cards measure four effects with three yardsticks, then test an argument. Weigh it, don't list it.",
    segments: [
      {
        title: "Today You Are the Judge",
        bullets: [
          "**Relative significance:** not only what an effect changed, but how much it mattered compared with the others. A list of effects is not an answer.",
          "**A yardstick** is a measure you use to compare things fairly. This topic uses three: **How many** people or places did it reach? **How long** did it last? **How deep** did it go, into everyday life and into who made the decisions?",
          "**Four effects**, one for each of the unit's big ideas: new rulers, a world economy built around the factories, pushback, and people on the move."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "New Rulers",
        bullets: [
          "**Bigger empires and new colonies:** in 1870 European states held mostly trading posts on Africa's coasts, apart from French Algeria and Britain's Cape Colony and Natal in the south. By 1914 only Ethiopia and Liberia were independent. Japan took Taiwan in 1895; the United States took the Philippines in 1898.",
          "**How many:** in British India around 1900, about a thousand British men at the top of the civil service, with Indian clerks and an army of mostly Indian soldiers, ruled about 230 million people directly. Indian princes, under British oversight, ruled about 60 million more.",
          "**How deep:** new rulers decided the laws, the taxes and the borders. No African state was invited to the Berlin Conference. In King Leopold's Congo, agents forced villages to bring in rubber.",
          "**The limit:** China, the country with the most people in the world, kept its emperor. Argentina, independent since 1816, was no one's colony."
        ],
        image: {
          title: "The Berlin Conference, 1884",
          url: "../assets/images/commons/kongokonferenz-e96b3e.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Kongokonferenz.jpg",
          caption: "A wood engraving of the Berlin Conference after a drawing by the German artist Adalbert von Roessler, published in the magazine Über Land und Meer in 1884 or 1885. The delegates' names are printed under the picture."
        }
      },
      {
        title: "A World Economy Built Around the Factories",
        bullets: [
          "**Export economy:** a place that grew, gathered or dug a few products to sell abroad. Britain's imports of West African palm oil rose from under 200 tons a year in the late 1790s to more than 30,000 tons a year by the early 1850s.",
          "**Congo rubber:** exports worth about £6,000 in 1886 and over £1,100,000 in 1900. Egypt grew cotton, Peru dug guano, South Africa mined diamonds, Argentina shipped beef.",
          "**Who set the terms:** India sent raw cotton to Britain and bought back British factory cloth. China lost the power to set its own tariffs after the Opium Wars. British money owned most of Argentina's railways by the early 1900s.",
          "**Cheaper and more goods:** factories kept improving how they made things, so goods such as cloth and soap became easier to find, cheaper, and came in more kinds.",
          "**\"For some\":** the College Board says industrial capitalism raised the standard of living \"for some.\" The people who gathered the rubber and grew the cotton mostly did not set the price."
        ],
        image: {
          title: "Dock 1 of the Madero port, Buenos Aires, about 1900",
          url: "../assets/images/commons/puerto-madero-silos-1900-fec157.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Puerto_madero_silos_1900.jpg",
          caption: "Photograph, about 1900, photographer unknown. Brick warehouses and hydraulic cranes along Dock 1 (the sign reads \"DIQUE-1 SECCION-4\"), with horse-drawn carts on the quay."
        }
      },
      {
        title: "Pushback, and New States",
        bullets: [
          "**Resistance:** every way people pushed back against outside rule. The College Board's Key Concept on \"revolution and rebellion\" begins with the revolutions of Unit 5, such as Haiti's, and in Unit 6 it also covers the movements and rebellions against empire.",
          "**Fought:** the East India Company's rule angered many people in northern India, and in 1857 its Indian soldiers and many others rose against it. The rising failed, and in 1858 Parliament ended the Company's rule, and the Crown took over the government of British India. At Adwa on 1 March 1896, Emperor Menelik II's army defeated an Italian army, and Ethiopia stayed independent.",
          "**Built:** the Sokoto Caliphate, the Zulu Kingdom, the Cherokee Nation with its written constitution of 1827, and the Mahdist state in Sudan (1885 to 1898). Sokoto and the Zulu Kingdom grew mostly from causes of their own, before European rule reached them.",
          "**Asked who had the right to rule:** in December 1885, 72 delegates met in Bombay as the Indian National Congress, which in the next century would lead India's movement for independence."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "People on the Move",
        bullets: [
          "**Three great streams:** a historian who added up long-distance migrations from 1846 to 1940 found roughly fifty million journeys in each: Europeans to the Americas; Indians and southern Chinese to Southeast Asia, the Indian Ocean and the South Pacific; and northern Chinese, Russians, Koreans and Japanese to Manchuria, Siberia and Central Asia. Those counts run past 1900.",
          "**Indenture:** a contract that bound a worker to one employer for a set number of years in return for the voyage. More than a million Indians went overseas under it between 1834 and 1917.",
          "**Both ends changed:** women in Sicily and Taishan took on roles men had held; migrants built ethnic enclaves from San Francisco to Singapore; and many receiving societies built walls of law, from the Chinese Exclusion Act (1882) to Australia's dictation test (1901)."
        ],
        image: {
          title: "Indian workers in Trinidad, photographed by Félix Morin, late 1800s",
          url: "../assets/images/commons/felix-morin-coolies-trinidad-3099109878-cc6a73.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Felix_Morin_-_Coolies,Trinidad_3099109878.jpg",
          caption: "Photograph by Félix Morin, a photographer working in Trinidad in the late 1800s: men, women and children standing and sitting in front of a rock face. The photographer titled it with \"coolies\", the word Europeans then used for Asian contract workers; it is an insult today."
        }
      },
      {
        title: "The Ranking Changes with the Yardstick",
        bullets: [
          "**By how many places:** the world economy comes first. It reached lands that kept their own governments, like China and Argentina. Which effect reached the most **people** is an open question: nobody counted.",
          "**By how deep:** new rulers come first where conquest came. People lost the right to make their own laws.",
          "**By how long:** it is close. The pattern of trade, the Congress's question and the enclaves all outlasted 1900.",
          "**Tied together:** factories wanted raw materials and buyers; states and companies took land to get them; people pushed back; plantations and mines pulled millions of migrants. So the world economy **helped set off** the other effects. That is a reason you have to argue, not a fact you can look up."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      },
      {
        title: "Let the Evidence Argue Back",
        bullets: [
          "**Claim:** the most significant effect of imperialism was a new world economy built around the factories, because it reached the most places.",
          "**Corroborate** (find evidence that agrees): it reached China, Argentina, Egypt, the Niger Delta and the Congo.",
          "**Qualify** (limit the claim to fit evidence that argues back): reaching a place is not ruling it. Where conquest came, as in the Congo and India, new rulers went deeper.",
          "**Modify** (rewrite the claim to fit all the evidence): add the part that argued back. Other rankings can be defended, by their yardstick and their evidence.",
          "**What comes next:** the empires were built in competition, and by 1914 that competition helped push the powers toward war. That is Unit 7."
        ],
        image: { title: "", url: "", sourceUrl: "", caption: "BeHistorical topic artwork, not a historical picture." }
      }
    ],
    videos: [
      {
        title: "Heimler's History: AP World Topic 6.8, Causation in the Imperial Age (search)",
        url: "https://www.youtube.com/results?search_query=Heimler+AP+World+6.8+causation+in+the+imperial+age",
        prompt: "Listen for the effects of imperialism the video names. Which one does it treat as most significant, and what yardstick does it use, even if it never says the word?"
      }
    ]
  },

  beSurreal: {
    title: "BeSurreal: The Editor's Question",
    desc: "Bombay, the first day of 1901. Your editor wants one article on the biggest change of the last hundred years, and one headline, not four.",
    intro: "This is a made-up scene, built from things that really happened. It is the first day of January 1901, in Bombay, the port city in western India where the Indian National Congress first met in 1885. You write for a newspaper there. Your editor drops a note on your desk: a new century begins today, and the paper wants one article on the biggest change the last hundred years brought to the world. From the office window you can see the harbor, where bales of raw cotton go out and bales of British factory cloth come in. A steamer at the dock is taking on passengers who are going overseas to work. On your desk is a report of the Congress, which met again last month, as it has every December since 1885, and beside it a new tax notice from the British government of Bombay. Your editor wants one headline, not four.",
    detail: "Your four choices are this topic's four effects: new rulers, a world economy built around the factories, pushback, and people on the move. Every one of them can be seen from your desk. The hard part is choosing.",
    prompt: "Write your headline and the first two sentences of your article. Name your yardstick: how many people or places the change reached, how long it lasted, or how deep it went. Then write the one sentence your editor might use to argue back, and say how you would answer it."
  },

  skillBuilder: {
    label: "Argumentation practice",
    title: "Make a Claim, Then Let It Argue Back",
    intro: "Topic 6.8's skill is argumentation: making a claim, then testing it with other evidence. You corroborate (find evidence that agrees), qualify (limit the claim to fit evidence that argues back) and modify (rewrite the claim so it fits all of it). Watch the three moves on an example from everyday life, then make them on this topic.",
    steps: [
      { label: "Make a claim", text: "Say what you think and why. Example: \"Maya is the best player on our basketball team, because she scores the most points.\"" },
      { label: "Corroborate", text: "Find other evidence that agrees. Example: she also scored the most points in last year's playoffs, so the claim holds in a second season." },
      { label: "Qualify", text: "Find evidence that argues back, and limit the claim to fit it. Example: Jordan gets the most rebounds and assists. Points are only one yardstick, so the claim holds only for scoring." },
      { label: "Modify", text: "Rewrite the claim so it fits all the evidence. Example: \"Maya is our best scorer, two seasons running, but Jordan does more of everything else, so the team's best player depends on what you measure.\"" }
    ],
    prompt: "Now make the three moves on this claim: \"The most significant effect of imperialism was new rulers, because they went the deepest.\" (1) Corroborate: give one piece of evidence from this topic that agrees. (2) Qualify: give one piece of evidence that argues back, and say how it limits the claim. (3) Modify: rewrite the claim in one sentence that fits all your evidence.",
    criteria: [
      "I gave one piece of evidence that agrees with the claim.",
      "I gave one piece of evidence that argues back, and said how it limits the claim.",
      "I rewrote the claim in one sentence that fits all my evidence.",
      "I used evidence from this topic, not only opinion."
    ]
  },

  checkpoints: [
    {
      title: "Checkpoint 1: Four Effects, Three Yardsticks",
      subtitle: "Checks Learning Targets 1 and 2 and Success Criteria 1 and 2.",
      cardDesc: "Explain the four effects of imperialism with evidence, then measure one with two yardsticks and show how a ranking changes when the yardstick changes.",
      learningTargets: [
        "I can explain four effects of imperialism from 1750 to 1900 (new rulers, a world economy built around the factories, pushback that built and kept states, and people on the move) with one piece of evidence for each.",
        "I can measure how significant an effect was with a yardstick (how many people or places it reached, how long it lasted, how deep it went) and explain why a ranking changes when the yardstick changes."
      ],
      successCriteria: [
        "I can name the four effects and give one accurate piece of evidence from the reading for each.",
        "I can measure one effect with two yardsticks, with evidence for each, and explain how a second effect's rank changes when the yardstick changes."
      ],
      prompt: "Answer in three steps. (1) The four effects: name the four effects of imperialism in this topic (new rulers, a world economy built around the factories, pushback, people on the move), and give one piece of evidence from the reading for each. (2) Measure one: choose ONE effect and measure it with TWO yardsticks (how many people or places it reached, how long it lasted, how deep it went), with one piece of evidence for each. (3) Change the yardstick: in class, new rulers moved up when the yardstick changed to how deep. Choose a different effect, pushback or people on the move, and explain how its rank changes from one yardstick to another.",
      responseType: "Checkpoint 1",
      skill: "Causation",
      terms: ["new rulers", "rulers", "colony", "colonies", "empire", "empires", "direct rule", "British India", "India", "230 million", "Berlin Conference", "Congo", "Leopold", "Taiwan", "Philippines", "Ethiopia", "Liberia", "world economy", "economy", "export economy", "factories", "raw materials", "palm oil", "rubber", "cotton", "guano", "beef", "Argentina", "China", "tariffs", "Egypt", "standard of living", "for some", "pushback", "resistance", "rebellion", "1857", "Adwa", "1896", "Menelik", "Sokoto", "Zulu", "Cherokee", "Mahdist", "Congress", "Indian National Congress", "1885", "migration", "migrants", "people on the move", "indenture", "indentured", "Trinidad", "Chinatown", "enclave", "Exclusion Act", "fifty million", "yardstick", "how many", "how long", "how deep", "most", "first", "rank", "ranking", "significant", "significance"],
      focus: ["The four effects, with one piece of evidence each.", "One effect measured with two yardsticks.", "Pushback or people on the move, ranked by two different yardsticks."]
    },
    {
      title: "Checkpoint 2: Which Change Mattered Most?",
      subtitle: "Checks Learning Targets 3 and 4 and Success Criteria 3 and 4, and Unit 6 Learning Objective I: explain the relative significance of the effects of imperialism from 1750 to 1900.",
      cardDesc: "Make a claim about which effect of imperialism mattered most, explain how it helped cause another effect, and rewrite your claim to fit the evidence that argues back.",
      learningTargets: [
        "I can explain how one effect of imperialism helped cause another.",
        "I can argue which effect of imperialism mattered most, then corroborate, qualify or modify my claim with evidence that agrees or argues back."
      ],
      successCriteria: [
        "I can explain one effect helping to cause another as a chain: \"Because ___, ___, which led to ___.\"",
        "I can write a claim with a sentence frame adapted from the College Board's and use one piece of evidence that argues back to qualify or modify it."
      ],
      prompt: "Explain the relative significance of the effects of imperialism from 1750 to 1900. (1) Claim: the class example ranked the world economy first, so choose one of the other three effects: new rulers, pushback, or people on the move. Finish the sentence \"While imperialism had many effects, including ___, the most significant was ___ because ___.\" Name your yardstick: how many, how long or how deep. (2) Cause: explain how the effect you chose helped cause another effect, as a chain: \"Because ___, ___, which led to ___.\" (3) Argue back: give one piece of evidence that argues against your claim, then rewrite your claim so it fits that evidence too. Any of those three can be defended; a ranking is defended by its yardstick and its evidence.",
      responseType: "Checkpoint 2",
      skill: "Causation",
      terms: ["while", "many effects", "including", "most significant", "because", "so", "led to", "which led to", "caused", "helped cause", "set off", "yardstick", "how many", "how long", "how deep", "new rulers", "world economy", "economy", "factories", "raw materials", "pushback", "resistance", "people on the move", "migration", "migrants", "indenture", "colony", "conquest", "Congo", "India", "China", "Argentina", "Ethiopia", "Adwa", "Congress", "rubber", "cotton", "plantations", "mines", "workers", "corroborate", "qualify", "modify", "argues back", "however", "but", "although", "rewrite", "evidence"],
      focus: ["A claim with the sentence frame and a yardstick.", "A chain: how your effect helped cause another.", "Evidence that argues back, and the rewritten claim."]
    }
  ],

  images: [],

  evidenceLab: {
    title: "Evidence Lab: Which Change Mattered Most?",
    task: "The Evidence Lab cards are set in the renderer config.",
    prompt: "See the Evidence Lab cards."
  },

  primarySource: {
    title: "Primary Source: Dadabhai Naoroji Weighs British Rule (1871)",
    intro: "Dadabhai Naoroji (1825 to 1917) was an Indian merchant, teacher and writer from Bombay who later helped found the Indian National Congress. In a statement dated 1871 he set out, like an accountant, the benefits and the \"detriments\" (harms) of British rule in India, and then added them up. He was arguing that British rule was draining India's wealth. Below are parts of his list and his summary, quoted exactly; \"...\" marks words left out.",
    attribution: "Dadabhai Naoroji, \"The Benefits of British Rule,\" 1871, in Essays, Speeches, Addresses and Writings (Bombay: Caxton Printing Works, 1887), as given in the Internet Modern History Sourcebook, Fordham University",
    text: "<strong>The Benefits of British Rule</strong><br><br>Politically: Peace and order. Freedom of speech and liberty of the press. ... Security of life and property. ... Equal justice between man and man (sometimes vitiated by partiality to Europeans). ...<br><br>Materially: Loans for railways and irrigation. Development of a few valuable products, such as indigo, tea, coffee, silk, etc. Increase of exports. Telegraphs.<br><br><strong>The Detriments of British Rule</strong><br><br>Politically: Repeated breach of pledges to give the natives a fair and reasonable share in the higher administration of their own country ...<br><br>Materially: The political drain, up to this time, from India to England ... The consequent continuous impoverishment and exhaustion of the country ... The famines that were in their power to prevent ... An increase of exports without adequate compensation; loss of manufacturing industry and skill.<br><br><strong>Summary</strong><br><br>To sum up the whole, the British rule has been: morally, a great blessing; politically, peace and order on one hand, blunders on the other; materially, impoverishment, relieved as far as the railway and other loans go. The natives call the British system \"Sakar ki Churi,\" the knife of sugar. That is to say, there is no oppression, it is all smooth and sweet, but it is the knife, notwithstanding.",
    sourceNote: "Word help: <em>vitiated by partiality to Europeans</em> means spoiled by favoring Europeans. <em>Breach of pledges</em> means broken promises. <em>Natives</em> here means Indians. <em>Higher administration</em> means the top government jobs. <em>The political drain</em> is Naoroji's name for wealth flowing out of India to Britain. <em>Impoverishment</em> means being made poor. <em>Without adequate compensation</em> means without being paid enough in return.",
    sourceLinks: [
      { label: "Fordham University, Internet Modern History Sourcebook", url: "https://sourcebooks.fordham.edu/mod/1871britishrule.asp" }
    ],
    questions: [
      "Find one benefit and one detriment in Naoroji's list. Which of this topic's four effects (new rulers, a world economy built around the factories, pushback, people on the move) does each one belong to?",
      "Naoroji weighs British rule three ways: morally, politically and materially. By which one does he judge it most harshly? Quote the words that show it.",
      "Naoroji wrote to argue that British rule was taking India's wealth. How does that purpose shape his list? Give one way it makes him a strong witness to how deep the effects of empire went, and one limit of using him as evidence."
    ]
  },

  beInTheRoom: {
    url: "",
    desc: "Topic 6.8 is the unit's summary topic, so it has no BeInTheRoom scenario."
  }

};
