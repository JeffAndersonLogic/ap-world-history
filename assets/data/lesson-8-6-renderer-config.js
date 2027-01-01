// lesson-8-6-renderer-config.js
// Topic 8.6, Newly Independent States
// Rebuilt 2027-01-01 from docs/TOPIC-8-6-STORY-DRAFT.md. The deck models skill 3.D on Egypt
// and the Skill Builder practices it on India, Sri Lanka and Tanzania. Checkpoint 2 asks for
// the CED's reasoning process, continuity and change, on a country that the student chooses.
// No surface writes a finished checkpoint answer.
// RUNTIME-AUTHORITATIVE: all College Board CED text below is verbatim from the
// AP World History: Modern CED and must not be paraphrased or truncated.
(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  lesson.collegeBoardKeyConcepts = [
    {
      "code": "Unit 8: Learning Objective G",
      "theme": "Learning Objective",
      "text": "Explain how political changes in the period from c. 1900 to the present led to territorial, demographic, and nationalist developments.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2.III.A.i",
      "theme": "Governance",
      "text": "The redrawing of political boundaries after the withdrawal of former colonial authorities led to the creation of new states.",
      "illustrativeExamples": [
        "Israel",
        "Cambodia",
        "Pakistan"
      ]
    },
    {
      "code": "KC-6.2.III.A.ii",
      "theme": "Governance",
      "text": "The redrawing of political boundaries in some cases led to conflict as well as population displacement and/or resettlements, including those related to the Partition of India and the creation of the state of Israel.",
      "illustrativeExamples": []
    },
    {
      "code": "Unit 8: Learning Objective H",
      "theme": "Learning Objective",
      "text": "Explain the economic changes and continuities resulting from the process of decolonization.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.3.I.C",
      "theme": "Economic Systems",
      "text": "In newly independent states after World War II, governments often took on a strong role in guiding economic life to promote development.",
      "illustrativeExamples": [
        "Gamal Abdel Nasser’s promotion of economic development in Egypt",
        "Indira Gandhi's economic policies in India",
        "Julius Nyerere’s modernization in Tanzania",
        "Sirimavo Bandaranaike’s economic policies in Sri Lanka"
      ]
    },
    {
      "code": "KC-6.2.III.B",
      "theme": "Economic Systems",
      "text": "The migration of former colonial subjects to imperial metropoles (the former colonizing country), usually in the major cities, maintained cultural and economic ties between the colony and the metropole even after the dissolution of empires.",
      "illustrativeExamples": [
        "South Asians to Britain",
        "Algerians to France",
        "Filipinos to the United States"
      ]
    }
  ];

  lesson.first10 = {
    ...lesson.first10,
    title: 'First & 10: Who Holds the Keys?',
    embedUrl: 'first-and-10-topic-8-6-newly-independent-states-capture.html?v=response-id-fix-v1',
    note: 'Read the First & 10, answer the three questions and rate your confidence, then return to the 8.6 lesson path.'
  };

  lesson.classPresentation = {
    title: 'Class Slides: Who Holds the Keys?',
    desc: 'A grandmother in Lahore locks her door in August 1947 and never opens it again. Follow the keys: to new countries, to houses, to the economy, and to the old ruler\'s city. What changed hands, and what kept going?',
    url: 'presentation-topic-8-6-student.html'
  };

  lesson.map = {
    ...lesson.map,
    key: [
      { label: 'New states', detail: 'Gold. India and Israel, with new borders, and Cambodia, inside lines that France had drawn.' },
      { label: 'A new state in two parts: Pakistan', detail: 'Blue. Cut out of British India in 1947. The eastern part is now Bangladesh.' },
      { label: 'The government took charge of the economy', detail: 'Green. Egypt, Sri Lanka and Tanzania. India did too.' },
      { label: 'The road to the old ruler\'s city', detail: 'Purple arrows. South Asians to Britain, Algerians to France, Filipinos to the United States.' }
    ]
  };

  const COMMONS = '../assets/images/commons/';
  lesson.stableImages = {
    map: lesson.map.url,
    first10: '../assets/images/commons/a-refugee-train-punjab-1947-3a7305.jpg',
    contentDelivery: '../assets/images/commons/columns-of-refugees-from-west-punjab-903c6a.jpg',
    beSurreal: '../assets/images/commons/dismantling-of-the-statues-of-the-great-temple-863703.jpg',
    skill: '../assets/images/commons/nasser-cheered-by-supporters-in-1956-53bd2b.jpg',
    checkpoint1: '../assets/images/commons/declaration-of-state-of-israel-1948-f3deee.jpg',
    evidence: '../assets/images/commons/ceylon-tea-stamp-1947-093419.jpg',
    source: COMMONS + 'julius-nyerere-180669.jpg',
    beInTheRoom: '../assets/images/module-art/unit-8/topic-8-6/beintheroom.svg',
    checkpoint2: '../assets/images/commons/aswan-high-dam-construction-1964-2-88ca9b.jpg'
  };

  lesson.beInTheRoom = {
    url: '../beintheroom/unit-8/before-the-water.html',
    desc: 'A farm family near the town of Mirpur, in the part of Kashmir that Pakistan runs, in January 1963. A new dam will put your village under a lake. There will be some money, some land a long way off, and a cousin in England. Who goes, who stays, and what do you do with the house?'
  };

  lesson.beSurreal = {
  "title": "BeSurreal: The Temple Had a Number on Every Stone",
  "desc": "In the 1960s a dam was going to drown a temple and about a hundred villages. The world came to save the temple.",
  "intro": "Abu Simbel, in the far south of Egypt, January 1966. A crane lifts the knees off a king.",
  "detail": "Workers are cutting a mountain temple into blocks, and every block gets a number. The people who live nearby have already been moved.",
  "text": "The lake behind Egypt's new High Dam was going to cover the temple of Abu Simbel, which King Ramses II had cut into a cliff more than 3,000 years before. So engineers from many countries sawed it into more than 1,000 blocks, some as heavy as 30 tons. They gave each block a number and lifted them all away. Then they put the temple back together 64 meters higher up, inside a hill that they had built for it. The work took more than four years and cost about 40 million dollars, and about fifty countries helped to pay. The same lake covered the homes of about 100,000 Nubian people in Egypt and Sudan. Nobody cut up their houses and lifted them. Trains, boats and buses took the families to new towns, some of them hundreds of miles away. In Sudan some families took the wooden keys out of their front doors before they left, to remember. Today visitors can walk into the temple. Nobody can walk into the villages.",
  "prompt": "Why do you think that people in about fifty countries paid to save the temple, while the villages went under the water? Then make the larger connection. In two or three sentences, explain what the two stories together show about who gains and who pays when a new government takes charge of a country's development."
};

  lesson.skillBuilder = {
  "label": "Claims and evidence practice",
  "title": "Support, Modify or Refute?",
  "intro": "In class you tested an argument against three facts from Egypt. Now do it with three other countries. The argument is Kwame Nkrumah's, from 1965: a new state may look independent, but \"in reality its economic system and thus its political policy is directed from outside.\"",
  "steps": [
    {
      "label": "Fact 1",
      "text": "India, 1969. Indira Gandhi's government takes over the 14 largest Indian-owned private banks. Foreign banks are left alone. The government then makes the banks open offices in the countryside, and the number of rural branches grows from about 1,800 to about 35,000 by 1991."
    },
    {
      "label": "Fact 2",
      "text": "Sri Lanka, 1975 and 1976. The government takes over the big tea estates, many of them from British companies. A year later tea still brings in 44 percent of what the country earns by selling abroad, and buyers in other countries still set the price."
    },
    {
      "label": "Fact 3",
      "text": "Tanzania, 1967. The Arusha Declaration says that a country cannot be really independent \"if a nation depends upon gifts and loans from another for its development.\" The government takes over the banks. The Declaration does not refuse all aid, and the government goes on taking it from several countries."
    },
    {
      "label": "Say it first",
      "text": "Put Nkrumah's claim in your own words. Who does he say is in charge of a new country's economy? You cannot test a claim that you cannot say."
    },
    {
      "label": "Choose the verb",
      "text": "Supports: the fact gives us a reason to believe him. Refutes: it shows that the claim, or a part of it, is wrong. Modifies: he is partly right, and the claim has to change. Good readers can disagree about the same fact. What matters is the reason you give."
    }
  ],
  "prompt": "Choose two of the three facts. For each one, write two sentences. Say whether it supports, modifies or refutes Nkrumah's argument, and explain why, beginning the reason with \"because.\" Then write one sentence that changes his claim so that it fits both of your facts."
};

  lesson.checkpoints = [
    {
      title: 'Checkpoint 1: The Line and the House',
      subtitle: 'Checks Learning Targets 1 and 2, and Success Criteria 1 and 2.',
      cardDesc: 'How a new border made a new state, and why people had to move.',
      learningTargets: [lesson.learningTargets[0].target, lesson.learningTargets[1].target],
      successCriteria: [lesson.successCriteria[0].criteria, lesson.successCriteria[1].criteria],
      prompt: 'Choose ONE: the Partition of India or the creation of Israel. Write two short paragraphs. (1) Explain how the new state got its border. Who decided it, and how? Give at least one date. (2) Explain how this led to conflict and made people leave their homes. Name at least TWO different groups of people who had to move, and say why each one left.',
      responseType: 'Checkpoint 1',
      skill: 'Causation',
      terms: ['partition', 'Radcliffe Line', 'Punjab', 'Bengal', 'Pakistan', 'Hindus', 'Sikhs', 'Muslims', 'Palestine', 'United Nations', 'State of Israel', 'Palestinian Arabs', 'Nakba', 'Iraq', 'displacement', 'resettlement', 'because'],
      focus: ['A date is not a reason. After "in August 1947," say what was decided, and by whom.', 'If you can name only one group of people who moved, look again. In both places people moved in more than one direction.', 'Connect the line to the people. Why did this border, in this place, make a family afraid to stay?']
    },
    {
      title: 'Checkpoint 2: What Changed Hands, and What Kept Going',
      subtitle: 'Checks Learning Targets 3 and 4, and Success Criteria 3 and 4.',
      cardDesc: 'One change and one continuity in the economy, and one tie that migration kept going.',
      learningTargets: [lesson.learningTargets[2].target, lesson.learningTargets[3].target],
      successCriteria: [lesson.successCriteria[2].criteria, lesson.successCriteria[3].criteria],
      prompt: 'Write two paragraphs about what changed and what kept going after independence. (1) Choose ONE country: Egypt, India, Sri Lanka or Tanzania. Explain one thing in its economy that changed because the government took charge, and one thing that kept going or that the change did not solve. Use a specific detail for each. (2) Choose ONE migration: South Asians to Britain, Algerians to France or Filipinos to the United States. Explain why people went there, and one economic or cultural tie that it kept going. End with one sentence: looking at both paragraphs, was there more change or more continuity? Say why.',
      responseType: 'Checkpoint 2',
      skill: 'Continuity and Change',
      terms: ['nationalize', 'Gamal Abdel Nasser', 'Suez Canal', 'Aswan High Dam', 'Indira Gandhi', 'banks', 'Sirimavo Bandaranaike', 'tea estates', 'Julius Nyerere', 'Arusha Declaration', 'self-reliance', 'metropole', 'remittances', 'although', 'still'],
      focus: ['"The government took over" is half an answer. What did the country still sell, still borrow or still not solve?', 'A word like "although" or "still" helps you to put a change and a continuity in one sentence.', 'For the migration, say what traveled: money, a language, a skill, a religion. Then say between which two places.', 'Your last sentence is a judgment. Give the fact that made you decide.']
    }
  ];

  // ── Module 07, Evidence Lab ───────────────────────────────────────────────
  // Every card is a real photograph, map, stamp or printed page. No AI picture and no drawing.
  lesson.evidenceLab = {
    title: 'Evidence Lab: Build and Test a Claim',
    task: 'Work this as an evidence pool, not a worksheet. Choose at least two cards from two different places that fit the claim you want to make. Name a specific detail in each, explain what you infer from it, and say whether the cards corroborate (support) or complicate one another. You do not have to use every card. End with one limitation of the evidence you used. Captions identify the source and where it came from. The conclusion is yours.',
    prompt: 'Make a claim about what changed, or what kept going, when empires left. Use at least two cards from two different places, and describe a detail from each. Say whether your cards corroborate or complicate one another. Then say what your cards cannot show. Remember who made each one, and why.'
  };

  lesson.images = [
  {
    "title": "Two Lines Through Punjab",
    "label": "Map · British Foreign Office, 1948",
    "alt": "A printed black-and-white map of Punjab with rivers in green. A key names two colored lines. Blue is the notional boundary between India and Pakistan. Red is the final boundary as demarcated by the Boundary Commission. The two lines run apart between the districts of Gurdaspur, Amritsar and Lahore.",
    "url": "../assets/images/commons/map-of-the-partition-boundaries-in-the-punjab-research-dept-f-o-septem-e02574.jpg",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Map_of_the_partition_boundaries_in_the_Punjab,_Research_Dept.,_F.O.,_September,_1948.jpg",
    "caption": "Find the key in the top corner. \"Notional boundary\" (blue) is a temporary line that the British law of July 1947 used until the real one was ready. \"Demarcated\" means marked out. The red line is the one that Cyril Radcliffe's commission chose. This map was made a year later by British officials. Public domain.",
    "prompt": "NOTICE where the blue line and the red line are in the same place, and where they part. Which towns or districts are near the gap? INFER what it would mean to own a farm in the space between the two lines in August 1947. What does this map show about a border that the word \"independence\" leaves out?"
  },
  {
    "title": "On the Road to Lebanon, 1948",
    "label": "Photograph · Galilee",
    "alt": "A black-and-white photograph of a dry, stony hillside. Women, men and children walk along a dirt road with large bundles on their heads and backs. Beside the road is a wrecked car. Animals loaded with belongings walk behind.",
    "url": "../assets/images/commons/palestinian-refugees-1948-5baa2a.jpg",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Palestinian_refugees_1948.jpg",
    "caption": "Palestinian Arabs leave Galilee for Lebanon in October or November 1948, during the war. Fred Csasznik, who took the picture, was an Israeli photographer. Public domain.",
    "prompt": "NOTICE what people are carrying, and how. What does that tell you about how long they expected to be away, or how much time they had to pack? INFER what had happened before the picture was taken. What can the camera not tell us about why they left?"
  },
  {
    "title": "A Camp for New Arrivals, 1950",
    "label": "Photograph · Israel",
    "alt": "A black-and-white photograph of several large dark tents on stony ground, with a line of white rocks beside a path. At the left, several children stand with their backs or sides to the camera. Beside one tent, two adults and two small children face it, and the adults are smiling.",
    "url": "../assets/images/commons/ma-abara-997008136928205171-78289d.jpg",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ma'abara_(997008136928205171.jpg",
    "caption": "A ma'abara, a camp for Jewish immigrants to Israel, in the summer of 1950. Almost 700,000 came between 1948 and 1951, from Europe and from Arab countries. The record does not say where these people came from. Photograph by Benno Rothenberg, National Library of Israel, CC BY 4.0.",
    "prompt": "NOTICE the ground, the tents and the stones along the path. Who might have put the stones there, and why? INFER what the new state could offer these people in 1950 and what it could not yet. Put this card beside another card about people who moved. What is alike, and what is different?"
  },
  {
    "title": "A Stamp From Ceylon",
    "label": "Postage stamp · Ceylon",
    "alt": "A blue and black postage stamp with the word Ceylon. A woman with a large basket on her back picks leaves from a low bush. In an oval at the upper left is the portrait of a European man. The stamp says Plucking Tea and 20 cents.",
    "url": "../assets/images/commons/ceylon-tea-stamp-1947-093419.jpg",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ceylon_Tea_Stamp_1947.jpg",
    "caption": "Ceylon was a British colony until 1948 and is now called Sri Lanka. \"Plucking\" means picking. The man in the oval is George VI, the king of Britain. Most tea pickers on the big estates were Tamils, whose families had come from southern India to do this work. The stamp was first issued in 1938. Public domain.",
    "prompt": "NOTICE the two people on the stamp. Where is each one placed? Who is a famous person, and who is shown only by the work she does? INFER what the British government of Ceylon wanted people to know about the colony. In 1975 the tea estates got a new owner. Which parts of this picture would have to change, and which would stay the same?"
  },
  {
    "title": "A Ujamaa Village, 1976",
    "label": "Photograph · Hondogo, Tanzania",
    "alt": "A black-and-white photograph of a village on a grassy slope. Houses with thick straw roofs stand in rows. Between them the ground has been cleared. Tall grass and a palm leaf are in front.",
    "url": "../assets/images/commons/collectie-tropenmuseum-zicht-op-het-ujamaa-dorp-hondogo-tmnr-20014585-937dd5.jpg",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:COLLECTIE_TROPENMUSEUM_Zicht_op_het_Ujamaa_dorp_Hondogo_TMnr_20014585.jpg",
    "caption": "Ujamaa is a Swahili word for \"familyhood.\" It was the name of the plan to bring farm families together in shared villages. By 1976 millions of people had been moved, and many had not been given a choice. This picture belongs to the National Museum of World Cultures in the Netherlands, CC BY-SA 3.0. The photographer is not recorded.",
    "prompt": "NOTICE how the houses are placed, and what they are made of. Is anything here shared by the whole village? INFER why a government would want farm families to live close together. What would you need to ask the people who live here before you could say whether the plan worked?"
  },
  {
    "title": "How Do They Live?",
    "label": "Magazine page · Paris, 15 February 1952",
    "alt": "Part of a yellowed magazine page with two photographs. In one, men work at a machine on a building site. In the other, a man in a work cap bends over heavy sacks. A caption in French is printed underneath.",
    "url": "../assets/images/commons/19520215-regards-comment-vivent-les-130-000-nord-africains-a-paris-pag-d35821.jpg",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:19520215_-_Regards_-_Comment_vivent_les_130_000_Nord-Africains_%C3%A0_Paris_-_page_6.jpg",
    "caption": "15 February 1952. From an article called \"How do the 130,000 North Africans in Paris live?\" Most of them were Algerians. The caption says that many are out of work, that they are given the dirtiest jobs, and that \"they are paid less for the same work than French workers.\" It adds that a union had won equal pay on this building site. Regards was a magazine close to the French Communist Party. Public domain.",
    "prompt": "NOTICE the date. Was Algeria still ruled by France? NOTICE also what the men are building or carrying. INFER why France wanted these workers and why they came. Who made this magazine, and what might it want its French readers to do?"
  }
];

})();
