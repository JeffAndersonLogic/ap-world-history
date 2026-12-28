// lesson-7-5-renderer-config.js
// Topic 7.5, Unresolved Tensions After World War I
// RUNTIME-AUTHORITATIVE: all College Board CED text below is verbatim from the
// AP World History: Modern CED and must not be paraphrased or truncated.
// NOTE: the thematic focus for this topic is GOV (Governance), it changes back
// from ECN (Topic 7.4). Do not carry the ECN text forward. The illustrative-
// examples block is verbatim CED text attached to KC-6.2.I.B as a flat array
// with TWO headed groups, "Territorial gains:" (two bullets) and "Anti-imperial
// resistance:" (two bullets), each heading as a lead entry, matching the
// structure used across Unit 4–7 configs.
(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  lesson.collegeBoardKeyConcepts = [
    {
      "code": "Unit 7: Learning Objective E",
      "theme": "Learning Objective",
      "text": "Explain the continuities and changes in territorial holdings from 1900 to the present.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2.I.B",
      "theme": "Governance",
      "text": "Between the two world wars, Western and Japanese imperial states predominantly maintained control over colonial holdings; in some cases, they gained additional territories through conquest or treaty settlement and in other cases faced anti-imperial resistance.",
      "illustrativeExamples": [
        "Transfer of former German colonies to Great Britain and France under the system of League of Nations mandates",
        "Manchukuo/Greater East Asia Co-Prosperity Sphere",
        "Indian National Congress",
        "West African resistance (strikes/congresses) to French rule"
      ]
    }
  ];

  lesson.first10 = {
    ...lesson.first10,
    title: 'First & 10: They Asked for a Say',
    embedUrl: 'first-and-10-topic-7-5-unresolved-tensions-capture.html?v=response-id-fix-v1',
    note: 'Read the First & 10, answer the three questions and rate your confidence, then return to the 7.5 lesson path.'
  };

  lesson.classPresentation = {
    title: 'Class Slides: They Asked for a Say',
    desc: 'In July 1919 a congress in Damascus asked for complete independence. One year later a French army marched in. Sort what happened around the world with four letters: land an empire held, land it gained by treaty, land it gained by conquest, and the places where people pushed back.',
    url: 'presentation-topic-7-5-student.html'
  };

  lesson.map = {
    ...lesson.map,
    key: [
      { label: 'Held', detail: 'Land an empire already ruled before the war and still ruled after it. The examples shaded here are India (Britain), French West Africa (France) and Korea (Japan).' },
      { label: 'Gained by treaty settlement', detail: 'Mandates: land taken from Germany and the Ottoman Empire and shared out between 1919 and 1922. The examples shaded here are Syria (France), Iraq (Britain), Cameroon (most of it France) and Tanganyika (Britain).' },
      { label: 'Gained by conquest', detail: 'Manchuria, in the northeast of China, taken by Japan in 1931 and 1932.' },
      { label: 'Places in the story', detail: 'Damascus, 1919: a congress asked for independence. 1920: a French army came. Amritsar, 1919: soldiers fired on a crowd at a banned meeting. Dandi, 1930: Gandhi broke the salt law. Lomé, 1933: a protest against new taxes. Thiès, 1938: a railway strike. Mukden, 1931: Japanese officers blew up a piece of their own railway.' }
    ]
  };

  lesson.stableImages = {
    map: '../assets/images/instructional-maps/topic-7-5.svg',
    first10: '../assets/images/commons/le-mouvement-d-independance-en-syrie-a-damas-la-foule-manifeste-dans-l-913c41.jpg',
    contentDelivery: '../assets/images/commons/gandhi-during-the-salt-march-30-c2-12-105-n-d0655a.jpg',
    beSurreal: '../assets/images/module-art/unit-7/topic-7-5/besurreal.svg',
    skill: '../assets/images/commons/big-four-f2dee7.jpg',
    checkpoint1: '../assets/images/commons/image-0257bc.jpg',
    evidence: '../assets/images/commons/lamine-senghor-a5855c.jpg',
    source: '../assets/images/commons/treaty-of-versailles-english-version-21ea91.jpg',
    beInTheRoom: '../assets/images/commons/le-mouvement-d-independance-en-syrie-a-damas-la-foule-manifeste-dans-l-913c41.jpg',
    checkpoint2: '../assets/images/commons/gandhi-during-the-salt-march-30-c2-12-105-n-d0655a.jpg'
  };

  lesson.beInTheRoom = {
    url: '../beintheroom/unit-7/the-mandate-map.html',
    desc: 'Paris, 28 August 1919. An American commission has come back from Syria with a report on what the people there want. Sit down with French, British, Syrian and American voices and decide who should rule Syria, and whether anyone will hear what the Syrians said.'
  };

  lesson.beSurreal = {
    title: 'BeSurreal: The Explosion That Did Not Stop the Train',
    text: 'On the night of 18 September 1931 a bomb went off on a Japanese railway near the city of Mukden. Japanese officers said that Chinese soldiers had blown up the track, and before morning their army was taking the city. But a train was due. A League of Nations commission later wrote down the Japanese side of the story. The train came along the same track minutes after the blast. It "was seen to sway and heel over to one side, but it recovered and passed on without stopping." It pulled into Mukden on time. The commission added that the damage, "if any," had not made the train late. Historians have since shown that Japanese officers set the bomb themselves. The army used that small hole in the track as its reason to take a land about as big as France and Germany together.',
    prompt: 'Why would the officers want an explosion at all, if they already wanted Manchuria? And if the damage was so small, why did the story still work well enough for the army to keep going? Write two or three sentences.'
  };

  lesson.skillBuilder = {
    label: 'Sourcing practice: how a point of view limits a source',
    title: 'Did Anyone Ask Them? Clemenceau, June 1919',
    intro: 'In class you read Article 22 by asking who wrote it and what they wanted. Now do the same with a letter. In May 1919 the winners of the war told Germany that it would lose all of its colonies, and on 7 May they decided among themselves which of the winners would run most of them. Germany objected. On 16 June 1919 Georges Clemenceau, the leader of France, sent the winners\' answer to the German delegation, and it was made public. This is what it says about the colonies. A few lines earlier the same letter says that in some border areas of Europe land would change hands only after "a decision of the inhabitants themselves," with "complete freedom to vote."',
    steps: [
      { label: 'The source', text: '"Finally, the Allied and Associated Powers [the winners of the war] are satisfied that the native inhabitants of the German colonies are strongly opposed to being again brought under Germany\'s sway [rule], and the record of German rule, the traditions of the German Government and the use to which these colonies were put as bases from which to prey upon the commerce of the world [attack the world\'s trade], make it impossible for the Allied and Associated Powers to return them to Germany, or to entrust to her the responsibility for the training and education of their inhabitants." (Georges Clemenceau, letter to the German delegation, 16 June 1919)' },
      { label: 'Point of view', text: 'Whose leader wrote this letter? What had his side already decided about the colonies on 7 May?' },
      { label: 'Purpose and audience', text: 'Who was the letter answering, and who else could read it? What did the winners want these readers to believe?' },
      { label: 'Use and limit', text: 'The letter says what the people of the colonies want. Does it say how the winners found out? Compare that with what it says about the border areas of Europe.' }
    ],
    prompt: 'What is the weakest point in Clemenceau\'s argument about the colonies? Explain it using his point of view or his purpose, and quote words from the letter. Then finish this sentence: "Because the writer wanted ..., this letter is useful for showing ..., but it cannot show ..."'
  };

  lesson.checkpoints = [
    {
      title: 'Checkpoint 1: Held and Gained',
      subtitle: 'Checks Success Criteria 1, part of Learning Target 1: one way an empire held a colony, one gain by treaty and one by conquest.',
      cardDesc: 'How empires held on to most of their colonies, and how some gained more land.',
      learningTargets: [lesson.learningTargets[0].target],
      successCriteria: [lesson.successCriteria[0].criteria],
      prompt: 'Between the two world wars most colonies stayed colonies, and some empires grew. First, explain ONE way an empire held on to a colony. Then explain ONE place where an empire gained land by treaty settlement and ONE place where an empire gained land by conquest. For each place, say which empire gained it and how.',
      responseType: 'Checkpoint 1',
      terms: ['mandate', 'League of Nations', 'treaty settlement', 'Article 22', 'Syria', 'Iraq', 'Tanganyika', 'princely states', 'forced labor', 'Korea', 'conquest', 'Manchuria', 'Manchukuo', 'puppet state'],
      focus: ['Explain how the empire held on, not only that it did.', 'For the treaty settlement, say who chose the new ruler.', 'For the conquest, say what the army did.']
    },
    {
      title: 'Checkpoint 2: What Changed, What Kept Going',
      subtitle: 'Checks Learning Targets 2 and 3 and Success Criteria 2 and 3.',
      cardDesc: 'How people in India and West Africa pushed back, and whether change or continuity was the bigger story by 1939.',
      learningTargets: [lesson.learningTargets[1].target, lesson.learningTargets[2].target],
      successCriteria: [lesson.successCriteria[1].criteria, lesson.successCriteria[2].criteria],
      prompt: 'First, explain how people in India and people in West Africa resisted imperial rule. Use one example from each place, and say one thing resistance won and one thing it did not win. Then make a judgment: between 1919 and 1939, was change or continuity the bigger story in who ruled whose land? Use one change and one continuity as evidence, and give a reason for your judgment.',
      responseType: 'Checkpoint 2',
      skill: 'Continuity and Change',
      terms: ['Indian National Congress', 'Amritsar', 'Gandhi', 'non-cooperation', 'Salt March', 'civil disobedience', 'Lamine Senghor', 'Lomé', 'Thiès', 'strike', 'mandate', 'Manchukuo', 'self-rule', 'Iraq'],
      focus: ['Use one example from India and one from West Africa.', 'Say what the resistance won and what it did not win.', 'Name one change and one continuity, each with evidence.', 'Give a reason for your judgment. Using the word "although" can help.']
    }
  ];


  // ── Module 07, Evidence Lab ───────────────────────────────────────────────
  lesson.evidenceLab = {
    title: 'Evidence Lab: Build and Test a Claim',
    task: "Work this as an evidence pool, not a worksheet. Choose at least two cards that fit the claim you want to make: one that shows an empire holding or gaining land, and one that shows people pushing back. Name a specific detail in each, explain what you infer from it, and say whether the cards corroborate (support) or complicate one another. You do not have to use every card. End with one limitation of the evidence you used. Captions identify the object and where it came from. The conclusion is yours.",
    prompt: 'Make a claim about empires between the world wars: how they held or gained land, and how people answered. Use at least one card about an empire and one card about people pushing back, and quote or describe a detail from each. Say whether your cards corroborate or complicate one another. Then say what your cards cannot show. Remember who made each one, and what they wanted.'
  };

  lesson.images = [
    {
      title: 'India: One Thousand Men, 1931',
      label: 'Speech in Parliament · London, 2 December 1931 · quoted',
      // Curly quotation marks on purpose: the renderer does not escape alt text, so a straight one ends it.
      alt: 'Two passages from one speech. First: “The Indian Civil Service numbers at the present time not more than 1,000 men, partly Indian and partly Englishmen.” Second: “The ryot of to-day still believes that the white district officer is his one protection from oppression and injustice ...”',
      sourceText: [
        '"The Indian Civil Service numbers at the present time not more than 1,000 men, partly Indian and partly Englishmen."',
        '"The ryot of to-day still believes that the white district officer is his one protection from oppression and injustice ..."'
      ],
      caption: 'Two passages from a speech in the British House of Commons, 2 December 1931. The dots mark where the second one is cut: the speaker goes on to praise British justice. The speaker was a member of Parliament who had worked in the Indian Civil Service, the top officials of British India, for more than 30 years. A "ryot" was an Indian peasant farmer. India had about 350 million people in 1931. About three in four of them lived in the provinces these officials ran, and the rest lived in the states of Indian princes.',
      prompt: 'NOTICE the number in the first sentence. In the second sentence, who does the speaker say believes something, and what do they believe? INFER how so few officials could run provinces with so many people: who else must have been doing the work? The Salt March had been the year before. Would a salt marcher agree with the second sentence? Why might this speaker want Parliament to believe it?'
    },
    {
      title: 'Syria: A Crowd in Damascus, 1920',
      alt: 'A black-and-white photograph of a very large crowd in a park or street in Damascus. Many flags fly above the people in the middle distance. Women in dark veils stand and sit in the front rows. Trees and hills are behind them',
      url: '../assets/images/commons/le-mouvement-d-independance-en-syrie-a-damas-la-foule-manifeste-dans-l-913c41.jpg',
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Le_mouvement_d'ind%C3%A9pendance_en_Syrie%2C_%C3%A0_Damas_la_foule_manifeste_dans_les_rues_-_btv1b530514603.jpg",
      caption: 'Photograph sold to newspapers by the French press agency Rol, 1920. The agency\'s title, translated: "The independence movement in Syria: in Damascus the crowd demonstrates in the streets." The exact day is not certain. National Library of France. Public domain.',
      prompt: 'NOTICE the flags, and who is standing and sitting in the front rows. INFER what this crowd wanted, using the title and what happened in Damascus in July 1919. The agency was French, and it sold pictures to newspapers. Why does it matter that its title calls this an independence movement?'
    },
    {
      title: 'Manchukuo: The Emperor\'s Portrait',
      alt: 'A formal black-and-white portrait of a young man with round glasses, standing in a dark military uniform with large shoulder pieces, a sash, many medals and a sword. A tall feathered hat sits on a table beside him',
      url: '../assets/images/commons/image-0257bc.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:%E6%BA%A5%E4%BB%AA.jpg',
      caption: 'Portrait of Puyi in the uniform of the emperor of Manchukuo, about 1934 or 1935. He had been China\'s last emperor as a small boy. He became head of Manchukuo in 1932 and its emperor in 1934. The photographer is not recorded. Public domain.',
      prompt: 'NOTICE the uniform, the medals and the sword. INFER what this portrait was meant to make people believe about who ruled Manchukuo. What did you learn in the lesson about who made the decisions there? What can a portrait like this one not tell you?'
    },
    {
      title: 'Manchukuo: Two Answers to One Question, 1932',
      label: 'Proclamation, 1 March 1932, and League of Nations report, 1932 · quoted',
      alt: 'Two quotations. From the proclamation that announced Manchukuo: “by the will of the thirty million people.” From the report of the League of Nations commission: “the present regime cannot be considered to have been called into existence by a genuine and spontaneous independence movement.”',
      sourceText: [
        'The proclamation that announced Manchukuo said it was created "by the will of the thirty million people."',
        'The League\'s commission reported: "the present regime cannot be considered to have been called into existence by a genuine and spontaneous independence movement."'
      ],
      caption: 'Words from two documents. The proclamation, translated from Chinese, was issued on 1 March 1932. The commission led by Lord Lytton visited China, Japan and Manchuria in 1932, and the League published its report in October. A "regime" is a government. "Genuine and spontaneous" means real, and started by the people themselves.',
      prompt: 'NOTICE that both documents talk about what the people of Manchuria wanted. INFER why each writer needed an answer to that question. Which document gives you more reason to trust it, and why? What other evidence would you want from the people who lived there?'
    },
    {
      title: 'India: Gandhi Explains Why Salt, 1930',
      label: 'Letter to the Viceroy of India · 2 March 1930 · quoted',
      alt: 'A quotation: “I regard this tax to be the most iniquitous of all from the poor man\'s standpoint. As the independence movement is essentially for the poorest in the land, the beginning will be made with this evil.”',
      sourceText: [
        '"I regard this tax to be the most iniquitous of all from the poor man\'s standpoint."',
        '"As the independence movement is essentially for the poorest in the land, the beginning will be made with this evil."'
      ],
      caption: 'Mohandas Gandhi, letter to Lord Irwin, the Viceroy (the top British official in India), 2 March 1930, ten days before the Salt March began. "Iniquitous" means very unfair. "This evil" is the tax on salt.',
      prompt: 'NOTICE who Gandhi says the independence movement is for. INFER why a tax on salt was a good choice for a protest that needed millions of people. He sent this letter to the man he was about to disobey. Why would he warn the viceroy first?'
    },
    {
      title: 'West Africa: Lamine Senghor Speaks, 1927',
      alt: 'A black-and-white photograph of a man in a dark suit and tie, seen from the side, leaning forward as if speaking. One hand is a raised fist',
      url: '../assets/images/commons/lamine-senghor-a5855c.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lamine_Senghor.jpg',
      caption: 'Lamine Senghor, a veteran from Senegal, at the congress against colonial rule in Brussels, Belgium, February 1927. The photograph was printed in the congress\'s own book in Berlin in 1927. He told the congress: "It is a lie that slavery has been abolished. It has only been modernized." The photographer is not recorded. Public domain.',
      prompt: 'NOTICE his hand and the way he leans. INFER why the people who ran the congress chose this picture for their book. Then read his words. Use what you know about forced labor in French West Africa: what do you think he meant by "modernized"?'
    }
  ];

})();
