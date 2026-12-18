'use strict';

/**
 * Story days: the January 2027 pilot of the "teach by story" route.
 *
 * A story day teaches two or three topics in one 90-minute block, around one
 * historical question, with one individual submission. It sits beside the unit
 * and topic pages and changes none of them: every topic page is still there,
 * and each story links back to the topics it covers. The plan for the whole
 * semester is AndersonLogic-OS 04_PRODUCTS/BeHistorical/Spring-2027-Teaching-Calendar-Draft.md.
 *
 * Built by scripts/build-story-days.js, which writes the student pages in
 * stories/, the teacher plan page, and the Canvas drafts in docs/canvas/.
 * Never edit those outputs by hand; edit this file and rebuild.
 *
 * Where the facts come from. Every fact in a story is taken from a reading
 * that has already been through the reviewer loop and its claim ledger: the
 * Topic 5.4 to 5.9 First & 10 readings (scripts/lib/reading-content/unit-5.js)
 * and the Unit 5 regional chapters (scripts/lib/region-content/). The primary
 * sources are the topic pages' own verified sources, copied with their
 * attributions (assets/data/lesson-5-N-*.js, primarySource).
 *
 * The CED. Key Concepts are listed here by code only. The builder takes each
 * Key Concept's words from scripts/lib/ced-source/unit-5.js, so a quotation
 * cannot drift from the College Board's text, and the test fails if a code
 * does not exist there or a topic's Key Concept is not taught on some day.
 *
 * Model responses are not here. Everything in this repository is public, so
 * what a successful response sounds like lives in AndersonLogic-OS,
 * 04_PRODUCTS/BeHistorical/Assessments/Story-Days-Pilot-Model-Responses.md.
 *
 * Writing rules for this file: plain academic English for ninth and tenth
 * graders, complete sentences, no dashes in running prose, and no minute
 * counts anywhere a student reads (times live only in `plan`, which only the
 * teacher page prints).
 */

// The Wednesday late-start block. Jeff has not given its length yet, so the
// Wednesday plans are written to this and the test holds them to it. Change
// this number and the plans, and the test tells you which plan no longer fits.
const WEDNESDAY_MINUTES = 70;
const REGULAR_MINUTES = 90;

const DAYS = [
  // ── Story Day 1 ────────────────────────────────────────────────────────────
  {
    number: 1,
    slug: 'industrial-power',
    title: 'Who Could Build an Industrial Power?',
    question: 'As factory production spread beyond Britain, why did some states build industry that lasted while others did not?',
    topics: ['5.4', '5.6'],
    alsoTeaches: { '5.8': ['KC-5.1.V.B'] },
    dates: { green: '2027-01-05', silver: '2027-01-06' },
    canvasName: '5.4 and 5.6 - Building Industrial Power',
    deck: 'In 1750 most of the world\'s manufactured goods were made by hand, and most of them were made in Asia. By 1900, factories in Europe, the United States, Russia, and Japan produced most of the world\'s manufactured goods. This story follows how factory production spread and why some governments that tried to build industry succeeded while others did not.',

    warmup: {
      prompt: 'In Topic 5.3 you learned why the Industrial Revolution began in Britain. Without looking back, list two causes and explain how one of them helped Britain build factories.',
      note: 'This is practice. You will not turn it in.'
    },

    terms: [
      ['manufactured goods', 'products made from raw materials, such as cloth made from cotton'],
      ['share', 'a part of a whole; here, the part of the world\'s manufactured goods made in one region'],
      ['state-sponsored industrialization', 'industry that a government plans, pays for, and protects'],
      ['monopoly', 'control of buying or selling by a single buyer or seller'],
      ['conscription', 'a law requiring men to serve in the army; also called a draft'],
      ['unequal treaty', 'a treaty forced on a weaker country that gives a stronger country rights it does not give in return'],
      ['Meiji Restoration', 'the 1868 change of government that ended the rule of the shogun (Japan\'s military ruler), gave power back to Emperor Meiji, at least in name, and began a period of rapid reform']
    ],

    story: [
      {
        id: 'shares',
        heading: 'Where the World\'s Goods Were Made',
        kcs: ['KC-5.1.II.B'],
        paragraphs: [
          'In 1750, nearly everything people bought was made by hand, in homes and small workshops. Most of the world\'s manufactured goods came from Asia. The economic historian Paul Bairoch estimated that around 1750 China produced about one-third of the world\'s manufactured goods and India about one-quarter. All of Europe together produced about one-quarter, and Britain produced less than 2 percent. Indian cotton cloth was sold across Asia, Africa, the Middle East, and Europe.',
          'Over the next 150 years, that pattern reversed. Steam-powered factories could make cloth far faster and more cheaply than workers using their hands. By 1900, Europe and the United States together produced more than four-fifths of the world\'s manufactured goods. China\'s share had fallen to about 6 percent, and India\'s to less than 2 percent. No one in the 1700s counted every piece of cloth in the world, so these numbers are estimates. What they show clearly is the direction and the size of the change.'
        ]
      },
      {
        id: 'spread',
        heading: 'How the Factory Spread',
        kcs: ['KC-5.1.I.D'],
        paragraphs: [
          'Britain\'s leaders knew that the new machines were valuable. British law banned skilled machine workers from leaving the country and banned the export of textile machines. The knowledge escaped anyway, because people carried it in their heads. In 1789, Samuel Slater, who had learned the cotton trade in an English mill, sailed to the United States without telling anyone what he knew. In Pawtucket, Rhode Island, he built water-powered spinning machines from memory. In what is now Belgium, John Cockerill, the son of an English machine maker, built machine factories and ironworks near Liège, in a region rich in coal. Britain gave up the ban on skilled workers leaving in 1824 and the ban on exporting textile machines in 1843.',
          'Factories spread first across northwestern Europe and then farther east, to places such as the Ruhr valley in the German states. In the United States, wealthy Boston merchants paid for large cotton mills at Lowell, Massachusetts, beginning in the 1820s. Russia and Japan industrialized later, mostly after 1870. In the early 1870s, a Welsh engineer named John Hughes built ironworks in the coal country of the southern Russian Empire. In Japan, the Osaka Spinning Company opened in 1883 with British spinning machines driven by steam. By 1900, industrial methods had spread from northwestern Europe to other parts of Europe, the United States, Russia, and Japan.'
        ]
      },
      {
        id: 'old-makers',
        heading: 'The Old Makers Kept Making',
        kcs: ['KC-5.1.II.B'],
        paragraphs: [
          'A falling share did not mean that Asia and the Middle East stopped producing goods. Indian weavers kept working on handlooms, and many of them switched to cheaper machine-spun thread so that they could keep weaving. In 1908, just after the period of this story, about a million people in a single province of northern India still earned their living by weaving cloth on handlooms. India also built factories of its own: the first steam-powered cotton mill in Bombay (now Mumbai) began spinning in 1856. In China, farm families kept weaving cloth at home.',
          'What changed was that these regions made a smaller part of a world total that was growing very quickly. Machine-made cloth from Lancashire, in northwest England, was cheaper than handwoven cloth, even in India itself. Political power mattered too. Much of India was ruled by the British East India Company, and British cotton cloth entered India at a tax of only 2½ percent, while Britain had earlier taxed Indian cloth heavily. From about 1830, India bought more cotton cloth than it sold, and it shipped raw cotton to British mills.'
        ]
      },
      {
        id: 'egypt',
        heading: 'A Government That Did Not Wait: Egypt',
        kcs: ['KC-5.1.V.C'],
        paragraphs: [
          'In Britain and the United States, private owners and investors built the first factories. A small number of governments took a different path. They planned, paid for, and protected industry themselves. Historians call this state-sponsored industrialization. These governments wanted modern armies and the factories to supply them, because they could see that a state without industry could be defeated in war or forced to accept another power\'s terms.',
          'Egypt under Muhammad Ali is one of the clearest examples. Muhammad Ali became the Ottoman governor of Egypt in 1805, and by 1811 he had defeated his rivals and ruled the province alone. He wanted an army strong enough to hold Egypt for himself and his family. His government took control of Egypt\'s farming. Peasants had to sell their crops to the government, which paid low prices and sold the crops abroad for more. The government now held a monopoly: it was the only buyer. From the 1820s, long-staple cotton, which makes strong and fine thread, became Egypt\'s most valuable export.',
          'With that income, the government built cotton mills and weapons works, using machines and experts brought from Europe. By the early 1830s, about 30 cotton mills employed about 30,000 workers, many of them making cloth and uniforms for the army. Most of these workers were forced to work there rather than hired. For a time, the strategy worked: Muhammad Ali\'s new army was strong enough to fight the sultan, the ruler of the Ottoman Empire. In 1831, although Egypt was still officially part of the Ottoman Empire, his forces invaded Syria and defeated the sultan\'s armies more than once.',
          'The strategy did not last. In 1840, Britain, Austria, Russia, and Prussia sided with the sultan, and British warships and Ottoman troops forced the Egyptian army out of Syria. In the settlement of 1841, Egypt had to cut its army to 18,000 soldiers in peacetime. Egypt also had to obey a trade treaty that the Ottoman government had signed with Britain in 1838. That treaty ended Egypt\'s monopolies and opened Egypt to cheap foreign goods. The factories also had problems of their own. Egypt had almost no coal, so many machines were turned by animals instead of steam engines; the workers forced into the mills resisted; and the managers had little experience. By the mid-1840s, most of the factories had failed.'
        ]
      },
      {
        id: 'ottoman-qing',
        heading: 'Reform and Resistance: The Ottoman Empire and Qing China',
        kcs: ['KC-5.1.V.B'],
        paragraphs: [
          'The Ottoman Empire and Qing China also tried to reform and modernize their economies and armies, and in both, some officials and powerful groups resisted the reforms.',
          'Ottoman reform began before the industrial powers put pressure on the empire. After losing a war to Russia, Sultan Selim III built a new army in the 1790s, trained and equipped in the European style. The Janissaries, the empire\'s old army corps, saw it as a threat, and a revolt overthrew Selim in 1807. Later, the armies, warships, and trade of the industrializing states pushed the empire to keep reforming. In 1839, a program of reforms called the Tanzimat, a Turkish word meaning "reorganization," promised all subjects safety for their lives and property, and in 1856 the government promised equal treatment to Christians and Jews as well as Muslims. The government also brought in factory machines from Europe and built telegraph lines. In 1876 the empire adopted a constitution and an elected parliament, but two years later Sultan Abdulhamid II shut the parliament down.',
          'Qing China felt the same pressure after it lost wars to Britain and France. In China, officials such as Li Hongzhang led the Self-Strengthening Movement beginning in the 1860s. They built arsenals (weapons factories) to make modern weapons and shipyards to build steamships, while keeping China\'s traditional system of government. Conservative officials objected to teaching Western subjects, arguing that a country\'s strength rested on moral values rather than on technical skill. In 1898, the young Guangxu Emperor ordered sweeping reforms. After about one hundred days, the emperor\'s aunt, the Empress Dowager Cixi, who held the real power, stopped the reforms with the help of officials who opposed them. She placed the emperor under guard.'
        ]
      },
      {
        id: 'japan',
        heading: 'Japan Builds an Industrial State',
        kcs: ['KC-5.2.II.A', 'KC-5.1.V.C'],
        paragraphs: [
          'In 1853, Commodore Matthew Perry of the United States Navy sailed warships into Edo Bay, near present-day Tokyo, and demanded that Japan open its ports to trade. Japan had no navy that could stop him. A treaty of 1854 opened two ports to American ships. Treaties of 1858 opened more ports to American and European merchants, allowed foreigners accused of crimes in Japan to be tried in their own countries\' courts, and took away Japan\'s control over its own tariffs (taxes on imported goods). Agreements like these are called unequal treaties. Many samurai, members of Japan\'s hereditary warrior class, blamed the shogun, the military ruler who governed Japan in the emperor\'s name, for accepting these treaties.',
          'Late in 1867, the last shogun handed his powers back to the emperor. In 1868, a group of young samurai took control of the government in the name of the fifteen-year-old Emperor Meiji. This change is called the Meiji Restoration. The new government\'s slogan was "Rich country, strong army." It set out to change Japanese society. In 1871 it took away the great lords\' right to rule their own territories and put all of Japan under a single central government. A national school system began in 1872, and a law of 1873 drafted men from every class into a national army. This kind of law is called conscription. A new land tax, which farmers paid in money instead of rice, gave the government money to spend. From 1871 to 1873, on a journey called the Iwakura Mission, a group of Japanese leaders traveled through the United States and Europe to study how those countries were governed and how their industries worked.',
          'At the same time, the government built industry directly. In 1872 it opened Japan\'s first railway, between Tokyo and Yokohama, and the Tomioka Silk Mill, where a French engineer trained Japanese workers, most of them young women, to reel silk, or unwind silk thread from cocoons, by machine. The government also built telegraph lines, shipyards, mines, and factories. Running so many businesses cost the government more than it could afford, so in 1880 it decided to sell many of its factories and mines to private investors, while keeping its weapons works. Business families such as Mitsui and Mitsubishi bought them and grew into large business groups called zaibatsu.',
          'The results showed in war. In 1894 and 1895, Japan fought China over control of Korea and won. China gave up its claim over Korea, gave the island of Taiwan to Japan, and paid Japan a large sum of silver. Japan, which had been forced to open its ports only forty years earlier, had become a regional power in East Asia.'
        ]
      },
      {
        id: 'compare',
        heading: 'Back to the Question',
        kcs: ['KC-5.1.V.C', 'KC-5.2.II.A'],
        paragraphs: [
          'Egypt and Japan used state power to build industry for a similar reason: their rulers wanted armies strong enough to stand up to more powerful states. Both governments bought foreign machines, hired foreign experts, and relied on farmers to pay much of the cost, Egypt through its control of crops and Japan through its land tax. The difference lies in what happened next. Japan was never conquered or colonized. It reformed its whole society, it had coal of its own to run steam engines, and it handed its industries to private companies that kept them growing. Egypt was different in four ways. It was a province of the Ottoman Empire. European powers forced it to cut its army and open its markets. It had almost no coal. And its factories depended on forced labor. Japan, too, had to accept unequal treaties that kept it from raising its tariffs, so outside pressure alone does not explain the difference. Historians still debate which cause mattered most.'
        ]
      }
    ],

    partner: {
      title: 'Build the Comparison',
      intro: 'Work with a partner. Copy this chart onto paper or into your notes, and fill it in using the story. Each of you should be able to explain every box.',
      columns: ['Egypt under Muhammad Ali', 'Meiji Japan'],
      rows: [
        'Why did the government want industry?',
        'What did the government build?',
        'Who paid for it, and who did the work?',
        'What happened to the industry in the end, and why?'
      ],
      after: 'When the chart is finished, answer one more question together. Like Egypt and Japan, the Ottoman Empire and Qing China tried to make the state stronger. For each one, name one reform and one example of resistance to reform.',
      shortNote: 'Short Wednesday: fill in only the first and last rows of the chart.'
    },

    sources: [
      {
        id: 'charter-oath',
        title: 'The Charter Oath, 1868',
        intro: 'In April 1868, soon after the last shogun handed his powers back to the emperor, the young samurai who now controlled the government issued this public promise in the name of the fifteen-year-old Emperor Meiji. Many people in Japan did not yet know what the new government would do. These are its five articles, translated into English.',
        text: [
          '1. Deliberative Assemblies shall be widely established and all matters shall be decided by public discussion',
          '2. All people, high and low, shall unite their minds to conduct the affairs of the state.',
          '3. All people, civil and military classes as well as commoners, shall be encouraged to achieve their respective wishes so as not to keep them frustrated.',
          '4. Old, corrupt customs shall be abolished and everything shall be based on the just way of nature.',
          '5. Knowledge shall be sought throughout the world so as to strengthen the foundations of imperial rule.'
        ],
        words: 'deliberative assemblies: meetings where people discuss and decide; affairs of the state: the work of governing; civil classes: officials who are not soldiers; commoners: people who are not nobles or samurai; respective wishes: each person\'s own goals; corrupt: bad or rotten; abolished: ended; the just way of nature: what is right and natural; sought: looked for; imperial rule: rule by the emperor.',
        shortNote: 'Short Wednesday: your class reads this source aloud together.',
        attribution: 'The Charter Oath, issued in April 1868 (the fourteenth day of the third month in the old Japanese calendar), translated by Akihiko Tanaka, from "The World and Japan" database (National Graduate Institute for Policy Studies and the University of Tokyo).',
        from: 'Topic 5.6, Primary Source',
        partnerQuestions: [
          'Which article shows most clearly that the new government planned to learn from other countries? What does that article say the learning was for?',
          'Article 4 promises to abolish "old, corrupt customs." Using the story, name one old custom or institution the Meiji government ended in the 1870s.'
        ]
      }
    ],

    response: {
      kind: 'saq',
      heading: 'Your Response',
      intro: 'Answer each part on your own, in complete sentences, using the story, and the source where a part asks for it. Answer everything each part asks, and support each answer with a specific historical detail.',
      // Part B assesses Topic 5.4 and Parts A and C Topic 5.6. The Wednesday
      // version keeps B and C so a short day still assesses both topics.
      sourceId: 'charter-oath',
      parts: [
        { label: 'A', topic: '5.6', prompt: 'Identify ONE way the Charter Oath shows how Japan\'s new leaders planned to change the country.', wednesday: false },
        { label: 'B', topic: '5.4', prompt: 'Describe ONE change in where the world\'s manufactured goods were made between 1750 and 1900, and ONE way production in India or China continued.', wednesday: true },
        { label: 'C', topic: '5.6', prompt: 'Explain ONE reason Japan\'s state-sponsored industrialization lasted, while most of Egypt\'s state factories had failed by the mid-1840s.', wednesday: true }
      ]
    },

    // A short teacher talk after the launch and before the reading (Jeff,
    // 2026-12-18), so students who struggle with the reading start with the
    // map. It uses slides from the existing topic decks, by number and title;
    // the test checks each title is in that deck's data. It frames the question
    // and stops short of answering Part C or the continuity half of Part B: slide 18 of the 5.6 deck ("Same
    // pattern, different results") is left out for that reason.
    miniLecture: {
      purpose: 'Give every student the big picture before reading: where factory production spread, how far the world\'s manufacturing moved, and why a few governments built industry themselves. Stop before explaining why Japan\'s industry lasted and Egypt\'s did not, which is Part C, and before saying how production in India and China continued, which is half of Part B.',
      slides: [
        {
          topic: '5.4', slide: 8, title: 'Where the new methods went.', short: false,
          say: 'Factory production began in Britain and then spread to the United States, Belgium, the German states, Russia, and Japan. Like Britain, the first places it reached needed coal or water power and money to invest, and most borrowed British machines and know-how.'
        },
        {
          topic: '5.4', slide: 13, title: 'The world\'s shares moved.', short: true,
          say: 'Around 1750, China made about one-third of the world\'s manufactured goods and India about one-quarter. By 1900, Europe and the United States made more than four-fifths. These are estimates, but the direction and the size of the change are clear. What happened to India\'s and China\'s own makers is for you to find in the reading.'
        },
        {
          topic: '5.6', slide: 6, title: 'Most factories were private. A few states built their own.', short: true,
          say: 'In Britain and the United States, private owners built the first factories. A small number of governments feared that a country without industry could be beaten in war or forced to sign treaties on another power\'s terms, so they planned, paid for, and protected industry themselves. Historians call this state-sponsored industrialization.',
          ask: 'Why would a ruler build factories instead of waiting for merchants to do it?',
          listenFor: 'A strong army, speed, and control: the factories serve the state\'s goals.'
        }
      ],
      preview: 'Today\'s story follows four governments that tried to make their states stronger: Egypt, the Ottoman Empire, Qing China, and Japan. As you read, watch for the four questions on the partner chart for Egypt and Japan: why the government wanted industry, what it built, who paid and who did the work, and what happened in the end. For the Ottoman Empire and Qing China, watch for one reform and one example of resistance to reform.',
    },

    // What the teacher models aloud before students write, on a parallel
    // question, so the model shows the move without answering the real prompt.
    modelIt: {
      move: 'Identify, then add one specific detail.',
      prompt: 'Identify ONE way Muhammad Ali\'s government paid for its new factories.',
      sample: 'Muhammad Ali\'s government paid for its factories by controlling Egypt\'s farming. It bought crops such as long-staple cotton from peasants at low prices and sold them abroad at higher prices, and it used that income to build cotton mills and weapons works.'
    },

    evidence: [
      'Bairoch\'s estimates of the world\'s manufacturing shares in 1750 and 1900 (KC-5.1.II.B)',
      'India\'s handloom weavers and Bombay\'s first steam-powered mill: production continued while the share fell (KC-5.1.II.B)',
      'Slater, Cockerill, Lowell, Hughes, and the Osaka Spinning Company: the spread to other parts of Europe, the United States, Russia, and Japan (KC-5.1.I.D)',
      'Muhammad Ali\'s cotton monopoly, state mills, forced labor, the 1840 to 1841 settlement, and the 1838 trade treaty (KC-5.1.V.C)',
      'Selim III and the Janissaries, the Tanzimat, Self-Strengthening, and the end of the 1898 reforms (KC-5.1.V.B)',
      'Perry, the unequal treaties, the Meiji reforms and land tax, the state railway and Tomioka mill, the 1880 decision to sell, and victory over China in 1895 (KC-5.2.II.A, KC-5.1.V.C)',
      'The Charter Oath, 1868, Article 5 above all (KC-5.2.II.A)'
    ],

    plan: {
      regular: [
        { minutes: 4, label: 'Warm-up', detail: 'Students list two causes of Britain\'s industrialization from Topic 5.3 and explain one. Take one or two answers aloud from volunteers; do not collect.' },
        { minutes: 2, label: 'Launch the question', detail: 'Read the day\'s question aloud. Ask students to predict one reason a state might fail to industrialize.' },
        { minutes: 10, label: 'Mini-lecture', detail: 'Set up the story before students read: the three slides and the preview in the Mini-lecture section above. Students listen and take notes; the lecture frames the question and does not answer Part C or the continuity half of Part B.' },
        { minutes: 20, label: 'Read the story', detail: 'Individual reading of all seven sections. Students write down one detail from each section that helps answer the question.' },
        { minutes: 12, label: 'Partner: build the comparison', detail: 'Partners fill the four-row chart for Egypt and Japan, then place the Ottoman Empire and Qing China. Circulate and listen for the difference between why each state acted and why the results differed.' },
        { minutes: 6, label: 'Partner: read the Charter Oath', detail: 'Partners read the source and answer its two discussion questions aloud to each other.' },
        { minutes: 6, label: 'Model the move', detail: 'Think aloud through the parallel question on Egypt: identify one way, then add one specific detail. Write the sample where students can see it.' },
        { minutes: 25, label: 'Write on your own', detail: 'Students answer Parts A, B, and C individually. No partner talk during this time.', protected: true },
        { minutes: 5, label: 'Submit', detail: 'Students copy their response from the page and paste it into the Canvas assignment, then check that all three parts arrived.' }
      ],
      wednesday: [
        { minutes: 3, label: 'Warm-up', detail: 'Students list two causes of Britain\'s industrialization from Topic 5.3. Take one answer aloud.' },
        { minutes: 2, label: 'Launch the question', detail: 'Read the question aloud.' },
        { minutes: 6, label: 'Mini-lecture', detail: 'The short version in the Mini-lecture section above: two slides, then the preview of what to watch for.' },
        { minutes: 17, label: 'Read the story', detail: 'Individual reading of all seven sections.' },
        { minutes: 6, label: 'Partner: build the comparison', detail: 'Partners fill only the first and last rows of the chart (why the state acted, and what happened to its industry in the end).' },
        { minutes: 6, label: 'Read the Charter Oath together', detail: 'Read the source aloud as a class and discuss its first question.' },
        { minutes: 4, label: 'Model the move', detail: 'Think aloud through the parallel question on Egypt.' },
        { minutes: 22, label: 'Write on your own', detail: 'Students answer Parts B and C only.', protected: true },
        { minutes: 4, label: 'Submit', detail: 'Copy, paste into Canvas, and check that both parts arrived.' }
      ]
    },

    goDeeper: [
      { text: 'Topic 5.4: Industrialization Spreads', href: '../unit-5/lesson-5-4-industrialization-spreads.html' },
      { text: 'Topic 5.6: Industrialization and Government\'s Role', href: '../unit-5/lesson-5-6-industrialization-government-and-society.html' },
      { text: 'Topic 5.8: Reactions to the Industrial Economy', href: '../unit-5/lesson-5-8-reactions-to-industrial-economy.html' },
      { text: 'eBook, Unit 5 by region: Egypt and the Ottoman Empire', href: '../ebook/unit-5.html#r5-middle-east-egypt' },
      { text: 'eBook, Unit 5 by region: China and Japan', href: '../ebook/unit-5.html#r5-east-asia-meiji' }
    ]
  },

  // ── Story Day 2 ────────────────────────────────────────────────────────────
  {
    number: 2,
    slug: 'railroad',
    title: 'Who Could Afford a Railroad?',
    question: 'Railroads, steamships, and large factories cost more than any family could pay. How did industrial societies find the energy, the materials, and the money to build them, and who gained from what they built?',
    topics: ['5.5', '5.7'],
    dates: { green: '2027-01-07', silver: '2027-01-08' },
    canvasName: '5.5 and 5.7 - Paying for the Railroad',
    deck: 'In 1830 the world\'s first railway between two cities opened in England. Building it took three things that no single family could supply: an enormous amount of energy, large amounts of iron, and more money than any small group of partners could raise. This story follows how industrial societies found all three, and who gained from the result.',

    warmup: {
      prompt: 'Last class you compared Egypt and Japan. In two or three sentences, explain one reason Japan\'s industry lasted while most of Egypt\'s factories failed.',
      note: 'This is practice. You will not turn it in.'
    },

    terms: [
      ['fossil fuel', 'a fuel, such as coal or oil, formed from the remains of plants and animals buried for millions of years'],
      ['internal combustion engine', 'an engine that burns its fuel inside its cylinders, instead of in a separate boiler as a steam engine does'],
      ['second industrial revolution', 'the new methods for making steel, chemicals, electricity, and precision machinery after about 1850'],
      ['mercantilism', 'the belief that a country grows strong by selling more to other countries than it buys from them, and that governments should use tariffs, bans, and monopolies to make that happen'],
      ['tariff', 'a tax on goods brought in from another country'],
      ['free trade', 'a policy that lets goods cross borders without heavy tariffs'],
      ['limited liability', 'a rule that limits what an investor can lose to the money the investor put into a company'],
      ['share', 'here, a small piece of ownership in a company; its owner gets part of the profits'],
      ['stock market', 'a place where people buy and sell shares in companies'],
      ['transnational business', 'a company that operates in more than one country']
    ],

    story: [
      {
        id: 'energy',
        heading: 'Energy From Underground',
        kcs: ['KC-5.1.I.B'],
        paragraphs: [
          'In 1750, almost all the energy used in the world came from muscles, wood, wind, and flowing water. Food powered the muscles of people and animals, wood provided heat, and wind and flowing water turned mills. Britain was the main exception: by 1700, England already burned coal for about half of its energy, mostly for heat. Each of these older sources had limits. A water wheel works only beside a strong stream, a forest takes decades to grow back, and a horse gets tired.',
          'Coal and oil are fossil fuels: the remains of plants and tiny sea creatures, buried for millions of years, with energy stored inside them. Machines made it possible to use that energy. In 1765, James Watt found a way to make the steam engine use far less coal, and in the 1780s he and his partner, Matthew Boulton, built engines that could turn wheels and drive factory machines. A mill no longer had to sit beside a river. Steam engines needed coal, and coal mines needed steam engines to pump out water, so each helped the other grow. By 1900, coal supplied about half of all the energy used in the world.',
          'Oil came next. In 1859, Edwin Drake drilled a well in Pennsylvania and struck oil, which was used at first mainly to make kerosene for lamps. In 1886, Carl Benz in Germany patented a car powered by an internal combustion engine that burned a fuel made from oil. Most of the changes that engine brought, such as trucks, tractors, and airplanes, came after 1900. Historians call this whole shift the fossil fuels revolution: machines let people use energy that had been stored for millions of years, far more than muscles, wood, wind, and water could provide.'
        ]
      },
      {
        id: 'second-revolution',
        heading: 'Steel, Chemicals, and Electricity',
        kcs: ['KC-5.1.I.E'],
        paragraphs: [
          'After about 1850, new methods of production created what historians call the second industrial revolution. Steel, which is stronger and tougher than ordinary iron, had been slow and costly to make. In 1856, Henry Bessemer showed that blowing air through melted iron could turn it into steel quickly. The United States made about 69,000 tons of steel in 1870 and about 10 million tons in 1900. Steel became rails, bridges, ships, and machines.',
          'Chemistry became an industry as well. In 1856, a young London chemistry student named William Perkin made a purple dye from chemicals found in coal tar, and German companies such as BASF built laboratories to invent new dyes. Electricity began to reach cities: in 1882, Thomas Edison\'s Pearl Street Station in New York began selling electric power for lighting. Precision machinery, meanwhile, could cut metal parts so exactly that one part fit any copy of the same machine. Parts made this way are called interchangeable parts, and they made it easier to build and repair machines from typewriters to locomotives.'
        ]
      },
      {
        id: 'transport',
        heading: 'Rails, Steamships, and Wires',
        kcs: ['KC-5.1.IV'],
        paragraphs: [
          'Coal and steel built the machines that moved goods, people, and news. Before railroads, heavy goods could be moved cheaply only by water, so the interiors of continents were hard to reach. The Liverpool and Manchester Railway, opened in England in 1830, was the first railway to link two cities with trains pulled by steam locomotives. Railways then spread quickly. Russia had 27 kilometers of railway in 1840 and more than 53,000 kilometers in 1900. India\'s first passenger train ran in 1853, and in 1869 the first railroad across the United States was completed.',
          'Steamships made ocean travel much faster. Under sail, emigrants from Norway took about 53 days on average for the whole trip to America. By steamship in the 1860s, the Atlantic crossing from England took about two weeks, and the fastest ships of the 1870s crossed in about a week. The telegraph sent messages as pulses of electricity along a wire. From 1866, a cable under the Atlantic Ocean carried messages between Europe and North America in minutes rather than weeks.',
          'Together, these technologies opened the interiors of continents to trade and settlement. In 1870, wheat cost 57.6 percent more in Liverpool, England, than in Chicago; by 1913, just after the period of this story, the gap was only 15.6 percent, because wheat grown in the middle of North America could now be carried cheaply to British markets. People moved too. About 55 million Europeans moved to the Americas and Australia between 1850 and the start of World War I in 1914, and millions of Indians and Chinese moved to Southeast Asia and the lands around the Indian Ocean.'
        ]
      },
      {
        id: 'money',
        heading: 'Paying for It',
        kcs: ['KC-5.1.III.B'],
        paragraphs: [
          'A railway or a steamship line cost far more than a family or a few partners could pay. In the early 1800s, most British businesses were owned by one family or a small partnership, and if a partnership failed, each partner could lose his house and savings to pay its debts. Industry needed a way to gather money from many people. Three practices in banking and finance made that possible.',
          'The first practice was selling shares, small pieces of ownership in a company, to many investors at once. Each British railway company needed its own act of Parliament, which allowed it to raise money from many shareholders and to buy the land for its line. That is how the railways of the 1830s and 1840s were paid for. During a railway boom in the 1840s, crowds of British investors rushed to buy railway shares. Investors could also sell their shares to someone else on the stock market, so their money was not locked up for good.',
          'The second practice was limited liability. Laws passed in 1855 and 1856 let almost any group of investors form a company in which they could lose only the money they had put in, not everything they owned. With less to lose, many more people with modest savings were willing to invest.',
          'The third practice was banking that crossed borders. Banks lent money to companies, exchanged one country\'s money for another\'s, and paid bills between ports thousands of miles apart.',
          'As trade and production stretched around the world, some businesses grew to match. The Hongkong and Shanghai Banking Corporation, known today as HSBC, opened in Hong Kong in 1865 to finance trade along the China coast, and by 1900 it worked in 16 countries and territories. In England, William Lever built a soap company with oils from tropical plants and in 1890 turned it into a limited company (one with limited liability). The company later sold shares to the public. In the late 1890s, his company, Lever Brothers, opened soap works in Australia and the United States. Companies like these, which operate in more than one country, are called transnational businesses.'
        ]
      },
      {
        id: 'rules',
        heading: 'New Rules for Trade',
        kcs: ['KC-5.1.III.A'],
        paragraphs: [
          'Under mercantilism, European governments had tried to grow strong by selling more than they bought. They taxed imports, banned some foreign goods, and gave a few companies the sole right to trade in a region. In 1776, the Scottish thinker Adam Smith attacked these rules in The Wealth of Nations. Smith argued that if another country could make a good more cheaply, a nation should buy it and have its own workers make what they made best. Later writers called this approach laissez-faire, a French phrase meaning roughly "let them do it."',
          'Smith\'s ideas spread slowly, and other pressures mattered as much as his arguments. Britain\'s Corn Laws (in Britain, "corn" meant grain such as wheat) kept out cheap foreign grain to protect landowners, who sat in Parliament. A law of 1815 banned foreign wheat until British prices rose very high. In 1838, factory owners and merchants in Manchester began a campaign against the Corn Laws, arguing that cheap bread would help workers and that countries that sold grain to Britain could afford to buy British cloth. When a disease destroyed much of Ireland\'s potato crop in 1845 and famine began, Prime Minister Robert Peel decided the Corn Laws had to go. The campaigners used Smith\'s arguments. Smith\'s ideas, the famine, and pressure from manufacturers together persuaded Parliament, and it repealed (canceled) the Corn Laws in 1846. A policy of trading without heavy tariffs is called free trade. By 1860, Britain had ended its tariffs on imported factory goods. That same year, Britain and France agreed to cut tariffs on each other\'s goods, and similar treaties soon followed across Western Europe. Not every country followed: from 1879, Germany placed tariffs on imported grain and iron again, and the United States kept its tariffs high.'
        ]
      },
      {
        id: 'who-gained',
        heading: 'Who Gained?',
        kcs: ['KC-5.1'],
        paragraphs: [
          'Factories kept improving the ways they made goods, so goods became more available, more affordable, and more varied. By 1815, the roughest cotton yarn cost about one-third of what it had cost in the early 1780s. That is true even after counting the rise in most other prices. Soap that grocers had once cut from long bars now came in wrapped bars with brand names, and ships and railways brought tea, fruit, and wheat from distant places to city markets.',
          'Not everyone gained equally. In Britain, one careful estimate finds that working families\' standard of living, meaning how well they could afford to eat, dress, and live, rose by less than 15 percent from the 1780s to the 1850s, although most historians agree it rose much faster from about 1860 to 1900. Many city workers remained poor, and many of the people who grew the cotton, palm oil, and tea that industry used did not share in the gains. In short, industrial capitalism, an economy in which private owners run businesses for profit, raised standards of living, but slowly and unequally, and not for everyone.'
        ]
      }
    ],

    partner: {
      title: 'Rank the Technologies',
      intro: 'With a partner, rank these five technologies from most to least important in changing the world between 1750 and 1900: the steam engine, the railroad, the steamship, the telegraph, and the internal combustion engine.',
      steps: [
        { text: 'Agree on a ranking and write it down.', short: 'Agree on your first and last choices and write them down.' },
        'For your first choice, write one sentence that explains its effect, using a specific detail from the story.',
        'For your last choice, write one sentence that explains why you ranked it last. (Hint: check when its biggest effects arrived.)',
        'Then answer together: which of the three practices in "Paying for It" do you think mattered most for building railroads, and why?'
      ],
      shortNote: 'Short Wednesday: skip step 4.'
    },

    sources: [
      {
        id: 'smith',
        title: 'Adam Smith, The Wealth of Nations, 1776',
        intro: 'Adam Smith was a Scottish thinker and former professor who wrote about how countries grow rich. In The Wealth of Nations he attacked what he called "the mercantile system": the tariffs, bans, and monopolies that European governments used to control trade. These are two short passages from Book IV, chapter 2, and one sentence from chapter 8, in his own words.',
        text: [
          'It is the maxim of every prudent master of a family, never to attempt to make at home what it will cost him more to make than to buy. The tailor does not attempt to make his own shoes, but buys them of the shoemaker. The shoemaker does not attempt to make his own clothes, but employs a tailor. ...',
          'What is prudence in the conduct of every private family, can scarce be folly in that of a great kingdom. If a foreign country can supply us with a commodity cheaper than we ourselves can make it, better buy it of them with some part of the produce of our own industry, employed in a way in which we have some advantage. ...',
          'Consumption is the sole end and purpose of all production; and the interest of the producer ought to be attended to, only so far as it may be necessary for promoting that of the consumer.'
        ],
        words: 'maxim: a rule to live by; buys them of: buys them from; prudent: sensible and careful; master of a family: the head of a household; prudence: good sense; scarce be folly: can hardly be foolish; commodity: a good for sale; produce of our own industry: what our own work makes; employed in a way in which we have some advantage: used in work we do better than others; consumption: buying and using goods; the sole end and purpose: the only goal; attended to: cared about; interest: benefit; producer: maker; consumer: buyer.',
        shortNote: 'Short Wednesday: your class reads this source aloud together.',
        attribution: 'Adam Smith, An Inquiry into the Nature and Causes of the Wealth of Nations (London, 1776), Book IV, chapter 2 (two passages, shortened) and chapter 8 (one sentence), from the public-domain text at Project Gutenberg.',
        from: 'Topic 5.7, Primary Source',
        partnerQuestions: [
          'Explain the tailor and shoemaker example in your own words. What rule is Smith drawing from it?',
          'Smith says the buyer matters more than the maker. Using the story, explain why factory owners in Manchester in the 1840s might agree with him, and why British landowners might not.'
        ]
      }
    ],

    response: {
      kind: 'saq',
      heading: 'Your Response',
      intro: 'Answer each part on your own, in complete sentences, using the story, and the source where a part asks for it. Each part needs one clear answer supported by a specific historical detail.',
      // Part B assesses Topic 5.5 and Parts A and C Topic 5.7. The Wednesday
      // version keeps B and C so a short day still assesses both topics.
      sourceId: 'smith',
      parts: [
        { label: 'A', topic: '5.7', prompt: 'Describe Adam Smith\'s argument about trade in the passages from The Wealth of Nations.', wednesday: false },
        { label: 'B', topic: '5.5', prompt: 'Explain ONE way railroads, steamships, or the telegraph changed trade or migration in the 1800s.', wednesday: true },
        { label: 'C', topic: '5.7', prompt: 'Explain ONE way new practices in banking and finance made it possible to build large and costly projects such as railroads.', wednesday: true }
      ]
    },

    modelIt: {
      move: 'Explain: state the change, then show how it happened, using "because" or "which allowed."',
      prompt: 'Explain ONE way the steam engine changed where factories could be built.',
      sample: 'The steam engine allowed factories to be built away from rivers. Early mills used water wheels, so they had to sit beside a fast stream, but after Watt and Boulton built engines that could turn wheels in the 1780s, a mill could run on coal wherever coal could be brought, which is why cotton mills crowded into towns such as Manchester.'
    },

    evidence: [
      'Watt and Boulton\'s engines, coal supplying about half the world\'s energy by 1900, Drake\'s oil well, and Benz\'s car (KC-5.1.I.B)',
      'Bessemer steel and United States steel output, Perkin\'s dye and BASF, Pearl Street Station, and interchangeable parts (KC-5.1.I.E)',
      'The Liverpool and Manchester Railway, Russian and Indian railways, steamships, the Atlantic cable, the Liverpool and Chicago wheat prices, and migration figures (KC-5.1.IV)',
      'Railway companies\' acts of Parliament and the railway share boom of the 1840s, the limited liability laws of 1855 and 1856, cross-border banking, HSBC, and Lever Brothers\' works abroad (KC-5.1.III.B)',
      'Adam Smith, the Corn Law of 1815, the Anti-Corn Law campaign, the repeal of 1846, the end of tariffs on factory goods by 1860, the 1860 treaty with France, and Germany\'s return to tariffs from 1879 (KC-5.1.III.A)',
      'Falling cloth prices, branded goods, and the slow rise of working families\' standard of living (KC-5.1)'
    ],

    plan: {
      regular: [
        { minutes: 5, label: 'Warm-up', detail: 'Students explain in writing one reason Japan\'s industry lasted while Egypt\'s mostly failed. Take two answers aloud; do not collect.' },
        { minutes: 3, label: 'Launch the question', detail: 'Read the question aloud and ask: what would you need to build a railroad in 1830? List student answers under three headings: energy, materials, money.' },
        { minutes: 24, label: 'Read the story', detail: 'Individual reading of all six sections. Students sort details into the three headings as they read.' },
        { minutes: 12, label: 'Partner: rank the technologies', detail: 'Partners complete the ranking and the four steps. Ask two pairs with different first choices to explain their reasoning to the class.' },
        { minutes: 8, label: 'Partner: read Adam Smith', detail: 'Partners read the source and answer its two discussion questions aloud to each other.' },
        { minutes: 6, label: 'Model the move', detail: 'Think aloud through the parallel question on the steam engine: state the change, then show how it happened. Write the sample where students can see it.' },
        { minutes: 27, label: 'Write on your own', detail: 'Students answer Parts A, B, and C individually. No partner talk during this time.', protected: true },
        { minutes: 5, label: 'Submit', detail: 'Students copy their response from the page and paste it into the Canvas assignment, then check that all three parts arrived.' }
      ],
      wednesday: [
        { minutes: 3, label: 'Warm-up', detail: 'Students explain one reason Japan\'s industry lasted. Take one answer aloud.' },
        { minutes: 2, label: 'Launch the question', detail: 'Read the question aloud and name the three needs: energy, materials, money.' },
        { minutes: 20, label: 'Read the story', detail: 'Individual reading of all six sections.' },
        { minutes: 6, label: 'Partner: rank the technologies', detail: 'Partners agree on a first and a last choice only, with one reason for each.' },
        { minutes: 6, label: 'Read Adam Smith together', detail: 'Read the source aloud as a class and discuss its first question.' },
        { minutes: 4, label: 'Model the move', detail: 'Think aloud through the parallel question on the steam engine.' },
        { minutes: 25, label: 'Write on your own', detail: 'Students answer Parts B and C only.', protected: true },
        { minutes: 4, label: 'Submit', detail: 'Copy, paste into Canvas, and check that both parts arrived.' }
      ]
    },

    goDeeper: [
      { text: 'Topic 5.5: Technology of the Industrial Age', href: '../unit-5/lesson-5-5-technology-of-industrialization.html' },
      { text: 'Topic 5.7: Economic Developments and Innovations', href: '../unit-5/lesson-5-7-economic-developments-and-innovations.html' },
      { text: 'eBook, Unit 5 by region: Britain, the factory and steam', href: '../ebook/unit-5.html#r5-britain-factory' },
      { text: 'eBook, Unit 5 by region: Britain, free trade and new tools of business', href: '../ebook/unit-5.html#r5-britain-free-trade' }
    ]
  },

  // ── Story Day 3 ────────────────────────────────────────────────────────────
  {
    number: 3,
    slug: 'industrial-city',
    title: 'Who Gained From the Industrial City?',
    question: 'To what extent did industrialization change people\'s lives between 1750 and 1900?',
    topics: ['5.8', '5.9', '5.10'],
    dates: { green: '2027-01-11', silver: '2027-01-12' },
    canvasName: '5.8 to 5.10 - Industrial City Argument',
    deck: 'Industry created new social classes, changed women\'s work, and filled cities faster than they could be built. People responded by forming unions, imagining new kinds of society, and passing reforms. Today you study those changes, weigh them against what stayed the same, and write your own argument about how much industrialization changed people\'s lives.',

    warmup: {
      prompt: 'Over the last two classes you studied the spread of factories and the money and technology behind them. Name one thing that changed a great deal between 1750 and 1900, and one thing that stayed the same.',
      note: 'This is practice. You will not turn it in, but you may use it in your argument.'
    },

    terms: [
      ['social hierarchy', 'a ranking of groups in a society from top to bottom'],
      ['middle class', 'factory owners, merchants, bankers, and professionals such as doctors, managers, and clerks, whose place came from money and education rather than land or birth'],
      ['industrial working class', 'people who owned no land or tools and lived on the wages they earned in mills, mines, and workshops'],
      ['separate spheres', 'the idea that men belonged in the world of work and politics and women belonged in the home'],
      ['urbanization', 'the growth of cities as people move from the countryside to towns'],
      ['labor union', 'a group of workers who bargain with their employer together and may strike when bargaining fails'],
      ['socialism', 'the idea that land, factories, and other means of producing wealth should be owned and run in common, for everyone'],
      ['communism', 'Karl Marx\'s name for a future society with no private ownership of factories and land and no social classes'],
      ['reform', 'a change to a law or system that fixes a problem without overthrowing the government']
    ],

    // Day 3 is read as a jigsaw: Partner A reads the first three sections,
    // Partner B the next three, and everyone reads the last one together.
    jigsaw: { A: ['ladder', 'women', 'cities'], B: ['unions', 'socialism', 'reform'], together: ['weigh'] },

    story: [
      {
        id: 'ladder',
        heading: 'A New Ladder of Rank',
        kcs: ['KC-5.1.VI.A'],
        paragraphs: [
          'In 1750, most people in Britain, as almost everywhere, lived in the countryside, and society was a ladder of rank, or social hierarchy. At the top were landowning families whose wealth and titles came from inherited land. Below them were farmers, craftsmen, and laborers. Industry did not throw this ladder away. It added new rungs and moved people up and down.',
          'Industry made two groups larger and more important than ever before. The first was the middle class: factory owners, merchants, and bankers, along with engineers, doctors, lawyers, managers, and clerks. Their place in society came from the money they earned and the education they paid for, not from land or titles, and they gained political power as well. Britain\'s Reform Act of 1832 gave the vote to most middle-class men in the towns. The second group was the industrial working class: people who owned no land and no tools and lived on the wages they earned in mills, mines, docks, and workshops, at hours the employer set.',
          'The old landed families did not disappear. They kept their land, their titles, and much of their power. In 1900, Britain\'s prime minister, Lord Salisbury, was the head of a noble family with large estates.'
        ]
      },
      {
        id: 'women',
        heading: 'Women\'s Work, Divided by Class',
        kcs: ['KC-5.1.VI.B'],
        paragraphs: [
          'Women and children had always worked. What changed was where they worked, and that depended on their social class. In working-class families, one wage was rarely enough to pay for rent and food, so women, and often children, took wage-earning jobs. A survey of British textile factories in 1833 found that women and girls made up a majority of the workers in most kinds of mill. Even more women worked as servants in other people\'s homes. Domestic service was the largest single job for women in Britain. The same pattern appeared wherever industry spread: in Japan in 1900, about 62 percent of the workers in private factories were women, most of them young women in textile mills.',
          'In middle-class families, the husband\'s earnings were usually enough, so wives were increasingly expected to stay out of paid work and to run the home and raise the children. Historians call this idea separate spheres. In 1861, Isabella Beeton published a best-selling guide for middle-class wives, The Book of Household Management, which compared the woman who ran a household to "the commander of an army." The servants a middle-class wife directed were mostly working-class women, so a middle-class home depended on the paid work of working-class women. Women who worked for wages were usually paid less than men, and women of every class had fewer legal rights than men.'
        ]
      },
      {
        id: 'cities',
        heading: 'Cities That Could Not Keep Up',
        kcs: ['KC-5.1.VI.C'],
        paragraphs: [
          'The fastest change of all was where people lived. The growth of cities is called urbanization. Manchester, England\'s great cotton town, had about 23,000 people in 1773, about 70,000 in 1801, and more than 300,000 by 1851, counting the larger area the city then covered. The 1851 census found, for the first time, that more than half the people of England and Wales lived in towns.',
          'No city was prepared for growth that fast. Coal smoke hung over the new industrial towns, and waste ran into the rivers. Many wages barely paid the rent, and whole families lived in a single room or a damp cellar. The new streets often had no sewers, no clean water, and no garbage collection, so diseases spread through dirty water and crowded rooms. Cholera killed about 53,000 people in England and Wales in 1848 and 1849. In the 1840s, a baby born in Manchester could expect to live only about 25 to 28 years on average, compared with about 40 to 42 years for England and Wales as a whole. The average was low because so many babies and young children died. Arrests for crime also rose, although historians note that part of the rise came from new police forces catching more offenders. The same problems appeared wherever industry drew people in. In New York in 1890, the reporter Jacob Riis wrote that three-fourths of the city\'s people lived in tenements, crowded apartment buildings for poor renters.'
        ]
      },
      {
        id: 'unions',
        heading: 'Workers Organize',
        kcs: ['KC-5.1.V.A'],
        paragraphs: [
          'A single worker who asked for more pay could simply be fired, so workers looked for strength in numbers by forming labor unions. At first, in Britain, joining together to demand higher wages was a crime under the Combination Acts of 1799 and 1800. Parliament repealed (canceled) those laws in 1824, but the risks remained. In 1834, six farm laborers from the village of Tolpuddle were sentenced to seven years in a prison colony in Australia for swearing a secret oath when they formed a union. Huge protests followed, and the six men were pardoned in 1836. Workers and their allies also pressed Parliament for laws to protect them. In 1847, after years of campaigning, Parliament limited women and young people in textile mills to ten hours of work a day.',
          'Unions grew stronger. In 1868 British unions formed a national body, the Trades Union Congress, and a law of 1871 gave unions full legal protection and protected their funds. Unions fought for better working conditions, shorter hours, and higher wages. Workers also built political movements and parties. The Chartists, a British movement of the 1830s and 1840s, demanded the vote for every man over 21. In Germany, two workers\' parties united in 1875, and in 1890 the party took the name Social Democratic Party. In Britain, the Labour Party took its name in 1906. Many of these parties wanted more than better pay. They wanted a different kind of society altogether.'
        ]
      },
      {
        id: 'socialism',
        heading: 'Imagining a Different Society',
        kcs: ['KC-5.3.IV.A.ii'],
        paragraphs: [
          'Some people did not want to fix the factory system. They wanted to replace it. In the 1820s and 1830s, followers of Robert Owen, a mill manager who had given his workers shorter hours and a school for their children, began to call their ideas socialism: the belief that land, factories, and the other means of producing wealth should be owned and run in common rather than by private owners for profit.',
          'In 1848, two German writers, Karl Marx and Friedrich Engels, published The Communist Manifesto. Marx argued that industry was splitting society into two hostile classes, the owners of factories and the workers who owned nothing but their labor. He predicted that the workers would one day overthrow the owners, end private ownership of factories and land, and create a society without classes, which he called communism. No revolution of the kind Marx predicted won lasting power in an industrial country before 1900. His ideas spread through workers\' parties instead. In 1891, Germany\'s Social Democrats adopted a program based on Marx\'s ideas, while continuing to compete in elections.'
        ]
      },
      {
        id: 'reform',
        heading: 'Fixing the Worst of It',
        kcs: ['KC-5.1.V.D'],
        paragraphs: [
          'Not every call for change came from workers. Governments, organizations, and individuals promoted reforms, changes to laws and systems that fixed problems without overthrowing the government. Britain saw four kinds. Political reform: the Reform Acts of 1867 and 1884 gave the vote to many working men, although no woman could vote in a British national election until 1918. Social reform: a Factory Act of 1833 banned children under nine from working in most textile mills and sent inspectors to enforce the law, and a law of 1842 stopped women, girls, and boys under ten from working inside mines. Educational reform: the Education Act of 1870 set up public elementary schools, and from 1880 children had to attend. Urban reform: after the River Thames, which carried London\'s sewage, smelled so foul in the hot summer of 1858 that it was called the "Great Stink," London built a vast new system of sewers.',
          'Sometimes a government reformed in order to defeat its critics. In Germany, Chancellor Otto von Bismarck banned socialist groups in 1878 and then gave workers health insurance in 1883, accident insurance in 1884, and old-age pensions in 1889. He hoped, in part, to win workers away from the socialists.'
        ]
      },
      {
        id: 'weigh',
        heading: 'Weighing the Change',
        kcs: ['KC-5.1', 'KC-5.1.IV'],
        paragraphs: [
          'Between 1750 and 1900, industrialization changed how goods were made, how far they traveled, where people lived, and how society was ranked. Railroads and steamships carried goods and people farther than ever before, the telegraph carried news faster than ever before, and goods became cheaper and more varied. New classes formed, and workers, reformers, and governments changed laws that had stood for generations.',
          'Some things continued. Landed families kept much of their wealth and power. Women of every class had fewer rights than men, and women who earned wages were usually paid less. Most of the world\'s people still lived in the countryside, and many city workers remained poor in 1900. Standards of living rose, but slowly and unequally, and not for everyone. To decide how much industrialization changed people\'s lives, you must weigh the evidence of change against the evidence of continuity, and decide which mattered more for the people you are writing about.'
        ]
      }
    ],

    partner: {
      title: 'Teach Your Partner',
      intro: 'Today you and your partner split the story. Partner A reads "A New Ladder of Rank," "Women\'s Work, Divided by Class," and "Cities That Could Not Keep Up." Partner B reads "Workers Organize," "Imagining a Different Society," and "Fixing the Worst of It." Then teach each other.',
      steps: [
        'While you read, write down two pieces of evidence of change and one piece of evidence of continuity from your sections. If your sections show little continuity, look for who did not gain, such as who still could not vote.',
        'Teach your partner your three pieces of evidence. Your partner writes them down.',
        { text: 'Read "Weighing the Change" and the Wallace source aloud with your class.', short: 'Read the Wallace source aloud with your class. Read "Weighing the Change" on your own if there is time.' },
        'Before you write on your own, tell your partner your claim in one or two sentences. Your partner asks you one question about it.'
      ]
    },

    sources: [
      {
        id: 'wallace',
        title: 'Alfred Russel Wallace, The Wonderful Century, 1898',
        intro: 'Alfred Russel Wallace was a British naturalist who worked out the theory of evolution by natural selection on his own, separately from Charles Darwin. In 1898, near the end of the century, he wrote a book weighing the century\'s "Successes" and its "Failures." Some of his views were unusual. He counted vaccination among the century\'s failures, a view most scientists rejected, and he believed that land should not be privately owned. Read him as a strong critic of his own time, not a neutral judge. The first passage is from his preface; the second opens a chapter he called "The Demon of Greed."',
        text: [
          'A comparative estimate of the number and importance of these achievements leads to the conclusion that not only is our century superior to any that have gone before it, but that it may be best compared with the whole preceding historical period. ... But this is only one side of the shield. Along with these marvellous Successes — perhaps in consequence of them — there have been equally striking Failures, some intellectual, but for the most part moral and social.',
          'One of the most prominent features of our century has been the enormous and continuous growth of wealth, without any corresponding increase in the well-being of the whole people ...'
        ],
        words: 'comparative estimate: a comparison; superior to: better than; the whole preceding historical period: all of history before it; one side of the shield: one side of the story; in consequence of: as a result of; prominent features: important characteristics; corresponding increase: a matching rise; well-being: health and comfort; intellectual: about ideas; moral: about right and wrong.',
        shortNote: 'Short Wednesday: your class reads this source aloud together and talks through the question below.',
        classRead: true,
        shortQuestion: 1,
        attribution: 'Alfred Russel Wallace, The Wonderful Century: Its Successes and Its Failures (New York: Dodd, Mead and Company, 1898), Preface and chapter XX, p. 343, from the Cornell University Library copy at the Internet Archive.',
        from: 'Topic 5.10, Primary Source',
        partnerQuestions: [
          'What does Wallace claim about how much his century changed? Which phrase shows how big he thinks the change was?',
          'What does Wallace claim about who gained from the new wealth? Name one piece of evidence from today\'s story that supports him and one that does not.'
        ]
      }
    ],

    response: {
      kind: 'argument',
      heading: 'Your Argument',
      intro: 'Write this argument on your own. "To what extent" asks how much: decide how big the change was, for whom, and what stayed the same. Use evidence from today\'s story and the Wallace source. In Steps 3 and 4 you may also use evidence from the last two classes. Your claim may be one or two sentences. Every other step should be at least two complete sentences.',
      prompt: 'Evaluate the extent to which industrialization changed people\'s lives between 1750 and 1900.',
      parts: [
        { label: '1', name: 'Your claim', prompt: 'Answer the question with a claim that says how much industrialization changed people\'s lives, and for whom. Avoid "it changed a lot" without saying how or for whom.', wednesday: true },
        { label: '2', name: 'Evidence of change', prompt: 'Give one specific piece of evidence from "A New Ladder of Rank," "Women\'s Work, Divided by Class," or "Cities That Could Not Keep Up" that shows a change, and explain what it shows.', wednesday: true },
        { label: '3', name: 'Evidence of continuity', prompt: 'Give one specific piece of evidence that shows something stayed the same, and explain what it shows.', wednesday: true },
        { label: '4', name: 'Your reasoning', prompt: 'Explain why your evidence supports your claim. Which mattered more for the people you wrote about, the change or the continuity, and why? Include one response to industrialization from today\'s story, such as a union, socialism, or a reform, and explain what caused it.', wednesday: false }
      ]
    },

    modelIt: {
      move: 'A claim that answers "to what extent": say how much, for whom, and what stayed the same.',
      prompt: 'To what extent did railroads change trade between 1830 and 1900?',
      sample: 'Railroads greatly changed trade for farmers and merchants far from rivers, because they could now send heavy goods cheaply from the interiors of continents to distant markets, but goods crossing oceans still moved by ship.'
    },

    evidence: [
      'The middle class and the industrial working class beside the landed families, the Reform Act of 1832, and Lord Salisbury in 1900 (KC-5.1.VI.A)',
      'The 1833 factory survey, domestic service, women in Japan\'s factories in 1900, separate spheres, and Isabella Beeton (KC-5.1.VI.B)',
      'Manchester\'s growth, the 1851 census, cholera deaths, life expectancy in Manchester, crime, and Jacob Riis on New York (KC-5.1.VI.C)',
      'The Combination Acts, Tolpuddle, the Ten Hours Act of 1847, the Trades Union Congress, the Chartists, and the German and British workers\' parties (KC-5.1.V.A)',
      'Robert Owen, The Communist Manifesto, and the German Social Democrats\' program of 1891 (KC-5.3.IV.A.ii)',
      'The Reform Acts of 1867 and 1884, the Factory and Mines Acts, the Education Act of 1870, London\'s sewers, and Bismarck\'s insurance laws (KC-5.1.V.D)',
      'Wallace, The Wonderful Century, 1898, and evidence from Story Days 1 and 2 (Unit 5 review, Topic 5.10)'
    ],

    plan: {
      regular: [
        { minutes: 4, label: 'Warm-up', detail: 'Students write one big change and one continuity from the last two classes. Tell them they may use it in today\'s argument.' },
        { minutes: 3, label: 'Launch the question', detail: 'Read the question aloud. Explain that "to what extent" asks how much, and that a strong answer weighs change against continuity.' },
        { minutes: 16, label: 'Jigsaw reading', detail: 'Partner A reads the first three sections and Partner B the next three. Each writes two pieces of evidence of change and one of continuity.' },
        { minutes: 10, label: 'Teach your partner', detail: 'Partners teach each other their evidence, so both leave with six pieces.' },
        { minutes: 8, label: 'Read the last section and Wallace together', detail: 'Read "Weighing the Change" and the Wallace source aloud as a class and discuss its two questions.' },
        { minutes: 4, label: 'Model a claim', detail: 'Think aloud through the parallel question on railroads: say how much, for whom, and what stayed the same. Write the sample where students can see it. Partners then say their claims to each other in one sentence.' },
        { minutes: 40, label: 'Write your argument', detail: 'Protected time. Every student writes all four steps alone, in silence. Do not shorten this block if earlier steps run long; shorten the shared reading instead.', protected: true },
        { minutes: 5, label: 'Submit', detail: 'Students copy their argument from the page and paste it into the Canvas assignment, then check that all four steps arrived.' }
      ],
      wednesday: [
        { minutes: 2, label: 'Warm-up', detail: 'Students write one big change and one continuity from the last two classes.' },
        { minutes: 2, label: 'Launch the question', detail: 'Read the question aloud and explain "to what extent."' },
        { minutes: 13, label: 'Jigsaw reading', detail: 'Partner A and Partner B each read their three sections and write their evidence.' },
        { minutes: 7, label: 'Teach your partner', detail: 'Partners trade evidence.' },
        { minutes: 5, label: 'Read Wallace together', detail: 'Read the Wallace source aloud and discuss its second question. Students read "Weighing the Change" on their own if time allows.' },
        { minutes: 3, label: 'Model a claim', detail: 'Think aloud through the parallel question on railroads.' },
        { minutes: 34, label: 'Write your argument', detail: 'Protected time. Students write steps 1 to 3 alone, in silence. Do not shorten this block.', protected: true },
        { minutes: 4, label: 'Submit', detail: 'Copy, paste into Canvas, and check that all three steps arrived.' }
      ]
    },

    goDeeper: [
      { text: 'Topic 5.8: Reactions to the Industrial Economy', href: '../unit-5/lesson-5-8-reactions-to-industrial-economy.html' },
      { text: 'Topic 5.9: Society and the Industrial Age', href: '../unit-5/lesson-5-9-society-and-the-industrial-age.html' },
      { text: 'Topic 5.10: Continuity and Change in the Industrial Age', href: '../unit-5/lesson-5-10-continuity-and-change-in-the-industrial-age.html' },
      { text: 'eBook, Unit 5 by region: Britain, new classes and the city', href: '../ebook/unit-5.html#r5-britain-classes' },
      { text: 'eBook, Unit 5 by region: Britain, calls for change', href: '../ebook/unit-5.html#r5-britain-calls' }
    ]
  }
];

module.exports = { DAYS, REGULAR_MINUTES, WEDNESDAY_MINUTES };
