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

// Combined lesson: Topics 5.5 and 5.7 on one page (docs/claude/combined-lessons.md).

// Combined lesson: Topics 5.8 and 5.9, closing with 5.10, on one page
// (docs/claude/combined-lessons.md). meta.topic is the internal id; students
// see "Topics 5.8 and 5.9, with 5.10", which the renderer derives from
// scripts/lib/combined-lessons.js. Story: docs/TOPIC-5-89-STORY-DRAFT.md.
// The original 5.8, 5.9 and 5.10 pages are untouched.
window.BEHISTORICAL_LESSON = {

  meta: {
    course: "AP WORLD HISTORY",
    unit: "Unit 5: Revolutions",
    topic: "Topic 5.89",
    title: "Industrial Society and Calls for Change",
    subtitle: "Industry rebuilt the ladder of rank and packed people into cities that could not keep up. Workers, thinkers, reformers, and governments answered, and the Ottoman and Qing governments reformed under pressure from the industrial powers. Life changed greatly for working families, but the ladder was still a ladder.",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },

  learningTargets: [
    {
      target: "I can explain how industrialization rebuilt the ladder of rank, with a new middle class and industrial working class, and why women and often children in working-class families earned wages while middle-class women were increasingly limited to the home.",
      kc: "KC-5.1.VI.A; KC-5.1.VI.B",
      theme: "Social Interactions and Organization"
    },
    {
      target: "I can explain how discontent with who held power encouraged socialism and the communism of Karl Marx, and why the Ottoman and Qing governments tried to modernize their economies and armies, and who resisted.",
      kc: "KC-5.3.IV.A.ii; KC-5.1.V.B",
      theme: "Social Interactions and Organization"
    },
    {
      target: "I can explain the challenges of rapid urbanization, and how workers' unions, movements, and parties, and political, social, educational, and urban reforms, answered the changes industrial capitalism brought.",
      kc: "KC-5.1.VI.C; KC-5.1.V.A; KC-5.1.V.D",
      theme: "Social Interactions and Organization"
    },
    {
      target: "I can make an argument about the extent to which industrialization changed life between 1750 and 1900, using a change, a response to it, and a continuity.",
      kc: "Unit 5: Learning Objective K; KC-5.1",
      theme: "Continuity and Change"
    }
  ],

  successCriteria: [
    {
      criteria: "I can name the two new classes and say where each one's place came from, and explain why working-class women and children earned wages while middle-class women were increasingly kept to the home, with a detail for each class.",
      kc: "KC-5.1.VI.A; KC-5.1.VI.B",
      theme: "Social Interactions and Organization"
    },
    {
      criteria: "I can explain what socialism meant and what Marx predicted and called communism, and explain what pushed the Ottoman or Qing government to modernize, with one reform and one person or group who resisted it.",
      kc: "KC-5.3.IV.A.ii; KC-5.1.V.B",
      theme: "Social Interactions and Organization"
    },
    {
      criteria: "I can name a challenge of rapid urbanization with a detail, and explain how one union, workers' party, or reform (political, social, educational, or urban) answered a problem of industrial life, and who pushed it.",
      kc: "KC-5.1.VI.C; KC-5.1.V.A; KC-5.1.V.D",
      theme: "Social Interactions and Organization"
    },
    {
      criteria: "I can write a claim that judges how much industrialization changed life for working families, and support it with one challenge of city life, one response to it, one continuity in the ladder of rank or women's lives, and an explanation of how my evidence connects.",
      kc: "Unit 5: Learning Objective K; KC-5.1",
      theme: "Continuity and Change"
    }
  ],

  collegeBoardKeyConcepts: [
    {
      "code": "Unit 5: Learning Objective I",
      "theme": "Learning Objective",
      "text": "Explain the causes and effects of calls for changes in industrial societies from 1750 to 1900.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-5.1.V.D",
      "theme": "Social Interactions and Organization",
      "text": "In response to the social and economic changes brought about by industrial capitalism, some governments, organizations, and individuals promoted various types of political, social, educational, and urban reforms.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-5.1.V.A",
      "theme": "Social Interactions and Organization",
      "text": "In industrialized states, many workers organized themselves, often in labor unions, to improve working conditions, limit hours, and gain higher wages. Workers’ movements and political parties emerged in different areas, promoting alternative visions of society.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-5.3.IV.A.ii",
      "theme": "Social Interactions and Organization",
      "text": "Discontent with established power structures encouraged the development of various ideologies, including those espoused by Karl Marx, and the ideas of socialism and communism.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-5.1.V.B",
      "theme": "Social Interactions and Organization",
      "text": "In response to the expansion of industrializing states, some governments in Asia and Africa, including the Ottoman Empire and Qing China, sought to reform and modernize their economies and militaries. Reform efforts were often resisted by some members of government or established elite groups.",
      "illustrativeExamples": []
    },
    {
      "code": "Unit 5: Learning Objective J",
      "theme": "Learning Objective",
      "text": "Explain how industrialization caused change in existing social hierarchies and standards of living.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-5.1.VI.A",
      "theme": "Social Interactions and Organization",
      "text": "New social classes, including the middle class and the industrial working class, developed.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-5.1.VI.B",
      "theme": "Social Interactions and Organization",
      "text": "While women and often children in working class families typically held wage-earning jobs to supplement their families’ income, middle-class women who did not have the same economic demands to satisfy were increasingly limited to roles in the household or roles focused on child development.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-5.1.VI.C",
      "theme": "Social Interactions and Organization",
      "text": "The rapid urbanization that accompanied global capitalism at times led to a variety of challenges, including pollution, poverty, increased crime, public health crises, housing shortages, and insufficient infrastructure to accommodate urban growth.",
      "illustrativeExamples": []
    },
    {
      "code": "Unit 5: Learning Objective K",
      "theme": "Learning Objective",
      "text": "Explain the extent to which industrialization brought change from 1750 to 1900.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-5.1",
      "theme": "Review: Unit 5 Key Concepts",
      "text": "The development of industrial capitalism led to increased standards of living for some, and to continued improvement in manufacturing methods that increased the availability, affordability, and variety of consumer goods.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-5.1.IV",
      "theme": "Review: Unit 5 Key Concepts",
      "text": "Railroads, steamships, and the telegraph made exploration, development, and communication possible in interior regions globally, which led to increased trade and migration.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-5.3",
      "theme": "Review: Unit 5 Key Concepts",
      "text": "The 18th century marked the beginning of an intense period of revolution and rebellion against existing governments, leading to the establishment of new nation-states around the world.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-5.3.I.A",
      "theme": "Review: Unit 5 Key Concepts",
      "text": "Enlightenment philosophies applied new ways of understanding and empiricist approaches to both the natural world and human relationships; they also reexamined the role that religion played in public life and emphasized the importance of reason. Philosophers developed new political ideas about the individual, natural rights, and the social contract.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-5.3.I",
      "theme": "Review: Unit 5 Key Concepts",
      "text": "The rise and diffusion of Enlightenment thought that questioned established traditions in all areas of life often preceded revolutions and rebellions against existing governments.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-5.3.II.i",
      "theme": "Review: Unit 5 Key Concepts",
      "text": "Nationalism also became a major force shaping the historical development of states and empires",
      "illustrativeExamples": []
    }
  ],

  lecture: {
    title: "Industrial Society and Calls for Change",
    intro: "On notebook paper, draw three columns: what industry changed, who answered and how, and what kept going. For each card, add one row.",
    videos: [
      {
        title: "SOCIETY and the Industrial Age—CHANGES! [AP World History Review—Unit 5 Topic 9]",
        url: "https://youtu.be/m2-RxDMZjHQ",
        youtubeId: "m2-RxDMZjHQ",
        prompt: "Use this clip to review how industrialization reshaped society. As you watch, describe the new middle class and industrial working class, how women's work differed between those two classes, and two problems fast-growing cities faced."
      },
      {
        title: "REACTIONS to the Industrial Revolution [AP World History Review—Unit 5 Topic 8]",
        url: "https://youtu.be/9-uuyd2MFF0",
        youtubeId: "9-uuyd2MFF0",
        prompt: "Use this clip to review how people pushed back against the industrial economy. As you watch, note one way workers organized, one new idea about how society should work (such as socialism or Marx's communism), and one government outside Europe that tried to reform and who resisted it."
      }
    ],
    segments: [
      {
        title: "A New Ladder, Split by Class",
        bullets: [
          "**Before:** in 1750 most people in Britain, as almost everywhere, lived in the countryside. At the top were landowning families, the aristocracy (nobles with titles) and the gentry (landowners just below them), whose rank came from land they inherited.",
          "**Two new classes:** the middle class (factory owners, merchants and bankers, and engineers, doctors, lawyers, managers, and clerks) rose by money they made and education they paid for; the Reform Act of 1832 gave the vote to most middle-class men in the towns. The industrial working class depended mainly on wages, at the hours the employer set, in mills and mines the employer owned; some skilled workers owned the tools they brought to work.",
          "**What kept going:** landed families kept their land, their titles, and much of their power. In 1900 Britain's prime minister, Lord Salisbury, was a marquess, a high-ranking noble.",
          "**Working-class women and children:** one wage was rarely enough, so women and often children earned wages to add to the family's income: in textile mills (in a survey of British textile mills in 1833, women and girls were a majority of the workers in most kinds of mill), in domestic service, the largest job for women, or sewing at home, paid by the piece. In Japan in 1900, about 62 percent of the workers in private factories were women.",
          "**Middle-class women:** many families could live on one earner's pay, and that became the ideal: the wife was increasingly expected to stay out of paid work and run the home and raise the children. Not every family could afford it, and some middle-class women earned money or ran businesses. Isabella Beeton's Book of Household Management (1861) compared the mistress of a house to \"the commander of an army\"; the \"domestics\" she commanded were servants, most of them working-class women. In both classes women had fewer rights than men, and women who earned wages were usually paid less."
        ],
        image: {
          title: "The Four Seasons of Life: Middle Age, about 1868",
          caption: "A lithograph sold by Currier & Ives of New York, about 1868: a father comes in from the porch and lifts the baby from its mother's arms while the children greet him. Library of Congress.",
          url: "../assets/images/topics/5-9/currier-ives-four-seasons-middle-age-1868.jpg",
          sourceUrl: "https://www.loc.gov/pictures/item/92500887/"
        }
      },
      {
        title: "Cities That Could Not Keep Up",
        bullets: [
          "**How fast:** Manchester had about 23,000 people in a count of 1773, about 70,000 at the first national census in 1801, and more than 300,000 by 1851, counting the larger borough. That year's census found, for the first time, more than half the people of England and Wales living in towns.",
          "**Six challenges:** pollution (coal smoke, waste in the rivers); poverty (wages that barely paid the rent); housing shortages (families in one room or a cellar); insufficient infrastructure (no sewers or clean water); public health crises (cholera killed about 53,000 people in England and Wales in 1848 and 1849); and increased crime (more people were charged with serious crimes, with peaks in 1842 and 1848, though the numbers also rose because towns set up police).",
          "**Standards of living:** in the 1840s a baby born in Manchester could expect to live only about 25 to 28 years, against about 40 to 42 for England and Wales as a whole. The averages are pulled down by the many babies and young children who died.",
          "**Not only Britain:** the College Board ties these challenges to \"global capitalism.\" Manhattan grew from about 515,000 people in 1850 to about 1.4 million in 1890, many of them immigrants. In his 1890 book, the reporter Jacob Riis printed a picture made from his flash photograph of a room \"not thirteen feet either way\" where twelve men and women slept, for \"five cents a spot.\""
        ],
        image: {
          title: "\"A Court for King Cholera,\" Punch, 1852",
          caption: "A cartoon by John Leech in the London magazine Punch, 25 September 1852: a crowded court of lodging houses, with washing at the windows and children playing on a heap of rubbish.",
          url: "../assets/images/commons/punch-a-court-for-king-cholera-24597e.png",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Punch-A_Court_for_King_Cholera.png"
        }
      },
      {
        title: "Workers Organize, Thinkers Imagine",
        bullets: [
          "**At first, a crime:** in Britain, the Combination Acts of 1799 and 1800 made it illegal for workers to join together to demand higher wages or shorter hours. Parliament repealed them in 1824.",
          "**Unions grow:** a labor union is a group of workers who bargain with their employer together and can strike, stopping work together. Unions formed the Trades Union Congress in 1868, and a law of 1871 gave them legal standing. A law of 1847 limited women and young people in textile mills to ten hours a day from 1848.",
          "**Movements and parties:** from 1838 the Chartists demanded a vote for every man over 21. In Germany, two workers' parties united in 1875, and in February 1890 they won more votes than any other party; that autumn the party renamed itself the Social Democratic Party. In Britain, unions and socialists founded a committee in 1900 that became the Labour Party in 1906.",
          "**Socialism:** the idea that land, factories, and the other things a society uses to make wealth should be owned and run in common, for everyone, not by private owners for their own profit.",
          "**Marx:** in February 1848 Karl Marx and Friedrich Engels published The Communist Manifesto. Industry, Marx argued, was splitting society into two classes, owners and workers; one day the workers would overthrow the owners and build a society with no classes: communism. By 1900 no revolution like the one he predicted had won lasting power in an industrial country."
        ],
        image: {
          title: "The Chartists' National Convention, 1839",
          caption: "An etching of the Chartists' National Convention \"as it met on Monday the 4th of February, 1839, at the British Coffee House\" in London, where delegates gathered to organize the national petition for the People's Charter. Library of Congress.",
          url: "../assets/images/topics/5-8/chartist-national-convention-1839.jpg",
          sourceUrl: "https://www.loc.gov/pictures/item/2004669356/"
        }
      },
      {
        title: "Reformers and Governments",
        bullets: [
          "**Three kinds of reformers:** the College Board names \"governments, organizations, and individuals.\" A reform changes a law or a system to fix a problem without overthrowing it.",
          "**Political:** Britain's Reform Act of 1867 gave the vote to many working men in the towns, and a second act in 1884 reached many working men in the countryside. No woman could vote in a British national election until 1918.",
          "**Social:** the Factory Act of 1833 banned children under nine from most textile mills and sent inspectors to check; the Mines Act of 1842 stopped women, girls, and boys under ten from working inside mines.",
          "**Educational:** the Education Act of 1870 set up public elementary schools where church schools were not enough; from 1880 children had to attend.",
          "**Urban:** after the \"Great Stink\" of the hot summer of 1858, when the River Thames, which carried London's sewage, smelled foul, London's engineer Joseph Bazalgette built a huge system of new sewers.",
          "**A government reforms to defeat its critics:** Germany's chancellor, Otto von Bismarck, banned socialist groups, meetings, and newspapers in 1878 (socialists could still run for election), then gave workers health insurance (1883), insurance for injuries at work (1884), and pensions for old age and disability (1889), hoping in part to win workers away from the socialists."
        ],
        image: {
          title: "\"Capital and Labour,\" Punch, 1843",
          caption: "A cartoon by R. J. Hamerton, signed \"Shallabala,\" in the London magazine Punch, 1843 (volume 5, page 49): a wealthy family lounges in comfort above, while men, women, and children toil in a mine below. It appeared the year after the Mines Act of 1842.",
          url: "../assets/images/commons/punch-1843-reichtum-und-armut-7927a6.png",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Punch_1843_-_Reichtum_und_Armut.png"
        }
      },
      {
        title: "Old Empires Modernize, and Meet Resistance",
        bullets: [
          "**A different pressure:** the Ottoman Empire and Qing China had few factories of their own. Their pressure came from stronger powers, and more and more from the industrial powers' armies, warships, and trade. Both governments tried to modernize, and both met resistance from inside.",
          "**The Ottoman Empire:** from 1839 the Tanzimat promised all subjects safety of life, honor, and property, fair taxes, and regular military service. The state built factories and, from 1855, telegraph lines. A constitution came in 1876, and a parliament first met in 1877; in 1878 Sultan Abdulhamid II shut it down.",
          "**Qing China:** after losing the Opium Wars (Unit 6), and while still fighting the Taiping rebels (defeated in 1864), officials such as Zeng Guofan and Li Hongzhang began Self-Strengthening in the early 1860s: the Jiangnan Arsenal in Shanghai (1865), a navy yard at Fuzhou (1866), and a steamship company (1872).",
          "**Resistance in China:** in 1867 Woren, a senior official and the emperor's tutor, opposed teaching Western mathematics at the government's language school. Japan defeated China's new navy in 1894 and 1895. In 1898 the Guangxu Emperor's hundred days of reforms were stopped by the Empress Dowager Cixi and officials who opposed them."
        ],
        image: {
          title: "Inside the Imperial Fez Factory, Istanbul, 1880s",
          caption: "A photograph by Abdullah Frères, made between 1880 and 1893 for an album of Sultan Abdulhamid II: belt-driven machines making fezzes, the brimless red hats worn across the empire, in the state's own factory, which also made army uniforms. It shows the empire as its government wanted it seen. Library of Congress.",
          url: "../assets/images/topics/5-8/ottoman-imperial-fez-factory-interior-1880s.jpg",
          sourceUrl: "https://www.loc.gov/pictures/item/2003675899/"
        }
      },
      {
        title: "How Much Changed?",
        bullets: [
          "**Measure it:** to judge how much something changed, ask how big the change was, how far it reached (to which places and which people), and what kept going beside it.",
          "**For working families in industrial cities, a great deal changed:** where they lived, where and how long they worked, and, by 1900, their unions, votes, schools, and sewers. In Britain, one careful estimate finds that working families' standard of living rose by less than 15 percent from the 1780s to the 1850s; most historians agree it grew much faster from about 1860 to 1900.",
          "**Much kept going:** the ladder of rank was still a ladder, many city workers were still poor in 1900, and women could vote in national elections almost nowhere. Most of the world's people still farmed: in India, the census of 1901 found about two-thirds of the people living by farming.",
          "**Railroads, steamships, and the telegraph** reached the interiors of continents and led to more trade and migration: about 55 million Europeans moved to the Americas and Australia between 1850 and 1914 (a pattern that ran just past this unit), and migrants filled cities such as New York.",
          "**Not every change was industry's:** Enlightenment thinkers used reason to question old traditions, including the church's role in public life, and argued for natural rights and a social contract between rulers and the ruled. Those ideas came before the revolutions of 1775 to 1826, which built new nation-states, and nationalism made most of Italy one kingdom in 1861 (Rome joined in 1870) and created a German Empire in 1871. The two revolutions met: workers used the language of rights to demand the vote, as the Chartists did, and Bismarck's insurance laws were made for a German Empire that was itself new in 1871."
        ],
        image: {
          title: "The Chartist Meeting on Kennington Common, 1848",
          caption: "A daguerreotype (an early kind of photograph) by William Edward Kilburn of the Chartists' great meeting on Kennington Common, London, on 10 April 1848, held to send their third petition for the vote to Parliament. It is one of a pair that Prince Albert, Queen Victoria's husband, bought in 1848. Royal Collection.",
          url: "../assets/images/commons/william-edward-kilburn-view-of-the-great-chartist-meeting-on-kenningto-cf2162.jpg",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:William_Edward_Kilburn_-_View_of_the_Great_Chartist_Meeting_on_Kennington_Common_-_Google_Art_Project.jpg"
        }
      }
    ]
  },

  map: {
    title: "Industrial Society and Calls for Change, 1773 to 1906",
    url: "../assets/images/instructional-maps/topic-5-89.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-5-89.svg",
    caption: "A BeHistorical map of the places in this lesson: industrial cities that grew faster than they could cope, places where workers organized and governments reformed, and two empires whose governments tried to modernize under pressure from stronger powers.",
    intro: "Find Manchester, London, and New York first: cities that grew fast. Then find Germany. Then find the Ottoman Empire and Qing China. The key says what each place shows.",
    prompt: "Using the map and its key, choose ONE city and give one number or date that shows how fast it grew or what that did to people's lives. Then choose ONE other place and explain who called for change or reformed there, with one date from the key."
  },

  first10: {
    title: "First & 10: Industrial Society and Calls for Change",
    embedUrl: 'first-and-10-topic-5-89-industrial-society-and-calls-for-change-capture.html?v=pilot-2027-01',
    note: 'Read the First & 10 story, answer the three questions, then return to the lesson path.'
  },

  evidenceLab: {
    title: "Evidence Lab: What Changed, and Who Answered?",
    intro: "Use the cards to find evidence for one change industry brought to society, or one answer people gave to it. Ask who made each source, and why.",
    prompt: "Choose two cards. For each, say what kind of source it is, whether it shows a change or an answer to one, and how its maker's point of view or purpose shapes what it shows.",
    items: []
  },

  primarySource: {
    title: "Primary Source: Marx and Engels, The Communist Manifesto, 1848",
    intro: "Karl Marx and Friedrich Engels were German writers living in exile. Engels had worked in a cotton business in Manchester and in 1845 published a book about its workers' streets. A small group of workers and radicals, the Communist League, asked the two men to write down its ideas, and the Manifesto was printed in German in London in February 1848. These are four short passages from the English translation of 1888, which Engels checked. Two words to know: the bourgeoisie are the owners of factories and businesses, and the proletarians are wage workers.",
    attribution: "Karl Marx and Friedrich Engels, Manifesto of the Communist Party (London, 1848), English translation by Samuel Moore with Friedrich Engels (1888), sections I, II, and IV, shortened, from the public-domain text at the Marxists Internet Archive",
    text: "The history of all hitherto existing society is the history of class struggles. Freeman and slave, patrician and plebeian, lord and serf, guild-master and journeyman, in a word, oppressor and oppressed, stood in constant opposition to one another ...<br><br>Society as a whole is more and more splitting up into two great hostile camps, into two great classes directly facing each other ...<br><br>In this sense, the theory of the Communists may be summed up in the single sentence: Abolition of private property. ...<br><br>The Communists disdain to conceal their views and aims. They openly declare that their ends can be attained only by the forcible overthrow of all existing social conditions. Let the ruling classes tremble at a Communistic revolution. The proletarians have nothing to lose but their chains. They have a world to win. Working Men of All Countries, Unite!<br><br><em>Words to know: hitherto existing means up to now; patricians were the old noble families of ancient Rome and plebeians its common citizens; a journeyman was a skilled worker employed by a master; hostile means enemy; abolition means ending; disdain to conceal means refuse to hide; forcible overthrow means overthrow by force.</em>",
    questions: [
      "Point of view and purpose: why would a small group of radicals want its ideas written down and printed for workers? Quote one line that shows what the authors wanted their readers to do.",
      "Historical situation: the Manifesto says society is splitting into \"two great classes.\" Name the two classes Marx meant (use the words to know). Using the lesson, explain how what Engels saw in Manchester, a city that grew from about 23,000 people in 1773 to more than 300,000 by 1851, might help explain that claim. Then name one group in the lesson's new middle class that does not fit neatly into Marx's two camps.",
      "Using the lesson, explain how British workers mostly answered the problems of industrial life by 1900: give one union, workers' party, or reform with a detail. Then say whether that answer fits the Manifesto's call for \"forcible overthrow,\" and why or why not."
    ]
  },

  beSurreal: {
    title: "BeSurreal: A Manchester Cotton Mill, April 1848",
    desc: "You are fifteen, and you work as a piecer in a Manchester cotton mill: you walk along the spinning machines and join the threads when they break. It is April 1848.",
    intro: "The mill sets the hours, and when the machines run, you run. Your wages go to your mother, who works in the same mill, because your father's wage alone cannot pay the rent on your family's one room. The older workers talk about three things: the union, the Charter, and a new law. Parliament passed it last year, and from the first of May it limits women and young people like you to ten hours of work a day.",
    detail: "This week the newspapers are full of London. On 10 April the Chartists held a great meeting on Kennington Common to send their petition to Parliament, asking for the vote for every man. Your uncle says Parliament will throw it out, as it threw out the last two. Your mother says the ten-hour law shows that asking can work. A workmate says that petitions and laws will never be enough, and that the people who work the mills should own them.",
    prompt: "Write a letter to your cousin, who works on a farm. Tell her why the women and children in your family earn wages, and what the workers in your mill want. Then say which call for change you think will make the biggest difference to your life: the union, the Charter, the new law, or your workmate's idea. Use the words wages, union, Charter, and reform."
  },

  beInTheRoom: {
    url: '../beintheroom/unit-5/the-housing-commission.html',
    desc: "London, 1884. On a royal commission into the housing of the working classes, decide what your report will say caused the crisis, as one of five people: the commission's chair, a stonemason who became a trade-union leader and MP, a landowning lord, a housing manager who gives evidence, and a dock laborer's wife, a made-up character based on the families the commission heard about."
  }

};
