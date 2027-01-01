'use strict';

/**
 * Topic 8.5, Decolonization After 1900: the deep reading.
 *
 * Rewritten 2026-12-31 from docs/TOPIC-8-5-STORY-DRAFT.md, for the topic rebuild. It
 * follows one object through six places: the ballot. Who was asked, what was the
 * question, and what happened when a vote was promised and never held?
 *
 * What it adds to the First & 10: the two weeks in which Guinea's party members pushed
 * their leader to a No, the referendum promised to Vietnam in 1946, the Asante demand for
 * a federation in the Gold Coast, the rigged Algerian election of 1948, the Indian
 * elections of 1946, and the Cree vote inside Québec in 1995.
 */

const n = (x) => `<span class="num">${x}</span>`;

module.exports = {
  topicKey: 't8-5',
  slug: 'topic-8-5-decolonization',
  sourceFile: 'deep-reading-topic-8-5-decolonization.html',
  lessonFile: 'lesson-8-5-decolonization.html',

  docTitle: 'BeHistorical | Deep Reading | Topic 8.5: Six Ballots',
  eyebrow: 'Topic 8.5 &nbsp;·&nbsp; Deep Reading &nbsp;·&nbsp; AP World History: Modern',
  titleHtml: 'Six <em>Ballots</em>',
  deck: `A ballot looks fair. Everybody gets the same slip of paper. But somebody decides when there will be a vote, who may take part, and what the question says. This chapter follows six votes from the end of empire: one that a crowd pushed for, one that was promised and never held, one won from a prison cell, one that was rigged, one whose winners could not agree on what it meant, and one held by a people who had not been asked.`,
  meta: ['Six sections', 'Guinea, Vietnam, the Gold Coast, Algeria, India, Québec', 'Read alongside the First & 10'],
  footerNote: 'Topic 8.5 &nbsp;·&nbsp; Six Ballots &nbsp;·&nbsp; Companion to the First &amp; 10',

  howTo: {
    heading: 'How to Use This',
    intro: `Each section takes one part of the story further than the First & ${n(10)} could. You do not have to read all six. For each vote, ask three questions: Who wrote the question? Who could answer it? Who was left out?`,
    steps: [
      `<b>01 Two weeks in September:</b> who decided on Guinea's No, the leader or the party members?`,
      `<b>02 The vote that never came:</b> what France promised Vietnam in ${n(1946)}.`,
      `<b>03 The prisoner who won:</b> the Gold Coast, and people there who wanted something else.`,
      `<b>04 The stuffed box:</b> an election in Algeria, six years before the war.`,
      `<b>05 One country, or two?</b> India votes in ${n(1946)}.`,
      `<b>06 A vote inside a vote:</b> Québec, and the Cree.`,
      `<b>Then the closing section</b>, which shows how to build a comparison.`
    ]
  },

  empires: [
    // ── 01 ────────────────────────────────────────────────────────────────────
    {
      id: 'guinea',
      num: '01',
      accent: 'gold',
      name: 'Two Weeks in September',
      navLabel: 'Guinea',
      dates: 'September 1958 &nbsp;·&nbsp; Conakry, Guinea',
      thesis: `Leaders are remembered for the choice. One historian argues that in Guinea the people behind the leader pushed him to it.`,
      parts: [
        {
          heading: 'A leader who had not decided',
          blocks: [
            { p: `The best-known scene of Guinea's vote has one man in it: Ahmed Sékou Touré, giving away his unused Yes. It is a good scene. It can also mislead you, because it makes the No look like one man's idea.` },
            { p: `Touré had been a union leader before he led Guinea's largest party. In the summer of ${n(1958)} he did not call for a No. He asked France to change its new constitution, so that a colony that said Yes could still become independent later. For weeks he kept everybody guessing.` }
          ]
        },
        {
          heading: 'The people who had',
          blocks: [
            { p: `Others in Guinea had already decided. Students, teachers, railway workers and union members had been asking for independence, and not only for more self-rule, for about two years. Officials wrote it down in their reports. In early September ${n(1958)} students went to see Touré and pressed him to choose.` },
            { p: `On ${n(10)} and ${n(11)} September the women's wing and the youth wing of his own party came out for No. On ${n(14)} September about ${n(680)} party members from towns, neighborhoods and villages met in Conakry. Leaders from the other French colonies had sent important people to talk them out of it. The members voted No anyway. The vote of the whole country was two weeks away.` },
            { p: `The historian Elizabeth Schmidt, who studied the French police files and talked with people who had been there, says that Guinea's leaders were pushed from below. That gives us a different picture from the one with a single man at a voting booth.` },
            { p: `Not every source agrees about the order. Mamadou Dia, a leader from Senegal, went to see Touré on ${n(6)} September (some papers say ${n(9)} September). He remembered Touré saying that it was too late, and that he had already taken his position in public. If Dia remembered it correctly, Touré had chosen before the women's and youth wings spoke.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that Sékou Touré gave Guinea its independence. He led the party, and he spoke for the No with great skill. The members had voted for it before the country did.` } }
          ]
        },
        {
          heading: 'What the No cost, and what came after',
          blocks: [
            { p: `France kept its word about independence. It also kept its word about "consequences." Aid stopped. French officials were called home, most of them within two months.` },
            { p: `Then there is the harder part of the story. Touré ruled Guinea until his death in ${n(1984)}. He allowed no other party. His government put thousands of people in prison camps, and many of them died there. Some of those people had voted No with him. Being free of an empire and being free at home are two different things.` }
          ]
        }
      ],
      useThis: {
        tool: `Whose decision? When a source names one leader, put everyone's choice in order by date. Here you have ${n(6)}, ${n(10)} and ${n(11)}, ${n(14)} and ${n(28)} September. Then ask how we know each date.`,
        limit: `Much of what we know about the students and unions comes from French police reports. Ask what a police officer would notice, and what he would miss.`,
        comparison: `Compare the Gold Coast in section ${n('03')}. There, too, a party had many members who wanted to move faster than older leaders did.`
      },
      terms: [
        ['Referendum', 'A vote by the people on one question.'],
        ['Constitution', 'The basic law that says how a country is governed.'],
        ['Autonomy', 'Ruling yourself in most things while still belonging to something larger.']
      ]
    },

    // ── 02 ────────────────────────────────────────────────────────────────────
    {
      id: 'vietnam',
      num: '02',
      accent: 'rust',
      name: 'The Vote That Never Came',
      navLabel: 'Vietnam',
      dates: '1946 &nbsp;·&nbsp; Hanoi, Paris and Haiphong',
      thesis: `A promise to ask the people can calm a quarrel for a while. When the asking never happens, the quarrel comes back.`,
      parts: [
        {
          heading: 'A paper with a ballot in it',
          blocks: [
            { p: `On ${n(6)} March ${n(1946)}, in Hanoi, Ho Chi Minh signed a short agreement with a French official, Jean Sainteny. You have met its first promise: France recognized Vietnam as "a free state, having its own government, parliament, army and treasury," inside the French Union.` },
            { p: `The second promise gets less attention. France had split Vietnam into three parts. Ho Chi Minh wanted one country. So the paper said that the people themselves would settle it, "through a referendum," and that France would accept what they decided. In return French soldiers could come back to the north, for a limited time.` },
            { p: `Many Vietnamese were angry. Why let French soldiers in at all? Ho Chi Minh had a large Chinese army in the north of his country and a French army on its way. He had no strong friend. He had written to the president of the United States for help several times since the fall, and he had heard nothing.` }
          ]
        },
        {
          heading: 'How a promise dies',
          blocks: [
            { p: `The richest part of Vietnam was the south, with its rice and its rubber. In June, while Ho Chi Minh was on his way to France for more talks, the French high official in Saigon announced a separate government for the south. Nobody there had voted for it. The referendum had been answered before it was asked.` },
            { p: `The talks in France went on all summer and failed. In September Ho Chi Minh signed one more small agreement, so that he would not go home with nothing. In November a quarrel broke out in the port of Haiphong over who had the right to collect taxes on goods coming in. French ships and guns shelled the city. Thousands of people may have died. Estimates run from a few hundred to more than ${n('6,000')}, and nobody made a careful count.` },
            { p: `There had been fighting in the south since September ${n(1945)}. Now it spread. In December the Vietnamese army attacked the French in Hanoi, and the whole country was at war. It lasted until ${n(1954)}. The vote on one Vietnam was never held.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that Vietnam chose war instead of talks. In ${n(1946)} there were talks for nine months. There was also fighting in the south. Ask why the talks failed, and who gave up what.` } }
          ]
        },
        {
          heading: 'A second promise',
          blocks: [
            { p: `It happened again. When the war with France ended in ${n(1954)}, the agreements made at Geneva split the country for a time and promised elections in ${n(1956)} to join it together. Those elections were not held either. The government in the south refused, and the United States backed it. You met the war that followed in Topic ${n('8.3')}.` }
          ]
        }
      ],
      useThis: {
        tool: `Follow the promise. Write down what each side was promised in March, and what had happened to each promise by December.`,
        limit: `The agreement is a page long and leaves big words, such as "free," without a meaning. That may be why both sides could sign it.`,
        comparison: `Compare Guinea in ${n(1958)}. It took France twelve more years, and a lost war, to put independence on a ballot.`
      },
      terms: [
        ['French Union', 'The name France gave its empire in 1946. It promised its members more say, with France still in charge.'],
        ['Free state', 'The words used for Vietnam in the agreement of March 1946. The two sides never agreed on what they meant.'],
        ['Haiphong', 'The main port of northern Vietnam.']
      ]
    },

    // ── 03 ────────────────────────────────────────────────────────────────────
    {
      id: 'goldcoast',
      num: '03',
      accent: 'slate',
      name: 'The Prisoner Who Won',
      navLabel: 'The Gold Coast',
      dates: '1948 to 1957 &nbsp;·&nbsp; The Gold Coast, now Ghana',
      thesis: `An election can make a government talk to a man whom it has locked up. It cannot make everyone in the country agree with him.`,
      parts: [
        {
          heading: 'Not in the plan',
          blocks: [
            { p: `After the shootings and riots of ${n(1948)}, Britain decided to offer the Gold Coast a larger share in its own government. A committee of well-known African lawyers and chiefs helped to write a new constitution. There would be an election. A British governor would keep the last word.` },
            { p: `Kwame Nkrumah called the plan a fraud. He had broken with the older leaders in ${n(1949)}, because they said "self-government within the shortest possible time" and he said "<i>now</i>." His party drew market women, young clerks, drivers and farmers. In January ${n(1950)} it called people to stop work and stop buying British goods. The governor, Charles Arden-Clarke, had Nkrumah arrested. He was sentenced to three years.` },
            { p: `The election went ahead in February ${n(1951)}. Nkrumah's party ran it from outside the prison walls while he ran for a seat from inside. It won ${n(34)} of the ${n(38)} seats that were open to election by the people. (In the towns voters chose their member. In the countryside they chose electors, and the electors chose the member.) In Accra, where ${n('23,122')} people voted and two members were chosen, he came first of six with ${n('20,780')} votes. That is about nine voters in ten.` }
          ]
        },
        {
          heading: 'The governor\'s choice',
          blocks: [
            { p: `Now look at it from the governor's side. He could keep the winner in prison. Then the new constitution would be finished, and there might be riots again. Or he could let him out. He let him out, and the next day he asked him to lead the government.` },
            { p: `The two men worked together for six years. That was not friendship at first. Each had something the other needed. Nkrumah needed Britain to agree to a date. Britain needed a leader whom people would follow.` }
          ]
        },
        {
          heading: 'People who wanted something else',
          blocks: [
            { p: `Not everybody in the Gold Coast was cheering. The Asante, in the center of the country, had once had a powerful kingdom of their own. Their farmers grew much of the cocoa, and the government kept a large part of the price. In ${n(1954)} a new movement started in the Asante capital, Kumasi. It wanted a <b>federation</b>: a country in which each region would keep strong powers of its own.` },
            { p: `There were fights and bombs in Kumasi. Britain said that it would not set a date until there had been one more election. In ${n(1956)} Nkrumah's party won ${n(71)} of ${n(104)} seats, though it did not win most of the seats in the Asante region. Britain named the day. On ${n(6)} March ${n(1957)} the Gold Coast became Ghana, as one country with one strong government. The regions got much less than the Asante movement had wanted, and the new government soon took even that away.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that people in a colony wanted one thing. Inside the Gold Coast there were people who asked for freedom from Britain and, at the same time, for protection from their own new government.` } }
          ]
        }
      ],
      useThis: {
        tool: `Two demands at once. Put Nkrumah's demand and the Asante demand side by side. Which one is about Britain, and which one is about the inside of the new country?`,
        limit: `A result such as ${n('20,780')} votes from ${n('23,122')} voters shows how strong a party was in one city. It does not show what cocoa farmers inland were thinking.`,
        comparison: `Compare Biafra, in the First & ${n(10)}. Both the Asante movement and the leaders of eastern Nigeria asked for stronger regions. Only one of them came to a war. Ask what was different.`
      },
      terms: [
        ['Federation', 'One country in which the regions keep strong powers of their own.'],
        ['Constitution', 'The basic law that says how a country is governed.'],
        ['Asante', 'A people of central Ghana who had a powerful kingdom before British rule.']
      ]
    },

    // ── 04 ────────────────────────────────────────────────────────────────────
    {
      id: 'algeria',
      num: '04',
      accent: 'rust',
      name: 'The Stuffed Box',
      navLabel: 'Algeria',
      dates: '1947 to 1962 &nbsp;·&nbsp; Algeria',
      thesis: `The people who started Algeria's war had seen what happened when Algerians voted.`,
      parts: [
        {
          heading: 'Two boxes',
          blocks: [
            { p: `In ${n(1947)} France gave Algeria a new assembly with ${n(120)} seats. It had some say over money and local laws. That sounds like the second step of the ladder. Look at how the seats were filled.` },
            { p: `There were two groups of voters. The first was nearly all European. It chose ${n(60)} members. The second was Muslim, and it stood for a population about eight times as large. It also chose ${n(60)}. So about one million people had as many seats as about eight million. In the second group only men could vote. A change to the law needed two votes in three if enough members asked for that, so the Europeans could block almost anything.` }
          ]
        },
        {
          heading: 'April 1948',
          blocks: [
            { p: `Even with these rules, French officials were worried. A few months earlier nationalists had done very well in town elections. They might win most of the Muslim seats.` },
            { p: `So officials made sure that they did not. Before the vote in April ${n(1948)}, dozens of nationalist candidates were arrested. In many villages there was no private place to mark a ballot, and soldiers stood by. Some boxes were full before the voting began. When it was over, candidates backed by the government had won ${n(41)} of the ${n(60)} Muslim seats. The two nationalist parties had ${n(17)}. In France, "an Algerian election" became a joke that meant a fixed one.` },
            { note: { kind: 'context', label: 'How we know', html: `The FLN's leaflet of November ${n(1954)} said that colonial rule "has always refused to grant the least freedom by peaceful means." Historians count this election among the reasons that many Algerians stopped believing in ballots.` } }
          ]
        },
        {
          heading: 'What the war put on the paper',
          blocks: [
            { p: `The war began on ${n(1)} November ${n(1954)}. By ${n(1958)} it had brought down the French government, and Charles de Gaulle came to power. In September ${n(1959)} he said in public that Algerians should decide their own future. Settlers in Algiers built barricades in the streets. In January ${n(1961)}, with the war still going on, voters in France and Algeria were asked if Algerians should be allowed to decide. Most said Yes. In April four retired generals tried to take over Algeria by force to stop him. They failed.` },
            { p: `Talks ended in March ${n(1962)} with an agreement signed at Évian, a French town on a lake. First French voters were asked, in April, and nine in ten of them said Yes to it. Then Algerians were asked, on ${n(1)} July. This time the question was independence itself, and unlike in ${n(1948)}, everyone's vote counted the same.` },
            { p: `The end was not clean. A group of settlers and soldiers set off bombs to wreck the agreement. About ${n('800,000')} Europeans left in one year. Algerians who had served with the French army, called <i>harkis</i>, were left behind in large numbers, and many thousands of them were killed.` }
          ]
        }
      ],
      useThis: {
        tool: `Go back before the war. A war's causes often sit in an ordinary-looking event some years earlier. Here it is an election.`,
        limit: `An unfair vote helps to explain why some Algerians gave up on voting. It does not explain by itself why the FLN also killed Algerians who disagreed with it.`,
        comparison: `Compare the Gold Coast in ${n(1951)}. A governor there watched a nationalist win and let the result stand. That was three years after Algeria's election.`
      },
      terms: [
        ['Assembly', 'A group of elected people who make decisions or laws.'],
        ['Rigged', 'Unfairly arranged in advance, so that one side is sure to win.'],
        ['Harkis', 'Algerians who served with the French army during the war.']
      ]
    },

    // ── 05 ────────────────────────────────────────────────────────────────────
    {
      id: 'india',
      num: '05',
      accent: 'gold',
      name: 'One Country, or Two?',
      navLabel: 'India',
      dates: 'The winter of 1945 to 1946 &nbsp;·&nbsp; British India',
      thesis: `An election can count votes for a party. It is harder to count votes for a map.`,
      parts: [
        {
          heading: 'Separate lists',
          blocks: [
            { p: `Since ${n(1909)} Muslims in British India had voted on a separate list, for seats kept for Muslims. The Muslim League had asked for this, because it feared that a Hindu majority would win every seat. The Indian National Congress came to dislike it. It said that voting apart would teach people to think apart.` },
            { p: `In the winter of ${n(1945)} to ${n(1946)} Britain held elections all over India. The war was over, and everyone knew that the next government would talk about leaving. The Congress asked for votes for one free India. The League, led by Muhammad Ali Jinnah, asked Muslims to vote for one idea: Pakistan.` }
          ]
        },
        {
          heading: 'What the result said, and what it did not',
          blocks: [
            { p: `Both of them won. The Congress took about nine in ten of the general seats. The League took nearly nine in ten of the Muslim seats. In ${n(1937)} it had won fewer than one in four of them. Jinnah could now say that he spoke for India's Muslims.` },
            { p: `Two things should make you careful. First, most people could not vote. You needed property or schooling, and by most counts that let in far fewer than half of all adults. Second, nobody had said exactly what Pakistan was. Would it be a separate country? Would it be a group of regions inside one India? Where would the border run? Voters had different ideas, and the League did not hurry to clear it up.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that all Indian Muslims wanted Pakistan. Some Muslim leaders and voters stayed with the Congress. Tens of millions of Muslims lived in regions that would never be part of it.` } }
          ]
        },
        {
          heading: 'The plan that nearly held it together',
          blocks: [
            { p: `In May ${n(1946)} three British ministers offered a plan. India would be one country with a small central government, which would look after defense, foreign affairs and communications. The regions would form three groups, two of them with a Muslim majority. Each group could run most of its own life.` },
            { p: `In June the League said yes. That surprises many people. The party that wanted Pakistan was ready to accept autonomy inside one India, at least for a time. The same decision said that a fully independent Pakistan was still its goal. Historians disagree about which one Jinnah really expected. The Congress wanted a stronger center and would not be tied to the groups. In July its new president, Jawaharlal Nehru, said so in public. The League took back its yes. In August there were terrible killings in Calcutta, and after that it became harder for anyone to step back.` },
            { p: `A year later there were two countries. Topic ${n('8.6')} follows the border that was drawn between them.` }
          ]
        }
      ],
      useThis: {
        tool: `Find the turn. In June ${n(1946)} the League accepted a plan for one India. By August it had taken back its yes. List what happened in between.`,
        limit: `The election shows whom Muslim voters trusted to speak for them. It cannot tell us how many of them pictured a border.`,
        comparison: `Compare Québec in the next section. There too voters argued over what a Yes would really mean.`
      },
      terms: [
        ['Muslim League', 'A party, founded in 1906, that said it spoke for the Muslims of British India.'],
        ['Majority', 'The larger part of a group: more than half.'],
        ['Partition', 'Dividing one land into separate countries.']
      ]
    },

    // ── 06 ────────────────────────────────────────────────────────────────────
    {
      id: 'quebec',
      num: '06',
      accent: 'slate',
      name: 'A Vote Inside a Vote',
      navLabel: 'Québec and the Cree',
      dates: 'October 1995 &nbsp;·&nbsp; Québec, Canada',
      thesis: `A people asks to decide its own future. Then a smaller people, inside the same borders, asks the same thing.`,
      parts: [
        {
          heading: 'Masters in our own house',
          blocks: [
            { p: `Québec had been a French colony until Britain took it in ${n(1763)}. Two hundred years later most of its people still spoke French. In the big companies of Montréal the managers usually spoke English, and French speakers earned less on average. In ${n(1962)} the party that governed Québec won an election with the slogan <i>Maîtres chez nous</i>, "masters in our own house."` },
            { p: `Some people wanted to go further. A small group used bombs and kidnapping, and in ${n(1970)} it murdered a government minister. Most voters turned away from that. The road that lasted was a party, the Parti Québécois, founded in ${n(1968)} and led by a former television reporter, René Lévesque. It won power in ${n(1976)} and passed a law that made French the language of work and government.` }
          ]
        },
        {
          heading: 'What exactly is the question?',
          blocks: [
            { p: `In ${n(1980)} it asked the voters. The question on the ballot ran to more than a hundred words. It asked for "the mandate to negotiate" an agreement with Canada in which Québec would make its own laws and collect its own taxes, "in other words, sovereignty," and still keep "an economic association including a common currency." It promised another vote before anything changed. Was that independence, or not? People who wanted No said that the wording hid the answer. People who wanted Yes said that it was honest: Québec wanted to be a partner, not a stranger. About ${n(60)} in ${n(100)} voted No.` },
            { p: `The second vote came on ${n(30)} October ${n(1995)}, and its question was more direct. Should Québec "become sovereign," after making Canada an offer of partnership? The vote was as close as a big vote can get. More than nine voters in ten took part. No won with ${n('50.58')} percent.` }
          ]
        },
        {
          heading: 'The people of the north',
          blocks: [
            { p: `Most of Québec's voters live in the south, along one river. The north is huge, and much of it is the land of the Cree, who were there long before the French or the British. In the ${n('1970s')} the government of Québec had begun to build giant dams there without asking them. The Cree and their Inuit neighbors went to court. In ${n(1973)} a judge ordered the work to stop. A week later a higher court let it start again. But Québec still had to settle with them, and in ${n(1975)} they signed an agreement that gave them land, money and some control of their own affairs. They gave up other claims to the land in return.` },
            { p: `So in ${n(1995)} the Cree asked a question of their own. If Québec could vote to leave Canada, could the Cree vote not to go with it? They held their own vote on ${n(24)} October, six days before the big one. Did they agree that Québec could separate them and their land from Canada? About three in four of the voters took part, and ${n(96)} in ${n(100)} of them said no. The Inuit, another people of the north, held a vote as well, with nearly the same result.` },
            { p: `Nobody had to decide whose vote would count more, because the No side won. The question did not go away. Whenever a people says "we," it is worth asking who else lives there.` }
          ]
        }
      ],
      useThis: {
        tool: `Read the question before the result. Take one of Québec's two votes, and find the words from its question that are quoted here. Then say what a Yes would have changed the next morning.`,
        limit: `Canada was not a colony in ${n(1980)}, so this is not decolonization in the same way that Ghana is. It belongs here because the movement challenged a union that Britain had made.`,
        comparison: `Compare the Muslim League and Biafra. All of them asked who "we" are. Québec asked with a ballot, twice.`
      },
      terms: [
        ['Québécois', 'People of Québec, most of whom speak French.'],
        ['Mandate', 'Permission that voters give a government to do something.'],
        ['Cree', 'An Indigenous people of Canada. Some of them live in northern Québec.']
      ]
    }
  ],

  closing: {
    heading: 'Building a Comparison',
    navLabel: 'Compare',
    intro: 'Four short cards on the parts of a good comparison. Each one tells you what to look for and leaves the last step to you.',
    pairs: [
      {
        category: 'Same question',
        title: 'What will you hold still?',
        body: `Two stories told one after the other are not a comparison. Choose one question and ask it of both places. "What did people ask for first?" is a good one. So is "What did the empire do with the leader?"`
      },
      {
        category: 'Alike',
        title: 'What did both of them do?',
        body: `Look at how people went about it, not at who won. Search both cases for a strike, a petition, a boycott, an arrest, an election, a meeting at a table. Then write one sentence with the word <i>both</i>.`
      },
      {
        category: 'Different',
        title: 'Where do they part?',
        body: `Find the moment when one empire did something that the other did not. Give it a date. Then write one sentence with the word <i>but</i>.`
      },
      {
        category: 'Because',
        title: 'Why did they part there?',
        body: `This is the step that people leave out. Ask who lived in the colony, what the empire's law called it, and what was going on at home that year. Try your reason on a third place. If it fails there, say so. That makes your answer stronger.`
      }
    ]
  }
};
