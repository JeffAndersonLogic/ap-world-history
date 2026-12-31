/*
 * Combined lesson 5.57, Topics 5.5 and 5.7, canonical Teaching OS source.
 * Students never see the internal id 5.57: the deck names "Topics 5.5 and
 * 5.7" (scripts/lib/combined-lessons.js; docs/claude/combined-lessons.md).
 * CED: Fall 2026 pp. 104 and 106 (scripts/lib/ced-source/unit-5.js).
 * Topic 5.5: learning objective F, KC-5.1.I.B, KC-5.1.I.E, KC-5.1.IV;
 * reasoning process Causation; skill 1.B. Topic 5.7: learning objective H,
 * KC-5.1.III.A, KC-5.1.III.B, KC-5.1; reasoning process Continuity and
 * Change; skill 5.B. Illustrative examples (5.7, optional): HSBC; Unilever;
 * stock markets; limited-liability corporations.
 * Story: docs/TOPIC-5-57-STORY-DRAFT.md, approval delegated to the
 * independent reviewer loop (Jeff's standing rule of 2026-10-12). First & 10
 * "Power, Money, and Markets" is written from the same story.
 * Spine: new machines and new money built each other.
 * Wall version: More power. Longer reach. New rules, new money. Cheaper
 * goods, for some.
 * Retelling slide: the five-link chain (phase 'retell').
 *
 * Built 2026-12-19 for Day 2 of the January 2027 pilot (Green Thursday
 * 2027-01-07, Silver Friday 2027-01-08, both 90 minutes). The story slides of
 * sections II to VII are copied from the verified 5.5 and 5.7 decks with their
 * sections renamed and their slide-number references removed; the opening,
 * the retelling slide, both synthesis slides, Work Time and the landing are
 * new. The original decks are untouched. Cut for time and kept on the
 * original decks: Jevons, the Bessemer practice, ranking the five
 * technologies, why "partly", and the stock exchanges print.
 * Slides 3, 12, 15, 19 and 22 were rebuilt on 2026-12-23 around Jeff's five
 * uploaded pictures (teacher/data/topic-5-57-presentation-assets.js). Their
 * claims are unchanged; the layouts are ones that hold a picture.
 * Required modules (the pilot routine, Jeff 2026-12-19): 02, 05, 06, 08, 10.
 */
window.BEHISTORICAL_TEACHING = {
  "meta": {
    "topic": "5.57",
    "label": "Topics 5.5 and 5.7",
    "minutes": 90,
    "title": "Power, Money, and Markets",
    "subtitle": "New machines and new money built each other. Coal, steam and steel let factories make far more and carried goods, people and news into the interiors of continents. Railways sold shares to pay their costs; limited liability, stock markets and banks helped big businesses cross borders. Britain moved to free trade, for its own reasons. Goods became cheaper and more varied, for some.",
    "essentialQuestion": "How did new machines and new money change what the world could make, sell and buy between 1750 and 1900?",
    "apFocus": "Causation (Topic 5.5) with Continuity and Change (Topic 5.7), and Making Connections 5.B",
    "endTarget": "Students can explain, as one chain of causes, how machines unlocked coal and then oil and new methods made steel, chemicals, electricity and precise machines; how railroads, steamships and the telegraph reached the interiors of continents and led to more trade and migration; how Britain and, for a time, much of Western Europe moved from mercantilism to free trade, partly from Adam Smith's ideas, while Germany brought tariffs back from 1879; how limited liability, stock markets and banks let businesses such as HSBC and Lever Brothers grow across borders; and how goods became more available, affordable and varied, raising living standards for some. They can say how one technological development relates to one economic one, and name what carried on."
  },
  "priorities": {
    "must": [
      "Tell both topics as one chain: power, reach, rules, money, goods (the retelling slide).",
      "Teach all six Key Concepts, each on its banded slides: KC-5.1.I.B (section II), KC-5.1.I.E (III), KC-5.1.IV (IV), KC-5.1.III.A (V), KC-5.1.III.B (VI), KC-5.1 (VII).",
      "Teach KC-5.1.III.A with both qualifiers, \"began\" and \"partly,\" and the 1879 reversal driven by cheap grain by rail and ship.",
      "Make the two hinges explicit: cheap wheat needed free trade to reach British families; railways needed more money than families had.",
      "Protect Work Time for the four modules, Checkpoint 1 without a coach."
    ],
    "should": [
      "Quote Smith in his own words (section V).",
      "Date oil and the internal combustion engine honestly: big effects after 1900.",
      "Say that selling shares was old (the VOC, 1602); what changed was who could form a company and how little an owner could lose.",
      "Correct the myths when they come up (the outline's Watch for list; the retelling slide's notes)."
    ],
    "could": [
      "Point students who want more depth to the eBook chapters for Topics 5.5 and 5.7.",
      "Send early finishers to the Evidence Lab (Module 07) or BeSurreal (Module 04).",
      "For a class that is ahead: which link in the chain would you cut first if you had to, and why would the chain break?"
    ]
  },
  "outline": {
    "required": [
      "02 First & 10",
      "05 Skill Builder",
      "06 Checkpoint 1",
      "08 Primary Source",
      "10 Checkpoint 2"
    ],
    "sections": [
      {
        "label": "I",
        "title": "The world of 1750",
        "kc": "KC-5.1.I.B",
        "points": [
          "Energy from muscles, wood, wind, water: each had a limit",
          "Trade under mercantilism (4.5): tariffs, bans, monopolies",
          "Business: one family or a few partners, who could lose everything",
          "Two problems: limited power, limited money"
        ]
      },
      {
        "label": "II",
        "title": "More power",
        "kc": "KC-5.1.I.B",
        "points": [
          "Newcomen, 1712: a pump at a coal mine",
          "Watt: separate chamber, 1765, patent 1769; under a third of the coal",
          "1780s: engines turn wheels; mills leave the rivers",
          "Britain's coal: about 65 million tons (1854) to about 225 million (1900)",
          "Coal about half the world's energy by about 1900",
          "Oil: Drake, 1859, kerosene; Otto 1876, Benz 1886; 8,000 US cars in 1900"
        ],
        "skill": "You model 1.B on Watt's engine: the problem, what the machine did, what it made possible, what followed. Students use it in Checkpoint 1, step 1."
      },
      {
        "label": "III",
        "title": "New methods",
        "kc": "KC-5.1.I.E",
        "points": [
          "Steel: Bessemer, 1856; US 69,000 tons (1870) to 10 million (1900)",
          "Chemicals: Perkin's mauve, 1856; BASF, 1865",
          "Electricity: Pearl Street, 1882; motors under 5 percent of US factory power in 1899",
          "Precision machinery: interchangeable parts"
        ]
      },
      {
        "label": "IV",
        "title": "Longer reach",
        "kc": "KC-5.1.IV",
        "points": [
          "Railways: Russia 27 km (1840) to over 53,000 (1900); across the US, 1869",
          "Steamships: two weeks across the Atlantic in the 1860s, against about 53 days under sail",
          "Telegraph: across the US 1861; Atlantic 1866; Bombay 1870; Hong Kong 1871",
          "Wheat gap Liverpool to Chicago: 57.6 percent (1870), 15.6 (1913)",
          "About 55 million Europeans moved, 1850 to 1914",
          "Hinge: cheap wheat helps only if the law lets it in"
        ]
      },
      {
        "label": "V",
        "title": "New rules for trade",
        "kc": "KC-5.1.III.A",
        "points": [
          "Smith, 1776: \"better buy it of them\"",
          "Corn Laws: ban, then tariff; League from 1838; famine 1845",
          "1846: repeal; by 1860 no tariffs on factory goods",
          "\"Partly\": Smith, manufacturers' interests, the famine",
          "1860s treaties; Germany back to tariffs from 1879 after cheap grain by rail and ship",
          "United States kept high tariffs; CED: \"began abandoning\""
        ]
      },
      {
        "label": "VI",
        "title": "New money, bigger business",
        "kc": "KC-5.1.III.B",
        "points": [
          "Hinge: a railway cost more than any family could pay",
          "Shares were old (VOC, 1602)",
          "Limited liability: railways by Act, 1840s; ordinary companies, 1855; almost any seven people, 1856",
          "Stock markets: railway shares in the mid-1840s",
          "HSBC, 1865: Hong Kong, Shanghai, London; 16 countries and territories by 1900",
          "Lever: Sunlight 1884; limited company 1890; shares 1894; Unilever agreed 1929, began 1930"
        ],
        "skill": "You model 5.B Making Connections on the bus route and the food court, then on railways and new finance. Students practice it in the Skill Builder, joining one technology to one economic change."
      },
      {
        "label": "VII",
        "title": "Cheaper goods, for some",
        "kc": "KC-5.1",
        "points": [
          "Coarse cotton yarn about a third of its early 1780s price by 1815",
          "Soap in wrapped, branded bars; food from afar by rail and ship",
          "Workers: under 15 percent rise, 1780s to 1850s (one estimate); faster from about 1860",
          "Gained little: many city poor (5.9), many growers (Unit 6)"
        ]
      }
    ],
    "wrap": {
      "title": "Put it together",
      "columns": [
        "Cause",
        "What changed",
        "What kept going"
      ],
      "rows": [
        {
          "label": "Power",
          "cells": [
            "Steam engines unlock coal, then oil",
            "Far more energy; steel, chemicals, electricity, precise machines",
            "Wood and things that grow still about as much energy as coal until about 1900"
          ]
        },
        {
          "label": "Reach",
          "cells": [
            "Coal, iron and later steel build railroads and steamships; the telegraph",
            "Interiors reached; more trade and migration",
            "Big effects of cars and electric motors still to come"
          ]
        },
        {
          "label": "Rules",
          "cells": [
            "Smith's ideas, manufacturers, the famine; cheap grain",
            "Britain: Corn Laws end 1846, free trade by 1860",
            "Germany back to tariffs, 1879; US kept them"
          ]
        },
        {
          "label": "Money",
          "cells": [
            "Machines cost more than families had",
            "Limited liability, stock markets, banks; HSBC and Lever cross borders",
            "Selling shares, as the VOC did in 1602"
          ]
        },
        {
          "label": "Goods",
          "cells": [
            "Better methods; cheap transport",
            "More available, affordable, varied",
            "Gains for some, not all"
          ]
        }
      ]
    },
    "vocabulary": [
      {
        "term": "Fossil Fuel",
        "def": "Coal or oil: the remains of plants and tiny sea creatures, buried for millions of years, with energy stored inside."
      },
      {
        "term": "Steam Engine",
        "def": "A machine that burns fuel to boil water and uses the steam to make motion."
      },
      {
        "term": "Internal Combustion Engine",
        "def": "An engine that burns its fuel inside itself, such as Otto's and Benz's."
      },
      {
        "term": "Second Industrial Revolution",
        "def": "New methods after 1850 for making steel, chemicals, electricity and precision machinery."
      },
      {
        "term": "Telegraph",
        "def": "A way of sending messages as pulses of electricity along a wire."
      },
      {
        "term": "Free Trade",
        "def": "Letting goods cross a country's borders without heavy taxes."
      },
      {
        "term": "Tariff",
        "def": "A tax on imported goods."
      },
      {
        "term": "Limited Liability",
        "def": "An owner can lose only the money he put into a company, not everything he owns. British railways got it one Act at a time; from 1855 ordinary companies could have it too."
      },
      {
        "term": "Stock Market",
        "def": "A place where people buy and sell shares in companies."
      },
      {
        "term": "Transnational Business",
        "def": "A company that works in more than one country."
      }
    ],
    "watch": [
      {
        "myth": "\"Watt invented the steam engine.\"",
        "fix": "Newcomen's engines pumped mines from 1712; Watt made engines use far less coal and turn wheels. But do not swing to \"Watt changed nothing\": his engines let mills leave the rivers."
      },
      {
        "myth": "\"By 1900 the world ran on electricity and cars.\"",
        "fix": "Motors gave under 5 percent of US factory power in 1899, and the US had about 8,000 cars in 1900. But do not swing to \"electricity did not matter\": it was new and growing."
      },
      {
        "myth": "\"Adam Smith said government should do nothing.\"",
        "fix": "He gave government three duties: defense, justice, and public works. But do not swing to \"Smith wanted government to steer trade\": he argued against tariffs and bans."
      },
      {
        "myth": "\"Free trade won everywhere.\"",
        "fix": "Germany brought tariffs back from 1879 and the United States kept them. But do not swing to \"nothing changed\": Britain repealed the Corn Laws in 1846."
      },
      {
        "myth": "\"Industry made everyone richer.\"",
        "fix": "The CED says \"for some.\" But do not swing to \"no one gained\": living standards rose much faster from about 1860."
      }
    ]
  },
  "flow": [
    {
      "id": "preflight",
      "label": "More power. Longer reach. New rules, new money. Cheaper good",
      "minutes": 2,
      "slide": 1,
      "range": "Before class",
      "teacher": "Two topics, one chain: power, reach, rules, money, goods",
      "students": "What is the one sentence I want every student to leave with?"
    },
    {
      "id": "beready",
      "label": "Pull it back from memory",
      "minutes": 4,
      "slide": 2,
      "range": "0-4",
      "teacher": "No notes; fast answers, no reteaching",
      "students": "If a family wanted to build a railway in 1840, where would the money come from?"
    },
    {
      "id": "question",
      "label": "How did new machines and new money change what the world cou",
      "minutes": 1,
      "slide": 3,
      "range": "4-5",
      "teacher": "Reconstruction, not a source: AI generated",
      "students": "Predict: who paid for the mills and the railroad in this picture, and what did they change about what people could buy?"
    },
    {
      "id": "roadmap",
      "label": "Where we are going today",
      "minutes": 1,
      "slide": 4,
      "range": "5-6",
      "teacher": "Two topics, one road",
      "students": "Which half do you expect to matter more for what your family buys today?"
    },
    {
      "id": "first10",
      "label": "Read, and build one chain",
      "minutes": 15,
      "slide": 5,
      "range": "6-21",
      "teacher": "Read in class; it is longer than one topic's",
      "students": "Which link in the chain surprised you?"
    },
    {
      "id": "before",
      "label": "Energy came from things that grow, blow and flow",
      "minutes": 1,
      "slide": 6,
      "range": "21-22",
      "teacher": "The before: every energy source had a limit",
      "students": "Which of these four limits would a factory owner hate most?"
    },
    {
      "id": "steam",
      "label": "A pump, then an engine that turns wheels",
      "minutes": 2,
      "slide": 7,
      "range": "22-24",
      "teacher": "First useful steam engines were pumps",
      "students": "Why did turning a wheel matter more than pumping water?"
    },
    {
      "id": "fossil",
      "label": "Machines plus fossil fuels: far more energy",
      "minutes": 1,
      "slide": 8,
      "range": "24-25",
      "teacher": "This slide is the \"greatly increased\"",
      "students": "Coal and oil were stored underground for millions of years. Why does that matter for how much energy people could use?"
    },
    {
      "id": "oil",
      "label": "Then oil, and an engine that burns fuel inside itself",
      "minutes": 2,
      "slide": 9,
      "range": "25-27",
      "teacher": "The second machine and the second fuel",
      "students": "If there were only 8,000 cars in 1900, why does the College Board put this engine in a topic that ends in 1900?"
    },
    {
      "id": "methods",
      "label": "The second industrial revolution: four new methods",
      "minutes": 2,
      "slide": 10,
      "range": "27-29",
      "teacher": "All four: steel, chemicals, electricity, precision machinery",
      "students": "Which of the four depended most on coal?"
    },
    {
      "id": "rail",
      "label": "Railroads reached the middle of continents",
      "minutes": 1,
      "slide": 11,
      "range": "29-30",
      "teacher": "Before rail: heavy goods cheap only by water",
      "students": "What could a wheat farmer in the middle of a continent do after the railroad came that he could not do before?"
    },
    {
      "id": "ships",
      "label": "Goods and people by steamship. News by wire",
      "minutes": 1,
      "slide": 12,
      "range": "30-31",
      "teacher": "Left: exploration and development; right: communication",
      "students": "Which one changes trade more: faster ships, or faster news?"
    },
    {
      "id": "effects",
      "label": "More trade. More migration",
      "minutes": 2,
      "slide": 13,
      "range": "31-33",
      "teacher": "The two effects, each with a number",
      "students": "Pick one link: how did a railroad or a steamship lead to more trade, or to more migration?"
    },
    {
      "id": "smith",
      "label": "Adam Smith: buy it where it is cheaper",
      "minutes": 2,
      "slide": 14,
      "range": "33-35",
      "teacher": "Smith's own words, The Wealth of Nations, 1776",
      "students": "Put Smith's rule in your own words. What would he say about the Corn Laws on the next slide?"
    },
    {
      "id": "corn-laws",
      "label": "Britain changes its rules",
      "minutes": 2,
      "slide": 15,
      "range": "35-37",
      "teacher": "\"Corn\" meant grain; high prices kept rents high",
      "students": "Which date is the turning point, and why that one?"
    },
    {
      "id": "others",
      "label": "Others followed, for a while",
      "minutes": 2,
      "slide": 16,
      "range": "37-39",
      "teacher": "1860 treaty with France; 1860s treaties copied",
      "students": "What is the continuity on this slide?"
    },
    {
      "id": "model",
      "label": "How does one change relate to another?",
      "minutes": 1,
      "slide": 17,
      "range": "39-40",
      "teacher": "Skill 5.B: how one development relates to another",
      "students": "Which kind of link is the bus route: caused, made possible, or answered?"
    },
    {
      "id": "shares",
      "label": "Selling shares was old. Who could do it changed",
      "minutes": 2,
      "slide": 18,
      "range": "40-42",
      "teacher": "Railways: limited liability Act by Act, 1840s",
      "students": "What changed, and what did not?"
    },
    {
      "id": "hsbc",
      "label": "A bank built for trade with China",
      "minutes": 2,
      "slide": 19,
      "range": "42-44",
      "teacher": "HSBC: the CED's first example",
      "students": "Connect it: how did global trade relate to the founding of this bank?"
    },
    {
      "id": "lever",
      "label": "A soap made in England, protected in America",
      "minutes": 2,
      "slide": 20,
      "range": "44-46",
      "teacher": "Unilever: agreed 1929, began 1930; say so plainly",
      "students": "Why would an English soap maker bother to protect his brand name in the United States?"
    },
    {
      "id": "goods",
      "label": "Better methods, cheaper goods",
      "minutes": 1,
      "slide": 21,
      "range": "46-47",
      "teacher": "CED: availability, affordability, variety",
      "students": "Which step is affordability, which is availability, which is variety?"
    },
    {
      "id": "for-some",
      "label": "Living standards rose, for some",
      "minutes": 1,
      "slide": 22,
      "range": "47-48",
      "teacher": "CED: standards of living rose \"for some\"",
      "students": "Why does the College Board say \"for some,\" not \"for all\"?"
    },
    {
      "id": "retell",
      "label": "More power. Longer reach. New rules, new money. Cheaper good",
      "minutes": 3,
      "slide": 23,
      "range": "48-51",
      "teacher": "Close notes; redraw five boxes and the arrows",
      "students": "Which arrow is the one that joins the two topics?"
    },
    {
      "id": "synthesis",
      "label": "Say it in one sentence: technology",
      "minutes": 1,
      "slide": 24,
      "range": "51-52",
      "teacher": "Objective F, answered in one sentence",
      "students": "Which blank is hardest to fill with an example?"
    },
    {
      "id": "synthesis2",
      "label": "Say it in one sentence: the economy",
      "minutes": 1,
      "slide": 25,
      "range": "52-53",
      "teacher": "Objective H, answered in one sentence",
      "students": "What did not change?"
    },
    {
      "id": "worktime",
      "label": "Now you make the connections",
      "minutes": 35,
      "slide": 26,
      "range": "53-88",
      "teacher": "All four required today, in order",
      "students": "Which link will you use in Checkpoint 2?"
    },
    {
      "id": "close",
      "label": "More power. Longer reach. New rules, new money. Cheaper good",
      "minutes": 2,
      "slide": 27,
      "range": "88-90",
      "teacher": "Land the spine",
      "students": "Say both topics in one sentence, with one example."
    }
  ],
  "quickLaunch": [
    {
      "label": "Student Lesson, Topics 5.5 and 5.7",
      "url": "../unit-5/lesson-5-57-power-money-and-markets.html"
    },
    {
      "label": "First & 10",
      "url": "../unit-5/first-and-10-topic-5-57-power-money-and-markets-capture.html"
    },
    {
      "label": "Day 2 plan (Green and Silver)",
      "url": "day-plans.html"
    }
  ],
  "projection": {
    "storageKey": "behistorical-topic-5-57-slide",
    "title": "Topics 5.5 and 5.7 Presentation",
    "file": "present-topic-5-57.html"
  },
  "slides": [
    {
      "phase": "preflight",
      "kind": "question",
      "eyebrow": "Teacher Preflight",
      "title": "More power. Longer reach. New rules, new money. Cheaper goods, for some.",
      "subtitle": "Topics 5.5 and 5.7 together. Causation, with Continuity and Change and Making Connections 5.B. How did new machines and new money change what the world could make, sell and buy between 1750 and 1900?",
      "notes": {
        "minutes": 2,
        "keys": [
          "Two topics, one chain: power, reach, rules, money, goods",
          "Objectives F and H; six Key Concepts",
          "Free trade and Smith are required, not optional",
          "\"For some,\" never \"for everyone\"",
          "Checkpoint 2 needs both topics, KC-5.1.IV included",
          "Myths: outline Watch for list"
        ],
        "land": [
          "CED pp. 104 and 106 (scripts/lib/ced-source/unit-5.js). Topic 5.5, learning objective F: explain how technology shaped economic production over time; Key Concepts KC-5.1.I.B (machines and fossil fuels), KC-5.1.I.E (the second industrial revolution) and KC-5.1.IV (railroads, steamships and the telegraph in interior regions, leading to trade and migration); reasoning process Causation; skill 1.B. Topic 5.7, learning objective H: explain the development of economic systems, ideologies and institutions and how they contributed to change from 1750 to 1900; Key Concepts KC-5.1.III.A (from mercantilism to free trade, partly from Adam Smith), KC-5.1.III.B (transnational businesses relying on banking and finance) and KC-5.1 (living standards for some; cheaper, more varied goods); reasoning process Continuity and Change; skill 5.B.",
          "The story joins them as one chain: machines unlocked coal and oil; railroads, steamships and the telegraph reached the interiors of continents; building those costly railways needed new money (shares with limited liability, stock markets); Britain moved to free trade for its own reasons (Corn Laws repealed in 1846, tariffs on factory goods gone by 1860), which later let the cheap grain that trains and ships carried reach British families; banks and shares let businesses cross borders; and goods became cheaper and more varied, for some. Not every arrow is a cause: rules and money grew beside the reach. Story: docs/TOPIC-5-57-STORY-DRAFT.md.",
          "All three 5.7 Key Concepts must land, free trade included: section V carries KC-5.1.III.A on three slides. It is the one most easily squeezed by a long technology half.",
          "Cut for time and kept on the original 5.5 and 5.7 decks: Jevons on coal, the Bessemer practice slide, ranking the five technologies, why \"partly,\" and the stock exchanges print. Teach them only if the class is ahead.",
          "Bridge only: the factory system (5.3), the spread of industry (5.4), state-built industry (5.6, Day 1), workers and reformers (5.8, Day 3), city poverty (5.9), migrants' reasons, the opium trade and Unilever's Congo plantations (Unit 6).",
          "Checkpoint 2 declares Causation and cannot be answered from one topic: a railroad, steamship or telegraph and the trade or migration it led to, the money it needed, a business that crossed borders, and cheaper goods for some. Checkpoint 1 assesses KC-5.1.I.B, KC-5.1.I.E and KC-5.1.III.A; Checkpoint 2 assesses KC-5.1.IV, KC-5.1.III.B and KC-5.1."
        ],
        "ask": "What is the one sentence I want every student to leave with?",
        "listenFor": "New machines and new money built each other: coal, steam and steel made more and reached farther, free trade and new finance let big businesses cross borders, and goods got cheaper, for some.",
        "avoid": "Avoid two lectures in a row, technology and then economics. Join the sections aloud: railways needed new money; the Corn Laws, already repealed in 1846, no longer kept the cheap grain out. Do not say Britain had free trade in 1846: repeal was one step, and tariffs on factory goods went by 1860. Do not say the railways caused the 1846 repeal. And avoid \"industry made everyone richer\": the CED says \"for some.\""
      }
    },
    {
      "phase": "beready",
      "kind": "beready-recall",
      "eyebrow": "BeReady · No Notes",
      "title": "Pull it back from memory.",
      "template": {
        "questions": [
          {
            "label": "Topic 5.3",
            "text": "What turned the machines at Arkwright's mill at Cromford?"
          },
          {
            "label": "Topic 4.5",
            "text": "What did mercantilism say made a kingdom strong?"
          },
          {
            "label": "Topic 5.6",
            "text": "Who paid for the first factories in Egypt and Japan?"
          }
        ],
        "turn": "A factory needs **power** and **money**. In 1750 power came from muscles, wood, wind and water, and money came mostly from **families and partners, or the state**. What happened when **both grew**?"
      },
      "notes": {
        "minutes": 4,
        "keys": [
          "No notes; fast answers, no reteaching",
          "5.3: a water wheel",
          "4.5: sell more than you buy",
          "5.6: the state, with farmers' money",
          "Bridge: power and money, both scarce"
        ],
        "land": [
          "No notes. Take fast answers and do not reteach.",
          "Accept: a water wheel (5.3); selling more than it bought, bringing in gold and silver, keeping its colonies' trade (4.5); the state, with money from farmers (5.6, Day 1).",
          "Prompt 1 is the power problem (section I and II); prompt 2 is the trade rules (section V); prompt 3 is the money problem (section VI): who pays when the state does not?"
        ],
        "ask": "If a family wanted to build a railway in 1840, where would the money come from?",
        "listenFor": "Not from one family: it cost too much. A railway company sold shares to thousands of investors (section VI)."
      }
    },
    {
      "phase": "question",
      "kind": "frame-subtitle",
      "eyebrow": "The Question",
      "title": "How did new machines and new money change what the world could make, sell and buy?",
      "subtitle": "Topics 5.5 and 5.7, 1750 to 1900.",
      "notes": {
        "minutes": 1,
        "keys": [
          "Reconstruction, not a source: AI generated",
          "Hill: goats, grass, bare feet; city: coal and steam",
          "Train on the viaduct, smoke from every mill",
          "Someone had to pay for all of it"
        ],
        "land": [
          "The picture is an AI-generated historical reconstruction of a British factory city in the mid-1800s, not a photograph of a real place and not evidence. It sets up the day in one look.",
          "Start on the hill: two children, goats and grass, a world that runs on things that grow. Then the valley: mills, coal smoke, a steam train on a viaduct. That is 5.5. Now ask who paid for the mills, the engine and the viaduct, and who bought what they made: 5.7.",
          "The composition echoes a real painting students may know from Topic 5.3: William Wyld, Manchester from Kersal Moor, 1852, which also sets people and goats on a hill above the chimneys."
        ],
        "ask": "Predict: who paid for the mills and the railroad in this picture, and what did they change about what people could buy?",
        "listenFor": "Any reasoned guess; return to it at the retelling slide."
      }
    },
    {
      "phase": "roadmap",
      "kind": "road-map",
      "eyebrow": "Today's Road Map",
      "title": "Where we are going today.",
      "template": {
        "question": "How did new machines and new money change what the world could make, sell and buy between 1750 and 1900?",
        "stops": [
          {
            "label": "I",
            "text": "The world of 1750"
          },
          {
            "label": "II",
            "text": "More power"
          },
          {
            "label": "III",
            "text": "New methods"
          },
          {
            "label": "IV",
            "text": "Longer reach"
          },
          {
            "label": "V",
            "text": "New rules for trade"
          },
          {
            "label": "VI",
            "text": "New money, bigger business"
          },
          {
            "label": "VII",
            "text": "Cheaper goods, for some"
          },
          {
            "label": "✓",
            "text": "Put it together: one chain",
            "key": true
          }
        ],
        "thenLabel": "Then",
        "then": "Skill Builder · Checkpoint 1 · Primary Source · Checkpoint 2"
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Two topics, one road",
          "II to IV: 5.5, technology",
          "V to VII: 5.7, the economy",
          "Same headers as your outline",
          "Each story slide names its section"
        ],
        "land": [
          "Read the seven headers aloud before the First & 10. Sections II to IV are Topic 5.5 (KC-5.1.I.B, KC-5.1.I.E, KC-5.1.IV); V to VII are Topic 5.7 (KC-5.1.III.A, KC-5.1.III.B, KC-5.1). Section I sets up both.",
          "Say the hinges now: railways needed new money (VI); and free trade (V), which Britain moved to for its own reasons between 1846 and 1860, later let the cheap grain that trains and ships carried (IV) reach British families."
        ],
        "ask": "Which half do you expect to matter more for what your family buys today?",
        "listenFor": "Any reasoned guess; return to it at the retelling slide."
      }
    },
    {
      "phase": "first10",
      "kind": "action",
      "eyebrow": "Module 02 · First & 10",
      "title": "Read, and build one chain.",
      "subtitle": "More power, longer reach, new rules, new money, cheaper goods: for each link, what made it possible. Keep a short list of what did not change.",
      "action": {
        "label": "Open First & 10",
        "url": "../unit-5/first-and-10-topic-5-57-power-money-and-markets-capture.html?v=pilot-2027-01"
      },
      "notes": {
        "minutes": 15,
        "keys": [
          "Read in class; it is longer than one topic's",
          "One chain, seven sections",
          "Q1 Watt, Q2 free trade, Q3 a connection",
          "Confidence rating at the end"
        ],
        "land": [
          "Module 02. Students read \"Power, Money, and Markets\" in class and answer its three questions: Watt's engine step by step (1.B); Britain's change in 1846 and where tariffs stayed or came back (Continuity and Change); one technology connected to one financial practice or business (5.B).",
          "It covers both topics, so it takes longer than a single topic's reading. Protect the time: the lecture deepens it and does not repeat it."
        ],
        "ask": "Which link in the chain surprised you?",
        "listenFor": "Railways needing new money; cheap grain pushing Germany back to tariffs."
      }
    },
    {
      "phase": "before",
      "kind": "story-steps",
      "eyebrow": "I · The World of 1750 · Power, About 1750",
      "kc": "KC-5.1.I.B",
      "title": "Energy came from things that grow, blow and flow.",
      "footer": "Around 1900, wood and other things that grow still gave about half of the world's energy, about as much as coal.",
      "template": {
        "steps": [
          {
            "label": "Muscles",
            "text": "People and animals, fed by crops. **A horse gets tired.**"
          },
          {
            "label": "Wood",
            "text": "Fire for heat and cooking. **A forest takes decades to grow back.**"
          },
          {
            "label": "Wind",
            "text": "Sails and windmills. **No wind, no work.**"
          },
          {
            "label": "Water",
            "text": "Water wheels, like Cromford's. **Only where a stream flows strongly.**"
          }
        ]
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "The before: every energy source had a limit",
          "1850: biomass about 93 percent of world energy",
          "1900: still about half; coal passed it after",
          "Britain the exception: coal for heat",
          "The limit was the energy, not the engineering",
          "Also in 1750: mercantilism; family businesses"
        ],
        "land": [
          "KC-5.1.I.B begins here: the fossil fuels revolution \"greatly increased the energy available,\" so students need the before. Every source of energy in 1750 had a limit you could see.",
          "Our World in Data's figures (from Vaclav Smil): in 1850, wood, crop waste and other traditional biomass gave about 93 percent of the world's energy; in 1900 still about half (6,111 terawatt-hours against coal's 5,728); coal passed it only between 1900 and 1910. Britain was the exception: it already burned a lot of coal for heat (5.3: about half of England's energy by 1700).",
          "The point is not that people were poor at engineering. Water wheels and windmills were advanced machines. The limit was the energy itself.",
          "The same slide sets up the other half of the day: in 1750 trade ran on mercantilist rules (4.5) and most businesses belonged to a family or a few partners. Say it in one sentence here; sections V and VI return to it."
        ],
        "ask": "Which of these four limits would a factory owner hate most?",
        "listenFor": "Water: a mill has to sit by a fast river, and the river runs low in a dry summer. Steam is the way out.",
        "ap": "KC-5.1.I.B (the before)."
      }
    },
    {
      "phase": "steam",
      "kind": "story-scene",
      "eyebrow": "II · More Power · The Steam Engine",
      "kc": "KC-5.1.I.B",
      "title": "A pump, then an engine that turns wheels.",
      "footer": "A mill no longer had to sit by a river. It could run on coal.",
      "template": {
        "steps": [
          {
            "label": "1712",
            "text": "Newcomen's engine **pumps water** out of a coal mine. It burns a lot of coal."
          },
          {
            "label": "1765",
            "text": "Watt cools the steam in a **separate chamber**, so the cylinder stays hot."
          },
          {
            "label": "Result",
            "text": "Watt's engines use **less than a third** of the coal."
          },
          {
            "label": "1780s",
            "key": true,
            "text": "Boulton and Watt engines **turn wheels**: mills can move into towns."
          }
        ]
      },
      "notes": {
        "minutes": 2,
        "keys": [
          "First useful steam engines were pumps",
          "Newcomen, 1712: pumps a coal mine, wastes coal",
          "Watt, 1765: separate condenser, patented 1769",
          "Less than a third of the coal",
          "Key step: 1780s engines turn wheels",
          "Mills no longer tied to rivers",
          "Real engraving, 1740s: find boiler, cylinder, beam"
        ],
        "land": [
          "KC-5.1.I.B: \"the development of machines, including steam engines.\" This slide is the first machine, and the key step is the last one: rotary motion.",
          "Newcomen: the Black Country Living Museum dates his engine to 1712, near Dudley Castle (at Coneygree, Tipton), \"used in the Black Country to pump water out of ever deeper coal mines.\" Its cylinder was cooled with a spray of water on every stroke and heated again with steam, which wasted fuel. Do not say Newcomen's was the first steam device of any kind: Savery's pump of 1698 came before it; say \"the first useful steam engines were pumps.\"",
          "Watt: an instrument maker at the University of Glasgow, repairing a model Newcomen engine, found the separate condenser in May 1765 and patented it in January 1769 (Britannica; the 1911 Britannica). The Science Museum Group: \"Specific fuel consumption was reduced to less than one third that of a Newcomen type engine.\" (A popular \"one quarter\" is not used.)",
          "Rotary motion: Matthew Boulton \"wished to apply the steam engine to driving mill machinery\" (Science Museum Group); Watt's patent of 25 October 1781 included the sun and planet gear (The National Archives). An early cotton mill driven directly by a Boulton and Watt engine was at Papplewick, near Nottingham, in 1785 (sources differ on which was first, so say \"early\"). In Manchester, Peter Drinkwater's Piccadilly Mill ran a Boulton and Watt engine from 1790.",
          "The picture is a real engraving: \"Engineering: a Newcomen steam-engine,\" engraving, 1740s (Wellcome Collection, public domain mark). Find the fire under the boiler (bottom), the cylinder above it, the rocking beam, and the pump rods going down into the mine on the left."
        ],
        "ask": "Why did turning a wheel matter more than pumping water?",
        "listenFor": "A wheel can drive machines: spinning machines, looms, hammers. So any mill can use steam, not only a mine.",
        "ap": "KC-5.1.I.B (steam engines); 1.B, a process explained step by step."
      }
    },
    {
      "phase": "fossil",
      "kind": "equation",
      "eyebrow": "II · More Power · The Fossil Fuels Revolution",
      "kc": "KC-5.1.I.B",
      "title": "Machines plus fossil fuels: far more energy.",
      "footer": "Each made the other grow: engines drained deeper mines, and more coal fed more engines.",
      "template": {
        "terms": [
          {
            "word": "Machines",
            "note": "steam engines; later, internal combustion engines"
          },
          {
            "word": "Fossil fuels",
            "note": "Britain's coal: about 65 million tons (1854), about 225 million (1900)"
          }
        ],
        "result": {
          "word": "Far more energy",
          "note": "by about 1900, coal gave about half of all the energy used in the world"
        }
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "This slide is the \"greatly increased\"",
          "The loop: engines drained mines, coal fed engines",
          "Britain: about 65 (1854) to 225 million tons (1900)",
          "By 1900, coal about half the world's energy",
          "Coal about equal to biomass, not replacing it",
          "Coal took no land to grow this year"
        ],
        "land": [
          "KC-5.1.I.B: \"The fossil fuels revolution greatly increased the energy available to human societies.\" This slide is the \"greatly increased.\"",
          "The loop: steam engines drained coal mines, so miners could dig deeper; more coal fed more engines. Each made the other grow.",
          "Britain's coal: NBER Macrohistory Database, in millions of long tons: 64.7 (1854, the first year of the series), 84.0 (1860), 110.4 (1870), 147.0 (1880), 181.6 (1890), 225.2 (1900). Say \"tons\"; the unit is the long ton, 2,240 pounds.",
          "The world: Our World in Data, \"By the turn of the 20th century, around half of the world's energy came from coal; and half still came from biomass.\" Its figures for 1900 give coal about 47 percent and biomass about 50 percent; coal passed biomass between 1900 and 1910. So do not say coal \"replaced\" wood by 1900: they were about equal.",
          "Why it matters for production: a horse or a worker eats food grown on land; coal is energy that took no land to grow this year. E. A. Wrigley calls this the escape from the \"organic economy.\""
        ],
        "ask": "Coal and oil were stored underground for millions of years. Why does that matter for how much energy people could use?",
        "listenFor": "You do not have to wait for it to grow back, the way you wait for a forest. So you can use far more, far faster.",
        "ap": "KC-5.1.I.B (the amount of energy)."
      }
    },
    {
      "phase": "oil",
      "kind": "story-scene",
      "eyebrow": "II · More Power · Oil and a New Engine",
      "kc": "KC-5.1.I.B",
      "title": "Then oil, and an engine that burns fuel inside itself.",
      "footer": "The internal combustion engine's big changes, to cars, trucks, tractors and airplanes, came after 1900.",
      "template": {
        "steps": [
          {
            "label": "1859",
            "text": "Drake strikes **oil** at Titusville, Pennsylvania."
          },
          {
            "label": "At first",
            "text": "Most oil becomes **kerosene**, a fuel for lamps."
          },
          {
            "label": "1876, 1886",
            "text": "Otto's gas engine; Benz's **car**, burning a fuel made from oil."
          },
          {
            "label": "1900",
            "key": true,
            "text": "The United States has only about **8,000 cars**."
          }
        ]
      },
      "notes": {
        "minutes": 2,
        "keys": [
          "The second machine and the second fuel",
          "Drake, Titusville, 1859: oil becomes lamp kerosene",
          "Internal combustion: fuel burns inside the cylinder",
          "Otto, 1876; Benz's patent, 1886",
          "About 8,000 US cars in 1900",
          "Cause before 1900, big effects after",
          "Real photo: steam helping to drill for oil"
        ],
        "land": [
          "KC-5.1.I.B names the second machine and the second fuel: \"the internal combustion engine\" and \"oil.\" This slide is both, and when their effects came.",
          "Drake: the American Oil and Gas Historical Society dates the strike at Titusville to August 1859 (sources give the 27th or 28th); refiners turned the oil into kerosene, \"the popular lamp fuel.\" Oil was a lamp fuel for the rest of the century.",
          "The engine: Nikolaus Otto's four-stroke engine, Deutz, 1876, patented 1877 (Deutz AG history); Carl Benz's patent application of 29 January 1886, DRP 37435, a \"vehicle powered by a gas engine\" (Mercedes-Benz), running on a light petroleum spirit. Internal combustion means the fuel burns inside the cylinder; a steam engine burns its fuel outside, under a boiler.",
          "8,000: the Federal Highway Administration and Historical Statistics of the United States both give about 8,000 automobiles for 1900, the first year of their tables (no state required registration until New York in 1901, so the figure is an estimate). So the internal combustion engine is in this topic because of where it led, not because it had changed production by 1900.",
          "The picture is a real photograph: an oil rig at Titusville, about 1900, by the oil-region photographer Mather (Library of Congress, no known restrictions). The Library's print is labeled hand-colored; the copy shown is black and white. The boiler on the right raised steam for an engine beside the derrick (see the puff of steam), which drove the drilling: steam power, burning fuel, helping to get oil."
        ],
        "ask": "If there were only 8,000 cars in 1900, why does the College Board put this engine in a topic that ends in 1900?",
        "listenFor": "Because it was developed then, and the fuel, oil, was being drilled: the cause came before 1900, the big effects after. Causes and effects do not always happen at once.",
        "ap": "KC-5.1.I.B (the internal combustion engine; oil)."
      }
    },
    {
      "phase": "methods",
      "kind": "split-matrix",
      "eyebrow": "III · New Methods · After 1850",
      "kc": "KC-5.1.I.E",
      "title": "The second industrial revolution: four new methods.",
      "footer": "Coal ran the furnaces that made steel, and coal tar gave the first synthetic dyes to sell well.",
      "template": {
        "columns": [
          {
            "name": "Steel"
          },
          {
            "name": "Chemicals"
          },
          {
            "name": "Electricity"
          },
          {
            "name": "Machine tools"
          }
        ],
        "rows": [
          {
            "label": "New method",
            "cells": [
              "Bessemer, 1856: air through melted iron",
              "Perkin, 1856: dye from coal tar",
              "Pearl Street, 1882: power for lamps",
              "Tools cut parts to exact sizes"
            ]
          },
          {
            "label": "It made",
            "cells": [
              "Rails, bridges, ships",
              "Dyes; factory indigo, 1897",
              "Light; motors for machines",
              "Interchangeable parts"
            ]
          },
          {
            "label": "How far",
            "cells": [
              "US: 69,000 tons (1870), 10 million (1900)",
              "Germany: most of the world's dyes, 1914",
              "Under 5% of US factory power, 1899",
              "Standard threads, 1841, 1864"
            ]
          }
        ]
      },
      "notes": {
        "minutes": 2,
        "keys": [
          "All four: steel, chemicals, electricity, precision machinery",
          "Bessemer, 1856: air burns out carbon and impurities",
          "Perkin's mauve from coal tar; Germany's dyes by 1914",
          "Pearl Street, 1882; motors under 5 percent, 1899",
          "Machine tools: exact sizes, interchangeable parts",
          "No \"80 percent cheaper\" steel figure"
        ],
        "land": [
          "KC-5.1.I.E names four: \"new methods in the production of steel, chemicals, electricity, and precision machinery during the second half of the 19th century.\" All four are on the slide.",
          "Steel: Henry Bessemer announced his process at the British Association, Cheltenham, in August 1856 (Philip Bishop, The Beginnings of Cheap Steel, Smithsonian). Air blown through melted pig iron burns out carbon and impurities, and the burning keeps the metal hot. Output (NBER): the United States, 69,000 long tons in 1870 and 10.2 million in 1900; Great Britain, 215,000 and 4.9 million. Do not use the popular \"80 percent cheaper\" figure; no source was found for it.",
          "Chemicals: William Perkin, 18, a student at the Royal College of Chemistry in London, made mauve in 1856, \"the first commercially successful synthetic dye\" (Britannica), from aniline, a coal-tar chemical. BASF was founded on 6 April 1865 and sold synthetic indigo from 1897 (BASF). Britannica: by 1914 about 90 percent of the world's dyes were made in Germany. Bridge only: factory indigo hit indigo growers in India; that story is Unit 6's.",
          "Electricity: Edison's Pearl Street Station began supplying power on 4 September 1882, lighting about 400 lamps on the first day (IEEE Milestone). Paul David (American Economic Review, 1990): in 1899, electric motors gave \"less than 5 percent of factory mechanical drive\" in the United States; it took about two decades more to reach half. Factories had to be rebuilt around motors, one per machine, instead of one big engine and belts.",
          "Precision machinery (the slide's column is headed Machine tools, to fit): machine tools (lathes, milling machines) cut metal to exact sizes, so parts are interchangeable. Joseph Whitworth's standard screw threads (Britain, 1841) and William Sellers's (United States, April 1864) helped \"machines with interchangeable parts, from typewriters to locomotives,\" spread (ASME Landmark 234)."
        ],
        "ask": "Which of the four depended most on coal?",
        "listenFor": "Steel (coal and coke for the furnaces) and chemicals (coal tar); electricity too, since most power stations burned coal to make steam.",
        "ap": "KC-5.1.I.E."
      }
    },
    {
      "phase": "rail",
      "kind": "timeline",
      "eyebrow": "IV · Longer Reach · Railroads",
      "kc": "KC-5.1.IV",
      "title": "Railroads reached the middle of continents.",
      "footer": "Russia: 27 km of railway in 1840, over 53,000 km in 1900. Germany: 469 km in 1840, over 51,000 km in 1900.",
      "template": {
        "range": [
          1825,
          1905
        ],
        "tick": 20,
        "events": [
          {
            "year": 1830,
            "label": "1830",
            "text": "Liverpool and Manchester: the first railway between two cities"
          },
          {
            "year": 1853,
            "label": "1853",
            "text": "India's first passenger train: Bombay to Thane"
          },
          {
            "year": 1869,
            "label": "1869",
            "text": "Across the United States, at Promontory Summit, Utah"
          },
          {
            "year": 1891,
            "label": "1891",
            "text": "Russia begins the Trans-Siberian Railway"
          },
          {
            "year": 1904,
            "label": "1904",
            "text": "Trains can cross to the Pacific"
          }
        ]
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Before rail: heavy goods cheap only by water",
          "1830: first inter-city railway, not first locomotive",
          "India 1853; across the US 1869",
          "Trans-Siberian: begun 1891, through route 1904",
          "Russia 27 km (1840), over 53,000 km (1900)",
          "Chinese workers, India's railways: Unit 6"
        ],
        "land": [
          "KC-5.1.IV: railroads \"made exploration, development, and communication possible in interior regions globally.\" Before rail, heavy goods moved cheaply only by water, so the interiors of continents, far from rivers and the sea, were hard to reach.",
          "1830: the Liverpool and Manchester Railway, opened 15 September 1830, \"the world's first inter-city railway\" (Science and Industry Museum, Manchester), with steam locomotives. Not the first railway with steam locomotives: the Stockton and Darlington had used them since 1825, and Trevithick's ran in 1804. Do not call Stephenson's Rocket \"the first locomotive.\"",
          "1853: Bori Bunder (Bombay) to Thane, 16 April 1853, 34 km, with three locomotives. India had railways built under British rule; who paid and who gained is Unit 6's question.",
          "1869: the Central Pacific and Union Pacific met at Promontory Summit, Utah, on 10 May 1869, \"completing the nation's first transcontinental railroad\" (National Park Service). Thousands of Chinese workers built much of the Central Pacific; their story is Unit 6 (migration and labor).",
          "1891 to 1904: the Trans-Siberian, begun in 1891; its through route was finished on 21 July 1904, running across Manchuria; the all-Russian Amur line came in 1916 (History Today). Topic 5.6 follows Egypt and Japan, not Russia.",
          "The footer: Mitchell's figures, as reprinted in the Fordham Modern History Sourcebook (from The Spread of the Industrial Revolution, Table 6): Russia 27 km (1840) to 53,234 km (1900); Germany 469 to 51,678."
        ],
        "ask": "What could a wheat farmer in the middle of a continent do after the railroad came that he could not do before?",
        "listenFor": "Sell his wheat far away, cheaply: in a city, at a port, across an ocean. That is the next slide but one.",
        "ap": "KC-5.1.IV (railroads; interior regions)."
      }
    },
    {
      "phase": "ships",
      "kind": "split-scenes",
      "eyebrow": "IV · Longer Reach · Ships and Wires",
      "kc": "KC-5.1.IV",
      "title": "Goods and people by steamship. News by wire.",
      "footer": "Before the electric telegraph, long-distance news mostly traveled as fast as a horse or a ship.",
      "template": {
        "left": {
          "name": "Steamships",
          "items": [
            "**Before:** sail, Norway to America, about 53 days (whole trip)",
            "**After:** steam, England to America, about two weeks (crossing only, 1860s)",
            "**Reach:** Suez Canal, 1869; steamboats up rivers"
          ]
        },
        "right": {
          "name": "The telegraph",
          "items": [
            "**Before:** a letter, as fast as the ship carrying it",
            "**After:** a message along a wire, minutes",
            "**Reach:** Morse, 1844; across the US, 1861; the Atlantic, 1866; Bombay, 1870"
          ]
        }
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Left: exploration and development; right: communication",
          "Sail from Norway about 53 days; steam about 12",
          "Not an exact comparison: whole trip vs crossing",
          "Suez, 1869: mostly steamships",
          "Pleiad up the Niger, 1854: quinine against malaria",
          "Morse 1844; across the US 1861; Atlantic 1866; Bombay 1870",
          "\"Minutes,\" not \"seconds\"",
          "1871: cables reach Hong Kong",
          "Same ship twice: AI picture left, 1866 print right"
        ],
        "land": [
          "KC-5.1.IV: steamships and the telegraph made \"exploration, development, and communication possible in interior regions globally.\" The left side is exploration and development; the right side is communication.",
          "Crossings: Norway Heritage, \"The average crossing time on a sailing ship from Norway to America was 53 days\"; on the Allan Line, Liverpool to Quebec took about 12 days in 1865, and steamships from Liverpool to New York averaged 14 to 16 days in the 1860s (Hatton, IZA DP 16274, 2023, Table 2); White Star Line steamships could cross \"in 7 to 8 days\" in the 1870s; by 1900 the record holder, the Deutschland, crossed in under six days. The comparison is not exact: the 53 days is the whole voyage from Norway, and Norwegians who went by steam first crossed to England. In 1867 a steamship ticket cost about three times a sailing passage, but by 1874 the last sailing ships carried Norwegian emigrants to Quebec.",
          "Suez: opened 17 November 1869. Sailing ships rarely used it, because the Red Sea's winds were hard to sail against, so it mostly served steamships and hastened the decline of sail (Max Fletcher, Journal of Economic History, 1958); Daudin, Morys and O'Rourke (2008) put it more absolutely, \"could only be used by steamships,\" which the slide narrows to \"mostly.\"",
          "Up rivers, into the interior: in 1854 the steamer Pleiad went up the Niger and far up the Benue, about 250 miles beyond earlier explorers, with no deaths among its crew, who took quinine every day against malaria (William Balfour Baikie's expedition; British Society for the History of Medicine). What European empires did with that reach is Unit 6.",
          "Telegraph: Samuel Morse sent \"What hath God wrought?\" from the Capitol in Washington to Baltimore on 24 May 1844 (Library of Congress). The interior: Western Union finished the first line across the United States on 24 October 1861, joining at Salt Lake City, and the Pony Express stopped two days later (Library of Congress, Today in History). It is the example to give a student who picks the telegraph in Checkpoint 2, which asks about the interior of a continent. The 1858 Atlantic cable worked only a few weeks; the Great Eastern landed a working cable at Heart's Content, Newfoundland, on 27 July 1866 (IET Archives). That cable failed in 1872, but from 1866 there was always at least one cable working, so say \"cables carried messages without a lasting break,\" not \"one cable lasted.\" The Red Sea cable reached Bombay in 1870. \"Minutes,\" not \"seconds\": early cables were slow (Queen Victoria's 1858 message took about 16 hours to send).",
          "Add one date the 5.5 deck did not need: in 1871 telegraph cables reached Hong Kong, joining it to Shanghai and, through Singapore and Bombay, to London (Gwulo; atlantic-cable.com). Section VI's bank in Hong Kong was founded in 1865, six years before the cables arrived; from 1871 it could use wires like these.",
          "The pictures show one ship, the Great Eastern. On the left is an AI-generated reconstruction of it paying out the cable over the stern; on the right is a real print from the Illustrated London News, 14 July 1866, as it left Sheerness with the Atlantic cable on board (Library of Congress). Count the funnels: the reconstruction has three, the print shows four. When they disagree, trust the print. It is a quick lesson in why a reconstruction is not evidence."
        ],
        "ask": "Which one changes trade more: faster ships, or faster news?",
        "listenFor": "Either can be argued: ships move the goods, but news lets a merchant know the price before he ships. The best answers say they worked together.",
        "ap": "KC-5.1.IV (steamships; the telegraph)."
      }
    },
    {
      "phase": "effects",
      "kind": "story-scene",
      "eyebrow": "IV · Longer Reach · More Trade, More Migration",
      "kc": "KC-5.1.IV",
      "title": "More trade. More migration.",
      "footer": "Many of the Asian migrants later went home. Why people moved is Unit 6.",
      "template": {
        "steps": [
          {
            "label": "Trade",
            "text": "Wheat cost **57.6 percent** more in Liverpool than in Chicago in 1870; **15.6 percent** more in 1913."
          },
          {
            "label": "So",
            "text": "Wheat from the middle of North America, by **rail and steamship**, fed workers in Britain."
          },
          {
            "label": "Europe",
            "text": "About **55 million** Europeans moved to the Americas and Australia, 1850 to 1914."
          },
          {
            "label": "Asia",
            "key": true,
            "text": "**29 million** Indians, **19 million** Chinese: to Southeast Asia and the Indian Ocean rim, 1846 to 1940."
          }
        ]
      },
      "notes": {
        "minutes": 2,
        "keys": [
          "The two effects, each with a number",
          "Wheat gap: 57.6 percent (1870), 15.6 (1913)",
          "Smaller gap: two markets become one",
          "About 55 million Europeans, 1850 to 1914",
          "Asian migration as large as the Atlantic one",
          "Steam lowered the cost of travel",
          "Why people moved is Unit 6",
          "Hinge: cheap wheat, if the law let it in"
        ],
        "land": [
          "KC-5.1.IV ends \"which led to increased trade and migration.\" These are the two effects, each with a number.",
          "Trade: Daudin, Morys and O'Rourke, \"Globalization, 1870-1914\" (2008): \"Between 1870 and 1913, the wheat price gap between Liverpool and Chicago fell from 57.6% to 15.6%\" (O'Rourke and Williamson, 1994). The cost of shipping wheat from Chicago to New York fell from 17.2 to 5.5 percent of the Chicago price. A smaller price gap means the two markets have become one market.",
          "Europe: Hatton and Williamson, The Age of Mass Migration (1998): about 55 million Europeans to the Americas and Australia, 1850 to 1914. More than a million a year left Europe for the Americas after 1900.",
          "Asia: Adam McKeown, \"Global Migration, 1846-1940\" (Journal of World History, 2004): Southeast Asia and the Indian Ocean rim received \"over 29 million Indians and over 19 million Chinese\"; \"between 28 and 33 million Chinese migrated into Manchuria and Siberia\"; \"at least 13 million Russians moved into central Asia and Siberia.\" McKeown's point is that Asian migration was as large as the Atlantic one. His dates run to 1940, past this topic; the slide gives them.",
          "Steam \"lowered the cost of travel\" (Daudin, Morys and O'Rourke). That is the technology's part. Why people chose to go, wages and land at home and abroad, contracts and debt, and what they met when they arrived, is Unit 6 (6.6 and 6.7). Do not teach it here.",
          "The picture is a real print: Currier and Ives, Across the Continent: \"Westward the Course of Empire Takes Its Way,\" lithograph drawn by Fanny Palmer from a design by James M. Ives (\"J. M. Ives, del.\" on the print), 1868 (Library of Congress, no known restrictions). It shows a train and telegraph poles running west past a new settlement, while two Native American riders watch from the right: a print that celebrates the reach, and says nothing about whose land it was.",
          "The hinge to section V: cheap wheat from Chicago only helped a British family if British law let it in. That is the next section."
        ],
        "ask": "Pick one link: how did a railroad or a steamship lead to more trade, or to more migration?",
        "listenFor": "Rail and steam made moving wheat, or people, cheaper and faster, so more of it moved: prices came closer together, and tens of millions of people made long journeys.",
        "ap": "KC-5.1.IV (trade; migration)."
      }
    },
    {
      "phase": "smith",
      "kind": "story-scene",
      "eyebrow": "V · New Rules for Trade · Adam Smith",
      "kc": "KC-5.1.III.A",
      "title": "Adam Smith: buy it where it is cheaper.",
      "footer": "Later writers called ideas like his laissez-faire, French for roughly \"let them do it.\" Smith did not use the phrase.",
      "template": {
        "steps": [
          {
            "label": "A family",
            "text": "**The Wealth of Nations**, 1776: \"The tailor does not attempt to make his own shoes, but **buys them of the shoemaker**.\""
          },
          {
            "label": "A country",
            "key": true,
            "text": "\"If a foreign country can supply us with a commodity cheaper than we ourselves can make it, **better buy it of them** ...\""
          }
        ]
      },
      "notes": {
        "minutes": 2,
        "keys": [
          "Smith's own words, The Wealth of Nations, 1776",
          "The tailor buys shoes from the shoemaker",
          "A country too: buy where it is cheaper",
          "Tariffs: buyers pay more, a few producers profit",
          "\"Laissez-faire\" is a later label, not Smith's",
          "Real engraving, 1805, after his death"
        ],
        "land": [
          "Smith's own words, Book IV, chapter 2: \"It is the maxim of every prudent master of a family, never to attempt to make at home what it will cost him more to make than to buy. The tailor does not attempt to make his own shoes, but buys them of the shoemaker ... What is prudence in the conduct of every private family, can scarce be folly in that of a great kingdom. If a foreign country can supply us with a commodity cheaper than we ourselves can make it, better buy it of them with some part of the produce of our own industry, employed in a way in which we have some advantage.\" (Project Gutenberg text.)",
          "Book IV, chapter 8: \"Consumption is the sole end and purpose of all production ... But in the mercantile system, the interest of the consumer is almost constantly sacrificed to that of the producer.\" Tariffs, he argued, make the buyer pay more so that a few producers profit.",
          "The words \"laissez-faire\" do not appear in The Wealth of Nations; the French phrase came from French writers on the economy and was later attached to ideas like Smith's. The CED says \"Adam Smith's theories of laissez-faire capitalism and free markets\"; the slide keeps the CED's word and says where it came from.",
          "The picture is a real engraving: Adam Smith, stipple engraving by MacKenzie after a portrait medallion by James Tassie, made for an 1805 edition of The Wealth of Nations (Library of Congress, no known restrictions). Smith had died in 1790, so it is a portrait made after his death, from a medallion modeled in his lifetime."
        ],
        "ask": "Put Smith's rule in your own words. What would he say about the Corn Laws on the next slide?",
        "listenFor": "Buy from whoever makes it cheapest, even another country. He would say a tax on foreign grain makes everyone pay more for bread so that landowners profit.",
        "ap": "KC-5.1.III.A (Adam Smith's theories)."
      }
    },
    {
      "phase": "corn-laws",
      "kind": "cine-lower",
      "eyebrow": "V · New Rules for Trade · The Change",
      "kc": "KC-5.1.III.A",
      "title": "Britain changes its rules.",
      "footer": "Seventy years passed between Smith's book and Britain's repeal of the Corn Laws.",
      "template": {
        "beats": [
          {
            "label": "1815",
            "text": "Corn Law: foreign wheat banned unless prices are high"
          },
          {
            "label": "1838",
            "text": "Manchester campaign begins (later the Anti-Corn Law League)"
          },
          {
            "label": "1845",
            "text": "Famine begins in Ireland"
          },
          {
            "label": "1846",
            "text": "Parliament repeals the Corn Laws"
          },
          {
            "label": "1860",
            "text": "Britain ends its tariffs on factory goods"
          }
        ]
      },
      "notes": {
        "minutes": 2,
        "keys": [
          "\"Corn\" meant grain; high prices kept rents high",
          "1815: a ban, then a sliding tariff from 1828",
          "1838: Manchester campaign; the League, 1839",
          "1845: famine in Ireland",
          "1846: repeal; Peel's party splits",
          "1860: tariffs on factory goods end",
          "Big loaf: free trade. Little loaf: Corn Laws"
        ],
        "land": [
          "The Corn Laws (\"corn\" meant grain) kept grain prices, and landowners' rents, high. The Importation Act of 1815 did not tax grain: it banned foreign wheat until the British price reached 80 shillings a quarter. The Importation of Corn Act of 1828 replaced the ban with a sliding tariff, highest when British prices were low, which Peel lowered in 1842 (Wikipedia, \"Corn Laws\": the laws at first worked by \"forbidding importation below a set price\"). Landowners filled Parliament.",
          "In September 1838 factory owners and merchants in Manchester formed an Anti-Corn Law Association, which led in 1839 to the national Anti-Corn Law League, led by Richard Cobden and John Bright (EBSCO; Encyclopedia.com). Its arguments: cheap bread for workers, and countries that sold grain to Britain would buy British cloth.",
          "In 1845 potato blight brought famine to Ireland. The historian Charles Read: the famine \"contributed to Peel's decision that the Corn Laws should be repealed.\" Peel's bill cut the duty step by step until 1 February 1849, then left a duty of one shilling a quarter (the bill as printed in The Spectator, 14 March 1846). It passed the Commons in May 1846; most of Peel's own party voted against him, and the party split.",
          "By 1860: under the treaty with France, Britain swept away \"the duties on all manufactured goods\" (Encyclopaedia Britannica, 1911), keeping a few taxes, such as those on tea, sugar and wine, mainly to raise money (The Spectator, February 1860).",
          "The picture is an AI-generated reconstruction of a free-trade rally, not a source, and no particular town or day. The loaves are real history: in the early 1840s workers in a branch of the Anti-Corn Law League marched with a small loaf marked \"Taxed Loaf\" and a large one marked \"Untaxed Loaf\" on poles (Konishi, \"Free Trade without Words,\" History, 2023), and \"Big Loaf or Little Loaf?\" was a cry of the 1841 election (The Peel Web). Chartists carried loaves of their own, with a different message. The real loaves carried words; these do not, so ask students what each one stands for."
        ],
        "ask": "Which date is the turning point, and why that one?",
        "listenFor": "1846: the repeal. Some may argue 1860, when the change reached factory goods. Both are defensible with evidence.",
        "ap": "KC-5.1.III.A (adopting free trade policies)."
      }
    },
    {
      "phase": "others",
      "kind": "timeline-lanes",
      "eyebrow": "V · New Rules for Trade · Others Follow, for a While",
      "kc": "KC-5.1.III.A",
      "title": "Others followed, for a while.",
      "footer": "Cheap grain and an iron slump pushed Germany back to tariffs in 1879; Britain kept free trade.",
      "template": {
        "range": [
          1840,
          1900
        ],
        "tick": 10,
        "lanes": [
          {
            "name": "Britain",
            "events": [
              {
                "year": 1846,
                "label": "1846",
                "text": "Corn Laws repealed"
              },
              {
                "year": 1860,
                "label": "1860",
                "text": "Treaty with France"
              }
            ]
          },
          {
            "name": "Germany",
            "events": [
              {
                "year": 1865,
                "label": "1860s",
                "text": "German states: low tariffs"
              },
              {
                "year": 1879,
                "label": "1879",
                "text": "Empire: tariffs back"
              }
            ]
          },
          {
            "name": "United States",
            "events": [
              {
                "year": 1861,
                "label": "1861",
                "text": "High tariffs, kept to 1900"
              }
            ]
          }
        ]
      },
      "notes": {
        "minutes": 2,
        "keys": [
          "1860 treaty with France; 1860s treaties copied",
          "German states: low tariffs in the 1860s",
          "Germany: tariffs back from 1879",
          "The 5.5 link: cheap prairie and Russian grain",
          "United States: high tariffs from 1861",
          "Britain stayed with free trade to 1900",
          "The \"carried on\": tariffs never disappeared"
        ],
        "land": [
          "The change spread: the Cobden-Chevalier Treaty of 23 January 1860 cut tariffs between Britain and France, and was the first of a series of \"most favoured nation\" treaties Britain negotiated in the 1860s, which were widely copied across Europe (Encyclopedia.com; Wikipedia, citing Nye, Irwin, and O'Rourke and Williamson).",
          "Germany was not one country until 1871: in the 1860s its states, joined in a customs union (the Zollverein) led by Prussia, kept tariffs low (grain duties were abolished in 1853). And partly reversed: from 1879 Germany put duties on grain and livestock, after cheap American and Russian grain drove prices down, and on iron, after a slump that began in 1873 (Wikipedia, \"German tariff of 1879\"; Britannica as quoted). The United States' Morrill Tariff of 1861 \"began a long period of protectionism that lasted until 1913\"; the McKinley Tariff of 1890 raised average duties to about 49 percent.",
          "Britain stayed with free trade through 1900. This slide is the \"carried on\" of the trade row: tariffs did not disappear.",
          "The join between the two topics: the same railways and ships that closed the wheat price gap (section IV) brought the cheap American and Russian grain that German farmers asked to be protected from in 1879. Britain, which had repealed its Corn Laws in 1846, decades before this grain arrived, kept free trade and its cheap bread; Germany protected its farmers. The same technology met two different policies."
        ],
        "ask": "What is the continuity on this slide?",
        "listenFor": "Tariffs never disappeared: the United States raised them in 1861 and kept them high, and Germany brought them back. A reversal in Germany; a continuity in America from 1861 to 1900.",
        "ap": "KC-5.1.III.A (\"began\"); Continuity and Change."
      }
    },
    {
      "phase": "model",
      "kind": "sentence-frame",
      "eyebrow": "VI · New Money, Bigger Business · Making Connections 5.B, Model",
      "title": "How does one change relate to another?",
      "footer": "Three kinds of link: one change can cause another, make it possible, or answer it.",
      "template": {
        "frame": "{{Development A}} relates to {{development B}} because A {{caused / made possible / answered}} B: {{how the link works, with a detail for each}}.",
        "exampleLabel": "An everyday case",
        "example": "**The new bus route to the mall** relates to **the mall's new food court** because it **made the food court possible**: **about twice as many weekend shoppers** gave the mall **enough customers to open it**."
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Skill 5.B: how one development relates to another",
          "Everyday case first: learn the move",
          "Three links: caused, made possible, answered",
          "The bus route made the food court possible",
          "KC verbs: \"contributed to,\" \"relied on\""
        ],
        "land": [
          "Skill 5.B: \"Explain how a historical development or process relates to another historical development or process.\" The everyday case is deliberately unlike the history, so students learn the move, not the answer.",
          "Name the three kinds of link out loud: caused (one led directly to the other), made possible (one removed an obstacle), answered (one was a response to the other). The Key Concepts use the same verbs: global trade \"contributed to\" transnational businesses, which \"relied on\" banking and finance.",
          "Model it, then ask students to say the frame back with the bus case. Then use it on the history: railways (section IV) made new finance necessary, because they cost more than families had. Students practice it in the Skill Builder at Work Time, joining one technology to one economic change."
        ],
        "ask": "Which kind of link is the bus route: caused, made possible, or answered?",
        "listenFor": "Made possible: the route did not build the food court; it brought the customers that made it worth building.",
        "ap": "Making Connections 5.B."
      }
    },
    {
      "phase": "shares",
      "kind": "continuity-change",
      "eyebrow": "VI · New Money, Bigger Business · Old Idea, New Rules",
      "kc": "KC-5.1.III.B",
      "title": "Selling shares was old. Who could do it changed.",
      "footer": "Railways won limited liability one Act at a time; from 1856 almost any company could have it.",
      "template": {
        "date": "1855",
        "before": {
          "tag": "Before",
          "items": [
            "Limited liability only by an Act or a charter, one company at a time",
            "Most businesses: a family or a few partners",
            "A partner could lose his house"
          ]
        },
        "after": {
          "tag": "After",
          "items": [
            "1855: larger companies, without asking Parliament",
            "1856: almost any seven people can register",
            "France follows, 1863 and 1867"
          ]
        },
        "continued": {
          "tag": "Continued",
          "items": [
            "Companies sold shares, as the VOC had in 1602",
            "People bought and sold shares in markets"
          ]
        }
      },
      "notes": {
        "minutes": 2,
        "keys": [
          "Railways: limited liability Act by Act, 1840s",
          "Continuity: shares since the VOC, 1602",
          "1855 larger companies; 1856 almost any",
          "1855: owners lose only what they put in",
          "1856: almost any seven people can register",
          "Not 1862: that law consolidated",
          "Less risk, more investors: \"made possible\""
        ],
        "land": [
          "Start from the BeReady question: a railway cost more than any few partners could pay. So each British railway company asked Parliament for its own Act, which made it a company whose investors could lose only what they put in; that is how crowds bought railway shares in the mid-1840s (hundreds of railway Acts passed in the mid-1840s; sources give 263 or 272 for 1846). The 1855 law then gave the same protection to larger registered companies (about 25 or more owners), and the 1856 law to almost any seven people, without asking Parliament: soap makers, mills and shops, Lever Brothers among them. Do not say the 1855 law paid for the railways.",
          "KC-5.1.III.B: transnational businesses \"relied on new practices in banking and finance.\" Limited-liability corporations are one of the CED's examples.",
          "Continuity: the VOC sold shares in 1602 and they were traded in Amsterdam (4.5). Change: from 1720 the Bubble Act forbade forming joint-stock companies without a royal charter or act of Parliament; it was repealed in 1825 (Wikipedia; the Insolvency Service's Technical Manual, chapter 75). The Limited Liability Act of 1855 \"first expressly allowed limited liability for corporations that could be established by the general public\"; the Joint Stock Companies Act of 1856 let \"any group of seven people\" register a limited company (banks and insurers were excluded, so \"almost any\"). France's laws of 1863 and 1867 removed the need for government permission (Freedeman).",
          "Do not say the Companies Act of 1862 created limited liability: it consolidated the law that 1855 and 1856 had made. The old 5.7 said 1862.",
          "Mechanism, in one line: limited liability lowered the risk of investing, so more people invested, so companies could raise more money. That is a \"made possible\" link."
        ],
        "ask": "What changed, and what did not?",
        "listenFor": "Who could form a company and how much an owner could lose changed; selling shares did not.",
        "ap": "KC-5.1.III.B (limited-liability corporations)."
      }
    },
    {
      "phase": "hsbc",
      "kind": "scene-case",
      "eyebrow": "VI · New Money, Bigger Business · A Bank Across Borders",
      "kc": "KC-5.1.III.B",
      "title": "A bank built for trade with China.",
      "template": {
        "steps": [
          {
            "label": "Who",
            "text": "**Thomas Sutherland**, a Scot working for a shipping firm, with a committee of merchant firms"
          },
          {
            "label": "Why",
            "text": "To give local businesses **better banking** for their trade"
          },
          {
            "label": "Where",
            "text": "**Hong Kong**, March 1865; **Shanghai** a month later; **London** that July; 16 countries and territories by 1900"
          },
          {
            "label": "Shadow",
            "text": "One founding firm, Dent and Company, grew rich **trading opium** into China (Unit 6)"
          }
        ],
        "proves": "Global trade needed banking that crossed borders, and the bank became a transnational business itself."
      },
      "notes": {
        "minutes": 2,
        "keys": [
          "HSBC: the CED's first example",
          "Sutherland, 1865: better banking for traders",
          "Hong Kong, Shanghai, London; 16 by 1900",
          "Dent and Company: opium; name it, move on",
          "The chain: global trade, then the bank",
          "Reconstruction: two merchants, silver, a busy harbor"
        ],
        "land": [
          "HSBC is the CED's first example for KC-5.1.III.B.",
          "HSBC's own history timeline (hsbc.com): founded by \"Thomas Sutherland, a young Scotsman\" working in Hong Kong for a shipping firm, who \"recognised that businesses needed better local banking facilities\"; it opened \"in Hong Kong on 3 March 1865, and in Shanghai a month later\"; \"In July 1865, the bank opened an office in London to facilitate foreign exchange services for clients in China and India\"; \"By the turn of the 20th century, we operated in 16 countries and territories.\" Sutherland worked for the P&O steamship company.",
          "The committee: Francis Chomley, a partner in Dent and Company, chaired its first meeting on 6 August 1864; Dent's was one of the two great opium-trading houses on the China coast (Wikipedia, \"Dent & Co.\" and \"Francis Chomley\"; South China Morning Post, \"Bank was built on shipping and opium trade\"). The Opium Wars and the treaty ports are Unit 6; name them and move on.",
          "Read the Key Concept as a chain here: \"the global nature of trade\" (trade between China, India and Europe) \"contributed to\" a \"transnational business\" (HSBC), which itself offered banking services, loans and the changing of money, to other traders.",
          "The picture is an AI-generated reconstruction of Hong Kong harbor in the 1860s, not a source: the two men are nobody in particular, and the buildings and the open chest of silver are invented for the scene. Use it for the problem the bank solved. Silver was the main money of trade on the China coast, and it is heavy, slow to move and easy to steal; a bank with offices in several ports could settle a payment on paper instead. Junks and steamships share the water."
        ],
        "ask": "Connect it: how did global trade relate to the founding of this bank?",
        "listenFor": "Merchants trading between China and the world needed a bank that could lend and change money in many ports, so global trade made the bank necessary.",
        "ap": "KC-5.1.III.B (HSBC); Making Connections 5.B."
      }
    },
    {
      "phase": "lever",
      "kind": "frame-pair",
      "eyebrow": "VI · New Money, Bigger Business · Soap Across the Ocean",
      "kc": "KC-5.1.III.B",
      "title": "A soap made in England, protected in America.",
      "template": {
        "panels": [
          {
            "tag": "1886 · Warrington, England",
            "text": "Lever Bros. registers a **Sunlight** trademark in the United States."
          },
          {
            "tag": "1891 · Port Sunlight, England",
            "text": "A later filing protects an **advertising design**."
          }
        ],
        "rows": [
          {
            "label": "Then",
            "text": "**Sunlight Soap** from 1884; a **limited company** in 1890; public shares, 1894."
          },
          {
            "label": "Later",
            "text": "**1929**: Lever Brothers and Dutch margarine makers agree to join. **Unilever** begins in 1930."
          }
        ],
        "proves": "It crossed borders, and later became part of the College Board's Unilever."
      },
      "notes": {
        "minutes": 2,
        "keys": [
          "Unilever: agreed 1929, began 1930; say so plainly",
          "Sunlight 1884; US trademark registered 1886",
          "Real US trademark filings, 1886 and 1891",
          "Limited company 1890; shares sold 1894",
          "Congo plantations are Unit 6: bridge only"
        ],
        "land": [
          "Unilever is the CED's second example for KC-5.1.III.B: \"Unilever based in England and the Netherlands and operating in British West Africa and the Belgian Congo.\" Say plainly that it is later than this unit: Lever Brothers and Margarine Unie, itself formed in 1927 from the Dutch firms of Jurgens and Van den Bergh, signed the agreement on 2 September 1929, and Unilever was officially established on 1 January 1930 (Unilever's own history, 1900 to 1950; Grace's Guide). Lever's company began its plantations in the Belgian Congo in 1911, where its agents forcibly recruited Congolese workers (Wikipedia, \"Huileries du Congo Belge\"). That is Unit 6: name it as a bridge and move on.",
          "The 1880s: Unilever's history dates Sunlight to 1884, \"a soap that contain[s] copra or [palm] kernel oil\"; other sources say 1885. Port Sunlight was developed from 1888. The Jurgens family were butter traders in Oss by the early 1800s; two Jurgens brothers formed the firm Gebroeders Jurgens there in 1854, and the family made margarine from 1871 (Unilever Archives, \"Formation of Unilever\"; Wikipedia, \"Antoon Jurgens\"); the Van den Berghs were exporting butter to England by 1870 and made margarine from the 1870s.",
          "The pictures are real documents: two United States trademark registrations for Sunlight Soap, filed by Lever Bros. of Warrington, England (dated 31 August 1886 in the Library of Congress record), and Lever Brothers, Limited, of Port Sunlight, England (registered 5 May 1891), each with its label or advertisement pasted in (Library of Congress, no known restrictions). The 1891 filing (application filed 24 February 1891) protected a design, \"several pictures of hands showing each sign of the deaf-and-dumb alphabet, and the word Sunlight,\" with the advertisement attached; the advertisement promises that \"a girl of twelve or thirteen can do a large wash.\" The Sunlight word mark itself was filed on 2 August 1886 and registered on 24 May 1887 (USPTO Reg. No. 0014441, via Justia), so the 1886 picture is a registered trademark reading \"Sunlight\" the \"Self-Washer\" Tablet (No. 13,624, registered 31 August 1886); the plain word mark Sunlight was filed in 1886 and registered in 1887.",
          "Finance: Lever and Co. became a private limited company, Lever Brothers, Limited, in 1890, and a public company selling shares in 1894 (Grace's Guide; the National Library of Australia's guide to the Lever Brothers records). That is the \"relied on new practices in banking and finance\" link for Lever.",
          "Lever sold soap in wrapped packs bearing the Sunlight name, unusual at the time, where grocers had cut soap from long bars (MyLearning, with the Port Sunlight Museum). That is section VII's \"variety\" and \"availability.\""
        ],
        "ask": "Why would an English soap maker bother to protect his brand name in the United States?",
        "listenFor": "He was selling, or planned to sell, there: the business crossed the ocean, and a brand name was worth protecting.",
        "ap": "KC-5.1.III.B (Unilever, and where it came from)."
      }
    },
    {
      "phase": "goods",
      "kind": "story-steps",
      "eyebrow": "VII · Cheaper Goods, for Some · More, Cheaper, More Kinds",
      "kc": "KC-5.1",
      "title": "Better methods, cheaper goods.",
      "footer": "Availability, affordability, variety: the College Board's three words.",
      "template": {
        "steps": [
          {
            "label": "Cheaper",
            "text": "Machines spin **cotton thread** once spun by hand; cloth keeps getting cheaper."
          },
          {
            "label": "New kinds",
            "text": "Soap comes in **wrapped bars with a brand name**, like Sunlight."
          },
          {
            "label": "From afar",
            "text": "Ships and railways bring **fruit, tea and wheat** to city markets."
          },
          {
            "label": "The causes",
            "key": true,
            "text": "**Better manufacturing methods** (the CED's words) and **cheaper transport** by rail and steamship."
          }
        ]
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "CED: availability, affordability, variety",
          "Cloth: yarn prices fell to a third by 1815",
          "Soap: wrapped bars with a brand name",
          "Food from afar by rail and steamship",
          "Cause: continued improvement in manufacturing methods",
          "Yarn fell before railways; wheat fell after"
        ],
        "land": [
          "KC-5.1: \"continued improvement in manufacturing methods that increased the availability, affordability, and variety of consumer goods.\"",
          "Cloth: around 1750 cotton thread was spun by hand. Harley found that \"the real price of even the coarsest weft yarns fell to only a third of their early 1780s level by 1815.\" The economic historian Knick Harley on cloth: cloth prices \"fell impressively in real terms before the end of the Napoleonic Wars because the price of yarn had fallen so much. Cloth prices continued to fall thereafter as technology improved in weaving and finishing\" (Oxford working paper 81).",
          "Soap: Lever sold soap in wrapped packs bearing the brand name, unusual at the time (MyLearning, with the Port Sunlight Museum). Food from afar: 5.5 showed wheat prices in Liverpool and Chicago drawing together as rail, steamships and the telegraph joined the markets.",
          "Ask students to sort the three steps under the three words: cheaper cloth is affordability; branded soap is variety; food from afar is availability.",
          "Chronology for Checkpoint 2: the cotton yarn price (after allowing for rising prices) fell by 1815, from spinning machines, years before the first steam railway between two cities (1830). For the later links in the chain, use cheaper wheat from far away (the Liverpool and Chicago gap, 57.6 percent in 1870, 15.6 percent by 1913) and branded soap made from tropical oils."
        ],
        "ask": "Which step is affordability, which is availability, which is variety?",
        "listenFor": "Cloth: affordability. Fruit and wheat from afar: availability. Branded soap: variety (and availability).",
        "ap": "KC-5.1 (consumer goods)."
      }
    },
    {
      "phase": "for-some",
      "kind": "scene-case",
      "eyebrow": "VII · Cheaper Goods, for Some · For Some",
      "kc": "KC-5.1",
      "title": "Living standards rose, for some.",
      "footer": "The College Board's words are exact: standards of living rose \"for some.\"",
      "template": {
        "steps": [
          {
            "label": "Which years",
            "text": "British working families: **under 15 percent** better off, 1780s to 1850s, by one estimate; **much faster** from about 1860"
          },
          {
            "label": "Who made the goods",
            "text": "**Gained:** factory owners and investors. **Gained less:** many who grew the cotton, palm oil and tea (Unit 6)"
          },
          {
            "label": "In the cities",
            "text": "**Gained:** families with steady wages. **Gained less:** many of the city poor (Topic 5.9)"
          }
        ]
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "CED: standards of living rose \"for some\"",
          "Feinstein: under 15 percent, 1780s to 1850s",
          "Real wages grew faster from about 1860",
          "Historians disagree: \"by one estimate\"",
          "City poor are 5.9; growers are Unit 6",
          "Reconstruction: who is inside, who is outside?"
        ],
        "land": [
          "KC-5.1: industrial capitalism \"led to increased standards of living for some.\"",
          "The measure: the economic historian Charles Feinstein estimated that the average working-class family's standard of living in Britain improved \"by less than 15 percent between the 1780s and 1850s\" (Journal of Economic History, 1998); in his account more substantial gains came only from the 1860s. Floud and Johnson's Cambridge Economic History of Modern Britain: most historians accept that real wages grew significantly from 1851 to 1913, while height and infant mortality give a less optimistic picture up to 1900. Not every historian agrees on the early years: Lindert and Williamson (Economic History Review, 1983) found much faster real-wage growth from 1820 to 1850, and Feinstein's paper was written to answer them, so the slide says \"by one estimate.\"",
          "The right column points forward and does not teach: the city poor are 5.9; the growers of raw materials in colonies are Unit 6.",
          "The picture is an AI-generated reconstruction of a Paris department store in the late 1800s, not a source and not a named store. Read it as the Key Concept: inside, more goods and more kinds of goods than any small shop could hold; outside in the rain, a woman and child looking in. The goods are available; not everyone can afford them."
        ],
        "ask": "Why does the College Board say \"for some,\" not \"for all\"?",
        "listenFor": "Gains came late for workers and never reached many people; the measures disagree; who you were and where you lived mattered.",
        "ap": "KC-5.1 (\"for some\")."
      }
    },
    {
      "retelling": true,
      "phase": "retell",
      "kind": "cause-chain",
      "eyebrow": "Put It Together · One Chain",
      "title": "More power. Longer reach. New rules, new money. Cheaper goods, for some.",
      "footer": "Did not change: tariffs never disappeared (the US kept them high from 1861; Germany went back to them); selling shares; gains for some, not all.",
      "template": {
        "steps": [
          {
            "label": "More power",
            "text": "Steam engines unlock coal, then oil; steel, chemicals, electricity, precise machines"
          },
          {
            "label": "Longer reach",
            "text": "Railroads, steamships and the telegraph reach the interiors of continents"
          },
          {
            "label": "New rules",
            "text": "Britain moves to free trade, 1846 to 1860; partly Adam Smith"
          },
          {
            "label": "New money",
            "text": "Shares with limited liability, stock markets, banks; HSBC and Lever cross borders",
            "key": true
          },
          {
            "label": "Cheaper goods",
            "text": "Better methods and cheaper transport: more available, affordable and varied, for some"
          }
        ],
        "links": [
          "so",
          "and",
          "and",
          "and"
        ]
      },
      "notes": {
        "minutes": 3,
        "keys": [
          "Close notes; redraw five boxes and the arrows",
          "Boxes 1-2: Topic 5.5; boxes 3-5: Topic 5.7",
          "Key link: machines needed new money",
          "Footer: what carried on",
          "Myths: correct each, name the opposite mistake"
        ],
        "land": [
          "The retelling slide: both topics as one chain of causes. Ask students to close their notes and redraw it, five boxes and the arrows, then compare with the slide.",
          "Point to the Key Concepts: the first box is KC-5.1.I.B and KC-5.1.I.E, the second KC-5.1.IV, the third KC-5.1.III.A, the fourth KC-5.1.III.B, the fifth KC-5.1. The arrow from power to reach is a cause (5.5's reasoning move); rules, money and cheaper goods grew beside the reach, which is why their arrows say \"and\". Cheaper goods came from better manufacturing methods and cheaper transport, not from the new money: Britain moved to free trade between 1846 and 1860 for its own reasons (Smith, manufacturers, the famine), which then let the cheap grain that railways and steamships carried reach British families. The footer is the continuity (5.7's).",
          "The key link is new money: a railway cost more than families could pay, so each railway company sold shares to thousands of investors with limited liability (its own Act of Parliament), traded on stock markets; from 1856 almost any company could do the same, and businesses grew across borders. Banks moved money for traders (HSBC); they did not pay for British railways, which were paid for mainly with shares.",
          "Correct the myths here if they come up, naming the opposite mistake each time. \"Watt invented the steam engine\": Newcomen's engine pumped mines from 1712; Watt made engines use far less coal and turn wheels (do not swing to \"Watt changed nothing\"). \"By 1900 the world ran on electricity and cars\": motors gave under 5 percent of American factory power in 1899 and the United States had about 8,000 cars in 1900 (do not swing to \"electricity did not matter\": it was new and growing). \"Adam Smith said government should do nothing\": he gave it three duties (do not swing to \"Smith wanted government to steer trade\"). \"Free trade won everywhere\": Germany went back to tariffs in 1879 and the United States kept them (do not swing to \"nothing changed\": Britain repealed the Corn Laws). \"Industry made everyone richer\": the CED says \"for some\" (do not swing to \"no one gained\")."
        ],
        "ask": "Which arrow is the one that joins the two topics?",
        "listenFor": "Reach to money (railways needed investors), or rules and reach together (the Corn Laws, already repealed in 1846, no longer kept the cheap grain out)."
      }
    },
    {
      "phase": "synthesis",
      "kind": "close-retell",
      "eyebrow": "Put It Together · AP Synthesis, Topic 5.5",
      "kc": "Unit 5: Learning Objective F",
      "title": "Say it in one sentence: technology.",
      "template": {
        "frame": "Steam engines unlocked ___; later engines burned fuel from ___. New methods made ___. Railroads, ___ and the telegraph reached the ___ of continents, so trade and ___ grew.",
        "words": [
          "coal",
          "oil",
          "steel",
          "steamships",
          "interiors",
          "migration"
        ],
        "prompt": "Fill it in from memory, then add one example."
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Objective F, answered in one sentence",
          "Fill it from memory",
          "One example per link makes it AP"
        ],
        "land": [
          "Learning objective F: \"Explain how technology shaped economic production over time.\" The sentence is the whole answer; one example per link makes it an AP answer.",
          "A strong version: steam engines, which Watt made efficient and able to turn wheels, let factories run on coal, which grew to about half of the world's energy by 1900; after 1850 the Bessemer process made steel cheap enough for rails and ships; railroads, steamships and the telegraph reached the interiors of continents, so the wheat price gap between Chicago and Liverpool shrank and tens of millions migrated."
        ],
        "ask": "Which blank is hardest to fill with an example?",
        "listenFor": "Students who can give one example for one link and say what it made possible have the objective."
      }
    },
    {
      "phase": "synthesis2",
      "kind": "close-retell",
      "eyebrow": "Put It Together · AP Synthesis, Topic 5.7",
      "kc": "Unit 5: Learning Objective H",
      "title": "Say it in one sentence: the economy.",
      "template": {
        "frame": "Britain moved from ___ to free trade, partly persuaded by ___. Limited liability, ___ and banks let businesses such as ___ cross borders. Goods became cheaper and more varied, for ___.",
        "words": [
          "mercantilism",
          "Adam Smith",
          "stock markets",
          "HSBC",
          "some"
        ],
        "prompt": "Fill it in from memory, then name one thing that did not change."
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Objective H, answered in one sentence",
          "Then one continuity",
          "Tariffs, shares, or \"for some\""
        ],
        "land": [
          "Learning objective H: \"Explain the development of economic systems, ideologies, and institutions and how they contributed to change in the period from 1750 to 1900.\" The system is free trade, the ideology Smith's, the institutions limited-liability companies, stock markets and banks.",
          "Then ask for one thing that carried on: tariffs in Germany and the United States; selling shares, older than industry; gains for some and not others."
        ],
        "ask": "What did not change?",
        "listenFor": "Tariffs never disappeared; selling shares was old; not everyone gained."
      }
    },
    {
      "phase": "worktime",
      "kind": "launch-pad",
      "eyebrow": "Work Time · Modules 05, 06, 08, 10",
      "title": "Now you make the connections.",
      "footer": "In this order. One submission: Gather All My Work. Checkpoint 2 not finished in class? It is homework.",
      "template": {
        "modules": [
          {
            "code": "Module 05",
            "name": "Skill Builder",
            "note": "One machine, one change in money or trade.",
            "url": "../unit-5/lesson-5-57-power-money-and-markets.html#modules"
          },
          {
            "code": "Module 06",
            "name": "Checkpoint 1",
            "note": "On your own, no coach.",
            "url": "../unit-5/lesson-5-57-power-money-and-markets.html#modules"
          },
          {
            "code": "Module 08",
            "name": "Primary Source",
            "note": "Adam Smith, 1776.",
            "url": "../unit-5/lesson-5-57-power-money-and-markets.html#modules"
          },
          {
            "code": "Module 10",
            "name": "Checkpoint 2",
            "note": "Machines, money and cheaper goods, with Socrates.",
            "url": "../unit-5/lesson-5-57-power-money-and-markets.html#modules"
          }
        ]
      },
      "notes": {
        "minutes": 35,
        "keys": [
          "All four required today, in order",
          "Skill Builder: List A technology, List B economy",
          "Checkpoint 1: no coach, feedback in the room",
          "Primary Source: Smith, then railways and bread",
          "Checkpoint 2: reach, money, goods, one chain",
          "Gather All My Work: one Canvas submission"
        ],
        "land": [
          "The pilot routine (Jeff, 2026-12-19): 02 First & 10, 05 Skill Builder, 06 Checkpoint 1, 08 Primary Source and 10 Checkpoint 2, gathered with Gather All My Work into one Canvas submission. The First & 10 is done; these are the other four, in order.",
          "Skill Builder (5.B): one development from List A (technology) and one from List B (the economy), the kind of link, a detail for each, one sentence. Checkpoint 1 (independent, no coach): a machine and its fuel, one new method, one of Smith's ideas and a cause of 1846, and where tariffs stayed or came back. Primary Source: Smith's Wealth of Nations; question 3 asks how railways and steamships made his advice matter for bread.",
          "Checkpoint 2 (Causation): one technology of reach (railroad, steamship or telegraph) and the trade or migration it led to, why a railway needed more money than a family had and how selling shares, with limited liability and stock markets, raised it, HSBC or Lever as a business that relied on both, and cheaper goods for some. No student can earn full credit from one topic alone.",
          "Protect the independent writing time: Checkpoint 1 has no coach; Checkpoint 2 may use Socrates and finishes at home if needed. Early finishers: the Evidence Lab (Module 07) or BeSurreal (Module 04)."
        ],
        "ask": "Which link will you use in Checkpoint 2?",
        "listenFor": "A technology, the money it needed, a business, and who gained."
      }
    },
    {
      "phase": "close",
      "kind": "frame-subtitle",
      "eyebrow": "The Hand-off",
      "title": "More power. Longer reach. New rules, new money. Cheaper goods, for some.",
      "subtitle": "Fruit stands on the dock, Liverpool, 1893. Next, Topics 5.8 and 5.9: what industry did to society, and who called for change.",
      "notes": {
        "minutes": 2,
        "keys": [
          "Land the spine",
          "Hand-off to 5.8: workers, reformers, new ideas",
          "Real photograph: Liverpool dock, 1893",
          "Who is buying, who is selling?"
        ],
        "land": [
          "Land the spine, then the hand-off to 5.8 (Day 3): not everyone gained from this new economy, and not everyone accepted it.",
          "The picture is a real photograph: William H. Rau, Fruit Stands on the Dock, Liverpool, England, one half of a stereograph copyrighted 1893, on a card sold by Griffith and Griffith of Philadelphia (Library of Congress, no known restrictions). Card mount trimmed.",
          "Goods from far away reached a British port; the woman selling and the people walking past are not equally well off: \"for some.\""
        ],
        "ask": "Say both topics in one sentence, with one example.",
        "listenFor": "The spine with a real case: railway shares and limited liability; HSBC and the telegraph; cheap wheat and the Corn Laws."
      }
    }
  ]
};
