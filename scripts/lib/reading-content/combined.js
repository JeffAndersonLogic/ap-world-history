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
 * 5.57 is written from docs/TOPIC-5-57-STORY-DRAFT.md. Its facts carry the
 * wording of the 5.5 and 5.7 readings' approved rows, or a row of
 * docs/TOPIC-5-57-CLAIM-LEDGER.md.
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
            "html": "Under sail, emigrants from Norway took about 53 days on average for the whole trip to America. By steamship, the ocean crossing alone, from England, took about two weeks in the 1860s (a shorter measure than the whole trip, so not an exact comparison, but a big change). Steamboats also opened rivers to exploration: in 1854 the steamer Pleiad went far up the Niger and Benue rivers in West Africa, and none of its crew died, because they took quinine, a medicine against malaria. What European empires did with this reach is Unit 6. And news stopped waiting for ships. A <span class=\"kt\">telegraph</span> sends messages as pulses of electricity along a wire. Samuel Morse's line from Washington to Baltimore opened in 1844. From 1866, cables under the Atlantic carried messages without a lasting break; in 1870 a cable reached Bombay, and in 1871 cables reached Hong Kong."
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
            "html": "With trade and production stretching around the world, some businesses grew to match. A <span class=\"kt\">transnational business</span> is a company that works in more than one country. The bank known today as HSBC opened in Hong Kong in March 1865, to give local businesses better banking for their trade with China, then in Shanghai and London the same year. By 1900 it worked in 16 countries and territories. In England, William Lever began selling Sunlight Soap in 1884, made with oils from tropical plants such as coconut and palm kernels. He registered its name in the United States, and to pay for growth his business became a limited company, Lever Brothers, Limited, in 1890, and sold shares to the public from 1894. In 1929, after this unit, Lever Brothers and Dutch margarine makers joined to form Unilever, run as twin companies in England and the Netherlands."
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
            "html": "So, how did technology and the economy change between 1750 and 1900? Machines unlocked the energy in coal and then oil, and new methods made steel, chemicals, electricity, and precise machines. Railroads, steamships, and the telegraph carried goods, people, and news into the interiors of continents, so trade and migration grew. Building those costly railways needed new money: shares sold to many investors with limited liability, traded on stock markets. Free trade, adopted in Britain in 1846 for its own reasons and partly persuaded by Adam Smith, later let the cheap grain that trains and ships carried reach British families. And banks and shares let businesses such as HSBC and Lever Brothers grow across borders. Together they made goods cheaper and more varied, for some."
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
    "takeaway": "In 1750 power came from muscles, wood, wind, and water, trade followed mercantilist rules, and most businesses belonged to families. Then machines unlocked the energy in coal and oil: Watt's engines turned wheels from the 1780s, and by about 1900 coal gave about half the world's energy. After 1850 new methods made steel, chemicals, electricity, and precise machines. Railroads, steamships, and the telegraph reached the interiors of continents, so trade and migration grew. Britain repealed its Corn Laws in 1846 and moved to free trade, partly persuaded by Adam Smith, though Germany brought tariffs back from 1879. Railways cost more than families had, so each railway company sold shares to thousands of investors with limited liability; from 1855 and 1856 almost any company could do the same, stock markets let investors trade shares, and businesses such as HSBC, a bank, and Lever Brothers crossed borders. Goods became cheaper and more varied, for some. More power. Longer reach. New rules, new money. Cheaper goods, for some.",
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
  }
};
