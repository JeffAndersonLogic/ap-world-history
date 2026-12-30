// lesson-8-2-renderer-config.js
// Topic 8.2, The Cold War
// Rebuilt 2026-12-30 from docs/TOPIC-8-2-STORY-DRAFT.md. The Skill Builder sources
// Truman's speech (2.B), so no slide or card sources it. Checkpoint 1 joins two
// causes and Checkpoint 2 an effect and an alternative; no surface writes either.
// RUNTIME-AUTHORITATIVE: all College Board CED text below is verbatim from the
// AP World History: Modern CED and must not be paraphrased or truncated.
(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  lesson.collegeBoardKeyConcepts = [
    {
      "code": "Unit 8: Learning Objective B",
      "theme": "Learning Objective",
      "text": "Explain the causes and effects of the ideological struggle of the Cold War.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2.IV.C.ii",
      "theme": "Cultural Developments and Interactions",
      "text": "The global balance of economic and political power shifted during and after World War II and rapidly evolved into the Cold War. The democracy of the United States and the authoritarian communist Soviet Union emerged as superpowers, which led to ideological conflict and a power struggle between capitalism and communism across the globe.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2.V.B",
      "theme": "Cultural Developments and Interactions",
      "text": "Groups and individuals, including the Non-Aligned Movement, opposed and promoted alternatives to the existing economic, political, and social orders.",
      "illustrativeExamples": [
        "Sukarno in Indonesia",
        "Kwame Nkrumah in Ghana"
      ]
    }
  ];

  lesson.first10 = {
    ...lesson.first10,
    title: 'First & 10: An Argument in a Kitchen',
    embedUrl: 'first-and-10-topic-8-2-cold-war-capture.html?v=response-id-fix-v1',
    note: 'Read the First & 10, answer the three questions and rate your confidence, then return to the 8.2 lesson path.'
  };

  lesson.classPresentation = {
    title: 'Class Slides: An Argument in a Kitchen',
    desc: 'In 1959 two leaders argued about how people should live. See what each side promised and what it left out, watch 1947 cut the world into two camps, and meet the leaders who would not join either one.',
    url: 'presentation-topic-8-2-student.html'
  };

  lesson.map = {
    ...lesson.map,
    key: [
      { label: 'The United States', detail: 'Tan. One of the two superpowers. It stood for capitalism and democracy.' },
      { label: 'The Soviet Union', detail: 'Orange. The other superpower. It stood for communism.' },
      { label: 'Governments at Bandung, 1955', detail: 'Green. Twenty-nine governments came. Vietnam sent two. The Gold Coast, still a British colony, became Ghana in 1957.' },
      { label: 'Places in the story', detail: 'Berlin, in divided Germany, 1949. Bandung, April 1955. Moscow, where Nixon and Khrushchev argued in July 1959. New York, where Sukarno spoke at the United Nations in 1960. Belgrade, September 1961. Accra, the capital of Ghana.' }
    ]
  };

  const COMMONS = '../assets/images/commons/';
  lesson.stableImages = {
    map: lesson.map.url,
    first10: COMMONS + 'kitchen-debate-5c4bba.jpg',
    contentDelivery: COMMONS + 'marshall-plan-poster-92b93d.jpg',
    beSurreal: '../assets/images/topics/8-2/balloons-over-the-border.svg',
    skill: COMMONS + 'special-message-to-congress-on-greece-and-turkey-the-truman-doctrine-8c41d7.jpg',
    checkpoint1: COMMONS + 'screenshot-of-richard-nixon-and-nikita-khrushchev-debating-on-soviet-t-7e2219.jpg',
    evidence: COMMONS + 'stamp-of-indonesia-1955-colnect-260829-asian-african-conference-1b1ede.jpg',
    source: COMMONS + 'soekarno-at-kaa-1a8dc1.jpg',
    beInTheRoom: COMMONS + 'lideri-pokreta-nesvrstanih-u-beogradu-1961-godine-882ba3.jpg',
    checkpoint2: COMMONS + 'president-john-f-kennedy-meets-with-the-president-of-the-republic-of-g-2bbd33.jpg'
  };

  lesson.beInTheRoom = {
    url: '../beintheroom/unit-8/bandung-table.html',
    desc: 'Bandung, April 1955. Delegates from 29 governments must agree on one statement. Some are tied to Washington, some to Moscow, and some to neither. What can all of them sign?'
  };

  lesson.beSurreal = {
    title: 'BeSurreal: A Novel Falls From the Sky',
    desc: 'A government sends up fighter jets to shoot down books.',
    intro: 'In the 1950s balloons crossed the iron curtain by night.',
    detail: 'They carried leaflets, posters and copies of a novel about farm animals.',
    text: 'From 1951 to 1956 an American-backed group in West Germany sent hundreds of thousands of balloons east on the wind. Some were made to burst high up and scatter leaflets. Others leaked slowly and came down with their load. By the group\'s later count they carried about 300 million items to Czechoslovakia, Hungary and Poland. One of the books was Animal Farm by George Orwell. In it, farm animals throw out the farmer and end up with new masters who are just as bad. Orwell was thinking of the Soviet Union. The government of Czechoslovakia was so worried that it used guns and fighter jets against the balloons. One account says that in a four-day launch in 1953 the jets hit only three. The group said that it was a private organization. In fact the American spy agency, the CIA, was paying for it.',
    prompt: 'You find a leaflet in a field in Czechoslovakia in 1954. It comes from the other side of the iron curtain. In two or three sentences, say what you do with it, and what you would want to know about who sent it.'
  };

  lesson.skillBuilder = {
    label: 'Sourcing and situation practice',
    title: 'Place the Speech: Truman, March 1947',
    intro: 'Sourcing means asking how a speaker\'s situation, audience, purpose and point of view shaped the words. In class you watched it done with Andrei Zhdanov\'s speech. Now do it with President Truman\'s.',
    steps: [
      { label: 'The words', text: '"At the present moment in world history nearly every nation must choose between alternative ways of life. The choice is too often not a free one." President Harry Truman to Congress, 12 March 1947.' },
      { label: 'Situation: what was going on?', text: 'Three weeks earlier Britain had told Washington that it could not go on paying to support Greece, or give Turkey new help. Greece\'s government was fighting communist rebels. Turkey was under Soviet pressure. Which of these facts matters most for reading his words?' },
      { label: 'Audience: who was listening?', text: 'He was speaking to Congress, which decides how the government\'s money is spent. The speech was also broadcast on the radio. What would these listeners need to hear before they said yes?' },
      { label: 'Purpose: what did he want?', text: 'He was asking for $400 million for two countries. But he said "nearly every nation." What does he gain by making the problem that big?' },
      { label: 'Point of view: where did he stand?', text: 'He was president of one of the two superpowers. Would a leader in Moscow, or in a country that wanted no part of either side, agree that there were only two ways to live?' }
    ],
    prompt: 'Choose ONE of the four: situation, audience, purpose or point of view. In two or three sentences, explain how it helps you understand why Truman said "nearly every nation must choose." Do not stop at naming it. Finish with: "This shaped his words because ..."'
  };

  lesson.checkpoints = [
    {
      title: 'Checkpoint 1: Why Allies Became Rivals',
      subtitle: 'Checks Learning Target 1 and Success Criterion 1.',
      cardDesc: 'A cause that comes from power, a cause that comes from ideas, and how they worked together.',
      learningTargets: [lesson.learningTargets[0].target],
      successCriteria: [lesson.successCriteria[0].criteria],
      prompt: 'Explain what caused the ideological struggle of the Cold War. First, explain ONE cause that comes from power: what had the Second World War changed? Then explain ONE cause that comes from ideas: what did the United States and the Soviet Union each believe about how people should live? Give a specific detail for each cause. Finish by explaining how the two causes worked together. You can begin that part with "Neither cause was enough by itself because ..."',
      responseType: 'Checkpoint 1',
      skill: 'Causation',
      terms: ['ideology', 'Cold War', 'capitalism', 'communism', 'democracy', 'authoritarian', 'superpower', 'balance of power', 'Iron Curtain', 'Eastern Europe', 'containment', 'Marshall Plan', 'Truman', 'Stalin', 'Zhdanov', 'security'],
      focus: ['For the power cause, say what was different after 1945.', 'For the ideas cause, say what each side believed. One side is not enough.', 'In the last part, use the word "because" to join the two causes.']
    },
    {
      title: 'Checkpoint 2: What It Did, and Who Said No',
      subtitle: 'Checks Learning Targets 2 and 3 and Success Criteria 2, 3 and 4.',
      cardDesc: 'One effect of the struggle, one alternative to it, and one speaker placed in their situation.',
      learningTargets: [lesson.learningTargets[1].target, lesson.learningTargets[2].target],
      successCriteria: [lesson.successCriteria[1].criteria, lesson.successCriteria[2].criteria, lesson.successCriteria[3].criteria],
      prompt: 'Write three short paragraphs. (1) Explain ONE effect of the struggle between capitalism and communism on a particular country, region or group of people. Say how the struggle caused it. (2) Choose Sukarno, Kwame Nkrumah or the Non-Aligned Movement. Explain what they opposed AND what they wanted instead. (3) Choose one of these quotations. Sukarno, opening the Bandung Conference in 1955: "our peoples have been the voiceless ones in the world." Or Nkrumah, speaking in Ghana in 1960: "we face neither East nor West: we face forward." Explain how the speaker\'s situation, audience, purpose or point of view shaped those words.',
      responseType: 'Checkpoint 2',
      skill: 'Causation',
      terms: ['effect', 'Germany', 'Marshall Plan', 'propaganda', 'colonialism', 'Bandung Conference', 'Non-Aligned Movement', 'Sukarno', 'Kwame Nkrumah', 'Indonesia', 'Ghana', 'racial discrimination', 'alternative', 'audience', 'purpose', 'point of view'],
      focus: ['Your effect needs a place and people in it. "Tension grew" is too thin.', 'Write both halves of paragraph 2: against, and instead.', 'In paragraph 3, name one of the four and say how it shaped the words.']
    }
  ];

  // ── Module 07, Evidence Lab ───────────────────────────────────────────────
  // Every card is a real photograph or object, a source in its own words, or a
  // run of figures with its source. No AI picture and no drawing.
  lesson.evidenceLab = {
    title: 'Evidence Lab: Build and Test a Claim',
    task: 'Work this as an evidence pool, not a worksheet. Choose at least two cards that fit the claim you want to make: one that comes from a superpower, and one that comes from people who did not want to line up with either. Name a specific detail in each, explain what you infer from it, and say whether the cards corroborate (support) or complicate one another. You do not have to use every card. End with one limitation of the evidence you used. Captions identify the source and where it came from. The conclusion is yours.',
    prompt: 'Make a claim about what the struggle between capitalism and communism did to countries outside the two superpowers. Use at least one card from a superpower and one from people who did not want to line up, and describe or quote a detail from each. Say whether your cards corroborate or complicate one another. Then say what your cards cannot show. Remember who made each one, and why.'
  };

  lesson.images = [
    {
      title: 'What America Said the Money Was For, 1947',
      label: 'Speech · Harvard University, 5 June 1947 · quoted',
      alt: 'A quotation: “Our policy is directed not against any country or doctrine but against hunger, poverty, desperation, and chaos. Its purpose should be the revival of a working economy in the world so as to permit the emergence of political and social conditions in which free institutions can exist.”',
      sourceText: [
        '"Our policy is directed not against any country or doctrine but against hunger, poverty, desperation, and chaos."',
        '"Its purpose should be the revival of a working economy in the world so as to permit the emergence of political and social conditions in which free institutions can exist."'
      ],
      caption: 'George Marshall, the American secretary of state, in the speech that offered help to rebuild Europe. "Doctrine" means a set of beliefs. "Revival" means bringing back to life. "Free institutions" are things such as elections, courts and newspapers that a government does not control.',
      prompt: 'NOTICE what Marshall says the plan is against. Then read the second sentence, about "free institutions." INFER whether the plan really had nothing to do with communism. Who was he trying to reassure? What does he not say?'
    },
    {
      title: 'What Moscow Said the Money Was For, 1947',
      label: 'Speech · United Nations, 18 September 1947 · quoted',
      alt: 'A quotation: “... the implementation of the Marshall Plan will mean placing European countries under the economic and political control of the United States ...” and “this plan is an attempt to split Europe into two camps ...”',
      sourceText: [
        '"... the implementation of the Marshall Plan will mean placing European countries under the economic and political control of the United States ..."',
        '"... this plan is an attempt to split Europe into two camps ..."'
      ],
      caption: 'Andrei Vyshinsky, speaking for the Soviet Union at the United Nations. Translated from Russian. "Implementation" means putting a plan into action. The Soviet Union had refused to join the plan that summer and had kept the governments of Eastern Europe out of it.',
      prompt: 'NOTICE the two things Vyshinsky says the plan will do. INFER why a country that lends money might also gain control. Put this card beside Marshall\'s. Do they disagree about facts, or about motives? What does the caption tell you that Vyshinsky leaves out?'
    },
    {
      title: 'A Stamp for a Meeting, 1955',
      label: 'Object · postage stamp, Indonesia, April 1955',
      alt: 'A stamp showing a globe turned to Africa and Asia, with a crowd raising their hands toward it and doves flying between the hands and the globe. The words are KONPERENSI ASIA-AFRIKA, APRIL 1955 and REPUBLIK INDONESIA.',
      url: '../assets/images/commons/stamp-of-indonesia-1955-colnect-260829-asian-african-conference-1b1ede.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Stamp_of_Indonesia_-_1955_-_Colnect_260829_-_Asian_African_Conference.jpeg',
      caption: 'A stamp of 35 sen, printed by the Indonesian post office for the Bandung Conference. The words mean "Asia-Africa Conference." Public domain.',
      prompt: 'NOTICE what is on the globe, what is flying beside it and who is reaching up. Which parts of the world are left out? INFER the message that Indonesia\'s government wanted people to carry around on their letters. What does a stamp like this not tell you about the disagreements in the hall?'
    },
    {
      title: 'Nkrumah on the Cold War in Africa, 1960',
      label: 'Speech · Accra, Ghana, April 1960 · quoted',
      alt: 'A quotation: “... Africa is not going to become a cockpit of the Cold War, or a marshalling ground for attack on either West or East, nor is it going to be an arena for fighting out the East-West conflict. In this particular sense, we face neither East nor West: we face forward.”',
      sourceText: [
        '"... Africa is not going to become a cockpit of the Cold War, or a marshalling ground for attack on either West or East, nor is it going to be an arena for fighting out the East-West conflict."',
        '"In this particular sense, we face neither East nor West: we face forward."'
      ],
      caption: 'Kwame Nkrumah, leader of Ghana, at a meeting called after France tested a nuclear bomb in the Sahara desert, in Africa, in February 1960. "Cockpit" here means a pit where roosters were made to fight while people watched. A "marshalling ground" is a place where an army gathers.',
      prompt: 'NOTICE the picture that the word "cockpit" puts in your head. Who are the fighters, and who is watching? INFER what Nkrumah is afraid of. How does what had just happened in the Sahara help you understand his words? What can one leader\'s speech not tell you about other Africans?'
    },
    {
      title: 'Who Would Pay for Ghana\'s Dam?',
      label: 'Figures · a plan, February 1961',
      alt: 'Figures for a dam costing 168 million dollars. Ghana: 50 percent, or 84 million dollars. World Bank: 40 million dollars. United States: 30 million dollars. Britain: 14 million dollars.',
      sourceText: [
        'Total cost: $168 million.',
        'Ghana: 50 percent, or $84 million.',
        'World Bank: $40 million. United States: $30 million. Britain: $14 million.'
      ],
      caption: 'The plan for the dam on the Volta River, from an American government memo of 17 February 1961. The dollar figure for Ghana is worked out from the 50 percent. The World Bank was an international bank in which the United States had the largest say. The memo adds that the foreign money depended on a deal to build an aluminum plant, which would buy most of the dam\'s electricity.',
      prompt: 'NOTICE who pays the largest share. NOTICE also what the caption says the foreign money depends on. INFER what Ghana gains and what it gives up. Does this card support the claim that Ghana faced "neither East nor West," or complicate it? What would you want to know next?'
    },
    {
      title: 'Leaders at Belgrade, 1961',
      label: 'Photograph · Belgrade, Yugoslavia, September 1961',
      alt: 'A black-and-white photograph of more than twenty leaders in a long curved line in a large room. They wear suits, uniforms, robes, a sari, and different kinds of hats.',
      url: '../assets/images/commons/lideri-pokreta-nesvrstanih-u-beogradu-1961-godine-882ba3.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lideri_pokreta_nesvrstanih_u_Beogradu_1961._godine.jpg',
      caption: 'Leaders at the conference that began the Non-Aligned Movement. The photographer is not recorded. Museum of Yugoslavia, CC BY-SA 3.0 RS.',
      prompt: 'NOTICE how the leaders are standing and what they are wearing. Does anyone look like the one in charge? How many women can you find? INFER what the organizers wanted this picture to say about their movement. What does a posed photograph hide?'
    }
  ];

})();
