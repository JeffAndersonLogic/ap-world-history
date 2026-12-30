'use strict';

/**
 * Topic 8.2, The Cold War: the deep reading.
 *
 * Rewritten 2026-12-30 from docs/TOPIC-8-2-STORY-DRAFT.md, for the topic rebuild. The
 * older chapter spent most of its length on Topic 8.3's work (alliances, deterrence,
 * proxy wars). The CED's job here is the ideological struggle, its causes and effects
 * (KC-6.2.IV.C.ii), and the people who promoted alternatives (KC-6.2.V.B). This
 * chapter follows one word, "democratic", through both.
 *
 * What it adds to the First & 10: the rest of the kitchen argument, what happened to
 * the election promised at Yalta, Czechoslovakia's two decisions about Marshall aid,
 * one building site with two captions, how a leaflet was read, the closed sessions at
 * Bandung, and the cotton mill that Ghana never got.
 */

module.exports = {
  topicKey: 't8-2',
  slug: 'topic-8-2-the-cold-war',
  sourceFile: 'deep-reading-topic-8-2-the-cold-war.html',
  lessonFile: 'lesson-8-2-the-cold-war.html',

  docTitle: 'BeHistorical | Deep Reading | Topic 8.2: Whose Democracy?',
  eyebrow: 'Topic 8.2 &nbsp;·&nbsp; Deep Reading &nbsp;·&nbsp; AP World History: Modern',
  titleHtml: 'Whose <em>Democracy?</em>',
  deck: `In <span class="num">1947</span> each of the two strongest countries in the world said that it stood for democracy and that the other one did not. This chapter follows that word through a kitchen, an election, a building site, a balloon and a conference hall, to a leader who said that he had learned from both sides and would follow neither.`,
  meta: ['Six sections', 'Moscow, Warsaw, Prague, Berlin, Bandung, New York, Tamale', 'Read alongside the First & 10'],
  footerNote: 'Topic 8.2 &nbsp;·&nbsp; Whose Democracy? &nbsp;·&nbsp; Companion to the First &amp; 10',

  howTo: {
    heading: 'How to Use This',
    intro: `Each section takes one part of the story further than the First & <span class="num">10</span> could. You do not have to read all six. Keep asking two questions as you go: What does this person mean by "free" or "democratic"? Who is not being asked?`,
    steps: [
      `<b>01 The rest of the argument:</b> what else was said in Moscow on <span class="num">24</span> July <span class="num">1959</span>.`,
      `<b>02 One word, two owners:</b> how both sides claimed "democracy."`,
      `<b>03 One building, two captions:</b> the Marshall Plan, seen from each side.`,
      `<b>04 A leaflet under the table:</b> the fight for people's minds.`,
      `<b>05 Behind closed doors:</b> how 29 governments agreed on one sentence.`,
      `<b>06 Something else:</b> what Sukarno and Nkrumah wanted, and what they got.`,
      `<b>Then the closing section</b>, which shows how to build an explanation of cause and effect.`
    ]
  },

  empires: [
    // ── 01 ────────────────────────────────────────────────────────────────────
    {
      id: 'argument',
      num: '01',
      accent: 'gold',
      name: 'The Rest of the Argument',
      navLabel: 'The argument',
      dates: '24 July 1959 &nbsp;·&nbsp; Moscow',
      thesis: `They were not arguing about which country had more bombs. They were arguing about which one could give people a better life.`,
      parts: [
        {
          heading: 'In front of the camera',
          blocks: [
            { p: `The day before the American exhibition opened to the public in Moscow, Vice President Richard Nixon showed the Soviet leader, Nikita Khrushchev, around it. They stopped at a new kind of machine: color television, with a recorder that could play a conversation back. Khrushchev was in the mood for a contest. America had existed for about <span class="num">150</span> years, he said, and the Soviet Union for almost <span class="num">42</span>. "... in another <span class="num">7</span> years we will be on the same level as America." As the Soviet Union passed it, he added, it would wave.` },
            { p: `Then he said what winning would mean. "Who can produce the most goods for the people, that system is better and it will win." It is a surprising sentence. An <span class="kt">ideology</span> is usually judged by its ideas. Khrushchev was offering to be judged by its shopping.` },
            { p: `He also saw a problem with the setting. "We are arguing on unequal ground. The camera is yours, you are speaking English and I am speaking Russian." He made Nixon promise that his words would be translated and shown in the United States. Both men knew that millions of people who were not in the room might be watching.` }
          ]
        },
        {
          heading: 'In the kitchen',
          blocks: [
            { p: `Later they reached the model house. Nixon said that an American steel worker could afford it: "... any steel worker could buy this house. They earn <span class="num">$3</span> an hour." Khrushchev answered that Soviet workers could afford houses too, and that American ones were built to last only twenty years, so that builders could sell new ones. "We build firmly. We build for our children and grandchildren."` },
            { p: `Look at what is underneath. Nixon's point is about choice: people want new things, and companies compete to make them. Khrushchev's point is about waste: a system that needs to keep selling will make things that do not last. Each man was describing a real feature of <span class="kt">capitalism</span>. One called it freedom, and the other called it a trick.` },
            { p: `Each man also left something out. In <span class="num">1959</span> many Soviet families still shared one apartment, and its kitchen, with other families. In the United States, many Black families who earned enough for a new house were refused one because of their race.` }
          ]
        },
        {
          heading: 'How do we know what they said?',
          blocks: [
            { p: `Not perfectly. The television recording covers the first part of the visit. For the kitchen, we depend on reporters who were pushing to hear, and on interpreters. The collection that prints the conversation warns that there is "no complete record" and that "versions vary." When you quote the kitchen argument, say which part you are quoting.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that the Cold War was only about weapons. Weapons matter, and Topic <span class="num">8.3</span> is about them. But the two sides also competed over houses, schools, music, medicine and washing machines, because each one was trying to prove that its way of life was the right one.` } }
          ]
        }
      ],
      useThis: {
        tool: `Audience. Nixon and Khrushchev were talking to each other and also to a camera. Choose one line from this section and decide which audience it was meant for. Then ask how it might have been different with no camera there.`,
        limit: `Two leaders showing off do not tell you how ordinary Soviet or American families lived. For that you would need other sources, such as letters, wages or prices.`,
        comparison: `Compare the world's fairs of the <span class="num">1800</span>s (Unit <span class="num">5</span>), where countries also used machines and buildings to show how modern and powerful they were.`
      },
      terms: [
        ['Ideology', 'A set of ideas about how a society should work.'],
        ['Capitalism', 'A system in which private people and companies own farms, factories and shops, and compete to sell.'],
        ['Advocate', 'Someone who speaks up for an idea.']
      ]
    },

    // ── 02 ────────────────────────────────────────────────────────────────────
    {
      id: 'word',
      num: '02',
      accent: 'rust',
      name: 'One Word, Two Owners',
      navLabel: 'One word',
      dates: '1945 to 1952 &nbsp;·&nbsp; Yalta, Warsaw, Washington',
      thesis: `In <span class="num">1947</span> neither Truman nor Zhdanov said that he was against democracy. That is why you have to ask what each man meant.`,
      parts: [
        {
          heading: 'A promise with a soft word in it',
          blocks: [
            { p: `In February <span class="num">1945</span> Franklin Roosevelt, Winston Churchill and Joseph Stalin met at Yalta. They promised that the peoples freed from Nazi Germany would be able "to create democratic institutions of their own choice." For Poland they promised "free and unfettered elections as soon as possible." <span class="kt">Unfettered</span> means without chains.` },
            { p: `All three signed. They did not agree about what they had signed. For Roosevelt and Churchill, a democracy was a country where people could vote a government out. For Stalin, a government was democratic if it served workers and was led by the party that spoke for them. By that measure, an election that a communist party lost had gone wrong.` }
          ]
        },
        {
          heading: 'Poland votes',
          blocks: [
            { p: `Poland's election came on <span class="num">19</span> January <span class="num">1947</span>. The communists and their partners ran together. One large party, the Polish People's Party, refused to join them and stood against them. People who were thought to be enemies of the new government could be struck off the list of voters. The official result gave the communists' group about <span class="num">80</span> percent. The result had been <span class="kt">falsified</span>, which means that the numbers were made up. A state institute in Poland that studies those years says so plainly.` },
            { p: `The new government did not call itself a dictatorship. It called itself a democracy. When Andrei Zhdanov described the Soviet side that September, he called these governments "the new democracies."` }
          ]
        },
        {
          heading: 'Truman\'s two ways of life',
          blocks: [
            { p: `President Harry Truman gave his own definition on <span class="num">12</span> March <span class="num">1947</span>. "One way of life is based upon the will of the majority, and is distinguished by free institutions, representative government, free elections, guarantees of individual liberty, freedom of speech and religion, and freedom from political oppression." The second, he said, "is based upon the will of a minority forcibly imposed upon the majority. It relies upon terror and oppression, a controlled press and radio; fixed elections, and the suppression of personal freedoms." He did not name the Soviet Union in those lines. Nobody needed him to.` },
            { p: `Read a little further back in the speech, and it gets less simple. He is asking for money for the government of Greece. "The Greek Government has been operating in an atmosphere of chaos and extremism," he tells Congress. "It has made mistakes." The United States was not helping Greece because its government was a perfect example of the first way of life. It was helping because the other side in the civil war was led by communists.` },
            { p: `There was a harder problem at home. In December <span class="num">1952</span> the United States government sent the Supreme Court a paper about separate schools for Black and white children. It gave a reason that had nothing to do with schools: "Racial discrimination furnishes grist for the Communist propaganda mills, and it raises doubts even among friendly nations as to the intensity of our devotion to the democratic faith." <span class="kt">Grist</span> is grain for a mill to grind. The government was saying that every "whites only" sign was a gift to the other side.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that both sides were the same because both of them used the word. In the United States a citizen could say in print that the country was breaking its promise, and could go to court over it. In the Soviet Union that could cost a person their freedom. A careful answer can name both failures and still see the difference.` } }
          ]
        }
      ],
      useThis: {
        tool: `One word, several speakers. When a source says "free," "democratic" or "the people," stop and write down what that speaker would count as an example. Two sources can use the same word and disagree completely.`,
        limit: `Speeches show what leaders wanted people to believe. They do not show what voters in Poland, or Black families in the American South, believed. Those people left sources too.`,
        comparison: `Compare the Atlantic Charter in Topic <span class="num">8.1</span>. "All peoples" sounded clear until people asked who was included.`
      },
      terms: [
        ['Unfettered', 'Free, without chains or limits.'],
        ['Falsified', 'Changed or made up in order to deceive.'],
        ['Authoritarian', 'Describes a government in which power is held at the top, and people cannot vote it out or safely oppose it.'],
        ['Grist', 'Grain that is ready to be ground in a mill; here, something useful to a person making an argument.']
      ]
    },

    // ── 03 ────────────────────────────────────────────────────────────────────
    {
      id: 'building',
      num: '03',
      accent: 'gold',
      name: 'One Building, Two Captions',
      navLabel: 'Two captions',
      dates: '1947 to 1952 &nbsp;·&nbsp; Prague, New York, Berlin',
      thesis: `Money can be help and pressure at the same time. The hard part is saying how much of each.`,
      parts: [
        {
          heading: 'Yes, and then no, in one week',
          blocks: [
            { p: `When the United States offered Europe money to rebuild, in June <span class="num">1947</span>, the offer was not closed to the East. Czechoslovakia wanted it. Its government included communists, but it had been elected, and most of its trade was with the West. On <span class="num">4</span> July the cabinet voted to send people to the planning meeting in Paris. Not one minister voted against it.` },
            { p: `Then a group of Czechoslovak ministers went to Moscow for talks. On <span class="num">9</span> July they asked Stalin about the meeting in Paris. He told them that the plan was a way to isolate the Soviet Union, and that Czechoslovakia must stay away from it. Within two days the cabinet in Prague met again. After a long debate it gave way and said no.` },
            { p: `So the line in your First & <span class="num">10</span>, that the Soviet Union "kept the governments of Eastern Europe out," has a week of history inside it. Seven months later, in February <span class="num">1948</span>, communists took full control of Czechoslovakia.` }
          ]
        },
        {
          heading: 'Two explanations of one plan',
          blocks: [
            { p: `George Marshall, the American secretary of state, had said that the policy was "directed not against any country or doctrine but against hunger, poverty, desperation, and chaos." A <span class="kt">doctrine</span> is a set of beliefs. In the next sentence he said what he hoped would follow: conditions "in which free institutions can exist."` },
            { p: `In September Andrei Vyshinsky answered for the Soviet Union at the United Nations. The plan, he said, "will mean placing European countries under the economic and political control of the United States." He called it "an attempt to split Europe into two camps."` },
            { p: `You do not have to choose one and throw the other away. American leaders really were worried about hunger. They also believed that hungry people might turn to communism. Truman had said so: "The seeds of totalitarian regimes are nurtured by misery and want." <span class="kt">Totalitarian</span> means controlling every part of life. The help was real, and it had a political purpose. The Soviet complaint had a point in it, and it came from a government that was itself taking control of its neighbors.` }
          ]
        },
        {
          heading: 'A building site in Berlin',
          blocks: [
            { p: `By <span class="num">1949</span> Germany was two states. The city of Berlin, deep inside the communist East, was split as well. In February <span class="num">1952</span> the East German news agency sent out a picture of a hotel going up on a main street in West Berlin. (The photographer's name was not recorded.) In the picture there is a big board. It tells people walking past that the work is being done with help from the Marshall Plan.` },
            { p: `The news agency gave the picture a caption of its own. It said that "there is money for this too." Hotels, banks and business buildings were "going up with American capital," it said, while people living in <span class="kt">Nissen huts</span> were "left with nothing." (The words are our translation from German.) A Nissen hut is a shelter made from a curved sheet of metal. After the war many people who had lost their homes lived in them.` },
            { p: `The board and the caption are about the same bricks. The board leaves out the people in the huts. The caption leaves out who else was being helped. Neither one is exactly a lie.` }
          ]
        }
      ],
      useThis: {
        tool: `Two sources, one object. Ask what each source chose to point at, and what it chose not to mention. The gap between them is often more useful than either one alone.`,
        limit: `One photograph cannot tell you whether the Marshall Plan worked, or how many people in Berlin still lived in huts. You would need numbers for that.`,
        comparison: `Compare foreign loans before the First World War (Topic <span class="num">6.5</span>), when money from richer countries also came with questions about control.`
      },
      terms: [
        ['Doctrine', 'A set of beliefs, or a main rule for how a government will act.'],
        ['Totalitarian', 'Describes a government that tries to control every part of people\'s lives.'],
        ['Nissen hut', 'A quick shelter made from a curved sheet of metal, first built for soldiers.'],
        ['Capital', 'Money used to start or build something that is meant to make more money.']
      ]
    },

    // ── 04 ────────────────────────────────────────────────────────────────────
    {
      id: 'leaflet',
      num: '04',
      accent: 'rust',
      name: 'A Leaflet Under the Table',
      navLabel: 'The leaflet',
      dates: '1949 to 1956 &nbsp;·&nbsp; Munich, Prague',
      thesis: `A government that sends fighter jets after a piece of paper has told you what it is afraid of.`,
      parts: [
        {
          heading: 'A group that was not what it said',
          blocks: [
            { p: `In <span class="num">1949</span> a new organization appeared in New York. It was called the National Committee for a Free Europe. It said that it was private, a club of Americans who loved freedom. It gave work to people who had escaped from Eastern Europe, and it ran a radio station, Radio Free Europe, which spoke to listeners across the iron curtain in their own languages.` },
            { p: `Most of the money came from the American government, through its spy agency, the <span class="kt">CIA</span>. That was kept secret for years. The people who wrote and read the news were often <span class="kt">émigrés</span>, people who had left their countries for political reasons, and many of them believed in every word. The station did not tell its listeners who was paying.` }
          ]
        },
        {
          heading: 'The wind from the west',
          blocks: [
            { p: `Radio signals can be jammed. The communist governments sent out howls and buzzing on the same frequencies, so that people could not hear. In <span class="num">1951</span> someone thought of the wind, which high up over central Europe usually blows from west to east. From fields in West Germany, workers let go of balloons carrying leaflets, posters and books.` },
            { p: `One man in Czechoslovakia remembered later how he read his. He was in a restaurant with three friends. One of them, who worked on the railroad, "handed me something under the table." He put it in his pocket, and after a while he went to the restroom, locked the door, and took it out. "One after the other, friends disappeared into the restroom to read the leaflets." It made them feel, he said, "that the free world had not forgotten us."` },
            { p: `Think about what that story shows. The paper was thin and the news on it may have been old. What mattered was the locked door. In a country where the state decided what could be printed, reading was a risk, and taking the risk together was a small act of <span class="kt">dissent</span>, which means open or quiet disagreement with those in power.` }
          ]
        },
        {
          heading: 'What did it change?',
          blocks: [
            { p: `That is harder to say. The balloons did not bring down a government. In <span class="num">1956</span> people in Hungary rose against theirs, and Soviet troops crushed them. Many Hungarians had thought that help from the West was coming, and some of them blamed what they had heard on the radio. Some governments sent food and medicine, but no Western army came. The last balloons flew that year. Words sent across a border can give people hope. They can also give them hope of something that the sender does not plan to do.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not use "propaganda" to mean "lies told by the other side." <span class="kt">Propaganda</span> is material made to push people toward a belief. It can contain true facts, and both superpowers made it. Ask who paid for it, whom it was for and what it leaves out.` } }
          ]
        }
      ],
      useThis: {
        tool: `Purpose and reader. For any leaflet, broadcast or poster, separate two questions: what did the people who made it want, and what did the people who received it do with it? The answers are often different.`,
        limit: `The story of the restaurant was remembered years later, by someone who welcomed the leaflets. People who were afraid of them, or did not care, are harder to hear.`,
        comparison: `Compare the printed pamphlets of the Protestant Reformation (Unit <span class="num">3</span>). There too, cheap paper crossed borders that rulers were trying to close.`
      },
      terms: [
        ['CIA', 'The Central Intelligence Agency, the main spy agency of the United States, set up in 1947.'],
        ['Émigré', 'Someone who has left their country, usually for political reasons.'],
        ['Dissent', 'Disagreement with people in power.'],
        ['Propaganda', 'Material made to push people toward a belief.']
      ]
    },

    // ── 05 ────────────────────────────────────────────────────────────────────
    {
      id: 'closed-doors',
      num: '05',
      accent: 'gold',
      name: 'Behind Closed Doors',
      navLabel: 'Closed doors',
      dates: '18 to 24 April 1955 &nbsp;·&nbsp; Bandung, Indonesia',
      thesis: `Twenty-nine governments had one rule: nothing would be decided unless everyone agreed.`,
      parts: [
        {
          heading: 'Getting ready',
          blocks: [
            { p: `Bandung is a city in the hills of Java. In the spring of <span class="num">1955</span> Indonesia got it ready for visitors. The government took over seventeen hotels and more than two hundred vehicles. An American minister and peace campaigner, Homer Jack, was there, and he wrote down the shopping list, which included <span class="num">3,500</span> blankets, <span class="num">15,000</span> dinner sets and <span class="num">100,000</span> cigarettes. A country that had won its independence from the Dutch only a few years earlier was about to welcome the leaders of more than half the world's people.` },
            { p: `It had not been the superpowers' idea. The prime ministers of Burma, Ceylon (now Sri Lanka), India, Indonesia and Pakistan had planned it. They invited governments with very different friends. Communist China came, and so did Japan. The Gold Coast came, although it was still a British colony, and its leading delegate stood out in a woven yellow robe. Three men from South Africa came to watch. They spoke for groups that were fighting a government in which most of the people had no vote.` }
          ]
        },
        {
          heading: 'Whose colonialism?',
          blocks: [
            { p: `Almost every speaker in the big hall condemned colonialism and racism. But the Cold War had come into the hall too. Turkey, Pakistan, Thailand and the Philippines defended their treaties with the West, and some speakers warned against communism. In the closed meetings the argument came to a head. Sir John Kotelawala, the prime minister of Ceylon, asked a question that some people there did not want to hear. "... if we are united in our opposition to colonialism, should it not be our duty openly to declare our opposition to Soviet colonialism as much as to Western imperialism?" He meant Eastern Europe.` },
            { p: `Turkey, Pakistan, Iraq, Iran, the Philippines and several others liked the idea. India and Burma did not. They said that attacking one another's political systems would lead nowhere. China was in a difficult place, because it was an ally of the Soviet Union. Its leader at the conference, Zhou Enlai, had already told the hall: "The Chinese Delegation has come here to seek common ground, and not to create divergence." <span class="kt">Divergence</span> means moving apart.` },
            { p: `For days nobody could find words that all <span class="num">29</span> would accept. In the end they chose a phrase that each side could read in its own way. They declared that "colonialism in all its manifestations is an evil which should speedily be brought to an end." A <span class="kt">manifestation</span> is a form in which something shows itself. If you thought that Soviet control of Hungary was colonialism, the sentence covered it. If you did not, you could sign it anyway.` }
          ]
        },
        {
          heading: 'Friends with armies',
          blocks: [
            { p: `The other argument was about <span class="kt">alliances</span>. Jawaharlal Nehru of India was against joining either superpower's side. The delegate from Iraq answered that his was a small country, and that it needed a treaty to make it stronger. The delegate from the Philippines said much the same. If you were weak, they were saying, staying alone was not brave. It was dangerous.` },
            { p: `Again the final text has room in it for both. It says that every nation has a right "to defend itself singly or collectively," which means alone or with others. A few lines later it says that such arrangements should not be used "to serve the particular interests of any of the big powers."` },
            { p: `It would be easy to laugh at sentences like these. But look at who managed to sign them: governments that were tied to Washington, governments that were tied to Moscow, and governments that wanted to be tied to nobody. They did it without either superpower in the room.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that Bandung created the Non-Aligned Movement, or that the countries at Bandung were neutral. Several had security treaties with Western powers, and China had a military alliance with the Soviet Union. The movement began six years later, at Belgrade, with a different list of members. Bandung came first and helped to make it possible.` } }
          ]
        }
      ],
      useThis: {
        tool: `Read a joint statement for its seams. When many people sign one text, look for the phrase that is wide enough for all of them, such as "in all its manifestations." Ask what argument it is covering.`,
        limit: `The closed meetings were not open to the public. A few of the speeches, such as Nehru's, were printed later. Much of the rest comes from reporters and delegates who talked afterward, and each of them had a side.`,
        comparison: `Compare the Paris peace conference of <span class="num">1919</span>. There too, people from many colonies wanted to be heard, but a few powerful countries made the decisions.`
      },
      terms: [
        ['Divergence', 'Moving apart.'],
        ['Manifestation', 'A form in which something shows itself.'],
        ['Alliance', 'An agreement between countries to help one another, often in war.'],
        ['Delegate', 'A person sent to speak for a country or group.']
      ]
    },

    // ── 06 ────────────────────────────────────────────────────────────────────
    {
      id: 'something-else',
      num: '06',
      accent: 'rust',
      name: 'Something Else',
      navLabel: 'Something else',
      dates: '1945 to 1966 &nbsp;·&nbsp; Jakarta, New York, Accra, Tamale',
      thesis: `Saying no to two powerful friends is the first half of the work. The second half is saying what you want instead.`,
      parts: [
        {
          heading: 'Lincoln and Lenin',
          blocks: [
            { p: `When Sukarno spoke at the United Nations on <span class="num">30</span> September <span class="num">1960</span>, he did not say that America and the Soviet Union had nothing to teach. "We have been inspired by Lincoln and by Lenin ...," he told them, and he named others too. He quoted the Declaration of Independence. He spoke warmly of Karl Marx. Then he said, "We follow neither the liberal conception nor the communist conception. Why should we? Out of our own experience and out of our own history there has evolved something else ..."` },
            { p: `He called the something else <span class="kt">Pancasila</span>, the five principles. (The record spells it "Pancha Shila.") He had first set them out in June <span class="num">1945</span>, before Indonesia was independent. They were belief in God, nationalism, internationalism, democracy and social justice. Indonesia had thousands of islands and hundreds of languages, and its people were Muslims, Christians, Hindus, Buddhists and more. He wanted five ideas that all of them could stand on. Some of them sound like Washington and some like Moscow. But he said that they did not come straight from either one. They had been part of Indonesian life, he said, "perhaps for centuries."` }
          ]
        },
        {
          heading: 'The fourth principle',
          blocks: [
            { p: `The fourth principle on his list was democracy. But in March of that same year he had shut down the parliament that Indonesians had elected, and he had chosen the members of a new one himself. He argued that voting by majority, with parties fighting each other, was a Western habit that was tearing the country apart. Indonesian democracy, he said, should mean talking until people agreed, with a leader to guide them. He called it <span class="kt">guided democracy</span>.` },
            { p: `So here is the word from the start of this chapter, in a third mouth. Some Indonesians believed him. Others lost their seats, their newspapers or their freedom. Being right about the superpowers did not settle how he should treat his own people.` }
          ]
        },
        {
          heading: 'A dam and a mill',
          blocks: [
            { p: `Kwame Nkrumah of Ghana wanted electricity and factories. For a great dam on the Volta River he needed foreign money, and the United States, Britain and the World Bank agreed to lend part of it. For other plans he turned to the Soviet Union. In <span class="num">1962</span> Ghana chose Tamale, a town in the north, as the place where Soviet engineers would work on a cotton mill.` },
            { p: `The dam was finished. The mill never got past the plans. There were arguments about water, power, cost and the health of the workers, and the date kept moving. In February <span class="num">1966</span> soldiers threw Nkrumah out while he was on his way to China. That October a London newspaper reported that a specialist was coming to Ghana to help build a cotton mill at Tamale. He was from Texas.` },
            { p: `The story is almost too neat, so be careful with it. It does not prove that non-alignment failed. Ghana got its dam. But it does show how hard it was to keep two rich and jealous helpers on either side of you, and how quickly the choice could be made by somebody else.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that non-aligned countries had no opinion. Nkrumah did use the word "neutrality," but he called it "positive neutrality," and he meant acting for peace. These leaders spoke often and loudly, against colonial rule, against nuclear tests and against racial discrimination. Not taking a side in one quarrel is different from having nothing to say.` } }
          ]
        }
      ],
      useThis: {
        tool: `Against and instead. For any person who opposes something, make two columns. Put what they were against in the first and what they wanted to build in the second. If the second column is empty, keep reading.`,
        limit: `Leaders speak for a country, but not for everyone in it. Sukarno and Nkrumah both had opponents at home, and both of them silenced some of those opponents.`,
        comparison: `Compare the leaders of Meiji Japan (Topic <span class="num">5.6</span>), who also studied powerful foreign countries, took what they thought was useful, and called the result their own.`
      },
      terms: [
        ['Pancasila', 'The five principles that Sukarno set out for Indonesia: belief in God, nationalism, internationalism, democracy and social justice.'],
        ['Guided democracy', 'Sukarno\'s name for his system, in which a strong leader took the place of an elected parliament.'],
        ['Non-aligned', 'Not lined up with either superpower.']
      ]
    }
  ],

  closing: {
    heading: 'Explaining Causes and Effects',
    navLabel: 'Causes and effects',
    intro: `Four short cards on the parts of a good explanation. Each one tells you what to look for and leaves the last step to you.`,
    pairs: [
      {
        category: 'Cause',
        title: 'Why then?',
        body: `The two ideologies had disliked each other since <span class="num">1917</span>. A good cause explains timing. Ask what was true after the war that had not been true before it, and give it a date or a number.`
      },
      {
        category: 'Connection',
        title: 'How did the causes work together?',
        body: `Two causes in a list are only a list. Try taking one away. If the other would not have been enough by itself, you have found out something about how they worked together. Then write the sentence that says so.`
      },
      {
        category: 'Effect',
        title: 'Who was changed?',
        body: `An effect happens to somebody, somewhere. "The world became tense" could be written about almost any year. A cabinet in Prague that says yes and then no in one week belongs to this one.`
      },
      {
        category: 'Limit',
        title: 'What does your explanation leave out?',
        body: `Two superpowers did not decide everything. Some people used the rivalry, some ignored it and some refused it. A strong answer can say where the superpowers' plans ran into somebody else's.`
      }
    ]
  }
};
