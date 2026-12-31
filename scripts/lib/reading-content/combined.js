'use strict';

/**
 * Authored First & 10 content for combined lessons, keyed by internal id
 * (scripts/lib/combined-lessons.js; docs/claude/combined-lessons.md).
 *
 * A combined lesson's reading sets `title` and leaves out topicLabel,
 * docTitle, headerSubtitle and footerNote, so the template names it with the
 * label ("Topics 5.5 and 5.7") and never with the internal id. Kept out of
 * unit-5.js so that file's approved fingerprint in readings-golden.js does
 * not move. Edit here, then run `npm run build:readings`; never hand-edit the
 * generated unit-5/first-and-10-topic-5-57-*.html.
 *
 * 5.89 is written from docs/TOPIC-5-89-STORY-DRAFT.md the same way, from the 5.8,
 * 5.9 and 5.10 readings and docs/TOPIC-5-89-CLAIM-LEDGER.md.
 *
 * 5.57 is written from docs/TOPIC-5-57-STORY-DRAFT.md. Its facts carry the
 * wording of the 5.5 and 5.7 readings' approved rows, or a row of
 * docs/TOPIC-5-57-CLAIM-LEDGER.md.
 *
 * 7.12 is written from docs/TOPIC-7-12-STORY-DRAFT.md, from the 7.1 and 7.2 readings
 * and docs/TOPIC-7-12-CLAIM-LEDGER.md.
 */

module.exports = {
  "5.57": {
    "topicKey": "5.57",
    "title": "Power, Money, and Markets",
    "sourceFile": "first-and-10-topic-5-57-power-money-and-markets.html",
    "unitDir": "unit-5",
    "moduleBadge": "Module 02",
    "moduleName": "First &amp; 10 Reading",
    "readingEyebrow": "First &amp; 10 Reading",
    "supportHeadings": {
      "before": "The Story to Hold Onto",
      "target": "Question for Today"
    },
    "showFooter": true,
    "showFooterNote": false,
    "titleHtml": "Power, <em>Money</em>, and Markets",
    "deck": "A factory needs two things before it can make anything: power to turn its machines, and money to build it. In 1750 both were scarce. This reading follows how machines unlocked the energy in coal and oil and carried goods into the middle of continents, how new rules for trade and new ways of raising money grew up beside them, and how the two together made goods cheaper, for some.",
    "skillTags": [
      "Causation",
      "Continuity and Change",
      "Making Connections"
    ],
    "supportCards": {
      "beforeYouRead": "<strong>More power. Longer reach. New rules, new money. Cheaper goods, for some.</strong> As you read, build one chain. Some links caused the next one; others grew up beside them and worked with them. Also keep a short list of what did not change.",
      "readingTarget": "How did new machines and new money change what the world could make, sell, and buy between 1750 and 1900?"
    },
    "vocabulary": [
      "Fossil Fuel",
      "Steam Engine",
      "Internal Combustion Engine",
      "Second Industrial Revolution",
      "Telegraph",
      "Free Trade",
      "Tariff",
      "Limited Liability",
      "Stock Market",
      "Transnational Business"
    ],
    "sections": [
      {
        "number": "1",
        "label": "The Question",
        "heading": "Power and Money in 1750",
        "blocks": [
          {
            "type": "p",
            "html": "Topic 5.4 followed the factory as it spread, and Topic 5.6 showed governments that built factories on purpose. But every factory needs two things before it can make anything: power to turn its machines, and money to build it. In 1750 both were scarce."
          },
          {
            "type": "p",
            "html": "Power first. In 1750 almost all the energy used in the world came from things that grow. Food gave energy to the muscles of people and animals, and wood gave fire. Wind moved ships, and rivers turned water wheels. Every one of these had a limit. A water wheel works only where a stream flows strongly. A forest takes decades to grow back. A horse gets tired."
          },
          {
            "type": "p",
            "html": "Money and trade had limits too. Under mercantilism (Topic 4.5), most European rulers believed a kingdom grew strong by selling more to other countries than it bought from them. So governments taxed imports, banned some foreign goods, and gave a few companies the sole right to trade in a region. And most businesses belonged to one family or a few partners. If the business failed, each partner could lose his house and savings to pay its debts."
          }
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "raw": "<p><strong>Build one chain.</strong> This lesson joins two topics: 5.5, how technology changed what the world could make, and 5.7, how trade, business, and goods changed. They are one story, because the changes worked together: some caused the next, and others grew up beside them. Start your chain here, with two problems: limited power and limited money.</p>"
        }
      },
      {
        "number": "2",
        "label": "More Power",
        "heading": "Machines Unlock Coal, Then Oil",
        "blocks": [
          {
            "type": "p",
            "html": "Coal and oil are each a <span class=\"kt\">fossil fuel</span>: the remains of plants and tiny sea creatures, buried for millions of years, with energy stored inside them. The trick was to turn that energy into motion."
          },
          {
            "type": "p",
            "html": "The first useful <span class=\"kt\">steam engine</span>s were pumps. In 1712 Thomas Newcomen set up a steam engine near Dudley Castle, in the English Midlands, to pump water out of a coal mine. It worked, but it burned a great deal of coal. James Watt found the fix in 1765: cool the steam in a separate chamber, so the cylinder stays hot. He patented the idea in 1769, and his engines used less than a third of the coal. In the 1780s Watt and his partner, Matthew Boulton, built engines that turned a wheel. A mill no longer had to sit beside a fast river. It could run on coal, wherever coal could be brought."
          },
          {
            "type": "p",
            "html": "Britain mined about 65 million tons of coal in 1854 and about 225 million tons in 1900. By about 1900, coal supplied about half of all the energy used in the whole world, about as much as wood and other things that grow. Historians call this the fossil fuels revolution: machines let people use energy that had been stored for millions of years."
          },
          {
            "type": "p",
            "html": "Oil came next. In 1859 Edwin Drake struck oil at Titusville, Pennsylvania; for the rest of the 1800s, most oil was turned into kerosene, a fuel for lamps. An <span class=\"kt\">internal combustion engine</span> burns its fuel inside the engine itself. Nikolaus Otto built one in Germany in 1876, and in 1886 Carl Benz patented a car with a small engine that burned a fuel made from oil. But in 1900 the United States had only about 8,000 cars. The big changes came after 1900."
          }
        ],
        "callout": {
          "label": "AP Thinking, Developments and Processes",
          "raw": "<p><strong>Explain a process step by step.</strong> Say what the problem was, what the new machine did, what that made possible, and what followed. Try the four steps on something from everyday life first: carrying water from a well took hours; a pump brought it into the house; so the family had time for other work; so more could get done. Then try them on Watt's engine.</p>"
        }
      },
      {
        "number": "3",
        "label": "New Methods",
        "heading": "The Second Industrial Revolution",
        "blocks": [
          {
            "type": "p",
            "html": "After 1850, with so much energy to use, people found new ways to make things. Historians call this the <span class=\"kt\">second industrial revolution</span>. It brought new methods in four areas."
          },
          {
            "type": "p",
            "html": "<strong>Steel.</strong> Steel is stronger and tougher than ordinary iron, but it was slow and costly to make. In 1856 Henry Bessemer showed that blowing air through melted iron burned out the impurities and made steel quickly. The United States made about 69,000 tons of steel in 1870 and about 10 million tons in 1900. Steel became rails, bridges, ships, and machines. <strong>Chemicals.</strong> In 1856 William Perkin, an eighteen-year-old London chemistry student, made a purple dye, mauve, from coal tar, and German companies such as BASF, founded in 1865, built laboratories to invent new dyes. <strong>Electricity.</strong> In 1882 Thomas Edison's Pearl Street Station in New York began supplying electric power, though in 1899 electric motors gave less than 5 percent of the power in American factories. <strong>Precision machinery.</strong> Machine tools, improving since the early 1800s, cut metal parts so exactly that one part fit any copy of the same machine, and after 1850 these interchangeable parts spread widely."
          }
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "raw": "<p><strong>Name the link.</strong> Coal ran the furnaces that made steel, and coal tar gave the first synthetic dyes to sell well. As you read on, notice what drove the railroads and steamships, what they came to be made of, and how much they cost.</p>"
        }
      },
      {
        "number": "4",
        "label": "Longer Reach",
        "heading": "Railroads, Steamships, and the Telegraph",
        "blocks": [
          {
            "type": "p",
            "html": "Coal drove the machines that moved things. Iron built the first railways and the engines of the first steamships, whose hulls were wood until iron hulls spread from the 1840s; from the 1860s and 1870s cheaper steel made longer-lasting rails and, later, stronger ships. Before them, heavy goods moved cheaply only by water, and the interiors of continents, far from a river or the sea, were hard to reach. Russia had 27 kilometers of railway in 1840 and more than 53,000 in 1900. India's first passenger train ran from Bombay to Thane in 1853, and in 1869 the first railroad across the United States was finished at Promontory Summit, Utah."
          },
          {
            "type": "p",
            "html": "Under sail, emigrants from Norway took about 53 days on average for the whole trip to America. By steamship, the ocean crossing alone, from England, took about two weeks in the 1860s (a shorter measure than the whole trip, so not an exact comparison, but a big change). Steamboats also opened rivers to exploration: in 1854 the steamer Pleiad went far up the Niger and Benue rivers in West Africa, and none of its crew died, because they took quinine, a medicine against malaria. What European empires did with this reach is Unit 6. And news stopped waiting for ships. A <span class=\"kt\">telegraph</span> sends messages as pulses of electricity along a wire. Samuel Morse's line from Washington to Baltimore opened in 1844. In 1861 a line across the middle of North America joined the two coasts of the United States, so news, prices, and orders crossed the continent far faster than any rider could carry them. From 1866, cables under the Atlantic carried messages without a lasting break; in 1870 a cable reached Bombay, and in 1871 cables reached Hong Kong."
          },
          {
            "type": "p",
            "html": "So trade and migration grew. In 1870 wheat cost 57.6 percent more in Liverpool, England, than in Chicago. By 1913 the gap was only 15.6 percent, partly because trains and steamships carried North American wheat to British workers more cheaply. About 55 million Europeans moved to the Americas and Australia between 1850 and 1914. Why people moved, and what they found, is Unit 6."
          }
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "raw": "<p><strong>Effects can be far away.</strong> A railroad in the middle of North America changed the price of bread in England. When you explain a cause, follow it as far as it goes: from the coal, to the train, to the ship, to the baker.</p>"
        }
      },
      {
        "number": "5",
        "label": "New Rules for Trade",
        "heading": "From Mercantilism to Free Trade, for a While",
        "blocks": [
          {
            "type": "p",
            "html": "Cheap wheat from far away helped British families only if the law let it in. In 1776 a Scottish thinker, Adam Smith, published <em>The Wealth of Nations</em> (you met his pin workshop in Topic 5.3). Smith attacked what he called \"the mercantile system.\" A sensible family never makes at home what it would cost more to make than to buy, he wrote, and a country should do the same: \"If a foreign country can supply us with a commodity cheaper than we ourselves can make it, better buy it of them ...\" Later writers called ideas like his laissez-faire, French for \"let them do it.\" Trading without heavy taxes on imports and exports is called <span class=\"kt\">free trade</span>."
          },
          {
            "type": "p",
            "html": "A <span class=\"kt\">tariff</span> is a tax on imported goods. Britain's Corn Laws kept out cheap foreign grain (\"corn\" meant grain) to keep prices high for British landowners: from 1815 a ban on foreign wheat until British prices rose very high, and from 1828 a tariff. In 1838 factory owners and merchants in Manchester started the campaign that became the Anti-Corn Law League. When famine began in Ireland in 1845, Prime Minister Robert Peel decided the Corn Laws had to go, and in 1846 Parliament repealed them. By 1860 Britain had ended its tariffs on imported factory goods, and in the 1860s a chain of treaties lowered tariffs across much of Western Europe. Smith's ideas were part of the reason, but only part: manufacturers wanted cheap food and open markets, and the famine forced the question."
          },
          {
            "type": "p",
            "html": "The change was not for good everywhere. In the late 1870s cheap grain from the American prairies and from Russia, helped by railways and carried by ship, drove grain prices down. From 1879 Germany put tariffs back on imported grain and iron to protect its farmers and factories. The United States, which had raised its tariffs on factory goods in 1861, kept them high. Britain stayed with free trade."
          }
        ],
        "callout": {
          "label": "AP Thinking, Continuity and Change",
          "raw": "<p><strong>Changed, and continued.</strong> Western Europe <em>began</em> to move from mercantilism to free trade. Britain changed and stayed changed; Germany changed and then went back; the United States kept its tariffs. When cheap grain by rail and ship arrived in the late 1870s, Britain, which had dropped its Corn Laws in 1846 for its own reasons, let it in. Germany put up tariffs, partly against that grain and partly to protect its iron industry after a slump: the same new technology met two different rules.</p>"
        }
      },
      {
        "number": "6",
        "label": "New Money",
        "heading": "Bigger Business Across Borders",
        "blocks": [
          {
            "type": "p",
            "html": "A railway cost more than any few partners could pay. (Many steamship lines were still run by partners, helped by government payments for carrying mail.) Companies that sold shares to many investors were not new: the VOC had done it in 1602 (Topic 4.5). In Britain each railway company asked Parliament for its own Act, which let it sell shares to thousands of investors who had <span class=\"kt\">limited liability</span>: an owner could lose only what he had put in, not everything he owned. Then the rules changed for everyone else. A law of 1855 let ordinary companies have limited liability without asking Parliament, and a law of 1856 let almost any group of seven or more people register such a company."
          },
          {
            "type": "p",
            "html": "A <span class=\"kt\">stock market</span> is where people buy and sell shares, so an investor can get money back by selling to someone else. London had had a stock exchange since the 1700s, and in the mid-1840s crowds of British investors rushed to buy railway shares (Parliament passed hundreds of railway Acts in the mid-1840s). Banks lent to companies, changed one currency into another, and paid bills between ports far apart."
          },
          {
            "type": "p",
            "html": "With trade and production stretching around the world, some businesses grew to match. A <span class=\"kt\">transnational business</span> is a company that works in more than one country. The bank known today as HSBC opened in Hong Kong in March 1865, to give local businesses better banking for their trade with China, then in Shanghai and London the same year. By 1900 it worked in 16 countries and territories. In England, William Lever began selling Sunlight Soap in 1884, made with oils from tropical plants such as coconut and palm kernels. He registered its name in the United States, and to pay for growth his business became a limited company, Lever Brothers, Limited, in 1890, and sold shares to the public from 1894. In 1929, after this unit, Lever Brothers and Dutch margarine makers signed an agreement to join. The new company, Unilever, began on January 1, 1930, run as twin companies in England and the Netherlands."
          }
        ],
        "callout": {
          "label": "AP Thinking, Making Connections",
          "raw": "<p><strong>How does one development relate to another?</strong> It can cause it, make it possible, or answer it. Section 5 has one: cheap grain by rail and ship was one reason Germany answered with tariffs in 1879 (a slump in its iron industry was another). That is an \"answered\" link. As you read this section, look for a link of a different kind.</p>"
        }
      },
      {
        "number": "7",
        "label": "Cheaper Goods",
        "heading": "More, Cheaper, More Kinds, for Some",
        "blocks": [
          {
            "type": "p",
            "html": "Factories kept improving how they made things, and trains and ships kept carrying goods farther, so goods became more available, more affordable, and more varied. Spinning machines came first: by 1815, years before the first steam railway between two cities (1830), even the coarsest cotton yarn cost about a third of what it had in the early 1780s, even after taking rising prices into account. Later, trains and steamships made food from far away cheaper too: the wheat price gap between Chicago and Liverpool fell from 57.6 percent in 1870 to 15.6 percent by 1913. Soap that grocers had cut from long bars came in wrapped, branded bars like Sunlight. Fruit, tea, and wheat arrived from far away."
          },
          {
            "type": "p",
            "html": "But living standards rose \"for some,\" as the College Board puts it. In Britain, one careful estimate finds that working families' standard of living rose by less than 15 percent from the 1780s to the 1850s; most historians agree it grew much faster from about 1860 to 1900. Many city workers stayed poor (Topic 5.9), and many of the people who grew the cotton, palm oil, and tea did not share the gains (Unit 6)."
          },
          {
            "type": "p",
            "html": "So, how did technology and the economy change between 1750 and 1900? Machines unlocked the energy in coal and then oil, and new methods made steel, chemicals, electricity, and precise machines. Railroads, steamships, and the telegraph carried goods, people, and news into the interiors of continents, so trade and migration grew. Building those costly railways needed new money: shares sold to many investors with limited liability, traded on stock markets. Britain moved to free trade step by step, for its own reasons and partly persuaded by Adam Smith: it repealed the Corn Laws in 1846 and had ended its tariffs on factory goods by 1860. That later let the cheap grain that trains and ships carried reach British families. And banks and shares let businesses such as HSBC and Lever Brothers grow across borders. Together they made goods cheaper and more varied, for some."
          },
          {
            "type": "p",
            "html": "Not everyone gained from this new economy, and not everyone accepted it. Workers organized, reformers pushed for new laws, and some thinkers imagined a different system. That is Topic 5.8."
          }
        ],
        "callout": {
          "label": "AP Thinking, Continuity and Change",
          "raw": "<p><strong>Four things that did not change.</strong> \"By 1900 everything ran on coal and electricity\": wood and other things that grow still gave about half of the world's energy, about as much as coal. \"Free trade won everywhere\": Germany brought tariffs back and the United States kept them. \"Companies that sell shares were invented in the 1800s\": the VOC sold shares in 1602. \"Industry made everyone richer\": it raised living standards for some.</p>"
        }
      }
    ],
    "takeaway": "In 1750 power came from muscles, wood, wind, and water, trade followed mercantilist rules, and most businesses belonged to families. Then machines unlocked the energy in coal and oil: Watt's engines turned wheels from the 1780s, and by about 1900 coal gave about half the world's energy. After 1850 new methods made steel, chemicals, electricity, and precise machines. Railroads, steamships, and the telegraph reached the interiors of continents, so trade and migration grew. Britain repealed its Corn Laws in 1846, a big step toward the free trade it had reached by 1860, partly persuaded by Adam Smith, though Germany brought tariffs back from 1879. Railways cost more than families had, so each railway company sold shares to thousands of investors with limited liability; from 1855 and 1856 almost any company could do the same, stock markets let investors trade shares, and businesses such as HSBC, a bank, and Lever Brothers crossed borders. Goods became cheaper and more varied, for some. More power. Longer reach. New rules, new money. Cheaper goods, for some.",
    "checkBadge": "Check Your Thinking",
    "checkTitle": "Three Questions, Supported Answers Only",
    "questions": [
      {
        "num": "01",
        "skill": "Developments and Processes",
        "text": "Using Section 2, explain step by step how Watt's steam engine changed where factories could be built. Say what the problem was, what the engine did, and what that made possible.",
        "placeholder": "The problem was... Watt's engine... This made it possible to..."
      },
      {
        "num": "02",
        "skill": "Continuity and Change",
        "text": "Using Section 5, explain how Britain's rules for trade changed in 1846, and give one reason. Then name one country where tariffs stayed or came back, and say what happened there.",
        "placeholder": "Before 1846... In 1846 Britain... One reason was... But in..."
      },
      {
        "num": "03",
        "skill": "Making Connections",
        "text": "Using Sections 4 and 6, choose ONE technology (railroads, steamships, or the telegraph) and ONE new practice in banking or finance, or ONE business that crossed borders. Explain how the two are connected: did one cause the other, make it possible, or answer it? Give a detail for each.",
        "placeholder": "I chose... and... They are connected because... For example..."
      }
    ],
    "submitNote": "Organize your thinking here, submit your final work in Canvas.",
    "navPrev": {
      "href": "#",
      "label": "&#8592; Map &amp; Geography"
    },
    "navNext": {
      "href": "#",
      "label": "Content Delivery &#8594;"
    },
    "lessonFile": "",
    "padQuestionNumbers": true
  },
  "5.89": {
    "topicKey": "5.89",
    "title": "Industrial Society and Calls for Change",
    "sourceFile": "first-and-10-topic-5-89-industrial-society-and-calls-for-change.html",
    "unitDir": "unit-5",
    "moduleBadge": "Module 02",
    "moduleName": "First &amp; 10 Reading",
    "readingEyebrow": "First &amp; 10 Reading",
    "supportHeadings": {
      "before": "The Story to Hold Onto",
      "target": "Question for Today"
    },
    "showFooter": true,
    "showFooterNote": false,
    "titleHtml": "Industrial Society and <em>Calls</em> for Change",
    "deck": "Industry made more goods, for some. This reading asks what it did to the people who made them, and what they and others did about it: how industry rebuilt the ladder of rank, split women's lives by class, and packed people into cities that could not keep up, and how workers, thinkers, reformers, and governments answered. At the end, you judge how much life really changed between 1750 and 1900.",
    "skillTags": [
      "Continuity and Change",
      "Causation",
      "Sourcing and Situation"
    ],
    "supportCards": {
      "beforeYouRead": "<strong>New classes. Crowded cities. Calls for change. A new ladder, still a ladder.</strong> As you read, keep three columns: what industry changed, who answered and how, and what kept going.",
      "readingTarget": "How much did industrialization change life for working families between 1750 and 1900, and how did people answer the changes?"
    },
    "vocabulary": [
      "Middle Class",
      "Working Class",
      "Urbanization",
      "Labor Union",
      "Socialism",
      "Communism",
      "Reform",
      "Tanzimat",
      "Self-Strengthening",
      "Continuity"
    ],
    "sections": [
      {
        "number": "1",
        "label": "The Question",
        "heading": "A Ladder of Land and Birth",
        "blocks": [
          {
            "type": "p",
            "html": "Topic 5.7 ended on a turn. Machines and new money made goods cheaper and more varied, but living standards rose only \"for some.\" Not everyone gained from the new economy, and not everyone accepted it. This reading asks two questions about the people who worked in the mills, mines, and docks. What did industry do to their lives? And what did they, and others, do about it?"
          },
          {
            "type": "p",
            "html": "Start with what was already there. In 1750 most people in Britain, as almost everywhere, lived in the countryside. Society was a ladder of rank. At the top were landowning families: the aristocracy, nobles with titles, and the gentry, landowners just below them. Their wealth and rank came from land they inherited. Below them were farmers, craftsmen, and laborers. Most families worked together, on the farm or at home: women spun thread, and children helped as soon as they could."
          }
        ],
        "callout": {
          "label": "AP Thinking, Continuity and Change",
          "raw": "<p><strong>Keep three columns.</strong> This lesson joins two topics: 5.9, how industry changed society, and 5.8, how people called for change. It ends with 5.10's question: how much changed? For every part of the story, ask what changed, who answered, and what kept going. A <span class=\"kt\">continuity</span> is something that kept going while other things changed.</p>"
        }
      },
      {
        "number": "2",
        "label": "A New Ladder",
        "heading": "Two New Classes, and an Old Top",
        "blocks": [
          {
            "type": "p",
            "html": "Industry did not end the ladder of rank. It rebuilt it, with two groups bigger and more important than ever. The <span class=\"kt\">middle class</span> was made up of factory owners, merchants, and bankers, and the people who ran things for them, from engineers, doctors, and lawyers to managers and clerks. Their place came from money they made and the education they paid for, not from land or titles. In Britain, the Reform Act of 1832 gave the vote to most middle-class men in the towns."
          },
          {
            "type": "p",
            "html": "The industrial <span class=\"kt\">working class</span> was made up of people who depended mainly on the wages they earned in mills, mines, docks, and workshops, at the hours the employer set. The mills, mines, and machines belonged to the employer, though some skilled workers owned the tools they brought to work."
          },
          {
            "type": "p",
            "html": "And the old top kept going. Landed families kept their land, their titles, and much of their power. In 1900 Britain's prime minister, Lord Salisbury, was a marquess, a high-ranking noble. The ladder had new rungs. It was still a ladder."
          }
        ],
        "callout": {
          "label": "AP Thinking, Continuity and Change",
          "raw": "<p><strong>Say both halves.</strong> For the ladder of rank, name one thing that changed and one thing that kept going. A historian who names only the change, or only the continuity, has told half the story.</p>"
        }
      },
      {
        "number": "3",
        "label": "Work and Home",
        "heading": "Work and Home, Split by Class",
        "blocks": [
          {
            "type": "p",
            "html": "Women and children had always worked. What changed was where they worked, and the answer split by class. The College Board puts it this way: \"While women and often children in working class families typically held wage-earning jobs to supplement their families’ income, middle-class women who did not have the same economic demands to satisfy were increasingly limited to roles in the household or roles focused on child development.\""
          },
          {
            "type": "p",
            "html": "In working-class families, one wage was rarely enough. So women and often children took wage-earning jobs to add to the family's income. In a survey of British textile mills in 1833, women and girls were a majority of the workers in most kinds of mill. Many more worked in domestic service, the largest job for women, or sewed at home, paid by the piece. Women were usually paid less than men. The same pattern spread with industry: in Japan in 1900, about 62 percent of the workers in private factories were women, most of them in textile mills."
          },
          {
            "type": "p",
            "html": "Many middle-class families could live on one earner's pay, and that became the ideal. The wife was increasingly expected to stay out of paid work and to run the home and raise the children. But an ideal is not every family's life. Some families could not afford it, and some middle-class women earned money or ran businesses. In 1861 Isabella Beeton's best-selling Book of Household Management compared the mistress of a house to \"the commander of an army.\" The \"domestics\" she commanded were servants, most of them working-class women. In both classes, women had fewer rights than men, and women who earned wages were usually paid less."
          }
        ],
        "callout": {
          "label": "AP Thinking, Continuity and Change",
          "raw": "<p><strong>Same industry, different lives.</strong> Women had always worked. What changed was where they worked, and the answer split by class: what did the two classes' women have in common, and what made them differ? The College Board's answer turns on one idea: whether the family needed another wage.</p>"
        }
      },
      {
        "number": "4",
        "label": "Crowded Cities",
        "heading": "Cities That Could Not Keep Up",
        "blocks": [
          {
            "type": "p",
            "html": "The fastest change was where people lived. <span class=\"kt\">Urbanization</span> means that a growing share of people live in towns and cities. (A city can grow without that share rising, if the countryside grows just as fast.) In Britain the cities grew and the share rose too. Manchester, the great cotton town, had about 23,000 people in a count of 1773, about 70,000 at the first census in 1801, and more than 300,000 by 1851, counting the larger borough. That year's census found, for the first time, more than half the people of England and Wales living in towns."
          },
          {
            "type": "p",
            "html": "People arrived faster than anyone could build homes, sewers, and water pipes. The College Board names six challenges. Coal smoke hung over the towns and waste ran into the rivers (pollution). Wages barely paid the rent (poverty). Whole families lived in one room or a cellar (housing shortages). New streets had no sewers or clean water (insufficient infrastructure). Cholera, a disease spread by dirty water, killed about 53,000 people in England and Wales in 1848 and 1849 (public health crises). And more people were charged with serious crimes, with peaks in 1842 and 1848, though the numbers also rose because towns set up police (increased crime)."
          },
          {
            "type": "p",
            "html": "In the 1840s, a baby born in Manchester could expect to live only about 25 to 28 years, against about 40 to 42 for England and Wales as a whole. The averages are pulled down by the many babies and young children who died. And it was not only Britain. The same thing happened wherever global trade and industry drew people in. Manhattan, in New York, grew from about 515,000 people in 1850 to about 1.4 million in 1890, many of them immigrants. In his 1890 book, the reporter Jacob Riis printed a picture made from his flash photograph of a room \"not thirteen feet either way\" where twelve men and women slept, paying \"five cents a spot.\""
          },
          {
            "type": "p",
            "html": "Two writers described Manchester in these years. Friedrich Engels, a young German who worked in a cotton business his father partly owned, wrote a book in 1845 about the filth and crowding of its workers' streets. A business directory printed in Manchester by Whellan and Company in the early 1850s opened instead with the city's \"tall chimneys,\" which \"betoken the activity, enterprise, and wealth of its inhabitants.\" Same city, two pictures."
          }
        ],
        "callout": {
          "label": "AP Thinking, Sourcing and Situation",
          "raw": "<p><strong>Ask who, why, and for whom.</strong> When two sources describe the same thing differently, do not just pick one. Ask who made each, what each maker wanted, and who each was written for. Then decide what each can and cannot tell you. You will try it on Engels and the directory in the Skill Builder.</p>"
        }
      },
      {
        "number": "5",
        "label": "Calls for Change",
        "heading": "Workers Organize, Thinkers Imagine",
        "blocks": [
          {
            "type": "p",
            "html": "People did not simply accept these conditions. At first, organizing was a crime: Britain's Combination Acts of 1799 and 1800 made it illegal for workers to join together to demand higher wages or shorter hours. Parliament repealed them in 1824. From then on, workers could form a <span class=\"kt\">labor union</span>: a group of workers who bargain with their employer together, and who can strike, stopping work together, when bargaining fails. Unions formed the Trades Union Congress in 1868, and a law of 1871 gave them legal standing. A law of 1847 limited women and young people in textile mills to ten hours of work a day, from 1848."
          },
          {
            "type": "p",
            "html": "Workers also wanted a voice in government. From 1838 the Chartists, a mass movement of working people, demanded a vote for every man; Parliament rejected their petitions in 1839, 1842, and 1848. Workers' parties formed in different countries. In Germany, two workers' parties united in 1875, and in 1890 they won more votes than any other party, renaming themselves the Social Democratic Party. In Britain, unions and socialists founded a committee in 1900 that became the Labour Party in 1906. Many of these parties wanted more than better pay: they wanted a different kind of society."
          },
          {
            "type": "p",
            "html": "Some thinkers did not want to fix the factory system; they wanted to replace it. They were angry at who held power, not only at low wages. <span class=\"kt\">Socialism</span> was the idea that land, factories, and the other things a society uses to make wealth should be owned and run in common, for everyone, not by private owners for their own profit. In 1848 Karl Marx and the same Friedrich Engels published The Communist Manifesto. It opened its first section: \"The history of all hitherto existing society is the history of class struggles.\" Industry, Marx argued, was splitting society into two classes, owners and workers. One day the workers would overthrow the owners, end private ownership of factories and land, and build a society with no classes. He called that end point <span class=\"kt\">communism</span>. By 1900, no revolution like the one Marx predicted had won lasting power in an industrial country."
          }
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "raw": "<p><strong>Conditions, then calls.</strong> Link a condition from Section 4 to a call for change in this section. Ask what workers or thinkers wanted, and whether they wanted to fix the system or replace it.</p>"
        }
      },
      {
        "number": "6",
        "label": "Reformers and Empires",
        "heading": "Reformers, Governments, and Old Empires",
        "blocks": [
          {
            "type": "p",
            "html": "Other people tried to fix the worst problems without overthrowing anything. A <span class=\"kt\">reform</span> changes a law or a system to fix a problem. The College Board says \"governments, organizations, and individuals\" pushed four kinds. <strong>Political:</strong> Britain's Reform Acts of 1867 and 1884 gave the vote to many working men, though no woman could vote in a British national election until 1918. <strong>Social:</strong> the Factory Act of 1833 banned children under nine from most textile mills, and the Mines Act of 1842 stopped women, girls, and boys under ten from working inside mines. <strong>Educational:</strong> the Education Act of 1870 set up public elementary schools, and from 1880 children had to attend. <strong>Urban:</strong> after the \"Great Stink\" of 1858, when the River Thames, which carried London's sewage, smelled foul, London built a huge system of new sewers."
          },
          {
            "type": "p",
            "html": "Some governments reformed to defeat their critics. In Germany, Otto von Bismarck, the chancellor, banned socialist groups, meetings, and newspapers in 1878, though socialists could still run for election. Then he gave workers health insurance (1883), insurance for injuries at work (1884), and pensions for old age and disability (1889), hoping in part to win workers away from the socialists."
          },
          {
            "type": "p",
            "html": "Outside Europe, the pressure was different. The Ottoman Empire and Qing China had few factories of their own. Their pressure came from stronger powers, and more and more from the industrial powers' armies, warships, and trade. Both governments tried to modernize their economies and armies. From 1839 the Ottoman <span class=\"kt\">Tanzimat</span> (\"reorganization\") promised all subjects safety and fair taxes, and the state built factories and telegraph lines. A constitution came in 1876 and a parliament first met in 1877, but in 1878 Sultan Abdulhamid II shut it down. In China, after losing the Opium Wars (Unit 6), and while still fighting the Taiping rebels in a huge civil war, Qing officials began <span class=\"kt\">Self-Strengthening</span> in the early 1860s. Qing forces captured the rebels' capital, Nanjing, in 1864. The officials built arsenals such as the Jiangnan Arsenal in Shanghai (1865) and a navy yard at Fuzhou (1866). In 1867 Woren, the emperor's tutor, opposed teaching Western mathematics at the government's language school. In 1898 the Empress Dowager Cixi and officials who opposed reform stopped the Guangxu Emperor's hundred days of reforms."
          }
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "raw": "<p><strong>Cause, call, effect.</strong> Every call for change in this section had a cause and an effect. For each one, ask what pushed people to act, what they wanted, and what actually happened. Some calls won what they asked for. Others failed, or were stopped by people who held power.</p>"
        }
      },
      {
        "number": "7",
        "label": "How Much Changed?",
        "heading": "Weigh It Like a Historian",
        "blocks": [
          {
            "type": "p",
            "html": "Topic 5.10 asks the College Board's question for the whole unit: to what extent did industrialization bring change from 1750 to 1900? \"To what extent\" means how much. To measure a change, a historian asks three things. How big was it? How far did it reach, to which places and which people? And what kept going beside it?"
          },
          {
            "type": "p",
            "html": "For working families in industrial cities, a lot changed: where they lived, where and how long they worked, and, by 1900, their unions, votes, schools, and sewers. In Britain, one careful estimate finds that working families' standard of living rose by less than 15 percent from the 1780s to the 1850s; most historians agree it grew much faster from about 1860 to 1900. But a lot kept going. The ladder of rank was still a ladder. Many city workers were still poor in 1900, and women could vote in national elections almost nowhere. Most of the world's people still farmed: in India, the census of 1901 found about two-thirds of the people living by farming."
          },
          {
            "type": "p",
            "html": "Railroads, steamships, and the telegraph had reached the interiors of continents, and trade and migration grew: about 55 million Europeans moved to the Americas and Australia between 1850 and 1914 (a pattern that ran just past this unit), and many of them filled cities such as New York. But not every big change of these years was industry's. Enlightenment thinkers used reason to question old traditions, including the role of religion in public life, and argued that people are born with natural rights and that government is a social contract. Those ideas came before the revolutions of 1775 to 1826, which built new nation-states. Nationalism, a new loyalty to the nation, made most of Italy one kingdom in 1861 (Rome joined in 1870) and created a German Empire in 1871. The two revolutions met. Workers used the language of rights to demand the vote, as the Chartists did, and Bismarck's insurance laws were made for a German Empire that was itself new in 1871."
          },
          {
            "type": "p",
            "html": "So, what did industry change, and how did people answer? It rebuilt the ladder of rank, split women's lives by class, and packed people into cities that could not keep up. Workers answered with unions and parties, thinkers such as Marx imagined a different society, and governments, organizations, and individuals pushed reforms; the Ottoman and Qing governments reformed under pressure from the industrial powers, against resistance at home. How much all of that changed life, and for whom, is the judgment you will make."
          },
          {
            "type": "p",
            "html": "Industrial states now needed raw materials and markets, and had new tools to take them. That is Unit 6."
          }
        ],
        "callout": {
          "label": "AP Thinking, Continuity and Change",
          "raw": "<p><strong>A judgment needs both sides.</strong> \"Everything changed\" and \"nothing changed\" are both easy to write and hard to defend. A strong judgment names something that changed and something that kept going, and says for whom the change was greatest.</p>"
        }
      }
    ],
    "takeaway": "In 1750 most people lived in the countryside, and landed families sat at the top of a ladder of rank. Industry rebuilt the ladder: a middle class rose by money and education, a working class lived on wages, and landed families kept much of their power. Working-class women and often children earned wages, while middle-class women were increasingly kept to the home. Cities such as Manchester and New York grew faster than anyone could build homes and sewers, bringing pollution, poverty, crowding, disease, and crime. Workers formed unions and parties, socialists and Marx imagined a society without private owners, and governments, organizations, and individuals pushed political, social, educational, and urban reforms. The Ottoman and Qing governments reformed under pressure from the industrial powers, and met resistance at home. Life changed a great deal for working families, but much kept going. New classes. Crowded cities. Calls for change. A new ladder, still a ladder.",
    "checkBadge": "Check Your Thinking",
    "checkTitle": "Three Questions, Supported Answers Only",
    "questions": [
      {
        "num": "01",
        "skill": "Continuity and Change",
        "text": "Using Section 2, explain ONE way industry changed the ladder of rank and ONE way the old ladder kept going. Give a detail for each.",
        "placeholder": "One change was... One thing that kept going was..."
      },
      {
        "num": "02",
        "skill": "Causation",
        "text": "Using Sections 4 and 5, choose ONE problem of the industrial city and ONE way workers organized. Explain how conditions like that problem pushed workers to organize, and what they wanted.",
        "placeholder": "One problem was... Workers organized by... because... They wanted..."
      },
      {
        "num": "03",
        "skill": "Causation",
        "text": "Using Section 6, explain what pushed the Ottoman OR the Qing government to modernize, and name one person or group who resisted.",
        "placeholder": "The ... government modernized because... One reform was... was resisted by..."
      }
    ],
    "submitNote": "Organize your thinking here, submit your final work in Canvas.",
    "navPrev": {
      "href": "#",
      "label": "&#8592; Map &amp; Geography"
    },
    "navNext": {
      "href": "#",
      "label": "Content Delivery &#8594;"
    },
    "lessonFile": "",
    "padQuestionNumbers": true
  },
  "6.12": {
    "topicKey": "6.12",
    "title": "Reasons and Roads to Empire",
    "sourceFile": "first-and-10-topic-6-12-reasons-and-roads-to-empire.html",
    "unitDir": "unit-6",
    "moduleBadge": "Module 02",
    "moduleName": "First &amp; 10 Reading",
    "readingEyebrow": "First &amp; 10 Reading",
    "supportHeadings": {
      "before": "The Story to Hold Onto",
      "target": "Question for Today"
    },
    "showFooter": true,
    "showFooterNote": false,
    "titleHtml": "Reasons and <em>Roads</em> to Empire",
    "deck": "By 1900 a handful of states ruled much of the world. This reading asks two questions about how that happened. How did governments convince people at home that taking other people's land was right? And how did they actually take it? Four ideas answer the first question. Five roads answer the second.",
    "skillTags": [
      "Causation",
      "Comparison",
      "Contextualization"
    ],
    "supportCards": {
      "beforeYouRead": "<strong>Four ideas sold empire. Five roads took it. One destination.</strong> As you read, keep two lists. For each idea: who at home did it persuade? For each road: who held power before, how did it change hands, and who moved in?",
      "readingTarget": "How did states sell an empire at home, and how did they take one abroad, between 1750 and 1900?"
    },
    "vocabulary": [
      "Imperialism",
      "Ideology",
      "Social Darwinism",
      "Nationalism",
      "Civilizing Mission",
      "Missionary",
      "Protectorate",
      "Direct Control",
      "Annex",
      "Berlin Conference",
      "Settler Colony",
      "Land Empire"
    ],
    "sections": [
      {
        "number": "1",
        "label": "The Need",
        "heading": "Power Was Not Enough",
        "blocks": [
          {
            "type": "p",
            "html": "Unit 5 ended with a turn. Industrial states needed raw materials and markets from the rest of the world, and they had new tools to take them. <span class=\"kt\">Imperialism</span>, one country taking control of other lands and peoples, is what Unit 6 is about. But having the power to take a place is not the same as having a reason. And having a reason is not the same as holding the land. Empire had to be <strong>sold at home</strong>, and it had to be <strong>taken abroad</strong>. This reading tells both halves."
          },
          {
            "type": "p",
            "html": "Start at home. By the late 1800s, elected parliaments in countries such as Britain, France and Germany voted the money their governments spent. (Not every empire worked this way: Russia's tsar had no elected parliament until 1906.) Taxpayers paid for many of the armies sent overseas, and voters chose the people who voted that money. Governments needed young men willing to serve as soldiers and officials. Churchgoers gave the money that sent missionaries abroad. So a government that wanted an empire had to <strong>persuade</strong> people. Many of the arguments it used were <span class=\"kt\">ideologies</span>: sets of ideas that explain how the world works and say what is right."
          },
          {
            "type": "p",
            "html": "Watch one politician do it. On 28 July 1885 Jules Ferry, who had been France's prime minister until that spring, asked France's elected Chamber of Deputies for more money for a war France had been fighting since 1883 in Madagascar, a large island off the southeast coast of Africa. He gave three kinds of reasons (his words are translated from French). France's factories needed new places to sell their goods. A great nation that stayed at home would \"descend from the first rank to the third or the fourth.\" And third:"
          },
          {
            "type": "pull",
            "html": "\"The superior races have a right because they have a duty. They have the duty to civilize the inferior races.\""
          },
          {
            "type": "p",
            "html": "Ferry was not describing the world. He was trying to win a vote. The Chamber voted the money."
          }
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "raw": "<p><strong>One cause, not the cause.</strong> The College Board asks how ideologies <em>contributed to</em> imperialism. Look at Ferry's first reason: factories needing buyers is not an ideology. Keep a separate list of causes that are not ideas.</p>"
        }
      },
      {
        "number": "2",
        "label": "Two Ideas",
        "heading": "Science and the Nation",
        "blocks": [
          {
            "type": "p",
            "html": "<strong>Science.</strong> In 1859 Charles Darwin argued that living things change over many generations, because the creatures best suited to their surroundings tend to survive and have young. In 1864 the English writer Herbert Spencer gave that idea a catchy name: \"survival of the fittest.\" Darwin later wrote about human ancestry and race himself, in 1871, and he shared many of the prejudices of his time. But natural selection only describes how living things change. It does not say who should rule. Other people claimed that it did. Races and nations, they said, compete like animals, and the strong rightly rule the weak. That is <span class=\"kt\">Social Darwinism</span>. It dressed a much older ranking of races, with Europeans at the top, in the language of science. In November 1900, while British soldiers were fighting a war in South Africa, the British scientist Karl Pearson told a lecture audience in Newcastle that a nation stays strong by contest, \"chiefly by way of war with inferior races.\" He called this the scientific view of a nation, and he wanted his listeners to accept wars abroad as natural."
          },
          {
            "type": "p",
            "html": "Its trick was to turn power into proof. If Britain ruled India, that showed the British were \"fitter,\" so British rule was natural. Spencer himself ranked races this way, yet he opposed conquering them. Others used his phrase to defend conquest. Once an idea is out in the world, the people who use it decide what it is for."
          },
          {
            "type": "p",
            "html": "<strong>The nation.</strong> You met <span class=\"kt\">nationalism</span>, loyalty to a nation, in Unit 5, building new states such as Italy (1861) and Germany (1871). After 1871 the great powers measured themselves against each other, and colonies became a way to keep score. That was Ferry's \"first rank\" argument. In 1897 Germany's foreign secretary, Bernhard von Bülow, told the German parliament: \"we do not want to put anyone in our shadow, but we also demand our place in the sun\" (translated from German). Supporters of empire could say that anyone who doubted it doubted the country."
          }
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "raw": "<p><strong>Ask who, and to do what.</strong> An idea helps cause something only when it moves someone to act. For each idea, name the people it was meant to win over, then name what they did: vote, pay, serve, give, or believe.</p>"
        }
      },
      {
        "number": "3",
        "label": "Two More Ideas",
        "heading": "Duty and Faith",
        "blocks": [
          {
            "type": "p",
            "html": "<strong>Duty.</strong> The <span class=\"kt\">civilizing mission</span> was the claim that ruling other peoples was a duty, even a sacrifice, because the rulers were bringing them something better: schools, railways, law, medicine. In British India in 1835, the official Thomas Macaulay argued for English-language schools to create \"a class of persons, Indian in blood and colour, but English in taste, in opinions, in morals, and in intellect.\" In 1899 the British poet Rudyard Kipling urged the United States, which had just taken the Philippines, to \"Take up the White Man's burden.\" This treats whole peoples as children who need a guardian. The people being \"civilized\" were never asked, and they already had civilizations of their own."
          },
          {
            "type": "p",
            "html": "Some people at home said so out loud. A few days after Ferry's speech, Georges Clemenceau answered him in the same chamber: \"Superior races? Inferior races? That is easily said!\" (translated from French). The justifications were arguments, and arguments could be answered."
          },
          {
            "type": "p",
            "html": "<strong>Faith.</strong> From the 1790s, churchgoers in Britain paid for new missionary societies. Each <span class=\"kt\">missionary</span> they sent went abroad to bring people to Christianity. Catholic missions grew too, many of them French. Most missionaries went for their faith, not for a flag. But the desire to convert people became an argument for empire. At home, it made empire sound like an act of love. Abroad, an attack on missionaries could become a reason to act: in 1858 France and Spain sent warships to Vietnam and gave the execution of Catholic missionaries as a reason."
          },
          {
            "type": "p",
            "html": "So the four ideas were not the only causes of empire, and not the only arguments for it. But they made empire sound right, not only profitable. They <strong>persuaded</strong> people. They <strong>reinforced each other</strong>: Ferry put race, nation and duty into one speech. And they were <strong>hard to argue with</strong>: if a conquest succeeded, Social Darwinism called that proof, and if a people resisted, the civilizing mission called that a sign they needed civilizing."
          }
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "raw": "<p><strong>A myth to drop.</strong> \"Europeans ruled because they were more advanced\" is the ideology talking, not the history. It is what the justifications claimed. Your job is to explain what the claim did, not to repeat it.</p>"
        }
      },
      {
        "number": "4",
        "label": "Both Halves",
        "heading": "From a Vote to a Conquest",
        "blocks": [
          {
            "type": "p",
            "html": "Now follow Ferry's vote to the island. French warships had been attacking Madagascar's ports since 1883, and the money he won was for that war. In December 1885 a treaty ended the war and gave France control of Madagascar's dealings with other countries. France said that made the island its <span class=\"kt\">protectorate</span>, a place that keeps its own ruler but is under a stronger state's control. The queen's government did not agree that it had given that much away. In 1895 came a second war, and a French army took the capital. In 1896 France made Madagascar a colony, and in 1897 it sent Queen Ranavalona III into exile."
          },
          {
            "type": "p",
            "html": "A war, a vote, a treaty, a second war, a colony: the selling in Paris and the taking on the island went on together. That is one road to empire. There were others, and some of them were older than some of these ideas: the United States bought Louisiana in 1803, long before anyone wrote \"survival of the fittest.\""
          },
          {
            "type": "p",
            "html": "A map of 1900 shows <em>where</em> power ended up, not <em>how</em> it got there. To compare the roads, ask the same three questions of every one: <strong>Who held power before? How did it change hands? Who moved in?</strong>"
          }
        ],
        "callout": {
          "label": "AP Thinking, Comparison",
          "raw": "<p>The College Board asks you to <strong>compare processes</strong>: the ways power shifted, not a list of empires. The three questions give you the differences. Keep reading for what all the roads shared.</p>"
        }
      },
      {
        "number": "5",
        "label": "Roads 1 and 2",
        "heading": "Takeovers and New Flags",
        "blocks": [
          {
            "type": "p",
            "html": "<strong>Road 1: a government takes over from a company or a king.</strong> In Unit 4 you met joint-stock companies that could trade, raise soldiers and rule land. When the Dutch East India Company's charter ran out on 31 December 1799, the Dutch government took over its lands, and over the 1800s it tightened and spread its rule across what is now Indonesia. In India, after a great rebellion in 1857 (Topic 6.3), Britain's Parliament ended the British East India Company's rule in 1858. The border did not change. The ruler did. Historians call that <span class=\"kt\">direct control</span>: the state itself, not a business, now governed."
          },
          {
            "type": "p",
            "html": "The strangest case was the Congo. From 1885 it was not Belgium's colony. It was <strong>King Leopold II's own state</strong>. His agents forced people to collect wild rubber, with beatings, hostage-taking and killing. Reports of the violence helped push Belgium's parliament to act, and in 1908 it voted to <span class=\"kt\">annex</span> the Congo, to take it over. That is just after this unit ends, but it finishes the story. Forced labor went on for years under Belgian rule too."
          },
          {
            "type": "p",
            "html": "<strong>Road 2: new flags over Asia and the Pacific.</strong> Spain and Portugal had built great empires in the 1500s. By the 1800s they were fading, and newer powers moved in. Britain took Burma. France took Vietnam, Cambodia and Laos. Germany took part of New Guinea. Two of the new powers were not European. <strong>Japan</strong> beat Qing China in a war, and in the 1895 peace treaty China gave Japan the island of <strong>Taiwan</strong>. The <strong>United States</strong> beat Spain in 1898, and in that treaty Spain gave up the <strong>Philippines</strong>, the same islands Kipling wrote about the next year. In Taiwan and the Philippines, power changed hands by a treaty at the end of a war, signed by two governments. The people who lived on the islands did not sign."
          }
        ],
        "callout": {
          "label": "AP Thinking, Contextualization",
          "raw": "<p><strong>Put one event inside a bigger story.</strong> Japan taking Taiwan in 1895 makes more sense inside Topic 5.6: a country that had industrialized quickly now had the ships, the army and the wish to be treated as a great power. Context should <em>explain</em> the event, not just come before it.</p>"
        }
      },
      {
        "number": "6",
        "label": "Road 3",
        "heading": "Africa: War and Diplomacy",
        "blocks": [
          {
            "type": "p",
            "html": "<strong>Road 3 used two tools together.</strong> <strong>Diplomacy</strong> set the rules. From November 1884 to February 1885, at the <span class=\"kt\">Berlin Conference</span>, fourteen states agreed on rules for claiming African land, and no African state was invited. A power that took new land on the coast had to tell the other powers and set up enough authority there to protect existing rights and trade. <strong>The conference did not draw Africa's borders.</strong> Most were drawn later, in treaties between European powers and in treaties that European agents pressed on African rulers, who often did not understand them as giving away their land."
          },
          {
            "type": "p",
            "html": "Read the agreement and you can hear one of the four ideas inside it. In Article 6 the powers with land or influence in the Congo region promised to care for the \"moral and material well-being\" of the people living there. Those peoples had no seat in the room."
          },
          {
            "type": "p",
            "html": "<strong>Warfare</strong> turned claims into control. France sent armies inland from Senegal for years and joined its conquests into French West Africa, beginning in 1895. Britain fought the Asante kingdom in West Africa more than once. Tools from Unit 5, such as steamships, the medicine quinine against malaria, and rifles that fired faster, made many of these wars short and one-sided. By 1914 only two African states, Ethiopia and Liberia, were still independent."
          }
        ],
        "callout": {
          "label": "AP Thinking, Comparison",
          "raw": "<p><strong>A myth to drop:</strong> \"The Berlin Conference divided Africa.\" It set <em>rules</em> for claiming land. The claims became borders later, through treaties and conquest. Diplomacy and war were two tools on one road.</p>"
        }
      },
      {
        "number": "7",
        "label": "Roads 4 and 5",
        "heading": "Settlers and Neighbors",
        "blocks": [
          {
            "type": "p",
            "html": "<strong>Road 4: settlers who came to stay.</strong> Around 1900, about a thousand British men in the top civil service ruled most of India, with Indian clerks and an army of mostly Indian soldiers. Most British people there expected to go home one day. A <span class=\"kt\">settler colony</span> was different: large numbers of people from the ruling country moved in, took land and made it their home. In New Zealand, British officials and Māori chiefs signed the Treaty of Waitangi in 1840. The English text gave the Queen full \"Sovereignty.\" The Māori text, which most chiefs signed, used a word closer to \"governorship\" and promised the chiefs full authority over their lands. By 1858 settlers outnumbered Māori, and wars over authority and land were fought from 1845 to 1872. France sent settlers to Algeria after 1830."
          },
          {
            "type": "p",
            "html": "<strong>Road 5: growing next door.</strong> The United States, Russia and Japan also conquered and settled the land beside them, building <span class=\"kt\">land empires</span>. The United States bought Louisiana from France in 1803, forced Native nations west of the Mississippi River after 1830, and took California and the Southwest from Mexico in a war that ended in 1848. Russia pushed into Central Asia and took Tashkent in 1865 and Samarkand in 1868. Japan annexed Hokkaido, just across a narrow strait, in 1869 and sent settlers onto the land of the Ainu people. At home this was often called growth, not empire. For the people who already lived there, it looked much the same."
          },
          {
            "type": "p",
            "html": "So, how did ideas help cause empire, and how were the ways of taking it different? <strong>Four ideas</strong>, beside other causes such as factories' needs and new tools, persuaded the people an empire needed at home. <strong>Five roads</strong> took the land, and they differed in who held power before, how it changed hands, and who moved in. <strong>Every road ended in the same place: one state ruling land that other people had ruled.</strong>"
          },
          {
            "type": "p",
            "html": "Every one of those maps was drawn over people who were already there. In Topic 6.3: what did they do?"
          }
        ],
        "callout": {
          "label": "AP Thinking, Comparison",
          "raw": "<p>A strong comparison says <strong>how two processes were alike, how they were different, and why</strong>. The \"why\" is usually the hardest part. Ask what the state wanted from the land, and who was already ruling it.</p>"
        }
      }
    ],
    "takeaway": "Industrial states had the power to take other people's land, but empire had to be sold at home and taken abroad. Four ideologies did the selling. Social Darwinism dressed an old racial ranking as science. Nationalism made colonies a scoreboard (Ferry's \"first rank,\" 1885; Bülow's \"place in the sun,\" 1897). The civilizing mission called rule a duty (Ferry, 1885; Kipling, 1899). The desire to convert people sent missionaries abroad and gave governments a reason to act (Vietnam, 1858). The ideas were one cause among several: they persuaded voters, soldiers, donors and officials. In Madagascar, France was already at war when Paris voted more money in 1885; a treaty that year, a second war in 1895 and a colony in 1896 followed. States took land by five roads: governments took over from companies or a king (Dutch lands, 1799; India, 1858; the Congo, 1908); new powers took lands in Asia and the Pacific as Spain and Portugal faded (Taiwan, 1895; the Philippines, 1898); Europeans used diplomacy (Berlin set rules, not borders) and war in Africa; settlers moved in to stay (New Zealand after 1840); and the United States, Russia and Japan conquered and settled their neighbors. Four ideas, five roads, one destination: a state ruling land that other people had ruled.",
    "checkBadge": "Check Your Thinking",
    "checkTitle": "Three Questions, Supported Answers Only",
    "questions": [
      {
        "num": "01",
        "skill": "Causation",
        "text": "Using Sections 1 to 3, choose ONE of the four ideologies. Explain what it claimed, who at home it was meant to persuade, and what it asked them to believe or do. Use a detail from the reading.",
        "placeholder": "I chose... It claimed that... It was meant to persuade... to... For example..."
      },
      {
        "num": "02",
        "skill": "Developments and Processes",
        "text": "Using Section 4, explain how France went from a speech in Paris to ruling Madagascar. Put the steps in order, and say which step was diplomacy and which steps were war.",
        "placeholder": "The war began in... In July 1885... Then... The diplomacy was... The wars were..."
      },
      {
        "num": "03",
        "skill": "Comparison",
        "text": "Using Sections 5 to 7, choose TWO of the five roads. Explain one way they were alike and one way they were different, with a specific example from each road.",
        "placeholder": "Road ___ and Road ___ were alike because both... They were different because... For example..."
      }
    ],
    "submitNote": "Organize your thinking here, submit your final work in Canvas.",
    "navPrev": {
      "href": "#",
      "label": "&#8592; Map &amp; Geography"
    },
    "navNext": {
      "href": "#",
      "label": "Content Delivery &#8594;"
    },
    "lessonFile": "",
    "padQuestionNumbers": true
  },
  "6.45": {
    "topicKey": "6.45",
    "title": "What the Land Gave, Who Set the Terms",
    "sourceFile": "first-and-10-topic-6-45-what-the-land-gave-who-set-the-terms.html",
    "unitDir": "unit-6",
    "moduleBadge": "Module 02",
    "moduleName": "First &amp; 10 Reading",
    "readingEyebrow": "First &amp; 10 Reading",
    "supportHeadings": {
      "before": "The Story to Hold Onto",
      "target": "Question for Today"
    },
    "showFooter": true,
    "showFooterNote": false,
    "titleHtml": "What the Land Gave, <em>Who Set the Terms</em>",
    "deck": "Factories needed raw materials and growing cities needed food, so whole regions of the world came to sell one or two things abroad. What each could sell depended on its land. But who decided the price, the ships, the loans and the rules? This reading follows the goods from the ground they came from to the people who set the terms.",
    "skillTags": [
      "Continuity and Change",
      "Causation",
      "Contextualization"
    ],
    "supportCards": {
      "beforeYouRead": "<strong>The land decided what a place could sell. Factories and cities decided how much. Whoever set the terms kept the advantage.</strong> As you read, make a table with four columns: <strong>Place, What did the land give?, Who wanted it?, Who set the terms, and how?</strong>",
      "readingTarget": "How did the land, and the people who controlled the money and the trade, build a world economy between 1750 and 1900?"
    },
    "vocabulary": [
      "Raw Materials",
      "Export Economy",
      "Industrial Crop",
      "Broker",
      "Guano",
      "Finished Goods",
      "Economic Imperialism",
      "Investment",
      "Opium Wars",
      "Unequal Treaty",
      "Tariff",
      "Creditor",
      "Commodity"
    ],
    "sections": [
      {
        "number": "1",
        "label": "The Demand",
        "heading": "Hungry Factories, Hungry Cities",
        "blocks": [
          {
            "type": "p",
            "html": "Topic 6.3 ended with a turn: even where people kept their land, the world economy reached them. So what did the industrial countries want from them, and who decided the price?"
          },
          {
            "type": "p",
            "html": "By the 1800s Britain's factories turned out cloth, soap, machines and rails. Every factory needed <span class=\"kt\">raw materials</span>, the unprocessed things a factory turns into products, and many of them could not be grown or dug in Britain: cotton to spin, oils to make soap and to grease machines, and later rubber."
          },
          {
            "type": "p",
            "html": "At the same time, the people who worked in the factories lived in growing cities. By 1851 more than half the people of England and Wales lived in towns, and people in towns buy their food rather than grow it. So the industrial countries needed two things from the rest of the world: <strong>raw materials for factories and food for city workers.</strong>"
          },
          {
            "type": "p",
            "html": "Around the world, whole regions came to specialize in one or two of those things, grown or dug for sale abroad. Historians call that an <span class=\"kt\">export economy</span>. Where each one grew up depended on the land."
          }
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "raw": "<p><strong>The land alone did not make an export economy.</strong> A river or a mine had been there for centuries. What changed was that factories and cities far away suddenly wanted what it held. Keep both halves in every answer: what the land gave, and who wanted it.</p>"
        }
      },
      {
        "number": "2",
        "label": "What the Land Gave",
        "heading": "Crops for Factories",
        "blocks": [
          {
            "type": "p",
            "html": "<strong>Cotton in Egypt.</strong> The Nile gave water and the sun gave heat. From the 1820s the ruler, Muhammad Ali, made farmers grow a new long-fibered cotton that British spinners prized, and had canals dug to water it in summer, when the Nile ran low. A crop grown to supply factories is an <span class=\"kt\">industrial crop</span>. Then, from 1861 to 1865, the American Civil War cut off cotton from the United States South, where most of Britain's cotton had come from. British mills turned to Egypt, prices soared, and Egyptian farmers planted far more. When the war ended, American cotton came back and prices fell. Remember that rise and fall. Egypt comes back in Section 6."
          },
          {
            "type": "p",
            "html": "<strong>Palm oil in West Africa.</strong> Oil palms grew in the forest belt near the coast, many of them in groves that the villages around them tended. People there had cooked with palm oil for centuries. After Britain ended its own slave trade in 1807, British merchants turned more and more to palm oil, to make soap and candles and to grease machines. Britain's imports rose from under 200 tons a year in the late 1790s to more than 30,000 tons a year by the early 1850s. African producers gathered and pressed the fruit, and African traders called <span class=\"kt\">brokers</span>, the middlemen of the trade, carried the oil down the rivers to European ships."
          }
        ],
        "callout": {
          "label": "AP Thinking, Continuity and Change",
          "raw": "<p>Palm oil was not new to West Africa (<em>continuity</em>). Who wanted it, and how much, was new (<em>change</em>). <strong>For every export, ask whether the good itself was new, or only the buyer.</strong></p>"
        }
      },
      {
        "number": "3",
        "label": "What the Land Gave",
        "heading": "Riches Already There, and Food for Cities",
        "blocks": [
          {
            "type": "p",
            "html": "Some exports were not grown at all. They were taken from what was already there. <strong>Rubber</strong> came from trees that grew wild in the Amazon rainforest and from wild vines in the Congo basin. Factories wanted it once it could be made tough and stretchy (1839), and wanted far more once the air-filled bicycle tire arrived in 1888. In the Congo, King Leopold II of Belgium ruled the land as his own state. From 1891 his state claimed the forests' rubber, and his agents and soldiers forced villages to bring it in, punishing those who brought too little with beatings, hostage-taking and killing."
          },
          {
            "type": "p",
            "html": "On the dry coast of <strong>Peru</strong> it almost never rains, so the droppings of millions of seabirds, called <span class=\"kt\">guano</span>, piled up on offshore islands and dried. Guano is a powerful fertilizer, something spread on fields to make crops grow. From the 1840s Peru sold it to farmers in Britain, whose fields fed growing cities, and to farmers in the United States, who spread it on worn-out wheat, cotton and tobacco fields. Farther south, the rainless Atacama coast held guano and also nitrates, another fertilizer. Chile took most of that coast from Peru and Bolivia in the War of the Pacific (1879 to 1884). Peru went on selling guano, but Chile now held the nitrates. In <strong>South Africa</strong>, diamonds lay in pipes of old volcanic rock, and miners rushed to Kimberley in 1871 to dig them for wealthy buyers in Britain and the rest of Europe."
          },
          {
            "type": "p",
            "html": "<strong>Meat from Argentina and Uruguay</strong> fed the cities. The pampas are flat grasslands where cattle can graze all year. At first the cattle were worth their hides and salted beef. Then, from 1877, ships with freezing machines carried frozen meat across the Atlantic, and from the 1880s frozen beef and mutton went to Britain's cities. <strong>The grass was old. The cold ship was new.</strong>"
          }
        ],
        "callout": {
          "label": "AP Thinking, Environment",
          "raw": "<p>The College Board asks about <strong>various environmental factors</strong>. An environmental factor is something about a place's land, water or climate. Do not just write \"the environment.\" Name it: a river, a rainless coast, a forest belt, a grassland, a kind of rock.</p>"
        }
      },
      {
        "number": "4",
        "label": "The Turn",
        "heading": "An Old Pattern and a New Question",
        "blocks": [
          {
            "type": "p",
            "html": "What did the sellers do with the money? They bought <span class=\"kt\">finished goods</span>, the manufactured products of the industrial countries: cotton cloth, tools, guns, rails and locomotives. On the Niger Delta, European traders handed African brokers cloth, salt, cooking pots and guns on credit, and the brokers paid them back in palm oil."
          },
          {
            "type": "p",
            "html": "Raw goods out, finished goods back was an <strong>old pattern</strong>. Since the 1500s, silver and sugar had flowed from the Americas to Europe (Unit 4). What was <strong>new</strong> was what the goods were for (factories and city food), how much moved and how fast (steamships, railways, refrigeration), and the places drawn in, many of them not colonies."
          },
          {
            "type": "p",
            "html": "It sounds like a fair trade. But every trade has <strong>terms</strong>: the price, the taxes, the ships, the loans, the rules. Sometimes the seller set them. Peru's government owned the guano and controlled its sale, and buyers complained about the price. Often, though, the terms were set by someone far away. Industrial countries wanted buyers for what their factories made, and cheap raw materials. Their banks wanted places for <span class=\"kt\">investment</span>, putting money into a business, a loan or a project abroad to earn a profit."
          },
          {
            "type": "p",
            "html": "Sometimes they took a place and ruled it as a colony (Topic 6.2). Often they did not need to. When an industrial state or its businesses control another country's trade or money without ruling it, historians call it <span class=\"kt\">economic imperialism</span>. The College Board says it happened \"primarily in Asia and Latin America.\" <em>Primarily</em> means mostly, not only."
          }
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "raw": "<p>For every case in the rest of this reading, ask three questions. <strong>What was the push?</strong> (What did the industrial country or its businesses want?) <strong>What was the tool?</strong> (How did they get it?) <strong>Who set the terms?</strong></p>"
        }
      },
      {
        "number": "5",
        "label": "China",
        "heading": "Warships and Treaties",
        "blocks": [
          {
            "type": "p",
            "html": "People in Britain drank more and more Chinese tea, but China wanted few British goods, so British merchants paid in silver. They needed something China would buy. They found opium, a drug made from poppies. The East India Company, which ruled much of India, controlled opium growing in Bengal as a monopoly and sold the opium at auction in Calcutta to private merchants, many of them British, who smuggled it into China, where it was banned. American merchants carried opium from the Ottoman Empire. Opium coming into China rose from about 4,000 chests a year in 1790 to about 40,000 by the late 1830s, and silver flowed out of China to pay for it."
          },
          {
            "type": "p",
            "html": "In 1839 the emperor's commissioner, <strong>Lin Zexu</strong>, seized more than 20,000 chests of opium at Canton and destroyed it. Britain sent warships. In the first of the <span class=\"kt\">Opium Wars</span> (1839 to 1842), British steam warships and guns beat China's war junks and forts. The <strong>Treaty of Nanjing</strong> (1842) opened five Chinese ports to British merchants, gave Hong Kong to Britain, made China pay $21 million, and promised a fixed, published <span class=\"kt\">tariff</span>, the tax a country charges on goods coming in or going out. A second treaty in 1843 set the tariffs low and let British subjects in China be tried in British courts. In a second war (1856 to 1860) <strong>Britain, soon joined by France</strong>, fought China again and forced more: eleven more ports, and a legal opium trade."
          },
          {
            "type": "p",
            "html": "Historians call agreements like these <span class=\"kt\">unequal treaties</span>: China signed them after losing a war, and they gave rights to foreigners and none like them to China. <strong>China kept its emperor and its government. But it could no longer set its own tariffs, judge foreigners on its own soil, or keep opium out. (China's government still received the tariff money. What it could not do was raise the rate.)</strong>"
          }
        ],
        "callout": {
          "label": "AP Thinking, Contextualization",
          "raw": "<p>Why did a war about opium end in a treaty about ports and tariffs? Put it inside the bigger story: Britain's factories needed buyers, and its merchants needed something to trade for tea. <strong>What Britain wanted from China was trade on its own terms, not China itself to rule.</strong></p>"
        }
      },
      {
        "number": "6",
        "label": "Argentina and Egypt",
        "heading": "Loans and Debt",
        "blocks": [
          {
            "type": "p",
            "html": "<strong>Argentina</strong> had been independent since 1816, and it sold more and more to Europe: wool and hides, and later beef and wheat. But Buenos Aires sat on a wide, shallow river, and big ships had to anchor about twelve miles out. In 1882 Argentina's Congress approved a plan for new docks. A British engineer designed them, and the money was raised in London through a British bank, Barings. They were built from 1887 to 1897. British companies also came to own many of Argentina's railways. Argentina's leaders invited the money, and its landowners grew rich. But the loans had to be repaid in London, and when the boom collapsed in 1890, Argentina's economy shrank by about a tenth in a year. <strong>Historians still argue whether this was empire.</strong>"
          },
          {
            "type": "p",
            "html": "<strong>Egypt</strong> shows how an export could turn into a debt. During the American Civil War, cotton money poured in. Egypt's rulers borrowed heavily from European banks in those years and after, and Isma'il, who ruled from 1863, spent the loans on railways and canals and on finishing the Suez Canal, which opened in 1869. Then cotton prices fell, but the loans still had to be repaid. In 1875, deep in debt, Isma'il sold Egypt's shares in the canal to Britain. In 1876 a commission acting for Egypt's European <span class=\"kt\">creditors</span>, the people and banks a debt is owed to, began overseeing Egypt's debts. In 1882, after an Egyptian revolt led by Ahmed Urabi, Britain invaded and occupied Egypt. <strong>Control through debt ended in an army.</strong>"
          }
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "raw": "<p>Careful with cause. Cotton did not cause Egypt's debt by itself: costly loans and big building projects did much of it. And Egypt is in Africa. That is one reason to notice the word <em>primarily</em> in the College Board's sentence.</p>"
        }
      },
      {
        "number": "7",
        "label": "The Trade Itself",
        "heading": "Who Ran the Trade?",
        "blocks": [
          {
            "type": "p",
            "html": "A <span class=\"kt\">commodity</span> is a raw good bought and sold in bulk, like cotton or palm oil. The College Board says trade in <em>some</em> commodities was organized to give merchants and companies in Europe and the United States the advantage. To see how, follow a crop after it leaves the field. Growing it was only the first step. Then someone lent money, shipped it, sold it, and turned it into finished goods."
          },
          {
            "type": "p",
            "html": "<strong>Cotton.</strong> India had been the world's great maker of cotton cloth; by the mid-1800s it sent raw cotton to Britain and bought back British machine-made cloth. In Egypt, European firms ran the export houses of Alexandria, which bought the crop for shipment overseas, and the banks that financed them. The steps that made the most money were mostly in European hands."
          },
          {
            "type": "p",
            "html": "<strong>Palm oil.</strong> African brokers ran the trade inland, but European firms owned the ships, and the oil was sold in Britain, above all in Liverpool. When prices fell in the 1880s, British firms wanted to go inland and buy straight from the producers. <strong>Jaja of Opobo</strong> stood in the way. He had been enslaved as a boy and rose to become a broker-king. He controlled the trade inland, shipped oil to Britain himself, and taxed British traders. In 1887 a British official invited him to talks, seized him aboard a British ship, and had him sent into exile. When trade did not deliver the terms British firms wanted, force followed."
          },
          {
            "type": "p",
            "html": "So what built this world economy? <strong>The land decided what a place could sell. The factories and the cities decided how much the world would buy. And whoever set the terms kept the advantage.</strong> By 1900 much of Asia, Africa and Latin America sold raw goods and food and bought finished goods, while the most profitable steps stayed in Europe and the United States."
          },
          {
            "type": "p",
            "html": "Goods were not the only thing the new steamships carried. In Topic 6.6: people."
          }
        ],
        "callout": {
          "label": "AP Thinking, Continuity and Change",
          "raw": "<p>A strong claim names both halves: \"<strong>___ continued from earlier, but ___ changed, because ___.</strong>\" For example, from Unit 5: cloth was still made in Britain, as before 1750, but now machines in factories made it, because of the Industrial Revolution.</p>"
        }
      }
    ],
    "takeaway": "Between 1750 and 1900, factories that needed raw materials and cities that needed food turned regions around the world into export economies, each shaped by its land, water or climate: Egyptian cotton, West African palm oil, wild rubber from the Amazon and the Congo, Peruvian guano, South African diamonds, and meat from the pampas. The profits bought finished goods. Raw goods out, finished goods back was an old pattern; the purpose, the amount, the speed and the places were new. Industrial states and their businesses often set the terms without ruling, mostly in Asia and Latin America. In China they used the Opium Wars and unequal treaties. In Argentina they used investment. In Egypt debt ended in occupation in 1882. The trade in some commodities, such as opium, cotton and palm oil, was organized so that merchants and companies in Europe and the United States held the profitable steps. The land decided what; demand decided how much; whoever set the terms kept the advantage.",
    "checkBadge": "Check Your Thinking",
    "checkTitle": "Three Questions, Supported Answers Only",
    "questions": [
      {
        "num": "01",
        "skill": "Causation",
        "text": "Using Sections 1 to 3, choose TWO exports that came from different environments. For each, explain what the land, water or climate gave, and who wanted the export and why.",
        "placeholder": "The first export... The land gave... It was wanted by... because..."
      },
      {
        "num": "02",
        "skill": "Causation",
        "text": "Using Section 5, explain how Britain came to set the terms of China's trade without ruling China. Say what Britain wanted, what it used to get it, and one thing China could no longer control.",
        "placeholder": "Britain wanted... It used... After that China could no longer..."
      },
      {
        "num": "03",
        "skill": "Continuity and Change",
        "text": "Using Section 4 and one other section, explain one thing about world trade that continued from Unit 4 and one thing that changed between 1750 and 1900. Use one place from the reading as your example.",
        "placeholder": "One thing that continued was... One thing that changed was... For example, in..."
      }
    ],
    "submitNote": "Organize your thinking here, submit your final work in Canvas.",
    "navPrev": {
      "href": "#",
      "label": "&#8592; Map &amp; Geography"
    },
    "navNext": {
      "href": "#",
      "label": "Content Delivery &#8594;"
    },
    "lessonFile": "",
    "padQuestionNumbers": true
  },
  "6.67": {
    "topicKey": "6.67",
    "title": "People on the Move, and What Mattered Most",
    "sourceFile": "first-and-10-topic-6-67-people-on-the-move.html",
    "unitDir": "unit-6",
    "moduleBadge": "Module 02",
    "moduleName": "First &amp; 10 Reading",
    "readingEyebrow": "First &amp; 10 Reading",
    "supportHeadings": {
      "before": "The Story to Hold Onto",
      "target": "Question for Today"
    },
    "showFooter": true,
    "showFooterNote": false,
    "titleHtml": "People on the Move, <em>and What Mattered Most</em>",
    "deck": "Between 1750 and 1900 millions of people left home, more than ever before. Some chose to go. Some were tricked, sentenced or enslaved. This reading follows them from the village they left to the city or plantation they reached, asks what changed at both ends, and then asks a harder question: of everything empires and factories did to the world, what mattered most?",
    "skillTags": [
      "Causation",
      "Making Connections",
      "Argumentation"
    ],
    "supportCards": {
      "beforeYouRead": "<strong>A reason to leave, a way to go, and work at the other end. Both ends changed. How much did it matter? Weigh it: how many, how long, how deep.</strong> As you read, make a table with four columns: <strong>Who moved?, Why did they leave?, Who decided?, What changed?</strong>",
      "readingTarget": "Why did millions of people move between 1750 and 1900, what did it change, and how much did it matter next to the other effects of imperialism?"
    },
    "vocabulary": [
      "Push Factor",
      "Pull Factor",
      "Urbanization",
      "Return Migration",
      "Coerced Labor",
      "Indentured Servitude",
      "Convict Labor",
      "Remittance",
      "Ethnic Enclave",
      "Prejudice",
      "Chinese Exclusion Act",
      "Relative Significance",
      "Yardstick"
    ],
    "sections": [
      {
        "number": "1",
        "label": "A Reason to Leave",
        "heading": "Too Many People, Too Little Land",
        "blocks": [
          {
            "type": "p",
            "html": "Goods were not the only thing the new steamships and railways carried. They carried people. From 1846 to 1940, a historian counted three great streams of long-distance migration, each of roughly fifty million journeys. One ran from Europe to the Americas. One ran from India and southern China to Southeast Asia and the lands around the Indian Ocean. One ran from northern China, Russia, Korea and Japan into Manchuria, Siberia and Central Asia. (The two Asian streams grew most after 1900.)"
          },
          {
            "type": "p",
            "html": "A reason to leave home is called a <span class=\"kt\">push factor</span>. For many families it began with numbers. Europe had about 190 million people in 1800 and more than 400 million by 1900. China's population had about doubled in the 1700s. In farming villages, family land was split among more children, until a piece could no longer feed a family. This happened in countries with many factories and in countries with few. Millions left Britain and Germany. Millions also left southern China, where land was short and war had ruined whole districts."
          },
          {
            "type": "p",
            "html": "Then a crisis could turn a hard life into an impossible one. In 1845 a disease called the potato blight began to rot the crop most poor families in <strong>Ireland</strong> lived on, and it came back in most of the years that followed. By 1852 about a million people had died and more than a million had left. In Mount Lebanon it was the price of silk, which fell in the 1890s. In rural Japan it was falling crop prices and heavy land taxes in the 1880s."
          }
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "raw": "<p>The College Board asks for <strong>environmental</strong> factors and <strong>economic</strong> factors. The potato blight was environmental. A falling silk price was economic. Many migrants were pushed by both: say which is which.</p>"
        }
      },
      {
        "number": "2",
        "label": "A Way to Go",
        "heading": "Steam, Rails and the Pull of Cities",
        "blocks": [
          {
            "type": "p",
            "html": "A reason to leave is not enough. People also need a way to go. In the 1850s, under sail, an emigrant ship took about 40 days from Liverpool to New York. By the late 1860s a steamship took about 14. The ticket did not get cheaper, but the trip got much shorter, and steamships left on a timetable. Railways carried people to the ports and away from them."
          },
          {
            "type": "p",
            "html": "And there was work at the other end. A reason to go to one place in particular is a <span class=\"kt\">pull factor</span>. Factories, docks, mines, plantations and building sites all wanted workers. Because ships and trains ran to cities, that is where more and more migrants went, from across the ocean and from farms in the same country. Buenos Aires grew from about 180,000 people in 1869 to well over 600,000 in 1895, and nearly half of them had been born in Europe. When a growing share of people live in towns and cities, that is <span class=\"kt\">urbanization</span>, and migration was one of its main causes."
          },
          {
            "type": "p",
            "html": "A shorter trip could also be made twice. Many Italians who worked in Argentina went home with their savings, and some crossed every year for the harvest. Many Lebanese merchants sold goods in the Americas and then went home to build houses. Many Japanese farm workers went home from Hawaii when their contracts ended. Going home again, for a season or for good, is <span class=\"kt\">return migration</span>."
          }
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "raw": "<p>Three causes had to meet: <strong>a reason to leave, a way to go, and work at the other end.</strong> Take one away and the story changes. Steamships without hungry villages would have carried fewer people. Hungry villages without steam and rails would still have sent people, but fewer of them, more slowly, and fewer would have come home.</p>"
        }
      },
      {
        "number": "3",
        "label": "Who Decided?",
        "heading": "Many Chose. Many Did Not.",
        "blocks": [
          {
            "type": "p",
            "html": "<strong>Many people chose to go, often in search of work.</strong> Irish men worked on docks and railways in the United States, and Irish women as servants. Italians built and farmed in Argentina. Most Chinese who went to California in these years chose to go, many on borrowed money that they had to pay back out of their wages. And not every migrant was poor: British engineers went to India to build railways."
          },
          {
            "type": "p",
            "html": "But the new world economy also continued to rely on people who did not choose freely. Work that people are forced to do is <span class=\"kt\">coerced labor</span>. One kind was slavery. Britain banned its slave trade in 1807, and from 1808 the United States banned bringing enslaved people in from abroad (buying and selling them inside the country went on). Yet about 2.8 million more enslaved Africans were landed in the Americas after that, most in Brazil and Cuba. Slavery itself lasted in Cuba until 1886 and in Brazil until 1888."
          },
          {
            "type": "p",
            "html": "Britain ended slavery in most of its colonies in 1834. Sugar planters still wanted workers they could control, and recruiters found them in India. Under <span class=\"kt\">indentured servitude</span>, a worker signed a contract to work for one employer for a set number of years, usually five, in return for the voyage, a wage and a place to live. More than a million Indians went, to Mauritius, Trinidad and other colonies. The contract had teeth: a worker who left the plantation could be fined or jailed, and the written contract offered to workers going to Fiji did not say so. Chinese workers sent to Cuba and Peru signed for eight years, and many had been tricked or kidnapped."
          },
          {
            "type": "p",
            "html": "Others were sentenced. Britain shipped more than 162,000 prisoners to Australia between 1788 and 1868. Prisoners made to work are called <span class=\"kt\">convict labor</span>."
          }
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "raw": "<p>Free and forced are two ends of a line, and many migrants stood somewhere between. A man who signed a contract he could not read, or left because his children were starving, made a choice. <strong>Ask how much of a choice it was.</strong></p>"
        }
      },
      {
        "number": "4",
        "label": "The Place They Left",
        "heading": "New Roles at Home",
        "blocks": [
          {
            "type": "p",
            "html": "Every migrant left a place behind, and it changed. Migrants tended to be men. In 1890 there were more than 25 Chinese men in the United States for every Chinese woman. (Tended is the right word: Irish women left in about the same numbers as Irish men.) So in many villages the person missing was a husband or a son, and someone still had to deal with the debts, the officials and the children."
          },
          {
            "type": "p",
            "html": "In <strong>Sutera</strong>, a town in Sicily, wives had always handled the family's everyday money. While their husbands worked in America, they also made the big decisions alone, and they went to the officials themselves. Some bought or built a house on their own. They paid with <span class=\"kt\">remittances</span>, the money migrants sent home. (Most of Sutera's men left just after 1900, at the very end of this unit's years.) In <strong>Taishan</strong>, a county in southern China, women called \"Gold Mountain wives\" raised their children without their husbands, often for decades, while the men worked in California. Some ran the whole household."
          },
          {
            "type": "p",
            "html": "These were new roles, and they had limits. The money still came from the men. Most Taishan wives still lived in their husbands' families. Most of Sutera's men came home again."
          }
        ],
        "callout": {
          "label": "AP Thinking, Cause and Effect",
          "raw": "<p>An effect is stronger when you can name its limit. <strong>\"Women gained new roles, but the money still came from men abroad\"</strong> says more than \"women gained power.\"</p>"
        }
      },
      {
        "number": "5",
        "label": "The Place They Reached",
        "heading": "A Home Away from Home, and Walls",
        "blocks": [
          {
            "type": "p",
            "html": "A newcomer needed a bed, a job, a loan, and someone who spoke the same language. So migrants from one homeland settled together, in neighborhoods called <span class=\"kt\">ethnic enclaves</span>. In San Francisco's Chinatown, associations of men from the same districts housed newcomers, lent money and settled quarrels, and the streets had temples, theaters and Chinese newspapers. Irish parishes in Boston and New York gave a church, a school and help in hard times. Indian workers brought to Trinidad a Muslim procession of mourning, held each year in the month of Muharram. There it was called Hosay, and Hindus and people of African descent joined in. <strong>Enclaves met needs, and they carried a culture across the sea.</strong>"
          },
          {
            "type": "p",
            "html": "Not everyone welcomed them. <span class=\"kt\">Prejudice</span>, a judgment about a whole group made before knowing them, came in degrees. It could be words: in San Francisco a political party made \"The Chinese must go!\" its slogan. It could be fire: in Philadelphia in 1844, mobs angry at Irish Catholic immigrants burned two of their churches. It could be killing: in 1885, white miners at Rock Springs, Wyoming, killed at least 28 Chinese miners, and no one was convicted. In Trinidad in 1884, police fired on the Hosay processions and killed at least nine people; one historian counts 22."
          },
          {
            "type": "p",
            "html": "Then it became law. In 1875 the Page Act kept most Chinese women from entering the United States. In 1882 the <span class=\"kt\">Chinese Exclusion Act</span> stopped Chinese laborers from coming and said no Chinese immigrant could become a citizen. Canada put a tax on most Chinese arrivals in 1885. Natal, in southern Africa, set a language test in 1897, and Australia built its White Australia policy on another in 1901. States were now deciding who could cross their borders, and many decided by race."
          }
        ],
        "callout": {
          "label": "AP Thinking, Making Connections",
          "raw": "<p>The two ends of a journey were tied together. What happened in the place migrants reached could change the place they had left. <strong>Keep the laws of this section and the wives of Section 4 in mind: the Skill Builder asks you to connect them.</strong></p>"
        }
      },
      {
        "number": "6",
        "label": "One Effect of Four",
        "heading": "What Mattered Most?",
        "blocks": [
          {
            "type": "p",
            "html": "Migration did not happen by itself. Empires and a new world economy helped set it off. So it is one effect among several, and historians ask how much each one mattered compared with the others. That is <span class=\"kt\">relative significance</span>. Here are three other effects to set beside it."
          },
          {
            "type": "p",
            "html": "<strong>New rulers.</strong> Industrial states made old empires bigger and built new ones. By 1900 British India held about 230 million people under direct rule, and about 60 million more under Indian princes the British oversaw. In 1870 Europeans held mostly the edges of Africa. By 1914 only Ethiopia and Liberia were independent."
          },
          {
            "type": "p",
            "html": "<strong>A world economy built around the factories.</strong> Factories kept improving, so goods such as cloth and soap became cheaper, easier to find, and came in more kinds. Life got better <em>for some</em>. Whole regions sold raw goods and bought finished ones. It reached countries that were no empire's colonies: Argentina's railways ran on British money, and China lost the power to set its own tariffs."
          },
          {
            "type": "p",
            "html": "<strong>Pushback.</strong> Since the late 1700s people had been rising against governments they rejected, and new nations were born, as Haiti was in 1804 (Unit 5). Empires met the same answer. In 1857 a great rising shook British India. In 1896 Ethiopia beat an Italian army at Adwa and stayed independent. In 1885 the Indian National Congress met for the first time to ask for a share in governing."
          },
          {
            "type": "p",
            "html": "Which mattered most? You need a <span class=\"kt\">yardstick</span>, a measure you use on all of them so that the comparison is fair. This class uses three. <strong>How many</strong> people or places did it reach? <strong>How long</strong> did it last? <strong>How deep</strong> did it go, into daily life and into who made the decisions? Each effect lasted past 1900: India stayed under British rule until 1947 and most African colonies until the 1960s, China did not win back the power to set its tariffs until about 1930, and the Congress went on to lead India's movement for independence. The answer can change with the yardstick. That is not a problem. It is why you must say which one you are using."
          }
        ],
        "callout": {
          "label": "AP Thinking, Argumentation",
          "raw": "<p>\"Migration was important\" is not a claim about significance. <strong>\"By how many places it reached, ___ mattered more than ___, because ___\"</strong> is, because someone could test it.</p>"
        }
      },
      {
        "number": "7",
        "label": "The Judgment",
        "heading": "Let the Evidence Argue Back",
        "blocks": [
          {
            "type": "p",
            "html": "Suppose you say: \"The most significant effect of imperialism was new rulers, because they went the deepest.\" Now test it. First, <strong>corroborate</strong>: find other evidence that agrees. In King Leopold's Congo, the new rulers claimed the rubber in the forests and forced villages to bring it in. Next, <strong>qualify</strong>: find evidence that argues back. China and Argentina kept their own governments, so new rulers did not reach everyone. Last, <strong>modify</strong>: rewrite the claim so it fits all the evidence. \"Where conquest came, new rulers went the deepest, but the world economy reached places no empire ruled.\""
          },
          {
            "type": "p",
            "html": "The new claim is longer, and it is stronger, because it has already answered the best argument against it. Now it is your turn with migration. You have the evidence: who moved, why, who decided, and what changed at both ends."
          },
          {
            "type": "p",
            "html": "So why did millions move, and what did it change? <strong>They had a reason to leave, a way to go, and work at the other end. Many chose, and many did not. Women took on new roles in the places they left. In the places they reached, migrants built a home away from home, and many hosts built walls.</strong> How much that mattered is for you to argue."
          },
          {
            "type": "p",
            "html": "One more thing to carry forward. The empires of this unit were built in competition with one another. In Unit 7, that competition helps push the great powers toward war."
          }
        ],
        "callout": {
          "label": "AP Thinking, Argumentation",
          "raw": "<p><strong>Corroborate, qualify, modify.</strong> Evidence that argues back is not something to hide. Put it in your claim, with a word like <em>although</em>, <em>but</em> or <em>except where</em>.</p>"
        }
      }
    ],
    "takeaway": "Between 1750 and 1900 millions moved because three things met: a reason to leave (growing populations, too little land, and crises such as Ireland's potato blight), a way to go (steamships and railways, which also drew migrants to cities and let many return), and work at the other end. Many chose to go. But the world economy continued to rely on enslaved people, on Indian and Chinese indentured workers, and on convicts. In the places they left, women took on new roles. In the places they reached, migrants built ethnic enclaves, and met prejudice and laws such as the Chinese Exclusion Act of 1882. Migration was one effect of imperialism beside new rulers, a world economy built around the factories, and pushback. To say which mattered most, choose a yardstick (how many, how long, how deep) and let the evidence argue back.",
    "checkBadge": "Check Your Thinking",
    "checkTitle": "Three Questions, Supported Answers Only",
    "questions": [
      {
        "num": "01",
        "skill": "Causation",
        "text": "Using Sections 1 to 3, choose ONE group that moved. Explain why its people left, how they traveled or were taken, what work was waiting for them, and how much of the decision was their own.",
        "placeholder": "I chose... They left because... They traveled... The work was... The decision was..."
      },
      {
        "num": "02",
        "skill": "Causation",
        "text": "Using Sections 4 and 5, explain one way migration changed a place people left and one way it changed a place they reached. Use a named place for each, and say why the change happened.",
        "placeholder": "In..., the place they left,... because... In..., the place they reached,... because..."
      },
      {
        "num": "03",
        "skill": "Argumentation",
        "text": "Using Sections 6 and 7, choose ONE of these: new rulers, or the world economy built around the factories. Measure it with TWO of the three yardsticks, using a fact for each.",
        "placeholder": "I chose... By how..., it... because... By how..., it... because..."
      }
    ],
    "submitNote": "Organize your thinking here, submit your final work in Canvas.",
    "navPrev": {
      "href": "#",
      "label": "&#8592; Map &amp; Geography"
    },
    "navNext": {
      "href": "#",
      "label": "Content Delivery &#8594;"
    },
    "lessonFile": "",
    "padQuestionNumbers": true
  },
  "7.12": {
    "topicKey": "7.12",
    "title": "Old Orders and Rival Powers",
    "sourceFile": "first-and-10-topic-7-12-old-orders-and-rival-powers.html",
    "unitDir": "unit-7",
    "moduleBadge": "Module 02",
    "moduleName": "First &amp; 10 Reading",
    "readingEyebrow": "First &amp; 10 Reading",
    "supportHeadings": {
      "before": "The Story to Hold Onto",
      "target": "Question for Today"
    },
    "showFooter": true,
    "showFooterNote": false,
    "titleHtml": "Old Orders and <em>Rival Powers</em>",
    "deck": "In 1900 a few powers sat on top of the world, and some very old governments stood beside them. By 1923 four of those old governments were gone, and the powers had fought a world war against each other. This reading follows both stories, because they turn out to be one.",
    "skillTags": [
      "Continuity and Change",
      "Causation",
      "Contextualization"
    ],
    "supportCards": {
      "beforeYouRead": "<strong>Two old orders broke. Rivals went to war. The war finished two more. Much kept going.</strong> As you read, keep one chart with four rows: China, Mexico, Russia, the Ottomans. Leave an empty line after Mexico: the world war will go there. For each one, write the pressure from inside, the pressure from outside, the year it broke, and what kept going.",
      "readingTarget": "Why did old orders break after 1900, why did the strongest powers go to war with each other, and what did that war change?"
    },
    "vocabulary": [
      "Dynasty",
      "Indemnity",
      "Political Crisis",
      "Revolution",
      "Alliance",
      "Nationalism",
      "Ultimatum",
      "Mobilization",
      "Provisional Government",
      "Bolsheviks",
      "Communism",
      "Continuity"
    ],
    "sections": [
      {
        "number": "1",
        "label": "1900",
        "heading": "On Top of the World",
        "blocks": [
          {
            "type": "p",
            "html": "On 28 August 1900, soldiers of eight foreign powers marched through the Forbidden City in Beijing, the palace of China's emperors. They came from Russia, Japan, Britain, the United States, France, Germany, Italy and Austria-Hungary. That day they looked like one club, on top of the world. By the spring of 1917 all eight were in the same war, six on one side and two on the other. This reading asks two questions. What happened to the old order in that palace, and to others like it? And what happened to the club?"
          },
          {
            "type": "p",
            "html": "Start with who held power. In 1900 the industrial powers of the West, Britain, France, Germany, the United States and others, dominated the world. Among them they held colonies on every continent where people lived. Beside them stood older orders. Three were huge land empires, each ruled by a <span class=\"kt\">dynasty</span>, a family that hands down power: the Qing in China, the Romanovs in Russia, and the Ottomans, whose lands ran from the Balkans to Arabia. Mexico was different. It was a republic, but one man, Porfirio Díaz, had run it for most of the years since 1876."
          },
          {
            "type": "p",
            "html": "Each of them was being squeezed. <strong>Pressure from inside</strong> came from people who wanted land, bread, a say in government, or a nation of their own. <strong>Pressure from outside</strong> came from foreign armies, foreign lenders and foreign owners. An old government could often survive one kind. The two together were much harder to survive, because each made the other worse."
          }
        ],
        "callout": {
          "label": "AP Thinking, Continuity and Change",
          "raw": "<p><strong>Ask both halves.</strong> When a government falls, the change is easy to see. The harder question is what stayed the same. Think of a school that gets a new principal and a new name: which of its rules and habits are still there in the fall?</p>"
        }
      },
      {
        "number": "2",
        "label": "First Cracks",
        "heading": "China and Mexico Break",
        "blocks": [
          {
            "type": "p",
            "html": "<strong>China.</strong> For sixty years foreign powers had beaten the Qing in war and forced one-sided treaties on them. Japan beat China in 1895. In 1900 a peasant movement called the Boxers attacked foreigners and Chinese Christians, the court backed them, and the eight powers sent the army you met in the palace. The settlement made China pay an <span class=\"kt\">indemnity</span>, a payment a loser owes a winner, of 450 million taels of silver, with interest, over 39 years."
          },
          {
            "type": "p",
            "html": "So the court tried to save itself by changing. It built a modern army, opened new schools, sent students abroad and let the provinces elect assemblies. But the new officers had learned new ideas, the students wanted a stronger China, and the provincial leaders wanted a real say. In 1911 the court took over plans for provincial railways and turned to foreign banks to pay for them, and protests spread. On 10 October 1911 soldiers of the New Army rebelled in the city of Wuchang, and province after province broke away. On 12 February 1912 the court gave up the throne for the emperor, a boy of six. More than two thousand years of rule by emperors were over, and China was now a republic. Yet much of the old order was still there. Yuan Shikai, who had commanded the emperor's own army, became president, many of the old officials stayed on, and foreign powers kept their special rights. After Yuan died in 1916, local generals split the country among them."
          },
          {
            "type": "p",
            "html": "<strong>Mexico.</strong> Díaz had brought railways and foreign money, but foreign companies came to own much of the mines and oil, and the gains went to a few. Great estates had swallowed village land, and by 1910 most families in the countryside owned no land of their own. That year Díaz, who was nearly eighty, had his challenger, Francisco Madero, arrested, and then declared himself the winner of the election. This was a <span class=\"kt\">political crisis</span>, a moment when people stop accepting a government's right to rule. Madero called for a revolt, and in May 1911 Díaz resigned and left the country."
          },
          {
            "type": "p",
            "html": "The crisis had opened something deeper. In Morelos, a small state of sugar estates south of Mexico City, Emiliano Zapata led villagers who wanted their fields back. In the north Pancho Villa raised armies of ranch hands and miners. It had become a <span class=\"kt\">revolution</span>, a fight to change how society itself was ordered, and leaders fought each other for most of a decade. The Constitution of 1917 said large estates could be broken up and gave workers an eight-hour day. Yet power still went to generals: Díaz had been one, and by the end of 1920 another was president. The largest handouts of land came only in the 1930s."
          },
          {
            "type": "p",
            "html": "Notice the dates. China and Mexico broke <strong>before</strong> the world war began."
          }
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "raw": "<p><strong>Look for the link between the two pressures.</strong> A leaky roof is an outside problem and a tired beam is an inside one. The rain that comes through the leak is what rots the beam. In your chart, draw an arrow wherever one kind of pressure made the other kind worse.</p>"
        }
      },
      {
        "number": "3",
        "label": "Rivals",
        "heading": "The Strongest Squeeze Each Other",
        "blocks": [
          {
            "type": "p",
            "html": "Now go back to the club. The powers on top wanted the same things: land, raw materials such as rubber and copper, and markets for what their factories made. By 1914 seven European states had claimed almost all of Africa. There was little left to take without taking it from a rival. Germany, united only in 1871, had come late and wanted more."
          },
          {
            "type": "p",
            "html": "Twice Germany challenged France over Morocco, in North Africa. In 1905 Germany's Kaiser landed there and spoke up for Morocco's independence. In 1911 a German gunboat anchored off the port of Agadir. Britain backed France both times. Both crises were settled without a war, but they pushed Britain and France closer together and left Germany feeling surrounded."
          },
          {
            "type": "p",
            "html": "The rivalry reached the sea as well. From 1898 Germany passed laws to build a great battle fleet. Britain, an island, depended on its navy to protect its trade and its empire. In 1906 it launched HMS <em>Dreadnought</em>, a battleship so fast and so heavily armed that it made every older one out of date. Both countries raced to build more like it. Britain stayed ahead, but it now saw Germany as its main rival."
          },
          {
            "type": "p",
            "html": "Competing for empire did not start the war. It did something slower. It taught the strongest powers to see each other as threats."
          }
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "raw": "<p><strong>Long causes and quick ones.</strong> A forest can be dry for years before a match falls. When you explain a big event, say which causes made it possible and which ones set it off, and do not mix them up.</p>"
        }
      },
      {
        "number": "4",
        "label": "Three Dangers",
        "heading": "Land, Promises and Pride",
        "blocks": [
          {
            "type": "p",
            "html": "Three things turned that rivalry into something much more dangerous."
          },
          {
            "type": "p",
            "html": "<strong>Quarrels over land.</strong> France had lost Alsace and part of Lorraine to Germany in 1871. The hottest quarrel, though, was in the Balkans, in southeastern Europe, and it grew out of the other story in this reading. As the Ottoman Empire lost its lands there, its neighbors argued over who would get them. Austria-Hungary, which had run Bosnia since 1878, made it officially part of its empire in 1908. Serbia, next door, wanted Bosnia's people, many of them Serbs and other South Slavs, in a bigger Serbia. Russia backed Serbia but had to back down. Then, in the Balkan Wars of 1912 and 1913, Serbia nearly doubled in size."
          },
          {
            "type": "p",
            "html": "<strong>A web of promises.</strong> An <span class=\"kt\">alliance</span> is a promise between countries to help each other in war. Germany, Austria-Hungary and Italy formed one group. France and Russia formed another, and Britain settled its quarrels with both. The alliances were meant to scare rivals out of fighting, but they had flaws. They could pull all of Europe into one local quarrel. Some of their terms were secret. Britain had not promised France or Russia that it would fight, so no one was sure what it would do. And if Germany had to fight Russia, its plan was to beat France first, by marching through Belgium, a neutral country that Britain and other powers had promised to protect."
          },
          {
            "type": "p",
            "html": "<strong>Pride in the nation.</strong> <span class=\"kt\">Nationalism</span> is fierce loyalty to one's nation, or the wish for a nation of one's own. In Bosnia, some young South Slavs wanted to be free of Austria-Hungary. The rulers of Austria-Hungary, an empire of many peoples, feared that if one people left, others would follow. And the leaders of the great powers feared that backing down would make their country look weak."
          }
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "raw": "<p><strong>\"Flawed\" is a claim. Prove it.</strong> The College Board calls the alliance system <em>flawed</em>. When a source or a textbook uses a judging word, ask what the evidence for it is. Here there are four flaws to choose from.</p>"
        }
      },
      {
        "number": "5",
        "label": "Summer 1914",
        "heading": "Five Weeks",
        "blocks": [
          {
            "type": "p",
            "html": "On 28 June 1914, in Sarajevo, the capital of Bosnia, a nineteen-year-old named Gavrilo Princip shot Archduke Franz Ferdinand, next in line to the throne of Austria-Hungary, and his wife Sophie. A secret Serbian society had given Princip's group its weapons. Leaders had been murdered before in these years without a great war. This time the choices went differently."
          },
          {
            "type": "p",
            "html": "On 5 and 6 July Germany promised to stand by Austria-Hungary and left the decision about Serbia to its leaders. Historians call this the Blank Check. On 23 July Austria-Hungary sent Serbia an <span class=\"kt\">ultimatum</span>, a list of demands with a deadline, and its leaders expected Serbia to refuse. Serbia accepted some demands, many of them with conditions, and refused one outright, and on 28 July Austria-Hungary declared war. On 30 July Russia ordered the <span class=\"kt\">mobilization</span> of its whole army, which means calling up its soldiers and moving them toward its borders. On 1 August Germany declared war on Russia, and on 3 August on France. On 4 August German armies crossed into Belgium, and Britain declared war on Germany."
          },
          {
            "type": "p",
            "html": "No machine did this. At each step someone chose. But each choice left the next leader with less time and fewer ways out. Italy, Germany's own ally, chose to stay out in 1914 and joined the other side in 1915."
          },
          {
            "type": "p",
            "html": "And because the powers were empires, a war in Europe was a world war almost at once. India, Canada, Australia, New Zealand and South Africa were at war as soon as Britain was. Fighting began in West Africa in August, and Indian soldiers were in France by the end of September. In China, Japan attacked Germany's base at Qingdao. Fourteen years earlier the two had marched through the same palace."
          }
        ],
        "callout": {
          "label": "AP Thinking, Developments and Processes",
          "raw": "<p><strong>Explain a process, do not just list it.</strong> For each step say three things: what happened, who chose it, and why it led to the next step. A list of dates is a timeline. A list of dates joined by \"so\" is an explanation.</p>"
        }
      },
      {
        "number": "6",
        "label": "The War Breaks Two More",
        "heading": "Russia and the Ottomans",
        "blocks": [
          {
            "type": "p",
            "html": "<strong>Russia.</strong> In 1905 Russia had lost a war to Japan, and soldiers had fired on workers carrying a petition to the tsar's palace. Revolts spread, even in parts of the army, but enough soldiers obeyed the tsar, Nicholas II, for him to keep his throne. In 1917 he was still ruling almost alone, and peasants still wanted land. What was new was the world war. Millions of his soldiers had been killed, wounded or captured, and bread was short in the cities."
          },
          {
            "type": "p",
            "html": "On 8 March 1917 (23 February by Russia's old calendar) women workers in the capital, Petrograd, marched for bread. Strikes spread, and this time the soldiers joined the crowds. Within days the tsar gave up the throne, and more than three hundred years of Romanov rule were over. A <span class=\"kt\">Provisional Government</span>, meant to rule only until an election could be held, took his place. It stayed in the war and put off giving land to the peasants. That November (October by the old calendar) a party called the <span class=\"kt\">Bolsheviks</span>, led by Lenin and promising \"Peace, Land, and Bread,\" seized power. Their aim was <span class=\"kt\">communism</span>, a system in which land and factories belong to everyone together and not to private owners. So Russia had two revolutions in one year, and only the second was communist. By the end of 1922, after a civil war, most of the old empire was the Soviet Union. It still had rulers no one could vote out, and a secret police."
          },
          {
            "type": "p",
            "html": "<strong>The Ottomans.</strong> This empire had been losing land and borrowing money for decades. From 1881 a council run for its foreign lenders collected some of its taxes. In 1908 a group of officers and officials, the Young Turks, forced the sultan to bring back a constitution, but the losses went on. In 1914 the empire joined Germany's side, and in 1918 it lost. The winners planned to divide even its Turkish heartland. Mustafa Kemal, an Ottoman officer, led a national army from the town of Ankara and stopped them. The rule of the sultans ended in 1922, and on 29 October 1923 the Republic of Turkey was declared, with Kemal as its president and other Ottoman officers beside him."
          },
          {
            "type": "p",
            "html": "The war ended two more monarchies in 1918: Germany's Kaiser gave up his throne, and Austria-Hungary broke apart into new states."
          }
        ],
        "callout": {
          "label": "AP Thinking, Contextualization",
          "raw": "<p><strong>Use the bigger story to explain the timing.</strong> When something finally breaks, ask why it broke <em>then</em>. A bridge that has been rusting for years comes down in the week of the flood. The rust is a cause. The flood is the context that explains the date.</p>"
        }
      },
      {
        "number": "7",
        "label": "1923",
        "heading": "What Changed, What Kept Going",
        "blocks": [
          {
            "type": "p",
            "html": "By 1923 your chart is full. Four old orders had broken, and each had been squeezed from inside and from outside. China and Mexico broke before the war. In Russia and the Ottoman Empire the troubles were old, but the war pushed them past the point of saving. In place of an emperor, a dictator, a tsar and a sultan there were two new republics, a new constitution and the first communist state."
          },
          {
            "type": "p",
            "html": "Now look at the last column. <span class=\"kt\">Continuity</span> means what stays the same while other things change, and there was plenty of it: the emperor's own commander and his officials in charge of China's new republic, generals still ruling Mexico, rulers no one could vote out in Russia, the old empire's officers at the head of the new Turkey. The largest continuity sat on top. Britain and France came out of the war ruling <em>more</em> land than before, including most of the Ottomans' Arab lands. The empires at sea would give way too, but later in the century."
          },
          {
            "type": "p",
            "html": "<strong>Two old orders broke. Rivals went to war. The war finished two more. Much kept going.</strong>"
          },
          {
            "type": "p",
            "html": "In August 1914 many people hoped the war would be short. Topic 7.3 asks what they found instead: how do you fight a war that uses up a whole society?"
          }
        ],
        "callout": {
          "label": "AP Thinking, Continuity and Change",
          "raw": "<p><strong>A myth to drop:</strong> \"The First World War brought down all four old orders.\" Check the dates in your chart. For two of the four rows that cannot be true, and for the other two it is only part of the answer.</p>"
        }
      }
    ],
    "takeaway": "In 1900 the West dominated the world, and four old orders stood beside it under pressure from inside and outside. Two broke before the war: Qing China (1912), brought down by officers and students its own reforms had trained and provincial leaders its new assemblies had given a voice, and Díaz's Mexico (1911), where a stolen election became a revolution over land. Meanwhile the strongest powers became rivals as they competed for empire, resources and sea power. Quarrels over land in the Balkans, a flawed web of alliances and intense nationalism turned that rivalry into a world war in five weeks of decisions after the murder at Sarajevo (28 June 1914). The war then helped break two old orders already in trouble: Russia, where the tsar fell in March 1917 and the communist Bolsheviks took power that November, and the Ottoman Empire, replaced by the Republic of Turkey (1923). New states replaced old ones, but much kept going: men of the old order in power, rulers no one could vote out, and the power of Britain and France.",
    "checkBadge": "Check Your Thinking",
    "checkTitle": "Three Questions, Supported Answers Only",
    "questions": [
      {
        "num": "01",
        "skill": "Continuity and Change",
        "text": "Using Section 2, choose China or Mexico. Name one pressure from inside and one pressure from outside, explain how the old order broke, and name one thing that kept going afterward.",
        "placeholder": "I chose... Inside, ... Outside, ... The old order broke when... One thing that kept going was..."
      },
      {
        "num": "02",
        "skill": "Developments and Processes",
        "text": "Using Sections 4 and 5, choose THREE steps from the five weeks between 28 June and 4 August 1914. For each step, say who made a choice, what they chose, and how it led to the next step.",
        "placeholder": "First, ... chose to... so... Next, ... chose to... so... Then, ..."
      },
      {
        "num": "03",
        "skill": "Causation",
        "text": "Using Section 6, choose Russia or the Ottoman Empire. Name one trouble it already had before 1914, then explain what the war did that the old trouble had not done by itself.",
        "placeholder": "I chose... Before 1914 it already... The war..."
      }
    ],
    "submitNote": "Organize your thinking here, submit your final work in Canvas.",
    "navPrev": {
      "href": "#",
      "label": "&#8592; Map &amp; Geography"
    },
    "navNext": {
      "href": "#",
      "label": "Content Delivery &#8594;"
    },
    "lessonFile": "",
    "padQuestionNumbers": true
  },
  "7.45": {
    "topicKey": "7.45",
    "title": "Crisis and Control Between the Wars",
    "sourceFile": "first-and-10-topic-7-45-crisis-and-control-between-the-wars.html",
    "unitDir": "unit-7",
    "moduleBadge": "Module 02",
    "moduleName": "First &amp; 10 Reading",
    "readingEyebrow": "First &amp; 10 Reading",
    "supportHeadings": {
      "before": "The Story to Hold Onto",
      "target": "Question for Today"
    },
    "showFooter": true,
    "showFooterNote": false,
    "titleHtml": "Crisis and Control <em>Between the Wars</em>",
    "deck": "The First World War ended in 1918 and the Second began in 1939. In the years between, empires held on, the world economy crashed, and governments took charge as never before in peacetime. One word runs under all of it: control. Who had it, over what, and who pushed back?",
    "skillTags": [
      "Comparison",
      "Continuity and Change",
      "Sourcing"
    ],
    "supportCards": {
      "beforeYouRead": "<strong>Empires held on, and some grew. The economy crashed. Governments took charge. People pushed back.</strong> As you read, keep a control chart with five rows: United States, Italy, Brazil, Mexico, Soviet Union. Give it three columns: who ruled, what it took charge of, and who was left out or paid the price. Leave space under it for a map row.",
      "readingTarget": "How did governments answer economic crisis after 1900, and what changed and what stayed the same in who ruled whose land?"
    },
    "vocabulary": [
      "Mandate",
      "League of Nations",
      "Great Depression",
      "New Deal",
      "Fascism",
      "Corporation",
      "Expropriation",
      "Five-Year Plan",
      "Collective Farm",
      "Manchukuo",
      "Indian National Congress",
      "Strike"
    ],
    "sections": [
      {
        "number": "1",
        "label": "The Peace, 1919",
        "heading": "Whose Land Is It?",
        "blocks": [
          {
            "type": "p",
            "html": "Early in the morning of 6 April 1930, on a beach in western India, Mohandas Gandhi bent down and picked up a lump of salty mud. That was a crime. India was a British colony, and under British law Indians could not collect or sell their own salt. The government controlled it, and taxed it. One handful of mud raised two of the biggest questions of the years between the wars. <strong>How much should a government control what people make, buy and sell? And who gets to rule whose land?</strong>"
          },
          {
            "type": "p",
            "html": "Start with the land. By the end of the First World War four empires had broken: the German, Austro-Hungarian, Russian and Ottoman. But the empires of the winners held on. In 1919 Britain still ruled India, France still ruled much of West Africa, and Japan still ruled Korea and Taiwan. That is the main thing to remember about these years: most colonies stayed colonies."
          },
          {
            "type": "p",
            "html": "Some empires even grew. Germany had to give up its colonies, and the Ottoman Empire lost its Arab lands. The winners divided these places among themselves and called them <span class=\"kt\">mandates</span>. A mandate was land ruled by a stronger country, which was supposed to report to a new organization, the <span class=\"kt\">League of Nations</span>. For the Arab lands, the promise was that the people would one day stand alone. The League's own rules called the well-being of these peoples \"a sacred trust of civilisation.\" France took most of Cameroon and Togo, and also Syria and Lebanon. Britain took most of German East Africa and called it Tanganyika, and also took Palestine and Iraq. Japan took Germany's islands in the North Pacific."
          },
          {
            "type": "p",
            "html": "The people who lived there were given no vote on it. In July 1919 a congress of Syrians met in Damascus. It wrote that Arabs were \"by no means less developed\" than peoples in Europe had been when they won their independence, and it asked for \"absolutely complete political independence.\" The winners gave Syria to France anyway, and in July 1920 a French army defeated the Syrians outside Damascus and marched in. Most of the mandates changed hands without a new war, through the agreements that ended the last one. That is land gained <strong>by treaty settlement</strong>."
          }
        ],
        "callout": {
          "label": "AP Thinking, Sourcing",
          "raw": "<p><strong>Ask who wrote the kind words.</strong> \"A sacred trust\" sounds generous. Before you believe a promise, ask who made it, who was in the room, and what they stood to gain. Then look for someone who was not in the room.</p>"
        }
      },
      {
        "number": "2",
        "label": "The Crash, 1929",
        "heading": "Too Big to Fix Alone",
        "blocks": [
          {
            "type": "p",
            "html": "Now the other question, control of the economy. During the war, governments had run railways, set prices and rationed food. When peace came, many of them handed the controls back. But people had now seen what a government could do."
          },
          {
            "type": "p",
            "html": "Then came the <span class=\"kt\">Great Depression</span>, the worst economic crisis of the century. In the 1920s American banks and investors had lent heavily abroad, above all to Germany. The lending slowed, and in August 1929 the United States economy began to shrink. In October prices on the New York stock market collapsed, and things got much worse. Over the next few years about 9,000 American banks closed. Some opened again, but many families lost savings. Loans dried up. Countries put taxes on each other's goods to protect their own factories, which left everyone selling less."
          },
          {
            "type": "p",
            "html": "It spread because the world was tied together by trade. Between 1929 and 1933 the value of world trade fell by about two-thirds. In the United States about one worker in four had no job. In Germany about six million people were out of work. Farmers who grew crops to sell abroad were hit just as hard: in Burma the price of rice fell by about half in a year, and coffee from Brazil fell from about 22 cents a pound to under 9."
          },
          {
            "type": "p",
            "html": "A crisis this big could not be fixed by one family, one factory or one bank. People looked to their governments."
          }
        ],
        "callout": {
          "label": "AP Thinking, Contextualization",
          "raw": "<p><strong>Two causes, in order.</strong> The College Board says governments did more <em>following World War I and the onset of the Great Depression</em>. This section shows both. What had governments already learned to do during the war? What did the Depression add?</p>"
        }
      },
      {
        "number": "3",
        "label": "Taking Charge",
        "heading": "Four Governments, Four Ways",
        "blocks": [
          {
            "type": "p",
            "html": "Governments began to take a more active part in economic life. They did not all do the same thing."
          },
          {
            "type": "p",
            "html": "<strong>The United States, a democracy.</strong> From 1933 President Franklin D. Roosevelt's <span class=\"kt\">New Deal</span> spent government money on jobs building roads, dams and schools. It set new rules for banks, and in 1935 it created Social Security, which paid pensions to older people. At first those pensions left out farm workers and people who worked in other families' homes, which shut out about two-thirds of Black workers. The New Deal brought relief, but unemployment stayed high until the next war."
          },
          {
            "type": "p",
            "html": "<strong>Italy, a dictatorship.</strong> Benito Mussolini's government was built on <span class=\"kt\">fascism</span>, the belief that the nation comes before the person and that one leader must be obeyed. It had already banned strikes and independent unions in 1926. In 1934 it set up 22 <span class=\"kt\">corporations</span>. In fascist Italy that word did not mean a company. It meant a council that joined the owners and the workers of one industry under the state. On paper both sides had a seat. In practice workers had lost their power to bargain. By the end of the 1930s the state controlled most of Italy's shipbuilding and nearly half of its steel."
          },
          {
            "type": "p",
            "html": "<strong>Brazil, a strong ruler with a popular following.</strong> Getúlio Vargas took power in 1930. To push the price of coffee back up, his government bought coffee and destroyed it, about 78 million sacks by 1944. It built up industry, and it gave city workers a minimum wage and other protections. It also put the unions under government control and, from 1937, ruled without an elected congress and banned strikes."
          },
          {
            "type": "p",
            "html": "<strong>Mexico, an elected president with wide support.</strong> The Constitution of 1917 had promised land to villages. In the 1930s President Lázaro Cárdenas kept that promise on a huge scale: about 44 million acres, more than all the presidents before him together. In March 1938 foreign oil companies refused to obey Mexico's Supreme Court in a dispute over wages. Cárdenas announced an <span class=\"kt\">expropriation</span>, which means a government takes over private property, usually with a promise to pay. Thousands of people brought gifts to help with the debt: wedding rings, silver, even chickens."
          },
          {
            "type": "p",
            "html": "Look for the pattern. All four governments moved in to steer the economy. They differed in who had a say, and in who was left out."
          }
        ],
        "callout": {
          "label": "AP Thinking, Comparison",
          "raw": "<p><strong>Same, different, because.</strong> \"The United States had the New Deal and Italy had corporations\" is two facts, not a comparison. Name something they share, name one way they differ, then give a reason for the difference. Try it with a democracy and a dictatorship.</p>"
        }
      },
      {
        "number": "4",
        "label": "The Soviet Plan, 1928",
        "heading": "The Heaviest Hand",
        "blocks": [
          {
            "type": "p",
            "html": "One government had not waited for the crash. In October 1928, a year <strong>before</strong> it, the Soviet Union began its first <span class=\"kt\">Five-Year Plan</span>. In this communist state the government owned the big factories, and the plan told each one how much to make. So this was not an answer to the Depression. It was an answer to a fear of falling behind. Joseph Stalin, the country's ruler, said in 1931: \"We are fifty or a hundred years behind the advanced countries. We must make good this distance in ten years.\""
          },
          {
            "type": "p",
            "html": "At Magnitogorsk, on empty grassland near the Ural Mountains, a giant steelworks went up while its workers lived in tents and barracks. By official figures, the country made about 4 million tons of steel in 1928 and nearly 18 million in 1937."
          },
          {
            "type": "p",
            "html": "The cost was terrible. The plan needed grain to feed the cities and to sell abroad for machines. So the government forced farmers to give up their own fields and join <span class=\"kt\">collective farms</span>, large farms under state control. Families who resisted, or who were simply called rich, could be arrested. In 1930 and 1931 about 1.8 million people were deported, sent by force to distant places. Then the state took so much grain that people starved, and it went on selling some of that grain abroad. The famine of 1932 and 1933 killed at least 5 million people. The worst suffering was in Ukraine and Kazakhstan. Topic 7.8 returns to this famine."
          }
        ],
        "callout": {
          "label": "AP Thinking, Comparison",
          "raw": "<p><strong>Check the date before you compare.</strong> You can compare the Soviet plan with the other four rows of your chart, because in every row a government takes control. You cannot say the Depression caused it. 1928 comes before 1929.</p>"
        }
      },
      {
        "number": "5",
        "label": "Land Again, 1931",
        "heading": "Japan Takes Manchuria",
        "blocks": [
          {
            "type": "p",
            "html": "The crisis also reached back to the map. Japan already had an empire. The Depression hit it hard: sales of silk to America collapsed, and farm families lost the money they lived on. Some army officers had long wanted Manchuria, in the northeast of China, for its soybeans, coal and iron. Hard times made more people in Japan willing to follow them."
          },
          {
            "type": "p",
            "html": "On 18 September 1931 Japanese officers blew up a small piece of their own railway near the city of Mukden and blamed China. Then their army began to take the whole region. They had no orders from the government in Tokyo, which said that the fighting must not spread. The army kept going. In 1932 its officers set up a new country called <span class=\"kt\">Manchukuo</span> and put a famous face in front of it: Puyi, who had been the last emperor of China when he was a small boy. Japanese officers made the real decisions, and later that year Tokyo recognized the new country. This was land gained <strong>by conquest</strong>."
          },
          {
            "type": "p",
            "html": "The League of Nations investigated, and voted 42 to 1 that Manchuria belonged to China. The one vote was Japan's. Japan walked out of the League and kept the land. In 1940 its government announced a \"Greater East Asia Co-Prosperity Sphere.\" The name promised that Asian peoples would grow rich together. It meant an Asia run by Japan."
          }
        ],
        "callout": {
          "label": "AP Thinking, Continuity and Change",
          "raw": "<p><strong>Two ways to grow an empire.</strong> Britain and France got most of Germany's colonies in Africa by treaty settlement. Japan got Manchuria by conquest. Add both to the map row under your chart. In each case, notice the new name that covered what was going on: \"mandate,\" \"Manchukuo.\"</p>"
        }
      },
      {
        "number": "6",
        "label": "People Push Back",
        "heading": "India and West Africa",
        "blocks": [
          {
            "type": "p",
            "html": "Go back to the beach. The <span class=\"kt\">Indian National Congress</span> was founded in 1885 and spent its early years asking politely for a bigger say. In April 1919, in the city of Amritsar, a British officer ordered his soldiers to fire into a crowd in a walled garden. By the government's own count they killed at least 379 people. Soon Congress turned to mass protest, and in December 1929 it demanded complete independence."
          },
          {
            "type": "p",
            "html": "Gandhi chose salt because everybody needed it, rich or poor, Hindu or Muslim. After his handful of mud, women, men and children along the coast made salt together and broke the law on purpose, without using violence. More than 60,000 people went to jail. In 1937 Indians voted in governments for their own provinces, but Britain kept control of the army and foreign affairs. The British Empire in India had been pushed. It had not fallen."
          },
          {
            "type": "p",
            "html": "People pushed back against French rule in West Africa too, in congresses and in strikes. In February 1927 Lamine Senghor, a veteran from Senegal who had been gassed while fighting for France, spoke to an international congress in Brussels. \"It is a lie that slavery has been abolished,\" he said. \"It has only been modernized.\""
          },
          {
            "type": "p",
            "html": "In January 1933, in Lomé, the capital of the French mandate of Togo, the governor raised taxes because the Depression had cut his income. Market women led thousands of people through the streets, and the new taxes were suspended. In September 1938 railway workers at Thiès, in Senegal, went on <span class=\"kt\">strike</span>: they stopped work together. They had been asking for better pay, and then one of their leaders was ordered away to another town. Soldiers shot at least six of them dead. Within days the government made a deal. No striker would be punished, and it would look into what they asked for."
          }
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "raw": "<p><strong>Join the two halves.</strong> The protest in Lomé belongs to both topics. Trace it backward: why did the governor want more money in 1933? When one example links two stories, use it.</p>"
        }
      },
      {
        "number": "7",
        "label": "1939",
        "heading": "What Changed, What Kept Going",
        "blocks": [
          {
            "type": "p",
            "html": "By 1939 a lot had changed. Germany's colonies and the Ottomans' Arab lands had new rulers. Japan held Manchuria. Governments did far more in their economies than they had in 1914. Protest movements in India had millions of supporters, and people in West Africa had marched and gone on strike."
          },
          {
            "type": "p",
            "html": "But look at the whole map. <strong>Most of the colonies of 1919 were still colonies in 1939.</strong> The great empires overseas would break up only after another world war."
          },
          {
            "type": "p",
            "html": "<strong>Empires held on, and some grew. The economy crashed. Governments took charge. People pushed back.</strong>"
          },
          {
            "type": "p",
            "html": "The peace of 1919 had left angry losers and unhappy winners. The crash had left millions without work. Topic 7.6 asks the next question: why did that lead to a second world war?"
          }
        ],
        "callout": {
          "label": "AP Thinking, Continuity and Change",
          "raw": "<p><strong>A myth to drop:</strong> \"The First World War ended the age of empires.\" It ended some empires. Use your map row to show what happened to the others.</p>"
        }
      }
    ],
    "takeaway": "<strong>Empires held on, and some grew. The economy crashed. Governments took charge. People pushed back.</strong> Before you answer the questions, check your chart: do you have five governments, and one line for the map that shows land kept, land gained and people pushing back?",
    "checkBadge": "Check Your Thinking",
    "checkTitle": "Three Questions, Supported Answers Only",
    "questions": [
      {
        "num": "01",
        "skill": "Comparison",
        "text": "Using Sections 3 and 4, choose TWO governments from your control chart. Explain one way their control of the economy was similar and one way it was different, and give a reason for the difference.",
        "placeholder": "I chose... and... Both governments... One difference was... because..."
      },
      {
        "num": "02",
        "skill": "Sourcing",
        "text": "Using Section 1, compare the League's words, \"a sacred trust of civilisation,\" with the words of the congress in Damascus. Who was speaking each time, and what did each one want?",
        "placeholder": "The League's rules were written by... They wanted... The congress in Damascus was... It wanted..."
      },
      {
        "num": "03",
        "skill": "Continuity and Change",
        "text": "Using Sections 1, 5, 6 and 7, name one empire that gained land after 1918 and explain how it got it. Then describe one way people resisted imperial rule, and say what stayed the same by 1939.",
        "placeholder": "... gained... by... People resisted when... By 1939, what stayed the same was..."
      }
    ],
    "submitNote": "Organize your thinking here, submit your final work in Canvas.",
    "navPrev": {
      "href": "#",
      "label": "&#8592; Map &amp; Geography"
    },
    "navNext": {
      "href": "#",
      "label": "Content Delivery &#8594;"
    },
    "lessonFile": "",
    "padQuestionNumbers": true
  },
  "7.67": {
    "topicKey": "7.67",
    "title": "A Broken Peace and a Total War",
    "sourceFile": "first-and-10-topic-7-67-a-broken-peace-and-a-total-war.html",
    "unitDir": "unit-7",
    "moduleBadge": "Module 02",
    "moduleName": "First &amp; 10 Reading",
    "readingEyebrow": "First &amp; 10 Reading",
    "supportHeadings": {
      "before": "The Story to Hold Onto",
      "target": "Question for Today"
    },
    "showFooter": true,
    "showFooterNote": false,
    "titleHtml": "A Broken Peace <em>and a Total War</em>",
    "deck": "Only twenty years after the First World War, the world went to war again. This time the war reached into kitchens, schools and factories across the world. Why did it start? And how did governments get whole nations to fight it?",
    "skillTags": [
      "Causation",
      "Comparison",
      "Sourcing"
    ],
    "supportCards": {
      "beforeYouRead": "<strong>The peace was weak. Hard times opened the door. Dictators took land by force. Then whole nations fought, and most of the dead were civilians.</strong> As you read, keep two sets of notes. For Sections 1 to 4, make a list of causes, and put a star by the one you think mattered most. For Sections 5 and 6, make a chart with four rows: Britain, United States, Germany, Soviet Union. Give it three columns: put people to work, won them over, limited freedom.",
      "readingTarget": "What caused World War II and what came after it, and how were governments similar and different in the ways they fought it?"
    },
    "vocabulary": [
      "Treaty of Versailles",
      "Nazi Party",
      "Fascism",
      "Totalitarian",
      "Militarism",
      "Appeasement",
      "Total War",
      "Mobilize",
      "Propaganda",
      "Fire-bombing",
      "Atomic Bomb",
      "Civilian"
    ],
    "sections": [
      {
        "number": "1",
        "label": "The Peace, 1919",
        "heading": "A Peace That Could Not Last",
        "blocks": [
          {
            "type": "p",
            "html": "In 1933 the new government of Germany began pushing a cheap radio called the People's Receiver. It cost 76 marks, about half the price of a similar set. Why would a government want a radio in every kitchen? Hold on to that question. The answer runs through this whole story."
          },
          {
            "type": "p",
            "html": "Start with the peace. The <span class=\"kt\">Treaty of Versailles</span> of 1919 took from Germany about 13 percent of its land in Europe and all its colonies. It cut the German army to 100,000 men and allowed no air force. No German soldiers could enter the Rhineland, the region next to France. In Article 231 Germany had to accept \"responsibility\" for the loss and damage of the war, and to pay for it. In 1921 the bill, called reparations, was set at 132 billion gold marks. Germans of almost every party hated the treaty."
          },
          {
            "type": "p",
            "html": "But the peace was also weak. Germany paid only about a sixth of the bill, and in the 1930s the winners stopped making Germany obey the rules. Even two of the winners felt cheated. Italian nationalists called their victory \"mutilated,\" as if a piece had been cut off. At the peace conference Japan had asked for a promise of racial equality in the rules of the new League of Nations, and was turned down. The peace had left many people angry, and nobody strong enough to guard it."
          }
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "raw": "<p><strong>Hated and weak are two different problems.</strong> One gave people a reason to break the peace. The other meant that nobody would stop them. As you read on, look for a moment when each problem mattered.</p>"
        }
      },
      {
        "number": "2",
        "label": "Hard Times",
        "heading": "The Depression Opens the Door",
        "blocks": [
          {
            "type": "p",
            "html": "In 1928, with jobs coming back, Adolf Hitler's <span class=\"kt\">Nazi Party</span> won only 2.6 percent of the German vote. Then the world economy crashed. This was the Great Depression. By 1932 about six million Germans were out of work. Millions of others, such as shopkeepers and farmers, still had something and were afraid of losing it."
          },
          {
            "type": "p",
            "html": "The Nazis promised work, order and a strong Germany. They blamed Jews, Communists and the treaty for everything that had gone wrong. The blame they put on Jews was a lie. In July 1932 they won about 37 percent of the vote. That was more than any other party, but it was not a majority."
          }
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "raw": "<p><strong>Check the dates.</strong> The treaty was nine years old in 1928, and most Germans were not voting for Hitler. What changed between 1928 and 1932? A cause can wait for years until something else sets it off.</p>"
        }
      },
      {
        "number": "3",
        "label": "Dictators",
        "heading": "One Leader, One Party",
        "blocks": [
          {
            "type": "p",
            "html": "Voters did not make Hitler the head of the government. On 30 January 1933 the president of Germany <strong>appointed</strong> him chancellor, because the men around the president thought they could control him. They were wrong. In February the government suspended basic rights. In March it won the power to make laws without parliament. By July every other party was against the law."
          },
          {
            "type": "p",
            "html": "Germany was now a fascist state, as Italy already was under Benito Mussolini. <span class=\"kt\">Fascism</span> means one leader, one party, the nation above every person's rights, and force against anyone who disagrees. Germany was also <span class=\"kt\">totalitarian</span>: its government tried to control every part of life. So did the government of the Soviet Union under Joseph Stalin, which was communist, not fascist."
          },
          {
            "type": "p",
            "html": "Hitler wanted to tear up the treaty, take land in the east and rule over the people there. He had said so for years. But for his first years in power, he hid in public that he was ready to use force to get it. In May 1935 he said, \"Germany needs peace and desires peace.\" In November 1937, behind closed doors, he told his top commanders that Germany's problem \"can be solved only by the use of force.\" Building up an army and planning to use it to get what you want is called <span class=\"kt\">militarism</span>. The College Board names several causes of this war, and it puts the word <strong>especially</strong> in front of one: the rise of fascist and totalitarian governments. In Germany that rise brought militarism."
          }
        ],
        "callout": {
          "label": "AP Thinking, Sourcing",
          "raw": "<p><strong>Ask who was in the room.</strong> Hitler spoke of peace when the whole world was listening and of force when only a few men were. An officer wrote up the second meeting five days later, from short notes, and historians still argue over how exact a plan it was. Which of the two would you trust more, and why?</p>"
        }
      },
      {
        "number": "4",
        "label": "Land by Force",
        "heading": "Nobody Stops Them, 1931 to 1941",
        "blocks": [
          {
            "type": "p",
            "html": "Older empires already had land. Some leaders wanted theirs. Japan was short of coal, iron and farmland, and Manchuria, in China, had all three. Japan's army took it in 1931, and in July 1937 Japan began a full war against China. Some historians say World War II really began there. Italy's leader, Mussolini, wanted a new Roman Empire. He also wanted revenge, because Ethiopia had beaten an Italian army in 1896. In October 1935 Italy invaded Ethiopia, one of the few African countries that Europeans did not rule, and used poison gas. Ethiopia's emperor, Haile Selassie, went to the League of Nations in person in June 1936 and warned it: \"God and history will remember your judgment.\" The League had limited trade with Italy, but it had left out oil. Two weeks after he spoke, even those limits ended."
          },
          {
            "type": "p",
            "html": "Hitler had been watching. In March 1936, while Italy was still fighting in Ethiopia, he sent soldiers into the Rhineland, and nobody stopped him. In March 1938 he took Austria. In September 1938, at a meeting in Munich, Britain and France agreed to let him have part of Czechoslovakia. The Czechs were not in the room. This was <span class=\"kt\">appeasement</span>, which means giving an aggressive country what it wants in order to avoid a war. The leaders had reasons. They remembered the last war, their armies were not ready, and they had empires to protect. Britain's prime minister, Neville Chamberlain, told a crowd, \"I believe it is peace for our time.\""
          },
          {
            "type": "p",
            "html": "Less than six months later Hitler broke his promise and took the city of Prague. In August 1939 Germany and the Soviet Union promised not to attack each other, and secretly agreed to divide Poland. On 1 September 1939 Germany invaded Poland. Two days later Britain and France declared war. On 17 September the Soviet Union invaded Poland from the east. In June 1941 Germany broke its promise and invaded the Soviet Union too. In Asia, Japan pushed south, and the United States cut off its oil. In December 1941 Japan attacked the American navy at Pearl Harbor, in Hawaii, and Germany declared war on the United States. Now the wars in Asia and Europe were one world war."
          }
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "raw": "<p><strong>A myth to drop:</strong> \"The war started because of the Treaty of Versailles.\" The treaty is one cause. Use your list to say what each of the others added, and be ready to say which one you starred and why.</p>"
        }
      },
      {
        "number": "5",
        "label": "Total War",
        "heading": "Everyone Into the War",
        "blocks": [
          {
            "type": "p",
            "html": "This was a <span class=\"kt\">total war</span>. That means a government uses all its people and all its resources to fight, and enemy <span class=\"kt\">civilians</span>, people who are not soldiers, become targets too. In August 1940 the British prime minister, Winston Churchill, said it in one line: \"The front line runs through the factories.\" To <span class=\"kt\">mobilize</span> is to get people and resources ready and use them for the war. Every government did it, and many of the tools were the same."
          },
          {
            "type": "p",
            "html": "<strong>They put people to work.</strong> In December 1941 Britain began to draft women as well as men. In February 1942 American car factories stopped making cars and built for the war. When Germany invaded the Soviet Union in 1941, the Soviet government moved about 1,500 large factories east, out of reach. In some of them workers started the machines before the roof was on."
          },
          {
            "type": "p",
            "html": "<strong>They tried to win people over.</strong> <span class=\"kt\">Propaganda</span> is information made to get people to think or act a certain way. It came in art such as posters, in films and songs and, above all, by radio. In May 1941 nearly 54 million Americans listened to one talk by President Franklin D. Roosevelt. By about 1942 some 70 percent of German homes could listen to a radio. In July 1941 Stalin spoke to the Soviet people. His government had spent years teaching communism and had closed thousands of churches. But his opening words also spoke to them as family: \"Comrades! Citizens! Brothers and sisters!\" He called the fight a \"patriotic war.\" This is <span class=\"kt\">nationalism</span>: pride in your own nation and loyalty to it. Governments on both sides turned it up to get people to fight, work and give."
          },
          {
            "type": "p",
            "html": "<strong>They used ideologies.</strong> An ideology is a set of ideas about how a country should be run, and it can tell people what they owe the state. In Germany fascism said that the nation came before any person. One Nazi slogan was \"You are nothing, your nation is everything.\" A government that says so can ask for anything. In the Soviet Union communism had already put the factories and farms under the control of the state, so the government could order all of them into the war. Leaders in Britain and the United States used ideas too: they told people that they were fighting for freedom."
          },
          {
            "type": "p",
            "html": "<strong>They reached into their colonies.</strong> Britain's Indian Army grew to about 2.5 million soldiers, and more than 500,000 Africans served in British forces. In the Gold Coast, now Ghana, four vans with movie screens had shown war films to more than 500,000 people by the end of 1941, and asked villagers for food, savings and rubber. Not everyone had a choice: colonial governments also forced people to work. In 1943, in Bengal in eastern India, decisions made for the war helped turn a food shortage into a famine that killed about 2 to 3 million people."
          }
        ],
        "callout": {
          "label": "AP Thinking, Comparison",
          "raw": "<p><strong>Start with what is the same.</strong> Write one method that at least three of the four governments in your chart used, with a fact for each. The differences are in the next section.</p>"
        }
      },
      {
        "number": "6",
        "label": "Freedom",
        "heading": "What You Were Not Allowed to Say",
        "blocks": [
          {
            "type": "p",
            "html": "Here is where the governments differed most. In Germany it was a crime to listen to a foreign radio station. The punishment was prison, and people who spread what they had heard could be put to death. One Nazi court, the People's Court, sentenced more than 5,000 people to death. By August 1944 about 7.6 million foreigners were working in Germany, most of them by force. In the Soviet Union the government took people's private radios away. A worker who left a war job without permission could get five to eight years in a prison camp. Control like this did not end with the war. When Stalin died in 1953, about 2.5 million people were in Soviet prison camps and labor colonies."
          },
          {
            "type": "p",
            "html": "Democracies limited freedom too. Britain locked up thousands of people from enemy countries, and many of them were Jews who had run from Hitler. The United States forced about 120,000 people of Japanese descent out of their homes and into camps. Nearly 70,000 of them were American citizens. Black Americans fought in a segregated army. But in Britain and the United States people could still criticize the government in print and go to court. Why the difference? In Germany and the Soviet Union one party ruled, and nobody could remove it. In Britain and the United States leaders had to answer to elected lawmakers and to voters. Britain put off its general elections until 1945, but when many members of Parliament turned against Chamberlain in 1940, he had to resign. In January 1942 a young Black American, James G. Thompson, wrote to a newspaper asking for two victories: one over enemies abroad and one over racism at home. In Germany or the Soviet Union a public letter like that could have sent him to prison, or worse."
          },
          {
            "type": "p",
            "html": "While it fought, Nazi Germany also murdered six million Jewish people. That was not a way of winning the war. It was a crime of its own, the Holocaust, and Topic 7.8 is about it."
          }
        ],
        "callout": {
          "label": "AP Thinking, Comparison",
          "raw": "<p><strong>Do not stop at \"both sides did it.\"</strong> A strong comparison says how much, to whom, and what a person could do about it. Finish your third column with one fact for each country.</p>"
        }
      },
      {
        "number": "7",
        "label": "The Cost",
        "heading": "New Weapons, More Dead",
        "blocks": [
          {
            "type": "p",
            "html": "In a total war, cities were targets, and new weapons could reach them. German air raids killed more than 43,000 people in Britain in 1940 and 1941. British and American planes then used <span class=\"kt\">fire-bombing</span>, dropping bombs made to start huge fires. In July 1943 about 35,000 to 40,000 people died in Hamburg, Germany. In a single night in March 1945 about 100,000 died in Tokyo, Japan. On 6 August 1945 one American plane dropped one <span class=\"kt\">atomic bomb</span> on Hiroshima. Between 70,000 and 140,000 people were dead by the end of the year. Three days later a second bomb killed 40,000 to 70,000 in Nagasaki. Japan surrendered."
          },
          {
            "type": "p",
            "html": "At least 60 million people had died, about three times as many as in the First World War. Most of them were civilians."
          },
          {
            "type": "p",
            "html": "The war changed who had power. In October 1945 countries started the United Nations to try again to keep the peace. The two strongest countries left were the United States and the Soviet Union. Europe's empires were weaker, and by 1960 about three dozen new countries in Asia and Africa ruled themselves. Unit 8 tells that story."
          },
          {
            "type": "p",
            "html": "So why would a government want a radio in every kitchen? Because in a total war the kitchen is part of the front. <strong>The peace was weak. Hard times opened the door. Dictators took land by force. Then whole nations fought, and most of the dead were civilians.</strong>"
          },
          {
            "type": "p",
            "html": "Governments had learned how to use everyone. Some also decided that whole groups of people should not exist. Topic 7.8 asks how that could happen."
          }
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "raw": "<p><strong>Two reasons, not one.</strong> Ask one question about the weapons: what could they do that older weapons could not? Ask another about total war: what did it change about who counted as a target? Then put your two answers together.</p>"
        }
      }
    ],
    "takeaway": "<strong>The peace was weak. Hard times opened the door. Dictators took land by force. Then whole nations fought, and most of the dead were civilians.</strong> Before you answer the questions, check your notes: do you have at least four causes, one method that several governments shared, and one way they differed about freedom?",
    "checkBadge": "Check Your Thinking",
    "checkTitle": "Three Questions, Supported Answers Only",
    "questions": [
      {
        "num": "01",
        "skill": "Causation",
        "text": "Using Sections 1 to 4, explain TWO causes of World War II. Then say how one of them made the other more dangerous.",
        "placeholder": "One cause was... Another cause was... The first made the second more dangerous because..."
      },
      {
        "num": "02",
        "skill": "Sourcing",
        "text": "Using Section 3, compare what Hitler said in May 1935 with what he said in November 1937. Who was listening each time, and how does that change what you believe?",
        "placeholder": "In 1935 he was speaking to... In 1937 he was speaking to... So I believe..."
      },
      {
        "num": "03",
        "skill": "Comparison",
        "text": "Using Sections 5 and 6, choose one democracy and one totalitarian state. Explain one way they fought the war in a similar way and one important difference, with a fact for each.",
        "placeholder": "I chose... and... Both governments... An important difference was..."
      }
    ],
    "submitNote": "Organize your thinking here, submit your final work in Canvas.",
    "navPrev": {
      "href": "#",
      "label": "&#8592; Map &amp; Geography"
    },
    "navNext": {
      "href": "#",
      "label": "Content Delivery &#8594;"
    },
    "lessonFile": "",
    "padQuestionNumbers": true
  }
};
