// lesson-8-5-renderer-config.js
// Topic 8.5, Decolonization After 1900
// Rebuilt 2026-12-31 from docs/TOPIC-8-5-STORY-DRAFT.md. The deck models skill 5.B on two
// events in the Gold Coast and the Skill Builder practices it on three in the French empire.
// Checkpoint 2 asks for the CED's reasoning process, comparison, on a pair that the student
// chooses. No surface writes a finished checkpoint answer.
// RUNTIME-AUTHORITATIVE: all College Board CED text below is verbatim from the
// AP World History: Modern CED and must not be paraphrased or truncated.
(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  lesson.collegeBoardKeyConcepts = [
    {
      "code": "Unit 8: Learning Objective F",
      "theme": "Learning Objective",
      "text": "Compare the processes by which various peoples pursued independence after 1900.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2.II.A",
      "theme": "Governance",
      "text": "Nationalist leaders and parties in Asia and Africa sought varying degrees of autonomy within or independence from imperial rule.",
      "illustrativeExamples": [
        "Indian National Congress",
        "Ho Chi Minh in French Indochina (Vietnam)",
        "Kwame Nkrumah in British Gold Coast (Ghana)",
        "Gamal Abdel Nasser in Egypt"
      ]
    },
    {
      "code": "KC-6.2.I.C",
      "theme": "Governance",
      "text": "After the end of World War II, some colonies negotiated their independence, while others achieved independence through armed struggle.",
      "illustrativeExamples": [
        "India from the British Empire",
        "The Gold Coast from the British Empire",
        "French West Africa",
        "Algeria from the French empire",
        "Angola from the Portuguese empire",
        "Vietnam from the French empire"
      ]
    },
    {
      "code": "KC-6.2.II.B",
      "theme": "Governance",
      "text": "Regional, religious, and ethnic movements challenged colonial rule and inherited imperial boundaries. Some of these movements advocated for autonomy.",
      "illustrativeExamples": [
        "Muslim League in British India",
        "Québécois separatist movement in Canada",
        "Biafra secessionist movement in Nigeria"
      ]
    }
  ];

  lesson.first10 = {
    ...lesson.first10,
    title: 'First & 10: Who Gets Asked?',
    embedUrl: 'first-and-10-topic-8-5-decolonization-capture.html?v=response-id-fix-v1',
    note: 'Read the First & 10, answer the three questions and rate your confidence, then return to the 8.5 lesson path.'
  };

  lesson.classPresentation = {
    title: 'Class Slides: Who Gets Asked?',
    desc: 'On one Sunday in 1958 a French colony voted itself free while France fought a war to keep another. Follow a slip of paper through the end of empire: who asked, what the empire answered, and who wanted a different border.',
    url: 'presentation-topic-8-5-student.html'
  };

  lesson.map = {
    ...lesson.map,
    key: [
      { label: 'Left the empire by talks', detail: 'Gold. India and Pakistan, the Gold Coast (Ghana), and the eight colonies of French West Africa.' },
      { label: 'Left the empire after a war', detail: 'Purple. Vietnam, Algeria and Angola.' },
      { label: 'Movements that wanted something else', detail: 'Dots. Lahore (the Muslim League), Biafra in Nigeria, and Québec in Canada.' }
    ]
  };

  const COMMONS = '../assets/images/commons/';
  lesson.stableImages = {
    map: lesson.map.url,
    first10: COMMONS + 'ahmed-sekou-toure-na-obisku-v-ljubljani-1961-3-56315a.jpg',
    contentDelivery: COMMONS + 'lord-mountbatten-swears-in-jawaharlal-nehru-as-the-first-prime-ministe-2938fb.jpg',
    beSurreal: COMMONS + 'revolucao-dos-cravos-89ca50.jpg',
    skill: COMMONS + '1954-geneva-conference-b58d28.jpg',
    checkpoint1: COMMONS + 'kwamenkrumahonghanianindependenceday6march1957postagestamp-4271b8.jpg',
    evidence: COMMONS + '1958-09-28-bulletin-referendum-fc13d9.jpg',
    source: '../assets/images/module-art/unit-8/topic-8-5/source.svg',
    beInTheRoom: '../assets/images/module-art/unit-8/topic-8-5/beintheroom.svg',
    checkpoint2: COMMONS + 'semaine-des-barricades-alger-1960-haute-qualite-1f5664.jpg'
  };

  lesson.beInTheRoom = {
    url: '../beintheroom/unit-8/yes-or-no-senegal.html',
    desc: 'A party meeting in Senegal, September 1958. The vote is in eight days. Your leaders have come out for Yes, which means "not yet." Do you hold to that, or tell people to take independence now?'
  };

  lesson.beSurreal = {
    "title": "BeSurreal: The Losing Song That Started a Revolution",
    "image": {
      "url": "../assets/images/topics/8-5/radio-studio-lisbon-1974.jpg",
      "alt": "A historical reconstruction, AI-generated: in a small radio studio at night, a young presenter in a brown jacket lowers the needle onto a record. The clock on the wall shows five minutes to eleven"
    },
    "desc": "In April 1974 a pop song finished in last place in a TV contest. Eighteen days later it helped to end an empire.",
    "intro": "Europe, 6 April 1974. Seventeen countries send a singer to the Eurovision Song Contest.",
    "detail": "Portugal's song gets three points and ties for last place. Then somebody finds another use for it.",
    "text": "On 6 April 1974 the Portuguese singer Paulo de Carvalho sang a sad love song, \"E depois do adeus\" (\"And After the Goodbye\"), at the Eurovision Song Contest. It got three points and tied for last place. The winner was a Swedish group called ABBA. Portugal was a dictatorship then, and it had been fighting in Angola for thirteen years, and in two other African colonies as well. A group of young army officers had decided to end both the dictatorship and the wars. They needed a secret signal that no policeman would notice. So at 10:55 on the night of 24 April a radio station in Lisbon played the losing song. For the officers it was the first signal. After midnight another station played a second song, \"Grândola, Vila Morena.\" It told them that the plan was going ahead. By the next evening the dictatorship was over. People climbed onto the tanks and put red carnations into the soldiers' guns. About a year and a half later Angola was independent.",
    "prompt": "Why could a pop song that everybody knew carry a secret message? Then make the larger connection. In two or three sentences, explain how a change of government in Lisbon could help to end a war in Angola, about 3,600 miles away."
  };

  lesson.skillBuilder = {
    "label": "Making connections practice",
    "title": "Three Dates, One Empire",
    "intro": "Two things that happened near each other are not yet connected. You have to say how. In class you saw a connection made between a shooting and an election in the Gold Coast. Now try it with three events in the French empire.",
    "steps": [
      {
        "label": "Event 1",
        "text": "7 May 1954, Vietnam. After eight weeks Vietnamese forces capture the French base at Dien Bien Phu. In July France agrees to leave. Among the soldiers who had fought for France in Vietnam were men from its colonies in Africa, thousands of Algerians included."
      },
      {
        "label": "Event 2",
        "text": "1 November 1954, Algeria. The National Liberation Front begins its war for independence, less than six months after Dien Bien Phu. Another Algerian leader, Ferhat Abbas, later wrote that the battle was \"not only a military victory\" but \"a symbol\" for colonized peoples."
      },
      {
        "label": "Event 3",
        "text": "28 September 1958, West Africa. With the war in Algeria in its fourth year, France lets its West African colonies choose. One of them, Guinea, votes for independence and gets it four days later, with no war."
      },
      {
        "label": "Test the link",
        "text": "A link can be a cause, a lesson that somebody learned, or a contrast. For a cause or a lesson, say who saw the first event, and what they did or decided because of it. For a contrast, say what was alike, what was different, and why the difference matters. \"They were both in the French empire\" is a start, but it is not a \"how.\""
      },
      {
        "label": "Be fair to the evidence",
        "text": "\"After\" does not mean \"because of.\" The Algerians who began the war had been angry for years, about land, votes and killings in 1945. A battle in Asia can be one reason among several. Which words show that you know this? Try \"helped to,\" \"one reason\" or \"showed that.\""
      }
    ],
    "prompt": "Choose two of the three events. In three or four sentences, explain how one is connected to the other. Say what kind of link it is (a cause, a lesson or a contrast), show how it works, and use at least one date. Then add one sentence about something else that also mattered."
  };

  lesson.checkpoints = [
    {
      title: 'Checkpoint 1: What Did They Want?',
      subtitle: 'Checks Learning Targets 1 and 3, and Success Criteria 1 and 2.',
      cardDesc: 'What two leaders or parties asked for, and what one movement wanted instead.',
      learningTargets: [lesson.learningTargets[0].target, lesson.learningTargets[2].target],
      successCriteria: [lesson.successCriteria[0].criteria, lesson.successCriteria[1].criteria],
      prompt: 'Write two short paragraphs. (1) Choose TWO: the Indian National Congress, Ho Chi Minh, Kwame Nkrumah or Gamal Abdel Nasser. For each one, explain what they asked for and how far they wanted to go. Use the ladder from the reading: a share, autonomy, independence, or independence that is real. Give a specific detail for each. (2) Choose ONE movement: the Muslim League, Biafra or the Québécois. Explain what it wanted and why, and connect it to a border or a union that an empire had made.',
      responseType: 'Checkpoint 1',
      skill: 'Comparison',
      terms: ['nationalist', 'autonomy', 'independence', 'Indian National Congress', 'Ho Chi Minh', 'free state', 'Kwame Nkrumah', 'Self-Government Now', 'Gamal Abdel Nasser', 'Suez Canal', 'Muslim League', 'Pakistan', 'Biafra', 'Igbo', 'Québécois', 'border'],
      focus: ['In part 1, a name is not a demand. What exactly did they ask the empire for?', 'Some people changed what they asked for. If yours did, say when.', 'In part 2, do not stop at "they wanted their own country." What were they worried about? Who had drawn the border?']
    },
    {
      title: 'Checkpoint 2: Two Roads, Side by Side',
      subtitle: 'Checks Learning Target 2, and Success Criteria 3 and 4.',
      cardDesc: 'Compare one colony that left by talks with one that left by war, and explain the difference.',
      learningTargets: [lesson.learningTargets[1].target],
      successCriteria: [lesson.successCriteria[2].criteria, lesson.successCriteria[3].criteria],
      prompt: 'Choose ONE colony that left by talks (India, the Gold Coast, or one colony of French West Africa, such as Guinea or Senegal) and ONE that left by war (Vietnam, Algeria or Angola). Write two paragraphs. (1) Compare how the two peoples went about it. Explain one thing that was alike and one that was different, with a specific detail from each place. (2) Give a reason that helps to explain why they took different roads. Say how that reason worked in both places.',
      responseType: 'Checkpoint 2',
      skill: 'Comparison',
      terms: ['decolonization', 'negotiate', 'armed struggle', 'Indian National Congress', 'Gold Coast', 'Kwame Nkrumah', 'French West Africa', 'referendum', 'Ho Chi Minh', 'Dien Bien Phu', 'Algeria', 'National Liberation Front (FLN)', 'settlers', 'Angola', 'dictatorship', 'both', 'but', 'because'],
      focus: ['Two stories, one after the other, are not a comparison. Put the two places in the same sentence.', '"Both became independent" is true of every pair. Look at how people went about it: what they asked, what they did, and what the empire answered.', 'In paragraph 2, test your reason on the other colony. If settlers mattered in one place, what about the other?']
    }
  ];

  // ── Module 07, Evidence Lab ───────────────────────────────────────────────
  // Every card is a real photograph or object, or a source in its own words. No AI
  // picture and no drawing.
  lesson.evidenceLab = {
    title: 'Evidence Lab: Build and Test a Claim',
    task: 'Work this as an evidence pool, not a worksheet. Choose at least two cards from two different places that fit the claim you want to make. Name a specific detail in each, explain what you infer from it, and say whether the cards corroborate (support) or complicate one another. You do not have to use every card. End with one limitation of the evidence you used. Captions identify the source and where it came from. The conclusion is yours.',
    prompt: 'Make a claim about how people asked for independence, how governments answered, or who was left out of the question. Use at least two cards from two different places, and describe or quote a detail from each. Say whether your cards corroborate or complicate one another. Then say what your cards cannot show. Remember who made each one, and why.'
  };

  lesson.images = [
    {
      "title": "A Yes Slip, 28 September 1958",
      "label": "Ballot · French Republic",
      "alt": "A small cream-colored printed slip. Under the words République Française and Referendum du 28 Septembre 1958, one question is printed three times: in French, in Arabic letters, and in another language in Latin letters. At the bottom are the words IH, OUI and an Arabic word.",
      "url": "../assets/images/commons/1958-09-28-bulletin-referendum-fc13d9.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:1958-09-28-Bulletin_Referendum.jpg",
      "caption": "The French line asks, \"Do you approve the Constitution that is proposed to you by the Government of the Republic?\" The other lines ask the same thing in Arabic and in a Berber language, which suggests that the slip was printed for Algeria. All three words at the bottom mean \"Yes.\" Collection of Cld.mtrr, CC BY-SA 4.0.",
      "prompt": "NOTICE the three languages, and whose name stands at the top. NOTICE also what the question is about. Do you see the word \"independence\"? INFER what a voter in Algeria could change with this slip, and what they could not. How is that different from what a voter in Guinea could do on the same day?"
    },
    {
      "title": "A Telegram to the President, 1946",
      "label": "Telegram · Hanoi to Washington",
      "alt": "A typed page with a Vietnamese government heading. It is dated Hanoi, February 28, 1946, addressed to the President of the United States, and signed Ho Chi Minh in blue ink. A stamp says it was received on March 11. The typed message says: On behalf of Vietnam government and people I beg to inform you that in course of conversations between Vietnam government and French representatives the latter require the secession of Cochinchina and the return of French troops in Hanoi. Stop. Meanwhile French population and troops are making active preparations for a coup de main in Hanoi and for military aggression. Stop. I therefore most earnestly appeal to you personally and to the American people to interfere urgently in support of our independence and help making the negotiations more in keeping with the principles of the Atlantic and San Francisco charters.",
      "url": "../assets/images/topics/8-5/ho-chi-minh-telegram-truman-1946.jpg",
      "sourceUrl": "https://www.archives.gov/files/historical-docs/doc-content/images/ho-chi-minh-telegram-truman.pdf",
      "caption": "Ho Chi Minh to President Harry Truman. In a telegram \"stop\" marks the end of a sentence. \"Cochinchina\" is the south of Vietnam, and \"secession\" means breaking away. A \"coup de main\" is a surprise attack. \"Interfere\" here means \"step in.\" The Atlantic Charter and the San Francisco Charter (the charter of the United Nations) spoke of the right of peoples to govern themselves. United States National Archives, public domain. The archives say that Truman did not reply.",
      "prompt": "NOTICE what Ho Chi Minh says France is demanding, and the two charters that he names at the end. INFER why he reminds this reader of those papers. Would you put him, on this day, on the road of talks or the road of war? What in the telegram makes you say so?"
    },
    {
      "title": "A Stamp for a New Country, 1957",
      "label": "Postage stamp · Ghana",
      "alt": "A blue postage stamp. On the left is a map of Africa with one small dark country marked Ghana. A large bird flies across it. On the right is a portrait of a man in an oval. The words say Ghana Independence Commemoration 6th March 1957.",
      "url": "../assets/images/commons/kwamenkrumahonghanianindependenceday6march1957postagestamp-4271b8.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:KwameNkrumahOnGhanianIndependenceDay6March1957PostageStamp.JPG",
      "caption": "One of the stamps that Ghana put out for its independence. The portrait is Kwame Nkrumah. Stamp catalogs call the bird a palm-nut vulture. One historian says that the artist, Kofi Antubam, drew an eagle. The price, 1/3, is one shilling and three pence. Not everyone in the Gold Coast wanted one strong government. In 1954 a movement in the Asante region, in the center of the country, asked for strong powers for each region. Photograph by Paasikivi, CC BY-SA 4.0.",
      "prompt": "NOTICE what is on the map and what has been left off it. Why might a new country put one leader's face beside it? INFER what the new government wanted people to feel about their country, and about the rest of Africa. A stamp is made by a government. Who inside the Gold Coast might have chosen a different picture?"
    },
    {
      "title": "Dropped From an Airplane",
      "label": "Leaflet · Portuguese army, Mozambique",
      "alt": "A rough black-and-white drawing on a leaflet. A very thin woman stands with a baby on her back, and a very thin man sits on the ground in tall grass. Large hand-drawn words say A FRELIMO MENTIU! above and VOCÊS SOFREM below.",
      "url": "../assets/images/commons/propagandalancadadeaviao-cfa094.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Propagandalan%C3%A7adadeavi%C3%A3o....jpg",
      "caption": "The words mean \"FRELIMO lied! You suffer.\" FRELIMO was the movement fighting Portugal in Mozambique, another Portuguese colony, during the same years as the war in Angola. The army dropped leaflets like this from the air. The date is not recorded. Kept by Joaquim Coelho, who shared it for free use.",
      "prompt": "NOTICE how the people look and whom the words blame. NOTICE also what the leaflet does not mention. INFER whom the Portuguese army wanted to reach, and what it hoped they would do. What is this leaflet good evidence for? What would you never use it to prove?"
    },
    {
      "title": "The Last Week of Biafra",
      "label": "Newspaper · New Nigerian, 12 January 1970",
      "alt": "The yellowed front page of a newspaper called New Nigerian. The biggest headline says Owerri Is Now Captured. Under it is Ojukwu Flees His Enclave. There are photographs of four officers in uniform.",
      "url": "../assets/images/commons/asc-leiden-rietveld-collection-nigeria-1970-1973-01-093-new-nigerian-n-8199c2.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:ASC_Leiden_-_Rietveld_Collection_-_Nigeria_1970_-_1973_-_01_-_093_New_Nigerian_newspaper_page_7_January_1970._End_of_the_Nigerian_civil_war_with_Biafra.jpg",
      "caption": "The New Nigerian had been started in 1966 by the government of northern Nigeria, on the other side of the war. Owerri was the last large town that Biafra held. Ojukwu was Biafra's leader. An \"enclave\" is a small area surrounded by others. The box at the upper left speaks of \"the rebel regime.\" This page is dated 12 January 1970. That same afternoon Biafra's radio told its soldiers to stop fighting. Aart Rietveld, African Studies Centre Leiden, CC BY-SA 4.0.",
      "prompt": "NOTICE the words this page uses for Biafra and its leader. Whose photographs are on it? INFER what a newspaper in Biafra might have called the same people. Is there anything in the large print about the hungry? What does that tell you about the page?"
    },
    {
      "title": "Two Statements About Borders",
      "label": "Resolutions · quoted",
      "sourceText": [
        "Muslim League, Lahore, 1940: areas with a Muslim majority \"should be grouped to constitute 'independent states' in which the constituent units shall be autonomous and sovereign.\"",
        "Organization of African Unity, Cairo, 1964: \"... all Member States pledge themselves to respect the borders existing on their achievement of national independence.\""
      ],
      "caption": "\"Constitute\" means form. \"Constituent units\" are the parts that make up the whole. \"Autonomous\" means ruling yourself. \"Sovereign\" means having the final say. A \"pledge\" is a promise. The Organization of African Unity was a group of African governments.",
      "prompt": "NOTICE who is speaking in each statement: a movement, or a group of governments. NOTICE also that the League wrote \"states,\" not \"state.\" INFER what each one was afraid of. How would the leaders of Biafra have answered the second statement?",
      "alt": "Two quotations about borders: the Muslim League in 1940 asking for independent states, and the Organization of African Unity in 1964 promising to respect existing borders."
    }
  ];

})();
