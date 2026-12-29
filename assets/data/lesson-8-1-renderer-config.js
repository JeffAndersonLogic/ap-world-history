// lesson-8-1-renderer-config.js
// Topic 8.1, Setting the Stage for the Cold War and Decolonization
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
    title: 'First & 10: Setting the Stage',
    embedUrl: 'first-and-10-topic-8-1-cold-war-stage-capture.html?v=response-id-fix-v1',
    note: 'Read the First & 10 narrative, answer the three questions, build your AI Coach prompt, then return to the 8.1 lesson path.'
  };

  lesson.map = {
    ...lesson.map,
    key: [
      { label: 'Colonial empires still intact in 1945', detail: 'Britain and France still held vast territories across Africa, Asia, and the Pacific, but WWII had exhausted their ability to maintain them.' },
      { label: 'The two superpowers', detail: 'The United States and Soviet Union emerged from WWII with the industrial capacity, military strength, and ideological ambition to reshape the global order.' },
      { label: 'Where nationalist movements were organized', detail: 'India, Southeast Asia, and parts of West Africa already had organized independence movements by 1945. The question was not if, but when.' },
      { label: 'Geographic takeaway', detail: 'The map shows a world whose political structure was about to change fundamentally, and understanding why requires connecting unfulfilled WWI promises, WWII exhaustion, and superpower rivalry.' }
    ]
  };

  lesson.stableImages = {
    map: '../assets/images/commons/yalta-conference-churchill-roosevelt-stalin-b-w-ac0276.jpg',
    first10: '../assets/images/commons/yalta-conference-churchill-roosevelt-stalin-b-w-ac0276.jpg',
    contentDelivery: '../assets/images/commons/berlinermauer-159a22.jpg',
    beSurreal: '../assets/images/commons/mahatma-gandhi-studio-1931-84dac4.jpg',
    skill: '../assets/images/commons/atlantic-charter-fceaef.jpg',
    checkpoint1: '../assets/images/commons/kwame-nkrumah-abea09.jpg',
    evidence: '../assets/images/commons/map-of-league-of-nations-mandate-002e87.png',
    source: '../assets/images/commons/atlantic-charter-fceaef.jpg',
    beInTheRoom: '../assets/images/commons/clement-attlee-e0746f.jpg',
    checkpoint2: '../assets/images/commons/berlinermauer-159a22.jpg'
  };

  lesson.beInTheRoom = {
    url: '../beintheroom/unit-8/empire-accounts.html',
    desc: 'London, February 1947. You are a senior advisor to Prime Minister Attlee\'s cabinet. Three simultaneous crises, an empty treasury, and two superpowers watching. What do you recommend?'
  };

  lesson.beSurreal = {
    title: 'BeSurreal: Five Weeks to Draw a Border',
    desc: 'Five weeks to partition a subcontinent, by someone who had never visited India.',
    intro: 'When Britain announced Indian independence in June 1947, the boundary commission was given just five weeks to divide the subcontinent.',
    detail: 'Cyril Radcliffe, an English barrister who had never visited India, drew the line separating India and Pakistan. He delivered his maps two days after independence was declared.',
    text: 'When Britain announced Indian independence in June 1947, the boundary commission that would divide the subcontinent into India and Pakistan was given just five weeks to draw a new national border through territories that had never been divided. Cyril Radcliffe, an English barrister who had never visited India, drew the line. He delivered his maps on August 17, 1947, two days after independence. Within months, an estimated 10–14 million people had crossed the boundary, making the Partition of India one of the largest forced migrations in human history.',
    prompt: 'What does it reveal about the nature of British power in 1947 that the empire which had governed India for nearly two centuries entrusted its partition to a lawyer who had never visited the country, with five weeks to finish the job?'
  };

  lesson.skillBuilder = {
    label: 'Contextualization practice',
    title: 'Place the Cold War in Its Historical Context',
    intro: 'Contextualization means explaining the broader historical setting that made an event or development possible. For the Cold War, that means connecting the rivalry to what came before: the unfulfilled promises of WWI self-determination, the exhaustion of European empires after WWII, and the technological and economic gains that made the U.S. and Soviet Union into superpowers.',
    steps: [
      { label: 'Before', text: 'Wilson\'s Fourteen Points (1918) promised self-determination; the Mandate System (1919) instead extended British and French colonial control. Interwar nationalist movements were suppressed but not destroyed.' },
      { label: 'During WWII', text: 'Britain and France were economically devastated. The U.S. expanded its industrial and technological capacity. The Soviet Union industrialized rapidly and built the world\'s largest land army.' },
      { label: 'After 1945', text: 'The old colonial powers were too exhausted to maintain their empires. The U.S. and USSR emerged with rival ideologies and global ambitions. The structural conditions for both decolonization and Cold War rivalry were in place simultaneously.' }
    ],
    prompt: 'Write two contextualization sentences that explain the broader historical setting that made the Cold War possible after 1945. Your sentences should connect at least one development from before WWII and at least one change that WWII produced.'
  };

  lesson.checkpoints = [
    {
      title: 'Checkpoint 1: Anti-Imperialism and Decolonization',
      subtitle: 'Checks Learning Targets 1–2 and Success Criteria 1–2.',
      cardDesc: 'Unfulfilled self-determination, imperial exhaustion, and the roots of decolonization.',
      learningTargets: [lesson.learningTargets[0].target, lesson.learningTargets[1].target],
      successCriteria: [lesson.successCriteria[0].criteria, lesson.successCriteria[1].criteria],
      prompt: 'Explain how unfulfilled promises of self-determination after World War I contributed to anti-imperialist sentiment in the years following World War II. In your response, use at least two specific examples and explain how World War II\'s economic consequences made it more difficult for European colonial powers to resist independence movements.',
      responseType: 'Checkpoint 1',
      terms: ['self-determination', 'Mandate System', 'Indian National Congress', 'Gandhi', 'Nehru', 'Kwame Nkrumah', 'pan-Africanism', 'anti-imperialist', 'dissolution of empires', 'restructuring of states', 'war debt', 'Lend-Lease'],
      focus: ['Name at least one specific example of an unfulfilled post-WWI self-determination promise.', 'Explain how WWII weakened at least one European colonial power (use evidence: debt, military exhaustion, dependency on the US).', 'Connect both points: how did unfulfilled promises + imperial exhaustion together accelerate decolonization?']
    },
    {
      title: 'Checkpoint 2: Contextualization and the Cold War',
      subtitle: 'Checks Learning Target 3 and all three Success Criteria.',
      cardDesc: 'Superpower rivalry, balance of power, and Cold War contextualization.',
      learningTargets: [lesson.learningTargets[2].target],
      successCriteria: [lesson.successCriteria[2].criteria],
      prompt: 'Write a contextualization statement explaining the historical context in which the Cold War emerged after 1945. In your response, explain how at least TWO of the following helped create the conditions for the Cold War: (1) unfulfilled post-WWI promises of self-government, (2) WWII\'s impact on the global balance of power, (3) the technological and economic gains of the United States and Soviet Union. Use specific historical evidence.',
      responseType: 'Checkpoint 2',
      terms: ['Cold War', 'superpower', 'Marshall Plan', 'NATO', 'Warsaw Pact', 'Soviet sphere', 'Truman Doctrine', 'balance of power', 'rival ideologies', 'Marxism-Leninism', 'contextualization', 'historical context'],
      focus: ['Open with a sentence that explains what broader historical developments preceded the Cold War.', 'Connect at least two specific developments (decolonization context + balance of power shift) to the emergence of Cold War rivalry.', 'Use the word "context" or "conditions" to signal this is a contextualization argument.']
    }
  ];


  // ── Module 07, Evidence Lab ───────────────────────────────────────────────
  lesson.evidenceLab = {
    title: 'Evidence Lab: Build and Test a Claim',
    task: 'Work this as an evidence pool, not a worksheet. Choose at least two cards that genuinely fit the claim you want to make, name a specific detail in each, explain the inference you draw from that detail, and say whether your cards corroborate or complicate one another. Reject a card that does not fit rather than forcing it in, and state one limitation of the evidence you kept. Captions identify the object and its provenance. The conclusion is yours.',
    prompt: 'Build a contextualization claim explaining how World War II and earlier demands for self-government created the conditions for both decolonization and the Cold War after 1945. Use at least two cards from different categories and explain what each can and cannot prove.'
  };

  lesson.images = [
    { title: 'Candidate 0', url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Surrender%20of%20Japan%20-%20USS%20Missouri%20%28restored%29.jpg?width=1200', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Surrender_of_Japan_-_USS_Missouri_%28restored%29.jpg', caption: 'x', prompt: 'x' },
    { title: 'Candidate 1', url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ba%20Dinh%20Square%20September%202nd%2C%201945.jpg?width=1200', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ba_Dinh_Square_September_2nd%2C_1945.jpg', caption: 'x', prompt: 'x' },
    { title: 'Candidate 2', url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pr%C3%A9sident%20Ho-chi-Minh%20lit%20la%20Proclamation-d%27ind%C3%A9pendance%20sur%20la%20place%20Ba-dinh%20le%202nd%20Sep%201945.jpg?width=1200', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pr%C3%A9sident_Ho-chi-Minh_lit_la_Proclamation-d%27ind%C3%A9pendance_sur_la_place_Ba-dinh_le_2nd_Sep_1945.jpg', caption: 'x', prompt: 'x' },
    { title: 'Candidate 3', url: 'https://commons.wikimedia.org/wiki/Special:FilePath/President%20Roosevelt%20and%20Winston%20Churchill%20seated%20on%20the%20quarterdeck%20of%20HMS%20PRINCE%20OF%20WALES%20for%20a%20Sunday%20service%20during%20the%20Atlantic%20Conference%2C%2010%20August%201941.%20A4811.jpg?width=1200', sourceUrl: 'https://commons.wikimedia.org/wiki/File:President_Roosevelt_and_Winston_Churchill_seated_on_the_quarterdeck_of_HMS_PRINCE_OF_WALES_for_a_Sunday_service_during_the_Atlantic_Conference%2C_10_August_1941._A4811.jpg', caption: 'x', prompt: 'x' },
    { title: 'Candidate 4', url: 'https://commons.wikimedia.org/wiki/Special:FilePath/President%20Roosevelt%20and%20Winston%20Churchill%20seated%20on%20the%20quarterdeck%20of%20HMS%20PRINCE%20OF%20WALES%20for%20a%20Sunday%20service%20during%20the%20Atlantic%20Conference%2C%2010%20August%201941.%20A4815.jpg?width=1200', sourceUrl: 'https://commons.wikimedia.org/wiki/File:President_Roosevelt_and_Winston_Churchill_seated_on_the_quarterdeck_of_HMS_PRINCE_OF_WALES_for_a_Sunday_service_during_the_Atlantic_Conference%2C_10_August_1941._A4815.jpg', caption: 'x', prompt: 'x' },
    { title: 'Candidate 5', url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Surrender%20Singapore.jpg?width=1200', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Surrender_Singapore.jpg', caption: 'x', prompt: 'x' },
    { title: 'Candidate 6', url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yamashita%20and%20Percival%20discuss%20surrender%20terms.jpg?width=1200', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Yamashita_and_Percival_discuss_surrender_terms.jpg', caption: 'x', prompt: 'x' },
    { title: 'Candidate 7', url: 'https://commons.wikimedia.org/wiki/Special:FilePath/A%20Portrait%20of%20Dr.%20Nnamdi%20Azikiwe.jpg?width=1200', sourceUrl: 'https://commons.wikimedia.org/wiki/File:A_Portrait_of_Dr._Nnamdi_Azikiwe.jpg', caption: 'x', prompt: 'x' },
    { title: 'Candidate 8', url: 'https://commons.wikimedia.org/wiki/Special:FilePath/A%20ration%20book%20and%20clothing%20coupon%20book%20as%20issued%20to%20British%20civilians%20during%20the%20Second%20World%20War.%20D11310.jpg?width=1200', sourceUrl: 'https://commons.wikimedia.org/wiki/File:A_ration_book_and_clothing_coupon_book_as_issued_to_British_civilians_during_the_Second_World_War._D11310.jpg', caption: 'x', prompt: 'x' },
    { title: 'Candidate 9', url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Trinity%20Test%20Fireball%2016ms.jpg?width=1200', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Trinity_Test_Fireball_16ms.jpg', caption: 'x', prompt: 'x' },
    { title: 'Candidate 10', url: 'https://commons.wikimedia.org/wiki/Special:FilePath/ElbeDay1945%20%28NARA%20ww2-121%29.jpg?width=1200', sourceUrl: 'https://commons.wikimedia.org/wiki/File:ElbeDay1945_%28NARA_ww2-121%29.jpg', caption: 'x', prompt: 'x' },
    { title: 'Candidate 11', url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chorlton-upon-Medlock%20Town%20Hall%20plaque%20-%20geograph.org.uk%20-%207311601.jpg?width=1200', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Chorlton-upon-Medlock_Town_Hall_plaque_-_geograph.org.uk_-_7311601.jpg', caption: 'x', prompt: 'x' },
    { title: 'Candidate 12', url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Berlin-%20the%20Capture%20and%20Aftermath%20of%20War%201945-1947%20BU8922.jpg?width=1200', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Berlin-_the_Capture_and_Aftermath_of_War_1945-1947_BU8922.jpg', caption: 'x', prompt: 'x' }
  ];
})();
