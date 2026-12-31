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
// meta.topic is the internal id; students see "Topics 5.5 and 5.7", which the
// renderer derives from scripts/lib/combined-lessons.js. Story:
// docs/TOPIC-5-57-STORY-DRAFT.md. The original 5.5 and 5.7 pages are untouched.
window.BEHISTORICAL_LESSON = {

  meta: {
    course: "AP WORLD HISTORY",
    unit: "Unit 5: Revolutions",
    topic: "Topic 5.57",
    title: "Power, Money, and Markets",
    subtitle: "New machines and new money built each other. Coal, steam, and steel let factories make far more and carried goods, people, and news into the interiors of continents. Railways sold shares to pay their costs; limited liability, stock markets, and banks helped big businesses cross borders. Britain moved to free trade, for its own reasons. Goods became cheaper and more varied, for some.",
    feedbackToolUrl: "https://student.magicschool.ai/s/login?joinCode=czwb9Q",
    canvasSubmissionNote: "Organize your thinking here, submit your final work in Canvas."
  },

  learningTargets: [
    {
      target: "I can explain how machines such as the steam engine and the internal combustion engine let people use the energy stored in coal and oil, and how new methods of making steel, chemicals, electricity, and precision machinery after 1850 changed what factories could make.",
      kc: "KC-5.1.I.B; KC-5.1.I.E",
      theme: "Technology and Innovation"
    },
    {
      target: "I can explain how and why Britain and other Western European countries began to move from mercantilism to free trade, including Adam Smith's ideas and the repeal of the Corn Laws, and where tariffs stayed or came back.",
      kc: "KC-5.1.III.A",
      theme: "Economic Systems"
    },
    {
      target: "I can explain how railroads, steamships, and the telegraph reached the interiors of continents and led to more trade and migration, how big businesses that crossed borders relied on new banking and finance, and how goods became cheaper and more varied, for some.",
      kc: "KC-5.1.IV; KC-5.1.III.B; KC-5.1",
      theme: "Technology and Innovation; Economic Systems"
    }
  ],

  successCriteria: [
    {
      criteria: "I can explain step by step how one machine (Newcomen's or Watt's steam engine, or the internal combustion engine) let people use energy stored in a fossil fuel, give one piece of evidence that the energy available grew, and explain what one new method of the second industrial revolution (steel, chemicals, electricity, or precision machinery) let people make.",
      kc: "KC-5.1.I.B; KC-5.1.I.E",
      theme: "Technology and Innovation"
    },
    {
      criteria: "I can explain one idea from Adam Smith that challenged mercantilism, explain one cause of Britain's change to free trade with a detail such as the 1846 repeal of the Corn Laws, and name one country where tariffs stayed high or came back by 1900.",
      kc: "KC-5.1.III.A",
      theme: "Economic Systems"
    },
    {
      criteria: "I can explain as a chain of causes how a railroad, steamship, or telegraph led to more trade or migration, and how selling shares, with limited liability and stock markets, paid for railways, or how banking or finance helped a business cross borders (HSBC or Lever Brothers); and I can explain how this made goods more available, affordable, or varied, and why living standards rose only for some.",
      kc: "KC-5.1.IV; KC-5.1.III.B; KC-5.1",
      theme: "Technology and Innovation; Economic Systems"
    }
  ],

  collegeBoardKeyConcepts: [
    {
      code: 'Unit 5: Learning Objective F',
      theme: 'Learning Objective',
      text: 'Explain how technology shaped economic production over time.',
      illustrativeExamples: []
    },
    {
      code: 'KC-5.1.I.B',
      theme: 'Technology and Innovation',
      text: 'The development of machines, including steam engines and the internal combustion engine, made it possible to take advantage of both existing and vast newly discovered resources of energy stored in fossil fuels, specifically coal and oil. The fossil fuels revolution greatly increased the energy available to human societies.',
      illustrativeExamples: []
    },
    {
      code: 'KC-5.1.I.E',
      theme: 'Technology and Innovation',
      text: 'The “second industrial revolution” led to new methods in the production of steel, chemicals, electricity, and precision machinery during the second half of the 19th century.',
      illustrativeExamples: []
    },
    {
      code: 'KC-5.1.IV',
      theme: 'Technology and Innovation',
      text: 'Railroads, steamships, and the telegraph made exploration, development, and communication possible in interior regions globally, which led to increased trade and migration.',
      illustrativeExamples: []
    },
    {
      code: 'Unit 5: Learning Objective H',
      theme: 'Learning Objective',
      text: 'Explain the development of economic systems, ideologies, and institutions and how they contributed to change in the period from 1750 to 1900.',
      illustrativeExamples: []
    },
    {
      code: 'KC-5.1.III.A',
      theme: 'Economic Systems',
      text: 'Western European countries began abandoning mercantilism and adopting free trade policies, partly in response to the growing acceptance of Adam Smith’s theories of laissez-faire capitalism and free markets.',
      illustrativeExamples: []
    },
    {
      code: 'KC-5.1.III.B',
      theme: 'Economic Systems',
      text: 'The global nature of trade and production contributed to the proliferation of large-scale transnational businesses that relied on new practices in banking and finance.',
      illustrativeExamples: ['Hong Kong and Shanghai Banking Corporation (HSBC)', 'Unilever based in England and the Netherlands and operating in British West Africa and the Belgian Congo', 'Stock markets', 'Limited-liability corporations']
    },
    {
      code: 'KC-5.1',
      theme: 'Economic Systems',
      text: 'The development of industrial capitalism led to increased standards of living for some, and to continued improvement in manufacturing methods that increased the availability, affordability, and variety of consumer goods.',
      illustrativeExamples: []
    }
  ],

  lecture: {
    title: "Power, Money, and Markets",
    intro: "Use these cards to follow one chain: more power and new methods, longer reach, new rules for trade, and new money for bigger business, ending in cheaper goods, for some. For each card, ask what it made possible next, and what stayed the same.",
    videos: [
      {
        title: "TECHNOLOGY of the INDUSTRIAL Age [AP World History Review—Unit 5 Topic 5]",
        url: "https://youtu.be/1s7b-guOZ_8",
        youtubeId: "1s7b-guOZ_8",
        prompt: "Use this clip to review the machines that changed how much energy people could use. As you watch, write down how the steam engine put coal to work, one product of the second industrial revolution, and how railroads, steamships, or the telegraph changed trade and travel."
      },
      {
        title: "The Economics of the Industrial Revolution [AP World History Review—Unit 5 Topic 7]",
        url: "https://youtu.be/U42LG2ex3Bc",
        youtubeId: "U42LG2ex3Bc",
        prompt: "Use this clip to review how industrial capitalism changed trade and business. As you watch, explain one way Adam Smith's ideas, and one other cause, pushed Britain away from mercantilism toward free trade, and name one new kind of business or banking practice that grew with global trade."
      }
    ],
    segments: [
      {
        title: "More Power, New Methods",
        bullets: [
          "**Before:** in 1750 almost all the energy used in the world came from muscles, wood, wind, and water. Each had a limit: a water wheel works only where a stream flows strongly, and a forest takes decades to grow back.",
          "**The steam engine:** in 1712 Thomas Newcomen set up a steam engine to pump water out of a coal mine. James Watt's separate chamber (1765, patented 1769) let engines use less than a third of the coal, and in the 1780s Watt and Matthew Boulton built engines that turned wheels, so mills could run on coal instead of rivers.",
          "**How much more:** Britain mined about 65 million tons of coal in 1854 and about 225 million tons in 1900. By about 1900, coal supplied about half of all the energy used in the world, about as much as wood and other things that grow.",
          "**Oil and a new engine:** Edwin Drake struck oil at Titusville, Pennsylvania, in 1859; for the rest of the century most oil became kerosene, a lamp fuel. Nikolaus Otto built an internal combustion engine in 1876, and Carl Benz patented a car in 1886. But the United States had only about 8,000 cars in 1900.",
          "**New methods after 1850:** Bessemer steel (1856), dyes made from coal tar (Perkin, 1856; BASF, 1865), electric power (Edison's Pearl Street Station, 1882), and precise machine tools that made interchangeable parts."
        ],
        image: {
          title: "A Newcomen Engine, 1740s",
          caption: "An engraving from the 1740s of a Newcomen steam engine: a fire under the boiler at the bottom, a cylinder above it, a rocking beam, and pump rods going down into the mine at the left. Wellcome Collection.",
          url: "../assets/images/topics/5-5/newcomen-engine-engraving-1740s.jpg",
          sourceUrl: "https://wellcomecollection.org/works/gwv62367"
        }
      },
      {
        title: "Longer Reach: Railroads, Steamships, and the Telegraph",
        bullets: [
          "**Railroads:** Russia had 27 kilometers of railway in 1840 and more than 53,000 in 1900. India's first passenger train ran from Bombay to Thane in 1853, and the first railroad across the United States was finished at Promontory Summit, Utah, in 1869.",
          "**Steamships:** under sail, emigrants from Norway took about 53 days on average for the whole trip to America; by steamship, the ocean crossing alone, from England, took about two weeks in the 1860s (a shorter measure than the whole trip, so not an exact comparison). The Suez Canal, opened in 1869, mostly served steamships. In 1854 the steamer Pleiad explored far up the Niger and Benue rivers in West Africa, and none of its crew died, because they took quinine against malaria.",
          "**The telegraph:** Samuel Morse's line from Washington to Baltimore opened in 1844. In 1861 a line across the middle of North America joined the two coasts of the United States. From 1866, cables under the Atlantic carried messages without a lasting break; in 1870 a cable reached Bombay, and in 1871 cables reached Hong Kong.",
          "**More trade:** in 1870 wheat cost 57.6 percent more in Liverpool, England, than in Chicago; by 1913 the gap was 15.6 percent, partly because trains and steamships carried the wheat more cheaply.",
          "**More migration:** about 55 million Europeans moved to the Americas and Australia between 1850 and 1914. Why people moved is Unit 6."
        ],
        image: {
          title: "Promontory Summit, Utah, 10 May 1869",
          caption: "A photograph taken from the top of a locomotive at Promontory Summit, Utah, on 10 May 1869, the day the two halves of the first railroad across the United States met. Soldiers stand in a line along the track, with onlookers, tents, and telegraph poles behind them. The Library of Congress dates it from an old caption card.",
          url: "../assets/images/topics/5-5/promontory-summit-1869.jpg",
          sourceUrl: "https://www.loc.gov/pictures/item/2004679791/"
        }
      },
      {
        title: "New Rules for Trade: From Mercantilism to Free Trade",
        bullets: [
          "**Before:** under mercantilism (Topic 4.5), governments put tariffs (taxes on imported goods) on foreign goods, banned some outright, and gave a few companies the sole right to trade in a region.",
          "**A new argument:** in 1776 Adam Smith published The Wealth of Nations: \"If a foreign country can supply us with a commodity cheaper than we ourselves can make it, better buy it of them ...\" Later writers called ideas like his laissez-faire, French for roughly \"let them do it.\"",
          "**Britain changes the rules:** the Corn Laws kept out cheap foreign grain to keep prices high for landowners. Manchester factory owners and merchants campaigned against them from 1838; famine struck Ireland in 1845; and in 1846 Parliament repealed them. By 1860 Britain had ended its tariffs on imported factory goods.",
          "**Partly in response:** Smith's ideas were part of the reason, but only part. Manufacturers who wanted cheap food and open markets, and the famine, mattered too.",
          "**Others follow, for a while:** treaties in the 1860s lowered tariffs across much of Western Europe. Then cheap grain from the American prairies and Russia, helped by railways and ships, drove grain prices down, and from 1879 Germany put tariffs back on grain and on iron, whose makers had been hit by a slump. The United States kept its tariffs high."
        ],
        image: {
          title: "Adam Smith, engraved in 1805",
          caption: "A stipple engraving of Adam Smith by MacKenzie, after a portrait medallion by James Tassie, made for an 1805 edition of The Wealth of Nations, fifteen years after Smith's death. Library of Congress.",
          url: "../assets/images/topics/5-7/adam-smith-mackenzie-after-tassie-1805.jpg",
          sourceUrl: "https://www.loc.gov/pictures/item/2004672780/"
        }
      },
      {
        title: "New Money, Bigger Business, Cheaper Goods",
        bullets: [
          "**Old and new:** companies that sold shares were not new (the VOC, 1602, Topic 4.5), but a railway cost more than any few partners could pay. Each British railway company got its own Act of Parliament, which let it sell shares to investors who could lose only what they had put in (limited liability). A law of 1855 gave ordinary companies the same protection without asking Parliament, and a law of 1856 let almost any group of seven or more people in Britain register such a company.",
          "**Stock markets:** a stock market is where people buy and sell shares. In the mid-1840s crowds of British investors rushed to buy railway shares.",
          "**A bank across borders:** the bank known today as HSBC opened in Hong Kong in 1865 to serve trade with China, then in Shanghai and London. By 1900 it worked in 16 countries and territories.",
          "**Soap across the ocean:** William Lever began selling Sunlight Soap in 1884, made with oils from tropical plants, registered its name in the United States, became a limited company in 1890, and sold shares to the public from 1894. In 1929 Lever Brothers and Dutch margarine makers signed an agreement to join; Unilever began on January 1, 1930, run as twin companies in England and the Netherlands.",
          "**Cheaper goods, for some:** spinning machines came first: by 1815, years before the first steam railway between two cities, the coarsest cotton yarn cost about a third of its early 1780s price, after allowing for rising prices; later, cheaper transport cut the price of wheat from far away; soap came in wrapped, branded bars; fruit, tea, and wheat came from far away. But one careful estimate finds British working families' standard of living rose by less than 15 percent from the 1780s to the 1850s, faster after about 1860, and many city workers and the people who grew the cotton, palm oil, and tea gained little."
        ],
        image: {
          title: "Fruit Stands on the Dock, Liverpool, 1893",
          caption: "One half of a stereo photograph by William H. Rau, copyrighted 1893, on a card sold by Griffith and Griffith of Philadelphia: a woman in a shawl sits at a fruit stand while shoppers walk past, by the warehouses of Liverpool's docks. Library of Congress.",
          url: "../assets/images/topics/5-7/liverpool-dock-fruit-stands-1893.jpg",
          sourceUrl: "https://www.loc.gov/pictures/item/2019637949/"
        }
      }
    ]
  },

  map: {
    title: "Power, Reach and Money, 1846 to 1900",
    url: "../assets/images/instructional-maps/topic-5-57.svg",
    sourceUrl: "../assets/images/instructional-maps/topic-5-57.svg",
    caption: "A BeHistorical map of the places in this lesson: where coal and oil came from, three lines that reached across continents and oceans, where trade rules changed, and where a bank was founded to serve trade with China.",
    intro: "Find Britain and Pennsylvania first: where coal, and later oil, came from. Then follow the numbered arrows. Then find Germany, and Hong Kong and Shanghai. The key says what each place and arrow shows.",
    prompt: "Using the map and its key, choose ONE numbered arrow and explain what it carried (goods, people, news, or money). Then choose ONE shaded place and explain how it shows the rules of trade or the shape of business changing."
  },

  first10: {
    title: "First & 10: Power, Money, and Markets",
    embedUrl: 'first-and-10-topic-5-57-power-money-and-markets-capture.html?v=pilot-2027-01',
    note: 'Read the First & 10 story, answer the three questions, then return to the lesson path.'
  },

  evidenceLab: {
    title: "Evidence Lab: One Link in the Chain",
    intro: "Use the cards to find evidence for one link in the chain: more power, longer reach, new rules for trade, new money, or cheaper goods. Ask what each source can and cannot show.",
    prompt: "Choose two cards. For each, say what kind of source it is, which link in the chain it shows, and one thing it cannot tell you.",
    items: []
  },

  primarySource: {
    title: "Primary Source: Adam Smith, The Wealth of Nations, 1776",
    intro: "Adam Smith was a Scottish thinker, once a professor, who wrote about how countries grow rich. In 1776 he published The Wealth of Nations, a long book that attacked what he called \"the mercantile system\": the tariffs, bans, and monopolies European governments used to control trade. These are two short passages from Book IV, chapter 2, and one sentence from chapter 8, in his own words. He wrote them before the first steam railway, and before any steamship crossed an ocean.",
    attribution: "Adam Smith, An Inquiry into the Nature and Causes of the Wealth of Nations (London, 1776), Book IV, chapter 2 (two passages, shortened) and chapter 8 (one sentence), from the public-domain text at Project Gutenberg",
    text: "It is the maxim of every prudent master of a family, never to attempt to make at home what it will cost him more to make than to buy. The tailor does not attempt to make his own shoes, but buys them of the shoemaker. The shoemaker does not attempt to make his own clothes, but employs a tailor. ...<br><br>What is prudence in the conduct of every private family, can scarce be folly in that of a great kingdom. If a foreign country can supply us with a commodity cheaper than we ourselves can make it, better buy it of them with some part of the produce of our own industry, employed in a way in which we have some advantage. ...<br><br>Consumption is the sole end and purpose of all production; and the interest of the producer ought to be attended to, only so far as it may be necessary for promoting that of the consumer.<br><br><em>Words to know: maxim means a rule to live by; prudent means sensible and careful; master of a family means the head of a household; prudence means good sense; scarce be folly means can hardly be foolish; commodity means a good for sale; produce of our own industry means what our own work makes; consumption means buying and using goods; the sole end and purpose means the only goal; attended to means cared about.</em>",
    questions: [
      "In the first paragraph, what does the tailor do instead of making his own shoes? In your own words, what rule is Smith drawing from that example?",
      "In the second paragraph, Smith says a \"great kingdom\" should act like a sensible family. Using the lesson, name one British law that did the opposite, and explain what Britain did about it in 1846.",
      "Smith wrote in 1776, before railways and steamships. Using the lesson, explain how railways and steamships later made his advice, \"better buy it of them,\" matter more to British families buying bread. Then name one country that did not follow his advice by 1900."
    ]
  },

  beSurreal: {
    title: "BeSurreal: A Grocer's Shop in Lancashire, 1890",
    desc: "You are fourteen, and you help in your family's grocer's shop in a Lancashire mill town. It is 1890, and a crate of soap has just arrived from Lever Brothers.",
    intro: "When your grandmother kept this shop, soap came in long bars, and she cut off a piece for each customer and weighed it. The soap in this crate is different. Every bar is already cut and wrapped in paper printed with one name: Sunlight. The crate came by railway, and the oils in the soap, your father says, came by ship from coconut and palm trees on the other side of the world. The mill down the street runs on a steam engine, and the bread on your counter is made from wheat grown in America.",
    detail: "The mill families who shop here can afford a little more than their parents could: cheaper cotton cloth, tea, sugar, and now soap with a name they have seen in the newspaper. But Mrs. Kelly, whose husband lost his place at the mill last winter, still buys the cheapest scrap of anything, and asks you to put it on her account.",
    prompt: "Write a letter to your grandmother, who has moved away. Tell her what has changed in the shop since her day, and how the goods on your shelves got there, and one thing that has not changed. Use the words railway, brand, cheaper, and for some."
  },

  beInTheRoom: {
    url: '',
    desc: ''
  }

};
