// lesson-8-1-renderer-config.js
// Topic 8.1, Setting the Stage for the Cold War and Decolonization
// Rebuilt 2026-12-29 from docs/TOPIC-8-1-STORY-DRAFT.md. Pictures: real photographs
// only. The Skill Builder asks for the context of Britain's note of 21 February 1947
// and Checkpoint 2 for the context of the Cold War, so no slide or card writes either.
// RUNTIME-AUTHORITATIVE: all College Board CED text below is verbatim from the
// AP World History: Modern CED and must not be paraphrased or truncated.
(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  lesson.collegeBoardKeyConcepts = [
    {
      "code": "Unit 8: Learning Objective A",
      "theme": "Learning Objective",
      "text": "Explain the historical context of the Cold War after 1945.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2.II",
      "theme": "Governance",
      "text": "Hopes for greater self-government were largely unfulfilled following World War I; however, in the years following World War II, increasing anti-imperialist sentiment contributed to the dissolution of empires and the restructuring of states.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2.IV.C.i",
      "theme": "Governance",
      "text": "Technological and economic gains experienced during World War II by the victorious nations shifted the global balance of power.",
      "illustrativeExamples": []
    }
  ];

  lesson.first10 = {
    ...lesson.first10,
    title: 'First & 10: One Day, Two Ceremonies',
    embedUrl: 'first-and-10-topic-8-1-cold-war-stage-capture.html?v=response-id-fix-v1',
    note: 'Read the First & 10, answer the three questions and rate your confidence, then return to the 8.1 lesson path.'
  };

  lesson.classPresentation = {
    title: 'Class Slides: One Day, Two Ceremonies',
    desc: 'On 2 September 1945 Japan surrendered on an American ship, and in Hanoi Vietnam declared that it was free of France. Follow both stories, watch the war move power from the old empires to two allies, and learn to zoom out from an event to its context.',
    url: 'presentation-topic-8-1-student.html'
  };

  lesson.map = {
    ...lesson.map,
    key: [
      { label: 'Superpowers', detail: 'The United States and the Soviet Union, the two countries that came out of the war far stronger than the rest.' },
      { label: 'Six new states, 1946 to 1949', detail: 'The Philippines, 1946. India and Pakistan, 1947. Burma and Ceylon, 1948. Indonesia declared its independence in 1945, and the Dutch accepted it in 1949.' },
      { label: 'Still mostly ruled from Europe in 1950', detail: 'Africa. The independent states were Ethiopia, Liberia, Egypt and South Africa, where a white minority ruled.' },
      { label: 'Places in the story', detail: 'Tokyo Bay and Hanoi, 2 September 1945. Singapore, February 1942. Manchester, October 1945. Yalta, February 1945. Athens, the capital of Greece: in 1947 Britain asked the United States to take over paying to support the Greek government.' }
    ]
  };

  const COMMONS = '../assets/images/commons/';
  lesson.stableImages = {
    map: lesson.map.url,
    first10: COMMONS + 'surrender-of-japan-uss-missouri-restored-dacbdf.jpg',
    contentDelivery: COMMONS + 'yalta-conference-churchill-roosevelt-stalin-b-w-ac0276.jpg',
    beSurreal: COMMONS + 'a-ration-book-and-clothing-coupon-book-as-issued-to-british-civilians-e8929c.jpg',
    skill: COMMONS + 'elbeday1945-nara-ww2-121-531bc7.jpg',
    checkpoint1: COMMONS + 'a-girl-riveting-machine-operator-at-the-douglas-aircraft-company-plant-b84843.jpg',
    evidence: COMMONS + 'yamashita-and-percival-discuss-surrender-terms-88d0c2.jpg',
    source: COMMONS + 'president-roosevelt-and-winston-churchill-seated-on-the-quarterdeck-of-1789e5.jpg',
    beInTheRoom: COMMONS + 'clement-attlee-e0746f.jpg',
    checkpoint2: COMMONS + 'ba-dinh-square-september-2nd-1945-b9b523.jpg'
  };

  lesson.beInTheRoom = {
    url: '../beintheroom/unit-8/empire-accounts.html',
    desc: 'London, February 1947. Britain won the war, and there is not enough money, coal or bread. What should it give up, and who should decide?'
  };

  lesson.beSurreal = {
    title: 'BeSurreal: The Winners Run Short of Bread',
    desc: 'A country wins a world war, and then has to ration bread.',
    intro: 'Britain never rationed bread during the Second World War.',
    detail: 'It began on 21 July 1946, more than a year after the war in Europe was over.',
    text: 'Britain rationed many things during the Second World War: meat, butter, sugar, clothes. It never rationed bread. Then it won. From 21 July 1946, more than a year after the war in Europe had ended, people could not buy bread without handing over a coupon. A man who did manual work, work with his hands, could have 15 ounces a day. Wheat was short all over the world. Britain was also in charge of a part of Germany, the country it had just beaten, and people there were close to starving. Some people complained that Britain was feeding Germans while its own families went short. In Parliament one member said that letting millions of Germans starve would have been a disaster. Bread rationing lasted for two years.',
    prompt: 'You live in Britain in the summer of 1946. Your country has won a world war, rules a huge empire, and has just given you a coupon for bread. In two or three sentences, say what you might think about spending money to keep that empire, and why.'
  };

  lesson.skillBuilder = {
    label: 'Contextualization practice',
    title: 'Zoom Out From One Note: February 1947',
    intro: 'Contextualization means putting an event inside the bigger picture and saying how that picture shaped it. In class you used three questions. Now use them on one note that a British diplomat handed over in Washington.',
    steps: [
      { label: 'The event', text: '21 February 1947. Britain tells the United States that it finds it "impossible to grant further financial assistance to Greece." It hopes that the United States will take over.' },
      { label: 'What was already going on?', text: 'Britain had ruled the largest empire in the world and was used to paying for power far from home. Before this note, what was Britain already having trouble paying for, or paying back? Give one example. Look back at your First & 10 or your chart.' },
      { label: 'What changed?', text: 'Read these figures. By one historian\'s estimate the American economy was about three times the size of Britain\'s in 1939. In 1945 it was more than four times the size. What happened in between?' },
      { label: 'What did that make possible?', text: 'Do not stop at a list. Say how the bigger picture made this note necessary, or made it likely that the United States would say yes.' }
    ],
    prompt: 'Write two or three sentences that put the note of 21 February 1947 in its context. You can begin: "Britain asked the United States to take over in a world where ..." Then write: "This mattered because ..." Use at least ONE specific fact from before 1947.'
  };

  lesson.checkpoints = [
    {
      title: 'Checkpoint 1: How the War Moved the Power',
      subtitle: 'Checks Learning Target 2 and Success Criteria 2 and 3.',
      cardDesc: 'Economic and technological gains, one older power that lost ground, and the balance between them.',
      learningTargets: [lesson.learningTargets[1].target],
      successCriteria: [lesson.successCriteria[1].criteria, lesson.successCriteria[2].criteria],
      prompt: 'Explain how the Second World War shifted the global balance of power. First, choose a victorious nation that came out more powerful. Explain how ONE economic gain and ONE technological gain made it stronger. For the economic gain, new factories or more weapons being built will count. For the Soviet Union, the atomic bomb program it began during the war, and tested in 1949, counts as the technological gain. Then choose ONE country that had been a great power before the war, and explain how it lost ground. Finish with one sentence that says why you need both halves to explain a shift in the balance of power.',
      responseType: 'Checkpoint 1',
      skill: 'Continuity and Change',
      terms: ['balance of power', 'superpower', 'economy', 'technology', 'atomic bomb', 'penicillin', 'radar', 'arms industry', 'factories', 'Lend-Lease', 'loan', 'debt', 'rationing', 'Britain', 'France', 'Germany', 'Japan'],
      focus: ['Name one economic gain and one technological gain, and say what each one let the country do.', 'Name an older power and give one specific detail about what it lost.', 'Finish by saying why one half, by itself, is not enough.']
    },
    {
      title: 'Checkpoint 2: The Context of the Cold War',
      subtitle: 'Checks Learning Targets 1 and 3 and Success Criteria 1 and 4.',
      cardDesc: 'The push for self-government, and how one part of the bigger picture shaped the beginning of the Cold War.',
      learningTargets: [lesson.learningTargets[0].target, lesson.learningTargets[2].target],
      successCriteria: [lesson.successCriteria[0].criteria, lesson.successCriteria[3].criteria],
      prompt: 'Explain the historical context of the Cold War. First, explain how people in the colonies pushed for self-government between 1919 and 1950. Name ONE thing that stayed the same and ONE thing that changed, with an example of each. At least one example must be about someone other than Ho Chi Minh. Say how that push helped to break up an empire, and name one new state. Then zoom out. Begin a sentence with "The Cold War began in a world where ..." and use it to connect that push for self-government, or the shift in the balance of power, to the beginning of the Cold War. Finish with "This mattered because ..."',
      responseType: 'Checkpoint 2',
      skill: 'Contextualization',
      terms: ['context', 'Cold War', 'self-government', 'Atlantic Charter', 'mandates', 'Pan-African', 'anti-imperialist', 'decolonization', 'balance of power', 'superpower', 'Yalta Conference', 'Ho Chi Minh', 'Nnamdi Azikiwe', 'new states'],
      focus: ['Give a date and an example for what stayed the same, and another for what changed.', 'Name one new state, and say how the push for self-government helped it to leave an empire.', 'Choose one part of the bigger picture and connect it to the Cold War.', 'After "This mattered because," say how it shaped the beginning of the Cold War. Do not only list what else was happening.']
    }
  ];

  // ── Module 07, Evidence Lab ───────────────────────────────────────────────
  // Every card is a real photograph or object, a document in its own words, or a
  // run of figures with its source. No AI picture.
  lesson.evidenceLab = {
    title: 'Evidence Lab: Build and Test a Claim',
    task: 'Work this as an evidence pool, not a worksheet. Choose at least two cards that fit the claim you want to make: one that shows power being lost, and one that shows power being gained or demanded. Name a specific detail in each, explain what you infer from it, and say whether the cards corroborate (support) or complicate one another. You do not have to use every card. End with one limitation of the evidence you used. Captions identify the source and where it came from. The conclusion is yours.',
    prompt: 'Make a claim about how the Second World War moved power in the world. Use at least one card about power being lost and one about power being gained or demanded, and describe or quote a detail from each. Say whether your cards corroborate or complicate one another. Then say what your cards cannot show. Remember who made each one, and why.'
  };

  lesson.images = [
    {
      title: 'Singapore: Two Generals at a Table, 1942',
      label: 'Photograph · Singapore, 15 February 1942',
      alt: 'A black-and-white photograph of a crowded table. Japanese officers sit and stand on the far side, facing the camera. British officers sit on the near side and at the right, seen from behind or from the side.',
      url: '../assets/images/commons/yamashita-and-percival-discuss-surrender-terms-88d0c2.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Yamashita_and_Percival_discuss_surrender_terms.jpg',
      caption: 'General Yamashita of Japan and General Percival of Britain discuss the surrender of Singapore in a car factory. Taken by a Japanese official photographer. Public domain.',
      prompt: 'NOTICE where the photographer stood. Whose faces can you see, and whose backs? INFER why Japan would want people to see this picture. How could a photograph weaken an empire? What does it not show about life under Japanese rule?'
    },
    {
      title: 'Britain: Ration Books',
      label: 'Object · Britain, 1942 to 1943',
      alt: 'A black-and-white photograph of a British ration book standing open on a table, with a clothing coupon book marked 1942-43 lying in front of it.',
      url: '../assets/images/commons/a-ration-book-and-clothing-coupon-book-as-issued-to-british-civilians-e8929c.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:A_ration_book_and_clothing_coupon_book_as_issued_to_British_civilians_during_the_Second_World_War._D11310.jpg',
      caption: 'A ration book and a clothing coupon book, photographed by the British government during the war. Rationing did not end with the war. In July 1946 bread was added to the list. Ministry of Information photograph. Public domain.',
      prompt: 'NOTICE the date on the clothing book. It is from the middle of the war. The caption says that rationing went on after the war. INFER what that tells you about a country that had just won. What does this object help you show about power? What would you need to see to know how people felt about it?'
    },
    {
      title: 'Six Economies, 1939 and 1945',
      label: 'Figures · a historian\'s estimates',
      alt: 'Three lines of figures. United States: 869 in 1939, 1,474 in 1945. Soviet Union: 366 in 1939, 343 in 1945. Britain 287, then 331. France 199, then 101. Germany 384, then 310. Japan 184, then 144.',
      sourceText: [
        'United States: 869 in 1939, 1,474 in 1945. Soviet Union: 366 in 1939, 343 in 1945.',
        'Britain: 287, then 331. France: 199, then 101.',
        'Germany: 384, then 310. Japan: 184, then 144.'
      ],
      caption: 'The size of each country\'s whole economy, in billions of 1990 international dollars. That unit is adjusted, so that it compares what money could buy in different countries. From Mark Harrison, The Economics of World War II (1998), with his later correction to the Soviet figures. These are estimates made fifty years later, not numbers that leaders had in 1945.',
      prompt: 'NOTICE which economies grew and which shrank. INFER what these numbers can explain about power in 1945. Now look at the Soviet Union. If its economy did not grow, what else would you need to know to explain why it was called a superpower?'
    },
    {
      title: 'Hanoi: A Declaration, 1945',
      label: 'Declaration · Vietnam, 2 September 1945 · quoted',
      alt: 'Two passages from a declaration. First: “All the peoples on the Earth are equal from birth, all the peoples have a right to live, to be happy and free.” Second: “The French have fled, the Japanese have capitulated, Emperor Bao Dai has abdicated.”',
      sourceText: [
        '"All the peoples on the Earth are equal from birth, all the peoples have a right to live, to be happy and free."',
        '"The French have fled, the Japanese have capitulated, Emperor Bao Dai has abdicated."'
      ],
      caption: 'Two passages from the Declaration of Independence that Ho Chi Minh read in Hanoi, translated from Vietnamese. "Capitulated" means surrendered. "Abdicated" means gave up the throne. The first line follows a quotation from the American declaration of 1776.',
      prompt: 'NOTICE the three things that the second passage says have happened. INFER why the authors list them. What does the first passage add that the second does not? Who, outside Vietnam, might these words be written for? What would a French official say is missing?'
    },
    {
      title: 'Manchester: A Challenge, 1945',
      label: 'Statement · Manchester, England, October 1945 · quoted',
      alt: 'Two passages from a statement. First: “Yet if the Western world is still determined to rule mankind by force, then Africans, as a last resort, may have to appeal to force in the effort to achieve Freedom ...” Second: “We will make the world listen to the facts of our condition.”',
      sourceText: [
        '"Yet if the Western world is still determined to rule mankind by force, then Africans, as a last resort, may have to appeal to force in the effort to achieve Freedom ..."',
        '"We will make the world listen to the facts of our condition."'
      ],
      caption: 'From "The Challenge to the Colonial Powers," by the Fifth Pan-African Congress. The statement begins by saying that the delegates "believe in peace." "A last resort" is what you do when everything else has failed. Printed in a book edited by George Padmore in 1947.',
      prompt: 'NOTICE the words "if," "still" and "as a last resort." INFER whether this is a threat, a warning or something else. What does it tell you about how patient the writers feel? The delegates were activists. What can this statement not tell you about other people in the colonies?'
    },
    {
      title: 'Berlin: Medals in Front of a Ruin, 1945',
      label: 'Photograph · Berlin, 12 July 1945',
      alt: 'A black-and-white photograph of a wide empty road with a row of tanks and lines of soldiers in front of the damaged, burned-out Reichstag building.',
      url: '../assets/images/commons/berlin-the-capture-and-aftermath-of-war-1945-1947-bu8922-618a05.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Berlin-_the_Capture_and_Aftermath_of_War_1945-1947_BU8922.jpg',
      caption: 'British troops and tanks at a ceremony where a British field marshal, Montgomery, gave medals to Soviet officers. The burned-out building is the Reichstag, the German parliament. Photograph by the British Army. Public domain.',
      prompt: 'NOTICE the building, the tanks and the empty space. INFER what has happened to Germany as a great power. Whose armies are now in its capital city? A British photographer took this picture of a British ceremony. What might it leave out about how the allies felt about each other?'
    }
  ];

})();
