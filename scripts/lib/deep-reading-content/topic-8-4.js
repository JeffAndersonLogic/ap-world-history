'use strict';

/**
 * Topic 8.4, Spread of Communism After 1900: the deep reading.
 *
 * Rewritten 2026-12-31 from docs/TOPIC-8-4-STORY-DRAFT.md, for the topic rebuild. It
 * follows one question through six places: who gets the land, and who decides?
 *
 * What it adds to the First & 10: Edgar Snow's train and what a frightened speaker can
 * tell us, how a land reform meeting worked and why it turned violent, Peng Dehuai's
 * journey before his letter, the words of Ethiopia's land law and what happened in the
 * north, Kerala's 28 months, and two leaders who were not communists: a king who sold
 * villages, and a president whose law named capitalism.
 */

const n = (x) => `<span class="num">${x}</span>`;

module.exports = {
  topicKey: 't8-4',
  slug: 'topic-8-4-spread-of-communism',
  sourceFile: 'deep-reading-topic-8-4-spread-of-communism.html',
  lessonFile: 'lesson-8-4-spread-of-communism.html',

  docTitle: 'BeHistorical | Deep Reading | Topic 8.4: Land, and Who Holds It',
  eyebrow: 'Topic 8.4 &nbsp;·&nbsp; Deep Reading &nbsp;·&nbsp; AP World History: Modern',
  titleHtml: 'Land, and Who <em>Holds</em> It',
  deck: `A promise of land can bring down a government. Keeping the promise is harder. This chapter follows the fight over land through six scenes: a night train in China, a village meeting, a mountain resort where a general wrote a letter, the farms of Ethiopia, a state in India where communists won an election, and two countries whose leaders were not communists at all.`,
  meta: ['Six sections', 'China, Ethiopia, Kerala, Iran, Guatemala', 'Read alongside the First & 10'],
  footerNote: 'Topic 8.4 &nbsp;·&nbsp; Land, and Who Holds It &nbsp;·&nbsp; Companion to the First &amp; 10',

  howTo: {
    heading: 'How to Use This',
    intro: `Each section takes one part of the story further than the First & ${n(10)} could. You do not have to read all six. Keep asking two questions as you go: Who decided? Who was left out?`,
    steps: [
      `<b>01 A stranger on a train:</b> what people said about the Communists when somebody might be listening.`,
      `<b>02 The meeting:</b> how land changed hands in a Chinese village, and why it turned violent.`,
      `<b>03 The general who counted:</b> what Peng Dehuai saw before he wrote his letter.`,
      `<b>04 A law that ended rent:</b> Ethiopia, and two halves of one country.`,
      `<b>05 The communists who won an election:</b> Kerala, in India.`,
      `<b>06 A king and a president:</b> Iran and Guatemala.`,
      `<b>Then the closing section</b>, which shows how to build an explanation of cause and effect.`
    ]
  },

  empires: [
    // ── 01 ────────────────────────────────────────────────────────────────────
    {
      id: 'train',
      num: '01',
      accent: 'gold',
      name: 'A Stranger on a Train',
      navLabel: 'The train',
      dates: '1936 &nbsp;·&nbsp; Northern China',
      thesis: `In a country where some opinions are dangerous, the way a person speaks can tell you as much as the words.`,
      parts: [
        {
          heading: 'A forbidden trip',
          blocks: [
            { p: `In ${n(1936)} an American reporter named Edgar Snow climbed aboard an old train at midnight. He was on his way to a part of China that almost no foreign reporter had seen: the poor hills of the northwest, where the Communists had ended their Long March the year before. The Nationalist government was trying to wipe them out. It did not want people to read about them.` },
            { p: `In the morning Snow talked with the other people in his part of the train. One was a young man on his way home to Sichuan, a province in the southwest. The other was a handsome old man with a thin gray beard, who sat drinking tea. The young man said that there were bandits near his home. Snow asked if he meant "Reds," the Communists. No, said the young man, he meant bandits. But did the newspapers not call the Reds bandits too? They have to, the young man explained. They are ordered to.` }
          ]
        },
        {
          heading: 'Before the glance, and after it',
          blocks: [
            { p: `Then Snow asked whether people feared the Reds. "Well, that depends," the young man answered. "The rich men fear them, and the landlords, and the officials and tax-collectors, yes. But the peasants do not fear them. Sometimes they welcome them."` },
            { p: `Snow noticed what happened next. The young man looked in a worried way at the old man, who was listening hard and pretending not to. And he changed his tune. The farmers, he said, were "too ignorant to understand that the Reds only want to use them."` },
            { p: `But the young man also knew some facts. His father had written to him that in one part of Sichuan the Reds had ended the very high interest charged on loans, stopped the opium trade and shared out the land. "They have principles, all right," he said. "But they are wicked men. They kill too many people." Then the old man spoke for the first time. "They don't kill enough!" he said. The train was coming to Snow's stop, and he never found out what the old man meant.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that all of China's farmers supported the Communists, or that none did. Ask how one young man on a train could know.` } }
          ]
        },
        {
          heading: 'A book with a purpose',
          blocks: [
            { p: `Snow reached the Communist area and talked with Mao Zedong for many hours. His book, <i>Red Star Over China</i>, came out in ${n('1937')} in Britain. It gave readers in the West their first long look at Mao, and it was a friendly one. The Communists had wanted a foreign reporter to come. They chose what to show him, and they knew that their words would travel.` },
            { p: `That does not make the book useless. Snow's later chapters, about his visit to the Communists' own territory, show very well how they wished to be seen in ${n(1936)}. They cannot show how people were treated when no reporter was in the room.` }
          ]
        }
      ],
      useThis: {
        tool: `Audience. Look for the person who is listening. Put your finger on the place where the young man changes his tune. What did he do just before that, and who could hear him?`,
        limit: `Ask how the young man's words reached you. How many people did they pass through first, and what did each of them want?`,
        comparison: `Compare the page from <i>Peking Review</i> in ${n(1958)}, which was also written in English for readers far away.`
      },
      terms: [
        ['Peasant', 'A farmer in the countryside. Mao divided peasants into three groups: poor, middle and rich.'],
        ['Audience', 'The people a source was made for. They shape what it says and what it leaves out.'],
        ['Reds', 'A nickname for communists, from the color of their flag.']
      ]
    },

    // ── 02 ────────────────────────────────────────────────────────────────────
    {
      id: 'meeting',
      num: '02',
      accent: 'rust',
      name: 'The Meeting',
      navLabel: 'The meeting',
      dates: '1950 to 1953 &nbsp;·&nbsp; Villages across China',
      thesis: `The Communists could have handed out land from an office. They wanted farmers to take it themselves, in front of everybody.`,
      parts: [
        {
          heading: 'Sorting a village',
          blocks: [
            { p: `The land law of June ${n(1950)} promised to end the system of landlords and to give their land to people who had little or none. First somebody had to say who was who. A small group sent by the Party, called a <b>work team</b>, came to the village. It talked with the poorest families. Then every household was given a label: landlord, rich peasant, middle peasant, poor peasant, or hired laborer.` },
            { p: `The label decided what you would lose or gain. It was also hard to escape. Children carried their family's label for years afterward, on school forms and job papers.` }
          ]
        },
        {
          heading: 'Speaking bitterness',
          blocks: [
            { p: `Then came the meeting. Farmers were asked to stand up in front of the village and tell what the landlord had done to them: the rent in a bad year, the debt that never ended, a beating, a daughter taken away as a servant. The Party called this <b>speaking bitterness</b>. Some people were telling the truth in public for the first time in their lives.` },
            { p: `There was a reason for doing it this way. A farmer who quietly received a plot might give it back if the landlord returned. A farmer who had stood up and accused him could not. The meeting tied people to the new government.` },
            { p: `It also turned violent. Accused people were beaten, and many were killed. Some were cruel men whom the village hated. Some were people who owned only a little more than their neighbors, or who had made an enemy. Nobody kept an exact count. Many historians' estimates run from hundreds of thousands to two million, and a few run higher.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Land reform was not the Great Leap Forward. In ${n(1950)} families <i>received</i> land. The communes came in ${n(1958)}, when the state took control of it. If you mix them up, you lose the turn in the story.` } }
          ]
        },
        {
          heading: 'A few good years',
          blocks: [
            { p: `By the spring of ${n(1953)} the government said that land had gone to ${n(300)} million people. In many villages life got better. The fighting was over. A family that no longer paid rent could keep more of what it grew.` },
            { p: `But a very small farm is easy to lose, and the government had plans of its own. It wanted factories, and it meant to pay for them with grain. From ${n(1953)} farmers had to sell a set amount to the state at a price that the state chose. Families were asked to share tools and animals, then to join small shared farms, then bigger ones. In ${n(1955)} Mao complained that this was moving too slowly. A year later nearly every farm family had been brought in.` },
            { p: `Some farmers killed and ate their oxen before the shared farm could take them. It was a quiet kind of protest, and it left fewer animals to pull the plows.` }
          ]
        }
      ],
      useThis: {
        tool: `Ask why a government chooses a method, not only what it did. Public meetings were slower than orders from an office. What did the Communists gain from them?`,
        limit: `Many accounts of these meetings were written by the winners. Others were told decades later by people who had suffered. Each kind can leave something out.`,
        comparison: `Compare Vietnam, where communists began the same kind of campaign in ${n(1953)} with advice from China, and where in ${n(1956)} the party admitted serious mistakes.`
      },
      terms: [
        ['Work team', 'A small group sent by the Party to a village to carry out a policy.'],
        ['Collective', 'A large farm that many families work together, and that officials manage.'],
        ['Procurement', 'Here, the grain that the state made farmers sell to it.']
      ]
    },

    // ── 03 ────────────────────────────────────────────────────────────────────
    {
      id: 'general',
      num: '03',
      accent: 'slate',
      name: 'The General Who Counted',
      navLabel: 'The general',
      dates: 'December 1958 to July 1959 &nbsp;·&nbsp; Hunan and Lushan',
      thesis: `Peng Dehuai did not disagree with the revolution. He disagreed with a number.`,
      parts: [
        {
          heading: 'A tour of the villages',
          blocks: [
            { p: `Peng Dehuai was born poor in Hunan Province. He had been on the Long March, and he had commanded China's army in Korea. By ${n(1958)} he was minister of defense. That winter, at a meeting of leaders, some people said that China had grown more than ${n(500)} million tons of grain. Peng said that he doubted it. One of the others politely criticized him: "Commander, you seem to have doubts on everything ..."` },
            { p: `So he went to look. In his home county he found that the harvest was smaller than the reports said, because so many workers had been sent away that the crops had not been gathered properly. In another county he visited an exhibition that proudly compared the two years. Somebody had switched the numbers. The good harvest of ${n(1957)} was shown as ${n(1958)}, and the poor one of ${n(1958)} was shown as ${n(1957)}. "To make up figures like this," he wrote later, "was something horrifying."` },
            { p: `He sent a telegram to the capital. The state, he said, should buy ${n(45)} million tons that year and not ${n(60)} million. For ${n(1958)} the state took about ${n(52)} million, from a harvest far smaller than it believed. In ${n(1959)} it took about ${n(64)} million.` }
          ]
        },
        {
          heading: 'A letter on a mountain',
          blocks: [
            { p: `In July ${n(1959)} China's leaders met at Lushan, a cool resort in the mountains. The meeting was supposed to correct mistakes. Even Mao had been saying so. In April he had written to officials all over the country: "State exactly how much you have harvested and refrain from making false statements ..."` },
            { p: `On ${n(14)} July Peng wrote Mao a private letter. It began with praise, and it blamed nobody by name. He even counted himself among the people who had been carried away. But it said plainly that leaders had believed in a harvest that did not exist. "Though we were poor," he wrote, "we lived as if we were rich."` },
            { p: `Two days later Mao had the letter printed and given to everyone at the meeting. A week after that he attacked it. Peng was called the head of a group working against the Party. He lost his post, and he never got it back.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that Mao never knew the numbers were false. He warned about false reports in April. The harder question is what officials learned in July, when they saw what happened to the man who had said the same thing about the whole campaign.` } }
          ]
        },
        {
          heading: 'What the silence cost',
          blocks: [
            { p: `After Lushan a new hunt began, for people who thought as Peng did. Officials who had started to report honest figures stopped. In one county of Henan Province, Guangshan, they reported a harvest of about ${n('239,000')} tons. The real one was about ${n('88,000')}. The state's share was set at ${n('75,500')}. When farmers could not deliver that much, officials said that they must be hiding grain, and searched for it by force.` },
            { p: `People tried to send word. In the prefecture around Guangshan the post offices held back more than ${n('12,000')} letters. So the capital heard late, and heard little. This is what historians mean when they say that the famine was mostly made by decisions. A dry summer is not a decision. Taking most of the harvest is one, and so is stopping the letters.` }
          ]
        }
      ],
      useThis: {
        tool: `Read a careful letter slowly. Peng's praise is there for a reason. Ask what he needed the reader to feel before he came to the hard part.`,
        limit: `Much of this section comes from Peng's own memoirs. He wrote them after his fall, to defend himself. That is a reason to check them against other sources, not a reason to throw them out.`,
        comparison: `Compare the false harvest in Macheng County in ${n(1958)}. One number was printed on a front page. The other had to be whispered.`
      },
      terms: [
        ['Memoir', 'A person\'s own written account of their life.'],
        ['Campaign', 'Here, an organized push by the Party to get everybody to do something.'],
        ['Famine', 'A time when many people in a place do not have enough food and large numbers die.']
      ]
    },

    // ── 04 ────────────────────────────────────────────────────────────────────
    {
      id: 'ethiopia',
      num: '04',
      accent: 'gold',
      name: 'A Law That Ended Rent',
      navLabel: 'Ethiopia',
      dates: '1973 to 1985 &nbsp;·&nbsp; Ethiopia',
      thesis: `The same law can free a farmer in one place and frighten a farmer in another.`,
      parts: [
        {
          heading: 'An emperor falls',
          blocks: [
            { p: `Haile Selassie had ruled Ethiopia, as regent and then as emperor, for more than half a century. In ${n(1973)} a famine killed tens of thousands of people in the northeast, while his government kept quiet about it. Students had been marching for years behind the slogan "Land to the tiller." A <b>tiller</b> is a person who works the soil.` },
            { p: `In ${n(1974)} soldiers angry about their own pay and conditions rose up. A committee of soldiers and junior officers, called the <b>Derg</b>, took power step by step, and in September it removed the emperor. Most of its members were not communists when they began. They were looking for an idea to rule by. By the end of the year they had announced that Ethiopia would be a socialist country.` }
          ]
        },
        {
          heading: 'What the law said',
          blocks: [
            { p: `The land law of March ${n(1975)} went very far. It opened with reasons. A person's "right, honour, status and standard of living," it said, "is determined by his relation to the land." Then came the orders. All land in the countryside was now "the collective property of the Ethiopian people." Nobody could own it privately. In the areas where landlords had owned the land, no family could be given more than ten hectares, which is about ${n(25)} acres. Tenants would never pay a landowner again, and most people were not allowed to hire workers.` },
            { p: `The government sent tens of thousands of students out to the villages to help set up farmers' associations, which would share out the plots.` }
          ]
        },
        {
          heading: 'South and north',
          blocks: [
            { p: `In the south many farmers were tenants, and some handed over half of what they grew. For them the law was a great day. In much of the north it was not. There, families already had a right to a share of the land that their ancestors had farmed. They had no landlord to be freed from. They heard a government far away say that the land was no longer theirs.` },
            { p: `Mengistu Haile Mariam became the most powerful leader in February ${n(1977)}, after he had the Derg's chairman and other rivals killed. His last big rival was shot that November. Thousands of his opponents died too, in a campaign that he called the Red Terror. In the countryside the state made farmers sell it grain at low prices. It was fighting wars against rebels in the north, and it burned crops and closed markets in areas that it did not control.` },
            { p: `When the rains failed in the early ${n('1980')}s, people there had nothing to fall back on. At least ${n('400,000')} died between ${n(1983)} and ${n(1985)}. That number does not count the people who died in what came next. Between late ${n(1984)} and early ${n(1988)} the government moved some ${n('600,000')} people to the south and west, many of them by force. It said that this was to help them. Investigators later judged that more than half of the deaths in the famine could be traced to what the government did.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write only that "drought caused the famine." Drought was one cause. So were the wars, the grain that farmers were made to sell, and the closed markets. Rain does not decide who may buy food.` } }
          ]
        }
      ],
      useThis: {
        tool: `Split the effects. "What did the law do to farmers?" has no single answer. Ask it once for a tenant in the south and once for a family in the north.`,
        limit: `A law tells you what a government ordered. It does not tell you what happened in a village.`,
        comparison: `Compare China. In both countries tenants were freed from landlords first, and a government's demand for grain came later.`
      },
      terms: [
        ['Derg', 'The committee of soldiers that ruled Ethiopia after 1974. The word means "committee."'],
        ['Hectare', 'A measure of land, about two and a half acres.'],
        ['Socialism', 'A system in which the government or the community, not private owners, controls land and big businesses.']
      ]
    },

    // ── 05 ────────────────────────────────────────────────────────────────────
    {
      id: 'kerala',
      num: '05',
      accent: 'rust',
      name: 'The Communists Who Won an Election',
      navLabel: 'Kerala',
      dates: '1957 to 1970 &nbsp;·&nbsp; Kerala, southwest India',
      thesis: `In Kerala the fight over land went through ballot boxes, courts and street protests, and it took thirteen years.`,
      parts: [
        {
          heading: 'Six days',
          blocks: [
            { p: `Kerala is a green, crowded strip of land on India's southwest coast. It became a state in ${n(1956)}. In its first election, in ${n(1957)}, voters chose the Communist Party of India to form the government. It was one of the first times anywhere that communists had come to power by winning an election. The new leader, E. M. S. Namboodiripad, came from a family of landowners.` },
            { p: `His government was sworn in on ${n(5)} April. Six days later it made an order that landlords could no longer throw tenants off the land. The bigger law took longer. It let tenants buy the fields they rented at a fair price, set a limit on how much land one family could hold, and left out some kinds of land, such as big tea and rubber estates.` }
          ]
        },
        {
          heading: 'Dismissed',
          blocks: [
            { p: `Landowners fought the plan. So did churches and other groups, who were angry about a second law, on how private schools were run. In ${n(1959)} huge crowds marched and filled the jails, and police fired on some protesters. The state assembly passed the land bill that June.` },
            { p: `On ${n(31)} July the national government in Delhi removed Kerala's government from office. It said that law and order had broken down. Supporters of the government said that voters had chosen it, and that Delhi had no business sending it home. The land bill never became law in that form.` }
          ]
        },
        {
          heading: 'A long way to a small plot',
          blocks: [
            { p: `The question came back. Later governments passed weaker laws, and a court threw one of them out. Landowners used the delay to sell or divide their land. In ${n(1967)} a group of parties led by communists won again, and a stronger law was passed. It took full effect on ${n(1)} January ${n(1970)}. In time about ${n('1.3')} million tenants became owners of land they had rented. But not every tenant was poor, and not every tenant worked in the field. Some had hired laborers to do it, and a small group of larger tenants received much of the land.` },
            { p: `Who was left out? Farm workers. Many came from the castes that had always been treated worst. They had never rented a field, so there was no field for them to claim. About ${n('300,000')} families did win the small plot around their hut, up to a tenth of an acre, and less in the towns. It was not a farm. But nobody could threaten to throw them out of their home for asking for better pay.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that "India became communist." Kerala is one state. The national government was not communist, and in ${n(1959)} it was the one that sent Kerala's communists home.` } }
          ]
        }
      ],
      useThis: {
        tool: `Follow the delay. Between the first order, in ${n(1957)}, and the law that lasted, in ${n(1970)}, who gained from every extra year?`,
        limit: `"${n('1.3')} million tenants" tells you how many gained. It does not tell you how much land each one got, or how many were thrown out while the lawyers argued.`,
        comparison: `Compare China. Both land reforms were led by communists. One could be stopped by a court, an election or a national government, and one could not.`
      },
      terms: [
        ['Caste', 'In India, a social group that a person is born into. Some castes were treated as lower than others.'],
        ['Land ceiling', 'A legal limit on how much land one family may hold.'],
        ['Coalition', 'A group of parties that join together to govern.']
      ]
    },

    // ── 06 ────────────────────────────────────────────────────────────────────
    {
      id: 'two',
      num: '06',
      accent: 'slate',
      name: 'A King and a President',
      navLabel: 'King and president',
      dates: '1952 to 1970s &nbsp;·&nbsp; Guatemala and Iran',
      thesis: `Two leaders who were not communists shared out land, and each had a reason of his own.`,
      parts: [
        {
          heading: 'A law with the word "capitalist" in it',
          blocks: [
            { p: `In Guatemala about ${n(2)} percent of the people controlled more than ${n(70)} percent of the farmland. Much of it was not even being used. In June ${n(1952)} President Jacobo Árbenz signed a land law. Its first article says that it means to end the old, "feudal" way of owning land and to bring in "capitalist methods of production in agriculture." He wanted small farmers who would grow more, earn more and buy more.` },
            { p: `The law was aimed mainly at unused land on large estates. Land that owners rented out, and farms that the government owned, could be shared out too. Private owners were paid in bonds, which are promises to pay later. The price was the value that the owners had given for their own taxes. Árbenz lost some of his own land too. By ${n(1954)} about ${n('100,000')} families had received plots.` },
            { p: `The largest private landowner was the United Fruit Company, an American firm that grew bananas. For years it had told the tax office that its land was worth very little. Now it was offered that same low price, and it said that this was unfair. Árbenz also had communists among his advisers and friends, and that worried Washington too. Historians still argue about which mattered more, the company or the communists. In June ${n(1954)} rebels organized by the CIA overthrew him. The new rulers gave most of the land back to its old owners.` }
          ]
        },
        {
          heading: 'A king who sold villages',
          blocks: [
            { p: `In Iran a landowner's wealth was counted in villages. Families who farmed there gave up a large part of each harvest. A land law of ${n(1960)} had done little. In January ${n(1962)} a much stronger one said that, in most cases, a big landowner could keep only one village. The government bought the rest and sold them to the people who already farmed them, who would pay a little every year.` },
            { p: `The shah, Mohammad Reza Pahlavi, made the plan his own. In January ${n(1963)} he put it to a national vote, with five other reforms, the right of women to vote among them. He called it the <b>White Revolution</b>. The name was a message: a revolution without blood, made by a king so that there would never be a red one. He also hoped that thankful farmers would take the place of powerful landowners, who had often stood in his way.` },
            { p: `Close to two million families of tenants and sharecroppers gained land. But about four in ten of the new farms were smaller than two hectares, too small to live on. And more than a third of village families got nothing at all, mostly because they had never held the right to farm a plot. Over the next years many of them moved to the edges of the cities to look for work. A religious leader, Ruhollah Khomeini, spoke out against the shah's program and his rule. In June ${n(1963)} he was arrested, and crowds filled the streets. Sixteen years later he would lead a different revolution.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that sharing out land always means communism. The course says that these movements were "sometimes advocating communism or socialism." Iran and Guatemala are why the word "sometimes" is there.` } }
          ]
        }
      ],
      useThis: {
        tool: `Motive. Árbenz wanted more small businesses on the land. The shah wanted to stop a revolution. Look at what each leader hoped to gain, and then at what he got.`,
        limit: `The words of a law or the name of a program are what a leader wanted people to hear. "White Revolution" is a slogan as well as an event.`,
        comparison: `Compare Topic ${n('8.3')}, where you met Guatemala as a story about the Cold War. It is the same coup. This time, look at who had the land the year before it, and the year after.`
      },
      terms: [
        ['Bond', 'A written promise to pay back money later, with interest.'],
        ['Sharecropper', 'A farmer who pays for the use of land with part of the crop.'],
        ['White Revolution', 'The shah of Iran\'s program of reforms, land reform included, from 1963.']
      ]
    }
  ],

  closing: {
    heading: 'Building a Cause and an Effect',
    navLabel: 'Cause and effect',
    intro: 'Four short cards on the parts of a good explanation. Each one tells you what to look for and leaves the last step to you.',
    pairs: [
      {
        category: 'Cause',
        title: 'What was already wrong?',
        body: `Look for the trouble that had been there for years: who owned the land, who worked it, and what the second group paid the first. This kind of cause explains why people wanted a change. It does not explain why the change came when it did.`
      },
      {
        category: 'Trigger',
        title: 'Why then?',
        body: `Look for the thing that opened the door: a war, a famine, an election, a soldiers' revolt. Ask what it did to the people who had been keeping the door shut.`
      },
      {
        category: 'Effect',
        title: 'For whom?',
        body: `"It helped farmers" is too big to be true. Name a group. Then name a group next door to it for which the answer is different.`
      },
      {
        category: 'Control',
        title: 'Who had the last word afterward?',
        body: `Getting land is one step. Being able to keep it, and to decide what to plant, is another. Go back through China, Ethiopia, Kerala, Iran and Guatemala and ask who could take the land away again.`
      }
    ]
  }
};
