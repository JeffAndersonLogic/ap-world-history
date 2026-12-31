'use strict';

/**
 * Topic 8.3, Effects of the Cold War: the deep reading.
 *
 * Rewritten 2026-12-30 from docs/TOPIC-8-3-STORY-DRAFT.md, for the topic rebuild. It
 * follows one question through six places: what did the superpowers' friends get, and
 * what were they not asked?
 *
 * What it adds to the First & 10: how the Berlin standoff began and who ended it, the
 * last messages from Budapest and the invasion of Czechoslovakia, the two allies that
 * were not told about a bargain, India and the treaty, Stalin's telegram to Kim with
 * its request for lead, who the three Angolan movements were, and who the Contras and
 * the Sandinistas were.
 */

const n = (x) => `<span class="num">${x}</span>`;

module.exports = {
  topicKey: 't8-3',
  slug: 'topic-8-3-effects-cold-war',
  sourceFile: 'deep-reading-topic-8-3-effects-cold-war.html',
  lessonFile: 'lesson-8-3-effects-cold-war.html',

  docTitle: "BeHistorical | Deep Reading | Topic 8.3: Somebody Else's War",
  eyebrow: 'Topic 8.3 &nbsp;·&nbsp; Deep Reading &nbsp;·&nbsp; AP World History: Modern',
  titleHtml: "Somebody Else's <em>War</em>",
  deck: `Each superpower promised to protect its friends. This chapter goes to six places where a friend found out what the promise was worth: a street in Berlin, a parliament in Budapest, missile sites in Turkey and Cuba, an office in Pyongyang, a capital city with two armies coming, and a small country that took a big one to court.`,
  meta: ['Six sections', 'Berlin, Budapest, Havana, Pyongyang, Luanda, Managua', 'Read alongside the First & 10'],
  footerNote: "Topic 8.3 &nbsp;·&nbsp; Somebody Else's War &nbsp;·&nbsp; Companion to the First &amp; 10",

  howTo: {
    heading: 'How to Use This',
    intro: `Each section takes one part of the story further than the First & ${n(10)} could. You do not have to read all six. Keep asking two questions as you go: What did the smaller country want for itself? What was it not told, or not asked?`,
    steps: [
      `<b>01 A ticket to the theater:</b> how the tanks came to Berlin, and who sent them home.`,
      `<b>02 Two members, two answers:</b> Budapest, Paris, and then Prague.`,
      `<b>03 The friends who were not told:</b> Cuba, Turkey, and a treaty that India would not sign.`,
      `<b>04 A telegram about a war:</b> Stalin, Kim and ${n('25,000')} tons of lead.`,
      `<b>05 Three movements:</b> who was fighting in Angola, and an unlikely guard for an American oil company.`,
      `<b>06 Both sides of a small war:</b> who the Sandinistas and the Contras were.`,
      `<b>Then the closing section</b>, which shows how to build a comparison.`
    ]
  },

  empires: [
    // ── 01 ────────────────────────────────────────────────────────────────────
    {
      id: 'theater',
      num: '01',
      accent: 'gold',
      name: 'A Ticket to the Theater',
      navLabel: 'The theater',
      dates: '22 to 28 October 1961 &nbsp;·&nbsp; Berlin',
      thesis: `The most famous tank standoff of the Cold War began with a man who would not show his papers.`,
      parts: [
        {
          heading: 'An evening out',
          blocks: [
            { p: `In ${n(1961)} Berlin was still divided among the countries that had won the Second World War. The American, British and French parts made up West Berlin. The Soviet part was East Berlin, the capital of communist East Germany. In August East Germany had begun to build a wall between them, because so many of its people were leaving.` },
            { p: `On the evening of ${n(22)} October an American official, Allan Lightner, and his wife were driving into East Berlin for a show. East German guards at the crossing asked to see his identification. He refused. By an agreement among the winners of the war, Americans who served in Berlin, officials as well as soldiers, had the right to move through the whole city, and only the Soviets could question that. To show his papers to an East German would be to admit that East Germany was in charge.` },
            { p: `It sounds like a small thing. It was not small to either side. If the Americans gave way, their friends in West Berlin might wonder what else they would give up.` }
          ]
        },
        {
          heading: 'Sixteen hours',
          blocks: [
            { p: `Over the next days American soldiers in jeeps escorted officials across the line and back. American tanks were brought to the crossing. Late on ${n(27)} October ten Soviet tanks came to face them. Their crews sat with live shells, about a hundred yards apart, through a cold night.` },
            { p: `Behind the scenes the two governments were talking. President John Kennedy used a private channel to Nikita Khrushchev, the Soviet leader, through a Soviet spy in Washington. The message was simple: if you go first, we will follow. In the morning one Soviet tank backed up a few yards. Then an American tank did the same. One by one they left.` },
            { p: `The wall stayed. Kennedy had already told an aide that a wall was a lot better than a war. For people in East Berlin who wanted to leave, it was not better at all. The superpowers had kept the peace with each other, and somebody else was on the wrong side of it.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that the Cold War was "cold" everywhere. It was cold in that street. In Korea, Angola and Nicaragua, and in many other places, it was a shooting war.` } }
          ]
        }
      ],
      useThis: {
        tool: `Look for the audience behind the action. The tanks faced each other, but West Berliners, East Germans and the whole world were watching. Ask who each side was trying to convince.`,
        limit: `Most of what we know about the private messages comes from officials. It tells us less about what the tank crews, or the people who lived on that street, were thinking.`,
        comparison: `Compare the divided Germany of Topic ${n('8.2')}, where one country became two states in ${n(1949)}.`
      },
      terms: [
        ['Standoff', 'A situation in which two sides face each other and neither one will move first.'],
        ['Channel', 'Here, a private way for two governments to send messages.'],
        ['Superpower', 'A country far stronger than the others, able to act all over the world.']
      ]
    },

    // ── 02 ────────────────────────────────────────────────────────────────────
    {
      id: 'answers',
      num: '02',
      accent: 'rust',
      name: 'Two Members, Two Answers',
      navLabel: 'Two answers',
      dates: '1956 to 1968 &nbsp;·&nbsp; Budapest, Paris, Prague',
      thesis: `An alliance shows what it is on the day that somebody tries to leave.`,
      parts: [
        {
          heading: 'Four days in Budapest',
          blocks: [
            { p: `Imre Nagy was a communist. He was also the man whom crowds in Budapest called for in October ${n(1956)}, when they rose up against their government and the Soviet troops in their country. As prime minister he promised free elections. On ${n(31)} October leaders in Moscow decided to use force. Nagy was not told. He did learn that more Soviet soldiers were crossing the border, and on ${n(1)} November he went further. He told the Soviet ambassador that Hungary was leaving the <span class="kt">Warsaw Pact</span>, and he wrote to the head of the United Nations. In a second letter the next day he repeated that his government had "declared the neutrality of Hungary." It asked the United Nations to protect that neutrality.` },
            { p: `Early on ${n(4)} November Soviet tanks attacked the city. In a last message to the world, Nagy said: "This fight is the fight for freedom by the Hungarian people against the Russian intervention, and it is possible that I shall only be able to stay at my post for one or two hours."` },
            { p: `Western radio stations had encouraged people in Eastern Europe to resist. Western armies did not come. Hungary was on the Soviet side of the line, and a war over it could have become a nuclear war. <span class="kt">Deterrence</span> was meant to protect people inside an alliance. It also left people on the other side alone.` }
          ]
        },
        {
          heading: 'A letter from Paris',
          blocks: [
            { p: `Ten years later Charles de Gaulle wrote to President Lyndon Johnson. France, he said, "proposes to recover the entire exercise of her sovereignty over her territory, presently impaired by the permanent presence of allied military elements ..." <span class="kt">Sovereignty</span> is a country's right to rule itself. In plain words: please take your soldiers off our land.` },
            { p: `American leaders were hurt as well as angry. Thousands of Americans who had died freeing France were buried there. Dean Rusk, the secretary of state, remembered years later that the president had told him to ask de Gaulle whether the dead should leave too. But nobody sent tanks. Trucks and ships carried the equipment away, and NATO's headquarters moved to Belgium. France kept its seat in the alliance and went on building its own bombs.` }
          ]
        },
        {
          heading: 'Prague, 1968',
          blocks: [
            { p: `Was Hungary an exception? In ${n(1968)} communist leaders in Czechoslovakia tried something gentler. They let newspapers print what they liked, and they spoke of "socialism with a human face." They remembered Budapest, so they promised to stay in the Warsaw Pact. On the night of ${n(20)} August the Soviet Union invaded anyway, and this time soldiers from Poland, Hungary and Bulgaria came too. Romania, another member, refused to take part.` },
            { p: `The Warsaw Pact had been written to defend its members from an attack. Its largest operation was the invasion of one of them.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not stop at "NATO was free and the Warsaw Pact was not." It is a fair start, and it needs care. Portugal, which helped to found NATO in ${n(1949)}, was a dictatorship. And Romania's refusal shows that a Pact member could sometimes say no to one thing and get away with it.` } }
          ]
        }
      ],
      useThis: {
        tool: `Test case by test case. A sentence such as "members could leave NATO" gets stronger when you name the member, the year and what happened next.`,
        limit: `Hungary and France did not ask for the same thing. Hungary wanted to leave its alliance completely, and France stayed in the treaty. A fair comparison says so.`,
        comparison: `Compare how empires in earlier units answered a revolt, and how they answered a request.`
      },
      terms: [
        ['Neutrality', 'Taking no side in a conflict.'],
        ['Sovereignty', "A country's right to rule itself."],
        ['Intervention', "Stepping into another country's affairs, often with soldiers."]
      ]
    },

    // ── 03 ────────────────────────────────────────────────────────────────────
    {
      id: 'not-told',
      num: '03',
      accent: 'gold',
      name: 'The Friends Who Were Not Told',
      navLabel: 'Not told',
      dates: '1962 to 1974 &nbsp;·&nbsp; Cuba, Turkey, India',
      thesis: `In October ${n(1962)} two powers made a bargain about missiles in two other people's countries.`,
      parts: [
        {
          heading: 'Havana finds out',
          blocks: [
            { p: `Fidel Castro had led a revolution in Cuba in ${n(1959)}. In ${n(1961)} the CIA had sent Cuban exiles to overthrow him, and they had failed. He had every reason to think that the Americans would try again, and Soviet missiles looked like protection. When Khrushchev agreed on ${n(28)} October ${n(1962)} to take them away, nobody had asked Castro. He heard about it from the news, and he was furious.` }
          ]
        },
        {
          heading: 'Ankara is told something else',
          blocks: [
            { p: `Turkey had taken American missiles as a NATO ally. In private Kennedy's brother Robert told the Soviet ambassador that those missiles would go. He also said that the promise had to stay secret. Only a few of the president's own advisers knew. Turkey's government was told that the missiles were old and that submarines would do the job better. That was true. It was not told about the bargain.` },
            { p: `The missiles were gone by the end of April ${n(1963)}. The secret was kept for years. For a long time people thought that Kennedy had given up almost nothing, and that made the lesson of the crisis look simpler than it was.` }
          ]
        },
        {
          heading: 'A club with a closed door',
          blocks: [
            { p: `The fright of ${n(1962)} helped to push the superpowers toward rules. The Non-Proliferation Treaty, opened for signing in ${n(1968)}, divided the world into two groups. Five countries that already had the bomb could keep it for now. Everyone else who signed promised never to build one. In return, the nuclear powers that signed promised to work toward getting rid of theirs. France and China did not join until ${n(1992)}.` },
            { p: `India would not sign. Its leaders said that the treaty was unfair: it asked poorer countries to give up something that richer ones were keeping. India also had China next door, and China had tested a bomb in ${n(1964)}, two years after the two had fought a war. In May ${n(1974)} India set off a nuclear device under the desert. The government called it a peaceful explosion. Years later one of the scientists in charge said plainly that it was a bomb.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that <span class="kt">nuclear proliferation</span> means "building more bombs." An arms race is about how many. Proliferation is about how many countries.` } }
          ]
        }
      ],
      useThis: {
        tool: `Ask what was public and what was private. In October ${n(1962)} the public story and the private story were different, and allies on both sides heard the public one.`,
        limit: `We know about the secret promise because people wrote it down and the papers were opened later. Other promises may still be closed.`,
        comparison: `Compare the secret plan that Britain and France made for Ottoman land in ${n(1916)}. You can read about it in the Topic ${n('7.5')} deep reading.`
      },
      terms: [
        ['Exile', 'A person who has had to leave their own country.'],
        ['Nuclear proliferation', 'The spread of nuclear weapons to more countries.'],
        ['Arms race', 'A competition in which each side builds more weapons because the other side is building more.']
      ]
    },

    // ── 04 ────────────────────────────────────────────────────────────────────
    {
      id: 'telegram',
      num: '04',
      accent: 'rust',
      name: 'A Telegram About a War',
      navLabel: 'A telegram',
      dates: '1949 to 1953 &nbsp;·&nbsp; Pyongyang, Moscow, Beijing',
      thesis: `The war in Korea was Kim Il Sung's idea. It could not have happened in that way without Stalin's yes.`,
      parts: [
        {
          heading: 'He asked, and he asked again',
          blocks: [
            { p: `Kim Il Sung had fought the Japanese as a guerrilla. By ${n(1949)} he led the communist government in the north of Korea. Syngman Rhee led the government in the south. Both wanted one Korea, and both talked about using force to get it. Soldiers shot at each other along the line long before the war.` },
            { p: `Kim needed tanks, planes and permission. In March ${n(1949)} Joseph Stalin, the Soviet leader, told him no. American soldiers were still in the south, and Stalin did not want to fight them. By January ${n(1950)} things looked different. Most of the American troops had gone home. Communists had won in China. The Soviet Union had tested its own bomb. Kim asked again.` },
            { p: `Stalin's answer, on ${n(30)} January, was careful. "I understand the dissatisfaction of Comrade Kim Il Sung, but he must understand that such a large matter in regard to South Korea such as he wants to undertake needs large preparation. The matter must be organized so that there would not be too great a risk." If Kim wanted to talk about it, Stalin would see him. He told his ambassador to pass this on, and to add: "I am ready to help him in this matter."` }
          ]
        },
        {
          heading: 'The second paragraph',
          blocks: [
            { p: `The telegram has a second part, and it is about metal. "The Soviet Union is experiencing a great insufficiency in lead," Stalin wrote. "We would like to receive from Korea a yearly minimum of ${n('25,000')} tons of lead." Kim said that he would see to it.` },
            { p: `In April Kim went to Moscow and got his yes. It came with a condition: he must also have the agreement of Mao Zedong, China's leader. Stalin made it clear that Soviet soldiers would not come to the rescue. He would help a war, as long as somebody else fought it.` }
          ]
        },
        {
          heading: 'What it did to Korea',
          blocks: [
            { p: `The war went down the country, up it and down again in a year. After that it hardly moved, and people went on dying while the two sides talked. American planes dropped about ${n('635,000')} tons of bombs on Korea, more than in the whole Pacific part of the Second World War. By American estimates most of the North's big cities were at least half destroyed. In the South, thousands of people suspected of helping the communists were killed by their own government. In the places it captured, the North killed people too.` },
            { p: `The agreement of July ${n(1953)} stopped the shooting. It was not a peace treaty. Families who had been separated by the line stayed separated, many of them for the rest of their lives.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that Stalin ordered North Korea to attack, and do not write that he had nothing to do with it. The telegrams show Kim asking and Stalin deciding. A <span class="kt">proxy war</span> can start with the smaller partner.` } }
          ]
        }
      ],
      useThis: {
        tool: `Private messages against public ones. In public the Soviet Union said that it had no part in the war. The telegram was sent in code. When two sources disagree, ask which one was written for an audience.`,
        limit: `The telegram shows what Stalin told Kim. It does not show everything he was thinking, and historians still argue about why he changed his mind.`,
        comparison: `Watch for this in Topic ${n('8.5')}, where other colonies fight for independence and their leaders also look for powerful friends.`
      },
      terms: [
        ['Guerrilla', 'A fighter in a small group that makes surprise attacks instead of facing an army in open battle.'],
        ['Insufficiency', 'Not having enough of something.'],
        ['Proxy war', "A war in which big powers back different sides in somebody else's war instead of fighting each other openly."]
      ]
    },

    // ── 05 ────────────────────────────────────────────────────────────────────
    {
      id: 'movements',
      num: '05',
      accent: 'gold',
      name: 'Three Movements',
      navLabel: 'Three movements',
      dates: '1961 to 2002 &nbsp;·&nbsp; Luanda, Cabinda, the highlands',
      thesis: `The superpowers saw two sides in Angola. Angolans were looking at three movements, with different leaders, regions and memories.`,
      parts: [
        {
          heading: 'Who they were',
          blocks: [
            { p: `All three had fought Portugal. The <span class="kt">MPLA</span> was strongest in Luanda and the country around it. Its leader, Agostinho Neto, was a doctor and a poet who had spent time in Portuguese prisons. The <span class="kt">FNLA</span>, led by Holden Roberto, had its roots among the Kongo people of the north, and its bases were across the border in Zaire. <span class="kt">UNITA</span> was led by Jonas Savimbi, who had left the FNLA in the ${n('1960')}s. Most of its supporters were Ovimbundu people of the central highlands.` },
            { p: `The labels moved around. China helped the FNLA and UNITA before the United States did much for either one. Savimbi, who later visited the White House as an anticommunist, had once been trained in communist China. These leaders took help from whoever offered it, and they had been rivals before any superpower paid much attention.` }
          ]
        },
        {
          heading: 'Who decided in Havana',
          blocks: [
            { p: `In the first days of November ${n(1975)} Cuban instructors who had been training MPLA fighters met a South African column in battle, and some were killed. On ${n(4)} November Castro decided to send thousands of soldiers. American leaders were sure that Moscow had ordered it. Years later the historian Piero Gleijeses was allowed to read Cuban records. They show that Castro made the choice himself and told the Soviets afterward.` },
            { p: `That matters for the word "proxy." Cuba depended on Soviet oil and weapons. It also had a foreign policy of its own.` }
          ]
        },
        {
          heading: 'The oil company and its guards',
          blocks: [
            { p: `Here is one of the strangest facts of the Cold War. Most of the MPLA government's income came from oil in Cabinda, and an American company pumped it. Cuban soldiers helped to guard the area. In the ${n('1980')}s, when the United States was arming UNITA again, a communist country's troops were protecting an American company from rebels whom the American government supported.` },
            { p: `In ${n(1988)} Angola, Cuba and South Africa signed an agreement. Within a few years the foreign armies had gone home. The Cold War was ending. The war in Angola was not. It went on, with breaks, until Savimbi was killed in ${n(2002)}. By then it was plain that this had never been only somebody else's quarrel.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not describe Angolans as pawns. Weapons and soldiers from outside made the war bigger and longer. The choice to fight for power was made by Angolans.` } }
          ]
        }
      ],
      useThis: {
        tool: `Three questions for any proxy war: What did local people want? Who helped them, and why? What would the war have looked like without the help? The last one cannot be proved, but it makes you say what the help changed.`,
        limit: `Leaders left speeches, letters and files. Farmers who stepped on land mines mostly did not. Remember them when you count the cost.`,
        comparison: `Watch for this in Topic ${n('8.6')}, where new borders and old rivalries also meet at independence.`
      },
      terms: [
        ['MPLA', 'The movement that held Luanda in 1975 and formed the government of Angola.'],
        ['UNITA', "Savimbi's movement, which fought the MPLA until 2002."],
        ['Apartheid', "South Africa's system of white minority rule and forced separation by race."]
      ]
    },

    // ── 06 ────────────────────────────────────────────────────────────────────
    {
      id: 'managua',
      num: '06',
      accent: 'rust',
      name: 'Both Sides of a Small War',
      navLabel: 'A small war',
      dates: '1979 to 1990 &nbsp;·&nbsp; Nicaragua and Washington',
      thesis: `It is possible to say that a government did good things and bad things, and that its enemies did too.`,
      parts: [
        {
          heading: 'The people who won',
          blocks: [
            { p: `The <span class="kt">Sandinistas</span> were named after Augusto Sandino, who had fought American marines in Nicaragua in the ${n('1920')}s and ${n('1930')}s. In ${n(1980)}, the year after they threw out the Somozas, tens of thousands of volunteers, many of them teenagers, went into the countryside to teach people to read. Clinics opened. Land was taken from the Somoza family and its friends.` },
            { p: `The new government also made enemies. It closed the main opposition newspaper for a time. It drafted young men into the army. In ${n(1982)} it moved thousands of Miskito people, who live near the Caribbean coast, away from their villages by force. Some farmers were angry about being told what to grow and what price to take.` }
          ]
        },
        {
          heading: 'The people who fought them',
          blocks: [
            { p: `The first <span class="kt">Contras</span> were mostly men from Somoza's old National Guard, and that is how the Sandinistas described them. Later many of the fighters were farmers from the mountains and the north, and some were Miskito. President Ronald Reagan called them freedom fighters. Human rights groups wrote report after report about Contras who attacked farms and clinics and killed civilians. The same groups reported on killings by the government's side. In ${n(1985)} a group called Americas Watch put the point in the title of its report: "Violations of the Laws of War by Both Sides in Nicaragua, ${n('1981-1985')}."` }
          ]
        },
        {
          heading: 'A small country goes to court',
          blocks: [
            { p: `In April ${n(1984)} Nicaragua took the United States to the World Court over the mines in its harbors and the help to the Contras. The United States said that the court had no right to hear the case, and it stopped taking part. In June ${n(1986)} the judges decided that the United States had broken international law. They told it to stop, and to pay for the damage. It did not pay.` },
            { p: `The secret supply line came apart that autumn. Officials at the White House had sold weapons to Iran and used some of the money for the Contras, after Congress had said no. It was on television for months, and officials had to answer questions in public. In the Soviet Union, which had sent its army into Afghanistan in ${n(1979)}, it was dangerous to argue about that war in public. The scientist Andrei Sakharov did, and in January ${n(1980)} he was arrested and sent away to a city closed to foreigners.` },
            { p: `In February ${n(1990)} Nicaraguans voted. The winner was Violeta Chamorro, whose husband, a newspaper editor, had been murdered in ${n(1978)} after years of criticizing the Somozas. Many voters wanted the war to stop, and they believed that it would not stop while the Sandinistas were in power. The Sandinistas lost, and they left office.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that Congress controlled what happened to the Contras. It voted to cut off the money, and some officials went around the vote. The vote mattered, and so did the way around it.` } }
          ]
        }
      ],
      useThis: {
        tool: `Labels as evidence. "Freedom fighters," "Contras" and "mercenaries" were names for some of the same people. Ask who chose each name, and what it was meant to make you feel.`,
        limit: `Death counts for this war run from about ${n('10,000')} to more than ${n('40,000')}. When you use a number like ${n('30,000')}, write "about."`,
        comparison: `Compare Guatemala in ${n(1954)}, where the CIA helped to overthrow an elected president and there was no vote in Congress to stop it.`
      },
      terms: [
        ['Contras', 'Armed rebels who fought the Sandinista government with American help.'],
        ['Civilian', 'A person who is not in the armed forces.'],
        ['Draft', 'A law that makes people serve in the army.']
      ]
    }
  ],

  closing: {
    heading: 'Building a Comparison',
    navLabel: 'Comparison',
    intro: 'Four short cards on the parts of a good comparison. Each one tells you what to look for and leaves the last step to you.',
    pairs: [
      {
        category: 'Likeness',
        title: 'What did both of them do?',
        body: `Pick one thing and check it on both sides. "Both made alliances" is true and thin. Add what the alliance promised, or what a member was expected to give, and it starts to say something.`
      },
      {
        category: 'Difference',
        title: 'Did they do it in the same way?',
        body: `Look inside the likeness. Two countries can use the same tool and hold it differently. Ask who agreed to it, who was allowed to object, and what was kept secret.`
      },
      {
        category: 'Reason',
        title: 'Why were they different?',
        body: `A comparison without a reason is a list with two columns. Look at how each superpower was governed at home, and at what each one was most afraid of. Then write the sentence that has "because" in it.`
      },
      {
        category: 'Limit',
        title: 'What does not fit?',
        body: `Go back through the six places and find one that breaks your sentence. Do not hide it. Change the sentence until it can live with that piece of evidence.`
      }
    ]
  }
};
