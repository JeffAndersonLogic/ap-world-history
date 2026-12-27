/*
 * Topic 6.4 canonical Teaching OS source.
 * CED: Fall 2026 p. 119 (scripts/lib/ced-source/unit-6.js). Learning objective
 * D: explain how various environmental factors contributed to the development
 * of the global economy from 1750 to 1900. KC-5.1.II.A. Reasoning process:
 * Continuity and Change. Suggested skill: 2.B Sourcing and Situation.
 * Illustrative examples (optional, "not in any way ... required"): cotton in
 * Egypt, rubber in the Amazon and the Congo basin, palm oil in West Africa,
 * guano in Peru and Chile, meat from Argentina and Uruguay, diamonds from
 * Africa. This lesson uses all six, because the objective asks about
 * "various" environmental factors and each is a different environment.
 * Story: docs/TOPIC-6-4-STORY-DRAFT.md, approval delegated to the independent
 * reviewer loop (Jeff's standing rule of 2026-10-12). First & 10 "Raw Goods
 * Out, Finished Goods Back" is written from the same story, and this deck
 * retells it.
 * Spine: the land decided what a place could sell; the factories and the
 * cities decided how much the world would buy.
 * Wall version: The land picked the export. The factories made the demand.
 * Raw goods out, finished goods back: an old pattern at a new scale.
 * Retelling slide: the export table (phase 'retell').
 *
 * Built in the lesson shape (docs/PRESENTATION-AUTHORING.md section 7), with
 * Topics 4.4 and 6.3 as the models: `outline` is the teaching outline the
 * briefing opens on; a road map before the First & 10 shows the same section
 * headers; every story slide's eyebrow names its section; no projected slide
 * carries a minute count; the myths live in `outline.watch` and the retelling
 * notes; one Work Time launch pad follows the retelling slide.
 *
 * 2.B is modeled on President Fillmore's message of 1850 (phase 'fillmore'),
 * because the Skill Builder asks students to source Mary Kingsley themselves.
 *
 * Class dates: none on the schedule yet. Required modules (story draft call
 * 11): 02 First & 10, 05 Skill Builder, 06 Checkpoint 1, 07 Evidence Lab and
 * 10 Checkpoint 2; the Primary Source and the BeInTheRoom (The Rubber Quota)
 * are optional. When the schedule lists 6.4, its modules must match
 * outline.required and the Work Time pad.
 *
 * Pictures: real pictures already verified in the repository (the 1851
 * cotton machinery, a modern NASA satellite photograph of the Nile, Couder's
 * 1841 portrait of Muhammad Ali), plus the documents themselves as words on
 * the slide. Wikimedia Commons was rate limited and the AI image service out
 * of quota for this build, so the slides that would have carried an AI scene
 * use picture-free layouts; the prompts wait in
 * docs/TOPIC-6-4-IMAGE-PROMPTS.md. Pictures and credits:
 * topic-6-4-presentation-assets.js. No slide pictures forced labor,
 * punishment or a mining compound.
 */
window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '6.4',
    minutes: 90,
    title: 'Global Economic Development',
    subtitle: 'The land picked the export. The factories made the demand.',
    essentialQuestion: 'How did the land, water and climate of places around the world decide what they sold to the industrial world between 1750 and 1900, and what was new about it?',
    apFocus: 'Continuity and Change, with Sourcing and Situation 2.B',
    endTarget: 'Students can explain how factories\' need for raw materials and cities\' need for food led to export economies around the world, specialized in taking natural resources and in growing food and industrial crops, and how the profits bought finished goods (KC-5.1.II.A). They can name what the land, water or climate gave each of six export economies (Egyptian cotton, West African palm oil, Amazon and Congo rubber, Peruvian and Chilean guano, South African diamonds, meat from Argentina and Uruguay) and explain how those environmental factors shaped the global economy (learning objective D). They can say what continued from the older pattern of trade (raw goods out to Europe, as in Unit 4) and what changed (what the goods were for, how much moved, how fast, and where). And they can explain a source\'s point of view, purpose, situation or audience (2.B).'
  },

  priorities: {
    must: [
      'Answer the objective: for every export, name the environmental factor (what the land, water or climate gave) and say what it made possible.',
      'Teach both halves of the demand in KC-5.1.II.A, raw materials for factories and food for cities, and its last sentence: the profits bought finished goods.',
      'Do the reasoning move, Continuity and Change: raw goods out, finished goods back was an old pattern (Unit 4); what the goods were for, how much moved, how fast and where were new.',
      'Land the spine with the export table: the land picked the export; the factories made the demand.'
    ],
    should: [
      'Model 2.B once on Fillmore\'s 1850 message: point of view, audience, purpose, situation. Students source Mary Kingsley themselves in the Skill Builder.',
      'Sort the six by the Key Concept\'s three kinds, and show that not every export was planted: rubber was wild, guano piled up, diamonds were dug, and palm oil came mostly from wild and village-tended palms. Who controlled each trade and kept the profits is 6.5\'s question; leave it as a bridge.',
      'Correct the myths on the retelling slide: "the land alone made a place an exporter"; "every export was grown on a plantation"; "the Congo was a Belgian colony"; "refrigeration was invented for meat in the 1870s"; "a boom lasts."'
    ],
    could: [
      'Point students who want more depth to the deep reading, "What the Land Could Give."',
      'Offer the Primary Source (Fillmore\'s whole paragraph) or the BeInTheRoom, The Rubber Quota, as early-finisher options.'
    ]
  },

  outline: {
    required: ['02 First & 10', '05 Skill Builder', '06 Checkpoint 1', '07 Evidence Lab', '10 Checkpoint 2'],
    sections: [
      { label: 'I', title: 'Hungry factories, hungry cities', kc: 'KC-5.1.II.A', points: [
        'Factories need raw materials: cotton, oils, rubber',
        'Cities need food: over half of England and Wales urban by 1851',
        'Export economy: a region specialized in goods for sale abroad',
        'Three questions: what did the land give, who wanted it, what came back'
      ] },
      { label: 'II', title: 'What the land could grow', kc: 'KC-5.1.II.A', points: [
        'Egypt: Nile water, sun, summer canals; Muhammad Ali from the 1820s',
        'American Civil War, 1861 to 1865: the boom, then prices fall',
        'West Africa: oil palms of the forest belt',
        'After 1807: palm oil for soap, candles, machine grease',
        'Under 200 tons (late 1790s) to over 30,000 tons a year (early 1850s)',
        'African producers pressed the oil; brokers carried it to the coast'
      ] },
      { label: 'III', title: 'What the land held', kc: 'KC-5.1.II.A', points: [
        'Rubber: wild trees (Amazon), wild vines (Congo)',
        'Goodyear 1839; bicycle tires 1888',
        'Congo: Leopold\'s state claims the rubber, 1891; forced quotas',
        'Guano: a rainless coast and seabirds; fertilizer, from the 1840s',
        'Model 2.B on Fillmore, 1850',
        'Diamonds: volcanic rock; Kimberley 1871; De Beers by 1889'
      ] },
      { label: 'IV', title: 'Food for the cities', kc: 'KC-5.1.II.A', points: [
        'The pampas: grass all year',
        'Hides and salted beef first',
        'Meat extract at Fray Bentos, 1860s',
        'Frozen meat on refrigerated ships, from 1877'
      ] },
      { label: 'V', title: 'Raw goods out, finished goods back', kc: 'KC-5.1.II.A', points: [
        'Profits bought finished goods: cloth, tools, guns, rails',
        'Kept going: raw goods to Europe, as in Unit 4',
        'Changed: what for, how much, how fast, and where',
        'A one-export economy depended on its land: guano dug out; rubber grown in Asia'
      ] },
      { label: 'VI', title: 'Put it together', kc: 'Unit 6: Learning Objective D', points: [
        'Six exports, six environments',
        'The land picked the export; the factories made the demand',
        'Say it: an old pattern at a new scale'
      ] }
    ],
    wrap: {
      title: 'Put it together',
      columns: ['Kept going', 'Changed'],
      rows: [
        { label: 'What moved', cells: ['Raw goods from the Americas, Africa and Asia to Europe, as silver and sugar had since Unit 4', 'Inputs for factories and food for city workers: cotton, palm oil, rubber, guano, meat'] },
        { label: 'How it moved', cells: ['By sea, to European ports', 'Far more, far faster: steamships, railways, refrigerated ships'] },
        { label: 'Where from', cells: ['Places with land or minerals Europe lacked', 'Rainforests, desert islands, grasslands and mines, many in countries that were not colonies'] },
        { label: 'What came back', cells: ['Manufactured goods traded for raw ones', 'Factory-made cloth, tools, guns, rails and locomotives'] }
      ]
    },
    vocabulary: [
      { term: 'Export Economy', def: 'A region that specializes in one or a few goods, grown or dug for sale abroad.' },
      { term: 'Raw Materials', def: 'Unprocessed things a factory turns into products, such as cotton or rubber.' },
      { term: 'Industrial Crop', def: 'A crop grown to supply factories, such as cotton or palm oil.' },
      { term: 'Palm Oil', def: 'Oil pressed from the fruit of the oil palm, used for soap, candles and machine grease.' },
      { term: 'Broker', def: 'A middleman; in the Niger Delta, the African traders who carried palm oil to the coast.' },
      { term: 'Rubber', def: 'A stretchy material made from the milky sap of certain trees and vines.' },
      { term: 'Guano', def: 'Dried seabird droppings, rich in nitrogen, dug on islands off Peru and sold as fertilizer.' },
      { term: 'Fertilizer', def: 'Something spread on fields to make crops grow.' },
      { term: 'Pampas', def: 'The flat grasslands of Argentina and Uruguay.' },
      { term: 'Refrigerated Ship', def: 'A ship with machines that kept meat cold or frozen across an ocean; frozen meat from 1877.' },
      { term: 'Finished Goods', def: 'Manufactured products, such as cloth, tools and rails.' }
    ],
    watch: [
      { myth: '"The land alone made a place an exporter."', fix: 'The Nile and the pampas were there for centuries. Factories and cities far away made their goods worth exporting.' },
      { myth: '"Every export was grown on a plantation."', fix: 'Rubber came from wild trees and vines, guano piled up on islands, diamonds were dug from rock, and palm oil came mostly from wild and village-tended palms.' },
      { myth: '"The Congo was a Belgian colony."', fix: 'Until 1908 it was King Leopold II\'s own state; Belgium took it over only then.' },
      { myth: '"Refrigeration was invented for meat in the 1870s."', fix: 'What was new was the refrigerated ship that could carry frozen meat across an ocean (from 1877).' },
      { myth: '"A boom lasts."', fix: 'Egypt\'s cotton prices fell after 1865; the richest guano islands were dug out by the 1870s; Asian rubber ended the Amazon boom by the 1910s.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the objective\'s phrase "various environmental factors," the Key Concept\'s two kinds of demand, the myths.', students: 'Not projected.', slide: 1 },
    { id: 'beready', label: 'BeReady', range: '0-4', minutes: 4, teacher: 'Retrieve 6.3, 5.1 and Unit 4. Bridge: what did the factories want?', students: 'Answer from memory.', slide: 2 },
    { id: 'question', label: 'The Question', range: '4-5', minutes: 1, teacher: 'Pose the topic question over the guano ships.', students: 'Guess what the ships are loading.', slide: 3 },
    { id: 'roadmap', label: 'Road Map', range: '5-6', minutes: 1, teacher: 'Show the six sections before the reading.', students: 'See where the story is going.', slide: 4 },
    { id: 'first10', label: 'First & 10', range: '6-18', minutes: 12, teacher: 'Module 02: students read "Raw Goods Out, Finished Goods Back" in class.', students: 'Three questions for each export.', slide: 5 },
    { id: 'demand', label: 'Two Kinds of Demand', range: '18-20', minutes: 2, teacher: 'Factories and cities; the three questions.', students: 'Copy the three questions.', slide: 6 },
    { id: 'egypt', label: 'Egyptian Cotton', range: '20-23', minutes: 3, teacher: 'Water, sun, and a war on another continent.', students: 'What did the Nile give?', slide: 7 },
    { id: 'palmoil', label: 'Palm Oil', range: '23-26', minutes: 3, teacher: 'The forest belt and the African brokers.', students: 'Who wanted palm oil, and why?', slide: 8 },
    { id: 'rubber', label: 'Rubber', range: '26-29', minutes: 3, teacher: 'Wild trees, wild vines, and forced quotas in the Congo.', students: 'Why did wild rubber push toward force?', slide: 9 },
    { id: 'guano', label: 'Guano', range: '29-31', minutes: 2, teacher: 'A rainless coast and seabirds.', students: 'Why only where it does not rain?', slide: 10 },
    { id: 'fillmore', label: 'Read the Source', range: '31-34', minutes: 3, teacher: 'Model 2.B on Fillmore, 1850.', students: 'Say what the source can show.', slide: 11 },
    { id: 'diamonds', label: 'Diamonds', range: '34-36', minutes: 2, teacher: 'Volcanic rock and a company.', students: 'What did geology decide, and what did the company?', slide: 12 },
    { id: 'meat', label: 'Meat', range: '36-38', minutes: 2, teacher: 'The grass was old; the cold ship was new.', students: 'What changed inside one export?', slide: 13 },
    { id: 'exchange', label: 'Finished Goods Back', range: '38-40', minutes: 2, teacher: 'What the profits bought.', students: 'What came back?', slide: 14 },
    { id: 'oldnew', label: 'Old and New', range: '40-43', minutes: 3, teacher: 'What continued from Unit 4 and what changed.', students: 'Name one of each.', slide: 15 },
    { id: 'fortunes', label: 'Booms End', range: '43-45', minutes: 2, teacher: 'Guano, Amazon rubber, Egyptian cotton.', students: 'Why did each boom end?', slide: 16 },
    { id: 'sayit', label: 'Say It', range: '45-47', minutes: 2, teacher: 'The continuity-and-change sentence.', students: 'Fill the frame aloud.', slide: 17 },
    { id: 'retell', label: 'The Export Table', range: '47-52', minutes: 5, teacher: 'Students redraw the table from memory; correct the myths here.', students: 'Retell the whole topic.', slide: 18 },
    { id: 'worktime', label: 'Work Time', range: '52-87', minutes: 35, teacher: 'Modules 05, 06, 07 and 10, in that order. Checkpoint 1 with no coach. Checkpoint 2 finishes at home if needed.', students: 'Skill Builder, Checkpoint 1, Evidence Lab, Checkpoint 2.', slide: 19 },
    { id: 'close', label: 'Landing Sentence', range: '87-89', minutes: 2, teacher: 'Land the answer and leave the 6.5 question open.', students: 'Say the topic in one sentence.', slide: 20 }
  ],

  quickLaunch: [
    { label: 'Student Lesson 6.4', url: '../unit-6/lesson-6-4-global-economic-development.html' },
    { label: 'First & 10', url: '../unit-6/first-and-10-topic-6-4-global-economic-development-capture.html' },
    { label: 'BeInTheRoom: The Rubber Quota', url: '../beintheroom/unit-6/the-rubber-quota.html' },
    { label: 'Deep Reading', url: '../unit-6/deep-reading-topic-6-4-global-economic-development.html' }
  ],

  projection: {
    storageKey: 'behistorical-topic-6-4-slide',
    title: 'Topic 6.4 Presentation',
    file: 'present-topic-6-4.html'
  },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'The land picked the export. The factories made the demand. Raw goods out, finished goods back: an old pattern at a new scale.',
      subtitle: 'Continuity and Change, with Sourcing and Situation 2.B. One objective: explain how various environmental factors shaped the global economy. One Key Concept, six exports, three questions for each.',
      notes: {
        minutes: 2,
        keys: [
          'Spine: the land picked the export; the factories made the demand',
          'The objective: "various environmental factors"',
          'Two kinds of demand: factories and cities',
          'Last KC sentence: profits bought finished goods',
          'Reasoning move: what continued, what changed',
          'Model 2.B on Fillmore; Skill Builder is Kingsley',
          'Who set the terms is 6.5\'s'
        ],
        land: [
          'CED p. 119. Learning objective D (Humans and the Environments): explain how various environmental factors contributed to the development of the global economy from 1750 to 1900. KC-5.1.II.A: the need for raw materials for factories and increased food supplies for the growing population in urban centers led to the growth of export economies around the world that specialized in commercial extraction of natural resources and the production of food and industrial crops. The profits from these raw materials were used to purchase finished goods.',
          'The CED\'s illustrative examples are optional; this lesson uses all six (Egyptian cotton, Amazon and Congo rubber, West African palm oil, Peruvian and Chilean guano, meat from Argentina and Uruguay, African diamonds), because the objective asks about "various" environmental factors and each one is a different environment.',
          'The reasoning process is Continuity and Change. Raw goods had flowed from the Americas, Africa and Asia to Europe since Unit 4; that continued. What changed was what the goods were for, how much moved and how fast, and which places were drawn in.',
          'Owns: KC-5.1.II.A, the whole sentence. Bridge only: who set the terms of the trade, loans, the Egyptian debt and the 1882 occupation (6.5); Leopold\'s takeover of the Congo (6.2), named only as the state that forced the rubber harvest; Muhammad Ali\'s factories (5.6); indentured Chinese workers on the guano islands (6.6), notes only.',
          'Myths, corrected on the retelling slide: "the land alone made a place an exporter"; "every export was grown on a plantation"; "the Congo was a Belgian colony"; "refrigeration was invented for meat in the 1870s"; "a boom lasts."',
          'The pictures are real: the 1851 cotton machinery that opens and closes the lesson, and on the Egypt slide a modern satellite photograph of the Nile (labeled as modern) with Couder\'s 1841 portrait of Muhammad Ali. No AI picture is used. The evidence on the slides is the documents\' own words (Fillmore, 1850). No slide pictures forced labor in the Congo, a punishment or a mining compound: those are told in words.'
        ],
        ask: 'What is the one sentence I want every student to leave with?',
        listenFor: 'Factories that needed raw materials and cities that needed food turned regions around the world into export economies, each shaped by what its land, water or climate gave; the profits bought finished goods; raw goods out, finished goods back was an old pattern at a new scale.',
        avoid: 'Avoid retelling who set the terms of the trade (6.5) or the conquests (6.2). Name them and move on.'
      }
    },
    {
      phase: 'beready', kind: 'beready-recall', eyebrow: 'BeReady · No Notes',
      title: 'Pull the last topics back from memory.',
      template: {
        questions: [
          { label: 'Topic 6.3', text: 'Name one way people pushed back against an expanding empire, and one example.' },
          { label: 'Topic 5.1', text: 'What raw material did Britain\'s first textile factories need most, and who grew it?' },
          { label: 'Unit 4', text: 'Name one good that flowed from the Americas to Europe between 1450 and 1750.' }
        ],
        turn: 'Even where people kept their land, the world economy reached them. Today: **what did the factories want from them?**'
      },
      notes: {
        minutes: 4,
        keys: [
          'Fast answers, no reteaching',
          '6.3: fight, build a state, believe, claim the right to rule',
          '5.1: raw cotton, grown by enslaved people on plantations in the Americas',
          'Unit 4: silver, sugar',
          'Bridge: 6.3\'s hand-off'
        ],
        land: [
          'No notes. Take fast answers and do not reteach.',
          'Accept: fighting (1857, Samory, Adwa), building a state (Sokoto, the Cherokee), religious hope (the Mahdi, the Xhosa), claiming the right to rule (the Indian National Congress) (6.3); raw cotton grown by enslaved people, at first mostly in the Caribbean and South America, and after the 1790s more and more in the United States South (5.1); silver, sugar, tobacco (Unit 4).',
          'Prompt 2 sets up section II: when the American Civil War cut that cotton off, British mills turned to Egypt. Prompt 3 sets up section V: the old pattern.',
          'The bridge is 6.3\'s hand-off: "Even where people kept their land, the world economy reached them. What did the factories want from them?"'
        ],
        ask: 'What does a factory need that it cannot make itself?',
        listenFor: 'Raw materials, and workers who need to eat. Both halves of today\'s Key Concept.',
        ap: 'Retrieval plus bridge: 6.3 explained how people pushed back against empires; 6.4 explains what the industrial economy wanted from their land.'
      }
    },
    {
      phase: 'question', kind: 'frame-subtitle',
      title: 'How did the land, water and climate of places around the world decide what they sold to the industrial world, and what was new about it?',
      subtitle: 'London, 1851: English cotton machinery on show at the Great Exhibition. England grew no cotton at all.',
      notes: {
        minutes: 1,
        keys: [
          'A real photograph: cotton machinery, Great Exhibition, 1851',
          'Rows of spindles: each one needs cotton',
          'England grew none of it',
          'Ask where the cotton came from'
        ],
        land: [
          'The picture is a real photograph, published in 1852, of cotton machinery made by Hibbert, Platt and Sons of Oldham, England, on show at the Great Exhibition in London in 1851. Students met it in Topic 5.4. Count the spindles: every one of them spins cotton.',
          'England grew no cotton. Let students guess where it came from before you say. By 1851 most came from the United States South (5.1); this lesson adds Egypt, and then five other places that sold the industrial world what their land could give.',
          'Do not answer the question yet. The close returns to this machine.'
        ],
        ask: 'This machine eats cotton. England grows none. Where does it come from, and what else might factories like this need?',
        listenFor: 'Any guess. Keep them; the lesson visits six places that sold factories and cities what their land could give.'
      }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Today\'s Road Map',
      title: 'Where we are going today.',
      template: {
        question: 'How did the land, water and climate of places around the world decide what they sold to the industrial world, and what was new about it?',
        stops: [
          { label: 'I', text: 'Hungry factories, hungry cities' },
          { label: 'II', text: 'What the land could grow' },
          { label: 'III', text: 'What the land held' },
          { label: 'IV', text: 'Food for the cities' },
          { label: 'V', text: 'Raw goods out, finished goods back' },
          { label: 'VI', text: 'Put it together' },
          { label: '✓', text: 'The land picked the export. The factories made the demand.', key: true }
        ],
        thenLabel: 'Then',
        then: 'Skill Builder · Checkpoint 1 · Evidence Lab · Checkpoint 2'
      },
      notes: {
        minutes: 1,
        keys: [
          'The whole day before the reading',
          'Demand, then crops, resources, food',
          'Then what came back, and what was new',
          'Same headers as the reading and your outline'
        ],
        land: [
          'Read the six headers aloud before the First & 10, so students know the story\'s shape before they meet its details. Every story slide\'s eyebrow names its section (I to VI).',
          'Sections I to V follow KC-5.1.II.A in order: the demand (factories and cities), the industrial crops, the natural resources taken from the land, the food, and the finished goods the profits bought. Section V also carries the reasoning move, Continuity and Change. Section VI answers the objective.'
        ],
        ask: 'Which do you think mattered more, the land or the demand?',
        listenFor: 'Any reasoned guess; return to it at the export table.'
      }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10',
      title: 'Read with three questions in mind.',
      subtitle: 'For each export: what did the land give, who wanted it and why, and what came back?',
      action: { label: 'Open First & 10', url: '../unit-6/first-and-10-topic-6-4-global-economic-development-capture.html' },
      notes: {
        minutes: 12,
        keys: [
          'Read "Raw Goods Out, Finished Goods Back" in class',
          'Students build the four-column table as they read',
          'Q1 environments, Q2 continuity and change, Q3 sourcing',
          'Answers reach Canvas via Gather'
        ],
        land: [
          'Students read "Raw Goods Out, Finished Goods Back" in class. The slides that follow retell it with evidence, so they are retrieval, not a first telling.',
          'Circulate for students who build the four-column table the reading asks for: Export, What did the land give?, Who wanted it, and why?, What came back?',
          'Question 01 asks for two exports from different environments; question 02 is continuity and change; question 03 is Sourcing and Situation, on Fillmore\'s message. The answers reach Canvas through Gather All My Work.'
        ],
        ask: 'What did the reading say Peru dug and sold, and why could it pile up only on that coast?',
        listenFor: 'Guano, seabird droppings used as fertilizer; on that coast it almost never rains, so the droppings piled up and dried instead of washing away.'
      }
    },
    {
      phase: 'demand', kind: 'equation', eyebrow: 'I · Hungry Factories, Hungry Cities',
      kc: 'KC-5.1.II.A', title: 'Two kinds of demand.',
      footer: 'At every stop, ask: What did the **land give**? Who **wanted** it, and why? What **came back**?',
      template: {
        terms: [
          { word: 'Raw materials', note: 'Factories needed cotton, oils and rubber.' },
          { word: 'Food', note: 'By 1851 over half of England and Wales lived in towns.' }
        ],
        result: { word: 'Export economies', note: 'Whole regions grew or dug one or two goods for sale abroad.' }
      },
      notes: {
        minutes: 2,
        keys: [
          'Factories: raw materials they could not grow or dig at home',
          'Cities: 1851 census, urban majority',
          'Townspeople buy food',
          'Export economy: specialized for sale abroad',
          'Students copy the three questions'
        ],
        land: [
          'KC-5.1.II.A names two kinds of demand. Factories needed raw materials Britain could not grow or dig: cotton to spin, oils for soap and to grease machines, and later rubber. And cities needed food: the census of 1851 found that more than half the people of England and Wales lived in towns, and townspeople buy their food rather than grow it.',
          'Around the world, whole regions came to specialize in one or two of those goods, grown or dug for sale abroad. Historians call that an export economy. This lesson sorts them using the KC\'s three kinds: natural resources taken from the land (rubber, guano, diamonds), industrial crops (cotton, palm oil) and food (meat).',
          'Have students copy the three questions at the top of their notes. The first is the objective\'s environmental factor; the second is the KC\'s demand; the third is the KC\'s last sentence.',
          'The lesson visits six places: cotton in Egypt, palm oil in West Africa, rubber in the Amazon and the Congo, guano in Peru, diamonds in South Africa, and meat from the pampas of Argentina and Uruguay.'
        ],
        ask: 'Why do people in a city buy their food instead of growing it?',
        listenFor: 'They have no farmland, and they work in factories or shops all day.',
        ap: 'The two kinds of demand are what changed after 1750; keep them for section V.'
      }
    },
    {
      phase: 'egypt', kind: 'cine-lower', eyebrow: 'II · What the Land Could Grow · Cotton',
      kc: 'KC-5.1.II.A', title: 'Egypt: water, sun, and a war on another continent.',
      footer: 'The Nile made the cotton **possible**. A war in America made it **boom**, for a while.',
      template: {
        beats: [
          { label: 'The land', text: '**Nile water** and strong **sun**.' },
          { label: '1820s', text: '**Muhammad Ali** makes farmers grow a long-fibered cotton and digs **canals** for summer water.' },
          { label: 'Who wanted it', text: 'British **textile mills**.' },
          { label: '1861 to 1865', text: 'The **American Civil War** cuts off Southern cotton. Prices **soar**; Egypt plants far more.' },
          { label: 'After 1865', key: true, text: 'American cotton returns, and prices **fall**.' }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'Nile water, sun, flat land',
          'Long-staple cotton found in the 1820s',
          'Summer canals: perennial irrigation',
          'Civil War: the "cotton famine" in Britain',
          'Boom, then fall after 1865',
          'The debt that followed is 6.5\'s'
        ],
        land: [
          'Egypt\'s Nile gave water and the sun gave a long hot growing season. Around 1820 a French engineer, Louis Jumel, found a long-fibered (long-staple) cotton growing in a Cairo garden, and from the 1820s the ruler, Muhammad Ali, had farmers grow it for export; British spinners prized it for fine thread. He had deep canals dug so the cotton fields could be watered in summer, when the Nile ran low, instead of only after the yearly flood.',
          'From 1861 to 1865 the American Civil War cut off cotton from the United States South, where most of Britain\'s cotton had come from (5.1). British mills turned to Egypt; prices soared and Egyptian farmers planted far more cotton. When the war ended, American cotton came back and prices fell.',
          'Industrial crop, CED example. The environmental factor is water and climate; the demand is the mills; and a war on another continent shows how far away demand could make or break a place.',
          'The big picture is a modern NASA satellite photograph, not from the period: it shows what the Nile does to the desert, a green strip and a green delta in brown sand. The small picture is Auguste Couder\'s portrait of Muhammad Ali, painted in 1841 (students met it in 5.6).',
          'Stop at the fall in prices. How Egypt\'s borrowing led to British control is 6.5\'s.'
        ],
        ask: 'What did the Nile give, and what did the Civil War change?',
        listenFor: 'Water (and the sun gave heat) for a thirsty crop; the war cut off Britain\'s main supply, so demand for Egypt\'s cotton jumped.',
        avoid: 'Avoid "Egypt\'s cotton made it rich for good." The boom fell after 1865.'
      }
    },
    {
      phase: 'palmoil', kind: 'story-steps', eyebrow: 'II · What the Land Could Grow · Palm Oil',
      kc: 'KC-5.1.II.A', title: 'West Africa: the forest belt and the brokers.',
      footer: 'Palm oil was old in West Africa. What was new was the **buyer**.',
      template: {
        steps: [
          { label: 'The land', text: '**Oil palms** grew in the forest belt near the coast.' },
          { label: 'After 1807', text: 'Britain ends its slave trade; its merchants turn more and more to **palm oil**.' },
          { label: 'Who wanted it', text: 'Makers of **soap** and **candles**, and factories that needed **machine grease**.' },
          { label: 'Who did the work', key: true, text: 'African producers pressed the fruit; African **brokers** carried the oil to the coast.' }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'Oil palms of the forest belt',
          'Britain ends its slave trade, 1807',
          'Soap, candles, machine grease',
          'Under 200 tons (late 1790s) to over 30,000 tons (early 1850s)',
          'Brokers carried it to the coast; trust system',
          'The "Oil Rivers" = the Niger Delta'
        ],
        land: [
          'Oil palms grow in the forest belt of West Africa near the coast, many in groves the villages around them tended, and people there had cooked with palm oil for centuries. Palm oil, pressed from the fruit, made soap and candles in Britain and greased machines.',
          'After Britain ended its own slave trade in 1807, British merchants on the coast turned to palm oil. Britain\'s imports rose from under 200 tons a year in the late 1790s to more than 30,000 tons a year by the early 1850s (Martin Lynn\'s figures, about 157 tons to 32,480 tons). The Niger Delta\'s rivers were called the "Oil Rivers."',
          'African producers, many of them women who processed the fruit, made the oil; African brokers, the middlemen of the delta trading states, carried it down the rivers by canoe to the European ships. European traders gave the brokers goods on credit, the "trust" system, to be paid back in oil.',
          'Industrial crop, CED example. Who controlled the trade and kept the profits is 6.5\'s question; here the brokers are who carried the oil.'
        ],
        ask: 'Palm oil was old in West Africa. What was new after 1807?',
        listenFor: 'The buyer and the amount: British soap and candle makers and machine shops, and imports from under 200 tons a year to more than 30,000.',
        avoid: 'Avoid calling palm oil a plantation crop in this period: most came from wild and village-tended (semi-wild) palms. It is still an industrial crop, as the Key Concept counts it and as Checkpoint 1 asks: people tended the groves and the oil went to factories.'
      }
    },
    {
      phase: 'rubber', kind: 'split-matrix', eyebrow: 'III · What the Land Held · Rubber',
      kc: 'KC-5.1.II.A', title: 'Rubber: taken from trees and vines that grew wild.',
      footer: 'Wild rubber could not be planted on demand. The Congo state used **force**.',
      template: {
        theme: 'paper',
        columns: [{ name: 'The Amazon' }, { name: 'The Congo basin' }],
        rows: [
          { label: 'The land', cells: ['Rubber **trees** scattered wild in the rainforest', 'Wild rubber **vines** in the forest'] },
          { label: 'Who wanted it', cells: ['Factories, after Goodyear (**1839**); bicycle **tires**, **1888**', 'The same factories, then car tires'] },
          { label: 'The work', cells: ['Tappers walked long trails from tree to tree', 'From **1891** **Leopold II**\'s state forced villages to bring it in'] },
          { label: 'How much', cells: ['A boom until the **1910s**', 'Exports: about **£6,000** (1886) to over **£1,100,000** (1900)'] }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'Wild trees (Hevea) in the Amazon',
          'Wild vines (Landolphia) in the Congo',
          'Goodyear\'s vulcanization, 1839',
          'Dunlop\'s bicycle tire, 1888',
          'Leopold\'s secret decree, 21 Sept. 1891',
          'Quotas, sentries, hostages, killing: words only',
          '£6,000 to £1,158,000 (1911 Britannica)'
        ],
        land: [
          'Some exports were not grown at all; they were taken from what was already there. In the Amazon, rubber trees grew scattered among other trees, so tappers walked long trails from tree to tree to collect the sap. In the Congo basin, rubber came from wild vines (the 1911 Britannica names Landolphia).',
          'Factories wanted rubber once Charles Goodyear\'s process of 1839 (vulcanization) made it tough and stretchy, and far more once the air-filled tire arrived: John Boyd Dunlop\'s bicycle tire of 1888, then car tires.',
          'The Congo Free State was King Leopold II\'s own state, not a Belgian colony, until 1908. A secret decree of 21 September 1891 claimed for the state the rubber and ivory of the "vacant lands." State agents and concession companies set quotas; armed sentries in the villages took hostages, beat people and killed those who brought too little. The 1911 Britannica gives rubber exports of £6,000 in 1886 and £1,158,000 in 1900. Students read those words in the Evidence Lab.',
          'Why wild rubber pushed toward force: a wild supply cannot be grown faster on demand. Collectors cut and drained the vines, the nearby supply ran out, and they had to go farther into the forest; a state that wanted more rubber anyway made people go.',
          'No slide pictures the Congo\'s forced labor; it is told in words. Leopold\'s takeover is 6.2\'s; here his state is only what forced the rubber harvest.'
        ],
        ask: 'Why did wild rubber push toward forced labor when demand rose?',
        listenFor: 'Wild rubber could not be planted on demand; the vines nearby ran out, so getting more meant sending people farther, and the Congo state forced them.',
        avoid: 'Avoid "the Congo was a Belgian colony" for this period, and avoid showing or describing the mutilation photographs: the words carry it.'
      }
    },
    {
      phase: 'guano', kind: 'cause-chain', eyebrow: 'III · What the Land Held · Guano',
      kc: 'KC-5.1.II.A', title: 'Peru: a rainless coast and millions of seabirds.',
      footer: 'Rain would have washed it away. The **climate** made this export possible.',
      template: {
        steps: [
          { label: 'The land', text: 'A coast where it almost **never rains**; seabirds nest on islands offshore.' },
          { label: 'Centuries', text: 'Their droppings, **guano**, pile up and dry.' },
          { label: 'Why it sold', text: 'Rich in **nitrogen**, a strong fertilizer.' },
          { label: 'Buyers', text: 'From the **1840s**, farmers in Britain and the United States.' },
          { label: 'The seller', key: true, text: 'Peru\'s government owned the **guano** and controlled its sale.' }
        ],
        links: ['so', 'and', 'so', 'and']
      },
      notes: {
        minutes: 2,
        keys: [
          'Rainless coast: guano stays dry and rich',
          'Nitrogen: fertilizer',
          'Exports from the 1840s',
          'Farms that fed cities: the KC\'s food half',
          'The state owned the guano and sold it',
          'Atacama: guano and nitrates; Chile took them in the War of the Pacific',
          'Chinese indentured workers: 6.6\'s'
        ],
        land: [
          'On Peru\'s coast it almost never rains, and millions of seabirds nested on offshore islands such as the Chincha Islands. Over centuries their droppings piled up and dried; rain would have washed the nitrogen out. Guano was a powerful fertilizer.',
          'From the 1840s Peru dug guano and sold it to farmers in Britain and the United States, whose worn-out fields fed growing cities. That ties guano to the KC\'s second kind of demand: food for cities.',
          'Peru\'s government owned the guano and sold it through contracts with merchant houses; historians estimate the state kept well over half of the money: "approximately two-thirds of the profits" in Paul Gootenberg\'s book Imagining Development, and "60 percent of final sales" in his encyclopedia article "Guano Industry", from Shane Hunt\'s figures. Who kept the profits is 6.5\'s question; here the state is the seller Fillmore was writing to. Farther south, the rainless Atacama coast also held guano and nitrates, and Chile took most of that coast from Peru and Bolivia in the War of the Pacific (1879 to 1884). The war changed who held the nitrates; Peru went on exporting guano.',
          'Much of the digging was done by Chinese indentured workers under harsh conditions; that is 6.6\'s story. Mention it only if asked.'
        ],
        ask: 'Why could guano pile up only on a coast like this one?',
        listenFor: 'Because it almost never rains there, so the droppings dried and kept their nitrogen instead of washing away.',
        ap: 'This export answers both halves of the objective: an environmental factor (the climate) and the global economy (fertilizer for the farms that fed industrial cities).'
      }
    },
    {
      phase: 'fillmore', kind: 'source-hipp', eyebrow: 'III · What the Land Held · Read the Source (2.B)',
      kc: 'KC-5.1.II.A', title: 'A president asks for guano: who, to whom, and why?',
      footer: 'Who said it, to whom and why tells you **what the source can show**.',
      template: {
        quote: 'Peruvian guano has become so desirable an article to the agricultural interest of the United States that it is the duty of the Government ... [to have it] imported into the country at a reasonable price.',
        attribution: { author: 'Millard Fillmore', work: 'Message to Congress', year: '1850' },
        situation: '**Peru\'s government** controlled the sale of its guano.',
        audience: '**Congress**, and through it **Peru\'s** government.',
        purpose: 'To make guano **cheaper** for Americans.',
        pov: 'An American **president** speaking for American **farmers**.'
      },
      notes: {
        minutes: 3,
        keys: [
          'Model the four cards aloud',
          'Annual message: the president\'s yearly report to Congress',
          '"agricultural interest" = farmers',
          'He also told Peru to remove "restraints on this traffic"',
          'What it shows: how much the demand wanted the export',
          'Students source Kingsley in the Skill Builder'
        ],
        land: [
          'Fillmore\'s First Annual Message, 2 December 1850 (the American Presidency Project text). The slide shortens his first sentence, marked by the ellipsis and the brackets; in full it reads: "Peruvian guano has become so desirable an article to the agricultural interest of the United States that it is the duty of the Government to employ all the means properly in its power for the purpose of causing that article to be imported into the country at a reasonable price." The paragraph goes on: "Nothing will be omitted on my part toward accomplishing this desirable end. I am persuaded that in removing any restraints on this traffic the Peruvian Government will promote its own best interests." Students read the whole paragraph in the Primary Source.',
          'Point of view: an American president speaking for American farmers ("the agricultural interest"). Audience: Congress, and through it Peru\'s government, which controlled the sale and the price. Purpose: to get guano "at a reasonable price." Situation: Peru\'s state controlled the guano trade.',
          'Then ask what the source can show. It can show how much the farmers of an industrial country wanted what Peru\'s dry coast held, and that a president would press another government for it. Because of its purpose, it says nothing about why Peru set the terms it did.',
          'This is 2.B: point of view, purpose, situation and audience. Students do it themselves with Mary Kingsley in the Skill Builder.'
        ],
        ask: 'What can this source show about the guano trade, and what does Fillmore\'s purpose lead him to leave out?',
        listenFor: 'It shows how strong American demand was; because he wants cheaper guano, he leaves out Peru\'s reasons for its prices and who did the digging.',
        ap: 'This is 2.B. Name all four cards before judging what the source can show.'
      }
    },
    {
      phase: 'diamonds', kind: 'timeline', eyebrow: 'III · What the Land Held · Diamonds',
      kc: 'KC-5.1.II.A', title: 'South Africa: diamonds in volcanic rock.',
      footer: 'The diamonds lay in old **volcanic rock**: geology decided where they could be dug.',
      template: {
        range: [1865, 1890], tick: 5,
        events: [
          { year: 1867, label: '1867', text: 'A diamond is found near the Orange River.' },
          { year: 1871, label: '1871', text: 'Miners rush to **Kimberley** and dig the "Big Hole."' },
          { year: 1889, label: '1889', text: 'Cecil Rhodes\'s **De Beers** controls all the Kimberley mines.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'The land: pipes of old volcanic rock (kimberlite)',
          'Eureka diamond, 1867',
          'Kimberley rush, 1871',
          'Closed compounds from 1885',
          'De Beers Consolidated formed March 1888; all the mines by 1889',
          'Who wanted diamonds: buyers in Britain and Europe'
        ],
        land: [
          'Diamonds at Kimberley lay in pipes of old volcanic rock (the rock is now called kimberlite, after the town). After the "Eureka" diamond was found near the Orange River in 1867, miners rushed to the Kimberley digs in 1871 and dug an enormous open pit, the "Big Hole."',
          'Mining companies bought up the small claims. From 1885 they housed their African workers in closed, fenced and guarded compounds, to control labor and stop theft. In March 1888 Cecil Rhodes formed De Beers Consolidated Mines; a court stopped part of the merger, and after buying out Kimberley Central in 1889 it controlled all the Kimberley mines. The compounds and the company\'s control are told in the notes only: who controlled the trade is 6.5\'s question, and the workers\' story is 6.6\'s.',
          'Natural resource taken from the land, CED example ("diamonds from Africa"). The buyers were the wealthy of Britain and the rest of Europe, so this export answers the KC\'s demand differently: it was not a factory input or city food.',
          'No slide pictures or names the compounds.'
        ],
        ask: 'What did geology decide, and who wanted the diamonds?',
        listenFor: 'Geology decided where the diamonds were (pipes of volcanic rock); wealthy buyers in Britain and Europe wanted them for jewelry.'
      }
    },
    {
      phase: 'meat', kind: 'continuity-change', eyebrow: 'IV · Food for the Cities · Meat',
      kc: 'KC-5.1.II.A', title: 'The pampas: the grass was old; the cold ship was new.',
      footer: 'Continuity and change **inside one export**.',
      template: {
        date: '1865',
        before: { tag: 'At first', items: ['Cattle sold for **hides** and **salted beef**', 'Salted beef fed **enslaved** workers in Brazil and Cuba'] },
        after: { tag: 'From the 1860s', items: ['**Meat extract** made at **Fray Bentos**, Uruguay', '**Frozen meat** on refrigerated ships, from **1877**', 'Beef and mutton to **Britain\'s cities**, 1880s'] },
        continued: { tag: 'Continued', items: ['The pampas: grass for cattle all year', 'Exports to distant markets'] }
      },
      notes: {
        minutes: 2,
        keys: [
          'Pampas: grass all year',
          'Tasajo (salted dried beef) for enslaved workers',
          'Liebig\'s extract, Fray Bentos, from 1865',
          'Le Frigorifique, 1876 to 1877; Paraguay, 1877',
          'Freezing plants in Buenos Aires province, 1880s',
          'Food for cities: the KC\'s second half'
        ],
        land: [
          'The pampas of Argentina and Uruguay are flat grasslands where cattle graze all year. At first the cattle were worth their hides and salted dried beef (tasajo), much of it shipped to feed enslaved workers in Brazil and Cuba.',
          'Then new ways to move meat opened a bigger market. From December 1865, at Fray Bentos in Uruguay, the Liebig company boiled beef down into meat extract for European kitchens. In 1876 and 1877 the French ship Le Frigorifique carried chilled meat across the Atlantic, and from 1877 ships with freezing machines carried frozen meat (the Paraguay, 1877 to 1878). From the 1880s freezing plants in Buenos Aires province sent frozen mutton and beef to Britain.',
          'Food for cities, CED example. Refrigeration itself was not new; the refrigerated ship that could cross an ocean was.',
          'This slide does the reasoning move inside one export: the grass and the herds continued; what changed was where the meat could go and who ate it.'
        ],
        ask: 'What continued on the pampas, and what changed?',
        listenFor: 'The grass and the cattle continued; the cold ship changed where the meat could go, so beef from Argentina reached workers in Britain.',
        avoid: 'Avoid "refrigeration was invented for meat in the 1870s." The ships were new.'
      }
    },
    {
      phase: 'exchange', kind: 'exchange-flow', eyebrow: 'V · Raw Goods Out, Finished Goods Back',
      kc: 'KC-5.1.II.A', title: 'The profits bought finished goods.',
      footer: 'On the Niger Delta, traders gave brokers **cloth, salt, pots and guns** on credit, paid back in **palm oil**.',
      template: {
        places: [
          { name: 'Export economies', note: 'Egypt, West Africa, the Amazon, the Congo, Peru, South Africa, the pampas' },
          { name: 'Industrial countries', note: 'Britain, the United States and others' }
        ],
        flows: [
          { label: 'Raw goods out: cotton, palm oil, rubber, guano, diamonds, meat', dir: 'right' },
          { label: 'Finished goods back: cloth, tools, guns, rails', dir: 'left' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'KC-5.1.II.A, last sentence',
          'Cloth, tools, guns, rails, locomotives',
          'The trust system in the Niger Delta',
          'Who set the terms: 6.5'
        ],
        land: [
          'The last sentence of KC-5.1.II.A: "The profits from these raw materials were used to purchase finished goods." Exporters spent what they earned on the products of industrial factories: cotton cloth, tools, guns, rails and locomotives.',
          'On the Niger Delta, European traders gave African brokers goods (cloth, salt, cooking pots, guns) on credit, the "trust" system, and the brokers paid them back in palm oil.',
          'Stop here. Whether that trade was fair, and who set its terms, is the question Topic 6.5 opens with.'
        ],
        ask: 'What came back to the places that sold raw goods?',
        listenFor: 'Finished goods made in factories: cloth, tools, guns, rails.',
        avoid: 'Avoid answering "was it fair?" now; that is the hand-off to 6.5.'
      }
    },
    {
      phase: 'oldnew', kind: 'continuity-change', eyebrow: 'V · Raw Goods Out, Finished Goods Back · Old and New',
      kc: 'Unit 6: Learning Objective D', title: 'An old pattern at a new scale.',
      footer: 'Name **both**: what kept going, and what changed.',
      template: {
        date: '1750',
        before: { tag: '1450 to 1750 (Unit 4)', items: ['**Silver** and **sugar** from the Americas to Europe', 'Carried by **sailing ships**', 'Mostly from **colonies**'] },
        after: { tag: '1750 to 1900', items: ['Inputs for **factories** and **food for cities**', 'Far more, far faster: **steamships, railways, refrigerated ships**', 'From rainforests to desert islands, many **not colonies** (Argentina, Peru)'] },
        continued: { tag: 'Kept going', items: ['Raw goods out to the industrial world', 'Finished goods back'] }
      },
      notes: {
        minutes: 3,
        keys: [
          'The reasoning move: Continuity and Change',
          'Kept going: raw goods out, finished goods back',
          'Changed: what for, how much, how fast, where',
          'Argentina and Peru were independent',
          'This is Checkpoint 2\'s last step'
        ],
        land: [
          'Since the 1500s, silver and sugar had flowed from the Americas to Europe (Unit 4). Raw goods out, finished goods back was an old pattern, and it continued.',
          'What changed: what the goods were for (factories and city food, not mostly silver and luxuries); how much moved and how fast (steamships, railways, refrigeration, all products of industrialization, Unit 5); and the places drawn in, from rainforests to desert islands, many of them in countries that were not colonies, like Argentina and Peru.',
          'This is the reasoning move the CED assigns 6.4. Checkpoint 2 asks students for one continuity and one change with an example; let them say it before Work Time.'
        ],
        ask: 'Name one thing that kept going and one that changed, with an export as your example.',
        listenFor: 'Kept going: raw goods to Europe. Changed: for example, frozen meat from Argentina on refrigerated ships to feed city workers.',
        ap: 'Continuity and Change: a claim names both and gives evidence for each.'
      }
    },
    {
      phase: 'fortunes', kind: 'timeline-fortunes', eyebrow: 'V · Raw Goods Out, Finished Goods Back · Booms End',
      kc: 'KC-5.1.II.A', title: 'A place that sold one thing depended on it.',
      footer: 'The lines show direction only, not measured amounts.',
      template: {
        range: [1820, 1920], tick: 20,
        cases: [
          { name: 'Egyptian cotton', note: 'Prices', points: [{ year: 1820, level: 0.6 }, { year: 1855, level: 1.6 }, { year: 1864, level: 3.8 }, { year: 1870, level: 1.8 }, { year: 1900, level: 1.8 }], events: [{ year: 1864, label: '1861 to 1865', text: 'Civil War boom' }] },
          { name: 'Peruvian guano', note: 'Exports', points: [{ year: 1841, level: 0 }, { year: 1845, level: 1.6 }, { year: 1860, level: 3.4 }, { year: 1870, level: 3.8 }, { year: 1878, level: 3.0 }, { year: 1880, level: 0.4 }, { year: 1900, level: 0.4 }], events: [{ year: 1872, label: '1870s', text: 'richest islands dug out' }] },
          { name: 'Amazon rubber', note: 'Wild trees', points: [{ year: 1840, level: 0.4 }, { year: 1876, level: 1.2 }, { year: 1900, level: 3 }, { year: 1910, level: 3.8 }, { year: 1920, level: 0.8 }], events: [{ year: 1876, label: '1876', text: 'seeds carried to London' }, { year: 1912, label: '1910s', text: 'Asian plantations take over' }] }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Lines show direction, not amounts',
          'Cotton: boom 1861 to 1865, then fall',
          'Guano: exports began 1841, peaked about 1870; Chinchas nearly dug out early 1870s; war from 1879',
          'Wickham: about 70,000 seeds to Kew, 1876',
          'Asian plantation rubber overtook wild rubber in the 1910s',
          'Environment: a resource can run out or be copied'
        ],
        land: [
          'Egyptian cotton boomed during the American Civil War (1861 to 1865) and fell when American cotton came back.',
          'Guano was taken from a store that built up over centuries and could not be replaced fast. The Chincha Islands, the richest deposits, were nearly dug out by the early 1870s, and Peru turned to poorer islands; exports peaked at about 729,000 tonnes in 1870 (Banco Central de Reserva del Perú series), stayed high through the later 1870s from those poorer islands, and the War of the Pacific, from 1879, broke the boom: Chile took Peru\'s southern coast, with its nitrates and some of its guano. Do not say the war ended the trade. Peru still exported guano afterward, much of it through the British-owned Peruvian Corporation from 1890 (Cushman, "The Most Valuable Birds in the World", 2005).',
          'In 1876 Henry Wickham carried about 70,000 rubber seeds from Brazil to Kew Gardens in London; seedlings went to British colonies in Asia. Plantation trees in rows were easier to tap than wild trees in the forest, and by the 1910s Asian plantation rubber outsold wild rubber and ended the Amazon boom. Say "carried"; whether he "smuggled" them is disputed.',
          'The lines are drawn to show direction only; they are not measured on one scale.'
        ],
        ask: 'Why did each boom end?',
        listenFor: 'Cotton: the war ended and American cotton returned. Guano: the richest islands were dug out. Rubber: plantations elsewhere copied it.',
        avoid: 'Avoid "Wickham smuggled the seeds" as a fact.'
      }
    },
    {
      phase: 'sayit', kind: 'sentence-frame', eyebrow: 'VI · Put It Together · Say It',
      kc: 'Unit 6: Learning Objective D', title: 'Say it.',
      footer: 'The land, the demand, and what was **old** and **new**: that answers the question.',
      template: {
        frame: 'Because {{the land}} gave {{something}}, and {{who}} wanted it for {{what}}, {{a place}} became an export economy. Raw goods still went out, as in Unit 4, but {{what changed}}.',
        exampleLabel: 'Filled in, with an export from outside today\'s six',
        example: 'Because **Brazil\'s warm hills** gave **good ground for coffee**, and **people in Europe and the United States** wanted it **to drink**, **Brazil** became an export economy. Raw goods still went out, as in Unit 4, but **coffee now crossed the ocean by steamship, by the shipload**.'
      },
      notes: {
        minutes: 2,
        keys: [
          'The frame is Checkpoint 2\'s shape',
          'The land: an environmental factor',
          'Who wanted it, and why: the demand',
          'Still and but: continuity and change',
          'The example is outside the six on purpose'
        ],
        land: [
          'This is the shape Checkpoint 2 asks for: the environmental factor, who wanted the export and why, and one continuity and one change. The filled-in example uses Brazilian coffee, which is not one of today\'s six, so the slide models the move without answering Checkpoint 2.',
          'Have two or three students say a different export aloud before Work Time.',
          'The "but" must name a real change: what the goods were for, how much moved and how fast, or the places drawn in.'
        ],
        ask: 'Give me one of today\'s exports and say the sentence.',
        listenFor: 'A specific environment, a specific demand, and a real change.',
        ap: 'Continuity and Change, tied to the objective\'s environmental factors.'
      }
    },
    {
      retelling: true, phase: 'retell', kind: 'cine-matrix', eyebrow: 'Put It Together · The Whole Topic',
      title: 'The land picked the export. The factories made the demand.',
      template: {
        columns: [{ name: 'Where' }, { name: 'What the land gave' }, { name: 'Who wanted it' }],
        rows: [
          { label: 'Cotton', cells: ['Egypt', 'Nile water, sun, summer canals', 'Textile mills'] },
          { label: 'Palm oil', cells: ['West Africa', 'Oil palms of the forest belt', 'Soap, candle and machine makers'] },
          { label: 'Rubber', cells: ['Amazon, Congo', 'Wild trees and vines', 'Factories; tire makers'] },
          { label: 'Guano', cells: ['Peru, Chile', 'A rainless coast and seabirds', 'Farms that fed cities'] },
          { label: 'Diamonds', cells: ['South Africa', 'Volcanic rock', 'Wealthy buyers in Europe'] },
          { label: 'Meat', cells: ['Argentina, Uruguay', 'Grassland all year', 'City workers'] }
        ],
        result: { label: 'So', text: 'What came back: **finished goods**. Kept going: raw goods out, as since Unit 4. Changed: **what for, how much, how fast, and where**.' }
      },
      notes: {
        minutes: 5,
        keys: [
          'Show it, hide it, redraw from memory',
          'Six rows: six exports, six environments',
          'Columns: the environment and the demand',
          'Cells are labels; students explain the links',
          'Correct the myths from these rows'
        ],
        land: [
          'This is the slide the lesson drives toward. Show it, then hide it and have students redraw the six rows from memory.',
          'The rows are the KC\'s three kinds of export economy: industrial crops (cotton, palm oil), natural resources taken from the land (rubber, guano, diamonds) and food (meat). The middle column is the objective\'s environmental factor; the last column is the KC\'s demand; the line underneath is the KC\'s last sentence and the reasoning move.',
          'The cells stay short labels on purpose. Checkpoint 2 asks students to explain how the environment decided what a place could sell; the table does not do that for them.',
          'Myths, corrected from these rows. "The land alone made a place an exporter": the last column is demand from far away. "Every export was grown on a plantation": the middle column says wild trees and vines, seabirds and volcanic rock. "The Congo was a Belgian colony": Leopold\'s own state until 1908. "Refrigeration was invented for meat": the cold ship was new. "A boom lasts": guano dug out, Amazon rubber copied.'
        ],
        ask: 'Which column decided what a place could sell, and which decided how much?',
        listenFor: 'The land decided what; the demand from factories and cities decided how much.'
      }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Work Time · Modules 05, 06, 07, 10',
      title: 'Now you do the history.',
      footer: 'In this order. Checkpoint 2 not finished in class? It is homework.',
      template: {
        modules: [
          { code: 'Module 05', name: 'Skill Builder', note: 'Source Mary Kingsley.', url: '../unit-6/lesson-6-4-global-economic-development.html#modules' },
          { code: 'Module 06', name: 'Checkpoint 1', note: 'On your own, no coach.', url: '../unit-6/lesson-6-4-global-economic-development.html#modules' },
          { code: 'Module 07', name: 'Evidence Lab', note: 'What the land gave, and who wrote it down.', url: '../unit-6/lesson-6-4-global-economic-development.html#modules' },
          { code: 'Module 10', name: 'Checkpoint 2', note: 'Draft, work with Socrates, revise.', url: '../unit-6/lesson-6-4-global-economic-development.html#modules' }
        ]
      },
      notes: {
        minutes: 35,
        keys: [
          'All four required today, in order',
          'Skill Builder: source Mary Kingsley',
          'Checkpoint 1: no coach',
          'Evidence Lab: environment claims and a writer\'s purpose',
          'Checkpoint 2 unfinished = homework',
          'Early finishers: Primary Source or BeInTheRoom'
        ],
        land: [
          'Modules 05, 06, 07 and 10 are required today, with the First & 10 (the build\'s call, story draft call 11). Each button opens the lesson page.',
          'The Skill Builder (Module 05) teaches 2.B on an everyday example, then asks students to source Mary Kingsley\'s Travels in West Africa (1897) on palm oil: who wrote it and when, her point of view, her purpose and readers, and what it can show and might leave out.',
          'Checkpoint 1 (Module 06), with no coach, asks for the two kinds of demand, one crop, one resource taken from the land, meat from the pampas, and what the profits bought. Give feedback in the room.',
          'The Evidence Lab (Module 07) holds Fillmore\'s message, Kingsley on palm oil and wild rubber, the 1911 Britannica on Congo rubber, and the reference map. Students make a claim about how the environment shaped what places sold, then explain how a writer\'s point of view or purpose shapes a card.',
          'Checkpoint 2 (Module 10) is the objective: two exports from different environments, the environmental factor and the demand for each, and one continuity and one change from Unit 4\'s pattern. Socrates is told the skill is Continuity and Change. The revised answer in the box is what goes to Canvas.',
          'Early finishers, optional: the Primary Source (Module 08), Fillmore\'s whole paragraph, or the BeInTheRoom, The Rubber Quota, where students decide what a Congo village should do when the state demands more rubber.'
        ],
        ask: 'Does your answer name what the land gave, who wanted it, and what was old and new?',
        listenFor: 'Skill Builder: a point of view and purpose drawn from Kingsley\'s situation. Checkpoint 1: a specific example for each step. Checkpoint 2: two environments, the demand for each, and a real continuity and change.'
      }
    },
    {
      phase: 'close', kind: 'frame-subtitle',
      title: 'The land picked the export. The factories made the demand.',
      subtitle: 'Next: selling raw goods and buying finished ones sounds like a fair trade. Who set the terms?',
      notes: {
        minutes: 2,
        keys: [
          'Back to the 1851 machine',
          'Students can now say where its cotton came from, and what else factories and cities wanted',
          'The sentence answers objective D',
          'Hand off to 6.5: who set the terms'
        ],
        land: [
          'The picture returns to the 1851 cotton machinery from the opening slide. Students can now say where its cotton came from, what else factories and cities wanted, why the land decided which places could sell it, and what was old and new about the trade.',
          'This sentence answers learning objective D: environmental factors decided what places could sell, and industrial demand decided how much the world would buy.',
          'Leave the 6.5 question open; do not answer it.'
        ],
        ask: 'What is the one-sentence answer to Topic 6.4?',
        listenFor: 'Factories that needed raw materials and cities that needed food turned regions into export economies shaped by their land, water and climate; the profits bought finished goods; an old pattern at a new scale.'
      }
    }
  ]
};
