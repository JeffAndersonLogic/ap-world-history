/*
 * Combined lesson 5.89, Topics 5.8 and 5.9, closing with 5.10, canonical
 * Teaching OS source. Students never see the internal id 5.89: the deck names
 * "Topics 5.8 and 5.9, with 5.10" (scripts/lib/combined-lessons.js;
 * docs/claude/combined-lessons.md).
 * CED: Fall 2026 pp. 107 to 110 (scripts/lib/ced-source/unit-5.js).
 * Topic 5.8: learning objective I, KC-5.1.V.D, KC-5.1.V.A, KC-5.3.IV.A.ii,
 * KC-5.1.V.B; reasoning process Causation; skill 2.B. Topic 5.9: learning
 * objective J, KC-5.1.VI.A, KC-5.1.VI.B, KC-5.1.VI.C; Continuity and Change;
 * skill 4.B. Topic 5.10: learning objective K and its review Key Concepts
 * (KC-5.1, KC-5.1.IV, KC-5.3, KC-5.3.I.A, KC-5.3.I, KC-5.3.II.i); Continuity
 * and Change; skill 6.C. No illustrative examples are printed.
 * Story: docs/TOPIC-5-89-STORY-DRAFT.md, approval delegated to the
 * independent reviewer loop (Jeff's standing rule of 2026-10-12). First & 10
 * "Industrial Society and Calls for Change" is written from the same story.
 * Spine: industry rebuilt the ladder and packed the cities; people answered.
 * Wall version: New classes. Crowded cities. Calls for change. A new ladder,
 * still a ladder.
 * Retelling slide: the change-and-answer table (phase 'retell').
 *
 * Built 2026-12-19 for Day 3 of the January 2027 pilot (Green Monday
 * 2027-01-11, Silver Tuesday 2027-01-12, both 90 minutes). The story slides of
 * sections I to VII are copied from the verified 5.8, 5.9 and 5.10 decks with
 * their sections renamed and their cross-references pointed at this deck's
 * sections; the opening, the retelling slide, both synthesis slides, Work
 * Time and the landing are new, and the 6.C model carries objective K. The
 * original decks are untouched. Cut for time and kept on the original decks:
 * Tolpuddle and the Charter slide, the Ottoman and Qing comparison, the "by
 * 1900" New York slide, Wallace, and 5.10's starting-line and reach slides.
 * Slides 3, 10, 12, 16 and 22 were rebuilt on 2026-12-23 around Jeff's five
 * uploaded pictures (teacher/data/topic-5-89-presentation-assets.js). Their
 * claims are unchanged, except that slide 16's footer now also names the
 * Chartists' torchlight meetings of 1838; the layouts are ones that hold a
 * picture.
 * Required modules (the pilot routine, Jeff 2026-12-19): 02, 05, 06, 08, 10.
 */
window.BEHISTORICAL_TEACHING = {
  "meta": {
    "topic": "5.89",
    "label": "Topics 5.8 and 5.9, with 5.10",
    "minutes": 90,
    "title": "Industrial Society and Calls for Change",
    "subtitle": "Industry rebuilt the ladder of rank and packed people into cities that could not keep up; workers, thinkers, reformers and governments answered with unions, parties, new ideas and reforms, and the Ottoman and Qing governments reformed under pressure from the industrial powers. Life changed greatly for working families, but the ladder was still a ladder.",
    "essentialQuestion": "How much did industrialization change life for working families between 1750 and 1900, and how did people answer the changes?",
    "apFocus": "Continuity and Change (Topics 5.9 and 5.10) with Causation (Topic 5.8); Sourcing and Situation 2.B and Argumentation 6.C",
    "endTarget": "Students can explain how industrialization rebuilt the ladder of rank with a middle class and an industrial working class beside landed families who kept their power; why working-class women and often children earned wages while middle-class women were increasingly limited to the home; and the challenges of rapid urbanization. They can explain how workers organized unions, movements and parties, how discontent with who held power encouraged socialism and Marx's communism, how governments, organizations and individuals pushed political, social, educational and urban reforms, and why the Ottoman and Qing governments tried to modernize and who resisted. They can make an argument about how much industrialization changed life, with a change, a response and a continuity."
  },
  "priorities": {
    "must": [
      "Tell both topics as one story: each change in sections I to III, an answer in sections IV to VI (the retelling slide).",
      "Teach all seven 5.8 and 5.9 Key Concepts, each on its banded slides: KC-5.1.VI.A (I), KC-5.1.VI.B (II), KC-5.1.VI.C (III), KC-5.1.V.A and KC-5.3.IV.A.ii (IV), KC-5.1.V.D (V), KC-5.1.V.B (VI).",
      "Quote KC-5.1.VI.B as the CED prints it, \"increasingly limited\" included.",
      "Teach the Ottoman Empire and Qing China, with the resistance (section VI).",
      "Leave the judgment of how much changed to the students: give evidence and the frame, not a verdict.",
      "Protect Work Time for the four modules, Checkpoint 1 without a coach."
    ],
    "should": [
      "Quote Marx and Engels, and Beeton, in their own words.",
      "Source Engels and the directory before the Skill Builder.",
      "Keep 5.10's review slides quick: they are review, tied to today's story."
    ],
    "could": [
      "Point students who want more depth to the eBook chapters for Topics 5.8, 5.9 and 5.10.",
      "Send early finishers to the Evidence Lab (Module 07), BeSurreal (Module 04) or BeInTheRoom (Module 09).",
      "For a class that is ahead: which answer in section IV to VI changed working families' lives most by 1900, and why?"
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
        "title": "A new ladder",
        "kc": "KC-5.1.VI.A",
        "points": [
          "1750: landed families on top, by birth",
          "Middle class: rank from money and education; vote 1832",
          "Working class: depends on wages; employer owns the mill",
          "Kept going: Salisbury, a marquess, PM in 1900"
        ]
      },
      {
        "label": "II",
        "title": "Work and home, split by class",
        "kc": "KC-5.1.VI.B",
        "points": [
          "Working-class women and often children earn wages",
          "1833 mill survey: women and girls a majority in most kinds of mill",
          "Japan 1900: about 62 percent of private-factory workers women",
          "Middle-class wife at home: Beeton, 1861",
          "Kept going: women paid less, fewer rights"
        ]
      },
      {
        "label": "III",
        "title": "Cities that could not keep up",
        "kc": "KC-5.1.VI.C",
        "points": [
          "Manchester: about 23,000 (1773) to 300,000+ (1851)",
          "Six challenges, all the CED's",
          "Cholera: about 53,000 deaths, 1848 to 1849",
          "Life expectancy in 1840s Manchester: about 25 to 28",
          "New York: Riis, 1890",
          "Engels and the directory: one city, two pictures"
        ],
        "skill": "You model 2.B on Engels and the Whellan directory, the CED's own 5.8 activity. Students do it in the Skill Builder."
      },
      {
        "label": "IV",
        "title": "Workers organize, thinkers imagine",
        "kc": "KC-5.1.V.A",
        "points": [
          "Combination Acts 1799, 1800; repeal 1824",
          "TUC 1868; legal standing 1871; ten hours 1847",
          "Chartists from 1838; SPD 1875 and 1890; Labour 1900 and 1906",
          "Socialism; the Manifesto, 1848; communism",
          "No lasting Marxist revolution by 1900"
        ]
      },
      {
        "label": "V",
        "title": "Reformers and governments",
        "kc": "KC-5.1.V.D",
        "points": [
          "Political: Reform Acts 1867, 1884",
          "Social: Factory Act 1833; Mines Act 1842",
          "Educational: 1870; attendance 1880",
          "Urban: sewers after the Great Stink, 1858",
          "Bismarck: ban 1878, insurance 1883 to 1889"
        ]
      },
      {
        "label": "VI",
        "title": "Old empires modernize",
        "kc": "KC-5.1.V.B",
        "points": [
          "Pressure from the industrial powers",
          "Ottoman Tanzimat 1839; constitution 1876; parliament shut 1878",
          "Qing Self-Strengthening: Jiangnan 1865, Fuzhou 1866",
          "Resistance: Woren 1867; Cixi 1898"
        ]
      },
      {
        "label": "VII",
        "title": "How much changed?",
        "kc": "Unit 5: Learning Objective K",
        "points": [
          "Measure: how big, how far, what kept going",
          "Living standards: slow, then faster after 1860",
          "Migration filled the cities",
          "The other revolution: ideas, nation-states, nationalism",
          "Where they met: Chartists, Bismarck's new empire",
          "Three ways evidence connects (6.C)"
        ],
        "skill": "You model 6.C on three relationships from earlier topics. Students use it in Checkpoint 2, step 5."
      }
    ],
    "wrap": {
      "title": "Put it together",
      "columns": [
        "What industry changed",
        "Who answered, and how",
        "What kept going"
      ],
      "rows": [
        {
          "label": "The ladder",
          "cells": [
            "Middle class, working class",
            "Unions, parties; more men vote",
            "Landed families on top; no votes for women"
          ]
        },
        {
          "label": "Work and home",
          "cells": [
            "Work left home, split by class",
            "Ten-hour law; Factory and Mines Acts; schools",
            "Women paid less, with fewer rights"
          ]
        },
        {
          "label": "Cities",
          "cells": [
            "Smoke, crowding, disease, crime",
            "New sewers, after 1858",
            "Many still poor in 1900"
          ]
        },
        {
          "label": "Old empires",
          "cells": [
            "Industrial powers grow stronger",
            "Tanzimat; Self-Strengthening",
            "Reform resisted from inside"
          ]
        }
      ]
    },
    "vocabulary": [
      {
        "term": "Middle Class",
        "def": "Factory owners, merchants, bankers and professionals, whose rank came from money and education."
      },
      {
        "term": "Working Class",
        "def": "People who depended mainly on wages, in mills and mines that others owned."
      },
      {
        "term": "Urbanization",
        "def": "The growth of towns and cities as people move into them."
      },
      {
        "term": "Labor Union",
        "def": "A group of workers who bargain with their employer together and can strike."
      },
      {
        "term": "Socialism",
        "def": "The idea that land and factories should be owned and run in common, for everyone."
      },
      {
        "term": "Communism",
        "def": "Marx's end point: workers overthrow the owners and build a society with no classes."
      },
      {
        "term": "Reform",
        "def": "A change to a law or a system to fix a problem, without overthrowing it."
      },
      {
        "term": "Tanzimat",
        "def": "The Ottoman government's reforms from 1839 (\"reorganization\")."
      },
      {
        "term": "Self-Strengthening",
        "def": "Qing officials' program from the 1860s to build arsenals, ships and schools."
      },
      {
        "term": "Continuity",
        "def": "Something that kept going while other things changed."
      }
    ],
    "watch": [
      {
        "myth": "\"Middle-class women did not work.\"",
        "fix": "They ran households and servants, and the CED says \"increasingly limited\": an ideal that grew, which many lives did not fit. But do not swing to \"nothing changed\": paid work moved out of the middle-class home."
      },
      {
        "myth": "\"Industry ended the aristocracy.\"",
        "fix": "Landed families kept land, titles and power; Salisbury, a marquess, was prime minister in 1900. But do not swing to \"nothing changed\": a middle class rose and won the vote in 1832."
      },
      {
        "myth": "\"After 1824, unions could do as they liked.\"",
        "fix": "An 1825 law limited them, and legal standing came in 1871. But do not swing to \"unions stayed a crime\": they grew into the TUC (1868)."
      },
      {
        "myth": "\"Marx's revolution came in the 1800s.\"",
        "fix": "No such revolution won lasting power in an industrial country by 1900. But do not swing to \"Marx changed nothing before 1900\": his ideas shaped workers' parties."
      },
      {
        "myth": "\"China and the Ottoman Empire refused to change.\"",
        "fix": "Both governments built arsenals, factories and schools; the resistance came from inside. But do not swing to \"the reforms simply worked\": the parliament was shut in 1878 and the 1898 reforms stopped."
      }
    ]
  },
  "flow": [
    {
      "id": "preflight",
      "label": "New classes. Crowded cities. Calls for change. A new ladder,",
      "minutes": 1,
      "slide": 1,
      "range": "Before class",
      "teacher": "Two topics, one story: what industry changed (5.9), who answered (5.8)",
      "students": "What is the one sentence I want every student to leave with?"
    },
    {
      "id": "beready",
      "label": "Pull it back from memory.",
      "minutes": 3,
      "slide": 2,
      "range": "0-3",
      "teacher": "No notes; fast answers, no reteaching",
      "students": "If living standards rose only for some, who do you think was left out?"
    },
    {
      "id": "question",
      "label": "How did industry change life for working families, and how d",
      "minutes": 1,
      "slide": 3,
      "range": "3-4",
      "teacher": "Reconstruction, not a source: AI generated",
      "students": "Predict: what was life like for the families in this picture, and who would try to change it?"
    },
    {
      "id": "roadmap",
      "label": "Where we are going today.",
      "minutes": 1,
      "slide": 4,
      "range": "4-5",
      "teacher": "Two topics, one road, one judgment",
      "students": "Which do you expect changed more for a working family: the work, or the city?"
    },
    {
      "id": "first10",
      "label": "Read, and keep three columns.",
      "minutes": 16,
      "slide": 5,
      "range": "5-21",
      "teacher": "Read in class; it is longer than one topic's",
      "students": "Which answer surprised you most?"
    },
    {
      "id": "ladder",
      "label": "The ladder was there before the factories.",
      "minutes": 1,
      "slide": 6,
      "range": "21-22",
      "teacher": "Social hierarchy = a ladder of rank",
      "students": "In 1750, how did a family get to the top of the ladder?"
    },
    {
      "id": "classes",
      "label": "Two classes grew with industry.",
      "minutes": 2,
      "slide": 7,
      "range": "22-24",
      "teacher": "Middle class: owners to clerks",
      "students": "What could a clerk have that a mill worker could not?"
    },
    {
      "id": "top",
      "label": "New money rose. Old families stayed on top.",
      "minutes": 1,
      "slide": 8,
      "range": "24-25",
      "teacher": "Changed: middle class rich and voting",
      "students": "Did industry destroy the old top of society?"
    },
    {
      "id": "earners",
      "label": "Working-class families needed every wage.",
      "minutes": 2,
      "slide": 9,
      "range": "25-27",
      "teacher": "Women always worked; now for wages, outside home",
      "students": "Why did a working-class girl of twelve earn wages?"
    },
    {
      "id": "beeton",
      "label": "The middle-class wife, in a best-seller of 1861.",
      "minutes": 1,
      "slide": 10,
      "range": "27-28",
      "teacher": "Beeton, 1861: guide for middle-class wives",
      "students": "Who gives the orders in this house, and who follows them?"
    },
    {
      "id": "growth",
      "label": "Manchester grew faster than anyone could build.",
      "minutes": 1,
      "slide": 11,
      "range": "28-29",
      "teacher": "Manchester: about 23,000 in 1773",
      "students": "Why does the speed of growth matter more than the size?"
    },
    {
      "id": "challenges",
      "label": "Six challenges, all made worse by growth too fast.",
      "minutes": 2,
      "slide": 12,
      "range": "29-31",
      "teacher": "All six are the CED's list",
      "students": "Which two challenges feed each other most?"
    },
    {
      "id": "health",
      "label": "What crowded cities did to health and life.",
      "minutes": 1,
      "slide": 13,
      "range": "31-32",
      "teacher": "Cholera arrives 1831",
      "students": "If the average was 25, did most Manchester adults die at 25?"
    },
    {
      "id": "newyork",
      "label": "The same story in New York.",
      "minutes": 1,
      "slide": 14,
      "range": "32-33",
      "teacher": "Manhattan: 515,000 (1850) to 1.4 million (1890)",
      "students": "What does this room have in common with a Manchester cellar of the 1840s?"
    },
    {
      "id": "pressure",
      "label": "One city, two pictures.",
      "minutes": 2,
      "slide": 15,
      "range": "33-35",
      "teacher": "CED sample activity: Engels and the directory",
      "students": "What would you need to know about each writer before you trusted it?"
    },
    {
      "id": "crime",
      "label": "From a crime to a legal standing.",
      "minutes": 1,
      "slide": 16,
      "range": "35-36",
      "teacher": "Organized for conditions, hours, wages",
      "students": "Which date was a turning point, and what was it a turning point from?"
    },
    {
      "id": "parties",
      "label": "Unions and parties spread.",
      "minutes": 1,
      "slide": 17,
      "range": "36-37",
      "teacher": "Parties \"promoting alternative visions of society\"",
      "students": "Why would a government ban a party that was winning votes?"
    },
    {
      "id": "manifesto",
      "label": "Marx and Engels, 1848.",
      "minutes": 1,
      "slide": 18,
      "range": "37-38",
      "teacher": "Discontent with power structures encouraged new ideologies",
      "students": "Why does this source start with all of history, not with factories?"
    },
    {
      "id": "socialism",
      "label": "Socialism and communism.",
      "minutes": 1,
      "slide": 19,
      "range": "38-39",
      "teacher": "Owen: New Lanark, shorter hours, a school",
      "students": "What did socialists and Marx agree on, and where did they part?"
    },
    {
      "id": "reforms",
      "label": "Fixing the worst of it.",
      "minutes": 2,
      "slide": 20,
      "range": "39-41",
      "teacher": "Governments, organizations, individuals; four kinds of reform",
      "students": "Name a reform pushed by an organization, not a government."
    },
    {
      "id": "bismarck",
      "label": "Ban the meetings, then insure the workers.",
      "minutes": 1,
      "slide": 21,
      "range": "41-42",
      "teacher": "Sickness 1883, accident 1884, old age 1889",
      "students": "Was the insurance a win for workers or for Bismarck?"
    },
    {
      "id": "ottoman",
      "label": "Reform, and the people who fought it.",
      "minutes": 2,
      "slide": 22,
      "range": "42-44",
      "teacher": "Selim III's New Order; overthrown May 1807",
      "students": "Who resisted, and what were they protecting?"
    },
    {
      "id": "qing",
      "label": "Self-Strengthening, and its limits.",
      "minutes": 1,
      "slide": 23,
      "range": "44-45",
      "teacher": "Aim: Chinese essence, technology from abroad",
      "students": "Why might borrowing machines but not ideas have limits?"
    },
    {
      "id": "goods",
      "label": "Cheaper goods, more of them, for some.",
      "minutes": 1,
      "slide": 24,
      "range": "45-46",
      "teacher": "More available, affordable, varied (KC-5.1)",
      "students": "Who gained most from cheaper goods, and when?"
    },
    {
      "id": "trade",
      "label": "More trade, more migration.",
      "minutes": 1,
      "slide": 25,
      "range": "46-47",
      "teacher": "Wheat gap: 57.6% (1870) to 15.6% (1913)",
      "students": "What does the wheat price gap closing tell you about how the world changed?"
    },
    {
      "id": "ideas",
      "label": "A revolution in ideas: by what right?",
      "minutes": 1,
      "slide": 26,
      "range": "47-48",
      "teacher": "Retrieval from 5.1, not reteaching",
      "students": "Which of these four ideas would a king who ruled by God's will find most dangerous?"
    },
    {
      "id": "order",
      "label": "The ideas came first.",
      "minutes": 1,
      "slide": 27,
      "range": "48-49",
      "teacher": "KC-5.3.I: ideas \"often preceded\" revolutions",
      "students": "Can industry be the cause of the French Revolution? Use the dates."
    },
    {
      "id": "nations",
      "label": "Revolutions built new nation-states.",
      "minutes": 1,
      "slide": 28,
      "range": "49-50",
      "teacher": "KC-5.3: revolution leads to new nation-states",
      "students": "What was new about these states compared with a kingdom in 1750?"
    },
    {
      "id": "nationalism",
      "label": "Nationalism redrew the map, and met industry.",
      "minutes": 1,
      "slide": 29,
      "range": "50-51",
      "teacher": "KC-5.3.II.i: nationalism a major force",
      "students": "Where in the unit did the political revolution and the industrial one meet?"
    },
    {
      "id": "relate",
      "label": "Three ways evidence connects.",
      "minutes": 1,
      "slide": 30,
      "range": "51-52",
      "teacher": "Skill 6.C: relationships, not lists",
      "students": "Which relationship is most useful for saying how much changed?"
    },
    {
      "id": "retell",
      "label": "A new ladder, still a ladder.",
      "minutes": 3,
      "slide": 31,
      "range": "52-55",
      "teacher": "Redraw it from memory: four rows, three columns",
      "students": "Which row changed working families' lives the most, and why?"
    },
    {
      "id": "synthesis",
      "label": "Say it in one sentence: society.",
      "minutes": 1,
      "slide": 32,
      "range": "55-56",
      "teacher": "Objective J, answered in one sentence",
      "students": "Which part of the sentence is a continuity?"
    },
    {
      "id": "synthesis2",
      "label": "Say it in one sentence: calls for change.",
      "minutes": 1,
      "slide": 33,
      "range": "56-57",
      "teacher": "Objective I, answered in one sentence",
      "students": "Which part of your sentence is a cause, and which an effect?"
    },
    {
      "id": "worktime",
      "label": "Now you judge it.",
      "minutes": 32,
      "slide": 34,
      "range": "57-89",
      "teacher": "All four required today, in order",
      "students": "Which change and which response will you use in Checkpoint 2?"
    },
    {
      "id": "close",
      "label": "New classes. Crowded cities. Calls for change. A new ladder,",
      "minutes": 1,
      "slide": 35,
      "range": "89-90",
      "teacher": "Real photograph: Kennington Common, 1848",
      "students": "Say today in one sentence, with one example from each topic."
    }
  ],
  "quickLaunch": [
    {
      "label": "Student Lesson, Topics 5.8 and 5.9, with 5.10",
      "url": "../unit-5/lesson-5-89-industrial-society-and-calls-for-change.html"
    },
    {
      "label": "First & 10",
      "url": "../unit-5/first-and-10-topic-5-89-industrial-society-and-calls-for-change-capture.html"
    },
    {
      "label": "Day 3 plan (Green and Silver)",
      "url": "day-plans.html"
    }
  ],
  "projection": {
    "storageKey": "behistorical-topic-5-89-slide",
    "title": "Topics 5.8 and 5.9, with 5.10 Presentation",
    "file": "present-topic-5-89.html"
  },
  "slides": [
    {
      "phase": "preflight",
      "kind": "question",
      "eyebrow": "Teacher Preflight",
      "title": "New classes. Crowded cities. Calls for change. A new ladder, still a ladder.",
      "subtitle": "Topics 5.8 and 5.9, closing with 5.10. Continuity and Change, with Causation and Sourcing and Situation 2.B. How much did industrialization change life for working families, and how did people answer it?",
      "notes": {
        "minutes": 1,
        "keys": [
          "Two topics, one story: what industry changed (5.9), who answered (5.8)",
          "Closes on 5.10: how much changed?",
          "Objectives I, J and K; seven Key Concepts, plus 5.10's review",
          "Ottoman and Qing are required, not optional",
          "Checkpoint 2 needs a 5.9 change and a 5.8 response",
          "Myths: outline Watch for list"
        ],
        "land": [
          "CED pp. 107 to 110 (scripts/lib/ced-source/unit-5.js). Topic 5.8, learning objective I: explain the causes and effects of calls for changes in industrial societies from 1750 to 1900; Key Concepts KC-5.1.V.D (reforms), KC-5.1.V.A (unions, movements and parties), KC-5.3.IV.A.ii (Marx, socialism and communism) and KC-5.1.V.B (Ottoman and Qing reform, and resistance); reasoning process Causation; skill 2.B. Topic 5.9, learning objective J: explain how industrialization caused change in existing social hierarchies and standards of living; KC-5.1.VI.A (new classes), KC-5.1.VI.B (women's work split by class) and KC-5.1.VI.C (rapid urbanization); reasoning process Continuity and Change; skill 4.B. Topic 5.10, learning objective K: explain the extent to which industrialization brought change from 1750 to 1900; its review Key Concepts (KC-5.1, KC-5.1.IV, KC-5.3, KC-5.3.I.A, KC-5.3.I, KC-5.3.II.i); Continuity and Change; skill 6.C.",
          "The story runs as change and answer: industry rebuilt the ladder, split women's lives by class and packed the cities (5.9, sections I to III); workers, thinkers, reformers and governments answered (5.8, sections IV to VI); then the class weighs how much changed (5.10, section VII). Story: docs/TOPIC-5-89-STORY-DRAFT.md.",
          "KC-5.1.V.B is the 5.8 Key Concept most easily squeezed by a long story about Britain: section VI carries it on two slides. KC-5.1.VI.B is quoted on its slide exactly as the CED prints it.",
          "Cut for time and kept on the original decks: Tolpuddle, the Charter slide, the Ottoman and Qing comparison, the \"by 1900\" New York slide, Wallace, and 5.10's starting-line and reach slides.",
          "Checkpoint 2 declares Continuity and Change and cannot be answered from one topic: a change in working families' daily lives (5.9), a response to it (5.8), a continuity, and a judgment of how much changed. Checkpoint 1 assesses KC-5.1.VI.A, KC-5.1.VI.B, KC-5.3.IV.A.ii and KC-5.1.V.B; Checkpoint 2 assesses KC-5.1.VI.C, KC-5.1.V.A, KC-5.1.V.D and objective K."
        ],
        "ask": "What is the one sentence I want every student to leave with?",
        "listenFor": "Industry rebuilt the ladder and packed the cities; workers, thinkers, reformers and governments answered; life changed greatly for working families, but the ladder was still a ladder.",
        "avoid": "Avoid two lectures in a row, society and then reactions. Join them aloud: each problem in sections I to III has an answer in sections IV to VI. And avoid a verdict on the extent of change before Checkpoint 2: the deck gives the evidence and the frame, the students give the judgment."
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
            "label": "Topic 5.7",
            "text": "The College Board says living standards rose for whom?"
          },
          {
            "label": "Topic 5.3",
            "text": "Who worked the machines in the first textile mills?"
          },
          {
            "label": "Topic 5.5",
            "text": "What carried millions of Europeans across the oceans?"
          }
        ],
        "turn": "Industry made more goods, **for some**. Today: what did it do to the **people who made them**, and what did they **do about it**?"
      },
      "notes": {
        "minutes": 3,
        "keys": [
          "No notes; fast answers, no reteaching",
          "5.7: \"for some\"",
          "5.3: women and children, among others",
          "5.5: steamships and railroads",
          "Bridge: who made the goods, and what they did"
        ],
        "land": [
          "No notes. Take fast answers and do not reteach.",
          "Accept: \"for some,\" not for everyone (5.7, Day 2); women and children, along with men, worked in the first mills (5.3); steamships and railroads (5.5, Day 2).",
          "Prompt 1 sets up section VII (for whom did life improve?); prompt 2 sets up section II (women and children earning); prompt 3 sets up section III (the migrants who filled the cities)."
        ],
        "ask": "If living standards rose only for some, who do you think was left out?",
        "listenFor": "Workers in crowded cities; women and children in the mills. Return to it in sections II and III."
      }
    },
    {
      "phase": "question",
      "kind": "frame-subtitle",
      "eyebrow": "The Question",
      "title": "How did industry change life for working families, and how did people answer it?",
      "subtitle": "Topics 5.8 and 5.9, with 5.10, 1750 to 1900.",
      "notes": {
        "minutes": 1,
        "keys": [
          "Reconstruction, not a source: AI generated",
          "Whole families: men, women, children",
          "Before sunrise, all walking to the mills",
          "Predict, then return at the retelling slide"
        ],
        "land": [
          "The picture is an AI-generated historical reconstruction of a British mill town in the mid-1800s, not a photograph of a real place and not evidence. It sets up the day in one look.",
          "Look at who is walking: men, women and children, in the dark, in the cold, all in one direction. The mills are already lit. Sections I to III ask what industry did to these families' rank, work, homes and cities; sections IV to VI meet the people who tried to change it.",
          "A real picture of a mill town is coming: William Wyld's Manchester from Kersal Moor, 1852, on slide 11. Wyld shows the smoke from far away; this picture imagines the street under it."
        ],
        "ask": "Predict: what was life like for the families in this picture, and who would try to change it?",
        "listenFor": "Any reasoned guess; return to it at the retelling slide."
      }
    },
    {
      "phase": "roadmap",
      "kind": "road-map",
      "eyebrow": "Today's Road Map",
      "title": "Where we are going today.",
      "template": {
        "question": "How did industry change life for working families, how did people answer it, and how much changed?",
        "stops": [
          {
            "label": "I",
            "text": "A new ladder"
          },
          {
            "label": "II",
            "text": "Work and home, split by class"
          },
          {
            "label": "III",
            "text": "Cities that could not keep up"
          },
          {
            "label": "IV",
            "text": "Workers organize, thinkers imagine"
          },
          {
            "label": "V",
            "text": "Reformers and governments"
          },
          {
            "label": "VI",
            "text": "Old empires modernize"
          },
          {
            "label": "VII",
            "text": "How much changed?"
          },
          {
            "label": "✓",
            "text": "Put it together: change and answer",
            "key": true
          }
        ],
        "thenLabel": "Then",
        "then": "Skill Builder · Checkpoint 1 · Primary Source · Checkpoint 2"
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Two topics, one road, one judgment",
          "I to III: 5.9, what industry changed",
          "IV to VI: 5.8, who answered",
          "VII: 5.10, how much changed",
          "Same headers as your outline"
        ],
        "land": [
          "Read the seven headers aloud before the First & 10. Sections I to III are Topic 5.9 (KC-5.1.VI.A, KC-5.1.VI.B, KC-5.1.VI.C); IV to VI are Topic 5.8 (KC-5.1.V.A, KC-5.3.IV.A.ii, KC-5.1.V.D, KC-5.1.V.B); VII is 5.10's question, with its review Key Concepts.",
          "Say the hinge now: every change in sections I to III has an answer in sections IV to VI, and section VII asks how much all of it changed life."
        ],
        "ask": "Which do you expect changed more for a working family: the work, or the city?",
        "listenFor": "Any reasoned guess; return to it in section VII."
      }
    },
    {
      "phase": "first10",
      "kind": "action",
      "eyebrow": "Module 02 · First & 10",
      "title": "Read, and keep three columns.",
      "subtitle": "What industry changed, who answered and how, and what kept going.",
      "action": {
        "label": "Open First & 10",
        "url": "../unit-5/first-and-10-topic-5-89-industrial-society-and-calls-for-change-capture.html?v=pilot-2027-01"
      },
      "notes": {
        "minutes": 16,
        "keys": [
          "Read in class; it is longer than one topic's",
          "Three columns: changed, answered, kept going",
          "Q1 the ladder, Q2 a problem and a union, Q3 an old empire",
          "Confidence rating at the end"
        ],
        "land": [
          "Module 02. Students read \"Industrial Society and Calls for Change\" in class and answer its three questions: one change and one continuity in the ladder of rank (Continuity and Change); one city problem and one way workers organized (Causation); what pushed the Ottoman or Qing government to modernize, and who resisted (Causation).",
          "It covers two topics and 5.10's question, so it takes longer than a single topic's reading. Protect the time: the lecture deepens it and does not repeat it."
        ],
        "ask": "Which answer surprised you most?",
        "listenFor": "The old landed families staying on top; Bismarck reforming to beat the socialists; the Ottoman parliament shut down."
      }
    },
    {
      "phase": "ladder",
      "kind": "period-window",
      "eyebrow": "I · A New Ladder · Before, 1750",
      "kc": "Unit 5: Learning Objective J",
      "title": "The ladder was there before the factories.",
      "footer": "The College Board's question is about change to existing social hierarchies.",
      "template": {
        "periods": [
          {
            "label": "Before",
            "when": "1750",
            "text": "Most people live in the countryside. Landed families are on top, by birth.",
            "note": "Families work together, on the farm or at home."
          },
          {
            "label": "Turning point",
            "when": "1750 to 1850",
            "text": "Factories, mines and towns pull people into wage work.",
            "note": "Work moves out of the home (Topic 5.3)."
          },
          {
            "label": "After",
            "when": "1900",
            "text": "New rungs on the ladder, and people moved up and down it.",
            "note": "Still a ladder: rank did not disappear."
          }
        ]
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Social hierarchy = a ladder of rank",
          "1750: most people in the countryside",
          "Top: landed families, by inheritance",
          "Families worked together at home",
          "Industry rebuilt the ladder, did not end it"
        ],
        "land": [
          "A social hierarchy is a ladder of rank: who is on top and who is below. The objective's word \"existing\" is the continuity: there was a ladder before industry.",
          "In 1750 most people in Britain, as almost everywhere, lived in the countryside (the 1851 census was the first to find a majority in towns). At the top were landowning families, the aristocracy and gentry, whose wealth and rank came from land they inherited. Below them were farmers, craftsmen and laborers.",
          "Most families worked together: women spun thread and children helped on the farm or at home. Topic 5.3 showed spinning moving into the factory."
        ],
        "ask": "In 1750, how did a family get to the top of the ladder?",
        "listenFor": "Mostly by being born into it: land and titles were inherited.",
        "ap": "Continuity and Change starts with what was already true."
      }
    },
    {
      "phase": "classes",
      "kind": "split-mirror",
      "eyebrow": "I · A New Ladder · Two New Classes",
      "kc": "KC-5.1.VI.A",
      "title": "Two classes grew with industry.",
      "footer": "Both grew with industry. One rose by money and education; the other lived on wages.",
      "template": {
        "left": {
          "name": "Middle class"
        },
        "right": {
          "name": "Industrial working class"
        },
        "rows": [
          {
            "label": "Who",
            "left": "Factory owners, merchants, bankers, doctors, lawyers, managers, clerks",
            "right": "Mill, mine, dock and workshop workers"
          },
          {
            "label": "Their place came from",
            "left": "Money they made, education they paid for",
            "right": "The wages an employer paid them"
          },
          {
            "label": "A gain",
            "left": "Most middle-class men in towns win the vote, 1832",
            "right": "Unions and parties (section IV)"
          }
        ]
      },
      "notes": {
        "minutes": 2,
        "keys": [
          "Middle class: owners to clerks",
          "Rank from money and education, not birth",
          "Working class: depends on wages; employer owns the mill",
          "Hours set by the employer",
          "1832: most middle-class men in towns vote"
        ],
        "land": [
          "KC-5.1.VI.A names two new classes. The middle class: factory owners, merchants and bankers, and the people who ran things for them, from engineers, doctors and lawyers to managers and clerks. Their place came from money they made and the education they paid for, not from land or titles.",
          "The industrial working class: people who depended mainly on the wages they earned in mills, mines, docks and workshops, at the hours the employer set. Do not say they owned \"no tools\": the mills and machines were the employer's, but some skilled workers owned the tools they brought to work (the Science Museum Group keeps the stamped tool chest of a Manchester railway carpenter, John Henry Hacking, 1880 to 1895).",
          "The Reform Act of 1832 gave the vote, in the boroughs, to men occupying property worth £10 a year: in the National Archives' words, \"in effect most middle-class men gained the vote and some skilled craftsmen.\" Women were excluded by the act's own wording, and most working men stayed out until 1867 and 1884 (section V's Reform Acts).",
          "The working class's own gains (unions, the Charter, parties) come in section IV: name them here, teach them there."
        ],
        "ask": "What could a clerk have that a mill worker could not?",
        "listenFor": "Education, a salary, often the vote after 1832, hours not set by a machine.",
        "ap": "A change: new rungs on the ladder, defined by money and wages rather than land."
      }
    },
    {
      "phase": "top",
      "kind": "continuity-change",
      "eyebrow": "I · A New Ladder · What Kept Going",
      "kc": "KC-5.1.VI.A",
      "title": "New money rose. Old families stayed on top.",
      "footer": "The ladder had new rungs. It was still a ladder.",
      "template": {
        "date": "1750 to 1900",
        "before": {
          "tag": "Before",
          "items": [
            "Landed families (nobles and gentry) rule, by birth",
            "Wealth mostly comes from land"
          ]
        },
        "after": {
          "tag": "Changed",
          "items": [
            "A middle class grows rich from business and professions",
            "Most middle-class men in towns win the vote, 1832"
          ]
        },
        "continued": {
          "tag": "Kept going",
          "items": [
            "Landed families keep land, titles and power",
            "Prime minister in 1900: Lord Salisbury, a marquess (a high noble)",
            "Some new money buys estates, marries into landed families"
          ]
        }
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Changed: middle class rich and voting",
          "Kept going: landed families keep power",
          "Salisbury, a marquess, PM 1895 to 1902",
          "Some new money bought into land: debated",
          "A continuity students can use in Checkpoint 2"
        ],
        "land": [
          "The change: a middle class grew rich from business and the professions, and from 1832 most of its men in the towns could vote.",
          "The continuity: the landed families kept their land, their titles and much of their power. Robert Gascoyne-Cecil, the 3rd Marquess of Salisbury, was prime minister from 1895 to 1902, so in 1900. Historians of the landed class (Cannadine; F. M. L. Thompson) describe it as still dominant in wealth and politics until the 1880s.",
          "Some rich middle-class families bought country estates and married into landed families, and they climbed the old ladder rather than breaking it. How many did so is debated: Lawrence and Jeanne Stone (An Open Elite?, 1984) found few newcomers entering the landed elite, and W. D. Rubinstein argues most business fortunes stayed out of land, while F. M. L. Thompson shows some did not. Say \"some,\" never \"most.\"",
          "This is the first row of the retelling table: who was on top, what changed, what kept going."
        ],
        "ask": "Did industry destroy the old top of society?",
        "listenFor": "No: it added a rich middle class beside the landed families, who kept much of their power.",
        "ap": "Continuity and Change: say both halves, and which was bigger for whom."
      }
    },
    {
      "phase": "earners",
      "kind": "story-scene",
      "eyebrow": "II · Work and Home · Working-Class Families",
      "kc": "KC-5.1.VI.B",
      "title": "Working-class families needed every wage.",
      "footer": "The College Board's words: they earned \"to supplement their families' income.\"",
      "template": {
        "caption": "Sewing for pay at home, New York, about 1890",
        "steps": [
          {
            "label": "Always",
            "text": "Women and children had always worked, at home and on the farm."
          },
          {
            "label": "The need",
            "key": true,
            "text": "One wage rarely paid the rent, so women and children **earned**."
          },
          {
            "label": "Where",
            "text": "Textile mills, **domestic service**, sewing at home."
          },
          {
            "label": "Pay",
            "text": "Usually less than men, mostly in lower-paid jobs."
          },
          {
            "label": "Japan, 1900",
            "text": "About 62 percent of private factory workers were women."
          }
        ]
      },
      "notes": {
        "minutes": 2,
        "keys": [
          "Women always worked; now for wages, outside home",
          "The reason: the family needed the money",
          "Mills, domestic service, piecework at home",
          "Women paid less, mostly different jobs",
          "Japan 1900: about 62 percent women",
          "Picture: Riis, New York, about 1890"
        ],
        "land": [
          "KC-5.1.VI.B, first half: women and often children in working class families typically held wage-earning jobs to supplement their families' income. The cause is in the sentence: the family needed the money.",
          "Britain: an 1833 survey of factories, almost all textile mills (Mitchell's, reported 1834), found females were 57 percent of the workers: a majority in cotton (58 percent), flax (67) and silk (78), but not in wool (41) (Burnette, EH.net). Domestic service was the largest single job for women; the 1851 figures suggest about 40 percent of women with a recorded occupation were in it.",
          "Pay: women were usually paid less than men. Some historians (Burnette) find that much of the gap came from being given different, lower-paid jobs; others (Humphries) put more weight on custom and unequal pay for the same job. The debate is live, so do not say \"half pay for the same work.\"",
          "Japan: Tsurumi (Factory Girls, 1990): in 1900 women were 62 percent of the labor force in private factories, most of them young women in textile mills. Industry spread the pattern; Meiji policy itself is 5.6's.",
          "The picture: Jacob Riis, \"Sewing pants for the trade in a Gotham Court 'flat',\" New York, about 1890 (Library of Congress). A woman and two girls sewing piecework at home: paid by the piece, inside a tenement. Riis posed and chose his scenes."
        ],
        "ask": "Why did a working-class girl of twelve earn wages?",
        "listenFor": "Because her family could not pay rent and buy food on one wage.",
        "ap": "Change and continuity in one sentence: they kept working (continuity), but for wages, outside the family, at an employer's hours (change)."
      }
    },
    {
      "phase": "beeton",
      "kind": "story-scene",
      "eyebrow": "II · Work and Home · The Middle-Class Wife",
      "kc": "KC-5.1.VI.B",
      "title": "The middle-class wife, in a best-seller of 1861.",
      "subtitle": "Isabella Beeton, The Book of Household Management",
      "footer": "Her \"domestics\" were servants: most of them working-class women.",
      "template": {
        "caption": "One house, two classes",
        "steps": [
          {
            "label": "A leader",
            "text": "\"As with **the commander of an army**, ..."
          },
          {
            "label": "The wife",
            "text": "so is it with **the mistress of a house**. ..."
          },
          {
            "label": "The servants",
            "text": "so will **her domestics** follow in her path.\""
          },
          {
            "label": "Notice",
            "key": true,
            "text": "Who gives the orders in this house, and who follows them?"
          }
        ]
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Beeton, 1861: guide for middle-class wives",
          "The home as her command, not idleness",
          "Her \"domestics\" = servants, working-class women",
          "One class's home ran on another's wages",
          "Separate spheres: an ideal that grew",
          "AI picture: mother upstairs, servant at the basement steps"
        ],
        "land": [
          "Isabella Beeton, The Book of Household Management (London: S. O. Beeton, 1861; first published in monthly parts, 1859 to 1861), chapter I, paragraph 1, word for word: \"As with the commander of an army, or the leader of any enterprise, so is it with the mistress of a house.\" The slide shortens it with an ellipsis. It was written for the wives of middle-class households.",
          "KC-5.1.VI.B, second half: middle-class women, whose families did not have the same economic demands, were increasingly limited to roles in the household or roles focused on child development. Beeton shows the ideal: the home as the wife's command.",
          "Running such a house was real work. Do not let students conclude that middle-class women did nothing, or that every middle-class family lived on one income: not all could afford the ideal, and women ran many Victorian businesses (census-based estimates put them at about 27 to 30 percent of business owners in England and Wales, 1851 to 1911, though that counts women of every class).",
          "Her \"domestics\" were servants, most of them working-class women: the two halves of the Key Concept meet in one house.",
          "Historians call the idea \"separate spheres\" (Davidoff and Hall, Family Fortunes, 1987). Others (Vickery, 1993) warn that many women's lives never fit it; the CED's word \"increasingly\" makes the same point.",
          "The picture is an AI-generated reconstruction, not a real house and not evidence; the evidence on this slide is Beeton's own words. Use it to find the two classes in one house: the mother with her daughters upstairs, the husband at the front door, and the servant with a bucket at the steps down to the basement. The house is grand: many middle-class families lived in smaller ones, with one servant."
        ],
        "ask": "Who gives the orders in this house, and who follows them?",
        "listenFor": "The mistress gives orders; servants, working-class women, follow them.",
        "ap": "A source for an ideal, not proof of how every family lived."
      }
    },
    {
      "phase": "growth",
      "kind": "story-scene",
      "eyebrow": "III · Crowded Cities · How Fast",
      "kc": "KC-5.1.VI.C",
      "title": "Manchester grew faster than anyone could build.",
      "footer": "The College Board's word is \"rapid.\" Speed and size outran the town.",
      "template": {
        "caption": "Manchester from Kersal Moor, 1852",
        "steps": [
          {
            "label": "1773",
            "text": "About **23,000** people, in a local count."
          },
          {
            "label": "1801",
            "text": "About **70,000**, at the first national census."
          },
          {
            "label": "1851",
            "key": true,
            "text": "More than **300,000**, counting the larger borough."
          },
          {
            "label": "1851",
            "text": "For the first time, more than half the people of England and Wales live in towns."
          }
        ]
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Manchester: about 23,000 in 1773",
          "About 70,000 at the 1801 census",
          "More than 300,000 by 1851",
          "1851: towns pass half the population",
          "The problem is speed: \"rapid\" urbanization"
        ],
        "land": [
          "Manchester: about 23,000 people in a local count of 1773 to 1774 (the physician Thomas Percival's count, with the historian John Whitaker); about 70,000 in the township at the first national census in 1801 (Manchester City Council's table: 70,409); more than 300,000 by 1851 (counting the borough; the township alone was under 200,000). The figures depend on the boundary, so the deck says \"about\" and \"more than.\"",
          "The 1851 census was the first to record more than half the people of England and Wales living in towns (Davenport, Economic History Review 2020: \"by 1851 over half the population lived in settlements of 2,500 or more\"). It was a narrow majority.",
          "The CED's word is \"rapid.\" Growth this fast outran every system a town had.",
          "The picture is a real watercolor: William Wyld, Manchester from Kersal Moor, signed and dated 1852, a year after the census (Royal Collection; verified for 5.9). Two women and their goats on the hill; beyond the river, Manchester's spires and chimneys under smoke. The painter chose a distant, golden view: it shows the new town, not the lives under the smoke."
        ],
        "ask": "Why does the speed of growth matter more than the size?",
        "listenFor": "Nobody could build houses, sewers and water pipes as fast as people arrived.",
        "ap": "Contextualization starts here: every challenge on the next slide sits inside this growth."
      }
    },
    {
      "phase": "challenges",
      "kind": "scene-case",
      "eyebrow": "III · Crowded Cities · Six Challenges",
      "kc": "KC-5.1.VI.C",
      "title": "Six challenges, all made worse by growth too fast.",
      "footer": "The College Board names all six. \"At times\": not every town, not every year.",
      "template": {
        "steps": [
          {
            "label": "What made them worse",
            "key": true,
            "text": "**Rapid urbanization** outran the cities' homes, pipes and police."
          },
          {
            "label": "The environment",
            "text": "**Pollution** and **insufficient infrastructure**: smoke in the air, waste in the water."
          },
          {
            "label": "Homes and money",
            "text": "**Poverty** and **housing shortages**: wages that barely paid the rent."
          },
          {
            "label": "Health and safety",
            "text": "**Public health crises** and **increased crime**: disease and disorder in crowded streets."
          }
        ]
      },
      "notes": {
        "minutes": 2,
        "keys": [
          "All six are the CED's list",
          "Pollution: coal smoke, rivers of waste",
          "Infrastructure: no sewers, water, rubbish collection",
          "Housing: families in one room or cellar",
          "Crime charges rose until the late 1840s (peaks 1842, 1848)",
          "More police also meant more charges",
          "AI picture: one pump, a long line, smoke behind"
        ],
        "land": [
          "KC-5.1.VI.C lists six: pollution, poverty, increased crime, public health crises, housing shortages, and insufficient infrastructure to accommodate urban growth. The three groups are a teaching sort, not the CED's.",
          "Pollution: coal smoke over the towns and waste in the rivers (Engels on the Irk, 1845, at the end of this section). Infrastructure: new streets with no sewers, clean water or rubbish collection. Housing: whole families in one room or a damp cellar.",
          "Crime, with care: the number of people charged with serious crimes in England and Wales rose to peaks in 1842 and 1848 and then fell (Gatrell and Hadden, 1972). Historians warn these numbers measure prosecutions, which grew as towns set up police forces (the Digital Panopticon). Never say \"crime exploded.\"",
          "\"At times\" is the CED's qualifier: not every town, not every year.",
          "The picture is an AI-generated reconstruction, not a real street and not evidence. Shared pumps were real: the National Archives' lesson on Victorian industrial towns describes a pump and privy in the street that probably served at least twenty houses, with waste soaking into the wells. Have students find what the picture can show (smoke, crowding, one pump for a whole street) and what it cannot (disease in the water, crime). The next slide has the real evidence: John Snow's map of deaths around one pump."
        ],
        "ask": "Which two challenges feed each other most?",
        "listenFor": "Housing shortages and public health: crowded rooms with no clean water spread disease. Or poverty and housing.",
        "ap": "Name the cause of all six: the speed of growth."
      }
    },
    {
      "phase": "health",
      "kind": "story-scene",
      "eyebrow": "III · Crowded Cities · Health and Life",
      "kc": "KC-5.1.VI.C",
      "title": "What crowded cities did to health and life.",
      "footer": "Low averages are pulled down by the many babies who died. Adults lived much longer.",
      "template": {
        "caption": "Deaths around one pump, London, 1854",
        "steps": [
          {
            "label": "1831",
            "text": "Cholera, spread by dirty water, reaches Britain."
          },
          {
            "label": "1840s",
            "key": true,
            "text": "A Manchester baby could expect about **25 to 28 years**; England and Wales, about 40 to 42."
          },
          {
            "label": "1848 to 1849",
            "text": "Cholera kills about 53,000 people in England and Wales."
          },
          {
            "label": "1854",
            "text": "John Snow maps London's deaths around **one water pump**."
          }
        ]
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Cholera arrives 1831",
          "About 53,000 dead, 1848 to 1849",
          "Snow 1854: deaths cluster at one pump",
          "Manchester 1840s: about 25 to 28 years",
          "Nation: about 40 to 42",
          "Low averages: babies who died, not adults"
        ],
        "land": [
          "Cholera reached Britain in 1831 (first cases at Sunderland). In 1848 and 1849 about 53,000 cholera deaths were registered in England and Wales (Science Museum; Proceedings of the Royal Society of Medicine, 1948).",
          "In 1854 the physician John Snow mapped cholera deaths around Broad Street, Soho, and traced them to one public water pump; the map here is from the Cholera Inquiry Committee's report of 1855 (Wellcome Collection, public domain). Each black bar is a death. Death counts for the outbreak vary by source (about 500 to 600 in ten days), so the deck gives none. Snow first argued that dirty water carried cholera in 1849; many doctors were not persuaded for years, so say he traced the outbreak, not that he proved the cause.",
          "Life expectancy at birth: Manchester about 25 (Szreter and Mooney, from the Registrar-General's life table for about 1841) to 28 (Davenport, 2020, for 1838 to 1844, the whole district); England and Wales in 1841, 40 for males and 42 for females (ONS).",
          "Read it with care: these averages are pulled down by the many babies and young children who died. A Manchester worker who reached twenty could expect to live decades more. The gap between city and nation is the point, not \"workers died at 25.\" (Chadwick's 1842 average age at death, the famous \"17\" for Manchester laborers, is a different and more misleading measure; do not use it.)"
        ],
        "ask": "If the average was 25, did most Manchester adults die at 25?",
        "listenFor": "No: many babies died, which pulls the average down. But city lives were shorter than country lives.",
        "ap": "Standards of living, the objective's second half: health and length of life were far worse in the fastest-growing cities than in the nation."
      }
    },
    {
      "phase": "newyork",
      "kind": "story-scene",
      "eyebrow": "III · Crowded Cities · Not Only Britain",
      "kc": "KC-5.1.VI.C",
      "title": "The same story in New York.",
      "footer": "The College Board ties these challenges to \"global capitalism,\" not to one country.",
      "template": {
        "caption": "Lodgers in a Bayard Street tenement, about 1890",
        "steps": [
          {
            "label": "1850 to 1890",
            "text": "Manhattan grows from about 515,000 people to about **1.4 million**."
          },
          {
            "label": "Who came",
            "text": "Workers from the countryside and from abroad, for jobs."
          },
          {
            "label": "1890",
            "key": true,
            "text": "Riis: \"three-fourths of its people live in the **tenements**.\""
          },
          {
            "label": "One room",
            "text": "\"Not thirteen feet either way\": twelve people, at \"five cents a spot.\""
          }
        ]
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Manhattan: 515,000 (1850) to 1.4 million (1890)",
          "Riis, How the Other Half Lives, 1890",
          "\"Three-fourths ... live in the tenements\"",
          "Twelve people, under thirteen feet square",
          "Flash photo on a midnight police visit",
          "Riis wrote prejudiced lines about immigrants"
        ],
        "land": [
          "Manhattan: 515,547 people in 1850 and 1,441,216 in 1890 (U.S. census, as tabled by Demographia). Greater New York, with Brooklyn, was formed only in 1898.",
          "Jacob Riis, How the Other Half Lives (New York: Scribner's, 1890), Introduction: \"To-day three-fourths of its people live in the tenements, and the nineteenth century drift of the population to the cities is sending ever-increasing multitudes to crowd them.\"",
          "Chapter 6: \"In a room not thirteen feet either way slept twelve men and women, two or three in bunks set in a sort of alcove, the rest on the floor ... Most of the men were lodgers, who slept there for five cents a spot.\" It was photographed \"by flash-light\" on a police visit after midnight; the book captions it \"Lodgers in a crowded Bayard Street tenement—'Five cents a spot.'\" (Library of Congress copy, about 1889 to 1890.)",
          "Sourcing caution: Riis was a reformer writing to shock middle-class readers, and his book carries prejudiced lines about immigrant groups. His numbers and scenes are evidence of crowding; his judgments of people are evidence of his own point of view.",
          "Immigration is Unit 6's; name it as who filled the tenements, do not teach it."
        ],
        "ask": "What does this room have in common with a Manchester cellar of the 1840s?",
        "listenFor": "Too many people, too little space, rent they could barely pay, in a city growing faster than housing.",
        "ap": "KC-5.1.VI.C says \"global capitalism\": the pattern is not British, it is industrial."
      }
    },
    {
      "phase": "pressure",
      "kind": "split-mirror",
      "eyebrow": "III · Crowded Cities · Sourcing and Situation 2.B, Model",
      "title": "One city, two pictures.",
      "footer": "Same city. Before you judge either one, ask: who wrote it, why, and for whom?",
      "template": {
        "left": {
          "name": "Engels, 1845"
        },
        "right": {
          "name": "A directory, early 1850s"
        },
        "rows": [
          {
            "label": "Says",
            "left": "A \"coal-black, foul-smelling\" river; workers' streets hidden from the well-off",
            "right": "Tall chimneys that show \"activity, enterprise, and wealth\""
          },
          {
            "label": "Ask",
            "left": "Who was Engels? Who read his book?",
            "right": "Who made a directory? Who bought it?"
          }
        ]
      },
      "notes": {
        "minutes": 2,
        "keys": [
          "CED sample activity: Engels and the directory",
          "The pressure: some rich, many in unhealthy streets",
          "Engels, 1845; his father a cotton-firm partner",
          "Directory: Whellan and Co., copy dated 1853",
          "Neither \"true\" nor \"false\": each tells part",
          "The hinge: the city, then the answers"
        ],
        "land": [
          "This is the CED's sample activity for 5.8 (p. 97), and the hinge of today's story: the city the slides before it took apart, seen by two writers. People who saw Engels's Manchester did not simply accept it: section IV.",
          "Engels, The Condition of the Working Class in England in 1844, published in Germany in 1845; the quotations are from the English translation of 1887 (\"The Great Towns\"). His father was a partner in Ermen and Engels, cotton spinners near Manchester.",
          "The directory: A New Alphabetical and Classified Directory of Manchester and Salford, W. Whellan and Co., copy dated 1853, from its opening chapter, \"Sketches of Manchester and its Vicinity.\" The CED calls it the 1852 directory's preface; the readable copy is dated 1853, and its preface itself does not describe the town.",
          "Do not let students call one \"true\" and one \"false.\" Both are telling part of the truth; the skill is explaining why each tells the part it tells."
        ],
        "ask": "What would you need to know about each writer before you trusted it?",
        "listenFor": "Who they were, why they wrote, and who would read it. Hold the answers for the Skill Builder (Module 05, in Work Time).",
        "ap": "Sourcing and Situation 2.B (point of view, purpose, audience); the cause of the calls for change."
      }
    },
    {
      "phase": "crime",
      "kind": "cine-lower",
      "eyebrow": "IV · Workers and Thinkers · At First, a Crime",
      "kc": "KC-5.1.V.A",
      "title": "From a crime to a legal standing.",
      "footer": "Unions sought better conditions, shorter hours, higher wages. By torchlight in 1838, the Chartists sought the vote.",
      "template": {
        "beats": [
          {
            "label": "1799",
            "text": "Combination Acts ban unions"
          },
          {
            "label": "1824",
            "text": "Ban repealed; 1825 law limits unions"
          },
          {
            "label": "1834",
            "text": "Tolpuddle laborers sentenced"
          },
          {
            "label": "1847",
            "text": "Ten hours for mill women, youths"
          },
          {
            "label": "1868 and 1871",
            "key": true,
            "text": "Trades Union Congress; then unions given legal standing"
          }
        ]
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Organized for conditions, hours, wages",
          "1799 and 1800: Combination Acts ban combining",
          "1824 repeal; 1825 act limits unions",
          "Tolpuddle, 1834: transportation; pardoned 1836",
          "1847: ten hours for mill women, youths",
          "TUC 1868; legal standing 1871",
          "AI picture: Chartists by torchlight, autumn 1838"
        ],
        "land": [
          "KC-5.1.V.A: \"many workers organized themselves, often in labor unions, to improve working conditions, limit hours, and gain higher wages.\"",
          "The Combination Acts of 1799 and 1800 voided agreements \"for obtaining an advance of wages\" or \"lessening or altering their ... usual hours.\" Repealed in 1824; the 1825 act limited what unions could lawfully do.",
          "Tolpuddle, Dorset, 1834: six farm laborers sentenced to seven years' transportation for swearing a secret oath (under a 1797 act against \"unlawful oaths\") when forming a union; pardoned in 1836 after a mass protest (a petition of about 800,000 names).",
          "The Factories Act of 1847 limited women and young persons in textile mills to ten hours a day from 1 May 1848. The first Trades Union Congress met in Manchester in June 1868. The Trade Union Act of 1871: a union's purposes are not unlawful \"by reason merely that they are in restraint of trade.\"",
          "The picture is an AI-generated reconstruction, not evidence, and no particular town. It imagines a Chartist torchlight meeting. In the autumn of 1838 working people met by torchlight in Lancashire and nearby cotton towns, among them Bolton, Bury, Oldham and Hyde; in December a royal proclamation declared torchlight meetings illegal, and the preacher J. R. Stephens was arrested. Like the unions of 1799, they were treated as a crime at first.",
          "Keep two things apart: a union bargains over work; the Chartists demanded the vote. The last slide returns to them in a real photograph, Kennington Common, 1848. The red cap on the pole is a cap of liberty, an old sign of protest; that one was carried at such a meeting is the picture's guess."
        ],
        "ask": "Which date was a turning point, and what was it a turning point from?",
        "listenFor": "1824 (from a crime to allowed, with limits) or 1871 (to legal standing).",
        "ap": "KC-5.1.V.A; Causation: one effect (1824) becomes the cause of the next (unions grow)."
      }
    },
    {
      "phase": "parties",
      "kind": "timeline-lanes",
      "eyebrow": "IV · Workers and Thinkers · Unions and Parties",
      "kc": "KC-5.1.V.A",
      "title": "Unions and parties spread.",
      "footer": "Many wanted more than pay: \"alternative visions of society.\"",
      "template": {
        "range": [
          1860,
          1910
        ],
        "tick": 10,
        "lanes": [
          {
            "name": "Germany",
            "events": [
              {
                "year": 1878,
                "label": "1878",
                "text": "Socialist meetings banned"
              },
              {
                "year": 1890,
                "label": "1890",
                "text": "Socialists: most votes"
              }
            ]
          },
          {
            "name": "Britain",
            "events": [
              {
                "year": 1868,
                "label": "1868",
                "text": "Trades Union Congress"
              },
              {
                "year": 1900,
                "label": "1900",
                "text": "Labour committee"
              },
              {
                "year": 1906,
                "label": "1906",
                "text": "Labour Party"
              }
            ]
          },
          {
            "name": "United States",
            "events": [
              {
                "year": 1886,
                "label": "1886",
                "text": "American Federation of Labor"
              }
            ]
          }
        ]
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Parties \"promoting alternative visions of society\"",
          "Germany: socialists banned 1878 to 1890",
          "February 1890: most votes, only 35 seats",
          "Britain: Labour committee 1900; Labour Party 1906",
          "United States: AFL, 1886, skilled workers"
        ],
        "land": [
          "KC-5.1.V.A: \"Workers' movements and political parties emerged in different areas, promoting alternative visions of society.\"",
          "Germany: Lassalle's party (1863) and the Eisenach party of Bebel and Liebknecht (1869) united at Gotha in 1875 (not on the slide). The Anti-Socialist Law of October 1878 banned socialist groups, meetings and newspapers until it lapsed in September 1890; it did not ban candidates. In the election of February 1890 socialist candidates won about 20 percent of the vote, more than any other party, but only 35 seats (German History in Documents and Images); in October 1890 it renamed itself the Social Democratic Party. It became the largest party in seats in 1912.",
          "Britain: the Labour Representation Committee, February 1900; 29 seats and the name Labour Party in 1906.",
          "United States: the American Federation of Labor, December 1886, Samuel Gompers its first president: skilled workers' unions for wages, hours and conditions."
        ],
        "ask": "Why would a government ban a party that was winning votes?",
        "listenFor": "It feared the party's vision of a different society.",
        "ap": "KC-5.1.V.A; the bridge to KC-5.3.IV.A.ii."
      }
    },
    {
      "phase": "manifesto",
      "kind": "source-quote",
      "eyebrow": "IV · Workers and Thinkers · In Their Own Words",
      "kc": "KC-5.3.IV.A.ii",
      "title": "Marx and Engels, 1848.",
      "footer": "Who wrote this, for whom, and what picture of society did they want readers to see?",
      "template": {
        "quote": "The history of all hitherto existing society is the history of class struggles. ... Society as a whole is more and more splitting up into two great hostile camps ...",
        "attribution": {
          "author": "Karl Marx and Friedrich Engels",
          "work": "Manifesto of the Communist Party, English translation of 1888",
          "year": "1848"
        },
        "notice": "In a factory town, who are the two \"hostile camps\"?"
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Discontent with power structures encouraged new ideologies",
          "Written for the Communist League, February 1848",
          "Two hostile camps: owners and wage workers",
          "\"Abolition of private property\"",
          "Source it: the same Engels as Manchester",
          "Purpose: win workers to a revolutionary movement"
        ],
        "land": [
          "KC-5.3.IV.A.ii: \"Discontent with established power structures encouraged the development of various ideologies, including those espoused by Karl Marx, and the ideas of socialism and communism.\"",
          "Written for the Communist League, a small group of radicals in London, and printed in German in London in February 1848. The English translation of 1888 is by Samuel Moore, with Engels.",
          "Marx: industry was splitting society \"into two great hostile camps,\" the bourgeoisie (owners) and the proletariat (wage workers); \"the theory of the Communists may be summed up in the single sentence: Abolition of private property.\" The ending: \"The proletarians have nothing to lose but their chains. They have a world to win. Working Men of All Countries, Unite!\"",
          "Source it: the same Engels who wrote about Manchester's streets (the last slide of section III). Purpose: to win workers to a revolutionary movement. Audience: workers and radicals in many countries."
        ],
        "ask": "Why does this source start with all of history, not with factories?",
        "listenFor": "To show that class conflict is the pattern, and that the workers' turn is coming.",
        "ap": "KC-5.3.IV.A.ii; Sourcing and Situation 2.B."
      }
    },
    {
      "phase": "socialism",
      "kind": "split-venn",
      "eyebrow": "IV · Workers and Thinkers · Two Words",
      "kc": "KC-5.3.IV.A.ii",
      "title": "Socialism and communism.",
      "footer": "By 1900: Marx shaped parties that ran in elections; no workers' revolution won lasting power.",
      "template": {
        "left": {
          "name": "Socialism",
          "items": [
            "Owen's followers, late 1820s",
            "A wide family of ideas",
            "Some built model communities"
          ]
        },
        "right": {
          "name": "Marx's communism",
          "items": [
            "Manifesto, 1848",
            "Workers overthrow owners",
            "A society with no classes"
          ]
        },
        "both": [
          "Land and factories owned in common",
          "Anger at who held power"
        ]
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Owen: New Lanark, shorter hours, a school",
          "\"Socialist\" first in English, 1827, his followers",
          "Engels: 1847 socialism middle-class, communism working-class",
          "By 1900: Erfurt program, 1891; May Day, 1890",
          "No communist party ruled before the 1900s",
          "Paris Commune, 1871: crushed in about ten weeks"
        ],
        "land": [
          "Robert Owen managed the New Lanark mills from 1800, shortened working hours and opened a school for workers' children in 1816. The word \"socialist\" first appeared in English in 1827 among his followers; in the 1830s \"socialism\" and \"Owenism\" were used interchangeably.",
          "Engels, 1888 preface: \"in 1847, socialism was a middle-class movement, communism a working-class movement,\" which is why the book was not called a socialist manifesto.",
          "By 1900: Germany's Social Democrats adopted a program based on Marx's ideas at Erfurt in 1891 while they kept winning seats; socialist parties met in Paris in July 1889 and called for marches on May 1, 1890, for an eight-hour day. No communist party ruled a country before the twentieth century (Unit 7); the Paris Commune of 1871, which Marx praised as a workers' government, was crushed within about ten weeks."
        ],
        "ask": "What did socialists and Marx agree on, and where did they part?",
        "listenFor": "Both wanted the means of making wealth owned in common; Marx said it would take a workers' revolution.",
        "ap": "KC-5.3.IV.A.ii (\"the ideas of socialism and communism\")."
      }
    },
    {
      "phase": "reforms",
      "kind": "ledger",
      "eyebrow": "V · Reformers and Governments · Four Kinds",
      "kc": "KC-5.1.V.D",
      "title": "Fixing the worst of it.",
      "footer": "Who pushed each: governments, organizations, or individuals?",
      "template": {
        "rows": [
          {
            "name": "Political",
            "tool": "Reform Acts, 1867, 1884",
            "result": "more men can vote."
          },
          {
            "name": "Social",
            "tool": "Factory Act, 1833; Mines Act, 1842",
            "result": "fewer young children at work."
          },
          {
            "name": "Educational",
            "tool": "Education Acts, 1870, 1880",
            "result": "schools; attendance from 1880."
          },
          {
            "name": "Urban",
            "tool": "London's sewers, after 1858",
            "result": "waste carried away."
          }
        ],
        "payoffLabel": "These reforms",
        "payoff": "Fix, not overthrow"
      },
      "notes": {
        "minutes": 2,
        "keys": [
          "Governments, organizations, individuals; four kinds of reform",
          "Political: 1867 and 1884; no women until 1918",
          "Social: Factory Act 1833; Mines Act 1842",
          "Educational: school boards 1870; attendance required 1880",
          "Urban: Great Stink 1858; sewers done 1875",
          "The city's crisis is section III's"
        ],
        "land": [
          "KC-5.1.V.D: \"some governments, organizations, and individuals promoted various types of political, social, educational, and urban reforms.\"",
          "Political: the 1867 act added about 938,000 voters, many of them working men in towns; 1884 added many in the countryside; no woman voted in a British national election until 1918.",
          "Social: the 1833 Factory Act, no children under nine in textile mills, nine hours a day for ages nine to thirteen, four inspectors. The 1842 Mines Act: no women or girls, and no boys under ten, \"within any Mine or Colliery.\"",
          "Educational: the 1870 act set up school boards that could require attendance; the 1880 act made every local authority require it.",
          "Urban: the \"Great Stink\" of the hot summer of 1858; Bazalgette's 82 miles of main sewers, fed by about 1,100 miles of street sewers, completed in 1875 (London Museum). The crisis is section III's."
        ],
        "ask": "Name a reform pushed by an organization, not a government.",
        "listenFor": "Unions pushing the ten-hour law; the Chartists pushing the vote.",
        "ap": "KC-5.1.V.D (all four kinds)."
      }
    },
    {
      "phase": "bismarck",
      "kind": "cause-chain",
      "eyebrow": "V · Reformers and Governments · A Government Reforms",
      "kc": "KC-5.1.V.D",
      "title": "Ban the meetings, then insure the workers.",
      "footer": "Reform could answer workers, and also be a weapon against their party.",
      "template": {
        "steps": [
          {
            "label": "1875",
            "text": "Germany's workers' parties unite"
          },
          {
            "label": "1878",
            "text": "Bismarck bans socialist meetings and newspapers"
          },
          {
            "label": "1883 to 1889",
            "text": "Health, accident and old-age insurance laws",
            "key": true
          },
          {
            "label": "The aim",
            "text": "Win workers away from the socialists, in part"
          }
        ],
        "links": [
          "then",
          "then",
          "to"
        ]
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Sickness 1883, accident 1884, old age 1889",
          "Cure discontent \"not only through the repression\"",
          "\"Dissatisfied workers are just what they need\"",
          "Keep \"in part\": a Christian duty too"
        ],
        "land": [
          "Sickness insurance, June 1883 (passed by the Reichstag on 31 May); accident insurance, July 1884; old-age and disability insurance, June 1889.",
          "The emperor's message of November 1881, Bismarck's program: cure discontent \"not only through the repression of Social Democratic excesses\" but by \"the consistent and positive promotion of workers' welfare.\" Bismarck to the Reichstag, March 1884: the socialist leaders need \"dissatisfied classes\"; \"dissatisfied workers are just what they need.\"",
          "Keep \"in part\": the message also spoke of a Christian duty to the poor."
        ],
        "ask": "Was the insurance a win for workers or for Bismarck?",
        "listenFor": "Both: workers gained insurance; Bismarck hoped to weaken the socialists. The SPD kept growing anyway.",
        "ap": "KC-5.1.V.D (\"some governments ... promoted\"); Causation and sourcing (Bismarck's own purpose)."
      }
    },
    {
      "phase": "ottoman",
      "kind": "story-scene",
      "eyebrow": "VI · Old Empires Modernize · The Ottoman Empire",
      "kc": "KC-5.1.V.B",
      "title": "Reform, and the people who fought it.",
      "template": {
        "steps": [
          {
            "label": "1790s to 1807",
            "text": "Selim III's **New Order** army; Janissaries and scholars oppose; **a revolt overthrows him**."
          },
          {
            "label": "1826",
            "text": "Mahmud II **destroys the Janissaries**."
          },
          {
            "label": "1839 to 1876",
            "text": "The **Tanzimat**: equal rights promised, factories, telegraph; many Muslims resent equality."
          },
          {
            "label": "1876 to 1878",
            "key": true,
            "text": "A constitution and parliament; **Abdulhamid II shuts it down**."
          }
        ]
      },
      "notes": {
        "minutes": 2,
        "keys": [
          "Selim III's New Order; overthrown May 1807",
          "1826: Mahmud II destroys the Janissaries",
          "Gülhane, 1839: security, fair taxes, conscription, all subjects",
          "1856 equality resented by many Muslims",
          "Fez factory steam machines from 1843; telegraph 1855",
          "Constitution 1876; parliament dissolved February 1878",
          "Top: AI picture, parliament opens, 1877. Below: real photograph"
        ],
        "land": [
          "Selim III's New Order (Nizam-ı Cedid), from the 1790s: a new infantry in European-style uniforms, with imported firearms and French instructors. The Janissaries and important conservative ulema opposed it; a revolt overthrew him in May 1807.",
          "June 1826: Mahmud II destroyed the Janissary corps and built a new army along European lines.",
          "The Edict of Gülhane, 3 November 1839 (Inalcik's translation): \"perfect security for life, honor, and property\"; \"a regular system of assessing taxes\"; regular conscription; \"The Muslim and non-Muslim subjects of our lofty Sultanate shall, without exception, enjoy our imperial concessions.\" The 1856 decree made Muslims and non-Muslims legally equal, which many Muslims, used to a superior legal status, resented.",
          "The state fez factory (Feshane) was opened under Mahmud II in the 1830s and fitted with steam engines and machines from Britain, France and Belgium from 1843 (History of Istanbul, \"Industrial Organizations in Istanbul\": redesigned in 1843 with steam machinery from England, France and Belgium; Ergün and Ciritci, 2026: steam engines from 1843, machines 1843 to 1851; TDV İslâm Ansiklopedisi gives 1849 to 1851 for the machines; sources disagree on when it moved to Eyüp); the photograph, by Abdullah Frères for Abdulhamid II's albums (1880 to 1893), shows it later. The telegraph from 1855. The constitution of December 1876; parliament dissolved and the constitution suspended in February 1878.",
          "The top picture is an AI-generated reconstruction, not evidence. It imagines the opening of the first Ottoman parliament, on 19 March 1877, in Dolmabahçe Palace in Istanbul, where the sultan's speech was read to the deputies. Where each person stands, the empty throne and the guests on the balconies are the picture's guesses, and some of those guests look too modern. Point to the mix of fezzes, turbans, robes and church dress: a parliament for all the empire's subjects. Less than a year later Abdulhamid II closed it. The lower picture is the real photograph."
        ],
        "ask": "Who resisted, and what were they protecting?",
        "listenFor": "The Janissaries (their place in the army), conservative scholars, Muslims who lost their higher status, the sultan (his power).",
        "ap": "KC-5.1.V.B (reform and resistance)."
      }
    },
    {
      "phase": "qing",
      "kind": "story-scene",
      "eyebrow": "VI · Old Empires Modernize · Qing China",
      "kc": "KC-5.1.V.B",
      "title": "Self-Strengthening, and its limits.",
      "template": {
        "caption": "Li Hongzhang, a Self-Strengthening leader, right, with Ulysses S. Grant, 1879",
        "steps": [
          {
            "label": "1860s to 1870s",
            "text": "Arsenals, a **navy yard**, a language school, steamships."
          },
          {
            "label": "1867",
            "text": "Woren, the emperor's tutor, objects; overruled, but **few top scholars apply**."
          },
          {
            "label": "1894 to 1895",
            "text": "**Japan defeats** China's new navy."
          },
          {
            "label": "1898",
            "key": true,
            "text": "The Hundred Days: new reforms, **stopped by Cixi**."
          }
        ]
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Aim: Chinese essence, technology from abroad",
          "Language school 1862, Jiangnan 1865, Fuzhou 1866",
          "Woren, 1867: overruled; about 30 admitted",
          "1898: Cixi's coup; six reformers executed",
          "Not \"Cixi spent the navy's money\" (Elman)",
          "Photograph: Li and Grant, 1879"
        ],
        "land": [
          "Self-Strengthening began after the Qing lost the Opium Wars and while they were still fighting the Taiping rebels, whom they defeated (Nanjing fell to Qing forces in July 1864). Do not say the Qing were \"defeated in\" the Taiping Rebellion, or that reform waited until it ended. The steps: the Zongli Yamen (1861, Prince Gong); the Tongwen Guan language school (1862); the Jiangnan Arsenal, Shanghai (1865, Zeng Guofan and Li Hongzhang); the Fuzhou navy yard (1866, Zuo Zongtang); the China Merchants' Steam Navigation Company (1872, Li). The aim (Columbia, Asia for Educators): keep \"the strong essence of Chinese civilization while adding superior technology from abroad.\"",
          "1867: Woren, Grand Secretary and the emperor's tutor, to the throne (Huters's translation): \"establishing a country rests on valuing propriety and righteousness, not on schemes and stratagems.\" The court overruled him; about 98 applied and about 30 were admitted (Zhao; Lei). (The original 5.8 lesson's BeInTheRoom is this debate; today's is the 1884 Housing Commission.)",
          "June to September 1898: the Guangxu Emperor's reform decrees; Cixi's coup on 21 September; the emperor confined; six reformers executed.",
          "Do not say Cixi spent the navy's money and so China lost. Elman: her Summer Palace spending \"did not use up the imperial treasury or leave nothing for the Chinese navy,\" though it limited the fleet. For the 1894 battle of the Yalu he points to Qing fleets never under one command, Japan's faster ships, quick-firing guns and better naval leadership, and Chinese ships short of shells (his diagnosis of 1884 to 1885 was disorganization and poor training; he also notes Japanese crews were better trained by 1894, p. 295).",
          "The photograph is by Liang Shitai (See Tay), 1879, during Grant's tour of the world; the print is titled as taken at Tianjin."
        ],
        "ask": "Why might borrowing machines but not ideas have limits?",
        "listenFor": "Without trained officials and wider change, the arsenals depended on a few leaders and foreign experts.",
        "ap": "KC-5.1.V.B (reform and resistance)."
      }
    },
    {
      "phase": "goods",
      "kind": "continuity-change",
      "eyebrow": "VII · How Much Changed? · Goods and Living Standards",
      "kc": "KC-5.1",
      "title": "Cheaper goods, more of them, for some.",
      "footer": "The College Board's words: standards of living rose \"for some.\"",
      "template": {
        "date": "1750 to 1900",
        "before": {
          "tag": "1750",
          "items": [
            "Goods made by hand",
            "Britain: under 2% of the world's manufacturing"
          ]
        },
        "after": {
          "tag": "Changed",
          "items": [
            "Coarse yarn: a third of 1780s real price, 1815",
            "Branded goods: Sunlight soap, 1884",
            "Europe and US: four-fifths of the world's manufacturing, 1900"
          ]
        },
        "continued": {
          "tag": "For whom?",
          "items": [
            "Working families: under 15% better, 1780s to 1850s",
            "Faster after 1860, and unequal"
          ]
        }
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "More available, affordable, varied (KC-5.1)",
          "Coarse yarn: a third of 1780s price, 1815",
          "Sunlight soap: wrapped and branded, 1884",
          "Europe and US: over four-fifths by 1900",
          "Living standards: slow, then faster after 1860"
        ],
        "land": [
          "KC-5.1 names three things: availability, affordability and variety of consumer goods. By 1815 even the coarsest cotton yarn cost about a third of what it had in the early 1780s, after rising prices are taken into account (5.7, from Harley). Soap that grocers had cut from long bars came in wrapped, branded bars like Sunlight, sold from 1884 (5.7).",
          "The places that made things moved: Britain from under 2 percent of world manufacturing in 1750 to about a fifth by 1860; Europe and the United States together more than four-fifths by 1900 (5.4, Bairoch's estimates).",
          "Standards of living rose \"for some.\" One careful estimate finds British working families' standard of living rose by less than 15 percent from the 1780s to the 1850s; most historians agree it grew much faster from about 1860 to 1900 (5.7). Many city workers stayed poor (section III)."
        ],
        "ask": "Who gained most from cheaper goods, and when?",
        "listenFor": "Owners and the middle class first; working families slowly, and faster after about 1860.",
        "ap": "The CED's \"for some\" is itself a measure of extent."
      }
    },
    {
      "phase": "trade",
      "kind": "split-mirror",
      "eyebrow": "VII · How Much Changed? · Trade and Migration",
      "kc": "KC-5.1.IV",
      "title": "More trade, more migration.",
      "footer": "Why people moved, and what they found, is Unit 6.",
      "template": {
        "left": {
          "name": "Trade"
        },
        "right": {
          "name": "Migration"
        },
        "rows": [
          {
            "label": "What moved",
            "left": "Wheat from the middle of North America to British workers",
            "right": "People, by train and steamship"
          },
          {
            "label": "How much",
            "left": "Liverpool's wheat cost 57.6% more than Chicago's in 1870; 15.6% more in 1913 (after this unit)",
            "right": "About 55 million Europeans, 1850 to 1914; more than 29 million Indians and 19 million Chinese, 1846 to 1940 (runs past this unit)"
          },
          {
            "label": "Where to",
            "left": "Across the Atlantic",
            "right": "The Americas and Australia; Southeast Asia and the Indian Ocean"
          }
        ]
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Wheat gap: 57.6% (1870) to 15.6% (1913)",
          "Prices came closer because moving got cheaper",
          "55 million Europeans out, 1850 to 1914",
          "29 million Indians, 19 million Chinese, 1846 to 1940",
          "Why they moved: Unit 6, not today"
        ],
        "land": [
          "KC-5.1.IV ends \"which led to increased trade and migration.\" Trade: in 1870 wheat cost 57.6 percent more in Liverpool than in Chicago; by 1913 the gap was 15.6 percent (5.5, from Daudin, Morys and O'Rourke, citing O'Rourke and Williamson). Prices came together because moving grain got cheaper and faster. Note 1913 is after the period; say so.",
          "Migration: about 55 million Europeans moved to the Americas and Australia between 1850 and 1914; between 1846 and 1940 more than 29 million Indians and more than 19 million Chinese moved to Southeast Asia and the lands around the Indian Ocean (5.5).",
          "Why people moved, and what they found, is Unit 6: name it, do not teach it.",
          "The tie to today: migration filled the cities of section III. Manhattan grew from about 515,000 people in 1850 to about 1.4 million in 1890, many of them immigrants."
        ],
        "ask": "What does the wheat price gap closing tell you about how the world changed?",
        "listenFor": "Markets far apart became one market, because moving goods got cheaper and faster.",
        "ap": "A number that changes over time is strong evidence of change."
      }
    },
    {
      "phase": "ideas",
      "kind": "story-steps",
      "eyebrow": "VII · How Much Changed? · The Other Revolution: Ideas",
      "kc": "KC-5.3.I.A",
      "title": "A revolution in ideas: by what right?",
      "template": {
        "steps": [
          {
            "label": "Reason",
            "text": "Use reason and evidence to explain nature, then people (Newton, Locke)."
          },
          {
            "label": "Religion",
            "text": "Question religion used as a power of government (Voltaire, 1763)."
          },
          {
            "label": "Natural rights",
            "text": "People are born with rights to \"lives, liberties and estates\" (Locke, 1689)."
          },
          {
            "label": "Social contract",
            "key": true,
            "text": "Government is an agreement that rests on the people's consent."
          }
        ]
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Retrieval from 5.1, not reteaching",
          "Reason and evidence (empiricism)",
          "Religion's role in public life questioned",
          "Natural rights; social contract; consent",
          "This change was not industry's"
        ],
        "land": [
          "KC-5.3.I.A: Enlightenment philosophies applied new ways of understanding and empiricist approaches to the natural world and human relationships, reexamined the role of religion in public life and emphasized reason, and developed new political ideas about the individual, natural rights and the social contract.",
          "Retrieve, do not reteach (5.1): Newton (1687) and Locke's empiricism; Voltaire's Treatise on Tolerance (1763) after the Calas case; Locke's natural rights to \"lives, liberties and estates\" and government by consent (1689); Rousseau's Social Contract (1762); Montesquieu's separation of powers (1748).",
          "This is the unit's other big change. At its start it came from books, salons and arguments, not machines; later, as in Germany's unification, industry played a part too."
        ],
        "ask": "Which of these four ideas would a king who ruled by God's will find most dangerous?",
        "listenFor": "The social contract: a government that rests on consent can lose it.",
        "ap": "Sorting changes by cause is part of measuring industry's extent."
      }
    },
    {
      "phase": "order",
      "kind": "period-window",
      "eyebrow": "VII · How Much Changed? · The Ideas Came First",
      "kc": "KC-5.3.I",
      "title": "The ideas came first.",
      "footer": "Check the date and the cause before you credit industry with a change.",
      "template": {
        "periods": [
          {
            "label": "Ideas",
            "when": "1687 to 1780s",
            "text": "Newton, Locke, Voltaire, Rousseau, Montesquieu, the Encyclopédie.",
            "note": "Read in coffeehouses and salons, across Europe and the Atlantic."
          },
          {
            "label": "Revolutions",
            "when": "1775 to 1826",
            "text": "America 1775, France 1789, Haiti 1791, Spanish America 1810.",
            "note": "When they began, factories were almost all in Britain."
          },
          {
            "label": "Factories spread",
            "when": "1780s to 1900",
            "text": "A few copies abroad (Ratingen, 1784); the US, Belgium; Russia and Japan mostly after 1870.",
            "note": "Topic 5.4."
          }
        ]
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "KC-5.3.I: ideas \"often preceded\" revolutions",
          "Revolutions 1775, 1789, 1791, 1810",
          "Factories: Slater 1790s, Belgium 1817, Russia and Japan after 1870",
          "So the political revolution was not industry's",
          "Ideas gave words, not the only cause (5.2)"
        ],
        "land": [
          "KC-5.3.I: the rise and diffusion of Enlightenment thought that questioned established traditions often preceded revolutions and rebellions against existing governments.",
          "The order: the ideas (Newton 1687, Locke 1689, Montesquieu 1748, the Encyclopédie 1751 to 1772, Rousseau 1762); the revolutions (American 1775, French 1789, Haitian 1791, Spanish American 1810) (5.1, 5.2); and factory methods leaving Britain (Slater's mill in Rhode Island from 1793, Cockerill at Seraing from 1817, Russia and Japan mostly after 1870) (5.4).",
          "So the Atlantic revolutions began while factories were still almost all in Britain (a copy of Arkwright's mill at Ratingen, Germany, 1784, was one of the very few abroad). Their causes, 5.2 taught, were a grievance, the words to name it, and a chance to act. The ideas gave revolutionaries their words; they did not cause the revolutions by themselves."
        ],
        "ask": "Can industry be the cause of the French Revolution? Use the dates.",
        "listenFor": "No: France's revolution began in 1789, while factories were still almost all in Britain, from debt, grievances and ideas.",
        "ap": "Chronology is evidence in a causation claim."
      }
    },
    {
      "phase": "nations",
      "kind": "story-scene",
      "eyebrow": "VII · How Much Changed? · New Nation-States",
      "kc": "KC-5.3",
      "title": "Revolutions built new nation-states.",
      "footer": "A state that claims to belong to its people, its nation.",
      "template": {
        "caption": "The Storming of the Bastille, etching, 1790",
        "steps": [
          {
            "label": "1783",
            "text": "The United States wins independence: a republic with no king."
          },
          {
            "label": "1789 to 1799",
            "text": "France: \"sovereignty resides essentially in the nation.\""
          },
          {
            "label": "1804",
            "text": "Haiti, founded by people who freed themselves from slavery."
          },
          {
            "label": "By 1826",
            "key": true,
            "text": "Spain loses its mainland empire: Mexico, Gran Colombia, Peru, Chile and more."
          }
        ]
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "KC-5.3: revolution leads to new nation-states",
          "US 1783; Haiti 1804; Spanish America by 1826",
          "France: sovereignty in the nation, 1789",
          "Much kept going: slavery, property votes",
          "Picture: Thévenin, 1790"
        ],
        "land": [
          "KC-5.3: the 18th century began an intense period of revolution and rebellion against existing governments, leading to the establishment of new nation-states around the world.",
          "Retrieve from 5.2: the United States (independence 1783, a republic under the 1787 constitution); France's Declaration of 1789, \"the principle of all sovereignty resides essentially in the nation\"; Haiti (1 January 1804), the first country founded by people who had freed themselves from slavery; Spanish America, where by 1826 Spain had lost every colony in the Americas except Cuba and Puerto Rico.",
          "Continuity inside the change (5.2): the United States kept slavery and most states let only men with property vote; most of the new Spanish American countries kept a sharp social hierarchy.",
          "The picture: Charles Thévenin's etching The Storming of the Bastille, made in 1790, a year after the event (Cleveland Museum of Art; verified for 5.2)."
        ],
        "ask": "What was new about these states compared with a kingdom in 1750?",
        "listenFor": "They claimed to belong to their people or nation, not to a king by God's will.",
        "ap": "A change that began from its own causes, beside industry's."
      }
    },
    {
      "phase": "nationalism",
      "kind": "story-scene",
      "eyebrow": "VII · How Much Changed? · Nationalism",
      "kc": "KC-5.3.II.i",
      "title": "Nationalism redrew the map, and met industry.",
      "footer": "Kept going in 1900: kings and emperors ruled most of Europe; women could vote almost nowhere.",
      "template": {
        "caption": "First steam train leaving Yokohama, woodblock print, about 1872",
        "steps": [
          {
            "label": "Joined",
            "text": "Most of Italy, 1861 (Rome, 1870). The German Empire, 1871."
          },
          {
            "label": "Pulled away",
            "text": "Greece, 1830; Serbia, Montenegro and Romania, 1878."
          },
          {
            "label": "They met",
            "key": true,
            "text": "Prussia's railways helped unite Germany; Japan built mills to strengthen the nation."
          }
        ]
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "KC-5.3.II.i: nationalism a major force",
          "Unification: Italy 1861, Germany 1871",
          "Breaking away: the Balkans from the Ottomans",
          "Where the revolutions met: Japan; the Chartists",
          "Kept going: kings; women's votes (NZ 1893)"
        ],
        "land": [
          "KC-5.3.II.i: nationalism also became a major force shaping the historical development of states and empires. From 5.2: Italian nationalists joined most of Italy into one kingdom in 1861 (Rome in 1870); the German Empire was proclaimed on 18 January 1871 at Versailles; Greece, which had declared independence in 1822, was recognized as independent by the great powers in 1830, and Serbia, Montenegro and Romania were recognized in 1878.",
          "Where the two revolutions met: Prussia's railways and iron and steel helped it win the wars that united Germany (Showalter, Railroads and Rifles, 1975); nationalism and fear of stronger powers pushed Meiji Japan to build railways and mills to make the nation strong (5.6); and in Britain the Chartists, workers in industrial towns, used the language of rights to demand the vote (section IV). And Bismarck's insurance laws of section V were made for a German Empire that was itself new in 1871.",
          "What kept going (5.1): in 1900 kings and emperors still ruled most of Europe, and women could vote in national elections almost nowhere; New Zealand, in 1893, was the first self-governing country where all adult women could.",
          "The picture: First Steam Train Leaving Yokohama, a woodblock print in three sheets signed Baidō Kunimasa, about 1872 (the Library of Congress catalogs it under Utagawa Kunisada); Japan's first railway opened in 1872. A print made to sell (verified for 5.6)."
        ],
        "ask": "Where in the unit did the political revolution and the industrial one meet?",
        "listenFor": "Japan built industry to make the nation strong; workers in industrial towns demanded the vote.",
        "ap": "A relationship between two kinds of evidence: the 6.C move, next."
      }
    },
    {
      "phase": "relate",
      "kind": "story-steps",
      "eyebrow": "VII · How Much Changed? · Argumentation 6.C, Model",
      "title": "Three ways evidence connects.",
      "template": {
        "steps": [
          {
            "label": "Led to",
            "text": "Coal and steam led to railroads and steamships, which led to cheap wheat for British workers."
          },
          {
            "label": "Same pattern",
            "text": "Railways reached the interior of Russia and the interior of India."
          },
          {
            "label": "A contrast",
            "key": true,
            "text": "Lancashire's power looms made cloth cheaper, yet a million Indians in one province still lived from the handloom in 1908."
          }
        ]
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Skill 6.C: relationships, not lists",
          "Led to: a chain of causes",
          "Same pattern: two places, one change",
          "Contrast: change beside continuity = extent",
          "Say the relationship word aloud"
        ],
        "land": [
          "The suggested skill, 6.C: use historical reasoning to explain relationships among pieces of historical evidence. A list of evidence is not an argument; the relationships are.",
          "Led to: a chain of causes (5.5: coal and steam engines, then railroads and steamships, then the Liverpool-Chicago wheat gap closing). Same pattern: two places showing one development (railways into the interiors of Russia and India). A contrast: a change set beside a continuity, which is what lets an answer say how much changed (5.4: Lancashire cloth beside India's handloom weavers).",
          "The three examples come from earlier Unit 5 topics on purpose: they are models, not answers to copy. Checkpoint 2, step 5, asks for the same move on the student's own change and response, usually \"led to\" or \"answered\": a change in daily life led to a call for change, or a reform answered a problem. A contrast (a change beside a continuity) is what lets them say how much changed.",
          "Push students to say the relationship word aloud: \"This led to that because ...\"; \"These show the same pattern, because both ...\"; \"This changed, but that kept going, because ...\""
        ],
        "ask": "Which relationship is most useful for saying how much changed?",
        "listenFor": "A contrast: a change set beside a continuity.",
        "ap": "Argumentation 6.C, modeled."
      },
      "kc": "Unit 5: Learning Objective K"
    },
    {
      "retelling": true,
      "phase": "retell",
      "kind": "split-matrix",
      "eyebrow": "Put It Together · Change and Answer",
      "title": "A new ladder, still a ladder.",
      "template": {
        "columns": [
          {
            "name": "What industry changed"
          },
          {
            "name": "Who answered, and how"
          },
          {
            "name": "What kept going"
          }
        ],
        "rows": [
          {
            "label": "The ladder",
            "cells": [
              "Middle class, working class",
              "Unions, parties; more men vote, 1867 and 1884",
              "Landed families on top; no votes for women"
            ]
          },
          {
            "label": "Work and home",
            "cells": [
              "Work left home, split by class",
              "Ten-hour law; Factory and Mines Acts; schools",
              "Women paid less, with fewer rights"
            ]
          },
          {
            "label": "Cities",
            "cells": [
              "Smoke, crowding, disease, crime",
              "New sewers, after 1858",
              "Many still poor in 1900"
            ]
          },
          {
            "label": "Old empires",
            "cells": [
              "Industrial powers grow stronger",
              "Tanzimat; Self-Strengthening",
              "Reform resisted from inside"
            ]
          }
        ],
        "result": {
          "label": "Redraw",
          "text": "Close your notes and redraw the table from memory."
        }
      },
      "notes": {
        "minutes": 3,
        "keys": [
          "Redraw it from memory: four rows, three columns",
          "Column 1 is 5.9; column 2 is 5.8",
          "Column 3 is the continuity 5.10 needs",
          "It is the shape of Checkpoint 2",
          "Myths: keep the history's \"and\""
        ],
        "land": [
          "The retelling slide. Students redraw it from memory: four rows, three columns. Reading across a row joins a 5.9 change to a 5.8 answer and to what kept going, the same moves Checkpoint 2 practices, which students make with their own evidence, details and claim.",
          "The table is retrieval, not a finished Checkpoint 2: Checkpoint 2 also asks for a claim, a detail for each part and a connection, in the student's own words. Do not read a row aloud as an answer to it.",
          "Correct the myths here if they come up (outline, Watch for). \"Middle-class women did not work\": they ran large households and servants, and many women's lives did not fit the ideal; the CED says \"increasingly limited.\" \"Industry ended the aristocracy\": Salisbury, a marquess, was prime minister in 1900. \"China and the Ottoman Empire refused to change\": both governments built arsenals, factories and schools, and the resistance came from inside. Each time, do not swing to the opposite mistake."
        ],
        "ask": "Which row changed working families' lives the most, and why?",
        "listenFor": "A judgment with both halves: a change, the answer to it, and what kept going.",
        "ap": "Learning objectives I and J joined, and the frame for objective K."
      }
    },
    {
      "phase": "synthesis",
      "kind": "close-retell",
      "eyebrow": "Put It Together · AP Synthesis, Topic 5.9",
      "kc": "Unit 5: Learning Objective J",
      "title": "Say it in one sentence: society.",
      "template": {
        "frame": "Industry made a ___ class and a working class; landed families kept their ___; working women and children took ___ jobs; middle-class women kept to the ___; and ___ grew too fast.",
        "words": [
          "middle",
          "power",
          "wage-earning",
          "home",
          "cities"
        ],
        "prompt": "Fill it in from memory, then add one example."
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Objective J, answered in one sentence",
          "Fill it from memory",
          "One example per part makes it AP"
        ],
        "land": [
          "Learning objective J: \"Explain how industrialization caused change in existing social hierarchies and standards of living.\" The sentence is the whole answer; one example per part (1832, the 1833 mill survey, Beeton, Manchester's life expectancy) makes it an AP answer."
        ],
        "ask": "Which part of the sentence is a continuity?",
        "listenFor": "Landed families who kept their power."
      }
    },
    {
      "phase": "synthesis2",
      "kind": "close-retell",
      "eyebrow": "Put It Together · AP Synthesis, Topic 5.8",
      "kc": "Unit 5: Learning Objective I",
      "title": "Say it in one sentence: calls for change.",
      "template": {
        "frame": "Workers formed ___ and parties; thinkers like ___ imagined a new society; governments passed ___; and outside powers pushed old empires to ___, against ___ inside.",
        "words": [
          "unions",
          "Marx",
          "reforms",
          "modernize",
          "resistance"
        ],
        "prompt": "Fill it in from memory, then add one example for each part."
      },
      "notes": {
        "minutes": 1,
        "keys": [
          "Objective I, answered in one sentence",
          "Fill it from memory",
          "Then one example for each part"
        ],
        "land": [
          "Learning objective I: the causes and effects of calls for changes in industrial societies, 1750 to 1900. Students fill it from memory, then add one example for each part."
        ],
        "ask": "Which part of your sentence is a cause, and which an effect?",
        "listenFor": "Effects in the frame: unions, new ideas, reforms, modernization and resistance. Causes students add: hard work, crowded cities, anger at who held power, outside pressure."
      }
    },
    {
      "phase": "worktime",
      "kind": "launch-pad",
      "eyebrow": "Work Time · Modules 05, 06, 08, 10",
      "title": "Now you judge it.",
      "footer": "In this order. One submission: Gather All My Work. Checkpoint 2 not finished in class? It is homework.",
      "template": {
        "modules": [
          {
            "code": "Module 05",
            "name": "Skill Builder",
            "note": "Two descriptions of Manchester.",
            "url": "../unit-5/lesson-5-89-industrial-society-and-calls-for-change.html#modules"
          },
          {
            "code": "Module 06",
            "name": "Checkpoint 1",
            "note": "On your own, no coach.",
            "url": "../unit-5/lesson-5-89-industrial-society-and-calls-for-change.html#modules"
          },
          {
            "code": "Module 08",
            "name": "Primary Source",
            "note": "Marx and Engels, 1848.",
            "url": "../unit-5/lesson-5-89-industrial-society-and-calls-for-change.html#modules"
          },
          {
            "code": "Module 10",
            "name": "Checkpoint 2",
            "note": "How much did industry change life? With Socrates.",
            "url": "../unit-5/lesson-5-89-industrial-society-and-calls-for-change.html#modules"
          }
        ]
      },
      "notes": {
        "minutes": 32,
        "keys": [
          "All four required today, in order",
          "Skill Builder: Engels and the directory (2.B)",
          "Checkpoint 1: no coach, feedback in the room",
          "Primary Source: the Manifesto, then 5.9's classes",
          "Checkpoint 2: change, response, continuity, judgment",
          "Gather All My Work: one Canvas submission"
        ],
        "land": [
          "The pilot routine (Jeff, 2026-12-19): 02 First & 10, 05 Skill Builder, 06 Checkpoint 1, 08 Primary Source and 10 Checkpoint 2, gathered with Gather All My Work into one Canvas submission. The First & 10 is done; these are the other four, in order.",
          "Skill Builder (2.B), the CED's own sample activity for 5.8: Engels and the Whellan directory on Manchester. Who made each, purpose and audience, how one of those explains the difference, and which is more accurate, with one fact from the lesson. Checkpoint 1 (independent, no coach): the two new classes, why women's lives split by class, what socialism meant and what Marx predicted, and why the Ottoman or Qing government modernized and who resisted. Primary Source: the Manifesto; question 2 needs 5.9's two classes and Manchester's growth, question 3 asks how British workers mostly answered by 1900.",
          "Checkpoint 2 (Continuity and Change), 5.10's question about working families: a claim on the extent of change; one change in daily life (5.9); one response, who pushed it and what it changed (5.8); one continuity; and how the change and the response connect. No student can earn full credit from one topic alone.",
          "Protect the independent writing time: Checkpoint 1 has no coach; Checkpoint 2 may use Socrates and finishes at home if needed. Early finishers: the Evidence Lab (Module 07), BeSurreal (Module 04) or BeInTheRoom (Module 09, the Housing Commission of 1884)."
        ],
        "ask": "Which change and which response will you use in Checkpoint 2?",
        "listenFor": "A specific change with a detail, a specific union, party or reform, and a continuity."
      }
    },
    {
      "phase": "close",
      "kind": "frame-subtitle",
      "eyebrow": "The Hand-off",
      "title": "New classes. Crowded cities. Calls for change. A new ladder, still a ladder.",
      "subtitle": "The Chartists on Kennington Common, London, 10 April 1848. Next, Unit 6: industrial states reach for raw materials and markets.",
      "notes": {
        "minutes": 1,
        "keys": [
          "Real photograph: Kennington Common, 1848",
          "Working people calling for change",
          "Hand-off to Unit 6"
        ],
        "land": [
          "The picture: William Edward Kilburn's daguerreotype of the Chartist meeting on Kennington Common, 10 April 1848, one of a pair Prince Albert bought (Royal Collection; verified for 5.8). Working people, in their thousands, calling for the vote.",
          "Hand-off to Unit 6: industrial states now needed raw materials and markets, and had new tools to take them."
        ],
        "ask": "Say today in one sentence, with one example from each topic.",
        "listenFor": "A change from 5.9, an answer from 5.8, and how much changed."
      }
    }
  ]
};
