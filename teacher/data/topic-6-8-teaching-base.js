/*
 * Topic 6.8 canonical Teaching OS source.
 * CED: Fall 2026 p. 124 (scripts/lib/ced-source/unit-6.js). Learning
 * objective I: explain the relative significance of the effects of
 * imperialism from 1750 to 1900. Key Concepts, printed on the page as
 * "Review: Unit 6 Key Concepts": KC-5.1, KC-5.2, KC-5.3 and KC-5.4.
 * Reasoning process: Causation (Unit at a Glance, pp. 113 and 114).
 * Suggested skill: 6.D Argumentation (corroborate, qualify, or modify an
 * argument). No illustrative examples and no thematic focus are printed;
 * every case is retrieved from Topics 6.1 to 6.7. The CED's sample activity
 * (p. 115, Activity 3: list four effects, rank them, then the sentence frame
 * "While imperialism in the 19th century had many effects, including ____,
 * the most significant was ____ because ____") is the lesson's spine.
 * Story: docs/TOPIC-6-8-STORY-DRAFT.md, approval delegated to the independent
 * reviewer loop (Jeff's standing rule of 2026-10-12). First & 10 "Which
 * Change Mattered Most?" is written from the same story, and this deck
 * retells it.
 * Spine: every effect of imperialism was real; which mattered most depends on
 * how you measure it. Measure it with three yardsticks (how many people it
 * reached, how long it lasted, how deep it went), then let the evidence argue
 * back: corroborate, qualify, modify.
 * Wall version: Weigh it, don't list it. How many? How long? How deep? Then
 * let the evidence argue back.
 * Retelling slide: the yardstick board (phase 'retell').
 *
 * Built in the lesson shape (docs/PRESENTATION-AUTHORING.md section 7), with
 * Topics 4.4 and 6.7 as the models: `outline` is the teaching outline the
 * briefing opens on; a road map before the First & 10 shows the same section
 * headers; every story slide's eyebrow names its section; no projected slide
 * carries a minute count; the myths live in `outline.watch` and the retelling
 * notes; one Work Time launch pad follows the retelling slide.
 *
 * 6.D is modeled on one claim in the open (phase 'redline'): corroborated with
 * China and Argentina, qualified with the Congo, and modified into a more
 * complex claim. The Skill Builder asks students to make the same three moves
 * on a different claim (new rulers mattered most).
 *
 * Five slide templates were made for this topic (round 17 of the library,
 * 2026-12-15, Jeff's request): yardstick (phase 'retell'), ripple ('ripple'),
 * long-shadow ('shadow'), redline ('redline') and podium ('podium').
 *
 * Class dates: none on the schedule yet (it ends at the Semester 1 Final,
 * 2026-12-18). Required modules (story draft call 11): 02 First & 10, 05
 * Skill Builder, 06 Checkpoint 1, 07 Evidence Lab and 10 Checkpoint 2; the
 * Primary Source (Dadabhai Naoroji, 1871) is optional. 6.8 is the unit's
 * summary topic, so it has no BeInTheRoom (Jeff, 2026-11-11). When the
 * schedule lists 6.8, its modules must match outline.required and the Work
 * Time pad.
 *
 * Pictures: five new AI reconstructions (docs/TOPIC-6-8-IMAGE-PROMPTS.md) and
 * six reused from Topics 6.3, 6.6 and 6.7, each labeled by the renderer
 * exactly "Historical Reconstruction - AI Generated", never in the Evidence
 * Lab and never called evidence. The Evidence Lab keeps six real objects from
 * Topics 6.2 to 6.6. Pictures: topic-6-8-presentation-assets.js.
 */
window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '6.8',
    minutes: 90,
    title: 'Causation in the Imperial Age',
    subtitle: 'Weigh it, don\'t list it. How many? How long? How deep? Then let the evidence argue back.',
    essentialQuestion: 'Of all the things imperialism changed between 1750 and 1900, which mattered most, and how would you prove it?',
    apFocus: 'Causation, with Argumentation 6.D',
    endTarget: 'Students can explain four effects of imperialism from 1750 to 1900 with evidence from Unit 6: new rulers (KC-5.2), a world economy built around the factories that raised standards of living for some (KC-5.1), pushback that built, kept, changed or broke states (KC-5.3), and people on the move (KC-5.4). They can measure an effect with three yardsticks (how many people or places it reached, how long it lasted, how deep it went), explain how one effect helped cause another, and answer the learning objective with the CED\'s sentence frame, then corroborate, qualify or modify their claim with evidence that argues back (6.D).'
  },

  priorities: {
    must: [
      'Answer the objective\'s word "relative": not what imperialism changed, but which effects mattered more and which less, and by what measure.',
      'Give the three yardsticks and use them on every effect: how many people or places it reached, how long it lasted, how deep it went.',
      'Band all four review Key Concepts to an effect: KC-5.2 new rulers, KC-5.1 the world economy ("for some"), KC-5.3 pushback, KC-5.4 people on the move.',
      'Model 6.D once in the open on the redline: corroborate, qualify, modify.',
      'Land the spine on the yardstick board: the ranking changes with the yardstick, and the effects were tied together.'
    ],
    should: [
      'Keep "for some" in every judgment about the economy: the gains went to some people, not to all.',
      'Show how one effect helped set off the others, and say it is an argument, not a fact you can look up.',
      'Correct the myths on the retelling slide: "there is one right answer"; "a list of effects is an argument"; "the effects happened separately"; "imperialism only meant new flags"; "colonized people just accepted it"; "imperialism made everyone richer."'
    ],
    could: [
      'Point students who want more depth to the deep reading, "Weighing the Effects of Empire."',
      'Offer the Primary Source, Dadabhai Naoroji weighing British rule in 1871, as an early-finisher option.'
    ]
  },

  outline: {
    required: ['02 First & 10', '05 Skill Builder', '06 Checkpoint 1', '07 Evidence Lab', '10 Checkpoint 2'],
    sections: [
      { label: 'I', title: 'The Question and the Yardsticks', kc: 'Unit 6: Learning Objective I', points: [
        '"Relative": which mattered more, and which less',
        'How many people or places did it reach?',
        'How long did it last?',
        'How deep did it go: daily life and who decided?'
      ] },
      { label: 'II', title: 'New Rulers', kc: 'KC-5.2', points: [
        'British India: about 230 million ruled directly, about 60 million under princes',
        'Africa: only Ethiopia and Liberia independent by 1914',
        'Deepest where conquest came: the Congo',
        'But not everywhere: China and Argentina'
      ] },
      { label: 'III', title: 'A World Economy', kc: 'KC-5.1', points: [
        'Raw goods out, finished goods back',
        'India\'s cloth trade reversed',
        'Congo rubber, from the forest to the factories',
        'Standards of living rose "for some"'
      ] },
      { label: 'IV', title: 'Pushback', kc: 'KC-5.3', points: [
        'Adwa, 1896: a state kept',
        'Cherokee, the Mahdist state: states built (Sokoto and Zulu from causes of their own)',
        'The Indian National Congress, 1885: a question asked',
        '1857 failed, and still changed who ruled India'
      ] },
      { label: 'V', title: 'People on the Move', kc: 'KC-5.4', points: [
        'Three streams of roughly fifty million journeys each, 1846 to 1940',
        'More than a million Indians under indenture, 1834 to 1917',
        'Both ends of the journey changed'
      ] },
      { label: 'VI', title: 'Weigh It', kc: 'Unit 6: Learning Objective I', points: [
        'How long each effect lasted',
        'The world economy helped set off the others'
      ] },
      { label: 'VII', title: 'Make the Argument', kc: 'Unit 6: Learning Objective I', points: [
        'One claim, corroborated, qualified and modified',
        'The evidence that argues back: the Congo',
        'One ranking, and how to change it',
        'The College Board\'s sentence frame'
      ] }
    ],
    wrap: {
      title: 'Put it together',
      columns: ['How many?', 'How long?', 'How deep?'],
      rows: [
        { label: 'New rulers', cells: ['Hundreds of millions', 'Most colonies independent by the 1960s', 'Deepest where conquest came'] },
        { label: 'World economy', cells: ['Most places of all, even China and Argentina', 'The pattern lasted; booms did not', 'What people grew, dug and bought'] },
        { label: 'Pushback', cells: ['Many places; most armed resistance defeated', 'Ethiopia; the Congress\'s question', 'Built, kept, changed or broke states'] },
        { label: 'On the move', cells: ['Tens of millions of journeys by 1900', 'Chinatown is still there', 'Families at both ends'] }
      ]
    },
    vocabulary: [
      { term: 'Relative Significance', def: 'How much an event or effect mattered compared with the others, not only what it changed.' },
      { term: 'Yardstick', def: 'A measure you use to compare things fairly, such as how many people or places an effect reached.' },
      { term: 'Direct Rule', def: 'Rule in which the colonial government itself made the laws and collected the taxes.' },
      { term: 'Export Economy', def: 'A place that grew, gathered or dug a few products to sell abroad.' },
      { term: 'Standard of Living', def: 'The comfort people could afford: food, clothing, housing and goods.' },
      { term: 'Resistance', def: 'Every way people pushed back against outside rule, from war to new states to new questions.' },
      { term: 'Indenture', def: 'A contract that bound a worker to one employer for a set number of years in return for the voyage.' },
      { term: 'Ethnic Enclave', def: 'A neighborhood where migrants from one homeland live together and keep their language, faith and food.' },
      { term: 'Corroborate', def: 'Find other evidence that agrees with a claim, from other places.' },
      { term: 'Qualify', def: 'Find the evidence that argues back, and limit the claim to fit it.' },
      { term: 'Modify', def: 'Rewrite a claim so it fits all the evidence.' }
    ],
    watch: [
      { myth: '"There is one right answer."', fix: 'The ranking changes with the yardstick. By how many places, the world economy comes first; by how deep, new rulers come first where conquest came. A ranking is defended by its yardstick and its evidence.' },
      { myth: '"A list of effects is an argument."', fix: 'The objective says "relative." An answer that names four effects and ranks none of them has not answered it.' },
      { myth: '"The effects happened separately."', fix: 'They were tied together: factories wanted raw materials, states took land to get them, people pushed back, and plantations and mines pulled migrants.' },
      { myth: '"Imperialism only meant new flags."', fix: 'The world economy reached China and Argentina, which kept their own governments.' },
      { myth: '"Colonized people just accepted it."', fix: 'Pushback built states (the Cherokee constitution, the Mahdist state), kept one (Ethiopia after Adwa) and asked who had the right to rule (the Indian National Congress).' },
      { myth: '"Imperialism made everyone richer."', fix: 'The CED says standards of living rose "for some." The people who grew and gathered the raw goods mostly did not set the price.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the objective, the four Key Concepts, the myths.', students: 'Not projected.', slide: 1 },
    { id: 'beready', label: 'BeReady', range: '0-4', minutes: 4, teacher: 'Retrieve 6.7, 6.3 and 6.4. Bridge: which change mattered most?', students: 'Answer from memory.', slide: 2 },
    { id: 'question', label: 'The Question', range: '4-5', minutes: 1, teacher: 'Pose the topic question over the Liverpool quay.', students: 'Guess, and say how you would prove it.', slide: 3 },
    { id: 'roadmap', label: 'Road Map', range: '5-6', minutes: 1, teacher: 'Show the seven sections before the reading.', students: 'See where the story is going.', slide: 4 },
    { id: 'first10', label: 'First & 10', range: '6-21', minutes: 15, teacher: 'Module 02: students read "Which Change Mattered Most?" in class.', students: 'Build the board: four effects, three yardsticks.', slide: 5 },
    { id: 'yardsticks', label: 'The Yardsticks', range: '21-23', minutes: 2, teacher: 'How many, how long, how deep.', students: 'Which yardstick would you trust most?', slide: 6 },
    { id: 'rulers', label: 'New Rulers', range: '23-25', minutes: 2, teacher: 'A few rulers, hundreds of millions ruled; but not everywhere.', students: 'Who was not asked?', slide: 7 },
    { id: 'bazaar', label: 'The Bazaar', range: '25-27', minutes: 2, teacher: 'Raw cotton out, factory cloth back.', students: 'Who set the terms?', slide: 8 },
    { id: 'ripple', label: 'The Ripple', range: '27-29', minutes: 2, teacher: 'How far Congo rubber reached.', students: 'Which ring changed most?', slide: 9 },
    { id: 'forsome', label: 'For Some', range: '29-31', minutes: 2, teacher: 'Gains for some, at both ends of the trade.', students: 'Who gained, and who set the price?', slide: 10 },
    { id: 'pushback', label: 'Pushback', range: '31-34', minutes: 3, teacher: 'Kept, built, asked.', students: 'What did each one build, keep, change or break?', slide: 11 },
    { id: 'move', label: 'People on the Move', range: '34-36', minutes: 2, teacher: 'Three streams, indenture, both ends.', students: 'Why "journeys", not "people"?', slide: 12 },
    { id: 'shadow', label: 'The Long Shadow', range: '36-38', minutes: 2, teacher: 'How long each effect lasted.', students: 'Which shadow is longest?', slide: 13 },
    { id: 'loop', label: 'Tied Together', range: '38-40', minutes: 2, teacher: 'The economy helped set off the others.', students: 'Say one link as a chain.', slide: 14 },
    { id: 'redline', label: 'The Redline', range: '40-43', minutes: 3, teacher: 'Model 6.D: corroborate, qualify, modify.', students: 'Why is the longer claim stronger?', slide: 15 },
    { id: 'congo', label: 'Argues Back', range: '43-45', minutes: 2, teacher: 'Reaching is not ruling.', students: 'What does the Congo add to the claim?', slide: 16 },
    { id: 'podium', label: 'The Podium', range: '45-47', minutes: 2, teacher: 'One ranking, and how to change it.', students: 'Change the yardstick: who wins?', slide: 17 },
    { id: 'frame', label: 'Sentence Frame', range: '47-49', minutes: 2, teacher: 'The College Board\'s frame, with a different answer.', students: 'Start your own sentence.', slide: 18 },
    { id: 'retell', label: 'Yardstick Board', range: '49-54', minutes: 5, teacher: 'Students rebuild the board from memory; correct the myths here.', students: 'Retell the whole topic.', slide: 19 },
    { id: 'worktime', label: 'Work Time', range: '54-88', minutes: 34, teacher: 'Modules 05, 06, 07 and 10, in that order. Checkpoint 1 with no coach. Checkpoint 2 finishes at home if needed.', students: 'Skill Builder, Checkpoint 1, Evidence Lab, Checkpoint 2.', slide: 20 },
    { id: 'close', label: 'Landing', range: '88-90', minutes: 2, teacher: 'Built in competition: hand off to Unit 7.', students: 'Say the topic in one sentence.', slide: 21 }
  ],

  quickLaunch: [
    { label: 'Student Lesson 6.8', url: '../unit-6/lesson-6-8-causation-in-the-imperial-age.html' },
    { label: 'First & 10', url: '../unit-6/first-and-10-topic-6-8-causation-in-the-imperial-age-capture.html' },
    { label: 'Deep Reading', url: '../unit-6/deep-reading-topic-6-8-causation-in-the-imperial-age.html' }
  ],

  projection: {
    storageKey: 'behistorical-topic-6-8-slide',
    title: 'Topic 6.8 Presentation',
    file: 'present-topic-6-8.html'
  },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'Weigh it, don\'t list it. How many? How long? How deep? Then let the evidence argue back.',
      subtitle: 'Causation, with Argumentation 6.D. One objective (the relative significance of the effects of imperialism), four review Key Concepts, three yardsticks.',
      notes: {
        minutes: 2,
        keys: [
          'Spine: which effect mattered most depends on the yardstick',
          'LO I: "relative significance", not a list',
          'Four effects, one per review Key Concept',
          'Model 6.D once on the redline',
          'Every case retrieved from 6.1 to 6.7',
          'No BeInTheRoom: the unit\'s summary topic'
        ],
        land: [
          'CED p. 124. Learning objective I: explain the relative significance of the effects of imperialism from 1750 to 1900.',
          'The page prints the four Unit 6 Key Concepts as "Review." KC-5.1: the development of industrial capitalism led to increased standards of living for some, and to continued improvement in manufacturing methods that increased the availability, affordability, and variety of consumer goods. KC-5.2: as states industrialized, they also expanded existing overseas empires and established new colonies and transoceanic relationships. KC-5.3: the 18th century marked the beginning of an intense period of revolution and rebellion against existing governments, leading to the establishment of new nation-states around the world. KC-5.4: as a result of the emergence of transoceanic empires and a global capitalist economy, migration patterns changed dramatically, and the numbers of migrants increased significantly.',
          'The reasoning process is Causation: effects, their weight, and one effect helping to cause another. The suggested skill is 6.D, Argumentation: corroborate, qualify, or modify an argument using diverse and alternative evidence. The CED gives no illustrative examples; its evidence is the unit\'s.',
          'The lesson follows the CED\'s own sample activity (p. 115): list four effects, list what changed under each, rank them, then complete the frame "While imperialism in the 19th century had many effects, including ____, the most significant was ____ because ____."',
          'Owns: the argument about relative significance. Bridge only: every case is retold in a sentence or two, never re-taught. The causes of imperialism (6.1, 6.5) are not today\'s question. The Berlin Conference (1884) closes the deck as the hand-off to Unit 7.',
          'Myths, corrected on the retelling slide: "there is one right answer"; "a list of effects is an argument"; "the effects happened separately"; "imperialism only meant new flags"; "colonized people just accepted it"; "imperialism made everyone richer."',
          'Ten pictures are AI reconstructions, each labeled on the slide: four new (Liverpool, a district office, a bazaar, a Congo rubber post) and six students saw earlier in the unit; the close uses the real Berlin Conference engraving. They are scenes, never evidence. The Evidence Lab keeps six real objects. No picture shows violence.'
        ],
        ask: 'What is the one sentence I want every student to leave with?',
        listenFor: 'Every effect of imperialism was real, and which mattered most depends on the yardstick: by how many places, the world economy; by how deep, new rulers where conquest came; and a strong claim takes in the evidence that argues back.',
        avoid: 'Avoid re-teaching any earlier topic. One sentence per case, then weigh it.'
      }
    },
    {
      phase: 'beready', kind: 'beready-recall', eyebrow: 'BeReady · No Notes',
      title: 'Pull Unit 6 back from memory.',
      template: {
        questions: [
          { label: 'Topic 6.7', text: 'Name one thing migration changed at home and one thing it changed where migrants arrived.' },
          { label: 'Topic 6.3', text: 'Name one way people pushed back against an empire.' },
          { label: 'Topic 6.4', text: 'Finish the pattern: raw goods out, ___ back.' }
        ],
        turn: 'You have seen four kinds of change in this unit. Today: **which mattered most?**'
      },
      notes: {
        minutes: 4,
        keys: [
          'Fast answers, no reteaching',
          '1: women\'s new roles; enclaves, prejudice, laws',
          '2: Adwa, 1857, Sokoto, the Congress',
          '3: finished goods back',
          'Bridge: 6.7\'s question'
        ],
        land: [
          'No notes. Take fast answers and do not reteach.',
          'Accept: women at home in Sicily or Taishan taking on roles men had held, and enclaves, prejudice or laws where migrants arrived (1); Adwa, the rising of 1857, the Sokoto Caliphate, the Indian National Congress, the Mahdist state or any other response from 6.3 (2); finished goods back (3).',
          'The bridge is 6.7\'s hand-off: "ideas, conquest, resistance, trade and migration. Which change mattered most?" Today students are the judge.'
        ],
        ask: 'If you had to pick one change from this whole unit that mattered most, what would you pick right now?',
        listenFor: 'Any answer. Write two or three on the board and come back to them on the podium slide.',
        ap: 'Retrieval plus bridge: 6.1 to 6.7 gave the evidence; 6.8 weighs it.'
      }
    },
    {
      phase: 'question', kind: 'frame-subtitle',
      title: 'Of all the things imperialism changed between 1750 and 1900, which mattered most, and how would you prove it?',
      subtitle: 'The Liverpool docks about 1895: cotton, palm oil, rubber and tea from around the world on one quay.',
      notes: {
        minutes: 1,
        keys: [
          'An AI reconstruction, labeled on the slide',
          'Liverpool, about 1895: one industrial port',
          'Goods from around the world on one quay',
          'Ask how they would prove an answer'
        ],
        land: [
          'The picture is an AI reconstruction, not a photograph: the Liverpool docks about 1895, with bales of cotton, barrels of palm oil, balls of raw rubber and tea chests on one quay, steamships behind and dock workers at work. It is labeled on the slide, and it is a scene, not evidence.',
          'Every pile on that quay came from a place imperialism changed. Ask which change mattered most, and then the harder question: how would you prove it? Keep the guesses on the board.',
          'Do not answer yet. Section I gives the yardsticks.'
        ],
        ask: 'Which change do you think mattered most, and how would you prove it to someone who disagreed?',
        listenFor: 'Any guess. The second half matters more: students will need a measure. That is section I.'
      }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Today\'s Road Map',
      title: 'Where we are going today.',
      template: {
        question: 'Of all the things imperialism changed between 1750 and 1900, which mattered most?',
        stops: [
          { label: 'I', text: 'The Question and the Yardsticks' },
          { label: 'II', text: 'New Rulers' },
          { label: 'III', text: 'A World Economy' },
          { label: 'IV', text: 'Pushback' },
          { label: 'V', text: 'People on the Move' },
          { label: 'VI', text: 'Weigh It' },
          { label: 'VII', text: 'Make the Argument' },
          { label: '✓', text: 'Weigh it, don\'t list it. How many? How long? How deep? Then let the evidence argue back.', key: true }
        ],
        thenLabel: 'Then',
        then: 'Skill Builder · Checkpoint 1 · Evidence Lab · Checkpoint 2'
      },
      notes: {
        minutes: 1,
        keys: [
          'The whole day before the reading',
          'II to V: one effect per Key Concept',
          'VI and VII: weigh, then argue',
          'Same headers as the reading and your outline'
        ],
        land: [
          'Read the seven headers aloud before the First & 10, so students know the story\'s shape before they meet its details. Every story slide\'s eyebrow names its section (I to VII).',
          'Section I gives the yardsticks. Sections II to V are the four effects, one for each review Key Concept: KC-5.2, KC-5.1, KC-5.3 and KC-5.4. Section VI weighs them, and section VII makes and tests an argument, which is the learning objective and skill 6.D.'
        ],
        ask: 'Which effect do you expect to win, before you have measured anything?',
        listenFor: 'Any guess; return to it on the podium slide.'
      }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10',
      title: 'Build the board as you read.',
      subtitle: 'Four effects down the side. How many? How long? How deep? across the top. One piece of evidence in every box you can fill.',
      action: { label: 'Open First & 10', url: '../unit-6/first-and-10-topic-6-8-causation-in-the-imperial-age-capture.html' },
      notes: {
        minutes: 15,
        keys: [
          'Read "Which Change Mattered Most?" in class',
          'Students build a four-by-three board',
          'Q1 and Q2 Causation; Q3 Argumentation',
          'Answers reach Canvas via Gather'
        ],
        land: [
          'Students read "Which Change Mattered Most?" in class. It has seven sections, so give it the time it needs. The slides that follow retell it with evidence, so they are retrieval, not a first telling.',
          'Circulate for students building the board: four rows (new rulers, world economy, pushback, people on the move) and three columns (how many, how long, how deep). A box that stays thin tells them something too.',
          'Questions 01 and 02 are Causation (measure one effect with two yardsticks; one effect helping cause another); question 03 is Argumentation (the College Board\'s sentence frame, plus one piece of evidence that argues back). The answers reach Canvas through Gather All My Work.'
        ],
        ask: 'Which box on your board was hardest to fill, and what does that tell you?',
        listenFor: 'Any box with a reason. A thin box can be evidence: pushback is thin on "how many" because most armed resistance was defeated.'
      }
    },
    {
      phase: 'yardsticks', kind: 'perspective-bands', eyebrow: 'I · The Question and the Yardsticks',
      kc: 'Unit 6: Learning Objective I', title: '“Mattered most” needs a ruler.',
      footer: 'The objective says **relative**: which mattered **more**, which **less**, and by what measure.',
      template: {
        voices: [
          { name: 'How many?', label: 'It measures', priority: 'How many people or places the effect reached', responseLabel: 'For example', response: 'British India: about **230 million** people ruled directly' },
          { name: 'How long?', label: 'It measures', priority: 'How long the change lasted', responseLabel: 'For example', response: 'San Francisco\'s Chinatown is **still there**' },
          { name: 'How deep?', label: 'It measures', priority: 'How much it changed daily life, and who decided', responseLabel: 'For example', response: 'In the Congo, agents **forced** villages to bring in rubber' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'LO I: "relative significance"',
          '"Tallest" needs a ruler; "most" needs a yardstick',
          'Three yardsticks: how many, how long, how deep',
          '"How deep": daily life and who decided',
          'The CED\'s own measure: "the amount of change"'
        ],
        land: [
          'The objective does not ask what imperialism caused. It asks for the relative significance of its effects: which mattered more and which less. A list of four effects with no ranking has not answered it.',
          '"Mattered most" needs a measure, the way "tallest" needs a ruler. Three yardsticks: how many people or places did it reach; how long did it last; how deep did it go, meaning how much it changed people\'s everyday lives and who got to make the decisions.',
          'The CED\'s sample activity ranks the effects "based on the amount of change each caused." The three yardsticks are three ways of measuring the amount of change.',
          'Each example on the slide comes back later: India in section II, Chinatown in section V, the Congo in sections III and VII.'
        ],
        ask: 'Which yardstick would you trust most to decide what mattered, and why?',
        listenFor: 'Any choice with a reason. Point out that a different yardstick will give a different winner: that is section VI.'
      }
    },
    {
      phase: 'rulers', kind: 'cine-lower', eyebrow: 'II · New Rulers',
      kc: 'KC-5.2', title: 'A few rulers, hundreds of millions ruled.',
      footer: '**But not everywhere:** China kept its emperor, and Argentina, independent since 1816, was no one\'s colony.',
      template: {
        beats: [
          { label: 'India, about 1900', text: 'About **a thousand** British men at the top of the civil service.' },
          { label: 'Direct rule', text: 'About **230 million** people ruled directly; about **60 million** more under Indian princes.' },
          { label: 'Africa', text: 'Mostly coastal trading posts in 1870, apart from Algeria and the far south. By **1914**, only Ethiopia and Liberia independent.' },
          { label: 'Not asked', key: true, text: 'No African state was invited to **Berlin**. New rulers set the laws, taxes and borders.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'An AI reconstruction: a district office, about 1890',
          'KC-5.2: "existing" empires and "new" colonies',
          'India: about 230 million direct, 60 million princes',
          'Africa: only Ethiopia and Liberia by 1914',
          'Japan took Taiwan (1895); the US, the Philippines (1898)',
          'But not China or Argentina'
        ],
        land: [
          'The picture is an AI reconstruction of a British district office in northern India about 1890: one British official at a desk, an Indian farmer with a petition, and Indian clerks along the wall. It is a scene, not evidence. Its point is in the numbers: around 1900 about a thousand British men at the top of the civil service, with Indian clerks and an army of mostly Indian soldiers, ruled about 230 million people directly. Indian princes, under British oversight, ruled about 60 million more.',
          'KC-5.2 names both kinds of expansion: existing empires grew (British India), and new colonies were made (most of Africa after 1880). In 1870 European states held mostly trading posts on Africa\'s coasts, apart from French Algeria and Britain\'s Cape Colony and Natal in the south; by 1914 only Ethiopia and Liberia were independent. Japan took Taiwan in 1895 and the United States took the Philippines in 1898.',
          'How deep: new rulers decided the laws, the taxes and the borders, and no African state was invited to the Berlin Conference. Where conquest came hardest it went deepest: in King Leopold\'s Congo, agents forced villages to bring in rubber (slide 16).',
          'The footer is the limit: China, the country with the most people in the world, kept its emperor, and Argentina, independent since 1816, was no one\'s colony. Hold that for section III.'
        ],
        ask: 'Measure this effect with one yardstick. What does it score, and what is your evidence?',
        listenFor: 'How many: hundreds of millions, from India to almost all of Africa. How deep: the laws, the taxes and the borders, decided by outsiders.'
      }
    },
    {
      phase: 'bazaar', kind: 'cine-context', eyebrow: 'III · A World Economy',
      kc: 'KC-5.1', title: 'Raw cotton out, factory cloth back.',
      footer: 'It reached lands that **kept their own governments**: China could not set its own tariffs; British money owned most of Argentina\'s railways.',
      template: {
        caption: 'A cloth seller, a village couple and a weaver across the lane, northern India, about 1885.',
        event: { label: 'In the bazaar', text: 'A village couple buys cloth. Across the lane, a **weaver** works at a hand loom.' },
        bigger: { label: 'The bigger story', text: 'India, once the world\'s great maker of cotton cloth, sent **raw cotton** to Britain and bought back **British factory cloth**.' },
        connect: { label: 'The pattern', text: '**Raw goods out, finished goods back.** Whoever set the terms kept the advantage.' },
        so: { label: 'So', text: 'The world economy changed what people grew, made and bought, far from any factory.' }
      },
      notes: {
        minutes: 2,
        keys: [
          'An AI reconstruction: a cloth bazaar, about 1885',
          'Export economy: a few products to sell abroad',
          'India: raw cotton out, British cloth back',
          'Palm oil, rubber, guano, diamonds, beef',
          'China\'s tariffs; Argentina\'s railways; Egypt, 1882'
        ],
        land: [
          'The picture is an AI reconstruction of a cloth bazaar in northern India about 1885: a cloth seller showing cloth to a village couple, and a handloom weaver across the lane. It is a scene, not evidence, and it does not show where that cloth was made. The pattern is in the words.',
          'Factories needed raw materials, and industrial cities needed food. Together they turned region after region into an export economy: Egyptian cotton, West African palm oil, Congo rubber, Peruvian guano, South African diamonds, Argentine beef (6.4). The profits bought finished goods: raw goods out, finished goods back.',
          'Whoever set the terms kept the advantage (6.5). India, once the world\'s great maker of cotton cloth, sent raw cotton to Britain and bought back British factory cloth. China kept its emperor but lost the power to set its own tariffs after the Opium Wars. British money built Argentina\'s docks and, by the early 1900s, owned most of its railways. Egypt borrowed heavily, could not pay, and in 1882 was occupied by Britain.',
          'That is why this effect is wider than new rulers: it reached lands that kept their own governments. KC-5.2 calls these "transoceanic relationships."'
        ],
        ask: 'This effect reached China and Argentina, which kept their own governments. What does that do to its score on "how many"?',
        listenFor: 'It raises it: the world economy reached more places than any empire did. If a student says "more people", ask how we would know. Nobody counted them.'
      }
    },
    {
      phase: 'ripple', kind: 'ripple', eyebrow: 'III · A World Economy · One Export',
      kc: 'KC-5.1', title: 'How far did Congo rubber reach?',
      template: {
        center: { name: 'Congo rubber', text: 'About 1900' },
        listLabel: 'From the forest outward',
        rings: [
          { name: 'The villages', text: 'Agents forced villages to bring in **rubber**, with beatings and hostage-taking.', key: true },
          { name: 'The colony', text: 'Exports rose from about **£6,000** in 1886 to over **£1,100,000** in 1900.' },
          { name: 'Belgium', text: 'Profits went to **King Leopold** and the companies that held the land.' },
          { name: 'Factories and buyers', text: 'Rubber for **bicycle tires**, hoses and insulated wire, in industrial countries.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'One export, from the forest outward',
          'The villages: forced collection',
          'About £6,000 (1886) to over £1,100,000 (1900)',
          'Profits to Leopold and the companies',
          'Rubber for tires, hoses and wire'
        ],
        land: [
          'Follow one export from where it started to the farthest people it touched. In the villages of King Leopold\'s Congo Free State, agents forced people to bring in wild rubber, with beatings, hostage-taking and killing (6.2, 6.4).',
          'Rubber exports from the Congo were worth about £6,000 in 1886 and over £1,100,000 in 1900. The profits went to Leopold and to the companies that held the land.',
          'At the outer ring, factories in industrial countries made rubber into bicycle tires, hoses and insulated wire. The same export was a convenience at one end and forced labor at the other.',
          'Ask which ring changed most. The answer depends on the yardstick: the outer ring spread the widest; the inner ring went deepest.'
        ],
        ask: 'Which ring did Congo rubber change most, and by which yardstick?',
        listenFor: 'The villages, by how deep: forced labor and violence. The factories and buyers, by how many places: the widest spread, but the least change to their lives.'
      }
    },
    {
      phase: 'forsome', kind: 'balance', eyebrow: 'III · A World Economy · For Some',
      kc: 'KC-5.1', title: 'Better lives, for some.',
      template: {
        jobLabel: 'The question',
        job: 'Who gained?',
        left: { tag: 'Industrial countries', name: 'Factory towns', when: '1800s', text: 'Palm oil made **soap and candles**. Better machines made cloth **cheaper** and goods more **varied**.' },
        right: { tag: 'Export regions', name: 'Egypt, the Niger Delta, the Congo', when: '1800s', text: 'Grew, gathered or dug the raw goods, and mostly **did not set the price**.' },
        claimLabel: 'The College Board\'s two words',
        claim: 'Industrial capitalism raised standards of living "**for some**."'
      },
      notes: {
        minutes: 2,
        keys: [
          'KC-5.1: "increased standards of living for some"',
          'Palm oil imports: under 200 to over 30,000 tons a year',
          'Cheap soap, candles and cloth',
          'Who set the price?',
          'Every economy judgment says for whom'
        ],
        land: [
          'KC-5.1 says industrial capitalism raised standards of living "for some." The words "for some" are easy to drop and they matter.',
          'In the industrial countries the gains were real. Britain\'s imports of West African palm oil rose from under 200 tons a year in the late 1790s to more than 30,000 tons a year by the early 1850s; palm oil made soap and candles. Cotton cloth got cheap.',
          'The raw materials came from people in Egypt, the Niger Delta and the Congo, who mostly did not set the price. And the steps that earned the most (making the goods, shipping them, lending the money) stayed in Europe and the United States.',
          'So any judgment about the economy has to say for whom. A student who writes "the economy made life better" has dropped half the Key Concept.'
        ],
        ask: 'Finish the sentence: the world economy raised standards of living for ___, but not for ___.',
        listenFor: 'For many people in industrial countries; not for most of the people who grew, gathered or dug the raw goods.'
      }
    },
    {
      phase: 'pushback', kind: 'cine-trio', eyebrow: 'IV · Pushback',
      kc: 'KC-5.3', title: 'Pushback kept, built and asked.',
      footer: 'Even failure changed something: the rising of **1857** failed, and in **1858** Parliament ended Company rule in India.',
      template: {
        claimLabel: 'Ask of every response',
        claim: 'What did it **build**, **keep**, **change** or **break**?',
        panels: [
          { label: 'Kept a state', note: 'Adwa, 1 March 1896', items: ['Menelik II\'s army defeats an Italian army', 'Ethiopia stays independent'] },
          { label: 'Built states', note: 'At the edges of empires', items: ['The Cherokee constitution (1827)', 'The Mahdist state, 1885 to 1898', 'Also at the edges: Sokoto and the Zulu Kingdom, from causes of their own'] },
          { label: 'Asked who should rule', note: 'Bombay, December 1885', items: ['72 delegates meet as the Indian National Congress', 'In the next century, it leads India\'s movement for independence'] }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'Three AI reconstructions from Topic 6.3',
          'KC-5.3: "revolution and rebellion ... new nation-states"',
          'Kept: Ethiopia after Adwa',
          'Built: Cherokee, Mahdist state (Sokoto and Zulu from causes of their own)',
          'Asked: the Congress, 72 delegates, 1885',
          'Broke: the Xhosa Cattle-Killing'
        ],
        land: [
          'The three pictures are AI reconstructions students saw in Topic 6.3: the Ethiopian army near Adwa, scholars in Hausaland in the 1820s, and the first Indian National Congress in Bombay. Each is labeled on the slide, and each is a scene, not evidence.',
          'Empires pushed, and people pushed back. KC-5.3 begins with the revolutions of Unit 5, such as Haiti\'s; in Unit 6 the College Board places anticolonial movements and rebellions under it (KC-5.3.III.D and III.E), so pushback is an effect with results of its own. Ask of each response: what did it build, keep, change or break?',
          'Kept: at Adwa on 1 March 1896, the army of Emperor Menelik II defeated an Italian army, and Ethiopia stayed independent. Built: the Sokoto Caliphate in West Africa, the Zulu Kingdom, the Cherokee Nation with its written constitution of 1827, and the Mahdist state in Sudan, 1885 to 1898. Not all of these answered empire: Sokoto (a jihad against the Hausa kings, from 1804) and the Zulu Kingdom grew mostly from causes of their own, before European rule reached them; the Cherokee and the Mahdist state did answer outside pressure. Asked: in December 1885, 72 delegates met in Bombay as the Indian National Congress, which in the next century would lead India\'s movement for independence.',
          'Broke: some movements followed religious hope and broke the people who tried them, as the Xhosa Cattle-Killing did in 1856 and 1857. Changed: the rising of 1857 failed, and in 1858 Parliament ended the East India Company\'s rule.'
        ],
        ask: 'Pushback scores low on "how many", because most armed resistance was defeated. Which yardstick gives it a higher score, and why?',
        listenFor: 'How long: Ethiopia stayed independent, and the Congress\'s question outlasted British rule in India. Or how deep: it built, kept or broke states.'
      }
    },
    {
      phase: 'move', kind: 'cine-mosaic', eyebrow: 'V · People on the Move',
      kc: 'KC-5.4', title: 'More people moved, farther, than ever before.',
      template: {
        lines: [
          { label: '3 streams', text: 'Roughly **fifty million** journeys each, 1846 to 1940.' },
          { label: 'Indenture', text: 'More than **a million** Indians, 1834 to 1917.' },
          { label: 'Both ends', text: 'Women took on new roles at home; migrants built **enclaves** abroad.' },
          { label: 'Walls', key: true, text: 'The **Chinese Exclusion Act** (1882); Australia\'s dictation test (1901).' }
        ],
        tiles: [
          { label: 'Port Louis, about 1855' },
          { label: 'Genoa, 1890s' },
          { label: 'San Francisco, about 1885' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Three AI reconstructions from Topics 6.6 and 6.7',
          'KC-5.4: migration "changed dramatically"',
          'Three streams of about fifty million journeys each',
          'Counts run to 1940; some went twice',
          'Indenture: more than a million Indians',
          'Both ends changed (6.7)'
        ],
        land: [
          'The three pictures are AI reconstructions students saw in Topics 6.6 and 6.7: indentured workers arriving at Port Louis in Mauritius, Italian emigrants at Genoa, and a Chinatown street in San Francisco. Each is labeled, and each is a scene, not evidence.',
          'Steamships, railways and a world economy that wanted workers moved more people, farther, than ever before. A historian who added up long-distance migrations from 1846 to 1940 found three great streams of roughly fifty million journeys each: Europeans to the Americas; Indians and southern Chinese to Southeast Asia, the shores of the Indian Ocean and the South Pacific; and northern Chinese, Russians, Koreans and Japanese to Manchuria, Siberia and Central Asia. Those counts run to 1940, the two Asian streams grew most after 1900, and some people made the trip more than once: that is why the slide says journeys, not people.',
          'Many chose to go; many did not choose freely. More than a million Indians went overseas between 1834 and 1917 under indenture.',
          'Migration changed both ends (6.7): women at home in Sicily and Taishan took on roles men had held; migrants built enclaves from San Francisco to Singapore; and many receiving societies built walls of law, from the Chinese Exclusion Act (1882) to Australia\'s dictation test (1901).'
        ],
        ask: 'Fewer people moved than lived under new rulers. Which yardstick might still rank it high?',
        listenFor: 'How deep: it changed families at both ends. Or how long: enclaves like Chinatown are still there.'
      }
    },
    {
      phase: 'shadow', kind: 'long-shadow', eyebrow: 'VI · Weigh It · How Long',
      kc: 'Unit 6: Learning Objective I', title: 'How long did each effect last?',
      footer: 'Ethiopia was occupied by Italy from **1936 to 1941**, then independent again.',
      template: {
        axis: { from: 1750, to: 2000, ticks: [1750, 1800, 1850, 1900, 1950, 2000] },
        marker: { year: 1900, label: 'Unit 6 ends' },
        solidLabel: 'Built up to 1900',
        shadowLabel: 'Still felt after 1900',
        rows: [
          { tag: 'KC-5.2', name: 'New rulers', from: 1757, peak: 1900, to: 1975, note: 'India independent in **1947**; most of Africa by the **1960s**' },
          { tag: 'KC-5.1', name: 'A world economy', from: 1750, peak: 1900, ongoing: true, note: 'The pattern lasted; guano and Amazon rubber **booms** did not' },
          { tag: 'KC-5.3', name: 'Pushback', from: 1780, peak: 1900, to: 1947, note: 'Ethiopia stayed independent; the Congress\'s question, answered in **1947**' },
          { tag: 'KC-5.4', name: 'People on the move', from: 1834, peak: 1900, ongoing: true, note: 'Enclaves like **Chinatown** are still there' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Solid bar to 1900; the shadow is what lasted',
          'New rulers: India 1947, most of Africa by the 1960s',
          'Economy: the pattern lasted; booms did not',
          'Pushback: Ethiopia; the Congress\'s question',
          'Migration: Chinatown still there',
          'By how long, it is close'
        ],
        land: [
          'Each bar is solid from its starting year to 1900, where Unit 6 ends (the dashed line), then fades into what was still felt after 1900. An arrow past the right edge means it is still with us. Each bar starts at a marker, not an exact beginning: 1757 is Plassey in India, 1780 the rising of Túpac Amaru II in Peru (Topic 6.3), the kind of revolt KC-5.3 says began in the 18th century, and 1834 the first Indian indentured workers.',
          'New rulers: India became independent in 1947, and most of Africa by the 1960s; a few colonies lasted into the 1970s. The world economy: the pattern of raw goods out and finished goods back lasted, but single booms did not; the richest guano islands were dug out by the 1870s, and Asian plantations ended the Amazon\'s rubber boom by the 1910s. Pushback: in 1914 Ethiopia was one of only two independent African states, and the question the Congress asked was answered with India\'s independence in 1947. People on the move: San Francisco\'s Chinatown is still there.',
          'The footer keeps the Ethiopia claim honest: Italy occupied Ethiopia from 1936 to 1941, and Ethiopia was independent again after.',
          'By how long, it is close. That is fine: a yardstick that does not pick a clear winner is still evidence.'
        ],
        ask: 'By how long, which effect would you rank first, and what is your evidence?',
        listenFor: 'Any effect with a date as evidence: the world economy\'s pattern, migration\'s enclaves, or the Congress leading to 1947.'
      }
    },
    {
      phase: 'loop', kind: 'feedback-loop', eyebrow: 'VI · Weigh It · Tied Together',
      kc: 'Unit 6: Learning Objective I', title: 'The effects were tied together.',
      footer: 'That the economy **helped set off** the rest is an argument you make, not a fact you look up.',
      template: {
        centerLabel: 'The chain',
        center: 'The world economy helped set off the others.',
        nodes: [
          { tag: 'KC-5.1', name: 'A world economy', text: 'Factories wanted raw materials and buyers', key: true },
          { tag: 'KC-5.2', name: 'New rulers', text: 'States and companies took land and set the terms to get them' },
          { tag: 'KC-5.4', name: 'People on the move', text: 'Plantations and mines pulled millions of workers; their crops and ore fed the factories' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Causation: one effect helping cause another',
          'Factories wanted raw materials and buyers',
          'States and companies took land to get them',
          'Plantations and mines pulled migrants, many indentured',
          'Their crops and ore fed the factories again',
          'Off the loop: conquest provoked pushback'
        ],
        land: [
          'Go around the loop. Factories wanted raw materials and buyers (KC-5.1). States and companies took land and set the terms to get them (KC-5.2). Plantations and mines that needed workers pulled millions of migrants, many of them indentured after slavery ended (KC-5.4). Their work grew the sugar, rubber and minerals that fed the factories again.',
          'Pushback (KC-5.3) is not on the loop, because it answered the new rulers rather than feeding the factories: conquest provoked resistance, and empires changed how they ruled in answer, as Britain did in India after the rising of 1857, when the Crown took over from the East India Company.',
          'So the world economy helped set off the others, pushback included, through the conquests it drove. That is one more reason to rank it high, and it is a reason students have to argue, not a fact they can look up: other causes mattered too (6.1\'s ideologies, rivalry between states).',
          'Model the chain sentence from the reading: "Because ___, ___, which led to ___." For example: because factories needed palm oil and rubber, European states and companies took land in West and Central Africa, which led to forced labor in the Congo.'
        ],
        ask: 'Pick one arrow. Say it as a chain: "Because ___, ___, which led to ___."',
        listenFor: 'For example: because plantations needed workers after slavery ended, more than a million Indians went overseas under indenture, which led to Indian communities in Trinidad, Mauritius and Natal.'
      }
    },
    {
      phase: 'redline', kind: 'redline', eyebrow: 'VII · Make the Argument · Corroborate, Qualify, Modify',
      kc: 'Unit 6: Learning Objective I', title: 'Let the evidence argue back.',
      template: {
        claimLabel: 'One claim, revised',
        parts: [
          { del: 'The' }, { ins: 'By how many places it reached, the' },
          { text: 'most significant effect of imperialism was a new world economy, because it reached' },
          { del: 'the most places.' },
          { ins: 'even China and Argentina, which kept their own governments;', mark: '1' },
          { ins: 'but in the Congo and India, where it came with conquest,', mark: '2' },
          { ins: 'new rulers went deeper.', mark: '3' }
        ],
        notes: [
          { mark: '1', move: 'corroborate', text: 'Add evidence that **agrees**, from other places: **China and Argentina**.' },
          { mark: '2', move: 'qualify', text: 'Name the evidence that **argues back**: the **Congo** and **India**.' },
          { mark: '3', move: 'modify', text: 'Rewrite the claim to fit **both**, and keep the **yardstick**.' }
        ],
        result: 'Longer, and **stronger**: it says what the evidence says, including the part that argued back.'
      },
      notes: {
        minutes: 3,
        keys: [
          '6.D: corroborate, qualify, or modify',
          'A claim being tested, not a fact',
          'Corroborate: China and Argentina agree',
          'Qualify: the Congo and India argue back',
          'Modify: fit both, keep the yardstick',
          'Longer is stronger here'
        ],
        land: [
          'This is skill 6.D, done in the open. Start from the first claim, with the red ink covered: "The most significant effect of imperialism was a new world economy, because it reached the most places." It is a claim, not a fact. The red ink shows the moves; it is not in the College Board\'s frame on purpose, so students build their own frame answer in Checkpoint 2, with a different effect.',
          'Corroborate (mark 1): find other evidence that agrees, from other places. The economy reached China and Argentina, which kept their own governments, and Egypt, the Niger Delta and the Congo on another continent. The claim holds across several regions.',
          'Qualify (mark 2): find the evidence that argues back, and limit the claim to fit it. Reaching a place is not the same as ruling it. Where conquest came, as in the Congo and India, new rulers went deeper: they decided the laws and the taxes, and in the Congo they forced the work. And the gains went only "for some."',
          'Modify (mark 3): rewrite the claim so it fits all the evidence, and name the yardstick (how many places it reached). Say "places", not "people": the evidence shows how widely the economy spread, and nobody counted the people. Which effect reached the most people stays an open question. Read the red-ink version aloud. It is longer, and it is stronger, because it says what the evidence says, including the part that argued back. The CED\'s 6.D asks for exactly this: a complex argument that uses diverse and alternative evidence.'
        ],
        ask: 'The new claim is longer. Why is it stronger, not just wordier?',
        listenFor: 'Because it answers the evidence that argued back instead of ignoring it, so someone who brings up the Congo cannot knock it down.'
      }
    },
    {
      phase: 'congo', kind: 'cine-lower', eyebrow: 'VII · Make the Argument · The Evidence That Argues Back',
      kc: 'KC-5.2', title: 'Reaching a place is not ruling it.',
      footer: 'Where the economy came **with conquest**, it went deepest.',
      template: {
        beats: [
          { label: 'The claim', text: 'The world economy reached the **most** places.' },
          { label: 'Argues back', text: 'In the Congo, the economy came with a **new ruler**: King Leopold.' },
          { label: 'Forced work', text: 'Agents forced villages to bring in rubber, with **beatings** and **hostage-taking**.' },
          { label: 'So', key: true, text: 'By how deep, **new rulers** come first where conquest came.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'An AI reconstruction: a rubber post, about 1900',
          'No violence pictured; it is in the words',
          'The economy came with a new ruler',
          'Forced collection: the deepest change',
          'The qualification on the redline'
        ],
        land: [
          'The picture is an AI reconstruction of a rubber collection post in the Congo basin about 1900: villagers waiting with baskets of rubber at a hanging scale, a sentry with a stick, and a European agent writing in a ledger. It is a scene, not evidence, and it shows no violence on purpose. The violence is in the words.',
          'This is mark 2 on the redline. In King Leopold\'s Congo Free State, the world economy did not arrive by trade alone. It arrived with a new ruler, and agents forced villages to bring in rubber, with beatings, hostage-taking and killing (6.2, 6.4).',
          'So the claim that the economy mattered most because it reached the most places has to be limited: where the economy came with conquest, new rulers went deepest. That is why "how deep" can put new rulers first even though "how many places" puts the economy first.'
        ],
        ask: 'What does this one place add to the claim on the redline?',
        listenFor: 'A limit: reaching a place is not ruling it, and where conquest came, new rulers changed lives more deeply than trade alone did.'
      }
    },
    {
      phase: 'podium', kind: 'podium', eyebrow: 'VII · Make the Argument · Rank It',
      kc: 'Unit 6: Learning Objective I', title: 'One ranking, and how to change it.',
      template: {
        rankedByLabel: 'Ranked by',
        rankedBy: 'How many places it reached',
        places: [
          { rank: 1, name: 'A world economy', reason: 'Reached even lands that kept their own governments, from **China** to **Argentina**' },
          { rank: 2, name: 'New rulers', reason: 'India, Southeast Asia and almost all of Africa, but **not** China or Argentina' },
          { rank: 3, name: 'People on the move', reason: 'From **some** homelands to some ports, farms and cities' }
        ],
        othersLabel: 'Also in the running',
        others: [
          { name: 'Pushback', reason: 'Many places, but most armed resistance was **defeated**' }
        ],
        note: 'Change the yardstick and the podium changes: by how deep, new rulers win where conquest came.'
      },
      notes: {
        minutes: 2,
        keys: [
          'One defensible ranking, by one yardstick',
          'By how many places: economy, rulers, migration',
          'By how deep: new rulers first where conquest came',
          'Other rankings can be defended',
          'Defended by yardstick and evidence, not "right answer"'
        ],
        land: [
          'This is the CED\'s sample activity: rank the effects from most to least significant. The podium shows one ranking, by one yardstick: how many places each effect reached. It does not say which effect reached the most people. The evidence cannot: British India\'s figure counts people alive around 1900, the migration figures add up journeys to 1940 (some people went twice), and nobody counted the people the world economy reached.',
          'Change the yardstick and the podium changes. By how deep, new rulers come first where conquest came. A student can also argue that migration mattered most (it changed both ends and is still visible today) or that pushback did (Ethiopia kept its independence; the Congress\'s question led to independence).',
          'Return to the guesses from BeReady and the road map. Did anyone\'s change? What made it change? A ranking is defended by its yardstick and its evidence, not by being the one right answer.'
        ],
        ask: 'Pick a different yardstick and rebuild the podium. Who wins now, and why?',
        listenFor: 'By how deep: new rulers, with the Congo or India. By how long: a reasoned case for the economy\'s pattern, migration\'s enclaves or the Congress.'
      }
    },
    {
      phase: 'frame', kind: 'sentence-frame', eyebrow: 'VII · Make the Argument · The Frame',
      kc: 'Unit 6: Learning Objective I', title: 'Write it. Then let it argue back.',
      footer: 'Then add one piece of evidence that **argues back**, and rewrite your sentence to fit it.',
      template: {
        frame: 'While imperialism had many effects, including {{other effects}}, the most significant was {{your effect}} because {{a yardstick, and evidence}}.',
        exampleLabel: 'A weak answer: what is missing?',
        example: 'While imperialism had many effects, including trade, the most significant was migration because it was very important.'
      },
      notes: {
        minutes: 2,
        keys: [
          'Adapted from the CED\'s frame (p. 115)',
          'Name the effects you are ranking against',
          'Because: a yardstick plus evidence',
          'The weak answer: no yardstick, no evidence',
          'Then the evidence that argues back'
        ],
        land: [
          'This is adapted from the frame in the CED\'s sample activity, which reads "While imperialism in the 19th century had many effects..."; Checkpoint 2 and First & 10 question 03 use the adapted form, because the topic runs from 1750 to 1900. The first blank names the effects you are ranking against; the second is your choice; the third is the yardstick and the evidence.',
          'The weak answer fills every blank and still says nothing: "very important" is not a yardstick, and there is no evidence. Ask what it needs: a yardstick (how many, how long or how deep) and evidence, such as the Gold Mountain wives of Taishan or San Francisco\'s Chinatown for migration.',
          'The footer is the 6.D step. Whatever a student ranks first, something argues back: for migration, it reached fewer people than new rulers or the economy did. A strong answer names that and rewrites the sentence to fit it.'
        ],
        ask: 'What is missing from the weak answer, and what would you add?',
        listenFor: 'A yardstick and evidence: for example, by how deep, migration changed families at both ends, as in Taishan, where wives raised children without their husbands for decades.'
      }
    },
    {
      retelling: true, phase: 'retell', kind: 'yardstick', eyebrow: 'Put It Together · The Whole Topic',
      title: 'Four effects, three yardsticks.',
      footer: 'The meters are our judgment from the evidence. **Yours can differ, if you can defend them.**',
      template: {
        effectsLabel: 'Effect',
        yardsticks: [
          { label: 'How many?', hint: 'People or places it reached' },
          { label: 'How long?', hint: 'How long it lasted' },
          { label: 'How deep?', hint: 'Daily life and decisions' }
        ],
        rows: [
          { tag: 'KC-5.2', name: 'New rulers', cells: [
            { level: 3, text: '**Hundreds of millions**, India to almost all of Africa' },
            { level: 2, text: 'Most colonies independent by the **1960s**' },
            { level: 4, top: true, text: '**Deepest** where conquest came: laws, taxes, borders' }
          ] },
          { tag: 'KC-5.1', name: 'A world economy', cells: [
            { level: 4, top: true, text: '**Most places**, even China and Argentina' },
            { level: 3, text: 'The pattern lasted; single **booms** did not' },
            { level: 3, text: 'What people grew, dug and bought' }
          ] },
          { tag: 'KC-5.3', name: 'Pushback', cells: [
            { level: 2, text: 'Many places; most armed resistance **defeated**' },
            { level: 3, text: 'Ethiopia stayed independent; the Congress\'s question' },
            { level: 3, text: 'Built, kept, changed or broke **states**' }
          ] },
          { tag: 'KC-5.4', name: 'People on the move', cells: [
            { level: 2, text: '**Tens of millions** of journeys by 1900' },
            { level: 3, text: 'San Francisco\'s Chinatown is **still there**' },
            { level: 3, text: 'Changed families at **both ends**' }
          ] }
        ],
        verdictLabel: 'Verdict',
        verdict: 'By how many places, the **economy**. By how deep, **new rulers** where conquest came. By how long, it is close. And the economy **helped set off** the rest.'
      },
      notes: {
        minutes: 5,
        keys: [
          'Show it, hide it, rebuild from memory',
          'Rows: four effects, one per Key Concept',
          'Columns: the three yardsticks',
          'Meters are a judgment, not data',
          'The verdict answers LO I',
          'Correct the myths from this board'
        ],
        land: [
          'This is the slide the lesson drives toward, and it is the board students built while reading. Show it, then hide it and have students rebuild it from memory: four rows, three columns, one piece of evidence per cell.',
          'The rows are the four review Key Concepts as effects: KC-5.2 new rulers, KC-5.1 the world economy, KC-5.3 pushback, KC-5.4 people on the move. The columns are the three yardsticks. The gold meter marks the leader in each column. The verdict line answers learning objective I: the relative significance depends on the yardstick, and the effects were tied together.',
          'Say it out loud: the meters are a judgment from the evidence, not measurements. A student who moves a meter and defends the move with evidence is doing exactly what the objective asks.',
          'Myths, corrected from this board. "There is one right answer": two columns, two different winners. "A list of effects is an argument": the board ranks; a list does not. "The effects happened separately": the verdict\'s last line. "Imperialism only meant new flags": the economy\'s row reached China and Argentina. "Colonized people just accepted it": the pushback row. "Imperialism made everyone richer": the economy\'s gains went "for some."'
        ],
        ask: 'Move one meter up or down. What evidence justifies the move?',
        listenFor: 'Any move with evidence: for example, pushback higher on how long, because the Congress\'s question led to India\'s independence in 1947.'
      }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Work Time · Modules 05, 06, 07, 10',
      title: 'Now you do the history.',
      footer: 'In this order. Checkpoint 2 not finished in class? It is homework.',
      template: {
        modules: [
          { code: 'Module 05', name: 'Skill Builder', note: 'Corroborate, qualify and modify a claim.', url: '../unit-6/lesson-6-8-causation-in-the-imperial-age.html#modules' },
          { code: 'Module 06', name: 'Checkpoint 1', note: 'On your own, no coach.', url: '../unit-6/lesson-6-8-causation-in-the-imperial-age.html#modules' },
          { code: 'Module 07', name: 'Evidence Lab', note: 'Six real objects from Unit 6: which effect does each show?', url: '../unit-6/lesson-6-8-causation-in-the-imperial-age.html#modules' },
          { code: 'Module 10', name: 'Checkpoint 2', note: 'Draft, work with Socrates, revise.', url: '../unit-6/lesson-6-8-causation-in-the-imperial-age.html#modules' }
        ]
      },
      notes: {
        minutes: 34,
        keys: [
          'All four required today, in order',
          'Skill Builder: the three moves on "new rulers"',
          'Checkpoint 1: no coach',
          'Evidence Lab: effect and yardstick per object',
          'Checkpoint 2 unfinished = homework',
          'Early finishers: the Primary Source'
        ],
        land: [
          'Modules 05, 06, 07 and 10 are required today, with the First & 10 (the build\'s call, story draft call 11). Each button opens the lesson page.',
          'The Skill Builder (Module 05) teaches 6.D on an everyday claim (who is the best basketball player), then asks students to corroborate, qualify and modify a claim the deck did not model: "the most significant effect of imperialism was new rulers, because they went the deepest."',
          'Checkpoint 1 (Module 06), with no coach, asks for the four effects with evidence, one effect measured with two yardsticks, and how pushback or people on the move changes rank with the yardstick (not new rulers, which the podium already showed). Give feedback in the room.',
          'The Evidence Lab (Module 07) holds six real objects students met earlier in the unit: the Berlin Conference engraving, the 1858 proclamation, the 1911 Britannica on Congo rubber, the Buenos Aires docks, the first Indian National Congress, and Indian workers in Trinidad. For each, students name the effect it shows and the yardstick it measures.',
          'Checkpoint 2 (Module 10) is the objective: the College Board\'s sentence frame, a chain, and evidence that argues back. Socrates is told the skill is Causation. The revised answer in the box is what goes to Canvas.',
          'Early finishers, optional: the Primary Source (Module 08), Dadabhai Naoroji weighing British rule in India in 1871. There is no BeInTheRoom: 6.8 is the unit\'s summary topic.'
        ],
        ask: 'Does your answer rank, name its yardstick, and answer the evidence that argues back?',
        listenFor: 'Skill Builder: all three moves, each with evidence. Checkpoint 1: one piece of evidence per effect and two yardsticks. Checkpoint 2: a ranked claim, a chain, and a qualification.'
      }
    },
    {
      phase: 'close', kind: 'frame-subtitle',
      title: 'Weigh it, don\'t list it. How many? How long? How deep? Then let the evidence argue back.',
      subtitle: 'Berlin, 1884: empires built in competition. Next, Unit 7: competition helps push the powers toward war.',
      notes: {
        minutes: 2,
        keys: [
          'The Berlin Conference, 1884, a real engraving',
          'Built in competition',
          'The sentence answers the objective',
          'Hand off to Unit 7'
        ],
        land: [
          'The picture is the wood engraving of the Berlin Conference from the magazine Über Land und Meer (1884 or 1885), which students met in the Evidence Lab: the powers\' delegates around a map of Africa, and no African state at the table.',
          'The empires were built in competition, and by 1914 that competition helped push the powers toward war. That is Unit 7. Name it; do not teach it.',
          'The sentence on the slide is the method that answers learning objective I: weigh the effects with a yardstick, and let the evidence argue back.'
        ],
        ask: 'What is the one-sentence answer to Topic 6.8?',
        listenFor: 'Which effect of imperialism mattered most depends on the yardstick: by how many places, the world economy; by how deep, new rulers where conquest came; and the effects were tied together.'
      }
    }
  ]
};
