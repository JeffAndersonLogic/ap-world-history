'use strict';

/**
 * Topic 7.5, Unresolved Tensions After World War I: the deep reading.
 *
 * Rewritten 2026-12-28 from docs/TOPIC-7-5-STORY-DRAFT.md, for the topic rebuild.
 * The older chapter argued about the vocabulary of empire, never explained how
 * a few officials held so many people (the main clause of the Key Concept), gave
 * Manchuria the wrong cause and spent its last section on Topic 7.6's Ethiopia.
 *
 * What this chapter adds to the First & 10: what a commission heard when it asked
 * Syrians, how the winners talked about the colonies in public and in private,
 * the evidence at Mukden, and the clerks, traders and railway workers who pushed
 * back. Every claim is a row in docs/TOPIC-7-5-CLAIM-LEDGER.md.
 */

module.exports = {
  topicKey: 't7-5',
  slug: 'topic-7-5-unresolved-tensions',
  sourceFile: 'deep-reading-topic-7-5-unresolved-tensions.html',
  lessonFile: 'lesson-7-5-unresolved-tensions.html',

  docTitle: 'BeHistorical | Deep Reading | Topic 7.5: Who Asked, and Who Answered',
  eyebrow: 'Topic 7.5 &nbsp;·&nbsp; Deep Reading &nbsp;·&nbsp; AP World History: Modern',
  titleHtml: 'Who Asked, and Who <em>Answered</em>',
  deck: `After World War I people across Asia and Africa asked for a say in who ruled them. This chapter goes deeper into four answers they got: a commission that listened and was ignored, a set of rules written by the winners, a country invented by an army, and protests that won something, but not self-rule.`,
  meta: ['Four sections', 'Syria, the mandates and the colonies, Manchuria, India and West Africa', 'Read alongside the First & 10'],
  footerNote: 'Topic 7.5 &nbsp;·&nbsp; Who Asked, and Who Answered &nbsp;·&nbsp; Companion to the First &amp; 10',

  howTo: {
    heading: 'How to Use This',
    intro: `Each section takes one part of the story further than the First & 10 could. You do not have to read all four. Keep using the four letters: H (held), T (gained by treaty), C (gained by conquest) and P (people pushed back).`,
    steps: [
      `<b>01 The commission that asked:</b> Syria, <span class="num">1919</span> to <span class="num">1920</span>.`,
      `<b>02 The rules and how rule worked:</b> the mandates, and the colonies that stayed colonies.`,
      `<b>03 A country made by an army:</b> Manchuria, <span class="num">1931</span> to <span class="num">1933</span>.`,
      `<b>04 Pushing back:</b> India and West Africa.`,
      `<b>Then the closing section</b>, which shows how to build an answer about continuity and change.`
    ]
  },

  empires: [
    // ── 01 ────────────────────────────────────────────────────────────────────
    {
      id: 'syria',
      num: '01',
      accent: 'gold',
      name: 'The Commission That Asked',
      navLabel: 'Syria',
      dates: '1918 to 1920 &nbsp;·&nbsp; Damascus and Paris',
      thesis: `In the summer of <span class="num">1919</span> someone did ask the people of Syria who should rule them. Their answers were counted, written down and put away.`,
      parts: [
        {
          heading: 'Promises that did not fit together',
          blocks: [
            { p: `During the war Britain and France made plans for the Ottoman Empire's Arab lands. In <span class="num">1916</span> they agreed in secret how to divide them. This is called the <span class="kt">Sykes-Picot Agreement</span>, after the two men who worked it out. The new government in Russia made it public in <span class="num">1917</span>.` },
            { p: `In public the two empires said something else. In November <span class="num">1918</span> they told people in Syria and Iraq that they wanted governments based on the "free choice of the native population." President Wilson had gone further that February: "National aspirations must be respected; peoples may now be dominated and governed only by their own consent."` },
            { p: `So when the war ended, people in Syria could point to the winners' own words. The question was whether the winners meant them.` }
          ]
        },
        {
          heading: 'What the commission heard',
          blocks: [
            { p: `Wilson wanted a commission to go and ask. France would not send anyone, and in the end Britain did not either. Only the American members went, led by Henry King and Charles Crane. They spent <span class="num">42</span> days in Syria, Lebanon and Palestine in June and July of <span class="num">1919</span> and collected <span class="num">1,863</span> petitions.` },
            { p: `In Damascus the <span class="kt">General Syrian Congress</span> gave them a program dated <span class="num">2</span> July. It asked for complete independence for a large Syria that took in Lebanon and Palestine. It would accept technical and economic help from the United States, or if not from Britain, for no more than <span class="num">20</span> years, and only if Syria stayed fully independent. It refused any help from France. And it answered Article <span class="num">22</span>, the new rule about lands like Syria, directly. Arabs, it said, were "by no means less developed than the Bulgarians, Serbians, Greeks, and Roumanians at the beginning of their independence." Those four peoples had also been ruled by the Ottomans, and by <span class="num">1919</span> all four had countries of their own.` },
            { p: `Not everyone agreed. Many Maronite Christians in Lebanon wanted France. About <span class="num">15</span> percent of all the petitions made France their first choice. But more than <span class="num">60</span> percent protested against French rule. The two Americans reported that it was "impossible to recommend a single French mandate for all Syria."` },
            { note: { kind: 'howknow', label: 'How we know: a survey that doubted itself', html: `The commission did something good historians do. It listed the problems with its own evidence. Of the <span class="num">1,863</span> petitions, <span class="num">1,364</span> were exact copies of a few programs, many of them on printed forms. Pressure had been put on some people. The congress in Damascus had not been elected directly by the people. Its members were chosen by the electors from the last election held under the Ottomans, before the war. The commission still thought the main message was clear, because so many different groups in so many places said the same thing. A source that tells you its own limits is easier to use, not harder.` } }
          ]
        },
        {
          heading: 'The answer',
          blocks: [
            { p: `The report was finished in Paris on <span class="num">28</span> August <span class="num">1919</span>. It was not published until December <span class="num">1922</span>. By then it was too late to matter. In March <span class="num">1920</span> the congress in Damascus declared Syria independent, with Prince Faisal as king. In April Britain and France agreed at a meeting in San Remo, in Italy, that France would have Syria. On <span class="num">24</span> July a French army beat a small Syrian force at Maysalun, outside Damascus. It entered the city the next day.` }
          ]
        }
      ],
      useThis: {
        tool: `Evidence that people asked. <em>The Damascus program is dated, it is specific, and it uses the winners' own words against them. It shows that Syrians had a plan of their own a year before a French army took Damascus.</em>`,
        limit: `The congress did not speak for every person in Syria, and the petitions are not a vote. Say "most of the petitions," not "the Syrian people."`,
        comparison: `Compare the <em>Declaration of Independence</em> (Topic <span class="num">5.2</span>). There too, people took ideas that their rulers said they believed in and used them to argue for a government of their own.`
      },
      terms: [
        ['Self-determination', 'The idea that a people should choose who governs it.'],
        ['Sykes-Picot Agreement', 'A secret agreement of 1916 between Britain and France about how to divide the Ottoman Empire\'s Arab lands.'],
        ['General Syrian Congress', 'The delegates who met in Damascus in 1919 and asked for independence.'],
        ['San Remo', 'The town in Italy where, in April 1920, Britain and France agreed who would hold the mandates in the Arab lands.']
      ]
    },

    // ── 02 ────────────────────────────────────────────────────────────────────
    {
      id: 'rules',
      num: '02',
      accent: 'rust',
      name: 'The Rules, and How Rule Worked',
      navLabel: 'Mandates and colonies',
      dates: '1918 to 1939 &nbsp;·&nbsp; Paris, Damascus, Delhi, Dakar',
      thesis: `The mandates came with new words. The much larger number of colonies that simply stayed colonies did not need new words. They needed clerks, soldiers, taxes and laws.`,
      parts: [
        {
          heading: 'In public and in private',
          blocks: [
            { p: `In January <span class="num">1918</span>, while the war was still going on, the British government sent a telegram to its dominions, such as South Africa and Australia. It said that for the empire's safety it was "necessary to retain possession of German Colonies." It asked them to send evidence that the people there were anxious to live under British rule.` },
            { p: `In June <span class="num">1919</span> the winners explained in public why Germany would lose its colonies. The people who lived there, they said, were "strongly opposed" to German rule. German rule had been brutal in places, and many people there did hate it. You will read that letter in the Skill Builder and decide how strong the argument is.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that the mandates were "just colonies with a new name" and stop there. Look for what was different. Each ruling country had to send the League a report every year. A group of experts, the Permanent Mandates Commission, read it and asked questions. People in the mandates could send petitions. Then look for what was the same. The commission had no army and could not make anyone obey. A strong answer has both halves.` } }
          ]
        },
        {
          heading: 'Three kinds of mandate',
          blocks: [
            { p: `Article <span class="num">22</span> did not treat all of the mandates alike. For lands that had been Ottoman, it said that independence could be "provisionally recognized," meaning for now, with a ruler to give "advice and assistance." For most of Germany's African colonies it said that the ruling country "must be responsible for the administration." For South-West Africa and the Pacific islands it went further. They could be ruled under the laws of the country in charge, as part "of its territory."` },
            { p: `Notice what helped decide the difference. Article <span class="num">22</span> talked about how "developed" the writers in Paris thought the people were. For the third group it also pointed to small populations, distance, and being next door to the ruling country. No one in any of the three groups had helped to write the rule.` }
          ]
        },
        {
          heading: 'What the League could do',
          blocks: [
            { p: `In <span class="num">1925</span> a revolt against France spread across Syria. In October French guns and airplanes hit parts of Damascus for about two days and killed hundreds of people, perhaps more than a thousand. The number is disputed. Protests reached the League from Syrians all over the world. Early in <span class="num">1926</span> the Mandates Commission held a special meeting in Rome and questioned France about Syria. That would not have happened to an ordinary colony. But France stayed in Syria until <span class="num">1946</span>.` },
            { p: `Iraq went another way. Thousands of people died in a revolt against Britain in <span class="num">1920</span>. Ruling Iraq was costing Britain a great deal, so it chose a cheaper plan. In <span class="num">1921</span> it made Faisal, the king France had driven out of Damascus, the king of Iraq. In October <span class="num">1932</span> Iraq became independent. A treaty let Britain keep air bases there.` }
          ]
        },
        {
          heading: 'How a few held so many',
          blocks: [
            { p: `Most of the land that empires ruled in <span class="num">1919</span> was not a mandate at all. It was the same colonies they had ruled before the war. In <span class="num">1931</span> a member of the British Parliament said that the Indian Civil Service, the top officials of British India, had "not more than <span class="num">1,000</span> men, partly Indian and partly Englishmen." India had about <span class="num">350</span> million people. About three in four of them lived in the provinces that these officials ran. The rest lived in more than <span class="num">500</span> states ruled by Indian princes under British control. The empire ran because far larger numbers of Indians worked in it as clerks, teachers, police and soldiers, and because princes ruled their own states.` },
            { p: `In French West Africa the French used a set of rules called the <span class="kt">indigénat</span>. Under it an official could fine or jail most Africans on the spot, with no court. Only higher officials could cancel or shorten the punishment. People also owed a tax in cash, and in most places healthy men had to work about <span class="num">8</span> to <span class="num">13</span> days a year on roads and public works, unpaid. France ended the indigénat and made forced labor illegal only in <span class="num">1946</span>. Even then, prisoners were still made to work at a salt company in Senegal until <span class="num">1956</span>.` },
            { p: `Japan held its colonies in the same three ways: local workers, its own laws, and force. When Koreans began to march for independence in March <span class="num">1919</span>, hundreds of thousands of people joined, perhaps as many as two million, and police and soldiers crushed the movement. Afterward Japan changed its style. It let Koreans print some newspapers again and called this "cultural rule." It did not let them choose their government.` }
          ]
        }
      ],
      useThis: {
        tool: `An explanation for continuity. <em>Empires lasted between the wars because local people did much of the work, because the ruler wrote the laws and the taxes, and because soldiers stood behind both. That is a reason, not only a fact.</em>`,
        limit: `People who worked for an empire did not all support it. Some needed the pay, some hoped to change it from inside, and many leaders of later independence movements had been trained in colonial schools and offices.`,
        comparison: `Compare the <em>zamindars</em> of Mughal India (Topic <span class="num">3.2</span>), who collected taxes for the emperor. Large empires have often ruled through people who already lived there.`
      },
      terms: [
        ['Mandate', 'Land taken from Germany or the Ottoman Empire and ruled by one of the winners in the name of the League of Nations.'],
        ['Article 22', 'The part of the League\'s founding document that set the rules for mandates.'],
        ['Permanent Mandates Commission', 'The group that read each ruling country\'s yearly report and asked questions. It could not force anyone to obey.'],
        ['Indigénat', 'Rules in French colonies that let an official punish most Africans without a court.'],
        ['Princely states', 'More than 500 states in India ruled by Indian princes under British control.']
      ]
    },

    // ── 03 ────────────────────────────────────────────────────────────────────
    {
      id: 'manchuria',
      num: '03',
      accent: 'iron',
      name: 'A Country Made by an Army',
      navLabel: 'Manchuria',
      dates: '1931 to 1940 &nbsp;·&nbsp; Mukden, Geneva, Tokyo',
      thesis: `Japan gained Manchuria by force, and then worked hard to make it look like something else. The evidence that it was a conquest comes partly from Japan's own side.`,
      parts: [
        {
          heading: 'Why Manchuria',
          blocks: [
            { p: `Japan's army had guarded a railway in southern Manchuria since the early 1900s. Its officers there wanted much more: the coal, the iron, the soybeans, and a wall of land between Japan's colony in Korea and the Soviet Union. They wanted these things before the Great Depression began. Then the Depression hit. Americans bought far less Japanese silk, and farm families suffered. The Depression did not give the officers their plan. It gave them a public that was more ready to cheer.` }
          ]
        },
        {
          heading: 'A small hole in the track',
          blocks: [
            { p: `On the night of <span class="num">18</span> September <span class="num">1931</span> there was an explosion on the railway near Mukden. A Japanese lieutenant told investigators that his men had found a gap in one rail <span class="num">31</span> inches long. Yet a few minutes later the train from Changchun came down the same track. In the League's summary of the Japanese account, it swayed, "but it recovered and passed on without stopping." It reached Mukden on time.` },
            { p: `By morning Japanese troops held the city. The government in Tokyo decided at once that the fighting must not spread. The army did not stop. The commission that the League sent, led by Lord Lytton, did not say who had set the explosion. It did say that what the army did that night was not legitimate self-defense, though some officers may have believed it was. Historians now agree that Japanese officers set it off themselves.` },
            { note: { kind: 'howknow', label: 'How we know: a witness who hurts his own case', html: `The lieutenant was telling the Japanese side of the story. He wanted the commission to believe that Chinese soldiers had attacked the railway. But his own details, the short gap and the train that kept going, showed how little damage there was. When a witness gives you a fact that does not help their side, pay attention to it.` } }
          ]
        },
        {
          heading: 'The will of thirty million people',
          blocks: [
            { p: `On <span class="num">1</span> March <span class="num">1932</span> a proclamation announced a new country, <span class="kt">Manchukuo</span>, created "by the will of the thirty million people." Puyi, who had lost the throne of China in <span class="num">1912</span> when he was six, became its head and in <span class="num">1934</span> its emperor. Japanese officers and advisers ran it. Later in <span class="num">1932</span> the government in Tokyo recognized the new country.` },
            { p: `The commission visited Manchuria that spring. It studied <span class="num">1,550</span> letters from farmers, small traders, workers and students. All but two were strongly against the new government. In October <span class="num">1932</span> the League published the report. It found that without Japanese troops and officials the new state "could not have been formed."` },
            { p: `In February <span class="num">1933</span> the League's members voted, <span class="num">42</span> to <span class="num">1</span>, to accept a new report that used Lord Lytton's findings. The new report asked for some international control over Manchuria. Before the vote Japan's delegate, Matsuoka Yosuke, attacked that idea. "Would the American people agree to such control over the Panama Canal Zone?" he asked. "Would the British people permit it over Egypt?" Then Japan's delegates walked out. In March Japan gave notice that it was leaving the League, and two years later, in <span class="num">1935</span>, it was officially out. No country sent soldiers to make it give Manchuria back.` }
          ]
        },
        {
          heading: 'A friendly name',
          blocks: [
            { p: `In August <span class="num">1940</span>, with a war in China already three years old, Japan's government announced its goal: a "new order in Greater East Asia," soon known as the <span class="kt">Greater East Asia Co-Prosperity Sphere</span>. It spoke of freeing Asia from Western empires. Some people in Western colonies hoped that this was true. But Japan planned the economy of the whole region around its own needs, and it did not free Korea or Taiwan.` }
          ]
        }
      ],
      useThis: {
        tool: `A gain by conquest that tried to look like a choice. <em>Japan needed the world to believe that Manchuria's people had asked for a new country. That shows how strong the idea of self-determination had become: even an army that ignored it had to pretend to follow it.</em>`,
        limit: `Matsuoka's question about Egypt was a fair one: other powers might not have accepted international control either. But that does not show that Manchuria's people had chosen Japan.`,
        comparison: `Compare <em>Article 22</em>. The winners of the war said they were ruling as a "sacred trust." Japan said it was helping a new country and later all of Asia. Both explained rule by outsiders as something good for the people being ruled.`
      },
      terms: [
        ['Manchuria', 'The northeast of China, rich in coal, iron and farmland.'],
        ['Puppet state', 'A country that looks independent but is controlled by another country.'],
        ['Lytton Report', 'The report of the League\'s commission on Manchuria, published in October 1932.'],
        ['Greater East Asia Co-Prosperity Sphere', 'Japan\'s name, from 1940, for a region of Asian countries under its leadership.']
      ]
    },

    // ── 04 ────────────────────────────────────────────────────────────────────
    {
      id: 'pushback',
      num: '04',
      accent: 'oxide',
      name: 'Pushing Back',
      navLabel: 'India and West Africa',
      dates: '1919 to 1939 &nbsp;·&nbsp; Amritsar, Dandi, Brussels, Lomé, Thiès',
      thesis: `An empire that depends on the people it rules can be hurt by them. Between the wars Indians and West Africans found many ways to stop cooperating.`,
      parts: [
        {
          heading: 'India: from asking to refusing',
          blocks: [
            { p: `When the Indian National Congress began in <span class="num">1885</span>, it mostly asked: it held meetings and sent requests. Some Indians wanted more. From <span class="num">1905</span> people in Bengal refused to buy British cloth to protest the way Britain had divided their province. The war made the anger spread. More than a million Indians served overseas, and in <span class="num">1917</span> Britain promised India more self-government, step by step. In March <span class="num">1919</span> came the Rowlatt Act, which let the government keep holding people without a trial. In April came Amritsar, where at least <span class="num">379</span> people were shot dead in a walled garden.` },
            { p: `Mohandas Gandhi, who had once helped to find soldiers for Britain, now asked Indians to stop taking part in British rule. This was <span class="kt">non-cooperation</span>. From <span class="num">1920</span> students left government schools, lawyers left the courts, and shoppers left British cloth on the shelves. Gandhi stopped the campaign in February <span class="num">1922</span>, after a crowd at Chauri Chaura burned a police station and killed <span class="num">22</span> policemen. He believed that a movement that killed had already lost.` },
            { p: `In <span class="num">1930</span> he tried again, with salt. He even warned the viceroy, the top British official, in a letter: he would begin with the tax he thought most unfair "from the poor man's standpoint." Everyone needed salt, so everyone could join, including many women who had never taken part in a protest before. More than <span class="num">60,000</span> people went to jail.` },
            { p: `What did the salt campaign win? In <span class="num">1931</span> the government freed most of the prisoners and let people near the sea make salt, but it kept the salt tax. Votes came by a longer road of protests and talks. A law of December <span class="num">1919</span> gave Indians a small share in governing the provinces, and about <span class="num">5</span> million could vote. After a law of <span class="num">1935</span> about <span class="num">30</span> million could. In the elections of <span class="num">1937</span> about half of them did, and the Congress won control of most provinces. But Britain kept the army, foreign affairs and the final word.` }
          ]
        },
        {
          heading: 'West Africa: a veteran, a market and a railway',
          blocks: [
            { p: `Lamine Senghor came from Senegal. He fought for France, and poison gas ruined his lungs. In Paris he organized African workers. In February <span class="num">1927</span> he spoke at a congress against colonial rule in Brussels. He gave the audience numbers: a badly wounded French soldier got <span class="num">15,390</span> francs a year, and an African soldier with the same wounds got <span class="num">1,800</span>. "It is a lie that slavery has been abolished," he said. "It has only been modernized." He died that November.` },
            { p: `In Lomé, the main city of French-ruled Togo, the Depression had cut trade, and the government wanted new taxes, including one on the women who sold in the markets. A group called the Duawo spoke against them. On <span class="num">24</span> January <span class="num">1933</span> the police arrested two of its leaders. Between <span class="num">3,000</span> and <span class="num">5,000</span> people, about four in five of them women, filled the streets. The two men were free by evening, and the new taxes were put on hold. Later, soldiers came. In the first days of February people were shot dead in the city. The governor said that one soldier had gone mad. A labor newspaper of <span class="num">1934</span> called that a lie, blamed the troops and counted <span class="num">9</span> dead. A later account says <span class="num">12</span>. Courts punished the city with fines and thousands of days of forced labor.` },
            { p: `In September <span class="num">1938</span> day workers on the railway at Thiès, in Senegal, stopped work when their leader, Cheikh Diack, was sent to another place. They were paid less than the permanent staff. Soldiers fired and killed at least six of them. The strike ended when the government promised not to punish the strikers and to look into their demands.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that resistance between the wars "failed" because the colonies did not become free. That measures it by one goal only. Ask what people wanted on that day. In Lomé they wanted two men out of jail and a tax stopped, and they won both, at least for a time. Then ask what it cost, and what stayed the same.` } }
          ]
        },
        {
          heading: 'What was still true in 1939',
          blocks: [
            { p: `No French colony in West Africa had self-rule. Since <span class="num">1937</span> India had had elected provincial governments, but not independence. Korea was still Japanese. Most of the colonies of <span class="num">1919</span> were still colonies. The larger change came after another world war. India became independent in <span class="num">1947</span>, and most of French West Africa in <span class="num">1960</span>. Namibia, the old mandate of South-West Africa, waited until <span class="num">1990</span>. Unit <span class="num">8</span> asks why the change came then.` }
          ]
        }
      ],
      useThis: {
        tool: `Two places, one idea. <em>A salt tax and a market tax, a cloth boycott and a railway strike all hit the same weak point: the empire needed the work and the money of the people it ruled.</em>`,
        limit: `The protests were different in size and in aim. India's was led by a national party with millions of supporters. The protests in Lomé and Thiès were about a tax and about pay and a leader. Neither one asked for independence.`,
        comparison: `Compare the <em>Haitian Revolution</em> (Topic <span class="num">5.2</span>), where people broke colonial rule by war. Gandhi's campaigns tried to make colonial rule impossible without one.`
      },
      terms: [
        ['Indian National Congress', 'The largest movement for self-rule in British India, begun in 1885.'],
        ['Non-cooperation', 'Gandhi\'s campaign, begun in 1920, that asked Indians to stop working with British rule and buying British cloth.'],
        ['Civil disobedience', 'Breaking a law in public, without violence, because you believe the law is unjust.'],
        ['Duawo', 'The group in Lomé that spoke against the new taxes of 1933.']
      ]
    }
  ],

  closing: {
    heading: 'Building an Answer About Continuity and Change',
    navLabel: 'Building an answer',
    intro: `Four short cards on the parts of a good answer. Each one tells you what to look for and leaves the last step to you.`,
    pairs: [
      {
        category: 'Change',
        title: 'A change needs a before and an after',
        body: `"Syria was a mandate" is a fact, not a change. A change has two dates: who ruled this place before, and who ruled it after? Choose one place from Section <span class="num">01</span>, <span class="num">02</span> or <span class="num">03</span> and write the sentence with both halves. Then say how the change came: by treaty or by conquest?`
      },
      {
        category: 'Continuity',
        title: 'A continuity needs a reason',
        body: `It is not enough to say that a colony stayed a colony. Something kept it that way. Section <span class="num">02</span> gives you three kinds of reason. Choose the one that fits your example best, and use a detail such as a number, a law or an event.`
      },
      {
        category: 'Resistance',
        title: 'Ask three questions of every protest',
        body: `What did people want? What did they get? What stayed the same? Answer all three for one event in India and one in West Africa, and you will have something better than "it worked" or "it failed."`
      },
      {
        category: 'Judgment',
        title: 'Which was the bigger story?',
        body: `Both answers can be right. What matters is how you measure. Are you counting land, or people, or what people had come to expect? Say what you are measuring, then use "although" to give the other side its best piece of evidence.`
      }
    ]
  }
};
