// lesson-8-4-renderer-config.js
// Topic 8.4, Spread of Communism After 1900
// Rebuilt 2026-12-31 from docs/TOPIC-8-4-STORY-DRAFT.md. The deck models skill 2.C on the
// magazine page of 1958 and the Skill Builder practices it on a stranger on a train, so
// Checkpoint 2 can ask for it. The class builds the famine chain aloud and nobody writes it
// down, because it is part of Checkpoint 1. No surface writes a finished checkpoint answer.
// RUNTIME-AUTHORITATIVE: all College Board CED text below is verbatim from the
// AP World History: Modern CED and must not be paraphrased or truncated.
(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  lesson.collegeBoardKeyConcepts = [
    {
      "code": "Unit 8: Learning Objective D",
      "theme": "Learning Objective",
      "text": "Explain the causes and consequences of China's adoption of communism.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2.I.i",
      "theme": "Economic Systems",
      "text": "As a result of internal tension and Japanese aggression, Chinese communists seized power. These changes in China eventually led to communist revolution.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.3.I.A.ii",
      "theme": "Economic Systems",
      "text": "In communist China, the government controlled the national economy through the Great Leap Forward, often implementing repressive policies, with negative repercussions for the population.",
      "illustrativeExamples": []
    },
    {
      "code": "Unit 8: Learning Objective E",
      "theme": "Learning Objective",
      "text": "Explain the causes and effects of movements to redistribute economic resources.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2.II.D.i",
      "theme": "Social Interactions and Organization",
      "text": "Movements to redistribute land and resources developed within states in Africa, Asia, and Latin America, sometimes advocating communism or socialism.",
      "illustrativeExamples": [
        "Communist Revolution for Vietnamese independence",
        "Mengistu Haile Mariam in Ethiopia",
        "Land reform in Kerala and other states within India",
        "White Revolution in Iran"
      ]
    }
  ];

  lesson.first10 = {
    ...lesson.first10,
    title: 'First & 10: Who Gets the Land?',
    embedUrl: 'first-and-10-topic-8-4-spread-of-communism-capture.html?v=response-id-fix-v1',
    note: 'Read the First & 10, answer the three questions and rate your confidence, then return to the 8.4 lesson path.'
  };

  lesson.classPresentation = {
    title: 'Class Slides: Who Gets the Land?',
    desc: 'In 1958 a Chinese magazine told the world about a rice harvest that could not be real. Follow one field from a landlord to a family to a commune, find out how false numbers could help to cause a famine, and see five other places ask who should have the land.',
    url: 'presentation-topic-8-4-student.html'
  };

  lesson.map = {
    ...lesson.map,
    key: [
      { label: 'Shared out by communists, or by soldiers who became communists', detail: 'Purple. China, Vietnam (in the north), Ethiopia, and the state of Kerala in India.' },
      { label: 'Shared out by a king or an elected president', detail: 'Green. Iran, under the shah. Guatemala, under Jacobo Árbenz.' },
      { label: 'Places in the China story', detail: 'Beijing, where the People\'s Republic was announced in 1949. Macheng, the county in the false harvest report of 1958.' }
    ]
  };

  const COMMONS = '../assets/images/commons/';
  lesson.stableImages = {
    map: lesson.map.url,
    first10: '../assets/images/commons/people-s-daily-13-aug-1958-b450d2.jpg',
    contentDelivery: COMMONS + 'mao-proclaiming-establishment-of-prc-ef8422.jpg',
    beSurreal: '../assets/images/commons/eradicate-pests-and-diseases-and-build-happiness-for-ten-thousand-gene-ad345e.jpg',
    skill: '../assets/images/commons/long-march-ca4391.jpg',
    checkpoint1: '../assets/images/commons/backyard-furnace4-caf300.jpg',
    evidence: COMMONS + 'brave-the-wind-and-the-waves-e1cc19.jpg',
    source: '../assets/images/module-art/unit-8/topic-8-4/source.svg',
    beInTheRoom: '../assets/images/commons/xinyang-working-at-night-84defd.jpg',
    checkpoint2: '../assets/images/commons/reforma-agraria-1952-f59eda.jpg'
  };

  lesson.beInTheRoom = {
    url: '../beintheroom/unit-8/harvest-report.html',
    desc: 'A county office in central China, autumn 1959. The harvest is small and the number everyone reported is huge. What do you send up?'
  };

  lesson.beSurreal = {
    title: 'BeSurreal: The War on Sparrows',
    image: {
      url: '../assets/images/topics/8-4/war-on-sparrows-beijing-1958.jpg',
      alt: 'A historical reconstruction, AI-generated: in a lane of old brick houses in Beijing, people of all ages bang pots, pans and basins, an old woman on a ladder waves a long pole with a cloth on the end, and small brown birds fly overhead'
    },
    desc: 'In 1958 a whole country picked up pots and pans and went to war with a small brown bird.',
    intro: 'China, 1958. The government names four pests: rats, flies, mosquitoes and sparrows.',
    detail: 'Sparrows eat grain. So the order goes out to get rid of them.',
    text: 'In 1958 the Chinese government named four pests that everybody had to help destroy: rats, flies, mosquitoes and sparrows. Sparrows were on the list because they eat grain. People tore down nests. They banged pots, pans and drums so that the birds could not land, until many dropped from the sky, worn out. Some sparrows found a safe place on the grounds of the Polish embassy in Beijing, and the Poles would not let the sparrow hunters in. So people stood outside and drummed. By one account it went on for two days, and the embassy staff had to clear away the dead birds with shovels. But sparrows also eat insects. Scientists had warned about this. With so many of the birds gone, the insects that eat crops had one enemy fewer. In 1960 the government took sparrows off the list and put bedbugs in their place. Later, China brought in sparrows from the Soviet Union.',
    prompt: 'The people who gave the order wanted more grain. In two or three sentences, explain how the war on sparrows could have done the opposite. Scientists did warn the government. Why might a warning not have worked in 1958?'
  };

  lesson.skillBuilder = {
    label: 'Sourcing practice',
    title: 'What Is the Stranger on the Train Good For?',
    intro: 'Every source is good evidence for some things and weak evidence for others. In class you tried this with a page from a Chinese magazine. Now try it with a young man on a train.',
    steps: [
      { label: 'The situation', text: 'China, 1936. The Nationalist government is hunting the Communists, whom many people call "the Reds." Newspapers may not say anything good about them. Edgar Snow, an American reporter, is on a train, on his way to visit the Communists in secret. He talks with a young man who has been away from his home province for seven years. An old man sits nearby.' },
      { label: 'The source', text: 'Snow asks if people fear the Reds. "Well, that depends," the young man says. "The rich men fear them, and the landlords, and the officials and tax-collectors, yes. But the peasants do not fear them. Sometimes they welcome them." Snow writes that the young man "glanced apprehensively at the old man, who sat listening intently, and yet seeming not to listen." Then the young man went on: "the peasants are too ignorant to understand that the Reds only want to use them. They think the Reds really mean what they say."' },
      { label: 'Word help', text: '"Peasants" are farmers in the countryside. Some were poorer than others. "Apprehensively" means in a worried way. "Intently" means with great attention. "Ignorant" means without knowledge.' },
      { label: 'Point of view and audience', text: 'Who is speaking, and to whom? Who else can hear? Look at what the young man says before he glances at the old man, and after.' },
      { label: 'Limits', text: 'How does he know? He has been away for seven years. He says that his father wrote to him: in one area the Reds had ended very high interest on loans and shared out land. Does Snow\'s account of the letter tell us how the farmers felt? And who wrote the conversation down, in a book for readers in Britain and America?' }
    ],
    prompt: 'In three or four sentences, say one thing this source is good evidence for, and one thing it cannot prove. For each, give a reason that comes from the speaker, the listeners or the situation. Finish with: "To be sure, I would also want to see ..."'
  };

  lesson.checkpoints = [
    {
      title: 'Checkpoint 1: How They Won, and What Came After',
      subtitle: 'Checks Learning Targets 1 and 2, and Success Criteria 1 and 2.',
      cardDesc: 'Why the Communists took power in China, and how decisions helped to cause a famine.',
      learningTargets: [lesson.learningTargets[0].target, lesson.learningTargets[1].target],
      successCriteria: [lesson.successCriteria[0].criteria, lesson.successCriteria[1].criteria],
      prompt: 'Write two short paragraphs. (1) Explain how trouble inside China AND Japan\'s invasion helped the Communists take power by 1949. Give a specific detail for each cause, and say what each one did. (2) Explain how the government\'s decisions during the Great Leap Forward helped to cause a famine. Give at least two links in the chain, and show how the first led to the second.',
      responseType: 'Checkpoint 1',
      skill: 'Causation',
      terms: ['tenant', 'landlord', 'Nationalists', 'Communists', 'Mao Zedong', 'Japan', 'Manchuria', 'civil war', 'land redistribution', "People's Republic of China", "people's commune", 'Great Leap Forward', 'harvest', 'famine', 'Peng Dehuai'],
      focus: ['In part 1, do not stop at a list of causes. Say what each cause did to the Nationalists or to the Communists.', 'In part 2, "because of the Great Leap" is not yet an explanation. What was decided? What happened next?', 'A chain needs links that touch. Check that each step leads to the one after it.']
    },
    {
      title: 'Checkpoint 2: Two Places, and One Source',
      subtitle: 'Checks Learning Target 3 (you choose two of the five places) and Success Criteria 3 and 4.',
      cardDesc: 'Why people outside China fought over land, what came of it, and what one source can and cannot tell you.',
      learningTargets: [lesson.learningTargets[2].target],
      successCriteria: [lesson.successCriteria[2].criteria, lesson.successCriteria[3].criteria],
      prompt: 'Write two paragraphs. (1) Choose TWO places: Vietnam, Ethiopia, Kerala, Iran or Guatemala. For each one, explain a cause of the movement to share out land and an effect it had on people. At least one of your two must be Kerala, Iran or Guatemala. (2) Choose ONE source from today\'s lesson, but not a report about the Macheng field (Peking Review or People\'s Daily), because the class judged that one together. Say who made it and for whom. If the page does not tell you, say so. Then explain how that limits what we can use it for.',
      responseType: 'Checkpoint 2',
      skill: 'Causation',
      terms: ['land redistribution', 'tenant', 'landlord', 'Vietnam', 'Ho Chi Minh', 'Ethiopia', 'Mengistu Haile Mariam', 'Kerala', 'Iran', 'the shah', 'White Revolution', 'Guatemala', 'Jacobo Árbenz', 'purpose', 'audience', 'limit', 'because'],
      focus: ['In paragraph 1, a cause answers "why did this happen here?" An effect answers "what changed, and for whom?"', 'Effects can point in two directions. Did somebody gain? Was somebody left out?', 'In paragraph 2, a source with limits is not useless. What is it still good for?']
    }
  ];

  // ── Module 07, Evidence Lab ───────────────────────────────────────────────
  // Every card is a real photograph or object, or a source in its own words. No AI
  // picture and no drawing.
  lesson.evidenceLab = {
    title: 'Evidence Lab: Build and Test a Claim',
    task: 'Work this as an evidence pool, not a worksheet. Choose at least two cards that fit the claim you want to make: one about China, and one about another place. Name a specific detail in each, explain what you infer from it, and say whether the cards corroborate (support) or complicate one another. You do not have to use every card. End with one limitation of the evidence you used. Captions identify the source and where it came from. The conclusion is yours.',
    prompt: 'Make a claim about what governments promised when they changed who controlled the land, or about what sources like these can and cannot prove. Use at least one card about China and one about another place, and describe or quote a detail from each. Say whether your cards corroborate or complicate one another. Then say what your cards cannot show. Remember who made each one, and why.'
  };

  lesson.images = [
    {
      title: "The Front Page, 13 August 1958",
      label: "Newspaper · People's Daily, Beijing",
      alt: "The front page of a Chinese newspaper. The largest headline is one line of red characters in the middle of the page. There are black headlines above and below it, columns of small print, and a small photograph of people on the right.",
      url: "../assets/images/commons/people-s-daily-13-aug-1958-b450d2.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:People%27s_daily_13_Aug_1958_.jpg",
      caption: "People's Daily, the newspaper of the Communist Party of China. The red headline says that early rice gave more than 36,900 jin from one mu. The black line above it calls this, in Macheng County, the best field under heaven. A jin is about a pound. A mu is about a sixth of an acre. Public domain in China.",
      prompt: "NOTICE the size and the color of the number, and where it is on the page. Everything else is in black. INFER whom the newspaper wanted to impress, inside China. What is this page good evidence for? What would you never use it to prove?"
    },
    {
      title: "A Commune Kitchen, 1958",
      label: "Photograph · China",
      alt: "A black-and-white photograph of about ten people in caps and work clothes eating around one table. The table is crowded with bowls of food and piles of buns. Two lines of large Chinese characters are on the wall above them.",
      url: "../assets/images/commons/people-s-commune-canteen-506cae.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:People%27s_commune_canteen.jpg",
      caption: "The writing on the wall says that eating costs nothing, and tells people to work hard to produce. The photographer is not recorded. Public domain in China.",
      prompt: "NOTICE how much food is on the table and what the wall says. INFER what a farmer in another village might feel on seeing this picture. The photograph is from 1958. Use what you know from the lesson: what does it not tell you about 1959 and 1960?"
    },
    {
      title: "Riding the Waves, 1958",
      label: "Poster · China",
      alt: "A bright color poster. A smiling worker with a long steel rod leads a crowd across a stormy sea. Behind him come a red tractor pulling a cart of grain, a woman on a flowered cloth, children, and a man in the sky riding a rocket.",
      url: "../assets/images/commons/brave-the-wind-and-the-waves-e1cc19.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Brave_the_wind_and_the_waves.jpg",
      caption: "A Great Leap Forward poster by a group of nine artists. The title means, roughly, \"Brave the wind and the waves, everyone has great abilities.\" Public domain.",
      prompt: "NOTICE who is on the waves and what each person has brought. Who is in front? INFER what the poster says will carry China forward. Then look for what is missing. Is anyone tired, hungry or in doubt? Why not?"
    },
    {
      title: "A Land Reform Meeting, about 1954",
      label: "Photograph · northern Vietnam",
      alt: "A black-and-white photograph of an outdoor meeting under trees. Officials sit behind a table covered with a banner. Above them are a portrait and more banners in Vietnamese. Two people stand in front of the table. One has their back to the camera. The other, who looks young, faces that person and stands in a shallow hole in the ground. A crowd watches from the sides.",
      url: "../assets/images/commons/denunciation-session-north-vietnam-5f325a.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Denunciation_session,_North_Vietnam.jpg",
      caption: "At meetings like this one, farmers accused landlords in public. The top banner says \"Long live the Vietnam Workers' Party,\" the name of the communist party then. The line under the portrait says \"Long live President Ho,\" meaning Ho Chi Minh. The photographer is not recorded. Public domain in Vietnam.",
      prompt: "NOTICE where the officials are, where the two people are standing, and what hangs above everyone. INFER why the party held the meeting outdoors, in front of the village, instead of deciding in an office. What can the picture not tell you about the two people in front of the table?"
    },
    {
      title: "Land and Freedom, 1952",
      label: "Poster · Government of Guatemala",
      alt: "A poster in dark blue and white. A farmer seen from the side walks up a bare hill with a hoe on his shoulder, under white clouds. A large bird flies above him. The words are TIERRA Y LIBERTAD at the top and CON LA REFORMA AGRARIA at the bottom.",
      url: "../assets/images/commons/reforma-agraria-1952-f59eda.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Reforma_agraria_1952.jpg",
      caption: "A poster made by the government of President Jacobo Árbenz. The Spanish words mean \"Land and freedom with the agrarian reform.\" \"Agrarian reform\" is another name for changing who owns farmland. Public domain.",
      prompt: "NOTICE what the farmer carries, how he stands, and the words at the top. NOTICE also how many people are in the picture. INFER why the government joined \"land\" to \"freedom.\" Which card from China would you put beside this one, and what is different?"
    },
    {
      title: "Two Land Laws, 1952 and 1975",
      label: "Laws · quoted",
      sourceText: [
        "Guatemala, 1952: the law \"intends to eliminate the feudal property structure in the countryside\" and to develop \"capitalist methods of production in agriculture and to prepare the way for the industrialization of Guatemala.\"",
        "Ethiopia, 1975: \"... all rural lands shall be the collective property of the Ethiopian people. No person or business organization or any other organization shall hold rural land in private ownership.\""
      ],
      caption: "From Article 1 of Decree 900 (translated from Spanish) and Article 3 of Proclamation No. 31. \"Feudal\" here means an old system in which a few lords own the land and other people must work it. \"Capitalist\" means run by private owners for profit. \"Industrialization\" means building up factories. \"Collective\" means belonging to everyone together. \"Rural\" means in the countryside.",
      prompt: "NOTICE the goal that Guatemala's law names, and who will own the land under Ethiopia's law. Which word in the first law would surprise somebody who thinks that every land reform was communist? INFER what each government thought was wrong with the old system. What can a law not tell you about what happened next in the villages?",
      alt: "Two quotations. Guatemala, 1952: the law “intends to eliminate the feudal property structure in the countryside” and to develop “capitalist methods of production in agriculture and to prepare the way for the industrialization of Guatemala.” Ethiopia, 1975: “... all rural lands shall be the collective property of the Ethiopian people. No person or business organization or any other organization shall hold rural land in private ownership.”"
    }
  ];

})();
