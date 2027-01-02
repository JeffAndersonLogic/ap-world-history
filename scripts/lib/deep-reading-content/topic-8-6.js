'use strict';

/**
 * Topic 8.6, Newly Independent States: the deep reading.
 *
 * Rewritten 2027-01-01 from docs/TOPIC-8-6-STORY-DRAFT.md, for the topic rebuild. It follows
 * three real keys and one journey without a return: Lahore 1947, Jerusalem 1948, Baghdad 1951
 * and Nubia 1964. Each section rests on one person's account, and says whose it is.
 *
 * What it adds to the First & 10: the two tellings of the grandmother's keys, and the empty
 * house in Delhi that her daughter's family moved into; the second set of keys in Jerusalem;
 * one boy's road from Baghdad to a tent in Israel; and a last walk through a Nubian village.
 */

const n = (x) => `<span class="num">${x}</span>`;

module.exports = {
  topicKey: 't8-6',
  slug: 'topic-8-6-newly-independent-states',
  sourceFile: 'deep-reading-topic-8-6-newly-independent-states.html',
  lessonFile: 'lesson-8-6-newly-independent-states.html',

  docTitle: 'BeHistorical | Deep Reading | Topic 8.6: Three Keys and a One-Way Ticket',
  eyebrow: 'Topic 8.6 &nbsp;·&nbsp; Deep Reading &nbsp;·&nbsp; AP World History: Modern',
  titleHtml: 'Three Keys and a <em>One-Way Ticket</em>',
  deck: `Big numbers are hard to picture. Fourteen and a half million people. Seven hundred thousand people. This chapter goes the other way. It follows four families, one at a time, out of four front doors. Each of them left because a government, a border or a war had changed the country around the house. Ask the same things of each one: who decided, what did they take, and who had the house afterward?`,
  meta: ['Four sections', 'Lahore, Jerusalem, Baghdad, Nubia', 'Read alongside the First & 10'],
  footerNote: 'Topic 8.6 &nbsp;·&nbsp; Three Keys and a One-Way Ticket &nbsp;·&nbsp; Companion to the First &amp; 10',

  howTo: {
    heading: 'How to Use This',
    intro: `Each section rests on one person's memory, and tells you whose. One memory cannot prove what happened to millions of people. It can show you what to ask about them. You do not have to read all four.`,
    steps: [
      `<b>01 The key that was told twice:</b> Lahore, ${n(1947)}, and a house in Delhi.`,
      `<b>02 Two sets of keys:</b> Jerusalem, ${n(1948)}.`,
      `<b>03 The one-way ticket:</b> Baghdad, ${n(1950)}.`,
      `<b>04 The last look:</b> Nubia, ${n(1964)}.`,
      `<b>Then the closing section</b>, which shows how to put a change and a continuity in one argument.`
    ]
  },

  empires: [
    {
      id: 'lahore',
      num: '01',
      accent: 'gold',
      name: 'The Key That Was Told Twice',
      navLabel: 'Lahore',
      dates: 'August 1947 &nbsp;·&nbsp; Lahore and Delhi',
      thesis: `A family story can change each time it is told and still tell you something true.`,
      parts: [
        {
          heading: 'Two tellings',
          blocks: [
            { p: `The writer Ritu Menon has told the story of her grandmother more than once. In ${n(2017)}, in a newspaper, she wrote that her grandmother had been told to leave Lahore and had refused. The city, she believed, would surely go to India. Only after the rioting began, and it became clear that it might not, did she go. She "locked up her house, tucked her keys into her waist and walked out."` },
            { p: `In another essay the keys do not go with her. She leaves behind a year's supply of grain, jars of pickles, all her clothes, and, with a neighbor, "her house keys." She says that she will "return soon."` },
            { p: `Which is right? Perhaps both are. She may have had the keys at her waist as she walked out, and handed them over at a neighbor's door. We cannot tell. Menon was not there. She is telling what her family told her. But look at what stays the same in both. She left a year's supply of food in the house, and she thought that she would be back.` },
            { note: { kind: 'howknow', label: 'How we know', html: `When two tellings of one story differ, do not throw both away. List what changes and what does not. The part that does not change is often the part that mattered most to the family.` } }
          ]
        },
        {
          heading: 'The other empty house',
          blocks: [
            { p: `After Lahore she had no home of her own. She lived with one son and then with the other, and moved when they moved. She had run a large house as she chose. Now, her granddaughter wrote, "she no longer had control of her life." Her advice to the girl was always the same: "earn your own money."` },
            { p: `There is another house in this story. One of the grandmother's daughters came to live in Delhi, in a <i>haveli</i>, a large old house built around a courtyard. Menon calls it "abandoned." She does not say who had left it. In those months many thousands of Muslim families were leaving Delhi for Pakistan, and refugees from Pakistan were moving into the houses that they left.` },
            { p: `So one family lost a house in one city and found a roof in another, and the roof had belonged to somebody else. The government of each new country made rules about such houses. In the end, for most families, the move was for good, and the keys no longer mattered.` }
          ]
        }
      ],
      useThis: {
        tool: `Two houses, one line. For any family that moved in ${n(1947)}, ask about two houses: the one that they left, and the one that they came to. Who was in each of them a year later?`,
        limit: `This was a family with a large house, servants and relatives in Delhi. Millions of people had none of these. Hundreds of thousands lived in camps, some of them for years.`,
        comparison: `Compare section ${n('02')}. There, too, somebody was asked to look after the keys.`
      },
      terms: [
        ['Partition', 'Dividing one land into separate states.'],
        ['Haveli', 'A large old house in South Asia, built around a courtyard.'],
        ['Refugee', 'A person who has been forced to leave their home or country.']
      ]
    },

    {
      id: 'jerusalem',
      num: '02',
      accent: 'rust',
      name: 'Two Sets of Keys',
      navLabel: 'Jerusalem',
      dates: 'January to April 1948 &nbsp;·&nbsp; Qatamon, Jerusalem',
      thesis: `A neighborhood does not empty in a day. It empties one family at a time, and each one that goes makes it harder for the next to stay.`,
      parts: [
        {
          heading: 'The first set of keys',
          blocks: [
            { p: `Qatamon was a neighborhood of stone houses and gardens in the west of Jerusalem. Most of the people there were Palestinian Arabs, many of them Christians. Ghada Karmi, who was eight, lived there with her parents, her sister, her brother and a dog called Rex.` },
            { p: `In the winter of ${n(1948)} the fighting between Jews and Arabs came into their streets. In early January Jewish fighters blew up a hotel close by. Families began to go. One of them belonged to Emily, a good friend of Ghada's mother. Before she left, she gave the Karmis the keys to her house, which was in a safer street, in case they needed it. "It will be over," Emily told her friend. "It must end soon, and we'll be back."` },
            { p: `By the end of March the Karmis were sleeping on the floor most nights. Shells and bullets kept them awake.` }
          ]
        },
        {
          heading: 'The second set',
          blocks: [
            { p: `On ${n(9)} April Jewish fighters attacked Deir Yassin, a village on the edge of the city, and killed about a hundred people, women and children among them. The news went from house to house. "It's not safe here any more," Ghada's father told the family, "not after Deir Yassin."` },
            { p: `Late that month a taxi came. Ghada's mother had packed a few summer clothes. "We won't be gone for long," she kept saying. She gave her own house key to Fatima, who had worked for the family for years. Ghada's father planned to take them to Damascus, in Syria, and be back at work in two or three days. "Mind you look after the house until I come back," he told Fatima. Ghada wanted to run in for her teddy bear. There was no time. The dog stayed, too.` },
            { p: `They never saw Fatima again. Her village fell that summer, and she became a refugee herself. Israel held the west of the city, and the families who had left it could not come home. Years later, as an adult, Ghada Karmi found the house. Other people were living in it. When somebody asked her how that had felt, she said: "The people who we were at that time were dead."` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that Palestinians "sold" or "gave up" these houses in ${n(1948)}, and do not write that every family was marched out by soldiers. Some were driven out. Others, like this one, fled from the fighting and from what they had heard, and were then not allowed back. A strong answer can hold both.` } }
          ]
        }
      ],
      useThis: {
        tool: `Order the reasons by date. January: a bomb, and the first neighbors go. February and March: more go. April: news of a massacre. Late April: a taxi. Which one was the last straw, and would it have been enough alone?`,
        limit: `Karmi wrote this as an adult, more than fifty years later, and she speaks for the Palestinian cause. Her family could not even agree on the day that they left. Use it as good evidence of how leaving felt, and look to other sources for dates and numbers.`,
        comparison: `Compare section ${n('03')}. In the same years Jewish families were leaving an Arab city. What is alike about the two, and what is not?`
      },
      terms: [
        ['Nakba', 'Arabic for "catastrophe." What Palestinians call the loss of their homes and their country in 1948.'],
        ['Displacement', 'Being forced out of your home.']
      ]
    },

    {
      id: 'baghdad',
      num: '03',
      accent: 'sage',
      name: 'The One-Way Ticket',
      navLabel: 'Baghdad',
      dates: '1950 &nbsp;·&nbsp; Baghdad and Israel',
      thesis: `One government said, "You may go, but you may not come back." Another said, "Welcome," and had only a tent to offer.`,
      parts: [
        {
          heading: 'A very old community',
          blocks: [
            { p: `Jews had lived in Iraq for more than ${n('2,000')} years. In the early ${n('1900s')} many did well there, as traders, doctors, musicians and officials. Then it got worse. In June ${n(1941)} a mob in Baghdad killed more than a hundred Jews in two days. One of those who lived through it was a baby, Farouk Sayig, whose parents hid with their neighbors.` },
            { p: `After ${n(1948)}, when Iraq's army fought in the war against Israel, many Iraqis treated their Jewish neighbors as enemies. Jews were arrested. Many lost their jobs. In March ${n(1950)} the government passed a law: a Jew could leave Iraq, if he or she gave up being an Iraqi citizen, and could never return.` },
            { p: `At first only a few signed up. The first planes left that May. Within a year more than ${n('100,000')} people had signed.` }
          ]
        },
        {
          heading: 'The line at the airport',
          blocks: [
            { p: `Farouk was ten when his family left. "We took a taxi to the airport and I remember that there was a very long line at the entrance," he said. "We barely had anything on us, no money or gold, because we didn't have anything." The family was poor. The plane broke down on the way, and they waited in Cyprus for two days.` },
            { p: `In Israel they were given new names. Farouk Sayig became Baruch Meiri. They were also given a tent, in a transit camp with too little clean water. His father, a jeweler in Baghdad, was sent to do farm work. Then came a winter of storms. "The tent, which was our house, drifted into the Ayalon River," Baruch said, "and we were left with nothing."` },
            { p: `Families who were still waiting in Baghdad lost more. In March ${n(1951)} a second law froze the property of everyone who had signed up to leave. People with shops and houses found that they could not sell them.` },
            { p: `The Sayigs got a real house a few years later. The boy grew up, delivered newspapers and became a journalist. He told this story when he was eighty.` },
            { p: `Not everyone tells it in the same way. Some Iraqi Jews remember that they longed to go to Israel. Others remember a country that they had loved and that had turned on them. Some were angry for years about the camps. Historians still argue about how much was fear, how much was hope, and how much was the work of governments and of Zionist groups who wanted the Jews of Iraq to come.` }
          ]
        }
      ],
      useThis: {
        tool: `Push and pull. A push drives people out of a place, and a pull draws them to another. Sort what you have just read into the two. Then ask which ones a government made.`,
        limit: `He told this at eighty, to a news agency, for an anniversary of the airlift. Use it for how leaving felt, and look elsewhere for numbers. Be careful with one more thing. It is tempting to add up two groups of refugees and call it even. They were different people, and neither had chosen the other's loss. Explain each movement by its own causes.`,
        comparison: `Compare section ${n('01')}. India and Pakistan also had to house people who arrived with very little. Where did they put them?`
      },
      terms: [
        ['Resettlement', 'Being settled in a new home.'],
        ['Citizen', 'A person who belongs to a country by law, with rights there.'],
        ['Transit camp', 'A camp meant for a short stay. In Hebrew, <i>ma\'abara</i>.']
      ]
    },

    {
      id: 'nubia',
      num: '04',
      accent: 'gold',
      name: 'The Last Look',
      navLabel: 'Nubia',
      dates: '1964 &nbsp;·&nbsp; Near Wadi Halfa, Sudan',
      thesis: `No border moved here, and no war came. A new government wanted a dam, and the dam needed a valley.`,
      parts: [
        {
          heading: 'A dog called Lion',
          blocks: [
            { p: `Nubia lies along the Nile, across the border between Egypt and Sudan. Egypt's High Dam would turn it into the bottom of a lake. Egypt and Sudan agreed on that in ${n(1959)}, and nobody asked the people who lived there. In October ${n(1960)} Nubians in the town of Wadi Halfa marched against the plan. Sudan was ruled by generals then, and they put the town under martial law, which means that soldiers were in charge. Early in ${n(1964)} trains came to take them hundreds of miles away, to a dry plain in the east called Khashm el-Girba.` },
            { p: `Abdallah al-Hassan was thirteen, at a boarding school. The boys were told to wait there until their own train came. He slipped out anyway, to see his village once more. Most of it was empty. A pack of dogs barked at him from far off. One came running. It was Asad, his uncle's dog, whose name means "lion." He had been left behind.` },
            { p: `The two of them walked home together and looked into one house after another. There were clothes on the floors, and toys, and shoes, and things from the kitchens. When he had to go back, the dog would not leave him. He had to drive it away. He could still see that, he said, more than fifty years later.` }
          ]
        },
        {
          heading: 'What you take out of a door',
          blocks: [
            { p: `When a train was ready, many people got off again for a last look at home. Some took out the wooden keys of their front doors and carried them away. Then they went to the graves, to pray. People who would leave on a later train stood beside the track and called to the ones who were going: "Have a peaceful journey."` },
            { p: `In the new place the villages kept their old names. A number was added to each one.` },
            { p: `For some years afterward the tops of the minarets and the palm trees stood out above the water. Then they fell.` },
            { p: `The dam did a great deal of good. It held back floods, carried Egypt through dry years and brought electric light to villages that had never had it. Both things are true, and the people who got the light were mostly not the people who lost the houses.` },
            { p: `One question to carry with you. When an empire moved people to make room for its plans, we call it colonial rule. What should we call it when a new country does the same thing to its own citizens?` }
          ]
        }
      ],
      useThis: {
        tool: `Who gains, who pays? Draw two columns for any big plan: a dam, a bank, a village plan. Write names of groups in each one, not just "the country."`,
        limit: `This is one man's memory of being thirteen, told to a magazine in Sudan. It tells us little about how the decision was made, or about the Nubians of Egypt.`,
        comparison: `Compare Tanzania in the First & ${n(10)}. There, too, a government moved its own people for the sake of a better future.`
      },
      terms: [
        ['Aswan High Dam', 'The giant dam on the Nile that Egypt finished in 1970.'],
        ['Minaret', 'The tower of a mosque, from which people are called to prayer.']
      ]
    }
  ],

  closing: {
    heading: 'Building a Change and a Continuity',
    navLabel: 'Change and continuity',
    intro: 'Four short cards on the parts of a good answer. Each one tells you what to look for and leaves the last step to you.',
    pairs: [
      {
        category: 'Before',
        title: 'Who held the key?',
        body: `You cannot show a change without a starting point. Name who was in charge of the thing before: a border, a house, a canal, a price. A date helps.`
      },
      {
        category: 'After',
        title: 'Who holds it now?',
        body: `Name the new holder, and say how it changed hands: by a vote, a war, a law, a sale. "It changed" is not enough.`
      },
      {
        category: 'Still',
        title: 'What kept going?',
        body: `Look for the thing that nobody announced: the same crop, the same road, the same people with little say. Then write one sentence with the word <i>still</i>.`
      },
      {
        category: 'Because',
        title: 'Why did that part not change?',
        body: `This is the step that people leave out. Was it too costly, too useful to somebody, or too hard to undo? Give the fact that makes you think so.`
      }
    ]
  }
};
