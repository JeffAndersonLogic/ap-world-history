// lesson-7-4-renderer-config.js
// Topic 7.4, Economy in the Interwar Period
// RUNTIME-AUTHORITATIVE: all College Board CED text below is verbatim from the
// AP World History: Modern CED and must not be paraphrased or truncated.
// NOTE: the thematic focus for this topic is ECN (Economic Systems), not TEC
// as in Topic 7.3. The illustrative-examples block (heading + three bullets)
// is verbatim CED text, attached to KC-6.3.I.B with the heading as the lead
// entry, matching the flat-array structure used across Unit 4–6 configs.
(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  lesson.collegeBoardKeyConcepts = [
    {
      "code": "Unit 7: Learning Objective D",
      "theme": "Learning Objective",
      "text": "Explain how different governments responded to economic crisis after 1900.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.3.I.B",
      "theme": "Economic Systems",
      "text": "Following World War I and the onset of the Great Depression, governments began to take a more active role in economic life.",
      "illustrativeExamples": [
        "The New Deal",
        "The fascist corporatist economy",
        "Governments with strong popular support in Brazil and Mexico"
      ]
    },
    {
      "code": "KC-6.3.I.A.i",
      "theme": "Economic Systems",
      "text": "In the Soviet Union, the government controlled the national economy through the Five Year Plans, often implementing repressive policies, with negative repercussions for the population.",
      "illustrativeExamples": []
    }
  ];

  lesson.first10 = {
    ...lesson.first10,
    title: 'First & 10: Governments Take Charge',
    embedUrl: 'first-and-10-topic-7-4-interwar-economy-capture.html?v=response-id-fix-v1',
    note: 'Read the First & 10, answer the three questions and rate your confidence, then return to the 7.4 lesson path.'
  };

  lesson.classPresentation = {
    title: 'Class Slides: Governments Take Charge',
    desc: 'Why would a government burn its own country\'s coffee? A world war showed that governments could run an economy, and a world depression made many people demand that they do more. Compare five governments, one row of your chart at a time: what went wrong, what they took charge of, who gained and who paid, and who could say no.',
    url: 'presentation-topic-7-4-student.html'
  };

  lesson.map = {
    ...lesson.map,
    key: [
      { label: 'Governments that steered', detail: 'The United States, Italy, Brazil and Mexico. Their governments took charge of some things (jobs, crop prices, land, oil, companies that banks had owned), while most farms and businesses stayed in private hands.' },
      { label: 'The government that ran nearly everything', detail: 'The Soviet Union. The government set targets for the whole economy. Its first Five-Year Plan is counted from 1 October 1928.' },
      { label: 'Places in the story', detail: 'New York, where stock prices crashed in October 1929. Santos, the port where Brazil began to burn coffee in June 1931. Mexico City, where Cárdenas announced on 18 March 1938 that the nation was taking over foreign oil companies\' property. Rome, where Mussolini ruled. Magnitogorsk, a steel city begun in 1929. Kharkiv, in Ukraine, where people starved in 1933.' },
      { label: 'Geographic takeaway', detail: 'The Depression spread along loans and trade, so countries far from New York felt it. But each government answered inside its own borders, with its own rules about who could say no.' }
    ]
  };

  lesson.stableImages = {
    map: '../assets/images/instructional-maps/topic-7-4.svg',
    first10: '../assets/images/commons/unemployed-men-queued-outside-a-depression-soup-kitchen-opened-in-chic-4934af.jpg',
    contentDelivery: '../assets/images/commons/signing-of-the-social-security-act-7d6214.jpg',
    beSurreal: '../assets/images/module-art/unit-7/topic-7-4/besurreal.svg',
    skill: '../assets/images/commons/1930-db4587.jpg',
    checkpoint1: '../assets/images/commons/abb-10-der-hunger-treibt-die-bauern-auf-der-wanderung-045d72.jpg',
    evidence: '../assets/images/commons/wpa-work-pays-america-poster-f14854.jpg',
    source: '../assets/images/commons/signing-of-the-social-security-act-7d6214.jpg',
    beInTheRoom: '../assets/images/commons/lazaro-cardenas-nacionaliza-ferrocarriles-1937-f41107.jpg',
    checkpoint2: '../assets/images/commons/ordinamento-corporativo-dello-stato-fascista-order-of-the-corporate-st-d072ee.jpg'
  };

  lesson.beInTheRoom = {
    url: '../beintheroom/unit-7/the-oil-expropriation-order.html',
    desc: 'Mexico City, 18 March 1938. Foreign oil companies have refused to obey Mexico\'s Supreme Court. Sit with President Cárdenas\'s advisers and decide what the government should do about the oil, and who will pay for it.'
  };

  lesson.beSurreal = {
    title: 'BeSurreal: The Coffee You Could Smell from an Airplane',
    text: 'In the early 1930s a German writer named Heinrich Jacob was flying low over Brazil when the smell of coffee filled his airplane. "An aromatic yet pungent odour was rising from beneath and permeated the cabin," he wrote. Soon it was too strong to bear, and his ears were ringing. Below him the government was burning the country\'s own coffee. It was slow work: a heap of 15,000 sacks could smolder for up to three weeks. The government also tried dumping coffee into the sea, turning it into fertilizer and, in one test, burning it in a train engine. In March 1933 Time magazine reported that more than 14 million sacks were already gone: the "greatest wilful, peacetime destruction of property on record."',
    prompt: 'In the same years, people without jobs stood in line for free coffee in Chicago. How could Brazil have so much coffee that it burned it, while people in Chicago needed a kitchen to give them a cup for free? What does that tell you about what had broken in the world economy?'
  };

  lesson.skillBuilder = {
    label: 'Sourcing and situation practice',
    title: 'Who Is He Talking To? Stalin, November 1928',
    intro: 'A source is useful for some questions and not for others. To find out which, ask who is speaking, to whom, when and why. In class you did this with President Cárdenas, who spoke by radio to a whole nation. Now do it with a very different speech. On 19 November 1928 Joseph Stalin, the leader of the Soviet Communist Party, spoke to a meeting of the party\'s Central Committee, its top officials. The government later counted its first Five-Year Plan from 1 October 1928, seven weeks before this speech, but the finished plan was not approved until April 1929. Some of the officials in the party thought industry was being pushed too fast and pressing the peasants too hard.',
    steps: [
      { label: 'The source', text: '"We have overtaken and outstripped the advanced capitalist countries in the sense of establishing a new political system, the Soviet system. That is good. But it is not enough. In order to secure the final victory of socialism in our country, we must also overtake and outstrip these countries technically and economically [in machines and in wealth]. Either we do this, or we shall be forced to the wall. ... The independence of our country cannot be upheld unless we have an adequate industrial basis for defence. ... That is why a fast rate of development of our industry is necessary and imperative [something that must be done]." (Joseph Stalin, speech to the Central Committee, 19 November 1928)' },
      { label: 'Situation', text: 'What was the government starting when Stalin spoke, and what had not happened yet? Check the date against the crash of 1929.' },
      { label: 'Audience and purpose', text: 'Who was in the room, and what did Stalin need them to accept? Find the words he uses to push them.' },
      { label: 'Use and limit', text: 'What is this speech good evidence of? Then name something important about the Five-Year Plan that a speech like this would not tell you.' }
    ],
    prompt: 'Explain how Stalin\'s audience and purpose affect how a historian can use this speech. Finish this sentence, then add a second sentence that quotes words from the speech to support it: "Because Stalin was trying to ..., this source is useful for showing ..., but it cannot show ..."'
  };

  lesson.checkpoints = [
    {
      title: 'Checkpoint 1: The Plan and Its Cost',
      subtitle: 'Checks Learning Target 2 and Success Criteria 2.',
      cardDesc: 'How the Soviet government controlled the economy through the Five-Year Plans, and what it cost the population.',
      learningTargets: [lesson.learningTargets[1].target],
      successCriteria: [lesson.successCriteria[1].criteria],
      prompt: 'Explain how the Soviet government controlled the national economy through the Five-Year Plans, and how its policies harmed the population. Include one thing the plans built, one repressive policy, and the link between them: how did building factories lead to hunger in the villages?',
      responseType: 'Checkpoint 1',
      terms: ['Five-Year Plan', 'command economy', 'targets', 'steel', 'Magnitogorsk', 'collectivization', 'collective farm', 'kulaks', 'deportation', 'grain', 'famine', 'Ukraine', 'Kazakhstan'],
      focus: ['Say how the government controlled the economy: who decided what was made.', 'Name one repressive policy and what it did to people.', 'Explain the link between the factories and the famine.']
    },
    {
      title: 'Checkpoint 2: Compare Two Governments',
      subtitle: 'Checks Learning Targets 1 and 3 and Success Criteria 1 and 3.',
      cardDesc: 'Why governments took charge after the war and the crash, and how two of them did it differently.',
      learningTargets: [lesson.learningTargets[0].target, lesson.learningTargets[2].target],
      successCriteria: [lesson.successCriteria[0].criteria, lesson.successCriteria[2].criteria],
      prompt: 'First, explain why governments took a more active role in economic life after World War I and the start of the Great Depression. Then compare how two of these governments responded: the United States, Italy, Brazil, Mexico or the Soviet Union. Use your chart to say what each one took charge of, who gained or paid, and who could say no. Give one similarity and one difference, support each with a detail from both countries, and explain a reason for the difference.',
      responseType: 'Checkpoint 2',
      skill: 'Comparison',
      terms: ['World War I', 'Great Depression', 'New Deal', 'Social Security', 'Supreme Court', 'fascism', 'corporation', 'Mussolini', 'Vargas', 'coffee', 'minimum wage', 'Cárdenas', 'land reform', 'nationalization', 'Five-Year Plan'],
      focus: ['Use both causes, the war and the Depression.', 'For each government, say what it took charge of, who gained or paid, and who could say no.', 'Name one similarity and one difference, each with a detail from both countries.', 'Give a reason for the difference. What went wrong first in each country can help.']
    }
  ];


  // ── Module 07, Evidence Lab ───────────────────────────────────────────────
  lesson.evidenceLab = {
    title: 'Evidence Lab: Build and Test a Claim',
    task: "Work this as an evidence pool, not a worksheet. Choose at least two cards, one from each of two governments, that fit the claim you want to make. Name a specific detail in each, explain what you infer from it, and say whether the cards corroborate (support) or complicate one another. You do not have to use every card. The two Soviet cards work well together, but you still need a card from another government. End with one limitation of the evidence you used. Captions identify the object and its provenance. The conclusion is yours.",
    prompt: 'Make a claim that compares how two governments took charge of their economies. Use at least one card about each government, and explain what the cards show about who gained or who paid. Say whether your cards corroborate or complicate one another. Then say what your cards cannot show. Remember who made each one: several were made by the government itself.'
  };

  lesson.images = [
    {
      title: 'United States: "Work Pays America!"',
      alt: 'A bright poster headed Work Pays America! Prosperity. A farmer with a rake and a laborer with a sledgehammer shake hands across a stalk of wheat, standing on a map of the United States. At the bottom: Works Progress Administration',
      url: '../assets/images/commons/wpa-work-pays-america-poster-f14854.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:WPA-Work-Pays-America-Poster.jpg',
      caption: 'Poster for the Works Progress Administration, a New Deal program that hired people without jobs. Designed by Vera Bock for the government\'s own Federal Art Project, between 1936 and 1941. Library of Congress. Public domain.',
      prompt: 'NOTICE who the two people are, what each one holds and what they are doing. INFER what the government wanted Americans to believe about its jobs program. Who is missing from this picture of America at work, and what can a poster not tell you about how well the program worked?'
    },
    {
      title: 'Italy: "The Corporate Order of the Fascist State"',
      alt: 'A tall poster in the shape of an eagle. A large letter M is on its neck. In its chest is a black panel headed Corporazioni with two columns of names, joined by lines to white boxes of small print on both wings. Boxes at the top name the Fascist Party and government ministries',
      url: '../assets/images/commons/ordinamento-corporativo-dello-stato-fascista-order-of-the-corporate-st-d072ee.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ordinamento_Corporativo_dello_Stato_Fascista_(Order_of_the_Corporate_Structure_of_the_Fascist_State)_Edizioni_di_Propaganda%2C_Corporativa_Fascist_Italy_Mussolini_Eagle_poster_1931_Wolfsonian_WOLF018877_Unknown_designer_No_copyright.tif',
      caption: 'Italian propaganda poster published by the trade fair of Padua; its designer is not known. The Wolfsonian museum\'s file dates it 1931, but the black panel lists 22 corporations, and those were set up in 1934, so it was probably printed then or later. Corporazioni means corporations; Partito Nazionale Fascista is the National Fascist Party; Ministeri are government ministries. Public domain.',
      prompt: 'NOTICE the shape that holds the chart together, and which boxes are nearest its head. INFER who is meant to be in charge of the owners and workers listed below. What does a chart like this leave out about how much say workers really had?'
    },
    {
      title: 'Brazil: Coffee Smoke, 1933',
      label: 'Magazine report · United States, 13 March 1933 · quoted',
      // Curly quotation marks on purpose: the renderer does not escape alt text, so a straight one ends it.
      alt: 'Two quotations. Time magazine: “Day after day, month after month, clouds of oily, aromatic smoke billow up from the dumps on which Brazil\'s Government continues to burn coffee in a frantic effort to support its price.” Later in the same report: “Results thus far barely permit Brazilian statesmen to say: ‘Our wholesale burning has prevented a greater drop in coffee prices than might otherwise have occurred.’”',
      sourceText: [
        '"Day after day, month after month, clouds of oily, aromatic smoke billow up from the dumps on which Brazil\'s Government continues to burn coffee in a frantic effort to support its price."',
        '"Results thus far barely permit Brazilian statesmen to say: \'Our wholesale burning has prevented a greater drop in coffee prices than might otherwise have occurred.\'"'
      ],
      caption: 'Two sentences quoted from "Brazil: Smoke & Mirth," a report in Time, an American news magazine, 13 March 1933. "Support its price" means keep the price from falling. "Statesmen" are government leaders. The magazine is telling its readers what Brazil\'s leaders could claim, not naming a person who said it.',
      prompt: 'NOTICE two word choices: "frantic" in the first quotation and "barely" in the second. INFER what the magazine thinks of the burning, and of the claim that it kept the price from falling further. What evidence would you need before you believed that claim?'
    },
    {
      title: 'Mexico: Lázaro Cárdenas, 1937',
      alt: 'A black-and-white photograph of a crowd of men, women and children in light clothes and wide hats beside a passenger train. President Cárdenas, in a dark suit and tie, stands among them at the steps of a train car',
      url: '../assets/images/commons/lazaro-cardenas-nacionaliza-ferrocarriles-1937-f41107.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lazaro_Cardenas_nacionaliza_ferrocarriles_1937.jpg',
      caption: 'President Lázaro Cárdenas, in the dark suit and tie, in a crowd beside a train, 1937. That year his government took full control of the national railways, which it had partly owned; the oil followed in March 1938. The photographer is not known. Public domain.',
      prompt: 'NOTICE where the president stands, what he is wearing and what the people around him are wearing. INFER why a photograph like this would help a president who was taking on powerful foreign companies. What can one crowd not tell you about how much support he had?'
    },
    {
      title: 'Soviet Union: "The Five-Year Plan in Four Years," 1930',
      alt: 'A yellow poster. On the left are a red factory and a pointed red shape pushing to the right. On the right are green monsters: a crocodile whose body is a line of tanks, with swastikas on its helmet and eyes; a figure in church robes with a cannon for a head; and a frog with glasses',
      url: '../assets/images/commons/1930-db4587.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:1930._%D0%9F%D1%8F%D1%82%D0%B8%D0%BB%D0%B5%D1%82%D0%BA%D0%B0_%D0%B2_%D1%87%D0%B5%D1%82%D1%8B%D1%80%D0%B5_%D0%B3%D0%BE%D0%B4%D0%B0._%D0%9A%D1%80%D0%B5%D0%BF%D0%B8_%D0%9E%D0%91%D0%9E%D0%A0%D0%9E%D0%9D%D0%A3_%D0%A1%D0%A1%D0%A1%D0%A0!.jpg',
      caption: 'Soviet poster by Grigory Roze, 1930. The red flag at the top left reads "The Five-Year Plan in four years." The large words at the bottom read "Strengthen the defense of the USSR!" The green monsters stand for enemies the government warned about: fascists (the crocodile made of tanks, marked with swastikas), the Church (the cannon in priest\'s robes, lettered "Crusade") and the Social Democrats, socialist parties in other countries that opposed the Communists (the frog, with "slander" on its tongue). Public domain.',
      prompt: 'NOTICE what is painted red on the left and what is painted green on the right. INFER what reason this poster gives people for working faster. What would a farmer on a collective farm want to add to this picture?'
    },
    {
      title: 'Soviet Union: At the Food Market in Kharkiv, 1933',
      alt: 'A black-and-white photograph of two men in caps and a woman in a headscarf behind a rough table with glass bottles and wicker baskets, looking at the camera, with other people crowded around them',
      url: '../assets/images/commons/abb-6-auf-dem-lebensmittelmarkt-in-charkow-c16d81.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Abb._6._Auf_dem_Lebensmittelmarkt_in_Charkow.jpg',
      caption: 'People selling milk by the bottle at a food market in Kharkiv, in Soviet Ukraine, 1933, during the famine. Photograph by Alexander Wienerberger, an Austrian engineer who worked there. It was printed in Vienna in 1935 in a book that told the outside world about the famine. Public domain.',
      prompt: 'NOTICE what is for sale and how much of it there is, and the faces of the people. INFER what this market tells you about food in a Soviet city in 1933. Put it beside the 1930 poster: do they corroborate or complicate each other? Why might a foreigner be the one to show this?'
    }
  ];

})();
