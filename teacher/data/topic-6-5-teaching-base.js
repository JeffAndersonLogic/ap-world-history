/*
 * Topic 6.5 canonical Teaching OS source.
 * CED: Fall 2026 p. 120 (scripts/lib/ced-source/unit-6.js). Learning objective
 * E: explain how various economic factors contributed to the development of
 * the global economy from 1750 to 1900. KC-5.2.I.E and KC-5.1.II.C. Reasoning
 * process: Causation. Suggested skill: 4.B Contextualization (printed in the
 * CED under the label "Sourcing and Situation"; see the source file's header).
 * Illustrative examples (optional, "not in any way ... required"): Britain and
 * France in China through the Opium Wars; the Port of Buenos Aires built with
 * British firms' support; opium from the Middle East or South Asia to China;
 * cotton from South Asia and Egypt to Britain and Europe; palm oil from
 * sub-Saharan Africa to Europe; copper in Chile. The story uses five of the
 * six; copper is in the notes on the cotton slide only, because historians
 * debate how far British merchants and smelters controlled it before 1900
 * (story draft, section 1; review pass 1, 2026-12-13).
 * Story: docs/TOPIC-6-5-STORY-DRAFT.md, approval delegated to the independent
 * reviewer loop (Jeff's standing rule of 2026-10-12). First & 10 "Who Set the
 * Terms?" is written from the same story, and this deck retells it.
 * Spine: whoever set the terms of trade kept the advantage, and an industrial
 * power could set them without ever raising its flag.
 * Wall version: No flag needed. Guns, loans and control of the trade set the
 * terms, and whoever set the terms kept the advantage.
 * Retelling slide: the three-questions table (phase 'retell').
 *
 * Built in the lesson shape (docs/PRESENTATION-AUTHORING.md section 7), with
 * Topics 4.4 and 6.4 as the models: `outline` is the teaching outline the
 * briefing opens on; a road map before the First & 10 shows the same section
 * headers; every story slide's eyebrow names its section; no projected slide
 * carries a minute count; the myths live in `outline.watch` and the retelling
 * notes; one Work Time launch pad follows the retelling slide.
 *
 * 4.B is modeled on the Treaty of Nanjing (phase 'context'), because the Skill
 * Builder asks students to contextualize the Buenos Aires docks themselves.
 *
 * Class dates: none on the schedule yet (it ends at the Semester 1 Final,
 * 2026-12-18). Required modules (story draft call 11): 02 First & 10, 05 Skill
 * Builder, 06 Checkpoint 1, 07 Evidence Lab and 10 Checkpoint 2; the Primary
 * Source (the Treaty of Nanjing) and the BeInTheRoom (The Port Vote) are
 * optional. When the schedule lists 6.5, its modules must match
 * outline.required and the Work Time pad.
 *
 * Pictures: two real objects, both copies in assets/images/commons/ with
 * credits in its manifest: Edward Duncan's 1843 print of the Nemesis at
 * Anson's Bay (1841) and a photograph of Dock 1 of the Madero port in Buenos
 * Aires about 1900. (Trotin's 1869 Suez Canal medal was dropped from slide 16
 * in review pass 3: too small to read in the case-file layout.) No AI picture is used (no image key in this build); the
 * prompts wait in docs/TOPIC-6-5-IMAGE-PROMPTS.md. Pictures and credits:
 * topic-6-5-presentation-assets.js.
 */
window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '6.5',
    minutes: 90,
    title: 'Economic Imperialism',
    subtitle: 'No flag needed. Whoever set the terms kept the advantage.',
    essentialQuestion: 'How did industrial countries and their companies come to control the trade of places they did not rule, and how did that shape the world economy between 1750 and 1900?',
    apFocus: 'Causation, with Contextualization 4.B',
    endTarget: 'Students can explain economic imperialism: industrial states and businesses within them controlling the trade or money of places they did not rule, primarily in Asia and Latin America (KC-5.2.I.E), with China after the Opium Wars and the port of Buenos Aires as their cases. They can explain how the trade in some commodities (opium, cotton, palm oil) was organized so that merchants and companies in Europe and the United States held the profitable steps (KC-5.1.II.C). They can explain, for any case, the economic push, the tool and who set the terms (learning objective E, Causation). And they can contextualize one event inside the bigger story that explains it (4.B).'
  },

  priorities: {
    must: [
      'Answer the objective with a causal chain for every case: the economic push, the tool, and who set the terms.',
      'Teach KC-5.2.I.E with both of its cases, China after the Opium Wars and the port of Buenos Aires, and the word "primarily": mostly Asia and Latin America, not only.',
      'Teach KC-5.1.II.C with opium, cotton and palm oil: who controlled the ships, the loans, the markets and the factories. "Some commodities", not all.',
      'Land the spine with the three-questions table: no flag needed; whoever set the terms kept the advantage.'
    ],
    should: [
      'Model 4.B once on the Treaty of Nanjing: the event, the bigger story, the connection. Students contextualize the Buenos Aires docks themselves in the Skill Builder.',
      'Keep both halves of Argentina: its own leaders invited the British money and its landowners gained, and the loans, ships and biggest profits were British. Historians still argue whether it was empire.',
      'Correct the myths on the retelling slide: "economic imperialism means no force"; "China became a colony"; "Argentina was a British colony"; "the Opium War was only about drugs"; "every commodity trade worked this way."'
    ],
    could: [
      'Point students who want more depth to the deep reading, "Control Without a Flag."',
      'Offer the Primary Source (the Treaty of Nanjing) or the BeInTheRoom, The Port Vote, as early-finisher options.'
    ]
  },

  outline: {
    required: ['02 First & 10', '05 Skill Builder', '06 Checkpoint 1', '07 Evidence Lab', '10 Checkpoint 2'],
    sections: [
      { label: 'I', title: 'A trade without a flag', kc: 'KC-5.2.I.E', points: [
        'The push: factories need buyers and raw materials; banks have money to lend',
        'Economic imperialism: control of trade or money without ruling',
        '"Primarily in Asia and Latin America": mostly, not only',
        'Three questions: the push, the tool, who set the terms'
      ] },
      { label: 'II', title: 'Tea, silver and opium', kc: 'KC-5.1.II.C', points: [
        'Tea for Britain, paid in silver; China wanted few British goods',
        'East India Company opium: grown in Bengal, sold at auction in Calcutta',
        'Smuggled in by private merchants; American merchants carried Ottoman opium',
        'About 4,000 chests a year (1790) to about 40,000 (late 1830s)',
        'Lin Zexu seizes more than 20,000 chests, 1839',
        'First Opium War, 1839 to 1842: steam warships, the Nemesis'
      ] },
      { label: 'III', title: 'The unequal treaties', kc: 'KC-5.2.I.E', points: [
        'Nanjing, 1842: five ports, Hong Kong, $21 million, Canton system ended, a fixed tariff',
        'Model 4.B on Nanjing',
        '1843: low tariffs, extraterritoriality, equal treatment with any other power',
        'Second Opium War, 1856 to 1860: Britain and France; eleven more ports; opium legal',
        'China kept its emperor and its government'
      ] },
      { label: 'IV', title: 'A port built with British money', kc: 'KC-5.2.I.E', points: [
        'Ships anchored about twelve miles out',
        'Madero\'s plan approved 1882; Hawkshaw; Barings; built 1887 to 1897',
        'British companies owned most of the railways by the early 1900s',
        'Never a colony; 1890, the Baring crisis',
        'Who decided, and who gained most?'
      ] },
      { label: 'V', title: 'Who organized the trade?', kc: 'KC-5.1.II.C', points: [
        'Commodity: who controlled the ships, loans, markets, factories',
        'Cotton: India and Egypt; European export houses and banks',
        'Egypt: Suez 1869; shares sold 1875; creditors 1876; occupied 1882',
        'Palm oil: Liverpool; prices fall in the 1880s; Jaja exiled 1887'
      ] },
      { label: 'VI', title: 'Whoever set the terms kept the advantage', kc: 'Unit 6: Learning Objective E', points: [
        'The push, the tool, who set the terms, for every case',
        'Raw goods out, finished goods back; the profitable steps stayed in Europe and the U.S.',
        'Say it: the causation sentence'
      ] }
    ],
    wrap: {
      title: 'Put it together',
      columns: ['The tool', 'Who set the terms'],
      rows: [
        { label: 'China', cells: ['Warships and unequal treaties (1839 to 1860)', 'Britain, then Britain and France: tariffs, ports, foreign courts'] },
        { label: 'Argentina', cells: ['Loans and investment: docks and railways', 'British banks and companies; Argentina\'s leaders invited them'] },
        { label: 'Egypt', cells: ['Loans, then debt control, then an army (1882)', 'European creditors, then Britain'] },
        { label: 'Palm oil', cells: ['Ships, credit and the British market; force against Jaja', 'British firms'] }
      ]
    },
    vocabulary: [
      { term: 'Economic Imperialism', def: 'When an industrial state or its businesses control another country\'s trade or money without ruling it.' },
      { term: 'Investment', def: 'Putting money into a business, a loan or a project to earn a profit.' },
      { term: 'Opium', def: 'An addictive drug made from poppies; grown in Bengal and sold into China, where it was banned.' },
      { term: 'Opium Wars', def: 'Two wars Britain fought against China (1839 to 1842, and with France 1856 to 1860) that forced open its trade.' },
      { term: 'Unequal Treaty', def: 'A treaty China signed after losing a war that gave foreigners rights and gave China none like them.' },
      { term: 'Treaty Port', def: 'A port opened to foreign trade and residence by a treaty.' },
      { term: 'Tariff', def: 'A tax a country charges on goods coming in or going out.' },
      { term: 'Extraterritoriality', def: 'Foreigners tried in their own country\'s courts, not the courts of the country they are in.' },
      { term: 'Creditor', def: 'A person or bank that a debt is owed to.' },
      { term: 'Commodity', def: 'A raw good bought and sold in bulk, like cotton or palm oil.' }
    ],
    watch: [
      { myth: '"Economic imperialism means no force."', fix: 'Warships opened China; Britain occupied Egypt in 1882; Jaja was seized in 1887. When trade or debt did not deliver the terms, force followed.' },
      { myth: '"China became a colony."', fix: 'China kept its emperor and its government. It lost the power to set its tariffs, to try foreigners in its courts, and to keep opium out.' },
      { myth: '"Argentina was a British colony."', fix: 'Argentina was independent and its own leaders invited the British money. Historians argue whether the British hold on its trade and debts was empire.' },
      { myth: '"The Opium War was only about drugs."', fix: 'It began over the opium Lin seized, but the treaties that ended it were about ports, tariffs and courts: trade on Britain\'s terms.' },
      { myth: '"Every commodity trade worked this way."', fix: 'The CED says "some commodities": name which, and show how. Historians still debate how far British merchants controlled Chile\'s copper before 1900; the big American-owned mines came only after 1904.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the objective\'s phrase "various economic factors," the two Key Concepts, the myths.', students: 'Not projected.', slide: 1 },
    { id: 'beready', label: 'BeReady', range: '0-4', minutes: 4, teacher: 'Retrieve 6.4, 6.2 and 5.4. Bridge: who set the terms?', students: 'Answer from memory.', slide: 2 },
    { id: 'question', label: 'The Question', range: '4-5', minutes: 1, teacher: 'Pose the topic question over the Buenos Aires docks.', students: 'Guess who paid for the docks.', slide: 3 },
    { id: 'roadmap', label: 'Road Map', range: '5-6', minutes: 1, teacher: 'Show the six sections before the reading.', students: 'See where the story is going.', slide: 4 },
    { id: 'first10', label: 'First & 10', range: '6-18', minutes: 12, teacher: 'Module 02: students read "Who Set the Terms?" in class.', students: 'Three questions for each case.', slide: 5 },
    { id: 'push', label: 'The Push', range: '18-20', minutes: 2, teacher: 'Factories, merchants and banks: the economic factors.', students: 'Copy the three questions.', slide: 6 },
    { id: 'noflag', label: 'No Flag Needed', range: '20-22', minutes: 2, teacher: 'A colony against economic imperialism.', students: 'Which row is the difference?', slide: 7 },
    { id: 'opium', label: 'Tea, Silver, Opium', range: '22-25', minutes: 3, teacher: 'How the opium trade was organized.', students: 'Who ran each step?', slide: 8 },
    { id: 'linwar', label: 'Lin and the War', range: '25-27', minutes: 2, teacher: 'China tries to stop the trade; Britain sends warships.', students: 'Why warships?', slide: 9 },
    { id: 'nanjing', label: 'The Treaty of Nanjing', range: '27-29', minutes: 2, teacher: 'What China had to give.', students: 'Which terms are about trade?', slide: 10 },
    { id: 'context', label: 'Contextualize It', range: '29-32', minutes: 3, teacher: 'Model 4.B on Nanjing.', students: 'Say how the bigger story explains the treaty.', slide: 11 },
    { id: 'secondwar', label: 'What China Kept', range: '32-34', minutes: 2, teacher: '1843 and the Second Opium War.', students: 'What did China keep, and what did it lose?', slide: 12 },
    { id: 'buenosaires', label: 'The Port', range: '34-36', minutes: 2, teacher: 'A shallow river, a plan, British money.', students: 'What was the tool?', slide: 13 },
    { id: 'whogained', label: 'Who Gained?', range: '36-38', minutes: 2, teacher: 'Both halves of Argentina.', students: 'Who decided, and who gained most?', slide: 14 },
    { id: 'cotton', label: 'Cotton', range: '38-40', minutes: 2, teacher: 'India and Egypt; who held the money steps.', students: 'Which steps made the most money?', slide: 15 },
    { id: 'egypt', label: 'Egypt', range: '40-42', minutes: 2, teacher: 'Debt, then an army.', students: 'How did debt turn into control?', slide: 16 },
    { id: 'palmoil', label: 'Palm Oil and Jaja', range: '42-44', minutes: 2, teacher: 'Falling prices and a broker-king.', students: 'Why was Jaja seized?', slide: 17 },
    { id: 'sayit', label: 'Say It', range: '44-46', minutes: 2, teacher: 'The causation sentence.', students: 'Fill the frame aloud.', slide: 18 },
    { id: 'retell', label: 'The Three Questions', range: '46-51', minutes: 5, teacher: 'Students redraw the table from memory; correct the myths here.', students: 'Retell the whole topic.', slide: 19 },
    { id: 'worktime', label: 'Work Time', range: '51-87', minutes: 36, teacher: 'Modules 05, 06, 07 and 10, in that order. Checkpoint 1 with no coach. Checkpoint 2 finishes at home if needed.', students: 'Skill Builder, Checkpoint 1, Evidence Lab, Checkpoint 2.', slide: 20 },
    { id: 'close', label: 'Landing Sentence', range: '87-89', minutes: 2, teacher: 'Land the answer and leave the 6.6 question open.', students: 'Say the topic in one sentence.', slide: 21 }
  ],

  quickLaunch: [
    { label: 'Student Lesson 6.5', url: '../unit-6/lesson-6-5-economic-imperialism.html' },
    { label: 'First & 10', url: '../unit-6/first-and-10-topic-6-5-economic-imperialism-capture.html' },
    { label: 'BeInTheRoom: The Port Vote', url: '../beintheroom/unit-6/the-customs-house-loan.html' },
    { label: 'Deep Reading', url: '../unit-6/deep-reading-topic-6-5-economic-imperialism.html' }
  ],

  projection: {
    storageKey: 'behistorical-topic-6-5-slide',
    title: 'Topic 6.5 Presentation',
    file: 'present-topic-6-5.html'
  },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'No flag needed. Guns, loans and control of the trade set the terms, and whoever set the terms kept the advantage.',
      subtitle: 'Causation, with Contextualization 4.B. One objective: explain how various economic factors shaped the global economy. Two Key Concepts, four cases, three questions for each.',
      notes: {
        minutes: 2,
        keys: [
          'Spine: whoever set the terms kept the advantage',
          'The objective: "various economic factors"',
          'KC-5.2.I.E: states and businesses, primarily Asia and Latin America',
          'KC-5.1.II.C: some commodities, organized for the advantage',
          'Reasoning move: the push, the tool, who set the terms',
          'Model 4.B on Nanjing; Skill Builder is the docks',
          'Migration is 6.6\'s'
        ],
        land: [
          'CED p. 120. Learning objective E (Economics Systems): explain how various economic factors contributed to the development of the global economy from 1750 to 1900. KC-5.2.I.E: industrialized states and businesses within those states practiced economic imperialism primarily in Asia and Latin America. KC-5.1.II.C: trade in some commodities was organized in a way that gave merchants and companies based in Europe and the U.S. a distinct economic advantage.',
          'The CED\'s illustrative examples are optional; this lesson uses five of the six (Britain and France in China through the Opium Wars, the port of Buenos Aires with British firms, opium, cotton, palm oil). Copper in Chile is in the notes on the cotton slide only, as the reason the Key Concept says "some" commodities.',
          'The reasoning process is Causation. For every case ask three questions: what was the push (the economic factor), what was the tool, and who set the terms? The suggested skill is 4.B, Contextualization, modeled once on the Treaty of Nanjing.',
          'Owns: both Key Concepts and the objective. Bridge only: colonies and their conquest (6.2), what places exported and why (6.4), the debt that drew Egypt in as a cotton exporter (6.4), Indian cotton cloth and British machine-made cloth (5.4), migration (6.6).',
          'Myths, corrected on the retelling slide: "economic imperialism means no force"; "China became a colony"; "Argentina was a British colony"; "the Opium War was only about drugs"; "every commodity trade worked this way."',
          'The pictures are real: a photograph of Dock 1 of the new Buenos Aires port about 1900 (it opens and closes the lesson), and Edward Duncan\'s 1843 print of the Nemesis at Anson\'s Bay. No AI picture is used. No slide shows opium use or a punishment.'
        ],
        ask: 'What is the one sentence I want every student to leave with?',
        listenFor: 'Pushed by factories that needed buyers and raw materials and by banks with money to lend, industrial states and their companies used warships and treaties, loans and investment, and control of the ships, credit and markets to set the terms of trade in places they did not rule, and whoever set the terms kept the advantage.',
        avoid: 'Avoid retelling the conquest of colonies (6.2) or the export economies themselves (6.4). Name them and move on.'
      }
    },
    {
      phase: 'beready', kind: 'beready-recall', eyebrow: 'BeReady · No Notes',
      title: 'Pull the last topics back from memory.',
      template: {
        questions: [
          { label: 'Topic 6.4', text: 'Name one export economy and what its land, water or climate gave it.' },
          { label: 'Topic 6.4', text: 'What did export economies buy with the profits from their raw goods?' },
          { label: 'Topic 5.4', text: 'India had been the world\'s great maker of cotton cloth. What did it send Britain by the 1800s, and what did it buy back?' }
        ],
        turn: 'Selling raw goods and buying finished ones sounds like a fair trade. Today: **who set the terms?**'
      },
      notes: {
        minutes: 4,
        keys: [
          'Fast answers, no reteaching',
          '6.4: Egyptian cotton, palm oil, rubber, guano, diamonds, meat',
          '6.4: finished goods: cloth, tools, guns, rails',
          '5.4: raw cotton out, machine-made cloth back',
          'Bridge: 6.4\'s hand-off'
        ],
        land: [
          'No notes. Take fast answers and do not reteach.',
          'Accept: Egyptian cotton (Nile water and sun), West African palm oil (the oil palms of the forest belt), rubber (wild trees and vines), guano (a rainless coast and seabirds), diamonds (volcanic rock), meat from the pampas (grass all year) (6.4); finished goods from industrial factories: cloth, tools, guns, rails (6.4); raw cotton to Britain, British machine-made cloth back (5.4).',
          'Prompt 2 sets up the question: who decided the price of the raw goods and the finished ones? Prompt 3 sets up section V: cotton.',
          'The bridge is 6.4\'s hand-off: "Selling raw goods and buying finished ones sounds like a fair trade. Who set the terms?"'
        ],
        ask: 'If you sell your raw goods and buy finished ones, who decides the price?',
        listenFor: 'Whoever controls the ships, the money and the market. That is today\'s question.',
        ap: 'Retrieval plus bridge: 6.4 explained what places sold; 6.5 explains who set the terms of that trade.'
      }
    },
    {
      phase: 'question', kind: 'frame-subtitle',
      title: 'How did industrial countries and their companies come to control the trade of places they did not rule?',
      subtitle: 'Buenos Aires, about 1900: new docks built with British money, in a country that was never a British colony.',
      notes: {
        minutes: 1,
        keys: [
          'A real photograph, about 1900',
          'Dock 1 of the new port: warehouses and cranes',
          'The file calls them "silos"; they are warehouses',
          'Argentina: independent since the 1810s',
          'Ask who paid for it'
        ],
        land: [
          'The picture is a real photograph from about 1900, photographer unknown, of Dock 1 of the Madero port in Buenos Aires: brick warehouses, hydraulic cranes and horse-drawn carts on the quay. A sign on a warehouse reads "DIQUE-1 SECCION-4" (Dock 1, Section 4). The file on Wikimedia Commons is named "silos," but it shows warehouses.',
          'Argentina had been independent since 1816 and was no one\'s colony. Let students guess who designed and paid for these docks before you say: an Argentine merchant\'s plan, drawn by a British engineer and paid for with money raised in London.',
          'Do not answer the question yet. Section IV comes back to this port, and the close returns to this picture.'
        ],
        ask: 'Argentina was independent. Who do you think designed and paid for these docks, and why might that matter?',
        listenFor: 'Any guess. Keep them; the lesson visits four cases where an industrial country set the terms of trade without ruling.'
      }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Today\'s Road Map',
      title: 'Where we are going today.',
      template: {
        question: 'How did industrial countries and their companies come to control the trade of places they did not rule?',
        stops: [
          { label: 'I', text: 'A trade without a flag' },
          { label: 'II', text: 'Tea, silver and opium' },
          { label: 'III', text: 'The unequal treaties' },
          { label: 'IV', text: 'A port built with British money' },
          { label: 'V', text: 'Who organized the trade?' },
          { label: 'VI', text: 'Whoever set the terms kept the advantage' },
          { label: '✓', text: 'No flag needed. Whoever set the terms kept the advantage.', key: true }
        ],
        thenLabel: 'Then',
        then: 'Skill Builder · Checkpoint 1 · Evidence Lab · Checkpoint 2'
      },
      notes: {
        minutes: 1,
        keys: [
          'The whole day before the reading',
          'The push, then China, then Argentina',
          'Then cotton, Egypt and palm oil',
          'Same headers as the reading and your outline'
        ],
        land: [
          'Read the six headers aloud before the First & 10, so students know the story\'s shape before they meet its details. Every story slide\'s eyebrow names its section (I to VI).',
          'Section I sets up KC-5.2.I.E and the three questions. Sections II and III are China, the CED\'s first example; section IV is Buenos Aires, its second. Section V is KC-5.1.II.C: cotton, Egypt and palm oil (opium is already in II). Section VI answers the objective.'
        ],
        ask: 'Which do you think was the stronger tool, warships or loans?',
        listenFor: 'Any reasoned guess; return to it at the three-questions table.'
      }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10',
      title: 'Read with three questions in mind.',
      subtitle: 'For each case: what was the push, what was the tool, and who set the terms?',
      action: { label: 'Open First & 10', url: '../unit-6/first-and-10-topic-6-5-economic-imperialism-capture.html' },
      notes: {
        minutes: 12,
        keys: [
          'Read "Who Set the Terms?" in class',
          'Students build the four-column table as they read',
          'Q1 China or Argentina, Q2 one commodity, Q3 Jaja in context',
          'Answers reach Canvas via Gather'
        ],
        land: [
          'Students read "Who Set the Terms?" in class. The slides that follow retell it with evidence, so they are retrieval, not a first telling.',
          'Circulate for students who build the four-column table the reading asks for: Case, The push, The tool, Who set the terms? One row each for China, Argentina, Egypt and palm oil.',
          'Questions 01 and 02 are Causation (China or Argentina; one commodity); question 03 is Contextualization, on Jaja\'s exile in 1887. The answers reach Canvas through Gather All My Work.'
        ],
        ask: 'What did the reading say British merchants sold in China, and why did they need something to sell?',
        listenFor: 'Opium from Bengal; Britain bought Chinese tea, China wanted few British goods, and paying in silver was costly.'
      }
    },
    {
      phase: 'push', kind: 'equation', eyebrow: 'I · A Trade Without a Flag · The Push',
      kc: 'KC-5.2.I.E', title: 'Three economic pushes.',
      footer: 'For every case, ask: What was the **push**? What was the **tool**? Who **set the terms**?',
      template: {
        terms: [
          { word: 'Buyers', note: 'Factories made more than people at home could buy.' },
          { word: 'Raw goods', note: 'Factories needed cotton, oils and more from abroad.' },
          { word: 'Money', note: 'Banks and investors had money to lend abroad.' }
        ],
        result: { word: 'Control', note: 'Of other countries\' trade, often without ruling them.' }
      },
      notes: {
        minutes: 2,
        keys: [
          'The objective\'s "economic factors": these three',
          'Factories needed buyers abroad',
          'Factories needed raw materials (6.4)',
          'Banks and investors: money to invest',
          'Investment: money into a business, a loan or a project, for profit',
          'Students copy the three questions'
        ],
        land: [
          'Learning objective E asks about "various economic factors." Here they are. By the 1800s Britain\'s factories sold much of what they made abroad, above all cotton cloth, so they needed buyers abroad. They needed raw materials from abroad (Topic 6.4). And Britain\'s banks and investors had money to lend and invest: to put into a business, a loan or a project abroad to earn a profit.',
          'Those pushes made industrial countries reach for other countries\' trade. Sometimes they took a place and ruled it as a colony (6.2). Often they did not need to.',
          'Have students copy the three questions at the top of their notes. The first is the objective\'s economic factor; the second and third are the Key Concepts\' "practiced" and "advantage."'
        ],
        ask: 'Why would a factory owner in Britain care about the trade rules in China?',
        listenFor: 'Because the factory needed buyers for its goods, and China\'s rules decided whether British goods could be sold there.',
        ap: 'Causation: the push is the cause; the tool is the means; who set the terms is the effect.'
      }
    },
    {
      phase: 'noflag', kind: 'split-mirror', eyebrow: 'I · A Trade Without a Flag · No Flag Needed',
      kc: 'KC-5.2.I.E', title: 'A colony, and control without a flag.',
      footer: 'The College Board says economic imperialism happened **primarily** in **Asia and Latin America**: mostly, not only.',
      template: {
        left: { name: 'A colony (6.2)' },
        right: { name: 'Economic imperialism' },
        rows: [
          { label: 'Who rules', left: 'The foreign power\'s officials', right: 'The country\'s **own** rulers' },
          { label: 'Whose flag', left: 'The foreign flag flies', right: '**No** foreign flag' },
          { label: 'Who controls trade', left: 'The ruling power', right: 'Foreign **states and companies**' },
          { label: 'How', left: 'Conquest and government', right: '**Treaties, loans, ships** and markets' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Definition: control of trade or money without ruling',
          'Practiced by states AND businesses (the KC)',
          '"Primarily": mostly, not only',
          'Asia and Latin America: large independent states still ruled',
          'Egypt is a case too'
        ],
        land: [
          'When an industrial state or its businesses control another country\'s trade or money without ruling it, historians call it economic imperialism. The Key Concept says industrialized states and businesses within those states practiced it: a company or a bank could do it as well as a government.',
          'The CED says "primarily in Asia and Latin America." Two of the clearest cases are places whose own governments still ruled: China\'s Qing Empire and the new republics of Latin America. Primarily means mostly, not only: Egypt, in section V, is a case too.',
          'Keep the contrast with 6.2: a colony has a foreign government. Here the country keeps its own rulers, and someone else sets the terms of its trade.'
        ],
        ask: 'Which row is the real difference?',
        listenFor: 'Who rules: under economic imperialism the country keeps its own rulers, but foreign states and companies control its trade.',
        avoid: 'Avoid "economic imperialism means no force." Section II starts with warships.'
      }
    },
    {
      phase: 'opium', kind: 'cine-lower', eyebrow: 'II · Tea, Silver and Opium',
      kc: 'KC-5.1.II.C', title: 'Britain needed something China would buy.',
      footer: 'Opium into China: about **4,000** chests a year in 1790; about **40,000** by the late 1830s.',
      template: {
        beats: [
          { label: 'Britain', text: 'Buys Chinese **tea**, and at first pays in **silver**.' },
          { label: 'Bengal', text: 'The Company sells **opium** at auction in **Calcutta**.' },
          { label: 'Canton', text: 'Private merchants **smuggle** it into China, which has banned it.' },
          { label: 'So', key: true, text: '**Silver** now flows out of China to pay for opium.' }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'Tea for Britain; China wanted few British goods',
          'EIC opium monopoly in Bengal; auctioned in Calcutta',
          'Private British merchants smuggled it in',
          'American merchants: opium from the Ottoman Empire',
          'About 4,000 chests (1790) to about 40,000 (late 1830s)',
          'Officials blamed opium for addiction and lost silver'
        ],
        land: [
          'People in Britain drank more and more Chinese tea, but China wanted few British goods, so British merchants paid for tea with silver. They needed something China would buy. They found opium.',
          'The trade was organized. The East India Company, the British trading company that ruled much of India, controlled opium growing in Bengal as a monopoly and sold the opium at auction in Calcutta to private merchants, many of them British, who carried it to China and smuggled it in, because China had banned it. American merchants carried opium from the Ottoman Empire, in the Middle East (the CED\'s "Middle East or South Asia").',
          'Opium coming into China rose from about 4,000 chests a year in 1790 to about 40,000 by the late 1830s. Chinese officials blamed it for addiction and for the silver now flowing out of China.',
          'This is KC-5.1.II.C\'s first commodity: a company controlled its growing and sold it, private merchants carried it, and China\'s own government could not stop it.'
        ],
        ask: 'Who ran each step of the opium trade?',
        listenFor: 'The East India Company controlled its growing and sold it; British and American merchants carried and smuggled it; China\'s government had banned it.',
        avoid: 'Avoid "the British government sold the drugs." The Company controlled its growing and auctioned it; private merchants smuggled it.'
      }
    },
    {
      phase: 'linwar', kind: 'cine-chain', eyebrow: 'II · Tea, Silver and Opium · The First Opium War',
      kc: 'KC-5.2.I.E', title: 'China tries to stop the trade. Britain sends warships.',
      footer: 'A company controlled the opium, and a company\'s warship helped win the war.',
      template: {
        steps: [
          { label: '1839', text: 'Commissioner **Lin Zexu** seizes more than **20,000 chests** of opium at Canton and destroys it.' },
          { label: 'Then', text: 'British merchants call for help; Britain sends **warships**.' },
          { label: '1839 to 1842', text: 'Steam warships, like the Company\'s iron **Nemesis**, beat China\'s **war junks** and forts.' },
          { label: '1842', key: true, text: 'China must sign a **treaty** on Britain\'s terms.' }
        ],
        links: ['then', 'then', 'so']
      },
      notes: {
        minutes: 2,
        keys: [
          'Lin Zexu, the emperor\'s commissioner',
          'More than 20,000 chests destroyed, 1839',
          'First Opium War, 1839 to 1842',
          'Nemesis: East India Company iron steamship',
          'Industrial tools at war (Unit 5)'
        ],
        land: [
          'In 1839 the emperor\'s commissioner, Lin Zexu, seized more than 20,000 chests of opium from foreign merchants at Canton and destroyed it. Britain sent warships.',
          'In the first of the Opium Wars (1839 to 1842), British steam warships and guns, among them the East India Company\'s iron steamship Nemesis, beat China\'s war junks and forts. The Nemesis could steam up shallow rivers against wind and current. Students see the 1843 print of it two slides on.',
          'Point out the KC\'s "states and businesses": the Company controlled the opium, sold it, and its warship fought in the war.'
        ],
        ask: 'Why did a fight over opium bring warships?',
        listenFor: 'Lin destroyed the merchants\' opium; Britain used its navy to force China to trade on its terms.',
        avoid: 'Avoid "Lin started the war." He enforced China\'s own ban; Britain chose to send warships.'
      }
    },
    {
      phase: 'nanjing', kind: 'case-file', eyebrow: 'III · The Unequal Treaties · Nanjing, 1842',
      kc: 'KC-5.2.I.E', title: 'What China had to give.',
      template: {
        tag: 'Treaty', place: 'Nanjing', date: '1842',
        rows: [
          { label: 'Ports', text: '**Five** ports opened to British merchants: the first **treaty ports**' },
          { label: 'Land', text: 'The island of **Hong Kong** given to Britain' },
          { label: 'Money', text: '**$21 million**, six million of it for the opium Lin destroyed' },
          { label: 'Trade', text: 'The Canton system ended; a fixed, published **tariff**' }
        ],
        provesLabel: 'Why "unequal"',
        proves: 'China signed after losing a war, and the rights went **one way**: to the foreigners.'
      },
      notes: {
        minutes: 2,
        keys: [
          'Signed 29 August 1842, aboard HMS Cornwallis',
          'Five ports: Canton, Amoy, Foochow, Ningpo, Shanghai',
          'Hong Kong ceded',
          '$21 million; $6 million for the opium (Art. 4)',
          'Cohong (Hong merchants) abolished (Art. 5)',
          'A fixed, published tariff (Art. 10)',
          'Students read five articles in the Primary Source'
        ],
        land: [
          'The Treaty of Nanjing (1842) ended the war. China had to open five ports to British merchants (Canton, Amoy, Foochow, Ningpo and Shanghai), give the island of Hong Kong to Britain, and pay $21 million, six million of it "as the value of the opium which was delivered up at Canton" (Article 4).',
          'It ended the old system that let foreigners trade only through licensed Chinese merchants at Canton (the Cohong, Article 5), and it promised "a fair and regular Tariff" (Article 10): a fixed, published tax on goods coming in and going out. A port opened to foreign trade by a treaty like this is called a treaty port.',
          'It was signed on 29 August 1842 aboard a British warship, the Cornwallis. Students read parts of five articles in the Primary Source (Module 08).'
        ],
        ask: 'Which of these terms are about trade, and which one is about land?',
        listenFor: 'Ports, money for the opium and the tariff are about trade; Hong Kong is the only land.'
      }
    },
    {
      phase: 'context', kind: 'cine-context', eyebrow: 'III · The Unequal Treaties · Contextualize It (4.B)',
      kc: 'KC-5.2.I.E', title: 'Contextualize: put one event inside the bigger story.',
      footer: 'The skill is 4.B: one specific event, the bigger story it sits in, and how they connect.',
      template: {
        event: { label: 'The event', text: '1842: the **Treaty of Nanjing** opens five ports and promises a fixed, published **tariff**.' },
        bigger: { label: 'The bigger story', text: 'Britain\'s **factories** needed buyers, and its merchants had found **opium** to pay for tea.' },
        connect: { label: 'Connect', text: 'What Britain wanted from China was **trade on its own terms**, not China itself to rule.' },
        so: { label: 'So', text: 'A war about opium ended in a treaty about **ports and tariffs**.' },
        caption: 'The Nemesis at Anson\'s Bay, 1841, a British print of 1843. Not a picture of the treaty.'
      },
      notes: {
        minutes: 3,
        keys: [
          'Model 4.B out loud',
          'Event: Nanjing, 1842',
          'Bigger story: factories, tea, silver, opium',
          'Link: Britain wanted trade on its terms',
          'Students do the docks in the Skill Builder'
        ],
        land: [
          'Model the move out loud. Specific event: the Treaty of Nanjing, 1842, opened five ports and promised a fixed, published tariff (set in 1843). Bigger story: Britain\'s factories needed buyers, Britain\'s tea drinkers needed silver to pay China, and British merchants had found opium to sell instead. Connection: what Britain wanted from China was trade on its own terms. That is why a war about opium ended in a treaty about ports and tariffs.',
          'The picture is Edward Duncan\'s print, published in London in 1843 and dedicated to the directors of the East India Company, of the Company\'s iron steamship Nemesis destroying Chinese war junks in Anson\'s Bay, near Canton, on 7 January 1841 (National Maritime Museum, Greenwich). It was dedicated to the directors of the Company that owned the ship: a British point of view, not a neutral record.',
          'Context has to explain, not just come before. "In 1842 there was imperialism" is not yet contextualization.',
          'The Skill Builder (Module 05) asks students to contextualize the Buenos Aires docks themselves, so this model uses a different event on purpose.'
        ],
        ask: 'What makes context more than "what was happening at the time"?',
        listenFor: 'It has to explain why the specific event happened.',
        ap: 'Contextualization 4.B: the bigger story has to explain the specific event.'
      }
    },
    {
      phase: 'secondwar', kind: 'continuity-change', eyebrow: 'III · The Unequal Treaties · What China Kept',
      kc: 'KC-5.2.I.E', title: 'China kept its emperor. It lost control of its trade.',
      footer: 'Britain **and France** expanded their influence in China through the Opium Wars.',
      template: {
        date: '1860',
        before: { tag: '1843', items: ['**Low tariffs**: five percent on goods the list did not name', '**Extraterritoriality**: British subjects tried in British courts', 'Britain gets any right China gives another power'] },
        after: { tag: '1856 to 1860', items: ['**Britain and France** fight China together', '**Eleven** more treaty ports', 'Foreign diplomats in **Beijing**; opium made **legal**'] },
        continued: { tag: 'China kept', items: ['Its emperor', 'Its own government'] }
      },
      notes: {
        minutes: 2,
        keys: [
          'Treaty of the Bogue, 1843: the tariff schedule',
          'Five percent on unlisted goods',
          'Extraterritoriality: consuls\' courts',
          'Most-favored-nation clause',
          'Second Opium War, 1856 to 1860: Britain and France',
          'Opium legal, 1858',
          'China lost: setting tariff rates, trying foreigners, banning opium'
        ],
        land: [
          'A second treaty in 1843 set China\'s tariffs low (five percent on goods the list did not name). It gave Britain extraterritoriality: British subjects in China were tried in British consuls\' courts, not Chinese courts. And it promised Britain any right China gave another country. Historians call treaties like these unequal treaties: China signed them after losing a war, and they gave rights to foreigners and none like them to China.',
          'In the Second Opium War (1856 to 1860), Britain and France fought China together and forced more: eleven more treaty ports, foreign diplomats living in Beijing, and the opium trade made legal (1858). This is the CED\'s example word for word: "Britain and France expanding their influence in China through the Opium Wars."',
          'China kept its emperor and its government. But it could no longer set its own tariffs, judge foreigners on its own soil, or keep opium out. Be exact about the tariffs: the treaties fixed the rate, they did not take the money. The Qing government went on receiving customs revenue, about a quarter to a third of the central government\'s income by the late 1800s, and foreign banks lent against it.'
        ],
        ask: 'What did China keep, and what did it lose?',
        listenFor: 'It kept its emperor and its government; it lost the power to set its tariffs, to try foreigners in its courts, and to keep opium out.',
        avoid: 'Avoid "China became a colony." It never did; that is the point of economic imperialism.'
      }
    },
    {
      phase: 'buenosaires', kind: 'cine-lower', eyebrow: 'IV · A Port Built With British Money',
      kc: 'KC-5.2.I.E', title: 'Buenos Aires: a shallow river and British money.',
      footer: 'Big ships had anchored about **twelve miles** out. The tool here was **investment**, not warships.',
      template: {
        beats: [
          { label: '1882', text: 'Congress approves Madero\'s plan, drawn by a British engineer.' },
          { label: '1887', text: 'Work begins, paid for with money raised in London.' },
          { label: '1890', text: 'The boom collapses: Barings, the London bank, nearly fails.' },
          { label: '1897', key: true, text: 'The last dock opens.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Río de la Plata: wide and shallow',
          'Ships anchored about 12 miles out (1911 Britannica)',
          'Eduardo Madero, merchant; plan approved 1882',
          'Sir John Hawkshaw, British engineer',
          'Barings raised the money in London',
          'First dock 1889, last 1897',
          'Huergo\'s rival plan lost in 1882; used later for Puerto Nuevo'
        ],
        land: [
          'Argentina had been independent since the 1810s, and it sold wool and hides to Europe, mostly to France and Belgium, and later beef (6.4) and wheat, much of it to Britain. But Buenos Aires sat on a wide, shallow river. Big ships had to anchor about twelve miles out, and goods came ashore in small boats or in carts driven out into the water.',
          'In 1882 Argentina\'s Congress approved a plan for new docks from a merchant named Eduardo Madero. The plan was drawn by a British engineer, Sir John Hawkshaw, and the money was raised in London through Barings, a British bank. Work began in 1887; the first dock opened in 1889 and the last in 1897. An Argentine engineer, Luis Huergo, had proposed a rival plan; Congress chose Madero\'s after a bitter debate. Students argue that vote in the BeInTheRoom, The Port Vote.',
          'British companies built and owned many of Argentina\'s railways, most of them by the early 1900s, and the main lines ran to Buenos Aires and its port. The 1911 Britannica\'s description of the port is an Evidence Lab card; the Skill Builder asks students to contextualize it.'
        ],
        ask: 'What was the tool in Argentina?',
        listenFor: 'Investment: British engineers, British loans and British-owned railways, not warships.'
      }
    },
    {
      phase: 'whogained', kind: 'balance', eyebrow: 'IV · A Port Built With British Money · Who Gained?',
      kc: 'KC-5.2.I.E', title: 'Argentina was no one\'s colony. So who set the terms?',
      template: {
        jobLabel: 'One port',
        job: 'Who gained?',
        left: { tag: 'Argentina', name: 'Leaders and landowners', text: 'Invited the British money; landowners grew rich on **exports to Europe**.' },
        right: { tag: 'Britain', name: 'Banks and companies', text: 'Held the **loans** and owned many of the **railways**.' },
        claimLabel: '1890',
        claim: 'The boom collapses: Argentina\'s economy shrinks by **about a tenth** in a year. **Who decided, and who gained most?**'
      },
      notes: {
        minutes: 2,
        keys: [
          'Keep both halves',
          'Argentina\'s leaders chose the British money',
          'Landowners gained from exports',
          'Loans owed in London; many railways British-owned',
          'Baring crisis 1890: GDP down about a tenth',
          'Historians still argue whether it was empire'
        ],
        land: [
          'Argentina, independent since 1816, was no one\'s colony. Its own leaders invited the British money, and its landowners grew rich on what they sold to Europe.',
          'But the loans had to be repaid in London. In 1890 the boom collapsed: Barings, which had lent heavily to Argentina, nearly went bankrupt (the Bank of England organized a rescue), and Argentina\'s economy shrank by about a tenth in a year.',
          'Historians still argue whether this was empire. But the loans, and many of the railways, were British. A strong answer keeps both halves.'
        ],
        ask: 'Argentina chose the British money. Does that mean Argentina set the terms?',
        listenFor: 'Argentina\'s leaders decided to borrow, and its landowners gained; but the loans and many of the railways were British, so when the boom ended, Argentina paid the price.',
        avoid: 'Avoid "Argentina was a British colony" and avoid "Argentina simply lost." Both halves.'
      }
    },
    {
      phase: 'cotton', kind: 'cine-banner', eyebrow: 'V · Who Organized the Trade? · Cotton',
      kc: 'KC-5.1.II.C', title: 'Cotton: who held the steps that made the most money?',
      footer: 'Lending, shipping, spinning and weaving: the money steps were in **European hands**.',
      template: {
        left: { name: 'India' }, right: { name: 'Egypt' },
        rows: [
          { label: 'Before', left: 'The world\'s great maker of **cotton cloth**', right: 'Long-fibered cotton grown for export from the **1820s** (6.4)' },
          { label: 'Sold', left: '**Raw cotton** to Britain', right: 'Raw cotton: by far its **largest** export' },
          { label: 'Bought', left: 'British **machine-made cloth** (5.4)', right: '**Loans** from European banks' },
          { label: 'The money steps', left: 'Spun and woven in **British mills**', right: 'European **export houses** and **banks** in Alexandria' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Commodity: a raw good bought and sold in bulk',
          'The question: who controlled the profitable steps',
          'India: cloth maker to raw-cotton seller (5.4)',
          'Egypt: cotton by far the largest export',
          'European export houses and banks in Alexandria',
          'Copper in Chile: why the KC says "some"'
        ],
        land: [
          'A commodity is a raw good bought and sold in bulk, like cotton or palm oil. KC-5.1.II.C says trade in some commodities was organized to give merchants and companies in Europe and the United States a distinct advantage. The question is not who grew it, but who controlled the steps that made the most money: the ships, the loans, the markets, and the factories that turned it into finished goods.',
          'India had been the world\'s great maker of cotton cloth; by the mid-1800s it sent raw cotton to Britain and bought back British machine-made cloth (5.4). In Egypt, cotton (6.4) became by far the largest part of what Egypt sold abroad, and European firms ran the export houses of Alexandria, which bought the crop for shipment overseas, and the banks that financed them.',
          'Why "some": the CED\'s sixth example is copper in Chile. Chile was a leading copper producer in the mid-1800s; historians debate how far British merchant houses and the smelters of Swansea, in Wales, controlled that trade before 1900, and the large American-owned mines (El Teniente, then Chuquicamata) came only after 1904. That debate is a reason the KC says "some" commodities: a strong answer names which, and shows how. Use it only if a student asks whether every trade worked this way.'
        ],
        ask: 'Which steps of the cotton trade made the most money, and who held them?',
        listenFor: 'Lending, shipping, and spinning and weaving into cloth; European banks, firms and mills held them.'
      }
    },
    {
      phase: 'egypt', kind: 'case-file', eyebrow: 'V · Who Organized the Trade? · Egypt',
      kc: 'KC-5.2.I.E', title: 'Egypt: debt, then an army.',
      template: {
        tag: 'Debt', place: 'Egypt', date: '1869 to 1882',
        rows: [
          { label: '1869', text: 'The **Suez Canal** opens, built partly with borrowed money.' },
          { label: '1875', text: 'Deep in debt, Isma\'il sells Egypt\'s **canal shares** to Britain.' },
          { label: '1876', text: 'A commission for Egypt\'s **creditors** begins overseeing its debts.' },
          { label: '1882', text: 'After Urabi\'s revolt, **Britain invades** and occupies Egypt.' }
        ],
        provesLabel: 'So',
        proves: 'Control through **debt** ended in an **army**.'
      },
      notes: {
        minutes: 2,
        keys: [
          'Isma\'il borrowed for railways, canals, Suez',
          'Suez Canal opened 17 November 1869',
          '1875: shares sold to Britain',
          'Caisse de la Dette, May 1876',
          'Creditor: the banks and people a debt is owed to',
          'Urabi\'s revolt; British occupation 1882'
        ],
        land: [
          'Egypt\'s ruler, Isma\'il, borrowed huge sums from European banks to build railways and canals and to finish the Suez Canal, which opened in 1869. In 1875, deep in debt, he sold Egypt\'s shares in the canal to Britain. In 1876 a commission acting for Egypt\'s European creditors, the people and banks a debt is owed to, began overseeing Egypt\'s debts (the Caisse de la Dette, set up in May 1876).',
          'In 1882, after an Egyptian revolt led by Ahmed Urabi, Britain invaded and occupied Egypt. Control through debt ended in an army. The CED says "primarily," which means mostly, not only: Egypt, in Africa, is a case too.'
        ],
        ask: 'How did borrowing money turn into losing control?',
        listenFor: 'Egypt could not repay, so it sold its canal shares, let its creditors oversee its money, and when Egyptians revolted, Britain sent an army.',
        avoid: 'Avoid "Britain conquered Egypt to get cotton." The road ran through the debt.'
      }
    },
    {
      phase: 'palmoil', kind: 'cine-chain', eyebrow: 'V · Who Organized the Trade? · Palm Oil',
      kc: 'KC-5.1.II.C', title: 'Palm oil: a broker-king who sold direct.',
      footer: 'When trade did not deliver the terms British firms wanted, **force** followed.',
      template: {
        steps: [
          { label: 'The trade', text: 'African brokers inland; European ships; sold in Liverpool.' },
          { label: '1880s', text: 'Prices fall. British firms want to buy from the producers.' },
          { label: 'Jaja', text: 'Sells direct to British buyers and taxes British traders.' },
          { label: '1887', key: true, text: 'Seized aboard a British ship and sent into exile.' }
        ],
        links: ['then', 'but', 'so']
      },
      notes: {
        minutes: 2,
        keys: [
          'Brokers inland (6.4); European firms owned the ships',
          'Liverpool: the palm oil market',
          'Prices fell in the 1880s',
          'Jaja: enslaved as a boy, rose to broker-king of Opobo',
          '1887: invited to talks, seized, exiled (in the end the Caribbean)',
          'Royal Niger Company chartered 1886'
        ],
        land: [
          'African brokers ran the palm oil trade inland (6.4), but European firms owned the ships, and the oil was sold in Britain, above all in Liverpool. When palm oil prices fell in the 1880s, British firms wanted to buy straight from the producers.',
          'Jaja of Opobo, who had been enslaved as a boy and rose to become a broker-king, sold palm oil directly to British buyers and taxed British traders. In 1887 a British vice-consul, Harry Johnston, invited him to talks, seized him aboard a British ship, and had him sent into exile, in the end to the Caribbean. The year before, in 1886, Britain had given the Royal Niger Company a charter to run the trade of the Niger River.',
          'This is the First & 10\'s third question: put Jaja\'s exile inside the bigger story of the palm oil trade in the 1880s.'
        ],
        ask: 'Why did the British seize Jaja?',
        listenFor: 'With prices falling, British firms wanted to control the trade themselves; Jaja controlled it and taxed them, so they removed him.',
        avoid: 'Avoid "Jaja was a slave trader." He was enslaved as a boy and became a palm oil broker-king.'
      }
    },
    {
      phase: 'sayit', kind: 'sentence-frame', eyebrow: 'VI · Put It Together · Say It',
      kc: 'Unit 6: Learning Objective E', title: 'Say it.',
      footer: 'The push, the tool, and who set the terms: that answers the question.',
      template: {
        frame: 'Because {{the push}}, {{who}} used {{the tool}} to control {{what}}, so {{who}} set the terms and gained {{what}}.',
        exampleLabel: 'Filled in, with a case from outside today\'s four',
        example: 'Because **European banks and investors held Ottoman loans and wanted to be repaid**, **the creditors** used **a debt administration, set up in 1881,** to control **some of the empire\'s taxes**, so **the creditors** set the terms and gained **repayment from those taxes**.'
      },
      notes: {
        minutes: 2,
        keys: [
          'The frame is Checkpoint 2\'s shape',
          'The push: an economic factor',
          'The tool: war and treaties, loans, or control of the trade',
          'Who set the terms, and who gained',
          'The example is outside the four on purpose'
        ],
        land: [
          'This is the shape Checkpoint 2 asks for: the economic push, the tool, and who set the terms and gained. The push is always what the lenders, merchants or factories wanted, here repayment, not the borrower\'s trouble. The filled-in example uses the Ottoman Empire, which is not one of today\'s four cases, so the slide models the move without answering Checkpoint 2.',
          'The fact behind it: after the Ottoman government stopped paying its foreign loans in full in the 1870s, a decree of December 1881 set up the Ottoman Public Debt Administration, run by representatives of its European creditors, to collect certain Ottoman taxes and pay the bondholders.',
          'Have two or three students say a different case aloud before Work Time.'
        ],
        ask: 'Give me one of today\'s cases and say the sentence.',
        listenFor: 'A specific push, a specific tool, and who set the terms and gained.',
        ap: 'Causation: connect each step with because, so, or which led to.'
      }
    },
    {
      retelling: true, phase: 'retell', kind: 'cine-matrix', eyebrow: 'Put It Together · The Whole Topic',
      title: 'Whoever set the terms kept the advantage.',
      template: {
        columns: [{ name: 'The push' }, { name: 'The tool' }, { name: 'Who set the terms' }],
        rows: [
          { label: 'China', cells: ['Tea bought with silver; opium to sell', 'Warships and unequal treaties', 'Britain, then France too'] },
          { label: 'Argentina', cells: ['Money to invest; food and raw goods to buy', 'Loans and investment', 'British banks and companies'] },
          { label: 'Egypt', cells: ['Cotton for mills; money to lend', 'Loans, debt control, then an army', 'European creditors, then Britain'] },
          { label: 'Palm oil', cells: ['Soap and machine grease for British factories', 'Ships, credit and the British market; force against Jaja', 'British firms'] }
        ],
        result: { label: 'So', text: '**No flag needed.** Much of the world sold raw goods and bought finished ones, and the most profitable steps stayed in **Europe and the United States**.' }
      },
      notes: {
        minutes: 5,
        keys: [
          'Show it, hide it, redraw from memory',
          'Four rows: four cases',
          'Columns: the three questions',
          'Cells are labels; students explain the links',
          'Correct the myths from these rows'
        ],
        land: [
          'This is the slide the lesson drives toward. Show it, then hide it and have students redraw the four rows from memory.',
          'The rows are the two Key Concepts: China and Argentina are KC-5.2.I.E\'s cases (states and businesses, Asia and Latin America); Egypt\'s cotton, the palm oil trade and the opium inside the China row are KC-5.1.II.C\'s commodities. The columns are the reasoning move: the push is the objective\'s economic factor; the tool and who set the terms are the effect.',
          'The cells stay short labels on purpose. Checkpoint 2 asks students to explain the chain; the table does not do that for them.',
          'Myths, corrected from these rows. "Economic imperialism means no force": the tool column says warships, an army and force against Jaja. "China became a colony": China kept its emperor; it lost the power to set tariffs and to try foreigners. "Argentina was a British colony": its leaders invited the money. "The Opium War was only about drugs": the treaties were about ports and tariffs. "Every commodity trade worked this way": the CED says "some"; name which, and show how.'
        ],
        ask: 'Which column changes most from case to case, and which stays the same?',
        listenFor: 'The tool changes (warships, loans, control of the trade); who set the terms stays the same: industrial states and their companies.'
      }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Work Time · Modules 05, 06, 07, 10',
      title: 'Now you do the history.',
      footer: 'In this order. Checkpoint 2 not finished in class? It is homework.',
      template: {
        modules: [
          { code: 'Module 05', name: 'Skill Builder', note: 'Put the Buenos Aires docks in context.', url: '../unit-6/lesson-6-5-economic-imperialism.html#modules' },
          { code: 'Module 06', name: 'Checkpoint 1', note: 'On your own, no coach.', url: '../unit-6/lesson-6-5-economic-imperialism.html#modules' },
          { code: 'Module 07', name: 'Evidence Lab', note: 'Treaties, ships, docks and the map.', url: '../unit-6/lesson-6-5-economic-imperialism.html#modules' },
          { code: 'Module 10', name: 'Checkpoint 2', note: 'Draft, work with Socrates, revise.', url: '../unit-6/lesson-6-5-economic-imperialism.html#modules' }
        ]
      },
      notes: {
        minutes: 36,
        keys: [
          'All four required today, in order',
          'Skill Builder: contextualize the docks',
          'Checkpoint 1: no coach',
          'Evidence Lab: who set the terms, from the sources',
          'Checkpoint 2 unfinished = homework',
          'Early finishers: Primary Source or BeInTheRoom'
        ],
        land: [
          'Modules 05, 06, 07 and 10 are required today, with the First & 10 (the build\'s call, story draft call 11). Each button opens the lesson page.',
          'The Skill Builder (Module 05) teaches 4.B on an everyday example, then asks students to contextualize the Buenos Aires docks, starting from the Evidence Lab card "The Buenos Aires docks in the 1911 Britannica."',
          'Checkpoint 1 (Module 06), with no coach, asks for the definition against a colony, China (what it lost and kept), Argentina (and why historians argue), and one commodity. Give feedback in the room.',
          'The Evidence Lab (Module 07) holds the Treaty of Nanjing, the 1911 Britannica on opium and on the Buenos Aires docks, the Nemesis print, the Dock 1 photograph and the map.',
          'Checkpoint 2 (Module 10) is the objective: two economic factors, two cases from different regions with the tool for each, who gained, and what the world economy looked like by 1900. Socrates is told the skill is Causation. The revised answer in the box is what goes to Canvas.',
          'Early finishers, optional: the Primary Source (Module 08), five articles of the Treaty of Nanjing, or the BeInTheRoom, The Port Vote, where students argue the 1882 vote on Madero\'s plan in Argentina\'s Congress.'
        ],
        ask: 'Does your answer name the push, the tool, and who set the terms?',
        listenFor: 'Skill Builder: a bigger story that explains why the docks were built with British money. Checkpoint 1: a specific example for each step. Checkpoint 2: two regions, a tool for each, and who gained.'
      }
    },
    {
      phase: 'close', kind: 'frame-subtitle',
      title: 'No flag needed. Whoever set the terms kept the advantage.',
      subtitle: 'Next: goods were not the only thing the new steamships carried.',
      notes: {
        minutes: 2,
        keys: [
          'Back to the Buenos Aires docks',
          'Students can now say who paid for them, and who gained',
          'The sentence answers objective E',
          'Hand off to 6.6: people'
        ],
        land: [
          'The picture returns to Dock 1 of the Buenos Aires port from the opening slide. Students can now say who planned and paid for it, why historians argue about it, and how the same question (who set the terms?) works for China, Egypt and palm oil.',
          'This sentence answers learning objective E: economic factors (factories that needed buyers and raw materials, banks with money to lend) pushed industrial states and their companies to set the terms of trade in places they did not rule, and whoever set the terms kept the advantage.',
          'Leave the 6.6 question open: steamships carried people too. Do not answer it.'
        ],
        ask: 'What is the one-sentence answer to Topic 6.5?',
        listenFor: 'Pushed by factories and banks, industrial states and their companies used warships, treaties, loans and control of the trade to set the terms in places they did not rule, and whoever set the terms kept the advantage.'
      }
    }
  ]
};
