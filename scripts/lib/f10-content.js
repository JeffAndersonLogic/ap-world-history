'use strict';

/**
 * Authored, gold-standard "First & 10" reading content, keyed by topic id.
 *
 * Each entry is the rich `f10` object consumed by renderFirst10Page (see
 * scripts/lib/first10-page.js): { deck, skillTags, support, vocab, sections,
 * takeaway, questions }. Section paragraphs, callout html, support cards, and
 * the takeaway are trusted, author-controlled HTML (they may use <span class="kt">,
 * <strong>, and <em>). When a topic has no entry here, the build scripts fall
 * back to their inline `topic.f10` (if any) and then to the generic template.
 */

module.exports = {
  "6.2": {
    "titleHtml": "Five Roads <em>to Empire</em>",
    "supportHeadings": {
      "before": "The Story to Hold Onto",
      "target": "Question for Today"
    },
    "padQuestionNumbers": true,
    "checkBadge": "Check Your Thinking",
    "checkTitle": "Three Questions, Supported Answers Only",
    "deck": "A map of 1900 shows where empires ended up, not how they got there. States took and held land by five different roads. Every road ended in the same place: one state ruling land that other people had ruled.",
    "skillTags": [
      "Comparison",
      "Contextualization"
    ],
    "support": {
      "beforeYouRead": "<strong>Different roads, one destination.</strong> As you read, draw five boxes on notebook paper, one for each road. In each box, answer three questions about the example: <strong>Who held power before? How did it change hands? Who moved in?</strong>",
      "readingTarget": "How did state power shift between 1750 and 1900, and how were the ways different?"
    },
    "vocab": [
      "State Expansion",
      "Joint-Stock Company",
      "Direct Control",
      "Proclamation",
      "Congo Free State",
      "Annex",
      "Berlin Conference",
      "Effective Occupation",
      "Settler Colony",
      "Treaty of Waitangi",
      "Land Empire"
    ],
    "sections": [
      {
        "label": "The Question",
        "heading": "A Map Shows Where, Not How",
        "paragraphs": [
          "Topic 6.1 ended with a question: those were the reasons people gave for empire, so how did states actually take and hold the land? Look at a map of the world in 1900 and you can see the answer as colors. Most of Africa, all of India, the islands of Indonesia and the Philippines are painted the color of some other country. <span class=\"kt\">State expansion</span>, a state taking control of more land and more people, had happened almost everywhere.",
          "But a map shows <em>where</em> power ended up, not <em>how</em> it got there. It got there by different roads. This reading follows five of them. To compare them, ask the same three questions of every example: <strong>Who held power before? How did it change hands? Who moved in?</strong>"
        ],
        "callout": {
          "label": "AP Thinking, Comparison",
          "html": "The College Board asks you to <strong>compare processes</strong>: the ways power shifted, not a list of empires. A comparison needs two things: one way two processes were <em>alike</em>, and one way they were <em>different</em>. The three questions give you the differences. Keep reading for what all five roads shared."
        }
      },
      {
        "label": "Road 1",
        "heading": "From Company to Government",
        "paragraphs": [
          "In Unit 4 you met the <span class=\"kt\">joint-stock company</span>: a business owned by many investors, like the Dutch East India Company. Its government let it trade, raise soldiers, make treaties and rule land. By 1800 the British East India Company governed millions of people in India. The first road to more state power was simple: <strong>a government took over a colony that a company, or a king, had held.</strong> The border did not change. The ruler did. Historians call that <span class=\"kt\">direct control</span>: the state itself, not a business, now governed. Governments also tightened their grip on colonies they already held.",
          "The Dutch East India Company went bankrupt. When its charter ran out on 31 December 1799, the Dutch government took over its lands and its debts. After Britain held Java during the wars with France (1811 to 1816), the Dutch state ruled again from 1816, and over the 1800s it pushed its rule across the islands that are now Indonesia. In India, the British East India Company ruled much of the land with its own army. After a great rebellion in 1857 (Topic 6.3 tells that side), Parliament ended company rule in 1858. On 1 November 1858 a <span class=\"kt\">proclamation</span>, a formal public announcement, from Queen Victoria was read in cities across India. It said she had \"resolved ... to take upon Ourselves the Government of the territories in India, heretofore administered in trust for Us by the Honourable East India Company.\" In 1900 Britain did the same in West Africa, taking over the lands the Royal Niger Company had run since 1886.",
          "The strangest case was the Congo. Before and during the Berlin Conference of 1884 to 1885, the United States and the European powers signed separate agreements accepting a claim by King Leopold II of Belgium to a huge territory in Central Africa. It became the <span class=\"kt\">Congo Free State</span>, and it was not Belgium's. It was <strong>Leopold's own state</strong>. His agents forced people to collect wild rubber, with beatings, hostage-taking and killing. Violence, hunger and disease killed a great many people; historians still argue about how many. Reports from missionaries, and in 1904 from a British consul named Roger Casement, helped push Belgium to act. In 1908 the Belgian parliament voted (the Chamber in August, the Senate in September) to <span class=\"kt\">annex</span> the Congo, to take it over and make it part of Belgium's empire. That was just after 1900, the end of this unit, but it finished a story that began at Berlin."
        ],
        "callout": {
          "label": "AP Thinking, Comparison",
          "html": "<strong>Same land, new ruler.</strong> In all four cases, power moved from a company or a king to a government. Notice what a takeover did <em>not</em> do: in the Congo, forced labor went on for years under Belgian rule too."
        }
      },
      {
        "label": "Road 2",
        "heading": "New Flags over Asia and the Pacific",
        "paragraphs": [
          "In the 1500s, Spain and Portugal had built great empires across the oceans. By the 1800s they were fading, and newer industrial powers were moving into Asia and the Pacific. Britain took Burma. France took Vietnam, Cambodia and Laos. Germany took part of New Guinea in 1884.",
          "Two of the new powers were not European. <strong>Japan</strong>, which had industrialized quickly after 1868 (Topic 5.6), beat Qing China in a war in 1894 and 1895. In the peace treaty, signed at Shimonoseki, China gave Japan the island of <strong>Taiwan</strong>. The <strong>United States</strong> beat Spain in 1898. In the treaty signed in Paris that December, Spain gave the United States the Philippines and Guam in the Pacific, and Puerto Rico in the Caribbean, and the United States paid Spain twenty million dollars. The same year the United States annexed Hawai'i, whose queen had been overthrown five years earlier.",
          "In 1899 Spain sold most of its last Pacific islands to Germany. Spain's Pacific empire was gone, and Portugal kept only small footholds in Asia, such as Goa, Macau and part of Timor. Here, power often changed hands <strong>by a treaty at the end of a war</strong>, signed by two governments. The people who lived on the islands did not sign."
        ],
        "callout": {
          "label": "AP Thinking, Contextualization",
          "html": "<strong>Put one event inside a bigger story.</strong> Japan taking Taiwan in 1895 makes more sense inside Topic 5.6: a country that had industrialized quickly now had the ships, the army and the wish to be treated as a great power. Context should <em>explain</em> the event, not just come before it. You will practice this move in the Skill Builder."
        }
      },
      {
        "label": "Road 3",
        "heading": "Africa: War and Diplomacy",
        "paragraphs": [
          "In 1870, apart from French Algeria and Britain's Cape Colony and Natal in the south, European states held mostly trading posts on Africa's coasts. By 1914 only two African states, Ethiopia and Liberia, were still independent. Two tools did it, and they worked together.",
          "<strong>Diplomacy</strong> set the rules. From November 1884 to February 1885, at the <span class=\"kt\">Berlin Conference</span>, fourteen states agreed on rules for claiming African land, and no African state was invited. One rule was <span class=\"kt\">effective occupation</span>: a power that took new land on the coast had to tell the other powers and set up enough authority there to protect existing rights and trade. <strong>The conference did not draw Africa's borders.</strong> Most were drawn later, in dozens of treaties between European powers, and in treaties that European agents pressed on African rulers, who often did not understand them as giving away their land.",
          "<strong>Warfare</strong> turned claims into control. Some wars had begun before Berlin, and many more followed it. France sent armies inland from Senegal for years and joined its conquests into French West Africa, beginning in 1895. One West African leader, Samory Touré, fought France until he was captured in 1898 (Topic 6.3 tells his side). Britain fought the Asante kingdom more than once and took over the Royal Niger Company's lands. Industrial tools from Unit 5, such as steamships, the medicine quinine against malaria, and rifles that fired faster, made many of these wars short and one-sided."
        ],
        "callout": {
          "label": "AP Thinking, Comparison",
          "html": "<strong>A myth to drop:</strong> \"The Berlin Conference divided Africa.\" It set the <em>rules</em> for claiming land. The claims became borders later, through treaties and through conquest. Diplomacy and war were two tools on one road."
        }
      },
      {
        "label": "Road 4",
        "heading": "Settlers Who Came to Stay",
        "paragraphs": [
          "In British India around 1900, the top civil service had about a thousand British men. With Indian clerks and an army of mostly Indian soldiers, they ruled about 230 million people directly, and Indian princes under British oversight ruled about 60 million more. Most British people in India expected to go home one day. A <span class=\"kt\">settler colony</span> was different. Large numbers of people from the ruling country moved in, took land and made it their home.",
          "New Zealand is the College Board's example. On 6 February 1840, British officials and Māori chiefs signed the <span class=\"kt\">Treaty of Waitangi</span>. The English text says the chiefs gave the Queen \"all the rights and powers of Sovereignty.\" But most chiefs signed a text in the Māori language, and it used a word closer to \"governorship,\" and promised the chiefs full authority over their lands. Then settlers came, and by 1858 they outnumbered Māori. Wars over authority and land were fought from 1845 to 1872, most of them in the 1860s, and after 1863 the government took large areas of land from Māori it called rebels.",
          "France did something similar in Algeria after 1830. In a settler colony, the newcomers did not come only to govern. They came for the land itself."
        ],
        "callout": {
          "label": "AP Thinking, Comparison",
          "html": "Ask the third question, <strong>who moved in?</strong>, and India and New Zealand split apart. In India, a thin layer of officials governed. In New Zealand, settlers took the land and became the majority."
        }
      },
      {
        "label": "Road 5",
        "heading": "Growing Next Door",
        "paragraphs": [
          "Some expansion did not cross an ocean at all. <strong>The United States, Russia and Japan also grew by conquering and settling the land next to them.</strong> A state that grows this way, into neighboring land, builds a <span class=\"kt\">land empire</span>.",
          "The United States bought the Louisiana territory from France in 1803. After the Indian Removal Act of 1830, Native nations were forced west of the Mississippi River. In a war that ended in 1848, the United States took California and the Southwest from Mexico, and settlers and railroads followed. <strong>Russia</strong> pushed south into Central Asia. It took Tashkent in 1865 and Samarkand in 1868, swallowed the khanate of Kokand in 1876, and made the rulers of Bukhara and Khiva answer to Russia. <strong>Japan</strong> formally annexed all of the northern island of Ezo in 1869, renamed it Hokkaido, and sent settlers onto the land of the Ainu people. (Hokkaido lies just across a narrow strait from Japan's main island.) In 1879 it ended the Ryukyu kingdom and made it Okinawa Prefecture.",
          "Because the land was next door, people at home often called this growth, not empire. For the people who already lived there, the conquest and the settlers looked much the same as in any colony."
        ],
        "callout": {
          "label": "AP Thinking, Comparison",
          "html": "<strong>Another myth to drop:</strong> \"Imperialism was Europeans sailing to Africa.\" Japan and the United States took lands across the ocean, and the United States, Russia and Japan also conquered and settled their neighbors."
        }
      },
      {
        "label": "Compare",
        "heading": "Different Roads, One Destination",
        "paragraphs": [
          "Now ask the three questions of every road. <strong>Who held power before?</strong> A company or a king; Spain, Qing China and Asian kingdoms; African states and peoples; Māori chiefs; Native nations, khanates and kingdoms next door. <strong>How did it change hands?</strong> By a law or a proclamation, by a treaty after a war, by a sale, by conquest. <strong>Who moved in?</strong> In most colonies, officials and soldiers. In New Zealand, Algeria, the American West and Hokkaido, settlers by the thousands.",
          "So the roads were different. But <strong>every road ended in the same place: one state ruling land that other people had ruled.</strong> And one place could travel more than one road. The Congo went from a conference table in Berlin, to a king's private state, to a government's colony.",
          "Every one of those maps was drawn over people who were already there. In Topic 6.3: what did they do?"
        ],
        "callout": {
          "label": "AP Thinking, Comparison",
          "html": "A strong comparison says <strong>how two processes were alike, how they were different, and why</strong>. Use this shape: \"___ and ___ both ended with ___, but they differed in ___, because ___.\""
        }
      }
    ],
    "takeaway": "Between 1750 and 1900, states took and held land by five roads. Governments took over colonies that companies or a king had held (the Dutch East India Company's lands, 1799; India, 1858; the Congo, 1908). New powers, including Japan and the United States, took lands in Asia and the Pacific as Spain and Portugal faded (Taiwan, 1895; the Philippines, 1898). Europeans divided Africa with diplomacy (the Berlin Conference set rules, not borders) and war. Settlers moved in to stay (New Zealand after the Treaty of Waitangi, 1840). And the United States, Russia and Japan conquered and settled their neighbors. Different roads, one destination: a state ruling land that other people had ruled.",
    "questions": [
      {
        "skill": "Comparison",
        "text": "Using Road 1, explain how power changed hands in ONE of these cases: the Dutch East India Company's lands, India in 1858, or the Congo. Who held power before, and who held it after? Then name one thing that stayed the same.",
        "placeholder": "Before, ___ held power. After ___, the ___ government did. One thing that stayed the same was..."
      },
      {
        "skill": "Comparison",
        "text": "Using Roads 3 and 4, explain how war and diplomacy worked together in Africa. Then explain how a settler colony such as New Zealand was different from a colony like India.",
        "placeholder": "Diplomacy... War... A settler colony was different because..."
      },
      {
        "skill": "Comparison",
        "text": "Choose TWO of the five roads. Explain one way they were alike and one way they were different, and use a specific example from each road.",
        "placeholder": "Road ___ and Road ___ were alike because both... They were different because... For example..."
      }
    ]
  },
  "6.3": {
    "titleHtml": "Pushed from Outside, <em>Shaped from Inside</em>",
    "supportHeadings": {
      "before": "The Story to Hold Onto",
      "target": "Question for Today"
    },
    "padQuestionNumbers": true,
    "checkBadge": "Check Your Thinking",
    "checkTitle": "Three Questions, Supported Answers Only",
    "deck": "Every map of empire was drawn over people who were already there, and they did not wait to be ruled. They fought, built states, turned to religious hope and asked who had the right to rule them. The push came from outside. What they could do came from inside.",
    "skillTags": [
      "Causation",
      "Sourcing and Situation"
    ],
    "support": {
      "beforeYouRead": "<strong>Two kinds of cause, one effect.</strong> As you read, make a table on notebook paper with four columns: <strong>Example, What pushed from outside?, What did people have inside?, What did it build or break?</strong> Add a row for each example you meet.",
      "readingTarget": "How and why did people push back against expanding empires, and how did their pushback build or break states?"
    },
    "vocab": [
      "Resistance",
      "Sepoy",
      "Golden Stool",
      "Battle of Adwa",
      "Sokoto Caliphate",
      "Syllabary",
      "Cherokee Constitution",
      "Cattle-Killing Movement",
      "Mahdi",
      "Ghost Dance",
      "Nationalism",
      "Indian National Congress"
    ],
    "sections": [
      {
        "label": "The Question",
        "heading": "They Did Not Wait to Be Ruled",
        "paragraphs": [
          "Topic 6.2 ended with a question: every one of those maps was drawn over people who were already there, so what did they do? Between 1750 and 1900, people in the Andes, India, West Africa, southern Africa, Sudan and North America pushed back against expanding empires. Historians call that pushback <span class=\"kt\">resistance</span>, and it took very different forms.",
          "To explain any example, ask three questions: <strong>What pushed from outside? What did people have inside? What did it build or break?</strong> The outside push is the empire: its taxes, its soldiers, its settlers. The inside is what people already had: leaders, armies, faith, writing, ideas about who should rule."
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "The College Board asks how <strong>internal and external factors</strong> shaped state building. An <em>external</em> factor comes from outside a society; an <em>internal</em> factor comes from inside it. A strong causal explanation names both, then shows how they worked <em>together</em> to produce a result."
        }
      },
      {
        "label": "Fight Inside",
        "heading": "Rising Against an Empire That Already Ruled",
        "paragraphs": [
          "Some people rose up against an empire that already ruled them. In 1780, in the Andes of Peru, a Native leader named José Gabriel Condorcanqui took the name <strong>Túpac Amaru II</strong>, after the last Inca ruler, whom the Spanish had executed in 1572. Spanish officials forced Native villages to buy goods at high prices and sent men to work in the mines, and new taxes made life harder. In November 1780 his followers seized and hanged a hated Spanish official. The rebellion spread across the southern Andes, but in 1781 Spanish forces captured Túpac Amaru II and executed him in Cuzco.",
          "In India in 1857, soldiers of the British East India Company's army, called <span class=\"kt\">sepoys</span>, rose up at Meerut on 10 May. The Company had taken over Indian kingdoms, such as Awadh in 1856, and a rumor spread that the cartridges for a new rifle were greased with cow and pig fat, an insult to Hindu and Muslim soldiers alike. The rebels marched to Delhi and declared the aged Mughal emperor, Bahadur Shah II, their leader. The British crushed the rising by 1858. Then Parliament ended Company rule, and the British government ruled India directly (Topic 6.2, Road 1). <strong>The rebellion failed, and it still changed who governed India.</strong>"
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "<strong>Winning is not the only effect.</strong> When you judge a rebellion, do not stop at whether it won. Ask what changed because it happened. A rebellion can fail and still change who governs."
        }
      },
      {
        "label": "Fight the Conquest",
        "heading": "Armies Against Armies",
        "paragraphs": [
          "Others fought armies that were coming to conquer them. In West Africa, <strong>Samory Touré</strong> built a large Muslim state and an army. He bought modern rifles and had blacksmiths repair them and copy parts. As French armies advanced inland from Senegal, his state could tax, feed an army and move it. He fought France from 1882 until he was captured in 1898.",
          "In the Asante kingdom, in today's Ghana, Britain had already sent the king, Prempeh I, into exile in 1896. In March 1900 the British governor demanded the <span class=\"kt\">Golden Stool</span>, the sacred symbol of the Asante nation, which the Asante believed held the nation's soul. <strong>Yaa Asantewaa</strong>, the queen mother of Ejisu, led the war that followed. The British won, exiled her to the Seychelles, and in 1902 made Asante a separate colony, ruled through the governor of their Gold Coast colony. They never took the Golden Stool.",
          "At Adwa, the defenders won outright. At the <span class=\"kt\">Battle of Adwa</span>, on 1 March 1896, the army of Emperor Menelik II of Ethiopia defeated an invading Italian army, and later that year Italy recognized Ethiopia's independence. For years Ethiopia's strong central government had been buying modern rifles and artillery. Ethiopia stayed independent."
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "<strong>Why did Ethiopia win when most resisters lost?</strong> The outside push, an invading European army, was the kind others faced too. So ask what Ethiopia had inside that others lacked."
        }
      },
      {
        "label": "Build a State",
        "heading": "New States on the Edges",
        "paragraphs": [
          "Some people answered by building new states, or new kinds of states, on the edges of empires. In what is now northern Nigeria, a Muslim scholar and preacher, <strong>Usman dan Fodio</strong>, began a holy war against the Hausa kings in 1804 and founded the <span class=\"kt\">Sokoto Caliphate</span>, which became one of the largest states in 19th-century Africa. Its roots were inside: a movement to reform Islam, with its own scholars and laws. In southern Africa, <strong>Shaka</strong> built the <strong>Zulu Kingdom</strong> in the 1810s and 1820s around a powerful army. In January 1879 the Zulu destroyed a British force at Isandlwana, but Britain won the war that July and broke the kingdom up.",
          "In North America the <strong>Cherokee Nation</strong> faced settlers and the state of Georgia pushing onto its land. The Cherokee had a <span class=\"kt\">syllabary</span>, a set of written symbols for the sounds of their language, which Sequoyah completed in 1821, and leaders who knew American law. In 1827 they wrote the <span class=\"kt\">Cherokee Constitution</span>. Its opening echoes the United States Constitution, and its first article says the Nation's borders \"shall forever hereafter remain unalterably the same.\" They built a state, with a written constitution, to keep their land.",
          "In 1832 the U.S. Supreme Court ruled that Georgia's laws had no force inside the Cherokee Nation. The United States removed the Cherokee anyway, in 1838 and 1839, on the Trail of Tears, and thousands died. <strong>Building a state did not protect it from a stronger one.</strong>"
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "These states did not have the same causes. Sokoto was built mostly from <em>inside</em>: a movement to reform Islam, against the Hausa kings who ruled the region, before any European empire was involved; Britain conquered it in 1903, just after this unit's period. The Zulu Kingdom was also built from <em>inside</em>, around an army; Britain's <em>outside</em> push came later, and broke it. For the Cherokee, the <em>outside</em> push was settlers and Georgia; the <em>inside</em> factor was writing and law. Which did more of the work in each case is a judgment you have to make, and back up."
        }
      },
      {
        "label": "Believe",
        "heading": "Rebellions Shaped by Religious Hope",
        "paragraphs": [
          "Some movements were shaped by religious hope: a promise that faith would undo the conquest. In southern Africa in 1856, after decades of wars, lost land and a disease that was killing their cattle, a young Xhosa woman named <strong>Nongqawuse</strong> said the ancestors had spoken to her. If the people killed their cattle and destroyed their grain, the dead would rise and the British would be swept into the sea. In the <span class=\"kt\">Cattle-Killing Movement</span> of 1856 and 1857, many believed, and hundreds of thousands of cattle were killed. The dead did not rise. Tens of thousands of Xhosa starved, tens of thousands more left to work in the Cape Colony, and the colony took much of their land. <strong>The movement broke the Xhosa communities it was meant to save.</strong>",
          "In Sudan, <strong>Muhammad Ahmad</strong> declared in 1881 that he was the <span class=\"kt\">Mahdi</span>, a redeemer many Muslims expected at the end of time, and led a rebellion against Egyptian rule. His army took the city of Khartoum in 1885, and his followers ruled a Mahdist state until a British and Egyptian army destroyed it at Omdurman in 1898. <strong>This movement built a state.</strong>",
          "In the American West, a Paiute prophet named <strong>Wovoka</strong> taught after a vision in 1889 that if people danced the <span class=\"kt\">Ghost Dance</span>, the dead would return and the world would be made new. Lakota people, recently forced onto smaller reservations, took up the dance. U.S. officials saw a threat. In December 1890, at Wounded Knee, soldiers killed about 250 to 300 Lakota men, women and children."
        ],
        "callout": {
          "label": "AP Thinking, Sourcing and Situation",
          "html": "Much of what we know about the Ghost Dance comes from James Mooney, a government researcher who printed Wovoka's message in 1896. An Arapaho visitor, Casper Edson, had written it down in August 1891, in broken English, and a Cheyenne delegate later gave it to Mooney, because the delegates were \"anxious to have the whites know that it was all good and contained nothing bad or hostile.\" Mooney printed the letter and his own version in standard English, which says, \"You must not hurt anybody or do harm to anyone. You must not fight.\" It also says, \"Do not tell the white people about this,\" a line someone had tried to erase before Mooney got it. <strong>Ask: who wrote it down, for whom, and why? How does that limit what it can prove?</strong>"
        }
      },
      {
        "label": "The Right to Rule",
        "heading": "Who Has the Right to Rule?",
        "paragraphs": [
          "Under all of these ran one question: who had the right to rule? Túpac Amaru II claimed Inca descent. The rebels of 1857 turned to the Mughal emperor. The Mahdi claimed God's authority. By the late 1800s a newer answer was growing: <span class=\"kt\">nationalism</span>, the idea that a people who share a language, a history or a homeland should govern themselves. You saw it in Topic 5.2, when Balkan peoples broke away from the Ottoman Empire and formed their own states.",
          "In December 1885, 72 delegates met in Bombay as the <span class=\"kt\">Indian National Congress</span>. They did not ask for independence. They asked Britain to set up a Royal Commission to look into how India was governed, with Indians \"adequately represented\" on it, and that elected members sit on the councils that made laws. But it was a national organization asking who should govern India, and in the next century it would lead India's movement for independence."
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "<strong>Questions can be causes.</strong> The College Board says growing questions about political authority, and growing nationalism, <em>contributed to</em> anticolonial movements. A cause does not have to be an army. It can be an idea that spreads."
        }
      },
      {
        "label": "Put It Together",
        "heading": "Pushed from Outside, Shaped from Inside",
        "paragraphs": [
          "Now ask the three questions of every example. <strong>What pushed from outside?</strong> Taxes and forced labor, kingdoms taken over, invading armies, settlers, lost land. <strong>What did people have inside?</strong> Leaders, armies, faith, writing and ideas about who should rule. Those inside things shaped what people <em>could</em> do. How it ended depended on both, and which mattered more in a given case is for you to judge.",
          "<strong>What did it build or break?</strong> Most armed resistance was defeated. But pushback built states, made an empire rebuild its own (India after 1858), and sometimes broke the people who tried it. <strong>Pushed from outside, shaped from inside.</strong>",
          "Even where people kept their land, the world economy reached them. In Topic 6.4: what did the factories want from them?"
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "A strong causal claim uses this shape: \"<strong>___ (outside) pushed on ___, and because they had ___ (inside), they ___, which built or broke ___.</strong>\""
        }
      }
    ],
    "takeaway": "Between 1750 and 1900, people pushed back against expanding empires in four ways. They fought inside empires (Túpac Amaru II, 1780 to 1781; India, 1857) and against conquest (Samory Touré; the Asante under Yaa Asantewaa, 1900; Ethiopia's victory at Adwa, 1896). They built states on the edges (the Sokoto Caliphate, the Zulu Kingdom, the Cherokee Nation). They followed religious hope (the Xhosa Cattle-Killing, the Mahdist state, the Ghost Dance). And they asked who had the right to rule, as nationalism grew (the Indian National Congress, 1885). The push came from outside; what people could do came from inside; and every response built, changed or broke something: a state, a government or a people's independence.",
    "questions": [
      {
        "skill": "Causation",
        "text": "Choose ONE example of fighting: Túpac Amaru II, the 1857 rebellion in India, Samory Touré, Yaa Asantewaa, or Adwa. Explain what pushed from outside, what the people had inside, and what the fighting built or broke.",
        "placeholder": "From outside, ___ pushed on ___. Inside, they had ___. Because of that, they ___, and the result was..."
      },
      {
        "skill": "Causation",
        "text": "Using the Build a State and Believe sections, choose ONE response that built a state and ONE that broke the people who tried it. Explain why each turned out the way it did.",
        "placeholder": "___ built a state because... ___ broke the people who tried it because..."
      },
      {
        "skill": "Sourcing and Situation",
        "text": "Wovoka's message reached us because a Cheyenne delegate gave it to a government researcher. Explain how that situation and the delegates' purpose might limit what the message can prove about the Ghost Dance.",
        "placeholder": "The visitors gave it to Mooney because... So the message might leave out or soften... It can still show..."
      }
    ]
  },
  "6.4": {
    "titleHtml": "Raw Goods Out, <em>Finished Goods Back</em>",
    "supportHeadings": {
      "before": "The Story to Hold Onto",
      "target": "Question for Today"
    },
    "padQuestionNumbers": true,
    "checkBadge": "Check Your Thinking",
    "checkTitle": "Three Questions, Supported Answers Only",
    "deck": "Factories needed raw materials and growing cities needed food, so whole regions of the world came to sell one or two things abroad. What each place could sell depended on its land, its water and its climate. Raw goods went out, finished goods came back: an old pattern at a new scale.",
    "skillTags": [
      "Continuity and Change",
      "Sourcing and Situation"
    ],
    "support": {
      "beforeYouRead": "<strong>Three questions for every export.</strong> As you read, make a table on notebook paper with four columns: <strong>Export, What did the land give?, Who wanted it, and why?, What came back?</strong> Add a row for each export you meet.",
      "readingTarget": "How did the land, water and climate of places around the world decide what they sold to the industrial world between 1750 and 1900, and what was new about it?"
    },
    "vocab": [
      "Export Economy",
      "Raw Materials",
      "Industrial Crop",
      "Palm Oil",
      "Broker",
      "Rubber",
      "Guano",
      "Fertilizer",
      "Pampas",
      "Refrigerated Ship",
      "Finished Goods"
    ],
    "sections": [
      {
        "label": "The Question",
        "heading": "What Did the Factories Want?",
        "paragraphs": [
          "Topic 6.3 ended with a question: even where people kept their land, the world economy reached them, so what did the factories want from them? The short answer is: whatever their land could give. Today's question is how the land, water and climate of places around the world decided what they sold to the industrial world between 1750 and 1900, and what was new about it.",
          "To explain any export, ask three questions: <strong>What did the land give? Who wanted it, and why? What came back?</strong> Then, at the end, ask one more question about all of them together: <strong>what was old, and what was new?</strong>"
        ],
        "callout": {
          "label": "AP Thinking, Continuity and Change",
          "html": "The College Board asks you to explain how <strong>various environmental factors</strong> shaped the global economy. An environmental factor is something about a place's land, water or climate: a river, a rainless coast, a forest, a grassland, a kind of rock. For each export, name the factor and say what it made possible."
        }
      },
      {
        "label": "Hungry Factories, Hungry Cities",
        "heading": "Two Kinds of Demand",
        "paragraphs": [
          "By the 1800s Britain's factories turned out cloth, soap, machines and rails, and every factory needed <span class=\"kt\">raw materials</span>, the unprocessed things a factory turns into products. Many of them could not be grown or dug in Britain: cotton to spin, oils to make soap and to grease machines, and later rubber.",
          "At the same time, the people who worked in the factories lived in growing cities. By 1851 more than half the people of England and Wales lived in towns, and people in towns buy their food rather than grow it. So the industrial countries needed two things from the rest of the world: <strong>raw materials for factories and food for city workers.</strong>",
          "Around the world, whole regions came to specialize in one or two of those things, grown or dug for sale abroad. Historians call that an <span class=\"kt\">export economy</span>. Where each one grew up depended on the land."
        ],
        "callout": {
          "label": "AP Thinking, Continuity and Change",
          "html": "<strong>The land alone did not make an export economy.</strong> A river or a mine had been there for centuries. What changed was that factories and cities far away suddenly wanted what it held. Keep both halves in every answer: what the land gave, and who wanted it."
        }
      },
      {
        "label": "What the Land Could Grow",
        "heading": "Cotton on the Nile, Palm Oil in the Forest",
        "paragraphs": [
          "In <strong>Egypt</strong>, the Nile gave water and the sun gave heat. From the 1820s the ruler, Muhammad Ali, made farmers grow a new long-fibered cotton that British spinners prized, and had canals dug so the cotton fields got water in summer, when the Nile ran low. Cotton grown to supply factories is an <span class=\"kt\">industrial crop</span>. Then, from 1861 to 1865, the American Civil War cut off cotton from the United States South, where most of Britain's cotton had come from. British mills turned to Egypt, prices soared, and Egyptian farmers planted far more cotton. When the war ended, American cotton came back and prices fell.",
          "In <strong>West Africa</strong>, oil palms grew in the forest belt near the coast, many of them in groves that the villages around them tended, so palm oil counts as an industrial crop: people looked after the palms, and the oil went to factories. After Britain ended its own slave trade in 1807, British merchants turned more and more to <span class=\"kt\">palm oil</span>, to make soap and candles and to grease machines. Britain's imports rose from under 200 tons a year in the late 1790s to more than 30,000 tons a year by the early 1850s. African producers gathered and pressed the palm fruit, and African traders called <span class=\"kt\">brokers</span>, the middlemen of the trade, carried the oil down the rivers to the European ships at the coast."
        ],
        "callout": {
          "label": "AP Thinking, Continuity and Change",
          "html": "Palm oil was not new to West Africa: people there had cooked with it for centuries (<em>continuity</em>). What changed after 1807 was who wanted it and how much: soap works, candle makers and machines in Britain (<em>change</em>). <strong>For every export, ask whether the good itself was new, or only the buyer.</strong>"
        }
      },
      {
        "label": "What the Land Held",
        "heading": "Rubber, Guano and Diamonds",
        "paragraphs": [
          "Some exports were not grown at all. They were taken from what was already there. <span class=\"kt\">Rubber</span> trees grew wild in the <strong>Amazon</strong> rainforest, scattered among other trees, so tappers walked long trails from tree to tree to collect the milky sap. In the <strong>Congo basin</strong>, rubber came from wild vines. Factories wanted rubber once it could be made tough and stretchy (Charles Goodyear's process, 1839), and far more of it once the air-filled tire arrived, for bicycles in 1888 and later for cars.",
          "In the Congo, King Leopold II of Belgium ruled the land as his own state. From 1891 his state claimed the rubber of the forests. His agents and soldiers forced villages to bring in rubber, and punished those who brought too little with beatings, hostage-taking and killing. The value of Congo rubber exports rose from about £6,000 in 1886 to over £1,100,000 in 1900.",
          "On the dry coast of <strong>Peru</strong> it almost never rains, and millions of seabirds nested on islands just offshore. For centuries their droppings, called <span class=\"kt\">guano</span>, piled up and dried. Guano is rich in nitrogen, which makes it a powerful <span class=\"kt\">fertilizer</span>, something spread on fields to make crops grow. From the 1840s Peru dug guano and sold it to farmers in Britain and the United States, whose worn-out fields fed growing cities. Peru's government owned the guano and controlled its sale. Farther south, the rainless Atacama coast also held guano and nitrates (another fertilizer), and Chile took most of that coast from Peru and Bolivia in the War of the Pacific (1879 to 1884). Peru went on selling guano, but Chile now held the nitrates.",
          "In <strong>South Africa</strong>, diamonds lay in pipes of old volcanic rock, narrow columns that had risen from deep underground. After a diamond was found near the Orange River in 1867, miners rushed to <strong>Kimberley</strong> in 1871 and dug an enormous pit, the \"Big Hole.\" By 1889 one company, Cecil Rhodes's <strong>De Beers</strong>, controlled all the Kimberley mines. The buyers were wealthy people in Britain and the rest of Europe, who wanted diamonds for jewelry."
        ],
        "callout": {
          "label": "AP Thinking, Sourcing and Situation",
          "html": "In December 1850 President Millard Fillmore told Congress: \"Peruvian guano has become so desirable an article to the agricultural interest of the United States that it is the duty of the Government to employ all the means properly in its power for the purpose of causing that article to be imported into the country at a reasonable price.\" (The \"agricultural interest\" means farmers.) <strong>Point of view:</strong> an American president speaking for American farmers. <strong>Audience:</strong> Congress, and through it Peru's government. <strong>Purpose:</strong> to make guano cheaper for Americans. <strong>Situation:</strong> Peru's government controlled the sale of its guano. Who said it, to whom and why tells you what it can show: how badly the farmers of an industrial country wanted what Peru's dry coast held."
        }
      },
      {
        "label": "Food for the Cities",
        "heading": "Grass, Cattle and the Cold Ship",
        "paragraphs": [
          "The <span class=\"kt\">pampas</span> of Argentina and Uruguay are flat grasslands where cattle could graze all year. At first the cattle were worth their hides and salted beef, much of it shipped to feed enslaved workers in Brazil and Cuba.",
          "Then new ways to move meat opened a bigger market. In the 1860s, at Fray Bentos in Uruguay, a company boiled beef down into meat extract for European kitchens. From 1877, ships with freezing machines carried frozen meat across the Atlantic. From the 1880s, freezing plants in Buenos Aires province sent frozen mutton and beef to Britain's cities on these <span class=\"kt\">refrigerated ships</span>. <strong>The grass was old; the cold ship was new.</strong>"
        ],
        "callout": {
          "label": "AP Thinking, Continuity and Change",
          "html": "Look inside one export for continuity and change. The pampas had fed cattle for centuries (<em>continuity</em>). What changed was where the meat could go and who ate it: freezing machines on ships let beef from Argentina reach a worker's table in London (<em>change</em>)."
        }
      },
      {
        "label": "Raw Goods Out, Finished Goods Back",
        "heading": "An Old Pattern at a New Scale",
        "paragraphs": [
          "The money did not stay still. Exporters spent what they earned on <span class=\"kt\">finished goods</span>, the manufactured products of the industrial countries: cotton cloth, tools, guns, rails and locomotives. On the Niger Delta, European traders handed African brokers cloth, salt, cooking pots and guns on credit, and the brokers paid them back in palm oil.",
          "This was an <strong>old pattern</strong>. Since the 1500s, silver and sugar had flowed from the Americas to Europe (Unit 4). What was <strong>new</strong> was what the goods were for (factories and city food, not mostly silver and luxuries), how much moved and how fast (steamships, railways, refrigeration), and the places drawn in, from rainforests to desert islands, many of them in countries that were not colonies, like Argentina and Peru.",
          "And a place that sold one thing depended on it. The richest guano islands were dug out by the 1870s. In 1876 Henry Wickham carried about 70,000 rubber seeds from Brazil to London, and from them planters grew rubber in British colonies in Asia that, by the 1910s, ended the Amazon's rubber boom."
        ],
        "callout": {
          "label": "AP Thinking, Continuity and Change",
          "html": "A strong continuity-and-change claim names both halves: \"<strong>___ continued from earlier, but ___ changed, because ___.</strong>\" For example, from Unit 5: cloth was still made in Britain, as before 1750, but now it was made by machines in factories, because of the Industrial Revolution."
        }
      },
      {
        "label": "Put It Together",
        "heading": "The Land Picked the Export",
        "paragraphs": [
          "Now ask the three questions of every export. <strong>What did the land give?</strong> River water and sun (Egyptian cotton), the forest belt (palm oil), the rainforest (rubber), a rainless coast (guano), volcanic rock (diamonds), grassland all year (meat). <strong>Who wanted it, and why?</strong> Factories that needed raw materials, cities that needed food, and, for diamonds, wealthy buyers in Britain and the rest of Europe. <strong>What came back?</strong> Finished goods.",
          "<strong>The land decided what a place could sell. The factories and the cities decided how much the world would buy.</strong> Raw goods out, finished goods back was an old pattern; the scale, the speed and the purpose were new.",
          "Selling raw goods and buying finished ones sounds like a fair trade. In Topic 6.5: who set the terms?"
        ],
        "callout": {
          "label": "AP Thinking, Continuity and Change",
          "html": "Use this shape for any export: \"<strong>Because ___ (the land) gave ___, and ___ wanted it for ___, ___ became an export economy that sold ___ and bought ___.</strong>\""
        }
      }
    ],
    "takeaway": "Between 1750 and 1900, factories that needed raw materials and cities that needed food turned regions around the world into export economies, each shaped by its environment: Egyptian cotton (the Nile and the sun), West African palm oil (the forest belt, carried to the coast by African brokers), Amazon and Congo rubber (wild trees and vines, and forced labor in Leopold's Congo), Peruvian and Chilean guano (a rainless coast and seabirds), South African diamonds (volcanic rock), and meat from Argentina and Uruguay (grassland, and from 1877 the cold ship). The profits bought finished goods. Raw goods out, finished goods back was an old pattern; what the goods were for, how much moved, how fast, and where were new.",
    "questions": [
      {
        "skill": "Continuity and Change",
        "text": "Choose TWO exports from the reading that came from different environments. For each, explain what the land, water or climate gave, and who wanted the export and why.",
        "placeholder": "In ___, the land gave ___, so it sold ___ to ___, who wanted it because... In ___, ..."
      },
      {
        "skill": "Continuity and Change",
        "text": "Raw goods had flowed from the Americas to Europe since Unit 4. Explain one thing that continued between 1750 and 1900 and one thing that changed, using an export from the reading as your example.",
        "placeholder": "What continued was ___. What changed was ___, for example..."
      },
      {
        "skill": "Sourcing and Situation",
        "text": "President Fillmore told Congress in 1850 that it was the government's duty to get Peruvian guano \"at a reasonable price.\" Name one thing about the guano trade that this source cannot show, and explain how Fillmore's point of view or purpose leads him to leave it out.",
        "placeholder": "This source cannot show ___, because Fillmore spoke for ___ and wanted ___..."
      }
    ]
  },
  "6.5": {
    "titleHtml": "Who Set <em>the Terms?</em>",
    "supportHeadings": {
      "before": "The Story to Hold Onto",
      "target": "Question for Today"
    },
    "padQuestionNumbers": true,
    "checkBadge": "Check Your Thinking",
    "checkTitle": "Three Questions, Supported Answers Only",
    "deck": "An industrial country did not have to rule a place to control its trade. With warships and treaties, with loans and investment, and by owning the ships, the credit and the markets, industrial states and their companies set the terms of trade in places they never ruled. Whoever set the terms kept the advantage.",
    "skillTags": [
      "Causation",
      "Contextualization"
    ],
    "support": {
      "beforeYouRead": "<strong>Three questions for every case.</strong> As you read, make a table on notebook paper with four columns: <strong>Case, The push (what did the industrial country or its businesses want?), The tool (how did they get it?), and Who set the terms?</strong> Add a row for each case you meet: China, Argentina, Egypt and palm oil.",
      "readingTarget": "How did industrial countries and their companies come to control the trade of places they did not rule, and how did that shape the world economy between 1750 and 1900?"
    },
    "vocab": [
      "Economic Imperialism",
      "Investment",
      "Opium",
      "Opium Wars",
      "Unequal Treaty",
      "Treaty Port",
      "Tariff",
      "Extraterritoriality",
      "Creditor",
      "Commodity"
    ],
    "sections": [
      {
        "label": "The Question",
        "heading": "A Trade Without a Flag",
        "paragraphs": [
          "Topic 6.4 ended with a question: selling raw goods and buying finished ones sounds like a fair trade, so who set the terms? Today's question is how industrial countries and their companies came to control the trade of places they did not rule, and how that shaped the world economy between 1750 and 1900.",
          "By the 1800s Britain's factories sold much of what they made abroad, above all cotton cloth, and they needed raw materials from abroad. So the industrial countries wanted three things from the rest of the world: <strong>buyers</strong> for their goods, <strong>cheap raw materials</strong>, and places for <span class=\"kt\">investment</span>, putting money into a business, a loan or a project abroad to earn a profit. Their banks and investors had money to lend and invest abroad.",
          "Sometimes an industrial country took a place and ruled it as a colony (Topic 6.2). But often it did not need to. When an industrial state or its businesses control another country's trade or money without ruling it, historians call it <span class=\"kt\">economic imperialism</span>. The College Board says it happened \"primarily in Asia and Latin America\". Two of the clearest cases are places whose own governments still ruled: China's Qing Empire and the new republics of Latin America. <em>Primarily</em> means mostly, not only: Egypt is a case too."
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "The College Board asks you to explain how <strong>various economic factors</strong> shaped the world economy. An economic factor is about money and trade: factories needing buyers, merchants needing something to sell, banks with money to lend. For every case, ask three questions: <strong>What was the push? What was the tool? Who set the terms?</strong>"
        }
      },
      {
        "label": "China, Part One",
        "heading": "Tea, Silver and Opium",
        "paragraphs": [
          "People in Britain drank more and more Chinese tea, but China wanted few British goods, so British merchants paid for tea with silver. The merchants needed something China would buy. They found <span class=\"kt\">opium</span>, a drug made from poppies.",
          "The trade was carefully organized. The East India Company, the British trading company that ruled much of India, controlled opium growing in Bengal as a monopoly: farmers grew the poppies under its licenses, and it sold the opium at auction in Calcutta to private merchants, many of them British. They carried it to China and smuggled it in, because China had banned it. American merchants carried opium from the Ottoman Empire, in the Middle East. Opium coming into China rose from about 4,000 chests a year in 1790 to about 40,000 by the late 1830s, and Chinese officials blamed it for addiction and for the silver flowing out of China.",
          "In 1839 the emperor's commissioner, <strong>Lin Zexu</strong>, seized more than 20,000 chests of opium from foreign merchants at Canton and destroyed it. Britain sent warships. In the first of the <span class=\"kt\">Opium Wars</span> (1839 to 1842), British steam warships and guns, among them the East India Company's iron steamship <em>Nemesis</em>, beat China's war junks and forts."
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "Look at who ran each step of the opium trade: a British company controlled its growing and sold it, and British and American merchants carried it. China's government had banned it and could not stop it. <strong>That is a trade organized to give merchants and companies from Britain and the United States the advantage</strong>, and when China tried to end it, a war followed."
        }
      },
      {
        "label": "China, Part Two",
        "heading": "The Unequal Treaties",
        "paragraphs": [
          "The <strong>Treaty of Nanjing</strong> (1842) ended the war. China had to open five ports to British merchants, give the island of Hong Kong to Britain, and pay $21 million, six million of it for the opium Lin had destroyed. It ended the old system that let foreigners trade only through licensed Chinese merchants at Canton, and it promised a fixed, published <span class=\"kt\">tariff</span>, the tax a country charges on goods coming in or going out. A port opened to foreign trade by a treaty like this is called a <span class=\"kt\">treaty port</span>.",
          "A second treaty in 1843 set China's tariffs low (five percent on goods the list did not name). It also gave Britain <span class=\"kt\">extraterritoriality</span>: British subjects in China were tried in British consuls' courts, not Chinese courts. And it promised Britain any right China gave another country. Historians call treaties like these <span class=\"kt\">unequal treaties</span>: China signed them after losing a war, and they gave rights to foreigners and none like them to China.",
          "In the Second Opium War (1856 to 1860), <strong>Britain and France</strong> fought China together and forced more: eleven more treaty ports, foreign diplomats living in Beijing, and the opium trade made legal. <strong>China kept its emperor and its government. But it could no longer set its own tariffs, judge foreigners on its own soil, or keep opium out.</strong> China's government still received the tariff money, and came to depend on it. What it could not do was raise the rate."
        ],
        "callout": {
          "label": "AP Thinking, Contextualization",
          "html": "To contextualize, set one event inside the bigger story around it. The Treaty of Nanjing (1842) sits inside a bigger story: Britain's factories needed buyers, Britain's tea drinkers needed silver to pay China, and British merchants had found opium to sell instead. <strong>That bigger story explains why a war about opium ended in a treaty about ports and tariffs:</strong> what Britain wanted from China was trade on its own terms."
        }
      },
      {
        "label": "Argentina",
        "heading": "A Port Built With British Money",
        "paragraphs": [
          "Argentina had been independent since the 1810s, and it sold wool and hides to Europe, mostly to France and Belgium, and later beef (Topic 6.4) and wheat, much of it to Britain. But Buenos Aires sat on a wide, shallow river. Big ships had to anchor about twelve miles out, and goods came ashore in small boats or in carts driven out into the water.",
          "In 1882 Argentina's Congress approved a plan for new docks from a merchant named <strong>Eduardo Madero</strong>. The plan was drawn by a British engineer, Sir John Hawkshaw, and the money was raised in London through <strong>Barings</strong>, a British bank. Work began in 1887; the first dock opened in 1889 and the last in 1897. British companies built and owned many of Argentina's railways, most of them by the early 1900s, and the main lines ran to Buenos Aires and its port.",
          "Argentina, independent since 1816, was no one's colony. Its own leaders invited the British money, and its landowners grew rich on what they sold to Europe. But the loans had to be repaid in London. In 1890 the boom collapsed: Barings, which had lent heavily to Argentina, nearly went bankrupt, and Argentina's economy shrank by about a tenth in a year. <strong>Historians still argue whether this was empire. But the loans, and many of the railways, were British.</strong>"
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "Here the tool was not a warship but <strong>investment</strong>. A strong answer keeps both halves: Argentina's leaders chose the British money and its landowners gained, <em>and</em> the loans and many of the railways were British. Ask of any case: <strong>who decided, and who gained most?</strong>"
        }
      },
      {
        "label": "Cotton and Palm Oil",
        "heading": "Who Organized the Trade?",
        "paragraphs": [
          "The College Board also says that trade in some goods was organized to give merchants and companies in Europe and the United States the advantage. A <span class=\"kt\">commodity</span> is a raw good bought and sold in bulk, like cotton or palm oil. The question is not who grew it, but who controlled the steps that made the most money: the ships, the loans, the markets, and the factories that turned it into finished goods.",
          "<strong>Cotton.</strong> India had been the world's great maker of cotton cloth; by the mid-1800s it sent raw cotton to Britain and bought back British machine-made cloth (Topic 5.4). In Egypt, cotton (Topic 6.4) became by far the largest part of what Egypt sold abroad, and European firms ran the export houses of Alexandria, which bought the crop for shipment overseas, and the banks that financed them. Egypt's ruler, Isma'il, borrowed huge sums from European banks to build railways and canals and to finish the Suez Canal, which opened in 1869. In 1875, deep in debt, he sold Egypt's shares in the canal to Britain. In 1876 a commission acting for Egypt's European <span class=\"kt\">creditors</span>, the people and banks a debt is owed to, began overseeing Egypt's debts. In 1882, after an Egyptian revolt led by Ahmed Urabi, Britain invaded and occupied Egypt. <strong>Control through debt ended in an army.</strong>",
          "<strong>Palm oil.</strong> African brokers ran the palm oil trade inland (Topic 6.4), but European firms owned the ships, and the oil was sold in Britain, above all in Liverpool. When palm oil prices fell in the 1880s, British firms wanted to buy straight from the producers. <strong>Jaja of Opobo</strong>, who had been enslaved as a boy and rose to become a broker-king, sold palm oil directly to British buyers and taxed British traders. In 1887 a British vice-consul invited him to talks, seized him aboard a British ship, and had him sent into exile, in the end to the Caribbean. The year before, Britain had given the Royal Niger Company a charter to run the trade of the Niger River."
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "Economic imperialism did not always mean no force. In China, in Egypt in 1882 and against Jaja in 1887, <strong>when trade or debt did not deliver the terms the British wanted, force followed.</strong> Notice, too, that the College Board says <em>some</em> commodities, not all: not every trade worked this way."
        }
      },
      {
        "label": "Put It Together",
        "heading": "Whoever Set the Terms Kept the Advantage",
        "paragraphs": [
          "Now ask the three questions of every case. <strong>The push:</strong> factories that needed buyers and raw materials, merchants who needed something to sell, and banks with money to lend. <strong>The tools:</strong> warships and unequal treaties (China), loans and investment (Argentina and Egypt), and control of the ships, the credit and the markets (opium, cotton and palm oil), with force when those were not enough. <strong>Who set the terms:</strong> industrial states and their companies, in places they did not rule.",
          "What came next was a world economy in which much of Asia, Latin America and Africa sold raw goods and food and bought finished goods, while the most profitable steps of the trade (making the goods, shipping them, lending the money) stayed in Europe and the United States. <strong>No flag needed. Whoever set the terms kept the advantage.</strong>",
          "Goods were not the only thing the new steamships carried. In Topic 6.6: people."
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "Use this shape for any case: \"<strong>Because ___ (the push), ___ (the industrial state or company) used ___ (the tool) to control ___, so ___ set the terms and gained ___.</strong>\""
        }
      }
    ],
    "takeaway": "Between 1750 and 1900, industrial states and their businesses, pushed by factories that needed buyers and raw materials and by banks with money to lend, came to control the trade of places they did not rule, primarily in Asia and Latin America. In China they used war and unequal treaties (the Opium Wars, the Treaty of Nanjing): China kept its emperor but lost the power to set its own tariffs. In Argentina they used investment (British money built the Buenos Aires docks and, by the early 1900s, owned most of the railways), and in Egypt debt that ended in occupation in 1882. The trade in some commodities, such as opium, cotton and palm oil, was organized so that merchants and companies in Europe and the United States held the profitable steps. Whoever set the terms kept the advantage.",
    "questions": [
      {
        "skill": "Causation",
        "text": "Choose China or Argentina. Explain what the industrial country or its businesses wanted there (the push) and how they got the power to set the terms of trade (the tool).",
        "placeholder": "In ___, British merchants or companies wanted ___, so they used ___, which let them..."
      },
      {
        "skill": "Causation",
        "text": "Choose ONE commodity from the reading: opium, cotton or palm oil. Explain one way the trade in it was organized so that merchants or companies in Europe or the United States had the advantage.",
        "placeholder": "In the ___ trade, ___ controlled ___, which gave them the advantage because..."
      },
      {
        "skill": "Contextualization",
        "text": "In 1887 the British seized Jaja of Opobo and sent him into exile. Explain how the bigger story of the palm oil trade in the 1880s helps explain why.",
        "placeholder": "In the 1880s, the palm oil trade ___. Jaja ___, so the British..."
      }
    ]
  },
  "6.6": {
    "titleHtml": "A Reason to Leave, <em>a Way to Go</em>",
    "supportHeadings": {
      "before": "The Story to Hold Onto",
      "target": "Question for Today"
    },
    "padQuestionNumbers": true,
    "checkBadge": "Check Your Thinking",
    "checkTitle": "Three Questions, Supported Answers Only",
    "deck": "Between 1750 and 1900 more people moved, and moved farther, than ever before, because three changes came together: more people than the land at home could feed, steamships and railways that made the trip fast, regular and two-way, and a world economy that wanted workers. Many chose to go. Many did not.",
    "skillTags": [
      "Causation",
      "Making Connections"
    ],
    "support": {
      "beforeYouRead": "<strong>Four questions for every migration.</strong> As you read, make a table on notebook paper with five columns: <strong>Who moved, Why did they leave?, How did they go?, What pulled them?, and Who decided?</strong> Add a row for each group you meet: the Irish, the Italians, the Japanese, the Lebanese, Indian and Chinese workers, and convicts.",
      "readingTarget": "Why did more people move between 1750 and 1900 than ever before, and why did some of them have no choice?"
    },
    "vocab": [
      "Migration",
      "Push Factor",
      "Pull Factor",
      "Potato Blight",
      "Steamship",
      "Urbanization",
      "Return Migration",
      "Indentured Servitude",
      "Coerced Labor",
      "Convict Labor"
    ],
    "sections": [
      {
        "label": "The Question",
        "heading": "More People on the Move",
        "paragraphs": [
          "Topic 6.5 ended with a line: goods were not the only thing the new steamships carried. Today's question is why more people moved between 1750 and 1900 than ever before, and why some of them had no choice.",
          "<span class=\"kt\">Migration</span> means moving to live or work in a new place, across an ocean or just from a farm to a city. In the 1800s people crossed oceans and moved into cities in greater numbers than ever before. A historian who added up the long-distance migrations from 1846 to 1940 found three great streams, each of roughly fifty million journeys (some people made the trip more than once): Europeans to the Americas; Indians and southern Chinese to Southeast Asia, the shores of the Indian Ocean and the islands of the South Pacific; and northern Chinese, Russians, Koreans and Japanese to Manchuria, Siberia and Central Asia. Those totals run to 1940, and the two Asian streams grew most after 1900, so they do not show how big each stream was before 1900. They do show that <strong>the Atlantic was one of three great streams, not the whole story.</strong>",
          "Historians sort the causes of a migration into two kinds. A <span class=\"kt\">push factor</span> is a reason to leave home: hunger, too little land, war. A <span class=\"kt\">pull factor</span> is a reason to go to one place in particular: work, wages, land. For every migration in this reading, ask four questions: <strong>Why did they leave? How did they go? What pulled them? Who decided?</strong>"
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "The College Board asks you to explain how <strong>environmental factors</strong> and <strong>economic factors</strong> caused different patterns of migration. An environmental factor is about the land and the people it has to feed: a crop failure, too many people for too little land. An economic factor is about work and money: jobs, wages, planters who need workers. Most migrations had both."
        }
      },
      {
        "label": "The Push",
        "heading": "Too Many People, Not Enough Land",
        "paragraphs": [
          "Between 1750 and 1900 the number of people in the world grew faster than ever before. Europe had about 190 million people in 1800 and over 400 million by 1900. China's population about doubled in the 1700s, to about 300 million. In farming villages, more children meant the family land was split into smaller and smaller pieces, until a piece could no longer feed a family. That happened in countries with factories and in countries with almost none: Germany, with its factories, sent millions of emigrants to the Americas in the 1800s, many from the southwest, where family land was divided among all the sons. Britain, with even more factories, also sent millions, many of them from its towns. Then one bad harvest could turn a hard life into a crisis.",
          "<strong>Ireland</strong> had few factories. Most poor Irish families rented tiny plots of land, and they grew potatoes because a small field of potatoes could feed a family when nothing else could. In 1845 a disease of the potato, the <span class=\"kt\">potato blight</span>, began to rot the crop in the ground. It came back year after year. From 1845 to 1852 about a million people died, and more than a million left, most of them for the United States, Britain and Canada. Ireland had 8.2 million people in 1841 and 6.6 million in 1851. <strong>The blight was the environment; the reason so many families had nothing else to eat was how they lived on the land.</strong>",
          "Pushes came from other places too. In <strong>southern China</strong>, too many people farmed too little land, and war, including the Taiping Rebellion, sent men from the coasts of Guangdong and Fujian overseas. In <strong>Mount Lebanon</strong>, then part of the Ottoman Empire, families lived by raising silk for French mills; when silk prices fell in the 1890s, people left. In <strong>rural Japan</strong> in the 1880s, falling crop prices and heavy land taxes cost many farmers their land. In <strong>southern Italy</strong>, too many people farmed small, poor plots, and from the 1880s cheap wheat from the Americas lowered what farmers were paid for their grain. In <strong>India</strong>, poor families on small plots fell into debt, and in years of drought and famine more of them signed up with the recruiters."
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "The College Board says population change challenged old ways of living in <strong>both industrialized and unindustrialized societies</strong>. Ireland, southern China, Mount Lebanon and rural Japan had few factories, and all of them sent migrants. So a push to leave was not only a story about factory countries."
        }
      },
      {
        "label": "The Way",
        "heading": "Steam and Rails: Faster and Two-Way",
        "paragraphs": [
          "On the crossing from Liverpool, in England, to New York, an emigrant's voyage took about 40 days in the 1850s, under sail. By the late 1860s, on a <span class=\"kt\">steamship</span>, it took about 14 days, two weeks, and steamships left on a timetable instead of waiting for the wind. Railways carried people from villages to ports, and from ports to cities. Two things followed.",
          "<strong>Migrants went to cities.</strong> Buenos Aires, Argentina's capital and port, grew from about 180,000 people in 1869 to well over 600,000 in 1895, and nearly half of them had been born in Europe, most in Italy or Spain. Millions more moved inside their own countries, from farms to factory towns. When a growing share of people live in towns and cities, that is <span class=\"kt\">urbanization</span>, and in the 1800s migration was one of its main causes.",
          "<strong>Migrants could come home.</strong> A trip that took two weeks instead of six could be made more than once. Going home again, for a season or for good, is called <span class=\"kt\">return migration</span>. Many Italians who worked in Argentina's cities and wheat fields went home to Italy with their savings. Some crossed every year for Argentina's harvest, which comes during Italy's winter, and Argentines called them <em>golondrinas</em>, swallows, after the birds that fly south and back. Many Japanese workers went home from Hawaii with the wages they had saved, and many Lebanese merchants went home from the Americas and built new houses in their villages with what they had earned."
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "Steam did not make anyone want to leave. It changed <strong>where</strong> migrants went (to cities, because that is where the ships and railways ended and where the jobs were) and <strong>whether they could come back</strong>. The ticket did not get cheaper, but a two-week trip cost a worker far fewer weeks without wages than a six-week one, and that turned a one-way goodbye into a trip a worker could make more than once."
        }
      },
      {
        "label": "Chose to Go",
        "heading": "Going for Work",
        "paragraphs": [
          "The College Board says that many people <strong>chose freely</strong> to move, often in search of work. Irish men who survived the famine built railways and worked on docks and in factories in the United States, Irish women worked as servants in its cities, and relatives who had gone first often sent home the money for the next ticket. Few Irish emigrants ever went home to live. Italians worked in the workshops, building sites and port of Buenos Aires.",
          "From 1885 to 1894, about 29,000 Japanese went to work on Hawaii's sugar plantations under an agreement between the governments of Japan and Hawaii. They chose to go, but they signed three-year contracts that bound them to a plantation until the contract ended. Lebanese merchants crossed to Brazil, Argentina, the United States and Mexico and peddled goods from town to town.",
          "Not only the poor moved. British engineers went to India to build its railways, and British geologists went to map its coal and minerals; others went to the mines of southern Africa."
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "<em>Chose freely</em> does not mean nothing pushed them. An Irish family that left during the famine chose to go, but hunger made the choice. When you explain a migration, give the push <strong>and</strong> the pull: the reason to leave home and the reason to go to that place."
        }
      },
      {
        "label": "Bound to Go",
        "heading": "Many Did Not Choose",
        "paragraphs": [
          "But the College Board says the new world economy <strong>continued</strong> to rely on <span class=\"kt\">coerced labor</span>, work people were forced to do, and on people who were half free and half forced. Continued means it was not new, and it did not end when the slave trade was banned.",
          "<strong>Enslavement continued.</strong> Britain banned its slave trade in 1807, and from 1808 the United States banned bringing enslaved people in from abroad (buying and selling them inside the country went on). But about 2.8 million more enslaved Africans were landed in the Americas before the trade ended in the 1860s, most of them in Brazil and Cuba. Slavery itself lasted in Cuba until 1886 and in Brazil until 1888.",
          "<strong>Indenture grew where slavery ended.</strong> Britain ended slavery in most of its colonies in 1834, and the \"apprenticeship\" that kept freed people working for their former owners ended in 1838 (Topic 5.1). Sugar planters in Mauritius, an island in the Indian Ocean, and in British Guiana and Trinidad in the Caribbean, wanted workers to replace the people they had enslaved, and recruiters in India signed up poor men and women to go. This was <span class=\"kt\">indentured servitude</span>: a worker signed a contract to work for one employer for a set number of years, usually five, in return for the voyage, a wage, a place to live and, after ten years, a free passage home. But the contract had teeth. A worker who left the estate or refused to work could be fined or jailed, and the agreements recruits signed in India did not say so. More than a million Indians went as indentured workers between 1834 and 1917, almost half a million of them to Mauritius. Some went home when they could; most stayed.",
          "<strong>Chinese workers</strong> were indentured too. From 1847 to 1874, about 125,000 reached Cuba, and about 100,000 reached Peru from 1849 to 1874, on contracts of eight years, most of them shipped through Macao, on China's south coast. Many had been tricked or kidnapped, and many died on the voyage. Few ever went home. In Peru, some were sent to dig guano, the dried bird droppings Peru sold as fertilizer (Topic 6.4), on islands off its coast. The trade ended in 1874, the year a Chinese government commission went to Cuba and questioned the workers about how they had been treated.",
          "<strong>Convicts</strong> were sent, not asked. <span class=\"kt\">Convict labor</span> is work done by prisoners as part of their sentence. Britain shipped more than 162,000 convicts to Australia between 1788 and 1868 to work and to build a colony. India's British rulers sent convicts to the Andaman Islands from 1858, and Russia sent exiles to Siberia."
        ],
        "callout": {
          "label": "AP Thinking, Making Connections",
          "html": "To make a connection, explain how one development relates to another: say what the first development changed, and why that made the second one more likely. Question 3 asks you to make one connection like this from this section."
        }
      },
      {
        "label": "Put It Together",
        "heading": "Many Chose. Many Did Not.",
        "paragraphs": [
          "Mass migration happened when three things came together: <strong>a reason to leave</strong> (more people than the land could feed, crop failure and war), <strong>a way to go</strong> (steamships and railways that made the trip fast, regular and two-way), and <strong>work at the other end</strong> (factories, mines, plantations and growing cities that wanted workers). Environmental, economic and technological causes worked together.",
          "What sorted the patterns was <strong>who decided</strong>. Many chose freely, often for work, and many of them came home. Many signed contracts that bound them for years. Many were sentenced or enslaved. <strong>A reason to leave, a way to go, and work at the other end. Many chose. Many did not.</strong>",
          "In Topic 6.7: millions arrived somewhere new, and millions of families were left behind. What changed for both?"
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "Use this shape for any migration: \"<strong>Because ___ (the push), ___ (who) left ___ for ___, where ___ (the pull) wanted workers. They went by ___, and ___ decided whether they went (they chose / a contract / a sentence / slavery).</strong>\""
        }
      }
    ],
    "takeaway": "Between 1750 and 1900 more people moved, and moved farther, than ever before. Population growth left too many people for too little land, in industrial and unindustrial societies alike, and crises like the Irish potato blight turned hardship into flight. Steamships and railways made the trip faster and more regular, carried migrants to growing cities such as Buenos Aires, and let many return home, like Italian workers in Argentina and Japanese workers in Hawaii. Many chose freely to go, often for work. But the world economy continued to rely on coerced and semicoerced labor: enslavement in Brazil and Cuba, Chinese and Indian indentured servitude, which grew after Britain ended slavery in its colonies, and convict labor. A reason to leave, a way to go, and work at the other end. Many chose. Many did not.",
    "questions": [
      {
        "skill": "Causation",
        "text": "Choose the Irish or the Italians. Explain one environmental factor that pushed them to leave and one economic factor that pulled them to where they went.",
        "placeholder": "The ___ left because ___ (environmental push). They went to ___ because ___ (economic pull)..."
      },
      {
        "skill": "Causation",
        "text": "Explain how steamships and railways changed migration in TWO ways: where migrants went, and whether they could come home. Use one example from the reading.",
        "placeholder": "Steamships and railways made the trip ___, so migrants went to ___. They also ___, for example..."
      },
      {
        "skill": "Making Connections",
        "text": "Explain how the end of slavery in Britain's colonies relates to the growth of Indian indentured servitude. Then explain one way indentured workers were not fully free.",
        "placeholder": "After Britain ended slavery in its colonies, planters ___, so ___. Indentured workers were not fully free because..."
      }
    ]
  },
  "6.7": {
    "titleHtml": "Both Ends <em>of the Journey</em>",
    "supportHeadings": {
      "before": "The Story to Hold Onto",
      "target": "Question for Today"
    },
    "padQuestionNumbers": true,
    "checkBadge": "Check Your Thinking",
    "checkTitle": "Three Questions, Supported Answers Only",
    "deck": "Migration between 1750 and 1900 changed both ends of the journey. Most migrants were young men, so women at home took on work men had done. Migrants built neighborhoods that carried their culture into new places. And many of the countries they reached met them with prejudice and with laws to keep them out.",
    "skillTags": [
      "Causation",
      "Making Connections"
    ],
    "support": {
      "beforeYouRead": "<strong>Two shores.</strong> On notebook paper, draw a line down the middle of the page. Label the left side <strong>The place they left</strong> and the right side <strong>The place they reached</strong>. As you read, write each change in the side where it happened, and draw an arrow when something on one side caused something on the other.",
      "readingTarget": "When millions of people moved between 1750 and 1900, what changed in the places they left and the places they reached?"
    },
    "vocab": [
      "Home Society",
      "Receiving Society",
      "Remittance",
      "Ethnic Enclave",
      "Mutual Aid Society",
      "Prejudice",
      "Naturalization",
      "Chinese Exclusion Act",
      "Head Tax",
      "Dictation Test"
    ],
    "sections": [
      {
        "label": "The Question",
        "heading": "Who Left: Mostly Young Men",
        "paragraphs": [
          "Topic 6.6 ended with a question: millions arrived somewhere new, and millions of families were left behind. What changed for both? Today's question is what changed in the places migrants left and the places they reached. Historians call the place a migrant left the <span class=\"kt\">home society</span> and the place a migrant reached the <span class=\"kt\">receiving society</span>. For every migration in this reading, ask four questions: <strong>Who left? Who stayed? What did the newcomers build? How were they met?</strong>",
          "Most of the people who crossed oceans for work were young men, and many of them planned to come home. In 1890 there were more than 25 Chinese men in the United States for every Chinese woman. Indian workers who signed contracts to work on sugar plantations overseas were mostly men too: the British government in India ordered recruiters to send 40 women for every 100 men, a rule that shows how few women had been going. More than a million people left the Italian island of Sicily between 1880 and 1914, most of them men.",
          "The College Board says migrants <strong>tended</strong> to be male, and it means <em>tended</em>. Irish women left Ireland in about the same numbers as Irish men, and many went alone, to work as servants in American cities. A pattern with an exception is still a pattern; just do not say <em>all</em>."
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "The College Board asks you to explain <strong>how and why</strong> migration affected society. An effect needs its cause. Here the cause is simple: <strong>most migrants were young men</strong>. Keep it in mind, because the next section is its effect at home."
        }
      },
      {
        "label": "The Place They Left",
        "heading": "Who Stayed, and What They Took On",
        "paragraphs": [
          "When the men left, someone still had to pay the debts and the rent, deal with officials and raise the children. In many villages that someone was a woman. The money the men sent home from abroad is called a <span class=\"kt\">remittance</span>, and somebody at home had to decide what to do with it.",
          "<strong>Sicily.</strong> A historian who studied one Sicilian town, Sutera, found that the wives of men working in America had always handled the family's everyday money. With their husbands away, they also made the big decisions on their own, such as buying or building a house, and went to the town officials themselves: things husbands had done, or had decided together with their wives. Most of Sutera's migrants came home again. Some stopped writing or sending money, and a few never came back at all.",
          "<strong>Taishan, in southern China.</strong> Many of the Chinese in California came from the villages of Taishan county (then called Xinning), near Canton, and by the 1890s many families there lived on money from abroad. A man might come home for a visit every few years, then leave again. His wife, called a \"Gold Mountain wife\" after the Chinese name for California, raised the children without him, often for decades, and some wives ran the whole household. Many families chose to keep wives in the village, and after 1875 American law also kept most of them from joining their husbands.",
          "What changed, and what did not? Women took on <strong>new roles</strong> that men had held. But the money still came from the men abroad, and in Taishan most wives still lived inside their husbands' families, often under their mothers-in-law. The roles were new; what the family lived on was not."
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "The College Board says migrants tended to be male, \"leaving women to take on new roles in the <strong>home society</strong> that had been formerly occupied by men.\" Notice where that happens: in the place the men <strong>left</strong>, not the place they reached. Migration changed villages that never saw a ship."
        }
      },
      {
        "label": "The Place They Reached",
        "heading": "A Home Away from Home",
        "paragraphs": [
          "Picture a young man stepping off a ship in a strange city. He needs a bed tonight, a job tomorrow, someone who speaks his language, food he knows, a place to worship, and someone who will lend him money or settle a quarrel. The fastest place to find all of that is a neighborhood of people from home. A neighborhood where people from one home country live together, keep their language and build their own institutions is an <span class=\"kt\">ethnic enclave</span>. Enclaves did more than give migrants a place to live: they <strong>carried a culture into a new place</strong>.",
          "<strong>San Francisco's Chinatown.</strong> Associations of people from the same districts of southern China, which joined together as the Chinese Six Companies, housed newcomers, lent money, helped with legal trouble, settled disputes and spoke for the community to the city. Temples, stores, theaters and Chinese-language newspapers made Chinese life in California, not only Chinese work.",
          "<strong>Around the world.</strong> Singapore, a British port in Southeast Asia, drew so many Chinese migrants that most of its people were Chinese, and their clan associations, temples and shophouses lined its river. Indian workers reached Trinidad, in the Caribbean, from 1845 and Natal, in southern Africa, from 1860, and they brought their languages, their religions and their festivals. In Trinidad, the Muslim procession of mourning for Husayn, the grandson of the Prophet Muhammad, became a yearly festival called <em>Hosay</em>, with drums and tall decorated models of his tomb; Hindu Indians, and some Trinidadians of African descent, joined in too.",
          "<strong>The Irish and the Italians.</strong> In Boston, New York and Philadelphia, the Irish Catholic parish was a church, a school and help in hard times. Italians in Buenos Aires and New York built a <span class=\"kt\">mutual aid society</span>, a club whose members paid in small dues and got a doctor's care when they were sick and help with a funeral when they died: in Buenos Aires, one called Unione e Benevolenza (Union and Kindness) dates from 1858. Their neighborhood festivals carried saints' days from Italian villages into American streets."
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "When you explain an enclave, give the <strong>need</strong> and the <strong>institution</strong> that met it: \"Newcomers needed ___, so they built ___.\" Then say what culture it carried: a language, a faith, a festival, a food."
        }
      },
      {
        "label": "How They Were Met",
        "heading": "Not Always Welcome",
        "paragraphs": [
          "Receiving societies wanted migrants' work, but many did not want the migrants. <span class=\"kt\">Prejudice</span> is a judgment about a whole group of people made before knowing them, usually a hostile one. The College Board says prejudice came in <strong>various degrees</strong>, and it was not the same for every group.",
          "<strong>Philadelphia, 1844.</strong> Mobs that hated Catholics attacked Irish neighborhoods and burned two Catholic churches, St. Michael's and St. Augustine's. People were killed in the fighting.",
          "<strong>Trinidad, 1884.</strong> The British colonial government banned the Hosay processions from entering the town of San Fernando. When the processions came on, police fired into them; at least nine people were killed (one historian counts 22) and about a hundred were wounded.",
          "<strong>The American West.</strong> In San Francisco a party led by Denis Kearney, himself an immigrant from Ireland, made \"The Chinese must go!\" its slogan. In 1885 white miners at Rock Springs, Wyoming, killed at least 28 Chinese miners and burned their homes. No one was ever convicted.",
          "<strong>New Orleans, 1891.</strong> After the city's police chief was murdered, a mob broke into the jail and killed eleven Italian men who were being held there.",
          "The degrees ran from insults and closed doors, to riots and burned churches, to killings, and finally to laws that named a whole people. Prejudice was about race as well as religion. In the United States, a European immigrant who had lived there long enough could become a citizen, which is called <span class=\"kt\">naturalization</span>. After 1882 the law said no court could make a Chinese immigrant a citizen."
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "Why were the newcomers met this way? Look for more than one cause: workers who feared that migrants would work for lower wages, and prejudice about religion (the Irish Catholics) and race (the Chinese). <strong>A strong answer names a cause and a degree</strong>: who was targeted, how badly, and why."
        }
      },
      {
        "label": "How They Were Met",
        "heading": "Walls of Law",
        "paragraphs": [
          "The College Board says states also <strong>attempted to regulate</strong> the flow of people across their borders. Many of the best-known walls of law were built against migrants from Asia, one brick at a time:",
          "<strong>1855, Victoria, in Australia:</strong> a £10 tax was charged for each Chinese man who landed, and a ship could carry only one Chinese passenger for every ten tons of its size. <strong>1875, the United States:</strong> the Page Act barred women brought in for prostitution and had American consuls in Asia check women before they sailed, and officials screened Chinese women so hard, before they sailed and again when they landed, that few Chinese women came after 1875. <strong>1882, the United States:</strong> the <span class=\"kt\">Chinese Exclusion Act</span> stopped Chinese laborers from coming in for ten years. Merchants, teachers, students and travelers could still come. The act was renewed in 1892, made permanent in 1902, and not repealed until 1943. <strong>1885, Canada:</strong> most Chinese immigrants had to pay a <span class=\"kt\">head tax</span>, a fee charged per person, of $50, raised later (merchants, students and a few others did not).",
          "<strong>1897, Natal:</strong> to keep out Indians without naming them, the colony required newcomers to pass a test in a European language. <strong>1901, Australia, just after the years this topic covers:</strong> the new nation copied the idea as a <span class=\"kt\">dictation test</span>. An officer read aloud 50 words in any European language he chose, and the newcomer had to write them down. The test was meant to be failed: between 1902 and 1909 only 52 of the 1,359 people given it passed. It became the main tool of the <strong>White Australia policy</strong>."
        ],
        "callout": {
          "label": "AP Thinking, Making Connections",
          "html": "To make a connection, explain how one development relates to another: say what the first one changed, and why that made the second one more likely. The laws in this section reached back across the ocean. Question 3 asks you to explain how."
        }
      },
      {
        "label": "Put It Together",
        "heading": "Both Ends, Tied Together",
        "paragraphs": [
          "Migration changed <strong>both ends of the journey</strong>. In the place migrants left, most of them were men, so women took on work and decisions men had held. In the place they reached, migrants built enclaves that carried their culture, and many of their hosts met them with prejudice and with laws.",
          "And the two ends were tied together. The laws that kept Chinese wives out of the United States kept them in Taishan, raising children without their husbands for decades on money from California, and kept Chinatown a neighborhood of men who leaned even harder on their district associations. One development made the others stronger. <strong>Women took over at home. Migrants built home away from home. Many hosts built walls.</strong>",
          "In Topic 6.8: ideas, conquest, resistance, trade and migration. Which change mattered most?"
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "Use this shape for any migration: \"<strong>Because most ___ migrants were men, women in ___ ___. In ___, the migrants built ___, which carried ___. The ___ met them with ___ and passed ___.</strong>\""
        }
      }
    ],
    "takeaway": "Between 1750 and 1900 migration changed both ends of the journey. Migrants tended to be young men, so in home societies such as Sicily and Taishan women took on roles men had held, such as making big family decisions alone and dealing with officials, though the money still came from the men abroad. In receiving societies migrants built ethnic enclaves, such as San Francisco's Chinatown, Chinese Singapore, Indian Trinidad and Natal, Irish parishes and Italian mutual aid societies, that carried their language, faith and festivals into new places. Many receiving societies met them with prejudice in various degrees, from burned churches to killings, and states regulated who could cross their borders, with Victoria's tax, the Page Act, the Chinese Exclusion Act, Canada's head tax, Natal's language test and Australia's dictation test. Women took over at home. Migrants built home away from home. Many hosts built walls.",
    "questions": [
      {
        "skill": "Causation",
        "text": "Explain how migration changed the lives of women in ONE home society, Sicily or Taishan. Start with who left.",
        "placeholder": "Most of the people who left ___ were ___, so women in ___ ___. For example..."
      },
      {
        "skill": "Causation",
        "text": "Choose ONE ethnic enclave from the reading. Explain one need it met for newcomers, and one part of their culture it carried into the new place.",
        "placeholder": "In ___, newcomers needed ___, so they built ___. It carried ___..."
      },
      {
        "skill": "Making Connections",
        "text": "Explain how the Chinese Exclusion Act relates to the Gold Mountain wives of Taishan. What did the law change, and why did that change life for women at home?",
        "placeholder": "The Chinese Exclusion Act ___, so ___. That meant women in Taishan ___..."
      }
    ]
  },
  "6.8": {
    "titleHtml": "Which Change <em>Mattered Most?</em>",
    "supportHeadings": {
      "before": "The Story to Hold Onto",
      "target": "Question for Today"
    },
    "padQuestionNumbers": true,
    "checkBadge": "Check Your Thinking",
    "checkTitle": "Three Questions, Supported Answers Only",
    "deck": "Between 1750 and 1900 imperialism brought new rulers, a world economy built around the factories, pushback, and people on the move. Which mattered most? Measure each one with three yardsticks: how many people or places it reached, how long it lasted, and how deep it went. Then test your answer against the evidence that argues back.",
    "skillTags": [
      "Causation",
      "Argumentation"
    ],
    "support": {
      "beforeYouRead": "<strong>Build the board.</strong> On notebook paper, make a grid with four rows (<strong>New rulers</strong>, <strong>World economy</strong>, <strong>Pushback</strong>, <strong>People on the move</strong>) and three columns (<strong>How many? How long? How deep?</strong>). As you read, write one piece of evidence in each box you can fill. A box that stays thin tells you something too.",
      "readingTarget": "Of all the things imperialism changed between 1750 and 1900, which mattered most, and how would you prove it?"
    },
    "vocab": [
      "Relative Significance",
      "Yardstick",
      "Direct Rule",
      "Export Economy",
      "Standard of Living",
      "Resistance",
      "Indenture",
      "Ethnic Enclave",
      "Corroborate",
      "Qualify",
      "Modify"
    ],
    "sections": [
      {
        "label": "The Question",
        "heading": "Today You Are the Judge",
        "paragraphs": [
          "Topic 6.7 ended with a question: ideas, conquest, resistance, trade and migration, so which change mattered most? Today you are the judge. This reading has no new empire and no new war. You already have the evidence from Topics 6.1 to 6.7. The question is the College Board's: of all the things imperialism changed between 1750 and 1900, which mattered most? Historians call this the <span class=\"kt\">relative significance</span> of an effect: not only what it changed, but how much it mattered <strong>compared with the others</strong>.",
          "\"Mattered most\" needs a measure, the way \"tallest\" needs a ruler. A <span class=\"kt\">yardstick</span> is a measure you use to compare things fairly. This reading uses three: <strong>How many people or places did it reach? How long did it last? How deep did it go?</strong> \"How deep\" means how much it changed people's everyday lives, and who got to make the decisions.",
          "Here are four effects of imperialism, one for each of the unit's big ideas: <strong>new rulers</strong>, <strong>a world economy built around the factories</strong>, <strong>pushback</strong>, and <strong>people on the move</strong>. Measure each one as you read."
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "A list of effects is not an answer. The question says <strong>relative</strong>: which effects mattered <strong>more</strong>, which mattered <strong>less</strong>, and why. Every time you rank, name the yardstick you used."
        }
      },
      {
        "label": "Effect 1",
        "heading": "New Rulers",
        "paragraphs": [
          "As industrial countries grew, they made their old empires bigger and took new colonies (Topic 6.2). In 1870 European states held mostly trading posts on Africa's coasts, apart from French Algeria and Britain's Cape Colony and Natal in the south. By 1914 only Ethiopia and Liberia were independent. Japan took Taiwan in 1895, and the United States took the Philippines in 1898.",
          "<strong>How many?</strong> In British India around 1900, about a thousand British men at the top of the civil service, with Indian clerks and an army of mostly Indian soldiers, ruled about 230 million people directly. That is <span class=\"kt\">direct rule</span>: the colonial government itself made the laws and collected the taxes. Indian princes, under British oversight, ruled about 60 million more. Add Africa and Southeast Asia, and the people under new rulers numbered in the hundreds of millions.",
          "<strong>How deep?</strong> New rulers decided the laws, the taxes and the borders, and the people who lived there were not asked: no African state was invited to the Berlin Conference, where European powers set rules for claiming Africa. Where conquest came hardest, it went deepest. In King Leopold's Congo, agents forced villages to bring in rubber, with beatings, hostage-taking and killing.",
          "<strong>But not everywhere.</strong> China, the country with the most people in the world, kept its emperor. Argentina, independent since 1816, was no one's colony. New rulers reached hundreds of millions of people, but not the whole world."
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "The College Board says industrial states \"expanded <strong>existing</strong> overseas empires and established <strong>new</strong> colonies.\" Both happened: British India grew larger, and most of Africa was taken new. Notice the limit too: some places changed without a new flag. Hold that thought for the next effect."
        }
      },
      {
        "label": "Effect 2",
        "heading": "A World Economy Built Around the Factories",
        "paragraphs": [
          "Factories needed raw materials, and growing industrial cities needed food. Together they turned region after region into an <span class=\"kt\">export economy</span>: a place that grew, gathered or dug a few products to sell abroad (Topic 6.4). Britain's imports of West African palm oil rose from under 200 tons a year in the late 1790s to more than 30,000 tons a year by the early 1850s. Rubber exports from the Congo were worth about £6,000 in 1886 and over £1,100,000 in 1900. Egypt grew cotton, Peru dug guano, South Africa mined diamonds, and Argentina shipped beef. The pattern was simple: <strong>raw goods out, finished goods back</strong>.",
          "Whoever set the terms kept the advantage (Topic 6.5). India, once the world's great maker of cotton cloth, sent raw cotton to Britain and bought back British factory cloth. China kept its emperor but, after the Opium Wars, lost the power to set its own tariffs, the taxes on imports. British money built Argentina's docks and, by the early 1900s, owned most of its railways. Egypt borrowed heavily, could not pay, and in 1882 was occupied by Britain.",
          "The College Board says industrial capitalism raised the <span class=\"kt\">standard of living</span>, the comfort people could afford, \"for some.\" In the industrial countries, palm oil made soap and candles, and cotton cloth got cheap. Factories also kept improving how they made things, so goods such as cloth and soap became easier to find, cheaper, and came in more kinds. The words \"for some\" matter. The raw materials came from people in Egypt, the Niger Delta and the Congo, who mostly did not set the price.",
          "<strong>How many?</strong> The most <strong>places</strong> of any effect: it reached even lands that kept their own governments, like China and Argentina. How many <strong>people</strong>? Nobody counted, so be careful: \"the most places\" is a claim you can defend, and \"the most people\" is not. <strong>How deep?</strong> It changed what people grew and what they bought, and the steps that earned the most, making the goods, shipping them and lending the money, stayed in Europe and the United States. <strong>How long?</strong> The pattern lasted, but single booms did not: the richest guano islands were dug out by the 1870s, and Asian plantations ended the Amazon's rubber boom by the 1910s."
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "An effect can <strong>reach</strong> people without <strong>ruling</strong> them. That is why this effect can rank first by <strong>how many places</strong>, even though new rulers went deeper where they came."
        }
      },
      {
        "label": "Effect 3",
        "heading": "Pushback, and New States",
        "paragraphs": [
          "Empires pushed, and people pushed back (Topic 6.3). The College Board's Key Concept on \"revolution and rebellion\" begins with the revolutions of Unit 5, such as Haiti's, and in Unit 6 it also covers the movements and rebellions against empire. <span class=\"kt\">Resistance</span>, every way people pushed back against outside rule, was an effect of imperialism with results of its own.",
          "<strong>Some fought.</strong> The East India Company's rule angered many people in northern India, and in 1857 its Indian soldiers and many others rose against it. The rising failed, and it still changed who governed India: in 1858 Parliament ended the Company's rule, and the Crown took over the government of British India. At Adwa on 1 March 1896, the army of Emperor Menelik II defeated an Italian army, and Ethiopia stayed independent.",
          "<strong>Some built states</strong> at the edges of the empires, though not all of them in answer to empire. The Sokoto Caliphate in West Africa (from a holy war against the Hausa kings, begun in 1804) and the Zulu Kingdom in southern Africa grew mostly from causes of their own, before European rule reached them. The Cherokee Nation wrote its constitution in 1827 under pressure from settlers, and the Mahdist state in Sudan rose against Egyptian rule and lasted from 1885 to 1898. <strong>Some followed religious hope</strong>, and some of those movements broke the people who tried them, as the Xhosa Cattle-Killing did in 1856 and 1857. <strong>And some asked who had the right to rule.</strong> In December 1885, 72 delegates met in Bombay as the Indian National Congress, which in the next century would lead India's movement for independence.",
          "<strong>How many?</strong> Many places and many forms, but most armed resistance was defeated. <strong>How deep?</strong> The biggest responses built, kept, changed or broke states. <strong>How long?</strong> In 1914 Ethiopia was one of only two independent African states, and the question the Congress asked outlasted British rule in India."
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "Resistance that failed still changed something. Ask of each response: what did it <strong>build</strong>, <strong>keep</strong>, <strong>change</strong> or <strong>break</strong>?"
        }
      },
      {
        "label": "Effect 4",
        "heading": "People on the Move",
        "paragraphs": [
          "Steamships, railways and a world economy that wanted workers moved more people, farther, than ever before (Topic 6.6). A historian who added up long-distance migrations from 1846 to 1940 found three great streams of roughly fifty million journeys each: Europeans to the Americas; Indians and southern Chinese to Southeast Asia, the shores of the Indian Ocean and the South Pacific; and northern Chinese, Russians, Koreans and Japanese to Manchuria, Siberia and Central Asia. Those counts run to 1940, the two Asian streams grew most after 1900, and some people made the trip more than once.",
          "Many migrants chose to go. Many did not choose freely. More than a million Indians went overseas between 1834 and 1917 under <span class=\"kt\">indenture</span>, a contract that bound a worker to one employer for a set number of years in return for the voyage.",
          "Migration changed both ends of the journey (Topic 6.7). At home in Sicily and Taishan, women took on roles that men had held. Where migrants arrived, they built <span class=\"kt\">ethnic enclaves</span>, neighborhoods that carried their language, faith and food into a new place, from San Francisco to Singapore. And many receiving societies built walls of law, from the Chinese Exclusion Act in the United States (1882) to Australia's dictation test (1901).",
          "<strong>How many?</strong> Tens of millions of journeys by 1900, and more after. Fewer people moved than lived under new rulers, but one migration also changed the village a migrant left, and nobody counted everyone it touched. <strong>How deep?</strong> It changed families at both ends. <strong>How long?</strong> San Francisco's Chinatown is still there."
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "Migration was caused by the other effects as much as it caused change: the plantations and mines of the world economy needed workers. Keep that in mind for the next section."
        }
      },
      {
        "label": "Weigh It",
        "heading": "The Ranking Changes with the Yardstick",
        "paragraphs": [
          "Now put the four effects on the three yardsticks. By <strong>how many places</strong>, the world economy comes first: it reached lands that kept their own governments. (Which effect reached the most <strong>people</strong> is still an open question.) By <strong>how deep</strong>, new rulers come first where conquest came: people lost the right to make their own laws. By <strong>how long</strong>, it is close: the pattern of trade, the Congress's question and the enclaves all outlasted 1900.",
          "The effects were also tied together. Factories wanted raw materials and buyers. States and companies took land and set terms to get them. People pushed back. And plantations and mines that needed workers pulled millions of migrants, many of them indentured after slavery ended. So the world economy <strong>helped set off</strong> the other effects. That is one more reason to rank it high, but it is a reason you have to argue, not a fact you can look up."
        ],
        "callout": {
          "label": "AP Thinking, Causation",
          "html": "When one effect helped cause the others, that is evidence of its significance. Say it as a chain: \"Because ___, ___, which led to ___.\""
        }
      },
      {
        "label": "Make the Argument",
        "heading": "Let the Evidence Argue Back",
        "paragraphs": [
          "The College Board wants an argument, so test one. Here is a claim: <em>The most significant effect of imperialism was a new world economy built around the factories, because it reached the most places.</em> A historian tests a claim three ways.",
          "<span class=\"kt\">Corroborate</span>: find other evidence that agrees, from other places. The economy reached China and Argentina, which kept their own governments, and Egypt, the Niger Delta and the Congo, on another continent. The claim holds up across several regions.",
          "<span class=\"kt\">Qualify</span>: find the evidence that argues back, and limit the claim to fit it. Reaching a place is not the same as ruling it. Where conquest came, as in the Congo and India, new rulers went deeper: they decided the laws and the taxes, and in the Congo they forced the work. And the gains went only \"for some.\"",
          "<span class=\"kt\">Modify</span>: rewrite the claim so it fits all the evidence. Keep the yardstick, and build the limit into the claim: the economy reached the most places, but where it came with conquest, new rulers went deeper. The rewritten claim is longer, and it is <strong>stronger</strong>, because it says what the evidence says, including the part that argued back. Now it is your turn, with a different effect: new rulers, pushback, or people on the move.",
          "Other rankings can be defended. You could argue that new rulers mattered most, because they went deepest where they came; that migration did, because it changed both ends and is still visible today; or that pushback did, because the Congress's question led to independence. A ranking is defended by its yardstick and its evidence, not by being the one right answer. The empires were built in competition, and by 1914 that competition helped push the powers toward war. That is Unit 7."
        ],
        "callout": {
          "label": "AP Thinking, Argumentation",
          "html": "Use this sentence frame, adapted from the College Board's, then test it: <strong>While imperialism had many effects, including ___, the most significant was ___ because ___.</strong> Add one piece of evidence that argues back, and rewrite your sentence to fit it."
        }
      }
    ],
    "takeaway": "Between 1750 and 1900 imperialism had four big effects. New rulers governed hundreds of millions of people, from India to almost all of Africa. A world economy built around the factories reached even lands that kept their own governments, like China and Argentina, and raised the standard of living for some. Pushback built, kept, changed or broke states, from Adwa to the Indian National Congress. And tens of millions of journeys changed both ends of the migrants' route. Which mattered most depends on the yardstick: by how many places, the economy; by how deep, new rulers where conquest came. The effects were tied together, and a strong argument corroborates its claim, qualifies it with the evidence that argues back, and modifies it to fit. Weigh it, don't list it.",
    "questions": [
      {
        "skill": "Causation",
        "text": "Choose ONE of the four effects. Measure it with TWO of the three yardsticks (how many, how long, how deep), using one piece of evidence from the reading for each.",
        "placeholder": "The effect I chose is ___. By how ___, it ___, because ___. By how ___, it ___, because ___."
      },
      {
        "skill": "Causation",
        "text": "Explain how one effect of imperialism helped cause another. Use one example from the reading.",
        "placeholder": "Because ___, ___, which led to ___. For example..."
      },
      {
        "skill": "Argumentation",
        "text": "Choose new rulers, pushback, or people on the move (the reading argued the world economy for you). Finish the sentence: While imperialism had many effects, including ___, the most significant was ___ because ___. Then give one piece of evidence that argues back against your answer.",
        "placeholder": "While imperialism had many effects, including ___, the most significant was ___ because ___. One piece of evidence that argues back is ___."
      }
    ]
  },
  "9.4": {
    "deck": "How the world economy was rewritten after 1900, the turn to free markets, the new global division of labor, and the institutions and corporations that spread free-market rules while old patterns of inequality endured.",
    "skillTags": [
      "Continuity and Change",
      "Causation"
    ],
    "support": {
      "beforeYouRead": "As you read, track two forces at once. (1) <strong>Change</strong>, the turn to economic liberalization, the new geography that split knowledge economies from manufacturing zones, and the rise of global institutions and multinational corporations. (2) <strong>Continuity</strong>, the unequal, profit-driven structure of the world economy and the enduring power of the state. For every example, ask which force it illustrates, and whether it illustrates both at once.",
      "readingTarget": "By the end you should be able to explain the continuities and changes in the global economy from 1900 to the present; deploy specific evidence, Reagan, Thatcher, Deng Xiaoping, Pinochet, the shipping container, the WTO, NAFTA, ASEAN, and named multinationals, to prove a claim; and connect these developments to the ECN thematic focus that societies are shaped by how they produce, exchange, and consume."
    },
    "vocab": [
      "Economic Liberalization",
      "Free-Market Economics",
      "Privatization",
      "Deng Xiaoping",
      "Special Economic Zones",
      "Knowledge Economy",
      "Global Division of Labor",
      "Global Supply Chains",
      "Shipping Container",
      "Multinational Corporation",
      "WTO",
      "NAFTA",
      "ASEAN",
      "Structural Adjustment"
    ],
    "sections": [
      {
        "label": "Continuity and Change, KC-6.3.I.D",
        "heading": "A New Rulebook: The Turn to Free Markets",
        "paragraphs": [
          "For most of the twentieth century, governments across the political spectrum assumed the state should actively steer the economy, owning strategic industries, protecting home markets behind tariffs, and managing employment through public spending. The Great Depression and two world wars had made state planning look like common sense. In the late twentieth century that consensus cracked. In a trend <strong>accelerated by the end of the Cold War</strong>, many governments turned toward <span class=\"kt\">economic liberalization</span>: they cut regulation, sold off state-owned enterprises, welcomed foreign investment, and insisted that <span class=\"kt\">free-market economics</span> would allocate resources more efficiently than any planner could. The change was not merely technical, it reflected a new conviction that markets, not ministries, should decide what an economy produced and for whom.",
          "The shift found its loudest champions in the English-speaking world. In the United States, <span class=\"kt\">Ronald Reagan</span>, elected in 1980, cut income taxes, rolled back federal regulation, and signaled a harder line toward organized labor when he fired striking air-traffic controllers in 1981. In Britain, <span class=\"kt\">Margaret Thatcher</span> pursued sweeping <span class=\"kt\">privatization</span>, selling state-owned telephone, gas, water, and steel companies to private shareholders and defeating a year-long coal miners' strike in 1984–85. Both leaders preached that shrinking the state would free enterprise, reward risk-takers, and cure the stagnation and inflation of the 1970s. Their partnership made the vocabulary of deregulation and supply-side economics the dominant economic language of the West, and a model international lenders would soon press on the rest of the world.",
          "The most surprising convert was communist China. Under <span class=\"kt\">Deng Xiaoping</span>, who consolidated power in 1978, China dismantled collective farms, let peasants sell surplus crops, and opened coastal <span class=\"kt\">Special Economic Zones</span> such as Shenzhen, a fishing town that swelled into a skyscraper metropolis within a generation. Foreign firms were invited in to build factories and transfer technology, and private enterprise was allowed to flourish. Yet the Communist Party surrendered none of its political monopoly: the 1989 crackdown at Tiananmen Square showed that economic opening would not be matched by political opening. Deng called the formula <em>socialism with Chinese characteristics</em>. Its lesson reverberated worldwide, a one-party state could master the tools of the global market without loosening its grip on power at home.",
          "Chile drove the point home from the opposite direction. After seizing power in a 1973 coup, the military dictatorship of Augusto Pinochet handed economic policy to the \"Chicago Boys,\" Chilean economists trained in free-market theory, who slashed public spending, privatized industries, and threw the country open to trade, reforms imposed by a regime that jailed and killed its opponents. Placed side by side, Reagan's democracy, Thatcher's parliament, Deng's one-party state, and Pinochet's dictatorship reveal a striking pattern: <em>economic liberalization did not require, and did not necessarily produce, political liberalization.</em> The same economic direction traveled through four utterly different political systems. For historians, that variety is the point: it marks liberalization as a genuinely global wave, not the property of any single ideology."
        ],
        "callout": {
          "label": "AP Skill, Continuity and Change",
          "html": "The CED says liberalization was <strong>\"accelerated by the end of the Cold War.\"</strong> The exam rewards explaining the mechanism, not just naming the date: the collapse of the Soviet model discredited central planning and removed the strongest alternative to capitalism, so governments raced to adopt market policies. Grouping <strong>Reagan, Thatcher, Deng, and Pinochet</strong> in one argument is powerful because it shows the <em>same</em> economic change moving through <em>different</em> political systems, democratic, communist, and authoritarian alike."
        }
      },
      {
        "label": "Causation, KC-6.3.I.E",
        "heading": "A New Geography of Work",
        "paragraphs": [
          "While the rules were changing, so was the map of who did which work. A revolution in information and communications technology, communication satellites, undersea fiber-optic cables, the personal computer, and, by the 1990s, the internet, collapsed the cost of moving information across the planet. The humble <span class=\"kt\">shipping container</span>, standardized after the 1950s, did the same for physical goods, letting dockside cranes load a vessel in hours rather than days. Together these technologies made distance almost irrelevant to coordination. For the first time a single firm could design a product in one country, raise capital in a second, manufacture it in a third, and sell it in a fourth, running the whole operation in near-real time from a headquarters an ocean away.",
          "This produced a new division within the world economy. Some regions specialized in <span class=\"kt\">knowledge economies</span> built on research, design, software, finance, and branding, sectors that rewarded advanced education and paid high wages. Finland's Nokia transformed a paper-and-rubber conglomerate into a mobile-phone giant; Japan led in precision electronics; and California's Silicon Valley became shorthand for the information age itself. What these economies shared was that their most valuable work, writing code, engineering chips, managing global finance, was difficult to relocate and commanded a premium. Increasingly, the wealth generated by ideas and expertise concentrated in a handful of high-income hubs.",
          "At the same time, <strong>industrial production and manufacturing were increasingly situated in Asia and Latin America.</strong> Labor-intensive factory work migrated to lower-wage production zones: garment plants in Bangladesh and Vietnam, electronics assembly across coastal China, and Mexican <em>maquiladoras</em> lined up along the U.S. border. Governments courted these factories with tax breaks and export-processing zones, and workers, often young women leaving the countryside, gained wages and a foothold in the cash economy. But the bargain was harsh: long hours, low pay, weak unions, and dangerous conditions. The <span class=\"kt\">Rana Plaza</span> garment-factory collapse in Bangladesh in 2013, which killed more than 1,100 workers, exposed to the world the human cost stitched into cheap clothing, and the thin leverage of the people who made it.",
          "The result was a <span class=\"kt\">global division of labor</span> knit together by <span class=\"kt\">global supply chains</span>. A single smartphone might combine minerals from Central Africa, chips from Taiwan, a screen from South Korea, and final assembly in China before shipping to a consumer in Europe. This geography was genuinely new in its speed and complexity. Yet its underlying shape, high-value design and profit accumulating in wealthy regions while low-wage extraction and assembly clustered in poorer ones, echoed the core-and-periphery patterns that reached back to the age of empire. The technology was revolutionary; the distribution of who benefited most looked unsettlingly familiar."
        ],
        "callout": {
          "label": "AP Skill, Causation",
          "html": "The CED states that <strong>\"industrial production and manufacturing were increasingly situated in Asia and Latin America.\"</strong> A strong answer explains <em>why</em>, not just <em>that</em>: information technology made it possible to coordinate production across oceans, and large wage differences made it profitable to do so. Technology is the enabling cause; cost is the driving cause. Name both, and reach for complexity by weighing the trade-off workers accepted: new income against low pay and real danger."
        }
      },
      {
        "label": "Continuity and Change, KC-6.3.II.B",
        "heading": "New Rules, Old Patterns",
        "paragraphs": [
          "As free-market ideas spread, new institutions arose to write and enforce them on a global scale. The <span class=\"kt\">World Trade Organization</span> (WTO), founded in 1995 to succeed the older GATT, set common rules for trade and created a forum to settle disputes between nations. Regional agreements multiplied the pattern: <span class=\"kt\">NAFTA</span> knit together the economies of Canada, Mexico, and the United States in 1994, while <span class=\"kt\">ASEAN</span> deepened economic cooperation across Southeast Asia. These bodies lowered barriers and expanded trade dramatically, but they also exposed communities to sudden foreign competition and handed distant negotiators real power over local livelihoods, fueling sharp debate about who actually wrote the rules of globalization.",
          "Alongside these institutions rose the <span class=\"kt\">multinational corporation</span> as a central actor in world affairs. Firms such as the Swiss food giant Nestlé, the Japanese automaker Nissan, and India's Mahindra and Mahindra ran production and sold goods across dozens of countries at once, organizing supply chains that no single government fully controlled. The largest multinationals commanded annual revenues greater than the entire economies of many of the nations that hosted their factories. That scale gave private corporations genuine leverage over public policy, the ability to bargain over taxes, shape labor rules, and threaten to relocate if a government's demands grew inconvenient.",
          "Yet the state did not disappear, as some enthusiasts of globalization had predicted. Governments still controlled currencies, wrote labor and environmental law, levied tariffs, and policed investment. When heavily indebted nations sought emergency loans, lenders such as the International Monetary Fund attached strict conditions, <span class=\"kt\">structural adjustment</span> programs that demanded currency devaluation, subsidy cuts, and privatization in exchange for credit. Far from erasing government, globalization often turned the state into the arena where citizens, corporations, and foreign lenders fought over who would gain from integration and who would shoulder its risks. Power was redistributed, not dissolved.",
          "This is where the topic's central tension lives. The <em>machinery</em> of the world economy changed dramatically after 1900, new technologies, new institutions, and a wholly new geography of work. But the <em>deep pattern</em> displayed a stubborn <span class=\"kt\">continuity</span>: the global economy remained profoundly unequal and driven by the pursuit of profit, with wealth concentrating in some regions while economic risk fell hardest on workers and poorer nations. The strongest AP argument refuses to pick just one story. It weighs the genuine transformations against that durable continuity, recognizing that a smartphone assembled by a low-wage worker for a distant corporation is, at once, something brand-new and something very old."
        ],
        "callout": {
          "label": "AP Skill, Argumentation",
          "html": "The learning objective asks you to explain <strong>continuity AND change</strong> in the global economy from 1900 to the present. A top-scoring response names a specific change, the WTO setting global trade rules where none existed, <em>and</em> a specific continuity, unequal exchange inherited from the imperial era, and explains how both are true at the same time. Holding both in a single argument, rather than listing one and forgetting the other, is the mark of the complexity the exam rewards."
        }
      }
    ],
    "takeaway": "Topic 9.4 is one argument in three moves. First, the rulebook changed: after the Cold War, Reagan, Thatcher, Deng Xiaoping, and Pinochet drove free-market liberalization across four very different political systems. Second, the map of work changed: information technology and the shipping container split the globe into high-wage knowledge economies and low-wage manufacturing zones. Third, the rules went global, the WTO, NAFTA, ASEAN, and multinational corporations, even as states kept real power and the old pattern of unequal exchange survived. Change in the machinery; continuity in who wins. That is Economic Systems, from 1900 to today.",
    "questions": [
      {
        "skill": "Evidence Usage",
        "text": "Choose ONE leader, Reagan, Thatcher, Deng Xiaoping, or Pinochet, and describe the specific free-market policies they pursued. What does your example reveal about the claim that economic liberalization could take hold under very different political systems?"
      },
      {
        "skill": "Causation",
        "text": "Explain how the revolution in information and communications technology reshaped the global division of labor after 1970. Why did knowledge-intensive work and labor-intensive manufacturing end up concentrated in different regions of the world?"
      },
      {
        "skill": "Argumentation",
        "text": "Make a defensible claim about what changed AND what stayed the same in the global economy from 1900 to the present. Then identify one piece of evidence that complicates or qualifies your argument."
      }
    ]
  },
  "9.5": {
    "deck": "How activists after 1900 turned a new language of universal rights into pressure on states, opening doors of education, politics, and law, while inherited categories of race, class, gender, and global inequality proved stubbornly durable.",
    "skillTags": [
      "Continuity and Change",
      "Causation",
      "Argumentation"
    ],
    "support": {
      "beforeYouRead": "As you read, track three kinds of reform and their limits. (1) <strong>New rights-based language</strong>, the vocabulary activists used to attack old assumptions about race, class, gender, and religion. (2) <strong>Expanding access</strong>, how education, political participation, and professional roles became more inclusive, and where they did not. (3) <strong>Protest against global inequality</strong>, movements that linked local harm to worldwide systems. For every case, ask what was challenged and what survived unchanged.",
      "readingTarget": "By the end you should be able to explain how social categories, roles, and practices were both maintained and challenged after 1900; use specific evidence, the Universal Declaration of Human Rights, Negritude, liberation theology, global feminism, the end of apartheid, caste reservation, and the Green Belt Movement, to support a claim; and connect these developments to the SIO thematic focus, which holds that how a society groups its members and governs their interactions shapes its political, economic, and cultural institutions."
    },
    "vocab": [
      "Universal Declaration of Human Rights",
      "Rights-Based Discourse",
      "Negritude",
      "Liberation Theology",
      "Global Feminism",
      "CEDAW",
      "Women's Suffrage",
      "Female Literacy",
      "Voting Rights Act",
      "Apartheid",
      "Caste Reservation",
      "Green Belt Movement",
      "Greenpeace",
      "Fair Trade"
    ],
    "sections": [
      {
        "label": "Continuity and Change, KC-6.3.III.i",
        "heading": "Rights Become a Global Language",
        "paragraphs": [
          "In December 1948, in the shadow of the Second World War and the Holocaust, the newly formed United Nations adopted the <span class=\"kt\">Universal Declaration of Human Rights</span>. Drafted by a committee chaired by Eleanor Roosevelt, it proclaimed that all people are \"born free and equal in dignity and rights\" and entitled to those rights \"without distinction of any kind\", race, sex, religion, or class. That claim was radical. For centuries, most societies had organized themselves around the opposite assumption: that people belonged to fixed and unequal categories. The Declaration did not overturn those hierarchies by itself, but it planted a <strong>rights-based discourse</strong> that activists everywhere could pick up and turn against their own governments.",
          "The power of the Declaration lay in what it made sayable. A colonized subject, a disenfranchised woman, or a member of a persecuted minority could now frame a local grievance in a language the wider world claimed to accept. Yet the document carried a built-in limit that students must grasp: a declaration does not enforce itself. It named rights without creating any court or army to guarantee them. This gap, between rights proclaimed and rights delivered, became the central drama of the century. Activists used the Declaration less as a finished achievement than as a lever, a moral standard against which they could measure, and shame, states that fell short of their own stated ideals.",
          "Rights language also fused with older cultural and religious identities to sharpen its edge. The <span class=\"kt\">Negritude</span> movement, launched in 1930s Paris by writers such as Aimé Césaire of Martinique and Léopold Sédar Senghor of Senegal, rejected the colonial insistence that African culture was inferior and instead affirmed Black identity as a source of pride and political claim. Senghor would go on to become the first president of independent Senegal, carrying that cultural pride into the politics of decolonization. Decades later in Latin America, <span class=\"kt\">liberation theology</span>, articulated by the Peruvian priest Gustavo Gutiérrez in his 1971 book of that name, read Christianity as a demand for a \"preferential option for the poor,\" turning the Catholic Church, in some regions, into a defender of the landless and oppressed rather than of established elites. Figures such as Archbishop Óscar Romero of El Salvador, assassinated in 1980 for denouncing state violence, showed how dangerous that reinterpretation of religion could be.",
          "Meanwhile <span class=\"kt\">global feminism</span> carried rights language into the most intimate corners of social organization. Feminists across many societies challenged legal and customary restrictions on women's education, work, property, political voice, and control over their own bodies. The United Nations declared a Decade for Women beginning in 1975, adopted the convention known as <span class=\"kt\">CEDAW</span> in 1979, often called an international bill of rights for women, and hosted a landmark world conference in Beijing in 1995, where delegates from across the globe insisted that \"women's rights are human rights.\" What made this movement genuinely global was that activists in very different societies could invoke the same standard while adapting it to their own legal and cultural battles. Taken together, Negritude, liberation theology, and global feminism show a single pattern: <em>the abstract vocabulary of universal rights was translated into distinct struggles</em>, each aimed at an old assumption about who counted as fully human and fully equal."
        ],
        "callout": {
          "label": "AP Skill, Continuity and Change",
          "html": "The CED states that <strong>rights-based discourses \"challenged old assumptions about race, class, gender, and religion.\"</strong> On the exam, do not simply list movements, show the assumption each one attacked. Negritude challenged racial hierarchy, feminism challenged gender roles, liberation theology reread religion as a claim for the poor. Naming the <em>specific</em> assumption a movement targeted is what turns a description into an analysis of change over time."
        }
      },
      {
        "label": "Causation, KC-6.3.III.ii",
        "heading": "Doors Open, But the Road Stays Rough",
        "paragraphs": [
          "The most visible result of a century of reform was a genuine widening of access to public life. Political participation expanded first: New Zealand had granted <span class=\"kt\">women's suffrage</span> as early as 1893, the United States followed with the Nineteenth Amendment in 1920, and across the twentieth century women in most states won the vote and, eventually, the right to hold office. This was a real change in the norms governing who could belong to the political community. Where women had once been defined as dependents represented by men, they increasingly stood as citizens in their own right, a shift that slowly reshaped legislatures, courts, and the assumptions behind them.",
          "Access to knowledge widened alongside access to the ballot. Rising <span class=\"kt\">female literacy</span> and expanding university enrollment opened professional roles, in medicine, law, science, and government, that had once been closed to women and to the poor. Yet the pattern was uneven, and that unevenness is itself the point. In many regions girls' literacy still lagged behind boys', the highest professional ranks remained disproportionately male, and access often tracked wealth: families with money could seize new opportunities that families without it could not. A woman might now earn a university degree and still find the top of her profession blocked by hiring practices, unequal pay, and the assumption that public leadership was a man's domain. Formal inclusion, in other words, expanded faster than lived equality, a distinction the exam expects you to hold firmly in view.",
          "Law also moved against entrenched racial hierarchy, though social practice trailed behind. In the United States, landmark civil-rights legislation, the Civil Rights Act of 1964 and the <span class=\"kt\">Voting Rights Act</span> of 1965, dismantled the legal architecture of segregation and Black disenfranchisement, yet economic inequality and everyday discrimination persisted long after the statutes passed. In South Africa, the system of <span class=\"kt\">apartheid</span> that had organized society by race since 1948 finally collapsed with Nelson Mandela's release in 1990 and the first fully democratic elections in 1994. Mandela, imprisoned for twenty-seven years, became the country's first democratically elected president. Formal racial rule ended; the deep gap in wealth, land, and opportunity that decades of segregation had created did not vanish with it.",
          "India offers a striking case of the state itself engineering inclusion. Under a constitution shaped by the Dalit leader B. R. Ambedkar, India adopted <span class=\"kt\">caste reservation</span>, reserving seats in legislatures, government jobs, and universities for groups historically excluded by the caste order, and later extended these quotas to additional disadvantaged castes. Reservation used public policy deliberately to widen access for the oppressed. Across all these cases the lesson is consistent and testable: <em>reform frequently changed the law faster than it changed social practice.</em> Because inclusion on paper outran equality in life, continuity and change coexisted, which is exactly why continuity must be part of the historical explanation, not treated as its failure."
        ],
        "callout": {
          "label": "AP Skill, Causation",
          "html": "The CED says that <strong>\"access to education and participation in new political and professional roles became more inclusive in terms of race, class, gender, and religion.\"</strong> A strong causal answer explains <em>why</em> legal inclusion did not automatically produce equality: statutes can be changed by a vote, but inherited wealth, custom, prejudice, and institutional practice change slowly. Distinguish the cause of formal change from the causes of persistent inequality, naming both is what earns the point."
        }
      },
      {
        "label": "Argumentation, KC-6.3.II.C",
        "heading": "When Reform Confronts the Global System",
        "paragraphs": [
          "Reform after 1900 was not only about who could vote or attend school; it was also about who paid the costs of a tightly integrated world economy. As trade, industry, and consumption knit the globe together, the environmental and economic damage they produced fell unevenly, often heaviest on the poor, on colonized and formerly colonized peoples, and on regions far from where the profits were counted. A wave of movements arose to protest exactly this <strong>inequality of the environmental and economic consequences of global integration</strong>, and their signature move was to connect a local harm to the worldwide system that produced it. Where earlier reformers had fought discrimination within a nation, these campaigns increasingly organized across borders, because the systems they opposed, trade, industry, resource extraction, were themselves global.",
          "<span class=\"kt\">Greenpeace</span>, founded in 1971 in Vancouver, pioneered the transnational environmental campaign. It sailed into nuclear test zones, confronted whaling fleets on the open ocean, and used dramatic, media-ready protest to make distant environmental harm visible to publics that would never otherwise see it. When French agents sank its flagship, the Rainbow Warrior, in Auckland harbor in 1985, the incident only confirmed the group's argument that powerful states and industries would go to great lengths to protect the profits behind environmental destruction. Greenpeace showed that a private movement could operate across borders to pressure governments and corporations that answered to no single electorate, building a global constituency for the environment where none had existed before.",
          "In Kenya, <span class=\"kt\">Wangari Maathai</span> tied environmental repair directly to social justice. The <span class=\"kt\">Green Belt Movement</span> she founded in 1977 paid rural women to plant trees, restoring degraded land while giving them income and standing in their communities. Maathai's work steadily broadened into a challenge to the ruling regime's seizure of public land for the benefit of political elites, linking ecology, women's economic roles, and democratic accountability in a single struggle. Her arrests and confrontations over sites like Nairobi's Uhuru Park dramatized how environmental questions were really questions about power. In 2004 she became the first African woman to win the Nobel Peace Prize.",
          "Economic reformers pressed the same logic onto trade itself. The <span class=\"kt\">fair trade</span> movement, organized internationally through bodies such as the World Fair Trade Organization, argued that farmers and artisans in poorer countries received far too small a share of the value of coffee, cocoa, and other commodities they produced. By guaranteeing better prices and standards, fair trade tried to rewrite the rules of exchange in favor of producers rather than distant buyers. Across Greenpeace, the Green Belt Movement, and fair trade, one argument recurs, and it ties the whole topic to the SIO theme: <em>the way a global society organizes production and distributes power shapes who benefits and who bears the harm</em>, and reform movements insisted those arrangements could be challenged and remade."
        ],
        "callout": {
          "label": "AP Skill, Argumentation",
          "html": "The CED states that <strong>\"movements throughout the world protested the inequality of the environmental and economic consequences of global integration.\"</strong> A top-scoring argument does more than name a movement, it explains the <em>connection</em> the movement drew between a local harm and the global system, as Maathai linked tree planting to land power and democracy. To show complexity, pair a genuine challenge with a persisting continuity: reformers reshaped the debate, yet global inequality endured."
        }
      }
    ],
    "takeaway": "Topic 9.5 is one argument in three acts. First, activists forged a new language: the Universal Declaration of Human Rights, Negritude, liberation theology, and global feminism turned universal rights into weapons against old assumptions about race, class, gender, and religion. Second, doors opened, suffrage, rising female literacy, U.S. civil-rights law, the end of apartheid, and caste reservation widened access, yet inclusion on paper outran equality in life. Third, movements like Greenpeace, the Green Belt Movement, and fair trade attacked the uneven costs of global integration. Categories were challenged everywhere; many were also maintained. How a society groups its members and governs their interactions still shaped its institutions, the heart of Social Interactions and Organization.",
    "questions": [
      {
        "skill": "Evidence Usage",
        "text": "Choose ONE rights-based discourse, the Universal Declaration of Human Rights, Negritude, liberation theology, or global feminism, and describe specifically how it challenged an old assumption about race, class, gender, or religion. What does your example reveal about how activists used the language of universal rights?"
      },
      {
        "skill": "Causation",
        "text": "The Civil Rights Act of 1964, the end of apartheid, and caste reservation all changed the law, yet inequality persisted afterward in each case. Explain why formal or legal inclusion did not automatically produce lived equality. What causes made social practice change more slowly than the law?"
      },
      {
        "skill": "Argumentation",
        "text": "Make a defensible claim about how social categories, roles, and practices were BOTH challenged AND maintained in the world after 1900. Support it with specific evidence from the reading, then identify one example that complicates or qualifies your argument."
      }
    ]
  },
  "9.6": {
    "deck": "How new media, global spectacles, and worldwide brands after 1900 spread culture across borders, producing not one identical world culture, but a web of shared forms that audiences everywhere made their own.",
    "skillTags": [
      "Causation",
      "Comparison",
      "Continuity and Change"
    ],
    "support": {
      "beforeYouRead": "As you read, track three things. (1) <strong>Technology</strong>, the media and platforms (radio, film, satellite, the internet) that made culture move faster and farther. (2) <strong>Circulation</strong>, the artists, institutions, and corporations that carried cultural forms across borders. (3) <strong>Reinterpretation</strong>, the ways audiences translated global forms through their own language, religion, class, and national memory. For every example, ask: is this evidence of a single global culture, or of many connected cultures?",
      "readingTarget": "By the end you should be able to explain how and why globalization changed culture over time; use specific evidence, reggae, Bollywood, the BBC, the World Cup, the Olympics, social media, Coca-Cola, Toyota, and Alibaba, to prove a claim; and connect these developments to the CDI thematic focus that ideas and beliefs shape how groups see themselves, and that interactions among societies carry cultural consequences."
    },
    "vocab": [
      "Globalization",
      "Reggae",
      "Bob Marley",
      "Rastafari",
      "Bollywood",
      "BBC",
      "Satellite Television",
      "World Cup",
      "Olympic Games",
      "Social Media",
      "Cultural Hybridity",
      "Coca-Cola",
      "Toyota",
      "Alibaba"
    ],
    "sections": [
      {
        "label": "Causation, KC-6.3.IV.i",
        "heading": "Signals Across Borders",
        "paragraphs": [
          "For most of human history, culture traveled only as fast as the fastest ship or the slowest caravan. A song, a story, or a style could take years to cross an ocean, and often never made the trip at all. The twentieth century shattered that limit. Radio, film, sound recordings, television, communication satellites, and finally the internet collapsed the cost and the time of moving culture across the planet, turning what had been a trickle into a flood. The <strong>political and social changes of the twentieth century led to changes in the arts</strong>, decolonization, mass migration, civil-rights struggles, and the Cold War all gave artists new subjects and new audiences. In the second half of the century <span class=\"kt\">globalization</span> pushed popular and consumer culture onto a genuinely worldwide stage. Technology did not create the ideas people wanted to share, but it made sharing them across borders cheap, fast, and constant, and that acceleration is the engine behind everything else in this topic.",
          "Consider <span class=\"kt\">reggae</span>. It emerged in Jamaica in the late 1960s, growing out of the earlier ska and rocksteady styles and carrying the island's history of slavery, poverty, and racial injustice in its lyrics. Through the <span class=\"kt\">Rastafari</span> movement, a religion born in Jamaica in the 1930s, it fused music with faith and political protest, giving voice to the descendants of enslaved Africans in a former British colony. Then it went global: records, radio play, the migration of Caribbean people to Britain and North America, and relentless touring carried it far beyond the island. <span class=\"kt\">Bob Marley</span>, who died in 1981, became its most famous voice, and songs like \"Get Up, Stand Up\" and \"Redemption Song\" turned a specifically Jamaican sound into an international language of resistance. Anti-apartheid activists in South Africa, Indigenous rights movements, and disaffected youth across Europe all adopted it, listeners heard their own struggles inside music born from someone else's history.",
          "Film followed the same path. <span class=\"kt\">Bollywood</span>, the Hindi-language film industry centered in Mumbai, grew into the most prolific film industry on earth, releasing more titles each year than Hollywood and selling billions of tickets. Its signature blend of melodrama, spectacle, and elaborate song-and-dance numbers reached far beyond India, serving huge diaspora audiences in the Persian Gulf, Britain, East Africa, and Southeast Asia who used the films to stay connected to a homeland many had left behind. Its style influenced filmmakers well outside South Asia, and its stars became celebrities in countries where Hindi was not spoken. A cultural form rooted in one national tradition became a shared reference point for millions of viewers who had never set foot in India, proof that the flow of global culture was never a simple one-way current running out of the United States.",
          "Behind these flows stood powerful broadcasting institutions. The <span class=\"kt\">BBC</span>, founded in 1922, circulated news and entertainment across Britain's former imperial networks and, through its overseas service, to listeners on every continent, often becoming the most trusted source of information in places where local media were censored. Institutions like it did not merely transmit signals; they made editorial choices about which voices reached global audiences and which did not, giving a handful of broadcasters, studios, and record labels enormous power to shape what the world saw and heard. The result was a media system in which a Jamaican rhythm, an Indian film, and a British news bulletin could all become part of daily life thousands of miles from where they were made, the first act in the making of a global culture, and a reminder that cultural globalization always had gatekeepers."
        ],
        "callout": {
          "label": "AP Skill, Causation",
          "html": "The CED states that in the twentieth century <strong>\"popular and consumer culture became more global.\"</strong> On the exam, explain the mechanism, not just the outcome: new media technologies, recordings, satellite broadcasting, the internet, collapsed the cost and time of moving culture, while migration and touring carried it in person. Technology is the <em>enabling</em> cause; human networks are the <em>carrying</em> cause. A strong causal answer names both, rather than simply asserting that culture \"spread.\""
        }
      },
      {
        "label": "Comparison, KC-6.3.IV.ii",
        "heading": "Shared Spectacles, Different Meanings",
        "paragraphs": [
          "If media let culture cross borders, global spectacles let the whole world watch the same thing at the same moment. International sport became the clearest example. The <span class=\"kt\">World Cup</span>, first held in Uruguay in 1930, and the modern <span class=\"kt\">Olympic Games</span>, revived by Pierre de Coubertin in Athens in 1896, grew from modest gatherings into planetary events. <span class=\"kt\">Satellite television</span> was the turning point: a single match or opening ceremony could now be watched simultaneously by billions of people in hundreds of languages. <strong>Arts, entertainment, and popular culture increasingly reflected the influence of a globalized society</strong>, and nothing reflected it more vividly than a stadium event carried live into living rooms on every continent.",
          "Yet these spectacles never erased national identity, they intensified it. Fans watched as members of a global audience and as citizens rooting for their own flag, and the events became stages for political meaning. The 1936 Berlin Olympics were a showcase for Nazi propaganda; at the 1968 Mexico City Games, American sprinters Tommie Smith and John Carlos raised gloved fists for civil rights; and the 1980 Moscow Games were hollowed out by a Western boycott. Global competition, in other words, ran on national feeling. The spectacle was shared, but the loyalties and grievances people brought to it were anything but uniform.",
          "The twenty-first century added a new layer with <span class=\"kt\">social media</span>. Earlier media let audiences receive culture; platforms that emerged in the 2000s let ordinary users produce and distribute it too. A fan in Lagos or Lima could now upload a clip, remix a song, or launch a trend that reached millions without ever passing through a studio, a network, or a record label. This was a genuine shift in who got to make global culture, and it fed the rise of styles, from Korean pop to viral dance crazes, that spread bottom-up rather than top-down. Yet corporations and states still shaped what spread: platform algorithms decided what was promoted, governments censored or blocked access, and the gap between those online and those offline created a new dividing line. Distribution widened dramatically, but it was never fully free or equal.",
          "The deepest lesson of these shared spectacles is that <em>participation did not make culture identical.</em> Viewers translated the same match, the same broadcast, and the same viral clip through their own language, religion, class, race, and national memory, giving common forms very different meanings. A World Cup final might be a source of postcolonial pride in one country and a commercial entertainment in another; a hit song could be a protest anthem in one place and a dance track in the next. What emerged was therefore not a single flattened world culture but <span class=\"kt\">cultural hybridity</span>, global forms constantly reworked, blended, and repurposed into local ones. This is why the fear of total cultural homogenization has proven too simple: everyone was watching together, but no two audiences were seeing quite the same thing."
        ],
        "callout": {
          "label": "AP Skill, Comparison",
          "html": "The CED says popular culture <strong>\"increasingly reflected the influence of a globalized society.\"</strong> The exam rewards comparison that holds two truths at once: a spectacle like the Olympics created a <em>shared</em> global audience <em>and</em> reinforced <em>distinct</em> national identities. Avoid the trap of arguing that globalization simply produced one homogeneous culture, the sophisticated move is to show similarity (everyone watching) and difference (everyone interpreting differently) in the same argument."
        }
      },
      {
        "label": "Continuity and Change, KC-6.3.IV.iii",
        "heading": "Culture for Sale",
        "paragraphs": [
          "Culture did not only travel as music, film, and sport, it traveled as products. In the second half of the twentieth century, <strong>consumer culture became globalized and transcended national borders</strong>, so that the same goods, logos, and shopping habits appeared in wildly different societies. <span class=\"kt\">Coca-Cola</span>, an American soft drink first sold in 1886, became one of the most recognized symbols on earth, so ubiquitous that critics coined the term \"Coca-colonization\" to describe the worry that American products were overwriting local ways of life. To buy and display certain brands was, increasingly, to take part in a shared global consumer identity.",
          "The Japanese automaker <span class=\"kt\">Toyota</span>, founded in 1937, shows the same pattern from a different direction. Through global production and marketing networks it sold cars on every continent, proving that the flow of consumer culture was never simply from West to rest, Japanese firms, and later Korean and Chinese ones, shaped global tastes just as powerfully. Multinational brands standardized their core identity worldwide while quietly adapting products, flavors, and advertising to local markets. That balance of a uniform global image and tailored local versions is exactly the convergence-plus-hybridity dynamic seen in music and film.",
          "The internet then rebuilt the marketplace itself. <span class=\"kt\">Alibaba</span>, founded in China in 1999 by Jack Ma, and eBay, launched in the United States in 1995, created online platforms where buyers and sellers separated by oceans could find one another and transact directly. Consumer exchange no longer required a physical store, a middleman, or even a shared country; a small manufacturer in one nation could reach households in dozens of others through a single website, and a shopper could buy goods made half a world away without leaving home. That Alibaba rose in China and rivaled American platforms is itself telling, the digital consumer economy was global from the start, not merely an export of the West. These platforms turned globalized consumption from something people watched into something they could do with a few clicks, accelerating the worldwide spread of shared products and symbols.",
          "But access was never evenly distributed. Global consumer culture multiplied the number of shared brands and images, yet who could actually participate remained shaped by income, infrastructure, and political control over the internet. A teenager in Seoul and a farmer in rural Malawi might both recognize the same logos, but only one could readily buy the products or log on to the platform selling them. This is the continuity beneath the change: the <em>tools</em> of consumption transformed completely, but the <em>inequality</em> of who could consume, and who mostly produced for others, echoed far older divisions in the world economy that stretched back to the age of empire. Globalized culture, in the end, connected the planet without making it equal, and that tension, between genuine connection and enduring hierarchy, sits at the heart of Cultural Developments and Interactions after 1900."
        ],
        "callout": {
          "label": "AP Skill, Argumentation",
          "html": "The learning objective asks you to explain <strong>how and why globalization changed culture over time.</strong> A top-scoring argument names a clear change, worldwide brands and online platforms like Coca-Cola, Toyota, and Alibaba creating a shared consumer culture, <em>and</em> a clear continuity, persistent inequality in who could actually participate. Use a specific case as evidence, then push further: explain <em>why</em> convergence and hybridity happened together. Holding change and continuity in one argument is the complexity the exam rewards."
        }
      }
    ],
    "takeaway": "Topic 9.6 is one argument in three acts. First, new media carried culture across borders: reggae, Bollywood, and the BBC turned local traditions into shared global forms. Second, global spectacles let the world watch together while seeing differently, the World Cup, the Olympics, and social media created simultaneous audiences whose loyalties and meanings stayed distinct. Third, culture went on sale: Coca-Cola, Toyota, Alibaba, and eBay spread shared products and symbols worldwide, even as access stayed shaped by wealth and power. The through-line is convergence and hybridity at once, a connected planet, not an identical one. That is Cultural Developments and Interactions after 1900.",
    "questions": [
      {
        "skill": "Evidence Usage",
        "text": "Choose ONE cultural form from the reading, reggae, Bollywood, the World Cup, or a global brand such as Coca-Cola. Describe its specific origins and how it spread, and use that example to prove the claim that a cultural form can be both deeply local and genuinely global at the same time."
      },
      {
        "skill": "Causation",
        "text": "Explain how developments in media and communication technology after 1900 caused popular and consumer culture to become more global. Identify both the technologies that made cultural circulation possible and the human networks, artists, corporations, migrants, that actually carried it across borders."
      },
      {
        "skill": "Argumentation",
        "text": "Make a defensible claim about whether globalization after 1900 produced a single world culture or many connected cultures. Support your claim with specific evidence from the reading, then identify one example, such as audience reinterpretation or unequal access, that complicates or qualifies your argument."
      }
    ]
  },
  "9.7": {
    "deck": "Why so many people fought back against globalization after 1900, not by walling themselves off, but by attacking specific institutions, joining unlikely coalitions, and building homegrown tools to defend local culture inside a connected world.",
    "skillTags": [
      "Causation",
      "Comparison",
      "Argumentation"
    ],
    "support": {
      "beforeYouRead": "As you read, sort every act of resistance into one of three buckets. (1) <strong>Economic critiques</strong>, anti-IMF and anti-World Bank campaigns that targeted debt, austerity, and their human and environmental costs. (2) <strong>Coalition protest</strong>, the Seattle WTO demonstrations, where labor, environmental, and global-justice groups joined forces without sharing identical goals. (3) <strong>Cultural and technological responses</strong>, homegrown platforms like Weibo and movements defending local values against a globalized culture. For each case, ask: what exactly is being resisted, and what alternative is being proposed?",
      "readingTarget": "By the end you should be able to explain the various responses to increasing globalization from 1900 to the present; use specific evidence, the IMF and World Bank, structural adjustment, the 1999 Seattle WTO protests, and China's Weibo, to prove that resistance took many forms; and connect these responses to the CDI thematic focus that ideas and beliefs shape how groups view themselves and their interactions with other societies."
    },
    "vocab": [
      "Globalization",
      "International Monetary Fund",
      "World Bank",
      "Structural Adjustment",
      "Austerity",
      "Conditionality",
      "World Trade Organization",
      "Battle of Seattle",
      "Global Justice Movement",
      "Direct Action",
      "Great Firewall",
      "Weibo",
      "Cultural Hybridity",
      "Localization"
    ],
    "sections": [
      {
        "label": "Causation, KC-6.3.IV.iv",
        "heading": "Not Against the World, But Against the Rules",
        "paragraphs": [
          "It is tempting to picture opponents of <span class=\"kt\">globalization</span> as people who simply wanted to shut the borders and turn back the clock. Most did not. The central insight of this topic is that <strong>responses to rising cultural and economic globalization took a variety of forms</strong>, and the loudest critics usually opposed <em>particular rules, institutions, or distributions of power</em>, not cross-border exchange itself. They wanted trade and finance to operate on different terms, terms that protected workers, farmers, ecosystems, and poor households rather than treating them as costs to be minimized. Many of these activists were themselves deeply international, coordinating across continents by phone, fax, and email. Resistance, in other words, was rarely a retreat into isolation. It was an argument about who globalization was supposed to serve, and about who got to write the rules that governed the flow of money, goods, and jobs across the planet.",
          "Much of that argument fixed on two institutions born at the 1944 Bretton Woods conference: the <span class=\"kt\">International Monetary Fund</span> and the <span class=\"kt\">World Bank</span>. Designed to stabilize the postwar economy, both grew into powerful shapers of policy in the developing world. When newly independent and debt-burdened nations fell into repeated financial crises in the 1980s and 1990s, these lenders offered emergency loans, but attached <span class=\"kt\">conditionality</span>. To qualify, governments had to accept <span class=\"kt\">structural adjustment</span> programs: cut public spending, devalue currencies, privatize state enterprises, remove tariffs, and open their markets to foreign competition and investment. Supporters called this necessary discipline that would restore growth and lure capital. Critics called it a system that let creditors in Washington rewrite the budgets of distant countries and shifted the pain of debt onto the people least responsible for creating it.",
          "The human costs made the critique concrete. <span class=\"kt\">Austerity</span> measures often meant slashing subsidies on food and fuel, freezing public-sector wages, laying off workers, and charging new fees for schooling and health care, burdens that landed hardest on the urban and rural poor. Anti-IMF activists pointed to episodes like Venezuela's 1989 Caracazo, when days of rioting erupted after an IMF-backed package suddenly raised transport and fuel prices; the government's crackdown left hundreds dead. Across Latin America, Africa, and Asia, so-called \"IMF riots\" became a recurring feature of the debt era, evidence that policies negotiated in boardrooms could ignite streets thousands of miles away. By the late 1990s, the transnational Jubilee 2000 campaign, backed by churches, unions, and celebrities, gathered millions of signatures demanding cancellation of the crushing debts owed by the world's poorest countries.",
          "The World Bank drew fire of a different kind. Its large development projects, dams, highways, mines, and power plants meant to modernize economies, sometimes displaced whole communities and flooded farmland and forest in the name of progress. India's Sardar Sarovar dam on the Narmada River became a global symbol of this conflict: the Narmada Bachao Andolan movement organized villagers, activists, and scholars who argued that development planned from distant offices erased local livelihoods, submerged sacred land, and ignored the people it claimed to help. Labor activists added their own charge, that global supply chains rewarded relocating factories to wherever wages were lowest and protections weakest, pitting workers in different countries against one another. Environmentalists warned that the same rules externalized ecological damage onto communities with the least power to refuse. What united these critics was not a hatred of trade but a shared demand that the rules answer to people, not only to markets."
        ],
        "callout": {
          "label": "AP Skill, Evidence Usage",
          "html": "The CED says responses to globalization included <strong>\"anti-IMF and anti-World Bank activism.\"</strong> On the exam, do not stop at naming the institutions, show what critics actually opposed. A strong answer explains that <strong>structural adjustment</strong> loans came with conditions like austerity and privatization, and cites a concrete effect (subsidy cuts, displacement from a World Bank project). Specific evidence earns the point; a vague reference to \"people who disliked globalization\" does not."
        }
      },
      {
        "label": "Comparison, KC-6.3.IV.iv",
        "heading": "Teamsters and Turtles: The Battle of Seattle",
        "paragraphs": [
          "In late November 1999, the <span class=\"kt\">World Trade Organization</span> convened its ministerial conference in Seattle to launch a new round of global trade negotiations. It never got the chance. Tens of thousands of demonstrators, by some estimates more than forty thousand, filled the streets, blockaded intersections, and shut the opening ceremonies down. Police responded with tear gas, pepper spray, and mass arrests; the mayor declared a state of emergency and imposed a downtown curfew; and the talks ultimately collapsed. The event became known as the <span class=\"kt\">Battle of Seattle</span>, and it announced to the world that a broad-based <span class=\"kt\">global justice movement</span> had arrived. For a public that had come to treat expanding trade as inevitable, the images from Seattle were a shock: globalization now had organized, visible, and disruptive opposition.",
          "What made Seattle remarkable was the sheer variety of people who marched together. Labor unions like the Teamsters, worried about manufacturing jobs lost to relocation abroad, joined environmentalists dressed as sea turtles, who protested a WTO ruling that struck down U.S. protections for endangered turtles caught in shrimp nets. The slogan \"Teamsters and Turtles, together at last\" captured the improbable alliance between blue-collar workers and green activists who had long distrusted each other. Human-rights campaigners, small-farmer networks, students, and anti-corporate activists added their voices. Many embraced <span class=\"kt\">direct action</span>, nonviolent blockades and lockdowns organized by networks like the Direct Action Network to physically halt the meeting rather than merely petition it, while others marched peacefully in permitted parades.",
          "Yet the coalition's unity was partly an illusion of the moment. Its members shared opposition to the WTO but often disagreed sharply about what should replace it. Some wanted enforceable labor and environmental standards written directly into trade rules; others, especially voices from the Global South, feared such standards were rich-world protectionism in disguise, a way to keep poorer nations' cheaper exports out of wealthy markets. Still others rejected the WTO's authority altogether rather than seeking to reform it. This tension mirrored the conference itself, where delegations from developing countries resisted an agenda they felt was dictated by the United States and Europe, a reminder that <em>resistance to globalization came from inside the negotiating room as well as from the streets outside it</em>, and that the divisions among reformers were real.",
          "There was also a deep irony at the heart of the protest. Activists condemned corporate-driven globalization, yet they organized through the very global media and communications networks that globalization had built. Cheap air travel brought demonstrators from around the world; email lists and websites coordinated the logistics; and television and the early internet carried images of Seattle around the planet within hours, turning a local demonstration into a worldwide event and inspiring later mobilizations from Washington to Genoa to Cancún. <strong>The media coverage made the protest itself part of the global information system activists criticized.</strong> Dependence on those tools did not weaken the movement so much as reveal how completely globalization now structured even the resistance to it, a paradox that would resurface everywhere people fought the connected world using the connected world's own instruments."
        ],
        "callout": {
          "label": "AP Skill, Causation",
          "html": "The CED treats the anti-globalization coalitions as groups that <strong>\"joined groups with distinct interests.\"</strong> The exam rewards explaining <em>why</em> such different groups converged and <em>why</em> they still disagreed. Say the mechanism: shared opposition to the WTO's power pulled labor, environmental, and justice groups together, while conflicting goals, protections versus market access, pulled them apart. Naming both the cause of unity and the cause of friction shows genuine analysis, not just narration."
        }
      },
      {
        "label": "Argumentation, KC-6.3.IV.iv",
        "heading": "The Great Firewall and the Homegrown Web",
        "paragraphs": [
          "Not all resistance took to the streets. As a globalized consumer culture spread through film, music, brands, fast food, and social media, many societies pushed back by defending or rebuilding their own. Governments promoted local content and language quotas, imposed censorship, and cultivated national platforms as alternatives to the American media and technology giants that dominated the global internet. China offers the clearest case. Behind what observers call the <span class=\"kt\">Great Firewall</span>, an elaborate system of filtering and blocking, the state shut out global services such as Google, Facebook, YouTube, and Twitter. This walling-off was partly about political control, but it also created space, and enormous commercial demand, for homegrown platforms to fill the gap left by the absent foreign brands.",
          "The result was a vast parallel digital ecosystem. <span class=\"kt\">Weibo</span>, a microblogging service launched by the company Sina in 2009, grew into one of China's dominant platforms, later joined by Tencent's messaging-and-payment app WeChat and the search engine Baidu. These were not simply copies of Western apps dropped into a new market. They operated in Chinese, answered to Chinese regulators, tailored their features to local habits, and kept both their users and their advertising revenue inside the national economy. In this sense Weibo represents a form of <span class=\"kt\">localization</span>: a locally developed response to a global technology that preserved language, culture, and state control while still connecting hundreds of millions of people to one another and, selectively, to the wider world.",
          "But the story is double-edged, and that is exactly what makes it a good argument rather than a slogan. The same platforms that expressed national independence also enabled dense state surveillance, commercial harvesting of personal data, and the swift censorship of dissent through keyword filtering and deleted posts. At the same time, Weibo occasionally opened room for genuine public criticism: after the 2011 Wenzhou high-speed rail collision, users flooded the platform with grief and outrage that embarrassed officials and forced a response. A tool built partly to resist foreign cultural and technological power thus became a contested arena of struggle within China itself, capable of both muffling and amplifying ordinary voices, sometimes in the same week.",
          "Cultural resistance elsewhere ran along similar lines. Religious and nationalist movements around the world sometimes framed global consumer culture, its advertising, its sexual openness, its worship of the market, as a threat to community values, faith, and moral tradition, calling for a return to local identity. Yet the response was rarely pure rejection. Far more often it produced <span class=\"kt\">cultural hybridity</span>, new blends of the global and the local, from regional pop music built on international styles, to global fast-food chains reengineering their menus for local tastes, to religious broadcasters using satellite television to spread traditional messages. <strong>States promoted local content, language, censorship, or national platforms in response to outside media power,</strong> and ordinary communities remixed global culture into something recognizably their own. Resistance, adaptation, and creativity, it turns out, were not opposites but different faces of the same global encounter."
        ],
        "callout": {
          "label": "AP Skill, Argumentation",
          "html": "The learning objective asks you to explain the <strong>various responses to increasing globalization.</strong> A top-scoring answer does not treat resistance as one thing. It classifies responses, economic critique (anti-IMF), coalition protest (Seattle), and cultural or technological <strong>localization</strong> (Weibo, the Great Firewall), and supports each with specific evidence. Adding complexity, such as noting that Weibo both resisted foreign platforms <em>and</em> enabled surveillance, is what pushes an argument from solid to excellent."
        }
      }
    ],
    "takeaway": "Topic 9.7 is one argument in three acts. First, critics attacked the rules: anti-IMF and anti-World Bank activists targeted debt, austerity, and structural adjustment, insisting the economy should serve people, not the reverse. Second, they built coalitions: at the 1999 Battle of Seattle, labor, environmental, and global-justice groups shut down the WTO together, even as they disagreed about what should replace it. Third, they defended and remade culture: behind China's Great Firewall, homegrown platforms like Weibo localized a global technology, while religious and nationalist movements answered global consumer culture with rejection and hybridity alike. Resistance was rarely isolation. It was a fight over whose values globalization would carry, the heart of Cultural Developments and Interactions.",
    "questions": [
      {
        "skill": "Evidence Usage",
        "text": "Using a specific example from the reading, explain what anti-IMF or anti-World Bank activists were actually opposing. How does your example show that resistance targeted particular rules and institutions rather than all global exchange?"
      },
      {
        "skill": "Causation",
        "text": "The 1999 Seattle WTO protests brought together groups with very different interests. Explain what caused labor unions, environmentalists, and global-justice activists to unite, and why those same groups also disagreed with one another."
      },
      {
        "skill": "Argumentation",
        "text": "Make a defensible claim about the variety of responses to globalization after 1900, drawing on at least two different types of resistance from the reading. Then identify one piece of evidence, such as Weibo's double-edged role, that complicates or qualifies your claim."
      }
    ]
  },
  "9.8": {
    "deck": "How and why states built a web of international institutions after 1945, the United Nations, its agencies, humanitarian NGOs, and global economic bodies, and why sovereignty survived even as cooperation deepened.",
    "skillTags": [
      "Causation",
      "Continuity and Change",
      "Governance"
    ],
    "support": {
      "beforeYouRead": "As you read, track two forces at once. (1) <strong>Cooperation</strong>, the new institutions states built to keep the peace and solve shared problems: the United Nations, its specialized agencies, humanitarian NGOs, and global economic bodies. (2) <strong>Sovereignty</strong>, the power states refused to surrender, expressed through the veto, reliance on member consent, and the absence of any world army. For every institution, ask which force it advances, and where the two collide.",
      "readingTarget": "By the end you should be able to explain how and why globalization changed interactions among states; use specific evidence, the failure of the League of Nations, the 1945 Charter, the Security Council veto, decolonization, the WHO, and humanitarian NGOs, to support a claim; and connect these developments to the GOV thematic focus that governments obtain, retain, and exercise power in different ways."
    },
    "vocab": [
      "United Nations",
      "League of Nations",
      "Collective Security",
      "UN Charter",
      "General Assembly",
      "Security Council",
      "Veto Power",
      "Permanent Members",
      "Sovereignty",
      "Peacekeeping",
      "Decolonization",
      "World Health Organization",
      "Nongovernmental Organizations",
      "Multinational Corporation"
    ],
    "sections": [
      {
        "label": "Causation, KC-6.3.II.A",
        "heading": "From the Ashes of Two Wars: Why States Built the UN",
        "paragraphs": [
          "The <span class=\"kt\">League of Nations</span>, created in 1920 after the First World War, was history's first attempt to prevent war through a permanent international body. Its architects believed in <span class=\"kt\">collective security</span>, the idea that aggression against one state was the concern of all, and that the combined weight of nations could deter any aggressor. But the League was crippled from the start. The United States, whose president Woodrow Wilson had championed the idea, never joined after the Senate refused to ratify the treaty. The League commanded no army, and its decisions required near-unanimity. When aggression came, it could do little: it failed to stop the Japanese seizure of Manchuria in 1931, the Italian invasion of Ethiopia in 1935, or German rearmament through the decade. By 1939 the League was effectively dead, and a second, even deadlier world war followed. That failure became the founding lesson of the institution that would replace it.",
          "As the Second World War drew to a close, the victorious Allies resolved not to repeat the League's mistakes. Delegates from fifty nations gathered at the 1945 <span class=\"kt\">San Francisco Conference</span> to draft a charter for a new organization. The <span class=\"kt\">United Nations</span> Charter was signed in June 1945 and took effect that October, binding fifty-one founding members. Its preamble announced a sweeping purpose: to <strong>save succeeding generations from the scourge of war</strong>, to reaffirm fundamental human rights, and to promote social progress through cooperation among states. Here was the CED's claim in the founders' own words, a new organization built with the <strong>stated goal of maintaining world peace and facilitating international cooperation</strong>.",
          "Yet the UN was never designed to be a world government. It had no power to tax, no standing army, and no authority to override a member's laws. It depended entirely on member states for money, personnel, and enforcement, a deliberate choice, because sovereign states would never have joined a body that could command them. <span class=\"kt\">Sovereignty</span>, the principle that each state is the final authority within its own borders, remained the bedrock of the system. This is the paradox students must grasp: an organization created to constrain the behavior of states was itself built and controlled by those same states. Its power would rest not on force but on persuasion, legitimacy, moral pressure, and the willingness of governments to cooperate voluntarily, a foundation strong enough to convene the world, but too weak to command it.",
          "The founders drew a subtler lesson as well. The League had failed partly because the most powerful states stood outside it or ignored it. To keep the great powers inside the new system, the UN's designers gave them permanent privileges, a bargain examined in the next section. The organization thus emerged from a specific historical moment: the wreckage of two world wars, the opening of the Cold War between the United States and the Soviet Union, and a hard-won conviction that repeated negotiation, however imperfect, was safer than the alternative. Context shaped every feature of its design."
        ],
        "callout": {
          "label": "AP Skill, Causation",
          "html": "The CED states that <strong>new international organizations, including the United Nations, formed with the stated goal of maintaining world peace and facilitating international cooperation</strong>. On the exam, explain the <em>cause</em>, not just the founding date: the League of Nations had failed and a second world war had killed tens of millions, so states built a stronger body. An answer that names the League's collapse as the driving cause earns more than one that simply reports the UN was created in 1945."
        }
      },
      {
        "label": "Continuity and Change, KC-6.3.II.A",
        "heading": "Equality in One Room, Power in Another",
        "paragraphs": [
          "The UN's structure carried a deep contradiction, a promise of equality bolted onto a hierarchy of power. In the <span class=\"kt\">General Assembly</span>, every member state holds a single vote, from the smallest Pacific island to the largest superpower. This principle of <em>sovereign equality</em> made the Assembly a genuine forum where any nation could be heard, set agendas, and confer legitimacy on ideas that governments alone would never advance. But that equality came with a catch. The Assembly's resolutions are recommendations, not binding law; it can debate, condemn, and pressure, yet it cannot compel a single government to act against its will. The framers had granted symbolic equality precisely because it cost the great powers nothing, the votes that truly bound states were reserved for a smaller, more selective chamber.",
          "Real enforcement power lived in the <span class=\"kt\">Security Council</span>, charged with the primary responsibility for international peace and security. Unlike the Assembly, the Council can issue binding resolutions, impose sanctions, and authorize the use of force. But it is not a body of equals. Five <span class=\"kt\">permanent members</span>, the United States, the Soviet Union (now Russia), the United Kingdom, France, and China, each hold a <span class=\"kt\">veto</span>, the power to block any substantive decision single-handedly. The remaining seats rotate among elected members who wield no such privilege. The veto froze the power realities of 1945 into the permanent architecture of the institution.",
          "During the Cold War, the veto turned the Council into a battleground. The United States and the Soviet Union repeatedly canceled each other's initiatives, and the Council was often paralyzed on the era's gravest crises. In one revealing case, the UN authorized the defense of South Korea in 1950 only because the Soviet delegate was boycotting the Council and could not cast a veto. The feature meant to keep great powers inside the system also handed each of them the ability to shield itself and its allies from collective action, a limit built into the institution by intention rather than by accident.",
          "The one feature that changed dramatically was membership. The UN began with fifty-one states; today it has roughly 193. That growth came from <span class=\"kt\">decolonization</span>, as dozens of Asian and African territories won independence in the decades after 1945, a body once dominated by a handful of Western and allied great powers became a nearly universal forum. Newly independent nations used the General Assembly to press anti-colonial and economic-justice agendas, to condemn apartheid in South Africa, and to give the <strong>Universal Declaration of Human Rights</strong> of 1948 lasting moral weight. The organization the great powers designed for themselves became, over time, a megaphone for the Global South. Here is the topic's core tension: the veto and the great-power hierarchy showed striking <em>continuity</em>, while the membership and its voice underwent profound <em>change</em>, proof that an institution's rules and its realities can drift apart."
        ],
        "callout": {
          "label": "AP Skill, Continuity and Change",
          "html": "The learning objective asks you to <strong>explain how and why globalization changed international interactions among states</strong>. A top answer holds continuity and change together: the Security Council <em>veto</em> preserved 1945's power hierarchy (continuity), while <em>decolonization</em> transformed the General Assembly into a near-universal forum (change). Naming a specific continuity and a specific change in the same argument is the complexity the exam rewards, do not settle for only one."
        }
      },
      {
        "label": "Comparison, KC-6.3.II.A",
        "heading": "Beyond Peacekeeping: Agencies, NGOs, and the Limits of Sovereignty",
        "paragraphs": [
          "The UN's most visible work is <span class=\"kt\">peacekeeping</span>. Beginning with the first armed force deployed during the Suez Crisis in 1956, lightly armed \"blue helmets\", soldiers loaned by member states and wearing the UN's colors rather than their own, have monitored ceasefires, separated combatants, and sometimes protected civilians. But peacekeeping exposes the institution's limits with unusual clarity. Missions require both Security Council authorization and the consent of the host state, and they depend on troops and funding that members choose whether to provide. A peacekeeping force can enter only where a government agrees to let it in, and it can accomplish only what its mandate and its budget allow. When those mandates outran their resources, as in several tragic operations of the 1990s, peacekeepers could not halt the violence they had been sent to witness, a failure that flowed directly from the sovereignty-first design of the whole system.",
          "Beyond soldiers, a web of specialized agencies made international cooperation routine. The <span class=\"kt\">World Health Organization</span> coordinated the campaign that eradicated smallpox by 1980, one of the great achievements in the history of medicine, and a disease that had killed hundreds of millions over the centuries. The UN High Commissioner for Refugees shelters people displaced by war; UNICEF works for children; the World Food Programme fights hunger across crises that no single state could manage alone. Each agency addresses a problem that spills across borders and answers to no one government. These bodies rarely make headlines, but they normalized the habit of states solving shared problems together, meeting year after year to negotiate standards, share data, and pool resources, the quiet, cumulative substance of <strong>facilitating international cooperation</strong> that the CED places at the heart of this topic.",
          "International cooperation was never confined to the UN alone. <span class=\"kt\">Nongovernmental organizations</span>, the International Committee of the Red Cross, Amnesty International, Doctors Without Borders, operate across borders to deliver aid and defend human rights independent of any single government, sometimes shaming the very states that host them. Powerful economic and political institutions took shape alongside them: the International Monetary Fund and World Bank managed global finance and development, the World Trade Organization set common trade rules and settled disputes, and regional bodies such as the European Union pooled sovereignty so deeply that members share a currency and open borders. Even <span class=\"kt\">multinational corporations</span>, some with revenues larger than entire national economies, became global actors that states had to reckon with. The map of world affairs, once drawn almost entirely between governments, now teemed with institutions that governments neither fully owned nor fully controlled.",
          "Together these institutions reveal what globalization did to relations among states. Denser trade, faster communication, and shared dangers made cooperation more necessary than ever, yet states still refused to surrender their <span class=\"kt\">sovereignty</span>. The UN commands no army of its own; the veto can still freeze the Security Council; agencies and peacekeepers act only where governments allow them. The result is a paradox that defines our era: a thickening network of global institutions layered over a world still organized into sovereign states, each guarding its own authority. That unresolved tension between cooperation and control is the essence of governance in a globalized world."
        ],
        "callout": {
          "label": "AP Skill, Comparison",
          "html": "The CED groups the UN with <strong>new international organizations that formed to facilitate international cooperation</strong>. A comparison prompt may ask you to weigh the UN against NGOs or multinational corporations. Note the distinction the exam wants: the UN is built <em>from states</em> and bound by their sovereignty, while NGOs and corporations operate across borders <em>independent</em> of any single government. Explaining that difference earns more than merely listing organizations side by side."
        }
      }
    ],
    "takeaway": "Topic 9.8 is one story in three acts. First, cause: the League of Nations had failed and two world wars had shattered the globe, so in 1945 states built the United Nations to keep the peace. Second, design: the General Assembly promised sovereign equality while the Security Council veto preserved great-power dominance, equality and hierarchy in one building. Third, the wider web: peacekeepers, agencies like the WHO, humanitarian NGOs, and economic bodies such as the IMF and WTO thickened cooperation, even as sovereignty endured. Globalization made states more connected but never less jealous of their own power. That is Governance in the world we live in today.",
    "questions": [
      {
        "skill": "Evidence Usage",
        "text": "Using specific evidence from the reading, the failure of the League of Nations, the 1945 UN Charter, or the founding purposes in its preamble, explain why states created the United Nations after the Second World War. What does your evidence reveal about what the founders wanted the organization to do?"
      },
      {
        "skill": "Causation",
        "text": "Explain how the Security Council veto both caused the paralysis of the Council during the Cold War and reflected the power realities of 1945. Why did the founders build this feature into the institution despite its obvious drawbacks?"
      },
      {
        "skill": "Argumentation",
        "text": "Make a defensible claim about how globalization changed interactions among states through international institutions. Then identify one piece of evidence, the veto, the persistence of sovereignty, or a peacekeeping failure, that complicates or qualifies your claim."
      }
    ]
  },
  "9.9": {
    "deck": "How to weigh a century of dazzling scientific and technological change against the stubborn continuities, state power, inequality, and cultural difference, that never fully gave way, and how to turn that tension into an argument about the extent of transformation since 1900.",
    "skillTags": [
      "Continuity and Change",
      "Argumentation"
    ],
    "support": {
      "beforeYouRead": "Read this synthesis reading with two questions in your hand at all times. (1) <strong>What changed?</strong> Track three threads of transformation, <strong>technology &amp; environment</strong> (communication, transport, energy), <strong>life &amp; population</strong> (agriculture, medicine, fertility), and <strong>culture, rights &amp; structures</strong> (identity, inclusion, consumer culture). (2) <strong>What endured?</strong> For every dazzling change, name the continuity that qualifies it, a border, a price, an unequal access, a persistent state. An extent argument lives in the space between those two questions.",
      "readingTarget": "By the end you should be able to <strong>explain the extent to which science and technology brought change from 1900 to the present</strong>; marshal specific evidence from across Unit 9, the internet, shipping containers, the Green Revolution, antibiotics, birth control, and global consumer culture, to prove a claim; define a criterion for significance before you rank effects; and connect the whole argument to the SYN synthesis focus of evaluating change, continuity, significance, and complexity."
    },
    "vocab": [
      "Shipping Containers",
      "Internet",
      "Cellular Communication",
      "Air Travel",
      "Petroleum",
      "Nuclear Energy",
      "Green Revolution",
      "Norman Borlaug",
      "Vaccines and Antibiotics",
      "Birth Control",
      "Digital Divide",
      "Consumer Culture",
      "Antimicrobial Resistance",
      "Extent of Change"
    ],
    "sections": [
      {
        "label": "Continuity and Change, KC-6.1.I.A",
        "heading": "The World Shrinks, But Not for Everyone",
        "paragraphs": [
          "The defining sensation of the century after 1900 was that distance was dissolving. The CED states that <strong>new communication and transportation modes reduced the problem of geographic distance</strong>, and the evidence is overwhelming. Radio broadcast a single voice to millions in the 1920s and 1930s; the telephone and then <span class=\"kt\">cellular communication</span> put conversation in the pocket; and the <span class=\"kt\">internet</span>, born as the U.S. military's ARPANET in 1969 and opened to the world after Tim Berners-Lee published the World Wide Web in 1991, made near-instant contact across continents ordinary. A message that once traveled by ship for weeks now crossed the planet in the time it takes to press send.",
          "Transportation compressed the map just as radically. <span class=\"kt\">Air travel</span>, accelerated by the jet age and the wide-body Boeing 747 after 1970, turned intercontinental journeys from weeks into hours, reorganizing labor migration, mass tourism, and the global reach of militaries that could now project force across oceans in a day. Even more quietly transformative was Malcom McLean's <span class=\"kt\">shipping containers</span>, first sailed on the Ideal X in 1956. Before the container, loading a ship meant armies of dockworkers hauling crates by hand; the standardized steel box let cranes move cargo in a fraction of the time and cost. That single innovation made it economical to manufacture goods on one side of the world and sell them on the other, knitting national economies into a single circulatory system of supply chains, the physical backbone of everything we now call globalization.",
          "Underneath the movement of people and information ran a revolution in energy. The CED notes that <strong>petroleum and nuclear energy technologies raised productivity and increased material production</strong>. Cheap <span class=\"kt\">petroleum</span> was the master resource of the twentieth century: it powered the cars, planes, and factories, fed the chemical fertilizers behind modern farming, and became the raw material for plastics and synthetics that filled everyday life. So central was oil that the 1973 OPEC embargo, launched by petroleum-exporting states, could throw the entire industrial world into recession overnight. <span class=\"kt\">Nuclear energy</span> promised near-limitless power from tiny amounts of fuel, and delivered new categories of danger, from the 1986 Chernobyl disaster to the 2011 Fukushima meltdown, alongside the long environmental bill of a fossil-fueled civilization now measured in a warming atmosphere. Energy technology raised output enormously, but it also bound human prosperity to escalating environmental risk.",
          "Yet distance collapsed <em>unevenly</em>, and this is where the continuity lives. The same decades that produced the internet also produced the <span class=\"kt\">digital divide</span>: billions of people gained connection while billions more lacked reliable electricity, affordable bandwidth, or the money to buy a device, so a technology in principle available everywhere remained in practice concentrated among the wealthy. Borders often hardened even as bandwidth widened. Passports, visas, tariffs, and checkpoints still decided who could physically move, and governments learned to police the new networks, states erected national firewalls and surveillance systems to filter and monitor the very internet that was supposed to be borderless. The lesson for the synthesis argument is sharp: technology dramatically shrank the world for the connected and the mobile, while leaving the underlying geography of power, infrastructure, and inequality remarkably intact."
        ],
        "callout": {
          "label": "AP Skill, Continuity and Change",
          "html": "The CED says technology <strong>\"reduced the problem of geographic distance.\"</strong> Note the careful word: <em>reduced</em>, not erased. A top answer pairs a genuine change, container shipping making global manufacturing cheap, with the continuity that qualifies it, borders, cost, and unequal infrastructure still controlling access. Holding both at once, rather than declaring the world simply \"borderless,\" is exactly the complexity the exam rewards."
        }
      },
      {
        "label": "Causation, KC-6.1.I.C",
        "heading": "Feeding, Curing, and Reshaping Humanity",
        "paragraphs": [
          "If the first thread reshaped space, the second reshaped life itself, and it may be the deepest change of the century. The CED states that <strong>the Green Revolution and commercial agriculture increased productivity and helped sustain a growing population</strong>. Beginning in Mexico and India in the mid-twentieth century, the agronomist <span class=\"kt\">Norman Borlaug</span> and the institutes behind the <span class=\"kt\">Green Revolution</span> bred high-yield, disease-resistant wheat and rice, such as the celebrated IR8 rice from the Philippines, that multiplied harvests. India, facing predictions of mass famine in the 1960s, instead approached self-sufficiency in grain, and the Green Revolution is credited with feeding perhaps a billion people who might otherwise have starved.",
          "Medicine transformed survival on the same scale. The CED notes that <strong>vaccines and antibiotics increased human survival and longevity</strong>. Alexander Fleming's 1928 discovery of penicillin, developed into a mass-produced treatment during World War II, made once-lethal bacterial infections routinely curable, and a whole family of antibiotics followed. Jonas Salk's polio vaccine (1955) tamed a disease that had paralyzed children by the thousands, and a coordinated global vaccination campaign let the World Health Organization declare smallpox, a killer for millennia, eradicated in 1980, the first disease ever deliberately wiped from the earth. Combined with better sanitation, these <span class=\"kt\">vaccines and antibiotics</span> slashed infant and childhood mortality, the single biggest driver of longer average lives. In many regions life expectancy climbed from the forties into the seventies within one lifetime, a change so vast it reshaped every calculation a family made about work, children, and old age.",
          "Technology even reached into the family. The CED observes that <strong>more effective birth control increased women's control over fertility and contributed to declining fertility rates in much of the world</strong>. The oral contraceptive pill, approved in the United States in 1960 and spreading across much of the world thereafter, let women separate sexuality from childbearing and time their pregnancies with a reliability no earlier method offered. Fertility rates fell sharply, average family sizes shrank, and, freed in part from continuous childbearing, women entered schools, professions, and public life in unprecedented numbers. The demographic consequences ran in two directions at once: rapid population growth as death rates fell, then, in the wealthiest societies, aging and even shrinking populations as birth rates dropped below replacement. That divergence between still-growing and now-graying societies is one of the defining human patterns of the twenty-first century, and it began in part with a pill.",
          "But each gain carried a shadow that qualifies any triumphant story. The Green Revolution deepened dependence on irrigation, chemical fertilizers, pesticides, and purchased commercial seed, draining water tables and squeezing out small farmers who could not afford the new inputs, so that higher yields sometimes came with heavier debt and environmental damage. Overuse of antibiotics, in clinics and in livestock alike, bred <span class=\"kt\">antimicrobial resistance</span>, so that old infections began outrunning the very drugs that had once beaten them, a reminder that a technological victory can decay over time. And access remained brutally unequal: effective HIV/AIDS treatments existed in wealthy countries for years before they reached the hardest-hit regions of sub-Saharan Africa, where the epidemic killed millions who could not obtain the drugs. The transformation of survival was real, foundational, and genuinely demographic, but it was also uneven, costly, and, in places, reversible."
        ],
        "callout": {
          "label": "AP Skill, Causation",
          "html": "The CED credits the Green Revolution and medicine with helping to <strong>\"sustain a growing population\"</strong> and <strong>\"increase human survival and longevity.\"</strong> A strong answer explains the mechanism, higher yields plus antibiotics and vaccines lowered death rates faster than birth rates fell, driving explosive population growth, rather than just listing inventions. Then name a consequence, such as antimicrobial resistance or unequal access, to show you can trace an effect to its second-order cost."
        }
      },
      {
        "label": "Argumentation, KC-6.3.III–IV",
        "heading": "Measuring the Revolution: What Actually Changed?",
        "paragraphs": [
          "The third thread is human self-understanding, rights, identity, and culture. The CED holds that <strong>rights-based discourse challenged old assumptions, while education and political and professional participation became more inclusive</strong>. The Universal Declaration of Human Rights (1948) established a global vocabulary of dignity that movements everywhere could invoke against their own governments. Decolonization dismantled European empires and multiplied sovereign nations across Asia and Africa; civil-rights and anti-apartheid struggles attacked legal racial hierarchy; feminist movements won the vote, property rights, and access to work; and later campaigns pressed for the rights of workers, indigenous peoples, and LGBTQ people. Mass education expanded on every continent, literacy climbed, and groups once shut out, women, colonized peoples, ethnic and religious minorities, moved into universities, professions, and legislatures. The <em>idea</em> of who counted as a full human being with claims on the state widened dramatically over the century.",
          "Culture, too, went global. The CED notes that <strong>arts, entertainment, popular culture, and consumer culture increasingly reflected a globalized society and crossed national borders</strong>. Hollywood and Bollywood films, televised events like the World Cup and the Olympics, and later K-pop and streaming platforms reached audiences on every continent, while brands like Coca-Cola and McDonald's turned <span class=\"kt\">consumer culture</span> into a shared global language of logos and tastes. Yet this was never simple homogenization. Local societies adapted, remixed, and sometimes fiercely resisted imported culture, dubbing and reworking foreign media, blending global styles with regional traditions, and mounting nationalist or religious backlashes against what they saw as cultural invasion. The result was a genuinely globalized cultural marketplace in which local and global identities negotiated with each other rather than one simply erasing the other.",
          "Against all this genuine change stands the continuity that any honest synthesis must weigh. States did not wither away. They responded to the economic challenges of the century in a variety of ways, through planning, welfare, liberalization, or authoritarian control, but through all of it, borders, nationalism, standing militaries, and vast economic inequality between and within nations persisted through every technological revolution. Rights were proclaimed in grand declarations yet unevenly enforced, and the gap between promise and reality remained wide for the world's poor, colonized, and marginalized. The wealth generated by new technology concentrated in some regions and classes while the risks, dangerous factory work, environmental damage, financial shocks, fell disproportionately on workers and poorer nations, echoing patterns of unequal exchange that reach back to the age of empire. The structures of power proved far more durable than the tools that operated within them.",
          "This is why the learning objective asks you to judge the <span class=\"kt\">extent of change</span>, not merely to catalog inventions. An extent argument must first define its criterion, was change broad, deep, rapid, durable, or foundational?, because the answer genuinely shifts with the standard you choose. Measured by demography and daily life, the transformation since 1900 was arguably the most profound in human history: more people lived longer, ate better, moved farther, and communicated faster than any generation before them. Measured instead by the persistence of the sovereign state, of inequality, and of cultural and national difference, the deeper structures endured beneath the gleaming new machinery. The most sophisticated answer refuses to pick one and ignore the other; it names both the decisive change and the durable continuity, states the criterion by which it is judging, and then argues which weighs more. That deliberate weighing of change against continuity is precisely the synthesis this unit demands."
        ],
        "callout": {
          "label": "AP Skill, Argumentation",
          "html": "The learning objective asks you to <strong>\"explain the extent to which science and technology brought change from 1900 to the present.\"</strong> The word <em>extent</em> is the whole assignment: you cannot answer it without first defining a criterion for significance, breadth, depth, or durability, and defending that choice. A top-scoring thesis names a decisive change (medicine and agriculture reshaping survival) <em>and</em> a decisive continuity (enduring state power and inequality), then argues which outweighs the other. Nuance that qualifies your own claim is the mark of complexity."
        }
      }
    ],
    "takeaway": "Topic 9.9 is not a new story, it is the whole of Unit 9 turned into one argument along three threads. First, technology &amp; environment: the internet, containers, air travel, petroleum, and nuclear power shrank the world, but only for the connected. Second, life &amp; population: the Green Revolution, vaccines, antibiotics, and birth control remade survival itself, at real cost. Third, culture, rights &amp; structures: identity and consumer culture went global while states, borders, and inequality endured. Change in the machinery of daily life; continuity in the structures of power. To evaluate the extent of change, define your criterion, weigh both, and decide which matters more, the essence of historical synthesis.",
    "questions": [
      {
        "skill": "Evidence Usage",
        "text": "Choose ONE technology from the reading, the internet, shipping containers, the Green Revolution, antibiotics, or birth control, and describe its specific development with concrete evidence (names, dates, or places). Then explain both a change it produced and a limit or unequal effect that qualifies that change."
      },
      {
        "skill": "Continuity and Change",
        "text": "Across the period from 1900 to the present, identify ONE thing that genuinely changed because of science and technology AND ONE structure or pattern that endured despite it. Explain how both can be true at the same time, using evidence from at least two of the reading's three threads."
      },
      {
        "skill": "Argumentation",
        "text": "The reading argues that an \"extent\" claim depends on the criterion you choose. Make a defensible thesis about the extent to which science and technology transformed the world since 1900, state the criterion for significance you are using, and identify one piece of evidence that complicates your own argument."
      }
    ]
  }
};
