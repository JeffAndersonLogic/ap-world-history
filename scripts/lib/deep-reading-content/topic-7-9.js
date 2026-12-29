'use strict';

/**
 * Topic 7.9, Causation in Global Conflict: the deep reading.
 *
 * Rewritten 2026-12-29 in the 7.9 build, from the story in
 * docs/TOPIC-7-9-STORY-DRAFT.md, which was built from the CED
 * (scripts/lib/ced-source/unit-7.js, p. 138). The chapter it replaces credited
 * Topic 7.4 with material 7.4 does not teach and called 1914 "a war nobody quite
 * chose", which is one side of an argument stated as fact.
 *
 *   1. The car in the clearing: 1918, the museum and its stone, 1940.
 *   2. KC-6.2.I, KC-6.2.I.A and KC-6.2.II.D: broken orders as open doors, and
 *      Mexico as the limit case.
 *   3. 1914: promises, choices and the historians who disagree; Du Bois in 1915.
 *   4. The 1930s: two elections, Hitler in private, and the CED's "especially".
 *   5. KC-6.1: ammonia, penicillin and fission, one invention with two uses.
 *   6. KC-6.2: weighing, and why "take it away" is always an argument.
 *
 * The chapter awards no winner. Every date, number, name and quotation is a row
 * in docs/TOPIC-7-9-CLAIM-LEDGER.md.
 */

module.exports = {
  topicKey: 't7-9',
  slug: 'topic-7-9-causation-global-conflict',
  sourceFile: 'deep-reading-topic-7-9-causation-global-conflict.html',
  lessonFile: 'lesson-7-9-causation-global-conflict.html',

  docTitle: 'BeHistorical | Deep Reading | Topic 7.9: The Car in the Clearing',
  eyebrow: 'Topic 7.9 &nbsp;·&nbsp; Deep Reading &nbsp;·&nbsp; AP World History: Modern',
  titleHtml: 'The Car in the <em>Clearing</em>',
  deck: `One railway car, two wars. In 1918 it was where the first one stopped. In 1940 it was where France gave up in the second. This chapter goes back to it and asks the question again, more slowly: which causes brought the world back there, and how would you prove it? You will meet a revolution that never became a world war, a promise made in secret, two elections, an invention that feeds and kills, and historians who do not agree with each other.`,
  meta: ['Six sections', 'The railway car, broken empires, 1914, the 1930s, science, and weighing causes', 'Read alongside the First & 10'],
  footerNote: 'Topic 7.9 &nbsp;·&nbsp; The Car in the Clearing &nbsp;·&nbsp; Companion to the First &amp; 10',

  howTo: {
    heading: 'How to Use This',
    intro: `The First &amp; 10 gave every cause a job: it built the pressure, opened the door, chose war, or made the war bigger. Each section here looks harder at one part of that story. You do not have to read all six. Pick the cause you want to argue for, read its section, and then read the section for the cause you think is its strongest rival.`,
    steps: [
      `<b>01 The car in the clearing:</b> what the second war had to do with the first.`,
      `<b>02 Broken orders:</b> two open doors, and one revolution that never became a world war.`,
      `<b>03 The summer of 1914:</b> promises, choices and blame.`,
      `<b>04 Two elections:</b> how a door opened in Germany, and who came through it.`,
      `<b>05 Bread and bombs:</b> what science did, and what it did not do.`,
      `<b>06 Weighing:</b> how to use the three tests without fooling yourself.`,
      `<b>Then the closing section</b>: the case for and against four causes, for you to build your own claim.`
    ]
  },

  empires: [
    // ── 01 ────────────────────────────────────────────────────────────────────
    {
      id: 'car',
      num: '01',
      accent: 'gold',
      name: 'The Car in the Clearing',
      navLabel: 'The car',
      dates: '1918 to 1940 &nbsp;·&nbsp; Compi&egrave;gne, France',
      thesis: `Germany signed in this railway car to stop fighting in <span class="num">1918</span>, and France signed in it after losing in <span class="num">1940</span>. That makes it a good place to begin. Whoever chose the car the second time wanted people to connect the two wars.`,
      parts: [
        {
          heading: 'A signature before dawn',
          blocks: [
            { p: `In the autumn of <span class="num">1918</span> Marshal Ferdinand Foch, who commanded the Allied armies in the west, used a railway dining car as his office. That November it stood on a side track in a forest near Compi&egrave;gne, in northern France. A German group had come to ask for an <span class="kt">armistice</span>, an agreement to stop fighting. They signed before dawn on <span class="num">11</span> November. At eleven o'clock that morning the guns stopped on the Western Front.` },
            { p: `The French wanted the place remembered. In <span class="num">1927</span> the car was put in a small museum in the same clearing, built with money from an American named Arthur Henry Fleming. Close by lay a large stone. Its words, in French, said that here on <span class="num">11</span> November <span class="num">1918</span> the "criminal pride of the German Empire" had been beaten by the free peoples it had tried to enslave.` }
          ]
        },
        {
          heading: 'A second signature',
          blocks: [
            { p: `In May and June of <span class="num">1940</span> Germany defeated France in six weeks. Hitler could have chosen any room in the country for the surrender talks. He chose the car. German soldiers took it out of the museum and set it where it had stood in <span class="num">1918</span>. On <span class="num">21</span> June Hitler came to the clearing, sat in the car, listened to the opening statement, and left. The French signed the next day.` },
            { p: `It was theater, and theater has an audience. Many Germans had hated the way the first war ended, and the peace treaty that followed. Hitler had built his career on that anger. Now he could show them the same car with the parts switched.` },
            { note: {
              kind: 'misconception',
              label: 'Common mistake to avoid',
              html: `Do not write that World War II was only "part two" of World War I. Some leaders did see it that way. Charles de Gaulle of France spoke in <span class="num">1946</span> of a thirty years' war, and Winston Churchill of Britain used the same idea in <span class="num">1948</span>. But that picture leaves out a great deal. It is a story about Germany and its neighbors, and it says little about Japan's war in China or Italy's war in Ethiopia. It also makes the second war sound as if it had to happen. Many historians think that is too simple.`
            } }
          ]
        }
      ],
      useThis: {
        tool: `Connection is not the same as cause. The car shows that people in <span class="num">1940</span> were thinking about <span class="num">1918</span>. To claim that the end of the first war <em>caused</em> the second, you still have to show how: who was angry, what they did about it, and what else had to happen first.`,
        limit: `The car is a symbol, chosen by a winner. It tells you what Hitler wanted Germans to feel. It does not tell you what most Germans felt, or why France lost.`,
        comparison: `Compare the Balkan Wars of <span class="num">1912</span> and <span class="num">1913</span> in Topic <span class="num">7.2</span>, another conflict whose ending helped to prepare the next one.`
      },
      terms: [
        ['Armistice', 'An agreement to stop fighting.'],
        ['Ferdinand Foch', 'The French marshal who commanded the Allied armies in the west in 1918.'],
        ['Symbol', 'An object that stands for an idea.']
      ]
    },

    // ── 02 ────────────────────────────────────────────────────────────────────
    {
      id: 'orders',
      num: '02',
      accent: 'bronze',
      name: 'Broken Orders',
      navLabel: 'Broken orders',
      dates: '1910 to 1931 &nbsp;·&nbsp; the Balkans, China, Mexico',
      thesis: `The College Board says that the old Ottoman, Russian and Qing empires collapsed because of internal and external factors. When an old order breaks, it leaves a space. What happens next depends on who is standing nearby.`,
      parts: [
        {
          heading: 'Two open doors',
          blocks: [
            { p: `<b>The first door was in the Balkans.</b> In <span class="num">1912</span> and <span class="num">1913</span> the Ottoman Empire lost almost all the land it still had in Europe. Serbia nearly doubled in size. For Serbia this was a triumph. For Austria-Hungary, an empire of many peoples with millions of South Slavs inside it, it was a warning. If Serbia could gather South Slavs from one old empire, it might try to gather them from another.` },
            { p: `<b>The second door was in China.</b> The last Qing emperor gave up his throne in <span class="num">1912</span>. After <span class="num">1916</span> China was split among <span class="kt">warlords</span>, generals who ruled their own regions. A new government brought much of the country together at the end of the <span class="num">1920s</span>, but it was weak in the northeast. In September <span class="num">1931</span> officers of a Japanese army that guarded a railway there used an explosion on the track, which they had set off themselves, as an excuse to invade Manchuria. The government in Tokyo had not ordered it. By early <span class="num">1932</span> the army held the whole region.` },
            { p: `Two places, nineteen years apart, and the same job: a broken order <b>opened the door</b>. That is why this cause passes both of the first two tests.` }
          ]
        },
        {
          heading: 'A revolution that never became a world war',
          blocks: [
            { p: `Now for the evidence that argues back. The College Board names Mexico in one of its sentences: its revolution "arose as a result of political crisis." In <span class="num">1910</span> President Porfirio D&iacute;az, who had held power for most of the years since <span class="num">1876</span>, jailed the man running against him, Francisco Madero, and declared himself the winner. Madero escaped and called for a revolt. D&iacute;az was gone by May <span class="num">1911</span>, but the fighting among the men who wanted to replace him went on for most of ten years.` },
            { p: `It was a terrible war. Nobody knows how many people died. Historians' estimates run from about <span class="num">200,000</span> to about two million. One later study, by Robert McCaa, puts it at about <span class="num">1.4</span> million, counting people who died of hunger and disease. It had foreign powers in it too. The United States sent forces to the port of Veracruz in <span class="num">1914</span>, and an army into the north to chase Pancho Villa in <span class="num">1916</span>. It never became a world war.` },
            { p: `Why not? One good answer is that no two rival great powers were tied by promises to opposite sides. In the Balkans, Russia stood behind Serbia, and Germany stood behind Austria-Hungary. In Mexico there was one great power next door and no rival ready to fight it there.` },
            { note: {
              kind: 'misconception',
              label: 'Common mistake to avoid',
              html: `Do not treat a cause as a switch that is either on or off. "Old empires fell, so there was a world war" is too fast. Mexico's old order fell and there was none. A better sentence says what else had to be there: "In the Balkans and in Manchuria, a broken order helped bring war <em>because</em> a rival power stepped into the space."`
            } }
          ]
        },
        {
          heading: 'The arrow that turns around',
          blocks: [
            { p: `World War I did not only grow out of broken empires. It broke more of them. Russia's tsar fell in <span class="num">1917</span>, with his army losing and his cities hungry, and communists took power before the year was over. Austria-Hungary broke into pieces in <span class="num">1918</span>. The Ottoman sultan's rule ended in <span class="num">1922</span>. A thing that was a cause in <span class="num">1913</span> was an effect by <span class="num">1922</span>. When you use this cause, say which side of the war you are standing on.` }
          ]
        }
      ],
      useThis: {
        tool: `Use "but not by itself." It lets you keep a cause and limit it in the same breath. <em>A broken order helped bring war to the Balkans and to Manchuria, but not by itself: a rival power had to use the opening.</em>`,
        limit: `This section picks three cases that fit the question well. There were other revolutions and other falling dynasties. Two open doors and one that led nowhere cannot prove a rule.`,
        comparison: `Compare Topic <span class="num">7.1</span>, which asks why these orders broke. Here the question is what their breaking did to everyone else.`
      },
      terms: [
        ['Warlords', 'Generals who ruled their own regions of China after 1916.'],
        ['Mexican Revolution', 'About ten years of fighting that began with a political crisis in 1910.'],
        ['Porfirio Díaz', 'The president who held power in Mexico for most of the years from 1876 to 1911.'],
        ['Manchuria', 'The northeast of China, invaded by Japan\'s army in 1931 and held by it from 1932.']
      ]
    },

    // ── 03 ────────────────────────────────────────────────────────────────────
    {
      id: 'summer',
      num: '03',
      accent: 'sage',
      name: 'The Summer of 1914',
      navLabel: 'Summer of 1914',
      dates: '1905 to 1914 &nbsp;·&nbsp; Morocco, Sarajevo and the capitals of Europe',
      thesis: `Pressure had been building in Europe for years, and for years it had been handled. What was different in <span class="num">1914</span> was not only the pressure. It was what leaders decided to do.`,
      parts: [
        {
          heading: 'Pressure that did not explode',
          blocks: [
            { p: `In <span class="num">1905</span>, and again in <span class="num">1911</span>, Germany challenged France over Morocco. The second time it sent a gunboat to the port of Agadir. Newspapers talked of war. Both times the powers made a deal instead. In <span class="num">1911</span> Germany took a piece of French land in central Africa and let France have its way in most of Morocco.` },
            { p: `That is useful evidence, because it cuts both ways. It shows that <span class="kt">competition for empire</span> really did push great powers toward a fight. It also shows that they could step back. Britain had even turned two old rivals into partners by settling colonial quarrels, with France in <span class="num">1904</span> and with Russia in <span class="num">1907</span>.` }
          ]
        },
        {
          heading: 'Five weeks of choices',
          blocks: [
            { p: `On <span class="num">28</span> June <span class="num">1914</span> a young Bosnian Serb, Gavrilo Princip, shot Archduke Franz Ferdinand, the heir to Austria-Hungary's throne, and his wife Sophie in Sarajevo. Austria-Hungary's leaders wanted to punish Serbia, but they feared Russia. So they asked Germany. On <span class="num">5</span> and <span class="num">6</span> July Germany answered in secret that its emperor would "faithfully stand by Austria-Hungary."` },
            { p: `Each step after that was a decision. Austria-Hungary sent Serbia a list of demands. Serbia agreed to many of them and offered to let other countries settle the rest. Austria-Hungary declared war anyway, on <span class="num">28</span> July. Russia had begun secret preparations a few days earlier, and on <span class="num">30</span> July it ordered its whole huge army to get ready. Germany declared war on Russia, then on France, and marched through Belgium to reach France quickly. Britain declared war on Germany on <span class="num">4</span> August.` },
            { p: `Now look at what the <span class="kt">alliance</span> did. It had helped build the pressure for years. In five weeks it did a second job: it made a small war big. A cause can do both.` }
          ]
        },
        {
          heading: 'Who gets the blame?',
          blocks: [
            { p: `Historians have argued about this for more than a hundred years. In <span class="num">1961</span> a German historian, Fritz Fischer, argued that Germany's leaders were ready to risk a great war because they wanted more power. Many Germans were furious. In <span class="num">2012</span> Christopher Clark published <em>The Sleepwalkers</em>, which follows risky choices in several capitals and says that hunting for one guilty country is the wrong question. Other historians, Annika Mombauer among them, answered that the leaders of Germany and Austria-Hungary still carry the largest share, because Vienna chose a war against Serbia, and Berlin backed that choice knowing that a much bigger war might follow.` },
            { p: `Some people looked somewhere else entirely. In May <span class="num">1915</span> the Black American historian W. E. B. Du Bois wrote that "Africa is a prime cause of this terrible overturning of civilization which we have lived to see." The Balkans, he said, were "convenient for occasions," but the "real prize" was the wealth and the workers of colonized lands. He was ranking causes, in the middle of the war, and he put the fight over Africa above the crisis in the Balkans. (His words are the Primary Source for this topic.)` },
            { note: {
              kind: 'context',
              label: 'How we know: even the question is argued over',
              html: `Fischer, Clark, Mombauer and Du Bois disagree about more than the answer. Clark does not even want to rank the countries by guilt, and Mombauer says the differences between them matter. What they share is this: none of them says that a single gunshot explains the war, and each has to deal with the evidence that does not fit.`
            } }
          ]
        }
      ],
      useThis: {
        tool: `Separate the occasion from the cause. The murder in Sarajevo is the <em>occasion</em>: it explains why the war came in the summer of <span class="num">1914</span>. It does not explain why a crisis in the Balkans pulled in Britain, or why soldiers from India were fighting in France by the autumn.`,
        limit: `The sentences about Fischer, Clark and Mombauer squeeze long books into a line each. If you use a historian in an answer, use the argument, not the name alone.`,
        comparison: `Compare Topic <span class="num">7.2</span>, which follows the same five weeks step by step.`
      },
      terms: [
        ['Competition for empire', 'Rivalry between countries that all want land and power in other parts of the world.'],
        ['Alliance', 'A promise between countries to help each other in a war.'],
        ['Blank check', 'A nickname for Germany\'s promise of July 1914 to stand by Austria-Hungary.'],
        ['W. E. B. Du Bois', 'A Black American historian who wrote about the war and empire in 1915.'],
        ['Fritz Fischer', 'A German historian who argued in 1961 that Germany\'s leaders carried a large share of the blame for 1914.'],
        ['Christopher Clark', 'A historian who follows risky choices in several capitals in 1914 and will not name one guilty country.']
      ]
    },

    // ── 04 ────────────────────────────────────────────────────────────────────
    {
      id: 'elections',
      num: '04',
      accent: 'slate',
      name: 'Two Elections',
      navLabel: 'Two elections',
      dates: '1919 to 1939 &nbsp;·&nbsp; Germany, Italy, Japan',
      thesis: `Two election results, four years apart, are the best evidence in this unit for how causes work together. One cause made people angry. Another made them desperate. Then a government chose war.`,
      parts: [
        {
          heading: 'What the treaty said, and what it did not',
          blocks: [
            { p: `The <span class="kt">Treaty of Versailles</span> of <span class="num">1919</span> took about <span class="num">13</span> percent of Germany's land in Europe, all its colonies and most of its army. Article <span class="num">231</span> said that Germany accepted "the responsibility of Germany and her allies" for the damage of the war. It does not use the word "guilt," and it does not say Germany alone. Many Germans heard both.` },
            { p: `The peace was weak from the other side too. The winners did not always agree on how to enforce it. In <span class="num">1923</span> France and Belgium sent troops into the Ruhr, a German industrial region, over unpaid reparations, and Britain did not join them. Later, when Hitler broke the treaty in <span class="num">1935</span> by building a large army, and again in <span class="num">1936</span> by sending troops into the Rhineland, near the French border, nobody used force to stop him.` }
          ]
        },
        {
          heading: '1928 and 1932',
          blocks: [
            { p: `If anger at the treaty had been enough, the Nazis should have been winning elections in the <span class="num">1920s</span>. They were not. In May <span class="num">1928</span>, nine years after the treaty, they won <span class="num">2.6</span> percent of the vote.` },
            { p: `Then came the <span class="kt">Great Depression</span>. By <span class="num">1932</span> about six million Germans were registered as out of work. In July of that year the Nazis won about <span class="num">37</span> percent, more than any other party but not a majority. In January <span class="num">1933</span> Germany's president made Hitler chancellor, the head of the government, on the advice of politicians who thought they could control him.` },
            { p: `Follow the jobs. The treaty opened the door a little, because it left an anger that Hitler could use. The Depression pushed the door wide. Even then, no election put Hitler in power by itself. A few men made a choice.` }
          ]
        },
        {
          heading: 'Governments that wanted a war',
          blocks: [
            { p: `On <span class="num">5</span> November <span class="num">1937</span> Hitler met the heads of his armed forces in private. A record of the meeting has him say: "Germany's problem can be solved only by the use of force, and this is never without attendant risk." ("Attendant risk" is the danger that comes with it.) The problem, as he saw it, was that Germany needed more land. Two years later he invaded Poland.` },
            { p: `He was not alone. Officers of Japan's army had invaded Manchuria in <span class="num">1931</span>, and in July <span class="num">1937</span> Japan began a full war against China. Italy had invaded Ethiopia in <span class="num">1935</span>. None of these was a reply to an attack. This is why the College Board lists the causes of World War II and then adds "especially" the rise to power of <span class="kt">fascist</span> and totalitarian governments.` },
            { note: {
              kind: 'context',
              label: 'How we know: a plan, or chances taken?',
              html: `Historians have argued about Hitler as well. In <span class="num">1961</span> A. J. P. Taylor said that Hitler had no firm plan and mostly grabbed chances that others gave him. Hugh Trevor-Roper answered that Hitler had said what he wanted for years and meant it. The record of <span class="num">5</span> November was written up five days later by an officer, Friedrich Hossbach, so both sides have used it. Notice that Taylor's side puts more weight on the open door, and Trevor-Roper's puts more on the choice.`
            } }
          ]
        }
      ],
      useThis: {
        tool: `Look for the "before" number. "The Nazis won <span class="num">37</span> percent" is a fact. "The Nazis went from <span class="num">2.6</span> to <span class="num">37</span> percent, and in between came the Depression" is an argument about cause.`,
        limit: `Two numbers show that the vote changed after the Depression began. They do not tell you why any one person voted. And they are about Germany: they cannot explain what Japan did in <span class="num">1931</span>.`,
        comparison: `Compare the leaders of <span class="num">1914</span> in Section <span class="num">03</span>. They took risks that led to a great war. In the <span class="num">1930s</span> some governments set out to take land by force. Is that a difference in the size of the cause, or in the kind?`
      },
      terms: [
        ['Treaty of Versailles', 'The 1919 peace treaty between Germany and the countries that had fought it.'],
        ['Article 231', 'The part of the treaty that spoke of the responsibility of Germany and her allies.'],
        ['Great Depression', 'The worldwide economic collapse that began in 1929.'],
        ['Fascist', 'Belonging to a movement that puts the nation and its leader above all rights, and uses violence.'],
        ['Extremist government', 'A government that will use any means, violence included, to force its idea of how a country should be.']
      ]
    },

    // ── 05 ────────────────────────────────────────────────────────────────────
    {
      id: 'science',
      num: '05',
      accent: 'plum',
      name: 'Bread and Bombs',
      navLabel: 'Science',
      dates: '1903 to 1945 &nbsp;·&nbsp; Germany, Britain, the United States',
      thesis: `The College Board's sentence about science lists communication, transportation, industry, agriculture and medicine. It names no weapon. The honest thing to do is to look at one invention and follow it both ways.`,
      parts: [
        {
          heading: 'Out of the air',
          blocks: [
            { p: `Plants need nitrogen. The air is mostly nitrogen, but plants cannot use it in that form. Before World War I farmers in Europe added nitrogen to their fields with minerals shipped from the deserts of Chile. In the early <span class="num">1900s</span> a German chemist, Fritz Haber, found a way to join nitrogen from the air with hydrogen to make <span class="kt">ammonia</span>. An engineer, Carl Bosch, worked out how to do it in a factory, in steel tubes that could stand enormous pressure. Production began at Oppau, in Germany, in <span class="num">1913</span>.` },
            { p: `Ammonia makes fertilizer. Scientists estimate that fertilizer made this way now helps feed about half the people alive. By that measure it is one of the most important inventions of the century.` },
            { p: `Ammonia can also be turned into the chemicals that go into explosives. When the war began, Britain's navy cut Germany off from Chile. Germany's factories turned to nitrogen from the air. At first another method mattered more, but ammonia from Oppau, and later from a second great works, helped to keep the shells coming.` },
            { p: `Haber's own life shows both sides. He led Germany's work on poison gas, and he was given the Nobel Prize in Chemistry for <span class="num">1918</span> for making ammonia. In <span class="num">1933</span> the Nazi government ordered the Jewish scientists at his institute dismissed. Haber, who had been born Jewish, resigned and left the country. He died the next year.` }
          ]
        },
        {
          heading: 'A mold and an atom',
          blocks: [
            { p: `In <span class="num">1928</span> Alexander Fleming, a scientist in London, noticed that a mold had killed the bacteria on one of his plates. He did not manage to purify what the mold made. In <span class="num">1930</span> a doctor in Sheffield, Cecil Paine, cured a few eye infections with a crude form of it, but he never published his results. During World War II a team at Oxford purified it and showed that it could fight infections inside the body. American factories learned to make it in huge amounts, and by <span class="num">1944</span> <span class="kt">penicillin</span> was saving wounded soldiers. War had not made the discovery, but it hurried the medicine along.` },
            { p: `In December <span class="num">1938</span> two chemists in Berlin, Otto Hahn and Fritz Strassmann, split the uranium atom. Lise Meitner, a physicist from a Jewish family who had worked with Hahn and had fled the Nazis that summer, explained with her nephew Otto Frisch what had happened. They called it <span class="kt">fission</span>. In August <span class="num">1939</span> Albert Einstein signed a letter warning the American president that it could lead to a new kind of bomb. On <span class="num">6</span> August <span class="num">1945</span> one such bomb destroyed most of the city of Hiroshima.` }
          ]
        },
        {
          heading: 'So what job did it do?',
          blocks: [
            { p: `Not one of these discoveries picked an enemy. Without ammonia, the war of <span class="num">1914</span> probably still starts. It might have ended sooner. The strongest claim for science is that it <b>made the wars bigger</b> and deadlier.` },
            { p: `There is evidence that argues back. Before <span class="num">1914</span> Britain and Germany raced to build a new kind of battleship, the dreadnought. Each new ship made the other side more afraid. In that case technology helped to build the pressure as well.` },
            { note: {
              kind: 'misconception',
              label: 'Common mistake to avoid',
              html: `Do not write that "technology caused" a war unless you can finish the sentence: caused it <em>how</em>? Say what people did with it. Tools have uses. People have reasons.`
            } }
          ]
        }
      ],
      useThis: {
        tool: `Ask what a cause <em>could not</em> do. Science could not choose an enemy. Knowing the limit of a cause helps you give it the right job.`,
        limit: `Historians do not agree on how much longer Germany could fight because of ammonia. "Helped" is safe. "Kept Germany in the war" says more than the evidence can carry.`,
        comparison: `Compare the total war factories of Topics <span class="num">7.3</span> and <span class="num">7.7</span>. There, too, the machines did not decide to fight. They decided how much fighting was possible.`
      },
      terms: [
        ['Ammonia', 'A chemical that can be made into fertilizer or into explosives.'],
        ['Fertilizer', 'Plant food added to soil so that crops grow better.'],
        ['Penicillin', 'A medicine made from a mold that kills many kinds of bacteria.'],
        ['Fission', 'Splitting the center of an atom, which releases huge energy.'],
        ['Dreadnought', 'A fast, heavily armed kind of battleship first launched in 1906.']
      ]
    },

    // ── 06 ────────────────────────────────────────────────────────────────────
    {
      id: 'weighing',
      num: '06',
      accent: 'gold',
      name: 'Weighing Without Fooling Yourself',
      navLabel: 'Weighing',
      dates: '1900 to the present',
      thesis: `The learning objective asks for the <em>relative</em> significance of causes. That one word turns a list into an argument. Three tests help, and each one can trick you.`,
      parts: [
        {
          heading: 'The first two tests: was it at work?',
          blocks: [
            { p: `The first two tests ask whether a cause helped start each war, or made it bigger. Begin with the dates, because evidence can settle those. The Depression began in <span class="num">1929</span>, so it cannot have caused a war that began in <span class="num">1914</span>.` },
            { p: `Here is the trick. "It was there both times" sounds like a winning argument, and it is only a good start. Something can be there both times and matter little. Something can be there only once and matter enormously. If you argue that the Depression was the most significant cause of World War II, you have not failed the test. You have made a smaller claim, and you should say so.` }
          ]
        },
        {
          heading: 'The third test: take it away',
          blocks: [
            { p: `Historians call this a <span class="kt">counterfactual</span>: a question about what might have happened if one thing had been different. Nobody can check the answer. It is still worth asking, because it makes you say what a cause was actually doing.` },
            { p: `The rule is to change one thing and keep everything else. If you take away competition for empire, you still have Serbs who want one country for South Slavs, and an Austria-Hungary that fears them. If you take away the leaders who chose war, you still have the pressure. Which world looks more peaceful to you? Whatever you answer, write <em>might</em> or <em>probably</em>, and say what evidence your answer rests on.` }
          ]
        },
        {
          heading: 'Causes that lean on each other',
          blocks: [
            { p: `Go back to the clearing. The first war broke old empires and left a peace that many Germans hated. The Depression gave that hatred votes. A government that wanted war used the votes, and later the army. Pull out any one of those and the car might have stayed in its museum.` },
            { p: `So why rank them at all? Because "everything mattered" is not an answer. The College Board's own sentence on this unit says that peoples and states "challenged the existing political and social order in varying ways, leading to unprecedented worldwide conflicts." In <em>varying</em> ways: some of those challenges never became a world war, and some set the world on fire. Your job is to say which causes made the difference, and to give the other side its best evidence before you answer it.` },
            { p: `The second war weakened Britain, France and the Netherlands so badly that they could not hold most of their overseas empires for long. The College Board says that by the end of the century "both land-based and maritime empires gave way to new states." It also left two allies, the United States and the Soviet Union, stronger than anyone else. Unit <span class="num">8</span> begins there. Take your list of causes with you.` }
          ]
        }
      ],
      useThis: {
        tool: `Three verbs. <b>Corroborate</b>: bring more evidence that agrees, from another place or another war. <b>Qualify</b>: admit what argues back, and limit the claim. <b>Modify</b>: rewrite the claim so that it fits both. Do them in that order.`,
        limit: `The four jobs and the three tests are tools made for this class. They help you think. Historians use many other ways to sort causes, and you may find a better one.`,
        comparison: `Compare Topic <span class="num">6.8</span>, where you measured effects by how many people they reached, how long they lasted and how deep they went. Why would those yardsticks not work as well for causes?`
      },
      terms: [
        ['Relative significance', 'How much one cause mattered compared with the others.'],
        ['Counterfactual', 'A question about what might have happened if one thing had been different.'],
        ['Corroborate', 'Find more evidence that agrees with a claim.'],
        ['Qualify', 'Admit the evidence that argues back, and limit the claim.'],
        ['Modify', 'Rewrite a claim so that it fits all the evidence.']
      ]
    }
  ],

  closing: {
    heading: 'The Case for Four Causes',
    navLabel: 'The case for each',
    intro: `Each card is a case file, not an answer: the best evidence for one cause, and the best evidence against it. Class argued for competition for empire, so it is not here. Pick a card, build a claim in your own words, and answer the other side.`,
    pairs: [
      { category: 'Argumentation (6.D)', title: 'Governments that chose war', body: `<b>For:</b> pressure does not sign orders. In <span class="num">1914</span> and in the <span class="num">1930s</span> people with power decided to fight, and Hitler said in private that only force would do. <b>Against:</b> why did those governments have the power, and the support, to choose? In Germany, look at <span class="num">1928</span> and <span class="num">1932</span>.` },
      { category: 'Argumentation (6.D)', title: 'Nationalism', body: `<b>For:</b> it was there both times. Serb nationalism alarmed Austria-Hungary before <span class="num">1914</span>, and extreme nationalism drove Germany, Italy and Japan in the <span class="num">1930s</span>. <b>Against:</b> nationalism was strong in many countries that did not start a war. What else had to be there?` },
      { category: 'Argumentation (6.D)', title: 'The weak peace and hard times', body: `<b>For:</b> without the Depression, the Nazis might have stayed a small party. Their vote went from <span class="num">2.6</span> to <span class="num">37</span> percent after the Depression began. <b>Against:</b> they came after <span class="num">1918</span>, so they cannot explain the first war, and they do not explain Japan's army in Manchuria very well.` },
      { category: 'Argumentation (6.D)', title: 'Old orders breaking', body: `<b>For:</b> a falling empire opened a door before both wars, in the Balkans and in China. <b>Against:</b> Mexico's old order fell too, and no world war followed. And some of the empires fell because of the war, not before it.` }
    ]
  }
};
