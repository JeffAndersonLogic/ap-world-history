'use strict';

/**
 * Topic 7.8, Mass Atrocities After 1900: the deep reading.
 *
 * Rewritten 2026-12-28 from docs/TOPIC-7-8-STORY-DRAFT.md, for the topic rebuild.
 * The older chapter gave "five recurring conditions" and tested every case
 * against them, which taught that all mass atrocities have the same causes. The
 * CED asks for "various causes", so this chapter keeps the two questions of the
 * First & 10 (why this group? why then?) and lets the answers differ.
 *
 * What it adds to the First & 10: what an ambassador wrote home, what a Soviet
 * order said and left out, who did the work of the Holocaust, how the word
 * became a law, a mayor who changed sides, and what courts can and cannot do.
 * Every claim is a row in docs/TOPIC-7-8-CLAIM-LEDGER.md.
 */

module.exports = {
  topicKey: 't7-8',
  slug: 'topic-7-8-mass-atrocities',
  sourceFile: 'deep-reading-topic-7-8-mass-atrocities.html',
  lessonFile: 'lesson-7-8-mass-atrocities.html',

  docTitle: 'BeHistorical | Deep Reading | Topic 7.8: From a Question to a Courtroom',
  eyebrow: 'Topic 7.8 &nbsp;·&nbsp; Deep Reading &nbsp;·&nbsp; AP World History: Modern',
  titleHtml: 'From a Question to a <em>Courtroom</em>',
  deck: `Why is the killing of a million people a lesser crime than the killing of one? This chapter follows that question through telegrams, orders, laws and verdicts. It is about terrible things. Read it at your own speed, and stop when you need to.`,
  meta: ['Six sections', 'The Armenians, Ukraine, the Holocaust, the Genocide Convention, Rwanda, the courts', 'Read alongside the First & 10'],
  footerNote: 'Topic 7.8 &nbsp;·&nbsp; From a Question to a Courtroom &nbsp;·&nbsp; Companion to the First &amp; 10',

  howTo: {
    heading: 'How to Use This',
    intro: `Each section takes one part of the story further than the First & 10 could. You do not have to read all six. For every case keep asking the same two questions: Why this group? Why then? The answers will not be the same.`,
    steps: [
      `<b>01 What the ambassador wrote:</b> the Armenians, <span class="num">1915</span> to <span class="num">1921</span>.`,
      `<b>02 What the order left out:</b> Ukraine, <span class="num">1932</span> and <span class="num">1933</span>.`,
      `<b>03 From a law to a murder:</b> the Holocaust, <span class="num">1933</span> to <span class="num">1945</span>.`,
      `<b>04 The man with the briefcase:</b> how a word became a law.`,
      `<b>05 The mayor who changed:</b> Rwanda, <span class="num">1994</span>.`,
      `<b>06 What a courtroom can do:</b> Cambodia, Bosnia, Rwanda and the courts.`,
      `<b>Then the closing section</b>, which shows how to build an answer about causes and connections.`
    ]
  },

  empires: [
    // ── 01 ────────────────────────────────────────────────────────────────────
    {
      id: 'armenians',
      num: '01',
      accent: 'gold',
      name: 'What the Ambassador Wrote',
      navLabel: 'The Armenians',
      dates: '1915 to 1921 &nbsp;·&nbsp; Constantinople and Berlin',
      thesis: `The world was told about the killing of the Armenians while it was happening. Knowing was not the same as stopping it.`,
      parts: [
        {
          heading: 'A nation that left people out',
          blocks: [
            { p: `The Ottoman Empire had ruled many peoples for centuries. By <span class="num">1914</span> it had lost most of its land in Europe (Topic <span class="num">7.1</span>), and the men who ran it had a new idea of what should be saved. They belonged to a party that people called the <span class="kt">Young Turks</span>. They wanted a nation that was Turkish and Muslim. About <span class="num">1.5</span> million Armenians, most of them Christians, lived in the empire, many of them in the east.` },
            { p: `Armenians had suffered mass killings before, in the <span class="num">1890s</span>. What was new in <span class="num">1915</span> was a government that was at war, that had just been beaten badly by Russia, and that wanted someone to blame. Most Armenian soldiers had been loyal. But some Armenians had joined Russian forces, and in April Armenians in the city of Van, fearing a massacre, took up arms and held part of the city against the government. The leaders used this against every Armenian, including children and people who lived far from any fighting.` }
          ]
        },
        {
          heading: 'A telegram to Washington',
          blocks: [
            { p: `Henry Morgenthau was the American ambassador in Constantinople. The United States was not yet in the war, so his people could still travel and send reports. On <span class="num">16</span> July <span class="num">1915</span> he sent this to Washington: "Deportation of and excesses against peaceful Armenians is increasing and from harrowing reports of eye witnesses it appears that a campaign of race extermination is in progress under a pretext of reprisal against rebellion." A <span class="kt">pretext</span> is a false reason that hides the real one.` },
            { p: `The next lines are easy to skip, but they matter. Morgenthau wrote that "protests as well as threats are unavailing," which means that they did not work. He believed that "nothing short of actual force" would stop it, and that the United States was "not in a position" to use force.` },
            { p: `Britain, France and Russia were already at war with the Ottomans. In May they had said that they would "hold personally responsible" the members of the government. Britain and France won the war three years later. Russia had left it after its revolutions.` }
          ]
        },
        {
          heading: 'Justice, almost',
          blocks: [
            { p: `After the defeat, Ottoman courts did put some officials on trial. In July <span class="num">1919</span> a court sentenced Talaat Pasha and other leaders to death. They were not in the room. They had left the country. Britain held more than <span class="num">100</span> Ottoman officials and officers on the island of Malta, but it never put them on trial. In <span class="num">1921</span> it let the last of them go, in exchange for British prisoners.` },
            { p: `A young Polish Jew named Raphael Lemkin read in the newspapers that the prisoners of Malta were being freed. "I was shocked," he wrote years later. "A nation was killed and the guilty persons were set free." Then he asked the question that begins this chapter. The other news from <span class="num">1921</span> made it sharper. In Berlin Soghomon Tehlirian had shot Talaat, and a court had a clear law about one man with a gun. No law between countries named what Talaat's government had done, or said who must punish it. This is where the thread of the topic begins.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not write that historians are evenly split about whether this was genocide. Most scholars who study it say that it was. The government of Turkey says that it was not, and calls that name "legally unfounded." A government's position and a disagreement among historians are two different things. Name whose view it is.` } }
          ]
        }
      ],
      useThis: {
        tool: `A cause with two layers. Find the idea that made the Armenians a target. Then find what had just happened when the leaders acted. The idea answers "why this group?" and the event answers "why then?"`,
        limit: `Morgenthau reported what witnesses told him. He did not see the deportations himself. His telegram is strong evidence about what governments knew in July <span class="num">1915</span>, and weaker evidence about any one place.`,
        comparison: `Compare the <em>millet</em> system of the older Ottoman Empire, which let Christians and Jews run many of their own affairs under a Muslim ruler. An empire can live with many peoples. A nation that wants to be only one people may not.`
      },
      terms: [
        ['Young Turks', 'The nationalist party that controlled the Ottoman government during World War I.'],
        ['Deportation', 'Forcing people to leave the place where they live.'],
        ['Pretext', 'A false reason that hides the real one.']
      ]
    },

    // ── 02 ────────────────────────────────────────────────────────────────────
    {
      id: 'ukraine',
      num: '02',
      accent: 'rust',
      name: 'What the Order Left Out',
      navLabel: 'Ukraine',
      dates: '1932 and 1933 &nbsp;·&nbsp; Moscow and Ukraine',
      thesis: `No document in this section says "starve them." To understand what happened, you have to read what the orders say, what they leave out, and what they did to people.`,
      parts: [
        {
          heading: 'Three orders',
          blocks: [
            { p: `The first kind of order was a number. Each part of the Soviet Union was told how much grain to hand over. For Ukraine in <span class="num">1932</span> the numbers were set too high to meet.` },
            { p: `The second came on <span class="num">18</span> November <span class="num">1932</span>. Farms that did not deliver enough went on a <span class="kt">blacklist</span>. For them the order demanded "immediate suspension of delivery of goods," and the removal of "all available goods" from their shops. It spoke of farms that were "maliciously sabotaging" the plan. In other words, a farm that had no grain was treated as a farm that was hiding it.` },
            { p: `The third came on <span class="num">22</span> January <span class="num">1933</span>, signed by Vyacheslav Molotov and Joseph Stalin. Peasants were leaving Ukraine "for bread." The order put those words in quotation marks. It said the flight had been "organized by enemies of Soviet rule," and it told officials to stop peasants from leaving Ukraine and the region next to it, the North Caucasus. More than <span class="num">225,000</span> people were caught, and most were sent back to their villages.` }
          ]
        },
        {
          heading: 'Peasants, or Ukrainians?',
          blocks: [
            { p: `About <span class="num">3.5</span> to <span class="num">3.9</span> million people died in Ukraine. Most historians agree that the government's own policies caused the famine. They disagree about <span class="kt">intent</span>, which means what the leaders were trying to do.` },
            { p: `Some point out that people starved in Russia too, and that in Kazakhstan about <span class="num">1.5</span> million people died, about a quarter of everyone there. To these historians, Stalin was at war with peasants everywhere. He wanted their grain and an end to their resistance.` },
            { p: `Others point to what was special about Ukraine. The border was closed around it and the North Caucasus, where many Ukrainians lived. In the same years the police arrested thousands of Ukrainian writers, teachers and church leaders. To these historians, Stalin was trying to break a people that might want its own country.` },
            { p: `Ukraine calls the famine the <span class="kt">Holodomor</span>, which means death by hunger. In <span class="num">1953</span> Raphael Lemkin called what happened in Ukraine "perhaps the classic example of Soviet genocide." He meant the whole attack: on the writers, on the church and on the peasants together.` }
          ]
        },
        {
          heading: 'Silence',
          blocks: [
            { p: `The Soviet government told the world that there was no famine. It went on selling grain to other countries. Inside the country people learned not to speak about it. For more than fifty years families in Ukraine passed the story on in private. After Ukraine became independent in <span class="num">1991</span>, the records began to open, memorials went up, and in <span class="num">2006</span> its parliament declared that the Holodomor was a genocide.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `"Historians disagree about Ukraine" does not mean that they doubt it happened. Most also agree that the government's policies caused it, though a few give more weight to bad harvests. Be exact about what the main argument is about: what the government meant to do.` } }
          ]
        }
      ],
      useThis: {
        tool: `A cause that comes from a plan. Find one thing the government wanted and one thing it feared. Then name the order that turned hunger into a trap.`,
        limit: `Orders tell you what leaders wanted done and what they said about it to each other. They do not tell you everything the leaders thought. That is why intent is so hard to prove, and why the argument goes on.`,
        comparison: `Compare the famine in <em>Ireland</em> in the <span class="num">1840s</span> (Topic <span class="num">6.6</span>), which began with a plant disease. In both, food left the country while people starved. In Ukraine the state itself took the grain and closed the way out.`
      },
      terms: [
        ['Blacklist', 'In Ukraine in 1932, a list of farms and villages that were cut off from all goods.'],
        ['Holodomor', 'The Ukrainian name for the famine of 1932 and 1933. It means death by hunger.'],
        ['Intent', 'What someone is trying to do. It must be proved before a killing can be called genocide.']
      ]
    },

    // ── 03 ────────────────────────────────────────────────────────────────────
    {
      id: 'holocaust',
      num: '03',
      accent: 'iron',
      name: 'From a Law to a Murder',
      navLabel: 'The Holocaust',
      dates: '1933 to 1945 &nbsp;·&nbsp; Germany and occupied Europe',
      thesis: `In <span class="num">1933</span> most of the Jews of Germany were German citizens. By <span class="num">1945</span> six million of the Jews of Europe had been murdered. Between those two dates there were many steps, and at each one many people could have acted differently.`,
      parts: [
        {
          heading: 'Making neighbors into strangers',
          blocks: [
            { p: `About <span class="num">505,000</span> Jews lived in Germany in <span class="num">1933</span>, less than one person in a hundred. About <span class="num">100,000</span> German Jews had served in the army in World War I. The Nazis said that none of this counted. They claimed that Jews were a race and that belonging was a matter of blood. No science supports this.` },
            { p: `Laws turned the lie into daily life. In April <span class="num">1933</span> many Jews lost their jobs in government. Men who had fought at the front could stay at first, but not for long. In September <span class="num">1935</span> the <span class="kt">Reich Citizenship Law</span> said that a citizen had to be "of German or related blood" and that only a citizen had "full political rights." Another law of the same day banned marriage between Jews and other Germans. When officials had to decide who was a Jew, they looked mostly at the religion of a person's grandparents. There was no blood test for a race, because there was no race to test for.` }
          ]
        },
        {
          heading: 'Doors that closed',
          blocks: [
            { p: `Many Jews tried to leave. In July <span class="num">1938</span> people from <span class="num">32</span> countries met at Evian, in France, to talk about the refugees. One after another they said that they were sorry, and that they could not take more. The Dominican Republic was the exception.` },
            { p: `Four months later, on <span class="num">9</span> and <span class="num">10</span> November, Nazis burned more than <span class="num">1,400</span> synagogues in Germany and the lands it had taken over (Austria and part of Czechoslovakia), smashed Jewish shops and homes, and sent about <span class="num">26,000</span> Jewish men to concentration camps. It is often called <span class="kt">Kristallnacht</span>, the night of broken glass. More than half of Germany's Jews did manage to leave before the war stopped most travel. Many of them went to countries that Germany later conquered.` }
          ]
        },
        {
          heading: 'What the war changed',
          blocks: [
            { p: `Germany's conquests brought millions of Jews under Nazi rule. In Poland they were forced into ghettos. In Warsaw more than <span class="num">400,000</span> people were shut into a small part of the city, and tens of thousands died there of hunger and disease.` },
            { p: `When Germany invaded the Soviet Union in June <span class="num">1941</span>, special units followed the army and shot Jews, first mostly men, and soon women and children too. On <span class="num">29</span> and <span class="num">30</span> September they murdered <span class="num">33,771</span> people at <span class="kt">Babyn Yar</span>, a ravine outside Kyiv. We know the number because the killers wrote it down in a report. About two million Jews were murdered in mass shootings and related massacres.` },
            { p: `From late <span class="num">1941</span> the Nazis built killing centers, places whose purpose was murder. About <span class="num">2.7</span> million Jews were killed in them, most of them within hours of getting off a train. In January <span class="num">1942</span> fifteen officials met in a house on a lake at Wannsee, near Berlin, to plan how their offices would work together. They were not deciding whether to do it. That had been decided.` }
          ]
        },
        {
          heading: 'Who did the work',
          blocks: [
            { p: `The police planned the deportations. The Transport Ministry made the timetables. The Foreign Office asked other governments to hand over their Jews. In country after country local police and officials helped. Some people did it out of hatred, some for money or a promotion, some because they were told to.` },
            { p: `Others refused, or hid people. In Denmark, in October <span class="num">1943</span>, ordinary Danes helped more than <span class="num">7,000</span> Jews cross the sea to Sweden in small boats. It shows that a choice was possible, though in Poland the punishment for hiding a Jew was often death.` },
            { p: `Jews resisted in many ways. In the Warsaw ghetto a secret group led by the historian Emanuel Ringelblum collected thousands of papers: diaries, school essays, candy wrappers, orders on the wall. They buried them in boxes and milk cans. Dawid Graber, who was nineteen, helped bury the first part in August <span class="num">1942</span>. He wrote: "I would love to see the moment in which the great treasure will be dug up and scream the truth at the world." He did not live to see it. Searchers found the first boxes in <span class="num">1946</span>, and workers found two milk cans in <span class="num">1950</span>.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `The Holocaust did not begin with camps, and it was not a plan written in <span class="num">1933</span> and then carried out line by line. It grew step by step. That is harder to explain, and it is a better answer, because it shows where people could have stopped it.` } }
          ]
        }
      ],
      useThis: {
        tool: `A chain of causes. Find one lie, one law and one thing that the war changed. For each link, ask what it made possible that was not possible before.`,
        limit: `A chain can sound as if it had to happen. It did not. At Evian, in the offices and in the towns, people chose.`,
        comparison: `Compare <em>total war</em> (Topic <span class="num">7.7</span>). Governments used factories, railways and offices to fight other countries. The Nazis used the same tools against people who had no army.`
      },
      terms: [
        ['Antisemitism', 'Hatred of Jews.'],
        ['Reich Citizenship Law', 'The law of September 1935 that took citizenship away from Jews in Germany.'],
        ['Ghetto', 'A closed-off, crowded part of a city where the Nazis forced Jews to live.'],
        ['Killing center', 'A camp built for murder.']
      ]
    },

    // ── 04 ────────────────────────────────────────────────────────────────────
    {
      id: 'lemkin',
      num: '04',
      accent: 'oxide',
      name: 'The Man With the Briefcase',
      navLabel: 'A word and a law',
      dates: '1941 to 1988 &nbsp;·&nbsp; Nuremberg, Paris, Washington',
      thesis: `The world had a crime without a name. One stubborn man gave it a name, and then spent years asking for a law to go with it.`,
      parts: [
        {
          heading: 'Making a word',
          blocks: [
            { p: `Raphael Lemkin escaped from Poland after the German invasion of <span class="num">1939</span> and reached the United States in <span class="num">1941</span>. He read the laws the Germans had made for the countries they ruled, and he saw a pattern in them: a people could be destroyed by attacks on its food, its schools, its language and its leaders, as well as by killing.` },
            { p: `In <span class="num">1944</span> he published a long book about it. In it he made a new word from the Greek <em>genos</em>, a people, and <em>-cide</em>, from Latin, killing. It meant "the destruction of a nation or of an ethnic group." He later learned that <span class="num">49</span> members of his own family, his parents among them, had been murdered.` }
          ]
        },
        {
          heading: 'Nuremberg was not enough',
          blocks: [
            { p: `The trial of <span class="num">22</span> Nazi leaders at Nuremberg set a rule that still matters. "Crimes against international law are committed by men, not by abstract entities," the judges wrote, "and only by punishing individuals who commit such crimes can the provisions of international law be enforced." An abstract entity is something like a state, which cannot sit in a cell.` },
            { p: `But the judges mostly punished what the Nazis had done during the war. What about a government that attacked its own people in a time of peace? Lemkin wanted a law with no such gap. That is why Article <span class="num">1</span> of the Convention says "whether committed in time of peace or in time of war."` }
          ]
        },
        {
          heading: 'What it took to get 56 votes',
          blocks: [
            { p: `At the new United Nations Lemkin had no office and no title. He wrote letter after letter and went to see delegates in person. The countries argued about every line. One argument was about whether to protect political groups as well as national, ethnic, racial and religious ones. Some countries said that they might not join if political groups were on the list. In the end they were left off.` },
            { p: `The Convention passed on <span class="num">9</span> December <span class="num">1948</span>, by <span class="num">56</span> votes to none. The law could reach "rulers, public officials or private individuals." It promised to prevent and to punish. But it set up no court and no force. Someone would have to act.` },
            { p: `The United States did not join until <span class="num">1988</span>. Some senators feared that the law would be used against the United States, for example over the way it treated Black Americans. Lemkin never saw it. He died in <span class="num">1959</span>, poor and worn out, and only a few people came to his funeral.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Do not say that the Convention covers every mass killing. It covers acts meant to destroy a group of one of four kinds. Other terrible crimes have other names in law, such as <em>crimes against humanity</em>. A crime does not have to be genocide to be terrible.` } }
          ]
        }
      ],
      useThis: {
        tool: `A connection with a link in it. Take two events and join them with the word "because." If the words after "because" only give a date, there is no link yet. Say what the first event did that made the second one possible.`,
        limit: `One man did not make the law alone. The Holocaust had shocked the world, and many countries, women's groups and religious groups pushed for the Convention.`,
        comparison: `Compare the movement to <em>end slavery</em> (Topic <span class="num">5.1</span>). There too, people who had no army changed what governments were allowed to do, and changing the law was not the same as ending the crime.`
      },
      terms: [
        ['Genocide', 'The attempt to destroy a group of people because of who they are.'],
        ['Convention', 'An agreement between countries.'],
        ['Crimes against humanity', 'Large-scale attacks on ordinary people, such as mass murder or deportation, whether or not the goal is to destroy a whole group.']
      ]
    },

    // ── 05 ────────────────────────────────────────────────────────────────────
    {
      id: 'rwanda',
      num: '05',
      accent: 'gold',
      name: 'The Mayor Who Changed',
      navLabel: 'Rwanda',
      dates: '1930s to 1994 &nbsp;·&nbsp; Rwanda and New York',
      thesis: `Rwanda is often described as an old hatred that exploded. The evidence shows something else: a plan made by people in power, a war they used, and choices made in every town.`,
      parts: [
        {
          heading: 'A line on a card',
          blocks: [
            { p: `Hutu, Tutsi and Twa spoke one language, shared a religion and lived on the same hills. The words had long been used, and most rulers had been Tutsi, but people sometimes moved from one group to another. Belgium, which ruled Rwanda after World War I, made the line hard. It decided that Tutsi alone should be officials. In the <span class="num">1930s</span> it wrote each person's group on an <span class="kt">identity card</span>.` },
            { p: `Around independence the Belgians changed sides and backed Hutu leaders. From <span class="num">1959</span> thousands of Tutsi were killed and hundreds of thousands left the country. In October <span class="num">1990</span> an army led by those exiles and their children, the Rwandan Patriotic Front, attacked from Uganda.` }
          ]
        },
        {
          heading: 'The people who did not want peace',
          blocks: [
            { p: `In August <span class="num">1993</span> the government and the RPF signed a peace deal to share power. For the small circle around the president, sharing meant losing. They trained militias. A new private radio station, RTLM, mixed popular music with warnings about Tutsi. Since the war began, leaders had called Tutsi "accomplices" of the invading army. It was a lie about people who had stayed home and done nothing, and it answers the question "why this group?"` },
            { p: `On <span class="num">11</span> January <span class="num">1994</span> General Roméo Dallaire, who led the small UN force, sent a cable to New York. An informer who trained militia fighters had been told to list all the Tutsi in the capital. "He suspects it is for their extermination," Dallaire wrote. The general said that he planned to seize the hidden weapons within <span class="num">36</span> hours. The answer was that his orders did not allow it.` },
            { p: `On <span class="num">6</span> April the president's plane was shot down. Who did it is still not settled. Within hours extremists were killing leaders who wanted peace, and Tutsi.` }
          ]
        },
        {
          heading: 'Taba, April 1994',
          blocks: [
            { p: `Jean-Paul Akayesu was the mayor of a town called Taba. For the first days, witnesses agreed, he tried to keep the killers out. He told the court that when militia fighters shot at people fleeing from the capital, his police fired back and killed three of the militia. For almost two weeks Taba was mostly quiet.` },
            { p: `On <span class="num">18</span> April the new government called the mayors to a meeting. After that day, the judges later found, Akayesu changed. Witnesses said that he now wore a military jacket. He told a crowd to unite against the enemy, and people understood that he meant the Tutsi. At least <span class="num">2,000</span> Tutsi were killed in Taba.` },
            { p: `Why does one town matter? It shows how the plan worked. Orders came down through officials, and officials who held back were threatened, replaced or won over. Many ordinary people took part, out of fear, out of greed, or because they believed the radio. Human Rights Watch found that others "refused to come, even at the risk of their lives."` },
            { p: `At least half a million people were murdered in about a hundred days, and many estimates are <span class="num">800,000</span> or more. On <span class="num">21</span> April the UN Security Council had voted to cut its force to <span class="num">270</span>. The killing ended in July, when the RPF won the war. RPF soldiers also killed thousands of civilians. Those crimes were not a genocide, but they were crimes, and few people were ever tried for them.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Avoid "ancient tribal hatred." It explains nothing about <em>why <span class="num">1994</span></em>, and it lets the planners disappear. Ask who gave orders, who gained, and what they were afraid of losing.` } }
          ]
        }
      ],
      useThis: {
        tool: `Old causes and new ones. Sort the causes in this section into two lists: things that were in place long before <span class="num">1994</span>, and things that happened in the last four years. Which list helps you answer "why then?"`,
        limit: `Akayesu told his story in court, where he had a reason to make himself look powerless. The judges compared it with what many witnesses said. You should ask the same of any witness: what did this person want us to believe?`,
        comparison: `Compare the <em>casta</em> labels of Spanish America (Topic <span class="num">4.7</span>), which officials and priests wrote down in records. When a government writes a line on a form, the line can become harder than it was before.`
      },
      terms: [
        ['Identity card', 'In Rwanda, a card every adult carried that named the person\'s group.'],
        ['RTLM', 'A private radio station in Rwanda that called Tutsi the enemy.'],
        ['Militia', 'An armed group of people who are not regular soldiers.']
      ]
    },

    // ── 06 ────────────────────────────────────────────────────────────────────
    {
      id: 'courts',
      num: '06',
      accent: 'rust',
      name: 'What a Courtroom Can Do',
      navLabel: 'The courts',
      dates: '1993 to today &nbsp;·&nbsp; Arusha, Phnom Penh, The Hague',
      thesis: `For almost fifty years no international court punished anyone for genocide. Then such courts began to act. What they did, and what they could not do, are both part of the answer.`,
      parts: [
        {
          heading: 'Three verdicts',
          blocks: [
            { p: `<b>Rwanda.</b> On <span class="num">2</span> September <span class="num">1998</span> a United Nations court found Jean-Paul Akayesu guilty of genocide. No international court had ever given that verdict before. The judges looked for intent, and found it in his words and in what was done in front of him. In <span class="num">2003</span> the same court convicted men who had used a radio station and a newspaper. A judge told one of them: "Without a firearm, machete or any physical weapon, you caused the death of thousands of innocent civilians." In <span class="num">2007</span> a higher chamber of the court threw out his conviction for genocide itself. It kept a conviction for public incitement (calling on people to commit genocide), because he had not stopped or punished the people at his station who did it.` },
            { p: `<b>Bosnia.</b> As Yugoslavia broke apart, a war began in Bosnia in <span class="num">1992</span>. In July <span class="num">1995</span> Bosnian Serb forces took the town of Srebrenica, which the United Nations had promised to protect, and murdered about <span class="num">8,000</span> Bosnian Muslim men and boys. Two international courts have called it genocide.` },
            { p: `<b>Cambodia.</b> Vietnam's army drove out the Khmer Rouge in January <span class="num">1979</span>. But Vietnam was on the Soviet side in the Cold War, so many countries would not accept the new government. For more than ten years Cambodia's seat at the United Nations stayed with the Khmer Rouge and their partners. In August <span class="num">1979</span> the new government tried Pol Pot and one other leader for genocide. They were not in the room, and many countries called it a show trial. A court with United Nations help did not open until <span class="num">2006</span>. In <span class="num">2018</span> it found two old men guilty of genocide. Nuon Chea was guilty of genocide against the Vietnamese and the Cham, and Khieu Samphan against the Vietnamese. Most of the dead were Khmer, and for them the verdict was a different one: crimes against humanity.` }
          ]
        },
        {
          heading: 'Why the Khmer Rouge does not fit the law',
          blocks: [
            { p: `The <span class="kt">Khmer Rouge</span> wanted to turn Cambodia into a country of farmers with no classes, no money and no religion. They decided that whole kinds of people stood in the way: city people, teachers, monks, soldiers of the old government. Survivors remember a saying: "To keep you is no gain; to lose you is no loss."` },
            { p: `Look back at the four kinds of groups in the Genocide Convention. "Teachers" and "city people" are not among them. A political or social group is not protected. So the law that Lemkin fought for could name only part of what happened in Cambodia. The decision made in <span class="num">1948</span> to leave political groups out had a consequence seventy years later.` }
          ]
        },
        {
          heading: 'Neighbors',
          blocks: [
            { p: `After <span class="num">1994</span> more than <span class="num">120,000</span> people were locked up in Rwanda, in prisons built for about <span class="num">12,000</span>. Ordinary courts could not have tried them all for a very long time. So the government used <span class="kt">gacaca</span>, village courts where neighbors sat as judges in the open air. From <span class="num">2005</span> to <span class="num">2012</span> they heard well over a million cases, many of them about stolen property.` },
            { p: `Some families learned at last where their relatives were buried. Human Rights Watch praised the speed and the open talk. It also found that many of the accused did not get a fair trial, that some witnesses were frightened into silence, and that crimes by the winning army were kept out.` }
          ]
        },
        {
          heading: 'A permanent court',
          blocks: [
            { p: `Since <span class="num">2002</span> there has been an <span class="kt">International Criminal Court</span> in The Hague. About <span class="num">125</span> countries belong to it. The United States, Russia and China do not. It cannot try anything that happened before <span class="num">2002</span>, and it has no police of its own, so it needs countries to arrest the people it charges.` },
            { p: `For survivors, a verdict is only one kind of answer. Many wrote or recorded what they had seen. They built memorials in Yerevan, Kyiv, Warsaw, Phnom Penh and Kigali. They taught children the names. When people today argue about whether to use the word genocide, they are arguing partly about the past and partly about what countries have promised to do.` },
            { note: { kind: 'misconception', label: 'Common mistake to avoid', html: `Two answers are too simple: "the law changed everything" and "the law changed nothing." The law did not prevent Cambodia, Rwanda or Srebrenica. It did make it possible to put leaders on trial. Say both, with an example of each.` } }
          ]
        }
      ],
      useThis: {
        tool: `A consequence with a limit. Say what a law, a court or a memorial changed. Then say what it could not change. Can you name one of each from this section?`,
        limit: `Court records are rich evidence, but a trial looks at one person and at what can be proved. It leaves out much of what survivors remember.`,
        comparison: `Compare <em>Nuremberg</em>. There the winners of a war judged the losers. In Arusha and Phnom Penh judges from several countries sat together, in courts that the United Nations set up or supported. Does that change how fair a trial seems? Why?`
      },
      terms: [
        ['Khmer Rouge', 'The Communist movement that ruled Cambodia from 1975 to 1979.'],
        ['Cham', 'A Muslim people of Cambodia.'],
        ['Gacaca', 'Village courts in Rwanda where neighbors judged cases from the genocide. Say "ga-CHA-cha."'],
        ['International Criminal Court', 'A permanent court in The Hague, open since 2002, that can try individual people for genocide and other grave crimes.']
      ]
    }
  ],

  closing: {
    heading: 'Building an Answer About Causes and Connections',
    navLabel: 'Building an answer',
    intro: `Four short cards on the parts of a good answer. Each one tells you what to look for and leaves the last step to you.`,
    pairs: [
      {
        category: 'Cause',
        title: 'Why this group?',
        body: `Look for an idea that the people in power had about the nation, and for what they said was wrong with the group. Then check it. Was it true? In every case here the accusation was false or was laid on a whole people for what a few had done. Say what the idea was and whose idea it was.`
      },
      {
        category: 'Cause',
        title: 'Why then?',
        body: `Look for what changed: a war, a defeat, a victory, a plan, a peace deal. An old hatred cannot explain a new date by itself. Choose a case and name the thing that gave its leaders their chance.`
      },
      {
        category: 'Comparison',
        title: 'What is different?',
        body: `War helps explain both <span class="num">1915</span> and <span class="num">1941</span>. Did it do the same job? Look at how each war was going for the leaders at that moment. Finish the thought in your own words, and you will have something better than "both happened during a war."`
      },
      {
        category: 'Connection',
        title: 'What comes after "because"?',
        body: `Choose two events that are years apart. Write "... is connected to ... because ..." and cover the last part with your hand. If the sentence still says the same thing, you have only put the events in order. Go back to the section and find the link: a person, a word, a law, a lesson that someone learned.`
      }
    ]
  }
};
