'use strict';

/**
 * Topic 6.3, Indigenous Responses to State Expansion: the deep reading.
 *
 * Revised in the 2026-12-12 build to follow the CED (scripts/lib/ced-source/
 * unit-6.js, p. 118) and docs/TOPIC-6-3-STORY-DRAFT.md. The chapter it
 * replaced sorted responses into five kinds of its own, filed the Sokoto
 * Caliphate (a CED example of a new state) under resistance by an existing
 * state, left out KC-5.3.III.D (questions of authority and nationalism)
 * altogether, pointed to the wrong topic numbers (Meiji Japan is 5.6, Haiti
 * 5.2), and put words in Governor Hodgson's mouth that survive only in
 * reconstructions. Its four strongest sections (1857, Asante and Samory, the
 * two prophetic movements, Adwa) are kept and corrected.
 *
 * The frame is the story's: what pushed from outside, what people had inside,
 * and what it built or broke. The inside column is the learning objective's
 * internal factors, which is why the chapter argues that resources decided
 * which responses were open. Every date, number and quotation is a row in
 * docs/TOPIC-6-3-CLAIM-LEDGER.md.
 */

module.exports = {
  topicKey: 't6-3',
  slug: 'topic-6-3-indigenous-responses-to-state-expansion',
  sourceFile: 'deep-reading-topic-6-3-indigenous-responses-to-state-expansion.html',
  lessonFile: 'lesson-6-3-indigenous-responses-to-state-expansion.html',

  docTitle: 'BeHistorical | Deep Reading | Topic 6.3: What They Had Inside',
  eyebrow: 'Topic 6.3 &nbsp;·&nbsp; Deep Reading &nbsp;·&nbsp; AP World History: Modern',
  titleHtml: 'What They Had <em>Inside</em>',
  deck: `Nobody in this topic was deciding whether to push back. They were deciding what to do with what they actually had: an army or no army, a treasury or none, a coast where rifles could be bought or an interior where they could not, a written language, a faith, a claim to rule. The empire supplied the push. What people had inside decided which answers were open to them, and whether the answer built a state or broke one.`,
  meta: ['Six sections', 'A frame, then the cases, then the question of who should rule', 'Read alongside the First & 10'],
  footerNote: 'Topic 6.3 &nbsp;·&nbsp; What They Had Inside &nbsp;·&nbsp; Companion to the First &amp; 10',

  howTo: {
    heading: 'How to Use This',
    intro: `Section 01 is the frame, and everything after it is a case fitted into it. The College Board asks how and why <b>internal and external factors</b> shaped state building, so every section names both kinds of cause and then says what the response built or broke. Section 06 ends with the question that ran under every case: who had the right to rule?`,
    steps: [
      `<b>01 The frame:</b> four kinds of response, and why what people had inside decided which ones were open.`,
      `<b>02 India in 1857:</b> the difference between a trigger and a cause, and what a failed rebellion did to its ruler.`,
      `<b>03 Asante and Samory:</b> sovereignty held in an object, and resistance that kept its own weapons working.`,
      `<b>04 Building states:</b> Sokoto, the Zulu Kingdom and the Cherokee Nation, three new states on the edges of empires.`,
      `<b>05 Religious hope:</b> the Xhosa, the Mahdi and the Ghost Dance, and how to read a source about a movement its writers feared.`,
      `<b>06 Adwa and the right to rule:</b> the case that won, and the nationalism that began to change the question.`,
      `<b>Then the closing section</b>, which turns all of it into causal sentences you can write.`
    ]
  },

  empires: [
    // ── 01 ────────────────────────────────────────────────────────────────────
    {
      id: 'frame',
      num: '01',
      accent: 'gold',
      name: 'Four Kinds of Response, and What Decided Between Them',
      navLabel: 'The frame',
      dates: '1750 to 1900 &nbsp;·&nbsp; The frame for everything that follows',
      thesis: `"Resistance" is one word covering several different political strategies, and treating them as one thing produces the answer that says some peoples fought and others did not. The College Board names the forms: <b>direct resistance within empires</b>, the <b>creation of new states on the peripheries</b>, <b>rebellions influenced by religious ideas</b>, and growing <b>questions about political authority and nationalism</b>. Which forms were open to a people depended less on courage or culture than on what they had inside; how each response ended depended on the outside push as well.`,
      parts: [
        {
          heading: 'The four, and the question under them',
          blocks: [
            { p: `<b>1. Fight inside the empire.</b> Where conquest had already happened, the available action was a rising inside the system the outsider controlled, often using that system's own institutions, above all its army. T&uacute;pac Amaru II in the Andes in <span class="num">1780</span> and India in <span class="num">1857</span> belong here.` },
            { p: `<b>2. Fight the conquest.</b> A state with an army and a revenue system fights an invasion, and the fight looks like a war between states. Samory Tour&eacute;, the Asante under Yaa Asantewaa, and Ethiopia at Adwa belong here.` },
            { p: `<b>3. Build a state.</b> Some people answered pressure by building new states, or new kinds of states, on the edges of empires: the Sokoto Caliphate, the Zulu Kingdom, the Cherokee Nation with its written constitution.` },
            { p: `<b>4. Believe.</b> Some rebellions were shaped by religious hope, a promise that faith would undo the conquest: the Xhosa cattle-killing, the Mahdist state in Sudan, the Ghost Dance. They range from the self-destructive to the state-founding.` },
            { p: `Under all four ran a question: <b>who had the right to rule?</b> T&uacute;pac Amaru II claimed Inca descent, the rebels of <span class="num">1857</span> turned to the Mughal emperor, the Mahdi claimed God's authority. By the late <span class="num">1800</span>s a newer answer was spreading, nationalism, and section 06 follows it.` },
            { p: `Beyond these four there was a quieter response, the most common and the least recorded: <b>everyday resistance</b>. Moving out of a tax collector's reach, refusing a required crop, deserting, going to a colonial court, keeping a language and a law alive under a state trying to replace them. It leaves the thinnest written trace, which is a difficult combination for a discipline that works from written records.` }
          ]
        },
        {
          heading: 'What the frame is for',
          blocks: [
            { p: `The frame makes variation explainable instead of merely observable. Ask of any case what pushed from outside, then what the people had inside, and the form of the response usually becomes clear: a centralized kingdom with a treasury fights a war; a conquered population with a colonial army rebels inside it; a people with a written language and leaders who know the invader's law writes a constitution; a people whose political and military options have already failed may turn to prophecy.` },
            { p: `It also disciplines how you use outcomes. Most armed resistance was defeated, and a chapter organized around that fact would be a list of losses. But a rebellion can fail and still transform the state that suppresses it, as section 02 shows; a defeated leader can become a national hero generations later, as Yaa Asantewaa and Samory did in independent Ghana and Guinea; and some responses built states that lasted for decades. Military outcome and historical significance are different measurements and should not be reported as one.` },
            { note: {
              kind: 'misconception',
              label: 'Common mistake to avoid',
              html: `Do not organize an answer as "traditional societies resisted and modern ones adapted", or any version of that pairing. It fails on the evidence in this chapter. Samory Tour&eacute;'s smiths repaired imported rifles and copied parts; Menelik imported artillery from several suppliers; the Mahdist state collected taxes and fielded a large army; the sepoys of 1857 were professional soldiers of a modern army; the Cherokee wrote a constitution on the model of the invader's own. The pattern that holds across the cases is not tradition against modernity. It is <b>what people had inside</b>: central authority, revenue, access to weapons, writing, faith, and a claim to rule.`
            } }
          ]
        }
      ],
      useThis: {
        tool: `What people had inside decided which responses were open. <em>The mechanism is that a people&rsquo;s answer to an expanding empire was set by the political instruments they could still reach, so a kingdom with an army and a treasury fought a war, a population already conquered rebelled inside the colonial army, and a people with writing and leaders trained in the invader&rsquo;s law built a state the invader would recognize, which means variation in response is evidence about circumstance rather than about character.</em>`,
        limit: `The categories overlap. The Mahdist movement was religious and state-building at once, Samory both fought a conquest and built a state, and most large risings contain more than one kind of response.`,
        comparison: `Against the revolutions of <em>Topic 5.2</em>: there, too, the people who succeeded were the ones with an army, a treasury and somewhere to buy weapons, and the grievance alone decided nothing, since grievance was nearly everywhere and organization was not.`
      },
      terms: [
        ['Direct resistance', 'Armed opposition to an empire, by a people it already ruled or by a state it was trying to conquer.'],
        ['New state on the periphery', 'A state built at the edge of an empire\'s reach, often in answer to its pressure, such as Sokoto or the Cherokee Nation.'],
        ['Religious rebellion', 'A rising shaped by a promise that faith would undo the conquest, common where political options had already closed.'],
        ['Everyday resistance', 'Evasion, migration, desertion, going to court and refusal, the most common form and the least documented.'],
        ['Internal and external factors', 'The causes from inside a society (leaders, armies, faith, writing) and from outside it (taxes, armies, settlers).']
      ]
    },

    // ── 02 ────────────────────────────────────────────────────────────────────
    {
      id: 'india',
      num: '02',
      accent: 'iron',
      name: 'The Cartridge Is the Trigger, and It Is Not the Cause',
      navLabel: '1857',
      dates: 'May 1857 to 1858 &nbsp;·&nbsp; Meerut, Delhi, and the end of Company rule',
      thesis: `The <span class="kt">Indian Rebellion of 1857</span> began over rifle cartridges and was about annexation, land revenue and a decade of the East India Company treating Indian rulers as removable. It was defeated, and it destroyed the form of government that defeated it, which is why a student who writes "it failed" has stopped one sentence too early.`,
      parts: [
        {
          heading: 'What had been building',
          blocks: [
            { p: `Four pressures ran together through the <span class="num">1840</span>s and <span class="num">1850</span>s. The <b>Doctrine of Lapse</b>, applied under Dalhousie, let the Company annex a princely state whose ruler died without a natural heir, refusing the adoption that Hindu law recognized; several states went that way. The annexation of <b>Awadh</b> in <span class="num">1856</span>, on the grounds of misgovernment rather than succession, was the decisive one, because Awadh was where a very large share of the Bengal Army's high-caste sepoys came from, and it stripped their home region's court, its patronage and its status in a single act.` },
            { p: `Land revenue settlements had been squeezing cultivators and, in many districts, transferring land from customary holders to moneylenders through court-enforced debt. The General Service Enlistment Act of <span class="num">1856</span> required new recruits to serve overseas, which for high-caste Hindu soldiers carried religious consequences their fathers had not faced. And missionary activity, together with legal reforms touching religious practice, fed a widespread fear that the government meant to convert Indians to Christianity.` },
            { p: `Then the cartridge. The new Enfield rifle required a paper cartridge that had to be bitten before loading, and it was greased; the rumor, which the Company was slow to answer, was that the grease was beef and pork fat, offensive to Hindu and Muslim soldiers alike. At <b>Meerut</b> in May <span class="num">1857</span>, sepoys who had refused the cartridges were publicly humiliated and imprisoned, their comrades broke into revolt, and the rising moved on Delhi, where the last Mughal emperor, Bahadur Shah II, was proclaimed its leader.` },
            { p: `That sequence is the analytical point of the section. The cartridge is a trigger: it supplies the moment and the immediate grievance and it explains nothing about why an army of professional soldiers was ready to mutiny, why civilian populations across the Gangetic plain joined, or why dispossessed rulers and landholders supplied leadership. Causes are conditions that had been accumulating for a decade. Triggers are the thing that happens on a Tuesday.` }
          ]
        },
        {
          heading: 'What it changed by losing',
          blocks: [
            { p: `The rebellion was not general. Large parts of India remained quiet, the Punjab and much of the south did not rise, Sikh and Gurkha troops fought for the Company, and many princes stayed loyal, which is a substantial part of why it was suppressed. The suppression was severe, with reprisals against civilian populations and mass executions, and the fighting and its aftermath killed far more people than the battles themselves.` },
            { p: `Then the outcomes, and they are the reason this case belongs at the center of the topic. <b>East India Company rule ended</b> in <span class="num">1858</span> (the Company itself, with no country left to govern, was not formally dissolved until <span class="num">1874</span>), and India passed to direct Crown rule under a Secretary of State and a Viceroy, ending the extraordinary arrangement by which a chartered trading company had governed a subcontinent. The Queen's Proclamation of November <span class="num">1858</span> promised no further annexations and non-interference in religion, and the princely states, about two-fifths of the territory, were preserved for the rest of British rule as a deliberate bulwark.` },
            { p: `The army was rebuilt around the fear the rebellion had produced: a much higher proportion of European troops, artillery reserved almost entirely to Europeans, and recruitment shifted toward the groups that had stayed loyal, which was then rationalized into the doctrine of <b>martial races</b>, a classification with no basis in evidence that shaped Indian recruitment into the twentieth century. Communal and caste categories were more sharply codified in census and administration, on the reasoning that a divided population was a safer one.` },
            { p: `So the accurate summary is that the rebellion failed comprehensively in its immediate aims and reorganized the British Indian state from the top down, and that much of the machinery Indian nationalists confronted in the twentieth century (Unit 8) was built in response to it. That is what a defeated rebellion can do.` }
          ]
        }
      ],
      useThis: {
        tool: `Distinguishing a trigger from a cause. <em>The mechanism is that a trigger supplies the moment and needs only to be a grievance people already believe, while causes are the accumulated conditions that made a rising possible at all, so the greased cartridge explains why May 1857 and annexation, land revenue and the destruction of Awadh explain why a professional army and a civilian population were ready to act on it.</em>`,
        limit: `It was regionally concentrated and far from universal: the Punjab and most of the south did not rise, Sikh and Gurkha regiments fought for the Company, and many princes stayed loyal, which is why "the first war of independence" is a later political reading rather than a description of 1857.`,
        comparison: `Against the <em>Haitian Revolution</em> in Topic 5.2: both begin inside an institution the colonial power built, an army in one case and a plantation labor force in the other, and they diverge on whether the rebels could hold territory and command a coastline. That difference, not commitment, is what separates a revolution from a suppressed rebellion.`
      },
      terms: [
        ['Doctrine of Lapse', 'The Company policy of annexing princely states whose rulers died without a natural heir, refusing adopted heirs.'],
        ['Annexation of Awadh', 'The 1856 seizure that removed a court, its patronage and the status of the region supplying many Bengal Army sepoys.'],
        ['Sepoy', 'An Indian soldier in the East India Company\'s army, a professional of a modern army.'],
        ['Government of India Act 1858', 'The law that ended East India Company rule and transferred India to direct Crown rule. The Company itself was dissolved in 1874.'],
        ['Martial races', 'The post-1857 recruitment doctrine favoring groups that had stayed loyal, rationalized as an inherent quality.']
      ]
    },

    // ── 03 ────────────────────────────────────────────────────────────────────
    {
      id: 'westafrica',
      num: '03',
      accent: 'rust',
      name: 'A Stool Nobody May Sit On, and an Empire With Its Own Gunsmiths',
      navLabel: 'Asante and Samory',
      dates: '1878 to 1902 &nbsp;·&nbsp; Yaa Asantewaa, Kumasi, and the Wassoulou state',
      thesis: `West Africa supplies two clear cases of resistance built on what the invader could not take. In Asante it was a sacred object that held the nation's sovereignty; in Samory Tour&eacute;'s state it was a standing army and smiths who could keep its rifles working.`,
      parts: [
        {
          heading: 'The Golden Stool, and a demand the Asante could not meet',
          blocks: [
            { p: `The <b>Golden Stool</b>, Sika Dwa Kofi, is not a throne and its importance is not that it is valuable. In Asante belief it holds the soul of the nation, and no one sits on it, not even the king. Sovereignty in Asante was not located only in a person who could be removed; it was located in an object that could be hidden.` },
            { p: `Britain had already exiled the Asantehene Prempeh I in <span class="num">1896</span> and expected the kingdom to be finished. On 28 March <span class="num">1900</span> the governor of the Gold Coast, Frederic Hodgson, met the Asante chiefs in Kumasi and demanded that the Golden Stool be handed over. His words come to us through British accounts written in 1900 and 1901, taken through an interpreter, and the accounts differ, so do not quote them. Whatever he thought he was asking for, the Asante heard a demand for the soul of their nation.` },
            { p: `<b>Yaa Asantewaa</b>, queen mother of Ejisu, led the war that followed. Asante tradition remembers her challenging the men to fight; like Hodgson's words, hers come to us through later retellings. The rising besieged the British in the Kumasi fort for months and was broken only by a large relief force. Britain exiled Yaa Asantewaa to the Seychelles, where she died in <span class="num">1921</span>, and from <span class="num">1902</span> ruled Asante as a separate colony through the governor of the Gold Coast. The Stool was never surrendered: it had been hidden, and the British never took it.` },
            { p: `The mechanism worth writing about is that a political system can locate its sovereignty in something an occupying power cannot capture, and that doing so keeps the nation legally alive through military defeat. It is also a lesson about imperial knowledge: an official can hold a fort in a capital and still misjudge what its people will fight for.` }
          ]
        },
        {
          heading: 'Samory Touré: resistance that industrialized',
          blocks: [
            { p: `<b>Samory Tour&eacute;</b> built the Wassoulou state across what is now Guinea, Mali and C&ocirc;te d'Ivoire from the <span class="num">1870</span>s, and fought the French for about sixteen years, from <span class="num">1882</span> to his capture in <span class="num">1898</span>.` },
            { p: `He did it with a program that looks like a state-building exercise rather than a defense. He raised a standing professional army, the sofas, paid and drilled rather than levied. He financed it with gold and with trade, buying breech-loading rifles through the coastal trade with Sierra Leone. Most strikingly, his blacksmiths, working from an old tradition of iron-working in the region, learned to repair the imported rifles and to copy parts, so that a broken rifle did not have to leave the army.` },
            { p: `Militarily he refused the set-piece battle that had destroyed other African armies against artillery and machine guns, and fought a mobile war, withdrawing eastward and rebuilding his state as he went, at very heavy cost to the populations in his path. He was finally captured in <span class="num">1898</span>: with the British blocking the way east, he turned back toward Liberia, and French troops seized him at Gu&eacute;l&eacute;mou on 29 September. He was exiled to Gabon, where he died in <span class="num">1900</span>.` },
            { note: {
              kind: 'howknow',
              label: 'How we know: two archives that disagree, and both are needed',
              html: `For both cases the written record is overwhelmingly French and British: military dispatches, colonial office correspondence, intelligence reports and later administrators' memoirs. It is detailed about troop movements and useless about motive, because it was compiled by men who assumed they were fighting fanaticism and had no reason to record an opponent's political reasoning. What survives on the other side is oral: Asante tradition preserving Yaa Asantewaa's words and the meaning of the Stool, and Mande griot traditions on Samory, both recorded systematically only in the twentieth century. Neither archive can be used alone. The colonial record supplies chronology and cannot supply meaning; the oral record supplies meaning and has passed through generations with their own political uses for it, including postcolonial states that made both figures national heroes. Where they agree on a fact, that fact is unusually secure, and where they diverge, the divergence is itself evidence about what each side thought the war was about.`
            } }
          ]
        }
      ],
      useThis: {
        tool: `Locating sovereignty where it cannot be seized. <em>The mechanism is that when legitimacy rests in an object or an idea rather than in a removable ruler, defeating the army and exiling the king does not dissolve the polity, so the Asante nation survived the exile of Prempeh I in 1896 and annexation after 1900 because the Golden Stool was hidden rather than surrendered.</em>`,
        limit: `Both were defeated, and Samory&rsquo;s mobile war was devastating to the populations across which he retreated, which is part of why some local rulers sided with the French and why his memory was disputed long before it became national.`,
        comparison: `Against <em>Meiji Japan</em> in Topic 5.6: Samory did at the scale of a regional state some of what Japan did at the scale of a nation, buying and copying modern weapons to avoid being conquered. Japan's outcome was different because it had more of what this chapter keeps finding inside: a central state, a large revenue, its own coast, and no European army already advancing through its territory.`
      },
      terms: [
        ['Golden Stool', 'Sika Dwa Kofi, believed to hold the soul of the Asante nation; no one sits on it, and it was never surrendered.'],
        ['Yaa Asantewaa', 'Queen mother of Ejisu who led the 1900 war after the governor demanded the Golden Stool, and was exiled to the Seychelles.'],
        ['Samory Touré', 'Builder of the Wassoulou state, who fought France from 1882 to 1898 with a standing army and smiths who repaired its rifles.'],
        ['Sofa', 'A professional soldier of Samory\'s standing army, paid and drilled rather than levied.'],
        ['Mobile defense', 'Refusing set-piece battle against artillery and rebuilding the state while withdrawing, at heavy cost to civilians.']
      ]
    },

    // ── 04 ────────────────────────────────────────────────────────────────────
    {
      id: 'states',
      num: '04',
      accent: 'iron',
      name: 'Building a State on the Edge of an Empire',
      navLabel: 'Building states',
      dates: '1804 to 1839 &nbsp;·&nbsp; Sokoto, the Zulu Kingdom, the Cherokee Nation',
      thesis: `The CED's second form of response is the hardest to see, because it does not look like resistance at all. It looks like politics: people building a new state, or a new kind of state, at the edge of an empire's reach. In these three cases the weight of the causes falls differently, and that is the lesson of the section.`,
      parts: [
        {
          heading: 'Sokoto and the Zulu Kingdom: built mostly from inside',
          blocks: [
            { p: `In what is now northern Nigeria, a Muslim scholar and preacher, <b>Usman dan Fodio</b>, broke with the Hausa king of Gobir and in <span class="num">1804</span> began a holy war against the Hausa kings. The <span class="kt">Sokoto Caliphate</span> he founded became one of the largest states in nineteenth-century Africa, and it lasted until Britain conquered it in <span class="num">1903</span>. The main cause here came from <em>inside</em>: a movement to reform Islam, with its own scholars, laws and network of students. No European empire was pushing on Gobir in <span class="num">1804</span>.` },
            { p: `In southern Africa, <b>Shaka</b> built the <b>Zulu Kingdom</b> in the <span class="num">1810</span>s and <span class="num">1820</span>s around a powerful army, absorbing neighboring peoples into one state. Again, most historians place the main causes inside the region. The outside push came later: in January <span class="num">1879</span> a British army invaded, and the Zulu destroyed a British force at Isandlwana. Britain won the war that July at Ulundi, exiled the king, Cetshwayo, and broke the kingdom into pieces.` }
          ]
        },
        {
          heading: 'The Cherokee Nation: a state built to answer an outside push',
          blocks: [
            { p: `In North America, settlers and the state of Georgia were pressing onto Cherokee land. What the Cherokee had inside was a <b>syllabary</b> for writing their language, which Sequoyah completed in <span class="num">1821</span>, and leaders who knew American law. In July <span class="num">1827</span> delegates from the districts of the Nation met at New Echota and wrote a constitution. It opens: "WE THE REPRESENTATIVES of the people of the CHEROKEE NATION in Convention assembled, in order to establish justice, ensure tranquility, promote our common welfare ..." Its first article says the Nation's boundaries "shall forever hereafter remain unalterably the same."` },
            { p: `This was a state built to keep the land. And in <span class="num">1832</span> the U.S. Supreme Court, in <i>Worcester v. Georgia</i>, ruled that the Cherokee Nation was a distinct community in which the laws of Georgia could have no force. The United States removed the Cherokee anyway, in <span class="num">1838</span> and <span class="num">1839</span>, on the Trail of Tears, and thousands died. Building a state did not protect it from a stronger one.` },
            { note: {
              kind: 'howknow',
              label: 'How we know: a constitution printed in two scripts',
              html: `The text of the 1827 constitution survives because the Cherokee printed it themselves, in their own newspaper, the <i>Cherokee Phoenix</i>, in English and in the Cherokee syllabary, in installments from its first issue on 21 February 1828 to 6 March 1828. That is itself evidence: a nation that printed its founding law in its own script was showing that it had what a state needs, writing, laws and a public that could read them. Ask who the English columns were for.`
            } }
          ]
        }
      ],
      useThis: {
        tool: `Weighing internal against external causes. <em>The mechanism is that every new state had both kinds of cause, in different proportions, and asking which kind did most of the work, then defending the answer with evidence, is what turns a list of new states into a causal argument.</em>`,
        limit: `A state built in the invader's form could still be destroyed by the invader: the Cherokee won in the Supreme Court and were removed by the government that court served. A new state is an effect of the push, not a defense against it.`,
        comparison: `Against the <em>Mahdist state</em> in section 05: both Sokoto and the Mahdist state were founded by a Muslim leader in a religious movement, and both fell to the same wave of British conquest, the Mahdist state at Omdurman in <span class="num">1898</span> and Sokoto in <span class="num">1903</span>. Sokoto lasted about a century and the Mahdist state about thirteen years mainly because Sokoto was founded about eighty years earlier, before European armies reached the interior.`
      },
      terms: [
        ['Sokoto Caliphate', 'The state founded after Usman dan Fodio\'s holy war of 1804, one of the largest in 19th-century Africa, conquered by Britain in 1903.'],
        ['Zulu Kingdom', 'The state Shaka built around a powerful army in the 1810s and 1820s, broken up by Britain after the war of 1879.'],
        ['Syllabary', 'A set of written symbols for the syllables of a language, such as the one Sequoyah completed for Cherokee in 1821.'],
        ['Cherokee Constitution', 'The written constitution of 1827 that declared the Nation\'s borders and its common ownership of its land.'],
        ['Trail of Tears', 'The forced removal of the Cherokee from their land by the United States in 1838 and 1839, on which thousands died.']
      ]
    },

    // ── 04 ────────────────────────────────────────────────────────────────────
    {
      id: 'prophecy',
      num: '05',
      accent: 'oxide',
      name: 'When the Political Options Have Already Closed',
      navLabel: 'Prophecy',
      dates: '1856 to 1898 &nbsp;·&nbsp; Nongqawuse, the Mahdi and the Ghost Dance',
      thesis: `The CED says some rebellions were influenced by religious ideas, and they were not one thing. The Xhosa cattle-killing broke the communities that undertook it; the Mahdist movement founded a state that governed Sudan for thirteen years; the Ghost Dance ended in a massacre. What separates the first two is whether the movement built an army and a treasury on top of the vision.`,
      parts: [
        {
          heading: 'The cattle killing, and why it was not credulity',
          blocks: [
            { p: `The Xhosa on the eastern Cape frontier had fought a series of wars against colonial expansion across seventy years and lost land in each one, most recently in the war of <span class="num">1850</span> to <span class="num">1853</span>. Then, in <span class="num">1853</span> and <span class="num">1854</span>, <b>bovine pleuropneumonia</b>, lungsickness, arrived with imported cattle and began destroying the herds. In a society where cattle were wealth, marriage payment, ritual center and the basis of the social order, this was not an agricultural setback, it was the dissolution of the world.` },
            { p: `In <span class="num">1856</span> a young woman, <b>Nongqawuse</b>, reported a message from the ancestors: the dead would return, the settlers would be swept into the sea, and new healthy cattle and full granaries would appear, on the condition that the people first killed their cattle and destroyed their grain. Over about a year, many Xhosa did so, and hundreds of thousands of cattle were killed. The dead did not rise. Tens of thousands of people starved, tens of thousands more went to work in the Cape Colony to keep from starving, and the colony took much of their land.` },
            { p: `The reading that makes this teachable, associated above all with the historian Jeff Peires, is that the prophecy is not evidence of a people who would believe anything. Lungsickness was already killing the herds; the prophecy gave a catastrophe already underway a meaning, a cause and a program, inside a belief system in which the ancestors were the real source of prosperity, and after years of war had failed. It was a reasoned act inside a framework whose promise did not come true. The colonial government, which gained the land and the workers, did little to stop it.` }
          ]
        },
        {
          heading: 'The Mahdiyya, and what a vision plus a treasury can do',
          blocks: [
            { p: `In Sudan, ruled by an Egyptian administration whose heavy taxes had turned many Sudanese against it, <b>Muhammad Ahmad</b> declared in <span class="num">1881</span> that he was the <span class="kt">Mahdi</span>, the guided one many Muslims expected to restore justice at the end of time. For those who believed him, the claim carried a duty to follow him, a way of uniting people that no ordinary ruler in the region had.` },
            { p: `What distinguishes the movement from the cattle killing is everything that came after the vision. It destroyed successive Egyptian columns, captured Khartoum in January <span class="num">1885</span>, killing Charles Gordon, a British general serving as Egypt's Governor-General of the Sudan, and then, after the Mahdi's death from illness months later, was consolidated by his successor the Khalifa Abdallahi into a functioning state: a treasury, taxation, a standing army, a capital at Omdurman, courts and a coinage. It held Sudan for thirteen years, and it fell at Omdurman in <span class="num">1898</span> to a British and Egyptian army with machine guns and artillery, the industrial weapons of Topic 6.2.` },
            { p: `Set the two side by side and the lesson is precise. Both were religious movements arising where politics had failed, both promised restoration, and both were profoundly serious. One converted the vision into a state with revenue and an army, and lasted thirteen years. The other required its followers to destroy the material basis of their own survival as the price of the miracle. The variable is not sincerity or sophistication, it is whether the movement built the ordinary machinery of power on top of the extraordinary claim.` },
            { p: `In the American West, a Paiute prophet named <b>Wovoka</b> taught, after a vision in <span class="num">1889</span>, that if people danced the <span class="kt">Ghost Dance</span> the dead would return and the world would be made new. Lakota people, recently forced onto smaller reservations, took up the dance. U.S. officials saw a threat and sent troops. In December <span class="num">1890</span>, at Wounded Knee, soldiers killed about 250 to 300 Lakota men, women and children. Here there was no army and no treasury to build on: the Lakota dance was crushed before it could become anything else, though other nations, such as the Cheyenne and Arapaho, kept dancing into the 1890s.` },
            { note: {
              kind: 'howknow',
              label: 'How we know: a message meant for believers, printed by the government',
              html: `Much of what we know comes from James Mooney, a researcher for the U.S. government's Bureau of Ethnology, who printed Wovoka's message in 1896. Cheyenne and Arapaho delegates had heard it from Wovoka in August 1891; an Arapaho delegate, Casper Edson, wrote it down "in broken English," and a Cheyenne delegate gave it to Mooney so that the whites would know their religion "was all good and contained nothing bad or hostile." In Mooney's standard-English version it tells believers: "You must not hurt anybody or do harm to anyone. You must not fight." It also says, "Do not tell the white people about this," a clause someone had tried to erase before it reached him. Mooney himself compared the counts of the dead at Wounded Knee, called the two official ones, the Army's 128 and the Indian Office's 146, "evidently too low," and judged the total "probably very nearly 300." Each of these facts is a sourcing question: who wrote it, for whom, and why?`
            } },
            { note: {
              kind: 'misconception',
              label: 'Common mistake to avoid',
              html: `Do not present prophetic movements as the response of peoples who did not understand what was happening to them, or as evidence of a pre-modern mentality confronting a modern world. Every case here follows the exhaustion of military and diplomatic options rather than preceding it: the Xhosa had fought and lost repeatedly before 1856, the Sudanese had experienced Egyptian administration in detail before 1881, the Ghost Dance spread among the Lakota after the buffalo herds were destroyed and their reservation was broken up. And some movements became the best-organized force in their region, as the Mahdist state did. The formulation to use is that religious movements supplied <b>mobilization and legitimacy where no political institution could</b>, and that their outcomes then depended on whether they acquired a fiscal and military structure, which is an argument about capacity rather than about belief.`
            } }
          ]
        }
      ],
      useThis: {
        tool: `Faith as a way to organize. <em>The mechanism is that a religious claim can unite communities that no existing ruler commands, which is why such movements appear after political options are exhausted rather than instead of them, and whether the movement then survives depends on what it builds on the claim and on how close a stronger army is, as the Mahdist state, the cattle-killing and the Ghost Dance show in three different ways.</em>`,
        limit: `The Mahdist state was also a harsh one, at war with Ethiopia and coercive at home, so calling it simply an anticolonial success misses what was built.`,
        comparison: `Against the <em>Sokoto Caliphate</em> in section 04: both were founded by a Muslim leader at the head of a religious movement, and both built real states. Both fell to the same wave of British conquest, the Mahdist state at Omdurman in <span class="num">1898</span> and Sokoto in <span class="num">1903</span>. Sokoto lasted longer mainly because it was founded about eighty years earlier, in <span class="num">1804</span>, before European armies reached the interior.`
      },
      terms: [
        ['Lungsickness', 'The bovine pleuropneumonia epidemic of 1853 and after that destroyed Xhosa herds and preceded the prophecy.'],
        ['Nongqawuse', 'The young prophet whose 1856 vision required destroying cattle and grain in return for restoration.'],
        ['Cattle-killing', 'The destruction of cattle and grain in 1856 and 1857 that caused mass famine and opened Xhosa land to the colony.'],
        ['Mahdi', 'The guided one many Muslims expected at the end of time, a title Muhammad Ahmad claimed in 1881.'],
        ['Mahdist state', 'The Sudanese state with treasury, army, courts and coinage that held territory from 1885 until Omdurman in 1898.'],
        ['Ghost Dance', 'The religious movement Wovoka taught after 1889, which spread to the Lakota, where it ended in the massacre at Wounded Knee in December 1890; other nations, such as the Cheyenne and Arapaho, kept dancing into the 1890s.']
      ]
    },

    // ── 05 ────────────────────────────────────────────────────────────────────
    {
      id: 'adwa',
      num: '06',
      accent: 'gold',
      name: 'The One That Won, and the Question of Who Should Rule',
      navLabel: 'Adwa and the right to rule',
      dates: '1885 to 1896 &nbsp;·&nbsp; Adwa, and the first Indian National Congress',
      thesis: `Ethiopia defeated an invading European army and kept its independence, and it did so with three things almost nobody else in this chapter had at once: a central government, a large revenue, and the room to buy modern weapons from the rivals of the state attacking it. Written that way, Adwa stops being an exception and helps explain other cases. Meanwhile, in India, a different answer was growing: not an army, but a claim about who should govern.`,
      parts: [
        {
          heading: 'How it happened',
          blocks: [
            { p: `Menelik II spent the years before the war doing what Samory did and at greater scale. He strengthened his authority over regional lords, expanded southward to widen his revenue and manpower, and imported large quantities of modern rifles and artillery from several European suppliers: chiefly France and, earlier, Italy itself, while Russia sent a mission and some arms. He also used the ambiguity of the <b>Treaty of Wuchale</b> of <span class="num">1889</span>, whose Amharic and Italian texts differed on whether Ethiopia had accepted an Italian protectorate, to buy time and then to repudiate it.` },
            { p: `At <b>Adwa</b> on 1 March <span class="num">1896</span>, an Italian force advancing in separate columns over ground it had mapped badly met an Ethiopian army several times its size, well armed and fighting in its own mountains, and was destroyed. In the treaty that followed, later that year, Italy recognized Ethiopia's independence. Ethiopia became a symbol for Black and anticolonial movements in the decades that followed.` },
            { p: `Now use it as the analytical key. Every condition behind Adwa is a condition whose absence explains a defeat elsewhere. <b>Central authority</b>: Menelik commanded regional lords who might otherwise have bargained separately with the invader. <b>Revenue</b>: he could pay for tens of thousands of rifles, where most states could afford a fraction. <b>Room to buy</b>: he had suppliers because his enemy had rivals, and the Asante, whose coast Britain controlled, did not. And a fourth: Italy was one of the weaker European powers in Africa.` }
          ]
        },
        {
          heading: 'Who has the right to rule? Nationalism',
          blocks: [
            { p: `Under every case in this chapter ran a question about authority. T&uacute;pac Amaru II claimed Inca descent; the rebels of <span class="num">1857</span> turned to the Mughal emperor; the Mahdi claimed God's authority; the Asante defended the Stool that held their nation's soul. By the late <span class="num">1800</span>s a newer answer was spreading: <span class="kt">nationalism</span>, the idea that a people who share a language, a history or a homeland should govern themselves. You met it in Topic 5.2, when Balkan peoples broke away from the Ottoman Empire.` },
            { p: `In December <span class="num">1885</span>, 72 delegates met in Bombay as the first <b>Indian National Congress</b>. They did not ask for independence. Their first resolution asked that an inquiry into how India was governed be given to a Royal Commission, "the people of India being adequately represented thereon"; their third asked for councils that made laws to admit "a considerable proportion of elected members." These are modest requests, written politely to the British government. But they came from a national organization asking who should govern India, and in the twentieth century the Congress would lead the movement for independence.` },
            { p: `So the answers to empire changed shape across the period. Early on, people fought for a ruler or a faith; by the end, some were organizing as nations and asking for a voice in government. The CED's phrase for this is that "increasing questions about political authority and growing nationalism contributed to anticolonial movements."` }
          ]
        },
        {
          heading: 'Two qualifications to have ready',
          blocks: [
            { p: `First, the line between resistance and cooperation is much less clean than a survey suggests: rulers who allied with an invading power were often pursuing an older regional conflict with newly available tools, and many found the alliance turned into subjection within a decade.` },
            { p: `Second, defeat did not end anything. Yaa Asantewaa and Samory Tour&eacute; became national heroes in independent Ghana and Guinea; the 1857 rebellion was later claimed by Indian nationalists as a first war of independence; and everyday resistance, refusing a crop, moving out of a tax district, going to court, continued through all of these decades and fed the mass movements of Unit 8.` }
          ]
        }
      ],
      useThis: {
        tool: `A rival supplier is a strategic resource. <em>The mechanism is that modern weapons had to be bought from someone, so a state facing one European power could arm itself through that power&rsquo;s competitors, which is why Menelik could buy rifles, chiefly from France, Italy's rival, to use against Italy and why a kingdom whose coast was controlled by its enemy, like Asante, could not close the gap.</em>`,
        limit: `Adwa preserved independence and did not end the threat: Italy invaded Ethiopia again in 1935, so the 1896 victory bought about forty years rather than permanent safety.`,
        comparison: `Against <em>Japan</em> in Topic 5.6: both had a working central state before the crisis and bought or built modern weapons. Two cases, one mechanism, which is what makes it worth writing as a generalization rather than as two stories.`
      },
      terms: [
        ['Menelik II', 'The Ethiopian emperor who strengthened central authority, widened his revenue and bought modern rifles and artillery before 1896.'],
        ['Treaty of Wuchale', 'The 1889 agreement whose Amharic and Italian texts differed on protectorate status, giving Ethiopia grounds to repudiate it.'],
        ['Adwa', 'The 1 March 1896 battle at which Ethiopia destroyed an invading Italian army and secured recognition of its independence.'],
        ['Great-power rivalry', 'The competition among European states that let a threatened polity buy weapons from its enemy\'s competitors.'],
        ['Nationalism', 'The idea that a people who share a language, history or homeland should govern themselves.'],
        ['Indian National Congress', 'The national organization first meeting in Bombay in December 1885, which asked for Indian representation and later led the independence movement.']
      ]
    }
  ],

  closing: {
    heading: 'Building an Answer That Scores',
    navLabel: 'Building a causal answer',
    intro: `Each card is a full argument: the claim, the specific evidence, and the reason. Every one names an outside push, an inside resource, and what the response built or broke, because that is the shape of the causal answer the learning objective asks for.`,
    pairs: [
      {
        category: 'Causation',
        title: 'The cartridge started it and did not cause it',
        body: `The Enfield cartridge was rumored to be greased with beef and pork fat, and the punishment of sepoys who refused it at Meerut in May 1857 began the rising. The causes had been building for a decade: the Doctrine of Lapse, the seizure of Awadh in 1856, the home region of a large share of the Bengal Army, revenue settlements that moved land to creditors, the 1856 overseas-service rule, and a widespread fear of forced conversion. Use the distinction generally: a trigger needs only to be a grievance people already hold, while causes are what make an army and a population ready to act on one.`
      },
      {
        category: 'Causation',
        title: 'A defeated rebellion rebuilt the state that defeated it',
        body: `1857 failed: the Punjab and most of the south stayed quiet, Sikh and Gurkha troops fought for the Company, and the suppression was ferocious. Then Parliament ended the East India Company's rule in 1858 and India passed to the Crown; the Queen's Proclamation promised no further annexation and no interference in religion; the princely states were kept as allies; the army was rebuilt with more European soldiers and recruitment shifted toward groups labeled martial races. The state Indian nationalists faced in the twentieth century was largely built in response to a rebellion that lost.`
      },
      {
        category: 'Causation',
        title: 'A state that won in court still lost its land',
        body: `The Cherokee Nation built everything a state was supposed to have: a written constitution in 1827, a capital at New Echota, a newspaper in two scripts, courts and a legislature. In 1832 the Supreme Court ruled in Worcester v. Georgia that Georgia's laws had no force inside the Nation. The United States removed the Cherokee anyway in 1838 and 1839. Use the case to separate two questions an answer often blurs: why a state was built, and why it survived or did not. The causes of the first need not be the causes of the second.`
      },
      {
        category: 'Qualification',
        title: 'Adwa explains defeats by naming what they lacked',
        body: `Menelik II strengthened central authority, widened his revenue, and bought rifles and artillery from several suppliers: in the 1880s Italy itself, and in the 1890s chiefly France, Italy's rival, while Russia sent a mission and some arms. On 1 March 1896 he destroyed an Italian army, and later that year Italy recognized Ethiopia's independence. Every condition behind that victory, central authority, revenue and a supplier his enemy could not cut off, is a condition whose absence helps explain a defeat elsewhere: Asante's coast was British, and Samory, who did have suppliers and his own smiths, ran out of land to retreat into. That is the qualification to write, and it is about circumstance rather than character. Then add the change over time: by 1885 the Indian National Congress was answering empire with a claim about who should govern, not with an army.`
      }
    ]
  }
};
