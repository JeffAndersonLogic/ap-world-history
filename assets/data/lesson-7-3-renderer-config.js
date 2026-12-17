// lesson-7-3-renderer-config.js
// Topic 7.3, Conducting World War I
// RUNTIME-AUTHORITATIVE: all College Board CED text below is verbatim from the
// AP World History: Modern CED and must not be paraphrased or truncated.
// NOTE: the thematic focus for this topic is TEC (Technology and Innovation),
// not GOV as in Topics 7.1–7.2.
(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  lesson.collegeBoardKeyConcepts = [
    {
      "code": "Unit 7: Learning Objective C",
      "theme": "Learning Objective",
      "text": "Explain how governments used a variety of methods to conduct war.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2.IV.A.i",
      "theme": "Governance",
      "text": "World War I was the first total war. Governments used a variety of strategies, including political propaganda, art, media, and intensified forms of nationalism, to mobilize populations (both in the home countries and the colonies) for the purpose of waging war.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.1.III.C.i",
      "theme": "Technology and Innovation",
      "text": "New military technology led to increased levels of wartime casualties.",
      "illustrativeExamples": []
    }
  ];

  lesson.first10 = {
    ...lesson.first10,
    title: 'First & 10: The First Total War',
    embedUrl: 'first-and-10-topic-7-3-conducting-wwi-capture.html?v=response-id-fix-v1',
    note: 'Read the First & 10, answer the three questions and rate your confidence, then return to the 7.3 lesson path.'
  };

  lesson.classPresentation = {
    title: 'Class Slides: The First Total War',
    desc: 'How do you fight a war no one can win quickly? New weapons froze the front and multiplied the dead, so governments put whole societies to work for the war, at home and in the colonies, with propaganda, art, media and fierce nationalism. Follow what changed, and what kept going.',
    url: 'presentation-topic-7-3-student.html'
  };

  lesson.map = {
    ...lesson.map,
    key: [
      { label: 'The fronts', detail: 'The Western Front froze into a line of trenches across Belgium and France by the end of 1914, and hardly moved until 1918. The Eastern Front, between Germany, Austria-Hungary and Russia, was far longer and moved much more.' },
      { label: 'People brought to France', detail: 'The three arrows: about a million Indian soldiers and non-combatants served overseas, many in France; about 134,000 soldiers from French West Africa fought in Europe; about 140,000 Chinese workers worked behind the lines in France. The arrows show where people came from, not the routes they traveled; most came by sea.' },
      { label: 'The war in Africa', detail: 'In East Africa, Britain fought to take Germany\'s colony from 1914 to 1918. With few roads, hundreds of thousands of African carriers moved its supplies on their heads, and tens of thousands of those in British service died.' },
      { label: 'Geographic takeaway', detail: 'The trenches were in Europe, but the people who fought and worked for the war came from around the world. That is the Key Concept\'s "both in the home countries and the colonies" on a map.' }
    ]
  };

  lesson.stableImages = {
    map: '../assets/images/instructional-maps/topic-7-3.svg',
    first10: '../assets/images/commons/cheshire-regiment-trench-somme-1916-a90b72.jpg',
    contentDelivery: '../assets/images/commons/british-mark-i-male-tank-somme-25-september-1916-81ff6c.jpg',
    beSurreal: '../assets/images/commons/kitchener-britons-1b6165.jpg',
    skill: '../assets/images/commons/indian-bicycle-troops-somme-1916-iwm-q-3983-e6155c.jpg',
    checkpoint1: '../assets/images/commons/british-mark-i-male-tank-somme-25-september-1916-81ff6c.jpg',
    evidence: '../assets/images/commons/indian-bicycle-troops-somme-1916-iwm-q-3983-e6155c.jpg',
    source: '../assets/images/commons/sargent-john-singer-ra-gassed-google-art-project-b9d67a.jpg',
    beInTheRoom: '../assets/images/commons/j-m-flagg-i-want-you-for-u-s-army-poster-1917-f105b7.jpg',
    checkpoint2: '../assets/images/commons/kitchener-britons-1b6165.jpg'
  };

  lesson.beInTheRoom = {
    url: '../beintheroom/unit-7/the-ministry-of-information.html',
    desc: 'Work in Britain\'s wartime propaganda office and decide how far posters, films, censorship and colonial recruiting can push a whole society to keep fighting without losing its trust.'
  };

  lesson.beSurreal = {
    title: 'BeSurreal: The Secret War of the Famous Authors',
    text: 'On 2 September 1914, a month into the war, Britain\'s government quietly invited about twenty-five of the country\'s best-known writers to a meeting at Wellington House in London. Among them were Arthur Conan Doyle, the creator of Sherlock Holmes, the novelist Thomas Hardy and H. G. Wells, who wrote The War of the Worlds. Most of them agreed to write for the war: pamphlets, articles and books, printed by ordinary publishers, so that readers would not know the government was behind them. The office was kept secret, and the public learned the whole story only years after the war.',
    prompt: 'Why might a pamphlet by a famous novelist persuade readers more than a poster signed by the government? What does Wellington House show about how a government at war worked on its own people\'s minds?'
  };

  lesson.skillBuilder = {
    label: 'Claims and evidence in sources practice',
    title: 'Identify the Evidence: Gandhi\'s Letter, April 1918',
    intro: 'A source that argues makes a claim and gives evidence for it. To identify the evidence, first find the claim: what does the writer want the reader to believe or do? Then find what the writer offers to prove it, and name where each piece comes from: something the writer saw, a number, an event, a document, another person. In class you did this with the Bryce Report. Now try it on a letter from a colony. In April 1918, after a war conference called by the Viceroy, Britain\'s ruler of India, Mohandas Gandhi wrote to the Viceroy about what India should give to the war.',
    steps: [
      { label: 'The source', text: '"I recognize that, in the hour of its danger, we must give ... ungrudging and unequivocal support to the Empire, of which we aspire, in the near future, to be partners in the same sense as the Dominions overseas. ... I have been coming into most intimate touch with the ryots [peasant farmers] ever since my return from South Africa to India, and I wish to assure you that the desire for Home Rule has widely penetrated them. ... We must perceive that, if we serve to save the Empire, we have in that very act secured Home Rule. Whilst, therefore, it is clear to me that we should give to the Empire every available man for its defence, I fear that I cannot say the same thing about financial assistance. My intimate intercourse with the ryots convinces me that India has already donated to the Imperial Exchequer [the government\'s treasury] beyond her capacity." (Mohandas Gandhi, letter to the Viceroy of India, April 1918)' },
      { label: 'Find the claim', text: 'Gandhi makes two claims: what India should give the empire, and what it should not give. Say each one in your own words.' },
      { label: 'Find the evidence', text: 'In class you saw his first claim, about soldiers. Now take the second one, about money. Find the sentence where Gandhi says what he knows or has seen that supports it, and name where that evidence comes from: something he saw himself, a number, an event, a document or another person.' },
      { label: 'Name it, do not judge it', text: 'You are identifying the evidence, not deciding whether Gandhi was right. Use his words, in quotation marks.' }
    ],
    prompt: 'Gandhi argues that Indians should give the empire "every available man" but no more money. Identify the evidence Gandhi uses to support his claim about money. Quote his words, and say where that evidence comes from.'
  };

  lesson.checkpoints = [
    {
      title: 'Checkpoint 1: New Weapons, More Dead',
      subtitle: 'Checks Learning Target 3 and Success Criteria 3.',
      cardDesc: 'Why defense was stronger than attack, and how new weapons raised casualties.',
      learningTargets: [lesson.learningTargets[2].target],
      successCriteria: [lesson.successCriteria[2].criteria],
      prompt: 'Explain how new military technology led to increased levels of wartime casualties in World War I. Explain why defense was stronger than attack on the Western Front, and use at least one more new weapon (gas, aircraft or submarines) to show how it added to the dead.',
      responseType: 'Checkpoint 1',
      terms: ['machine gun', 'artillery', 'barbed wire', 'railways', 'trench warfare', 'stalemate', 'attrition', 'poison gas', 'tank', 'aircraft', 'U-boat', 'casualties', 'Somme'],
      focus: ['Explain the mechanism: what the defender had, what the attacker had, and why attacks failed.', 'Name at least one more new weapon and what it did.', 'Use one number, such as the first day of the Somme or the war\'s total.']
    },
    {
      title: 'Checkpoint 2: The First Total War',
      subtitle: 'Checks Learning Targets 1 and 2 and Success Criteria 1 and 2.',
      cardDesc: 'Total war at home and in the colonies: what changed in the way war was fought, and what kept going.',
      learningTargets: [lesson.learningTargets[0].target, lesson.learningTargets[1].target],
      successCriteria: [lesson.successCriteria[0].criteria, lesson.successCriteria[1].criteria],
      prompt: 'Explain how World War I changed the way governments fought a war. Define total war, use at least two of the strategies the Key Concept names (propaganda, art, media, intensified nationalism) with a specific example of each, include the colonies as well as the home countries, and name one thing that kept going.',
      responseType: 'Checkpoint 2',
      skill: 'Continuity and Change',
      terms: ['total war', 'home front', 'conscription', 'munitions', 'rationing', 'censorship', 'propaganda', 'war art', 'nationalism', 'colonial troops', 'India', 'French West Africa', 'carriers'],
      focus: ['Define total war and give evidence that the government mobilized civilians, industry and itself.', 'Use two of the Key Concept\'s strategies, each with a specific example.', 'Include the colonies, and name one thing that kept going (empire, nationalism, soldiers on foot).']
    }
  ];


  // ── Module 07, Evidence Lab ───────────────────────────────────────────────
  lesson.evidenceLab = {
    title: 'Evidence Lab: Build and Test a Claim',
    task: "Work this as an evidence pool, not a worksheet. Choose at least two cards that genuinely fit the claim you want to make, name a specific detail in each, explain the inference you draw from that detail, and say whether your cards corroborate or complicate one another. Reject a card that does not fit rather than forcing it in, and state one limitation of the evidence you kept. Captions identify the object and its provenance. The conclusion is yours.",
    prompt: 'Make a claim about how World War I changed the way war was fought. Use one card about the battlefield and one about the home front or the colonies, and explain how they fit together. Then say what your cards cannot show.'
  };

  lesson.images = [
    {
      title: '"Britons: [Lord Kitchener] Wants You", 1914',
      alt: 'Under the word Britons, Lord Kitchener in uniform points straight out at the viewer, above the words Wants You, Join Your Country\'s Army! God Save the King',
      url: '../assets/images/commons/kitchener-britons-1b6165.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kitchener-Britons.jpg',
      caption: 'British recruiting poster, 1914, after Alfred Leete\'s cover for the magazine London Opinion. Made when Britain still relied on volunteers; conscription began in 1916. Public domain.',
      prompt: 'NOTICE where Kitchener\'s eyes and finger point, and what the words ask. INFER why a poster like this was made while Britain had no conscription. Which of the Key Concept\'s strategies does it show, and what can a poster not tell you about how many men joined?'
    },
    {
      title: 'A captured trench on the Somme, July 1916',
      alt: 'A narrow trench with log and plank walls; one soldier climbs the fire step with his rifle ready while others lie sleeping',
      url: '../assets/images/commons/cheshire-regiment-trench-somme-1916-a90b72.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cheshire_Regiment_trench_Somme_1916.jpg',
      caption: 'Men of A Company, 11th Battalion, the Cheshire Regiment, in a captured German trench at Ovillers-la-Boisselle on the Somme, July 1916; one keeps watch while others sleep. Photograph by John Warwick Brooke, an official British army photographer. Public domain.',
      prompt: 'NOTICE how deep the trench is, what it is built from, and what the men are doing. INFER what life in a frozen front was like. An official photographer took this with the army\'s permission: what might he have been allowed to show, and what not?'
    },
    {
      title: 'A British Mark I tank, September 1916',
      alt: 'A large British tank with tracks running around its whole body and a wire frame on its roof, on rough ground',
      url: '../assets/images/commons/british-mark-i-male-tank-somme-25-september-1916-81ff6c.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:British_Mark_I_male_tank_Somme_25_September_1916.jpg',
      caption: 'A British Mark I tank, named C-15, near Thiepval on the Somme, 25 September 1916, ten days after tanks first went into battle. The wire frame on its roof was meant to throw off grenades. Photograph by Ernest Brooks. Public domain.',
      prompt: 'NOTICE the tank\'s shape, its tracks and the wire frame on top. INFER what problem on the battlefield it was built to solve. How does it show new technology made to break the deadlock, and what can a photograph not tell you about whether it worked?'
    },
    {
      title: 'Indian cyclist troops on the Somme, July 1916',
      alt: 'Indian soldiers in turbans with bicycles at a crossroads',
      url: '../assets/images/commons/indian-bicycle-troops-somme-1916-iwm-q-3983-e6155c.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Indian_bicycle_troops_Somme_1916_IWM_Q_3983.jpg',
      caption: 'Indian cyclist troops at a crossroads on the Fricourt to Mametz road, Somme, July 1916. About a million Indian soldiers and non-combatants served overseas in the war. Photograph by John Warwick Brooke. Public domain.',
      prompt: 'NOTICE who is in the photograph and where they are. INFER what the British Empire needed from India. How does this card support the Key Concept\'s "both in the home countries and the colonies", and what can it not tell you about why these men joined?'
    },
    {
      title: 'Gassed, by John Singer Sargent, 1919',
      alt: 'A painting of a line of soldiers with bandaged eyes, each holding the shoulder of the man ahead, with wounded men lying on the ground',
      url: '../assets/images/commons/sargent-john-singer-ra-gassed-google-art-project-b9d67a.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sargent%2C_John_Singer_%28RA%29_-_Gassed_-_Google_Art_Project.jpg',
      caption: 'John Singer Sargent\'s painting Gassed, finished in 1919 for Britain\'s War Memorials Committee, from what he saw near Arras in August 1918. Official war art, painted after the events it shows. Imperial War Museum. Public domain.',
      prompt: 'NOTICE the bandaged eyes, the hands on shoulders and the men lying on the ground. INFER what this new weapon did. A government committee paid for this painting: why might it want a picture of its own wounded, and how is that different from a photograph?'
    },
    {
      title: 'The Bryce Report, May 1915',
      label: 'Government report · Britain, May 1915 · quoted',
      sourceText: [
        '"It is proved ... That there were in many parts of Belgium deliberate and systematically organised massacres of the civil population ..."',
        '"More than 1,200 depositions made by these witnesses have been submitted to and considered by the Committee."',
        '"The depositions were in all cases taken down in this country by gentlemen of legal knowledge and experience, though, of course, they had no authority to administer an oath."',
        '"... it was found necessary to give an absolute promise that names should not be disclosed. For this reason names have been omitted."',
        '"The Committee have also had before them a number of diaries taken from the German dead."'
      ],
      caption: 'Lines quoted from the Report of the Committee on Alleged German Outrages, written by a committee led by Viscount Bryce and published by Britain\'s government in May 1915. Historians later found that the German army killed about 6,500 Belgian and French civilians in 1914, and that some of the report\'s stories could not be confirmed.',
      prompt: 'NOTICE the claim in the first line and the evidence in the others. INFER why the report persuaded many readers in 1915, and why a careful reader would still want to check it. What does this card show about how governments used propaganda, and what can it not show by itself?'
    }
  ];

})();
