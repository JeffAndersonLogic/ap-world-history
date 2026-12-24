(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  // Combined lesson: Topics 5.8 and 5.9, closing with 5.10
  // (docs/claude/combined-lessons.md). Every module reuses the verified
  // wording and pictures of the original 5.8, 5.9 and 5.10 pages where it
  // fits; both checkpoints and the Primary Source questions are new, so each
  // asks for both topics, and Checkpoint 2 is 5.10's question. Story:
  // docs/TOPIC-5-89-STORY-DRAFT.md.

  lesson.first10 = {
    ...lesson.first10,
    title: "First & 10: Industrial Society and Calls for Change",
    embedUrl: 'first-and-10-topic-5-89-industrial-society-and-calls-for-change-capture.html?v=pilot-2027-01',
    note: 'Read the First & 10 story, answer the three questions, then return to the lesson path.'
  };

  lesson.map = {
    ...lesson.map,
    key: [
      { label: "Manchester", detail: "The great cotton town. About 23,000 people in a count of 1773 and more than 300,000 by 1851, counting the larger borough. In the 1840s a baby born there could expect to live only about 25 to 28 years." },
      { label: "London", detail: "Cholera killed about 53,000 people in England and Wales in 1848 and 1849. After the \"Great Stink\" of 1858, London built new sewers. The Chartists met on Kennington Common on 10 April 1848 to send their petition for the vote." },
      { label: "New York", detail: "Manhattan grew from about 515,000 people in 1850 to about 1.4 million in 1890, many of them immigrants. In 1890 Jacob Riis wrote that \"three-fourths of its people live in the tenements.\"" },
      { label: "Germany", detail: "Workers' parties united in 1875 and in 1890 won more votes than any other party. Bismarck's government banned socialist meetings from 1878 to 1890 and gave workers health, accident, and old-age insurance in laws of 1883, 1884, and 1889." },
      { label: "The Ottoman Empire", detail: "From 1839 the Tanzimat reforms promised all subjects security and fair taxes, and the state built factories and telegraph lines. A constitution came in 1876, and a parliament first met in 1877; in 1878 Sultan Abdulhamid II shut it down." },
      { label: "Qing China", detail: "From the 1860s, Self-Strengthening officials built arsenals, a navy yard, and a steamship company. In 1898 the Guangxu Emperor's hundred days of reforms were stopped by the Empress Dowager Cixi and officials who opposed them." },
      { label: "Reading the map", detail: "The map shows only the places this lesson names, and the shaded regions are approximate." }
    ]
  };

  lesson.stableImages = {
    map:             '../assets/images/instructional-maps/topic-5-89.svg',
    first10:         '../assets/images/commons/wyld-william-manchester-from-kersal-moor-with-rustic-figures-and-goats-98dd3c.jpg',
    contentDelivery: '../assets/images/topics/5-8/chartist-national-convention-1839.jpg',
    beSurreal:       '../assets/images/commons/powerloom-weaving-in-1835-f81451.jpg',
    skill:           '../assets/images/commons/punch-a-court-for-king-cholera-24597e.png',
    checkpoint1:     '../assets/images/topics/5-9/currier-ives-four-seasons-middle-age-1868.jpg',
    evidence:        '../assets/images/topics/5-9/snow-cholera-map-broad-street-1854.jpg',
    source:          '',
    beInTheRoom:     '../assets/images/topics/5-9/riis-garbage-east-fifth-street-1890.jpg',
    checkpoint2:     '../assets/images/commons/william-edward-kilburn-view-of-the-great-chartist-meeting-on-kenningto-cf2162.jpg'
  };

  lesson.classPresentation = {
    title: "Class Slides: Industrial Society and Calls for Change",
    desc: "What industry changed for working families, who answered and how, and what kept going: then judge how much changed.",
    url: 'presentation-topic-5-89-student.html'
  };

  lesson.beInTheRoom = {
    url: '../beintheroom/unit-5/the-housing-commission.html',
    topicKey: '5.9',
    desc: lesson.beInTheRoom.desc + " Built for Topic 5.9, it joins today's topics: a trade-union leader sits on a government inquiry into the industrial city's housing crisis."
  };

  lesson.skillBuilder = {
    label: "Sourcing practice",
    title: "One City, Two Pictures",
    intro: "Today's lesson joins two stories: how industry changed the city, and how people called for change. The skill is to source a source: explain its point of view (who made it), its purpose (why), its audience (for whom), or its historical situation (when and where), and how that shapes what it says. Two sources can describe the same city very differently and both be telling part of the truth. Watch the move on an example from everyday life, then use it on two descriptions of Manchester.",
    steps: [
      { label: "Name the source and its maker", text: "Say who made it: that is its point of view. Example: two descriptions of the same new school cafeteria. One is in a brochure from the company that built it. The other is a student's post on the school news site." },
      { label: "Ask why, and for whom", text: "Say what the maker wanted (purpose) and who was meant to read it (audience). Example: \"The company wants other schools to buy cafeterias like this one, so it writes for school boards. The student wants classmates to know what lunch is really like.\"" },
      { label: "Ask when and where", text: "Say what was happening when it was made (historical situation). Example: \"The brochure was printed the week the cafeteria opened, before anyone had eaten there. The student wrote after a month of lunches.\"" },
      { label: "Say how it shapes what the source says", text: "Use this frame: \"[Source] says [what], because its maker [point of view, purpose, audience, or situation]: [how that explains it].\" Example: \"The brochure praises the bright new tables and says nothing about the lines, because the company wrote it to sell cafeterias to school boards before anyone had stood in a line.\"" }
    ],
    prompt: "Now do it with two real descriptions of Manchester. Source A: Friedrich Engels, a young German sent to Manchester to work in a cotton business his father partly owned, published a book in Germany, in German, in 1845. In the English translation of 1887 he writes that Manchester is built so that \"a person may live in it for years, and go in and out daily without coming into contact with a working people's quarter or even with workers,\" and that its river, the Irk, is \"coal-black, foul-smelling ... full of debris and refuse.\" Source B: a business directory of Manchester and Salford, a book listing the towns' firms and their addresses, printed in Manchester by Whellan and Company (the copy we can read is dated 1853), opens: \"the innumerable large mills and factories whose tall chimneys shoot up in every direction, betoken the activity, enterprise, and wealth of its inhabitants.\" First, say who made each source and what each says about Manchester. Second, explain the purpose and the audience of each. Third, explain how ONE of these, point of view, purpose, audience, or situation, helps explain why the two describe the same city so differently. Fourth, say which description you think is more accurate about the lives of Manchester's workers, and give one fact from the lesson about the city that supports your choice.",
    criteria: [
      "I said who made each source and what each says about Manchester.",
      "I explained the purpose and the audience of each source.",
      "I explained how one of point of view, purpose, audience, or situation shapes what a source says.",
      "I said which description I think is more accurate, with one fact from the lesson about the city."
    ]
  };

  lesson.checkpoints = [
    {
      title: "Checkpoint 1: New Classes, New Ideas, Old Empires",
      subtitle: "Checks Learning Targets 1 and 2 and Success Criteria 1 and 2.",
      cardDesc: "The two new classes, why women's lives split by class, what Marx and the socialists wanted, and why the Ottoman or Qing government tried to modernize, and who resisted.",
      learningTargets: [lesson.learningTargets[0].target, lesson.learningTargets[1].target],
      successCriteria: [lesson.successCriteria[0].criteria, lesson.successCriteria[1].criteria],
      prompt: "Answer in four steps. (1) Name the two new classes industrialization made, and say where each class's place in society came from. (2) Explain why women and often children in working-class families earned wages, while middle-class women were increasingly kept to the home. Use the reason the College Board gives, and a detail for each class. (3) Explain what socialism meant, and what Karl Marx predicted would happen and called communism. (4) Explain what pushed the Ottoman OR the Qing government to modernize, give ONE reform with a detail, and name ONE person or group who resisted it.",
      responseType: "Checkpoint 1",
      terms: ["middle class", "working class", "wages", "education", "land", "titles", "1832", "women", "children", "income", "domestic service", "mill", "Japan", "62", "household", "Beeton", "1861", "socialism", "Marx", "Communist Manifesto", "1848", "class struggles", "communism", "private property", "discontent", "Ottoman", "Tanzimat", "1839", "constitution", "1876", "Abdulhamid II", "1878", "Qing", "Self-Strengthening", "Li Hongzhang", "Jiangnan", "1865", "Fuzhou", "Woren", "1867", "1898", "Cixi", "resisted"],
      focus: ["The two new classes and where each one's place came from.", "Why women's lives split by class, with the College Board's reason.", "What socialism meant, and what Marx predicted and called communism.", "Why the Ottoman or Qing government modernized, one reform, and who resisted."]
    },
    {
      title: "Checkpoint 2: How Much Did Industry Change Life?",
      subtitle: "Checks Learning Targets 3 and 4 and Success Criteria 3 and 4, and Unit 5 Learning Objectives I, J, and K: the causes and effects of calls for change, how industrialization changed social hierarchies and standards of living, and the extent to which industrialization brought change from 1750 to 1900.",
      cardDesc: "A claim about how much industrialization changed life for working families, with one challenge of rapid urbanization, one response to the problems of industrial life, one continuity, and how they connect.",
      learningTargets: [lesson.learningTargets[2].target, lesson.learningTargets[3].target],
      successCriteria: [lesson.successCriteria[2].criteria, lesson.successCriteria[3].criteria],
      prompt: "How much did industrialization change life for working families between 1750 and 1900? (1) Write a claim that takes a side: a great extent, a limited extent, or greatly in some ways and little in others. (2) Explain ONE challenge of rapid urbanization that changed working families' daily lives (pollution, poverty, crime, disease, crowded housing, or no sewers), with a detail. (3) Explain ONE response: a union, a workers' party, or a reform. Say who pushed it and what it changed by 1900, with a detail. (4) Explain ONE thing that kept going in the ladder of rank or in women's lives, with a detail. (5) Explain how your change and your response connect, and say how much life changed, and for whom.",
      responseType: "Checkpoint 2",
      skill: "Continuity and Change",
      terms: ["extent", "change", "continuity", "kept going", "for some", "working class", "wages", "women", "children", "urbanization", "pollution", "poverty", "crime", "cholera", "housing", "tenement", "sewers", "Manchester", "300,000", "life expectancy", "New York", "union", "Trades Union Congress", "ten hours", "Chartists", "vote", "Labour Party", "reform", "Reform Act", "1867", "Factory Act", "Mines Act", "Education Act", "Great Stink", "Bismarck", "insurance", "Salisbury", "ladder", "paid less"],
      focus: ["Take a side on how much life changed.", "One challenge of rapid urbanization, with a detail.", "One response, who pushed it, and what it changed.", "One continuity: the ladder or women's lives.", "Connect them: how much changed, and for whom."]
    }
  ];

  // ── Module 07, Evidence Lab ───────────────────────────────────────────────
  lesson.evidenceLab = {
    title: "Evidence Lab: What Changed, and Who Answered?",
    task: "Choose at least two evidence cards. For each, say what kind of source it is and who made it (if the caption says), name one precise detail rather than summarizing it, explain whether that detail shows a change industry brought to society or an answer people gave to it, and say how its maker's point of view or purpose shapes what it shows. The caption identifies the source; it does not supply your conclusion.",
    prompt: "Make a claim about how much industrialization changed life between 1750 and 1900, or how people answered those changes. Support it with evidence from at least two cards."
  };

  lesson.images = [
    {
      title: "The Four Seasons of Life: Middle Age, about 1868",
      alt: "A lithograph of a comfortable house: a father in a straw hat comes in from the porch and lifts a baby from its mother's arms, while a boy plays with a dog, a little girl runs toward them, and an older girl comes down the stairs with a doll.",
      url: "../assets/images/topics/5-9/currier-ives-four-seasons-middle-age-1868.jpg",
      sourceUrl: "https://www.loc.gov/pictures/item/92500887/",
      caption: "A lithograph sold by Currier & Ives, a New York firm that printed cheap pictures for people to hang at home, about 1868. Its title is \"The Four Seasons of Life: Middle Age, 'The Season of Strength.'\" Library of Congress.",
      prompt: "NOTICE who comes in from outside and who is already in the house. INFER what this print says a husband's and a wife's roles should be. A picture sold to decorate homes: does it show how every family lived, or an ideal?"
    },
    {
      title: "Sewing Pants for the Trade, New York, about 1890",
      alt: "An old photograph of an older woman in a headscarf and two girls sitting by a window in a bare room, each sewing a pair of dark trousers on her lap.",
      url: "../assets/images/topics/5-9/riis-sewing-pants-gotham-court-1890.jpg",
      sourceUrl: "https://www.loc.gov/pictures/item/2002710299/",
      caption: "A photograph by Jacob Riis, a New York reporter, titled \"Sewing pants for the trade in a Gotham Court 'flat,' about 1890\": a woman and two girls sewing trousers at home, paid by the piece, in a tenement. Library of Congress.",
      prompt: "NOTICE who is working, where, and on what. INFER why this family's women and girls are earning. Riis chose and set up his photographs to persuade readers: what would you want to know that the picture cannot tell you?"
    },
    {
      title: "John Snow's Cholera Map, 1854",
      alt: "A street map of part of Soho, London, with small black bars stacked along the streets, thickest around a pump marked on Broad Street.",
      url: "../assets/images/topics/5-9/snow-cholera-map-broad-street-1854.jpg",
      sourceUrl: "https://wellcomecollection.org/works/uxgfjt62",
      caption: "A map by the physician John Snow of cholera deaths in Soho, London, in 1854, printed in a report of 1855. Each small black bar is one death; the pumps are marked. Wellcome Collection.",
      prompt: "NOTICE where the black bars cluster and what sits in the middle of them. INFER what Snow concluded about how cholera spread. What does this map show about the infrastructure of a crowded city?"
    },
    {
      title: "\"Capital and Labour,\" Punch, 1843",
      alt: "A two-part cartoon divided by a chain. In the upper part, a thin, well-dressed man lounges in a fine armchair holding a wine glass while a footman in livery waits with a tray, and a lady and a lapdog rest on cushions nearby. In the lower part, inside a mine, thin men, women, and small children crawl through tunnels, haul carts, and huddle in rags, some on crutches, while a stout man sits on sacks marked GOLD. At the left, a woman leans on an anchor beside a small winged figure.",
      url: "../assets/images/commons/punch-1843-reichtum-und-armut-7927a6.png",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Punch_1843_-_Reichtum_und_Armut.png",
      caption: "A cartoon by R. J. Hamerton, signed \"Shallabala,\" printed in the London magazine Punch in 1843 (volume 5, page 49), the year after the Mines Act of 1842 barred women, girls, and boys under ten from working inside mines.",
      prompt: "NOTICE what is happening in the upper half and the lower half, and how they are joined. INFER the argument the cartoonist is making about where wealth comes from. A comic magazine read by the comfortable middle class: what does that tell you about who was being asked to care?"
    },
    {
      title: "The Chartist Meeting on Kennington Common, 1848",
      alt: "An early photograph, pale and slightly blurred, of a huge crowd of men in top hats and caps filling an open field, with a small flag on a pole near the middle, a tall factory chimney and long low buildings behind, and a large pale building on the right.",
      url: "../assets/images/commons/william-edward-kilburn-view-of-the-great-chartist-meeting-on-kenningto-cf2162.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:William_Edward_Kilburn_-_View_of_the_Great_Chartist_Meeting_on_Kennington_Common_-_Google_Art_Project.jpg",
      caption: "A daguerreotype (an early kind of photograph) by William Edward Kilburn of the Chartists' great meeting on Kennington Common, London, on 10 April 1848, held to send their third petition for the vote to Parliament. It is one of a pair that Prince Albert, Queen Victoria's husband, bought in 1848. Royal Collection.",
      prompt: "NOTICE how many people are there and how they are dressed. INFER what kind of movement this was and who was in it. The pictures were bought by the Queen's husband: why might a royal family want a picture of this crowd?"
    },
    {
      title: "Inside the Imperial Fez Factory, Istanbul, 1880s",
      alt: "An old black-and-white photograph of a long factory hall. Leather belts run at angles from wheels on the ceiling down to rows of machines, and finished brimless hats sit on the workbenches in the front.",
      url: "../assets/images/topics/5-8/ottoman-imperial-fez-factory-interior-1880s.jpg",
      sourceUrl: "https://www.loc.gov/pictures/item/2003675899/",
      caption: "A photograph by Abdullah Frères, made between 1880 and 1893 for one of Sultan Abdulhamid II's albums, of the inside of the Imperial Fez Factory in Istanbul, the state's factory for fezzes (brimless red hats) and army uniforms. The state had opened a fez factory in the 1830s; steam engines were installed from 1843, and machines from Britain, France, and Belgium followed over the next years. Library of Congress.",
      prompt: "NOTICE how the machines are powered and what they are making. INFER what this shows about the Ottoman government's plans for its economy and its army. The sultan's own album: what might it leave out?"
    }
  ];

})();
