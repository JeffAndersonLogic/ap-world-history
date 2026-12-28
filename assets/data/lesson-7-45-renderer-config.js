(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  // Combined lesson: Topics 7.4 and 7.5 (docs/claude/combined-lessons.md).
  // Every module is written for both topics. BeInTheRoom is 7.4's, unchanged.
  // Story: docs/TOPIC-7-45-STORY-DRAFT.md.

  lesson.first10 = { ...lesson.first10 };

  lesson.map = {
    ...lesson.map,
    key: [
      {
        label: "United States, Italy, Brazil, Mexico",
        detail: "Four governments that took a more active role in their economies after the war and the crash: a democracy, a fascist dictatorship, a strong ruler with a popular following, and an elected president with wide support."
      },
      {
        label: "Soviet Union, Magnitogorsk",
        detail: "The government had already begun its first Five-Year Plan in 1928, a year before the crash. At Magnitogorsk a steelworks rose on empty grassland."
      },
      {
        label: "Mandates: Syria and Iraq, Cameroon, Tanganyika",
        detail: "Land taken from the Ottoman Empire and Germany and divided between France and Britain after the war. This is gain by treaty settlement. Not every mandate is shaded: Togo, where Lomé is, was one too."
      },
      {
        label: "Manchuria, Mukden",
        detail: "Japanese officers blew up a piece of their own railway near Mukden on 18 September 1931, blamed China and took the region. This is gain by conquest. They called it Manchukuo."
      },
      {
        label: "Damascus",
        detail: "In July 1919 a Syrian congress met here and asked for complete independence. A French army marched in a year later."
      },
      {
        label: "Amritsar and Dandi",
        detail: "At Amritsar in April 1919 soldiers under a British officer fired into a crowd. At Dandi on 6 April 1930 Gandhi picked up salt and broke the law."
      },
      {
        label: "Lomé and Thiès",
        detail: "In Lomé in January 1933 market women led a protest against new taxes. At Thiès in September 1938 railway workers went on strike. Soldiers shot at least six of them dead, and the government then promised not to punish the strikers."
      }
    ]
  };

  lesson.stableImages = {
    map: "../assets/images/instructional-maps/topic-7-45.svg",
    first10: "../assets/images/commons/gandhi-during-the-salt-march-30-c2-12-105-n-d0655a.jpg",
    contentDelivery: "../assets/images/commons/world-1936-empires-colonies-territory-6d7758.png",
    beSurreal: "../assets/images/module-art/unit-7/topic-7-45/besurreal.svg",
    skill: "../assets/images/commons/lazaro-cardenas-nacionaliza-ferrocarriles-1937-f41107.jpg",
    checkpoint1: "../assets/images/commons/unemployed-men-queued-outside-a-depression-soup-kitchen-opened-in-chic-4934af.jpg",
    evidence: "../assets/images/commons/wpa-work-pays-america-poster-f14854.jpg",
    source: "../assets/images/commons/le-mouvement-d-independance-en-syrie-a-damas-la-foule-manifeste-dans-l-913c41.jpg",
    beInTheRoom: "../assets/images/commons/lazaro-cardenas-nacionaliza-ferrocarriles-1937-f41107.jpg",
    checkpoint2: "../assets/images/commons/lamine-senghor-a5855c.jpg"
  };

  lesson.classPresentation = {
    title: "Class Slides: Crisis and Control Between the Wars",
    desc: "The peace adds land to empires, the economy crashes, five governments take control, Japan takes Manchuria, and people push back. With note pages and a control chart that grows.",
    url: 'presentation-topic-7-45-student.html'
  };

  lesson.beInTheRoom = {
    url: "../beintheroom/unit-7/the-oil-expropriation-order.html",
    topicKey: "7.4",
    desc: "Step into Mexico in March 1938. The oil companies have refused to obey the Supreme Court. Decide what the government should do, and what it will cost."
  };

  lesson.skillBuilder = {
    label: "Sourcing and situation practice",
    title: "Who Is Speaking, and Why Does It Matter?",
    intro: "Sourcing is asking who made a source, when, for whom and why, and then using the answer. Naming the author is only the start. You have to say how it changes the way you read the words. Watch the move on an example from school, then use it on a president's speech.",
    steps: [
      {
        label: "Who and when",
        text: "Say who made the source and what was happening at the time. Example: a cafeteria company puts up a poster the week after students complained about the food."
      },
      {
        label: "For whom",
        text: "Say who was meant to see it. Example: the poster is for students and their parents."
      },
      {
        label: "For what",
        text: "Say what the maker wanted those people to think or do. Example: the company wants them to believe the food is good and to stop complaining."
      },
      {
        label: "So what",
        text: "Say how that changes your reading. Example: “Because the company wants to end the complaints, the poster is strong evidence of what it wants people to think, and weak evidence of how the food tastes.”"
      }
    ],
    prompt: "Now do it with a speech. On the evening of 18 March 1938 President Lázaro Cárdenas spoke to the whole of Mexico by radio. Foreign oil companies had refused to obey the Supreme Court in a dispute over wages, and he was about to take over their property. He said: “In how many of the villages bordering on the oil fields is there a hospital, or school or social center, or a sanitary water supply ...?” And he said: “I ask the entire Nation for moral and material support sufficient to carry out so justified, important, and indispensable a decision.” (English translation published by the Government of Mexico, 1940.) First, look at the situation: why does it matter that he chose the radio, and that very evening, to say this? Second, say what he wanted his listeners to think or do, and copy the words that show it. Third, finish this sentence: “Because Cárdenas wanted ..., this speech is strong evidence of ..., but weak evidence of ...”",
    criteria: [
      "I explained why it matters that he spoke by radio, to the whole country, on that evening.",
      "I explained what he wanted them to think or do, and copied words that show it.",
      "I explained what the speech is strong evidence of and what it is weak evidence of, and why."
    ]
  };

  lesson.checkpoints = [
    {
      title: "Checkpoint 1: Governments Take Charge",
      subtitle: "Checks Learning Targets 1 and 2 and Success Criteria 1 and 2. The last step begins Learning Target 3.",
      cardDesc: "Why governments did more, how two of them compare, what the Soviet plan built and cost, and what one law about salt controlled.",
      learningTargets: [lesson.learningTargets[0].target, lesson.learningTargets[1].target],
      successCriteria: [lesson.successCriteria[0].criteria, lesson.successCriteria[1].criteria],
      prompt: "Answer in four steps. (1) Give two reasons governments took a more active role in the economy after 1918: one that comes from World War I and one that comes from the Great Depression. (2) Choose TWO of these governments: the United States, Italy, Brazil, Mexico. Explain one way their control of the economy was similar and one way it was different, with a specific fact for each government. Then give a reason for the difference. (3) The Soviet Union: say what the government controlled under the Five-Year Plans, name one thing the plan built, and explain what it cost the people. Then say why the first plan was not an answer to the Great Depression. (4) Join the economy to the map: under British rule it was a crime for Indians to make or sell their own salt. Explain how that one law shows Britain's control over people's daily lives and over the country.",
      responseType: "Checkpoint 1",
      skill: "Comparison",
      terms: [
        "similar",
        "different",
        "because",
        "railways",
        "rationing",
        "banks",
        "unemployment",
        "trade",
        "New Deal",
        "Social Security",
        "Mussolini",
        "corporations",
        "strikes",
        "Vargas",
        "coffee",
        "minimum wage",
        "Cárdenas",
        "land",
        "oil",
        "Five-Year Plan",
        "steel",
        "collective farms",
        "famine",
        "1928",
        "salt"
      ],
      focus: [
        "Give one reason from World War I and one from the Great Depression.",
        "Explain one similarity between two governments, with a fact for each.",
        "Explain one difference between them, and give a reason for it.",
        "Say what the Soviet government controlled, one thing the plan built, what it cost the people, and why the plan was not an answer to the Great Depression.",
        "Explain how Britain's salt law in India was control of both an economy and a country."
      ]
    },
    {
      title: "Checkpoint 2: Whose Land, 1919 to 1939",
      subtitle: "Checks Learning Target 3 and Success Criterion 3, and Unit 7 Learning Objective E: the continuities and changes in territorial holdings.",
      cardDesc: "What empires kept, how some gained land, how people pushed back, and what had changed by 1939.",
      learningTargets: [lesson.learningTargets[2].target],
      successCriteria: [lesson.successCriteria[2].criteria],
      prompt: "Explain what changed and what kept going in who ruled whose land between the wars. (1) Kept going: name one colony that an empire still ruled in 1939, and say which empire ruled it. (2) Changed: name one place gained by treaty settlement and one place gained by conquest. For each, say who gained it and explain how. (3) Pushed back: give one example of resistance in India and one in West Africa under French rule. For each, say what people did and what came of it. (4) Connect the two halves of the lesson: explain one way the Great Depression affected an empire or the people it ruled. (5) Write one or two sentences that answer the question: by 1939, was the bigger story change or continuity? Give your reason.",
      responseType: "Checkpoint 2",
      skill: "Continuity and Change",
      terms: [
        "kept going",
        "changed",
        "mandate",
        "League of Nations",
        "treaty settlement",
        "conquest",
        "Syria",
        "Cameroon",
        "Togo",
        "Iraq",
        "Manchuria",
        "Manchukuo",
        "Mukden",
        "silk",
        "Korea",
        "Indian National Congress",
        "Gandhi",
        "salt",
        "Lamine Senghor",
        "Lomé",
        "market women",
        "taxes",
        "Thiès",
        "strike"
      ],
      focus: [
        "Name a colony that an empire still ruled in 1939, and the empire.",
        "Name one place gained by treaty settlement and one by conquest, and explain how each was gained.",
        "Give one example of resistance in India and one in West Africa, with what people did and what came of it.",
        "Explain one way the Great Depression affected an empire or the people it ruled.",
        "Say whether change or continuity was the bigger story by 1939, with a reason."
      ]
    }
  ];

  lesson.evidenceLab = {
    title: "Evidence Lab: Crisis and Control Between the Wars",
    task: "Choose at least two evidence cards. Say what kind of source each one is and who made it (or say that the card does not tell you), name one precise detail from each rather than summarizing it, explain what that detail shows, and name one thing each source cannot tell you. The caption identifies the source; it does not supply your conclusion.",
    prompt: "Make a claim about control between the wars. Support it with one card about control of an economy (the American, Italian or Soviet poster) and one card about control of land (Damascus, the emperor of Manchukuo, or Lamine Senghor). Then explain one connection between your two cards, or say why there is none."
  };

  lesson.images = [
    {
      title: "Work Pays America!",
      url: "../assets/images/commons/wpa-work-pays-america-poster-f14854.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:WPA-Work-Pays-America-Poster.jpg",
      caption: "Poster for the Works Progress Administration, a New Deal program that hired people without jobs. Designed by Vera Bock for the government's own Federal Art Project, between 1936 and 1941. Library of Congress.",
      prompt: "NOTICE who the two people are, what each one holds, and what they are doing. INFER what the government wanted Americans to believe about its jobs program. The government paid for this poster. What can it not tell you about how well the program worked?",
      alt: "A bright poster headed Work Pays America! Prosperity. A farmer with a rake and a laborer with a sledgehammer shake hands across a stalk of wheat, standing on a map of the United States. At the bottom: Works Progress Administration."
    },
    {
      title: "The Corporate Order of the Fascist State",
      url: "../assets/images/commons/ordinamento-corporativo-dello-stato-fascista-order-of-the-corporate-st-d072ee.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Ordinamento_Corporativo_dello_Stato_Fascista_(Order_of_the_Corporate_Structure_of_the_Fascist_State)_Edizioni_di_Propaganda%2C_Corporativa_Fascist_Italy_Mussolini_Eagle_poster_1931_Wolfsonian_WOLF018877_Unknown_designer_No_copyright.tif",
      caption: "Italian propaganda poster published by the trade fair of Padua; its designer is not known. The Wolfsonian museum's file dates it 1931, but the black panel in the middle lists 22 corporations, and those were set up in 1934, so it was probably printed then or later. Some words to know: Corporazioni means corporations; Partito Nazionale Fascista is the National Fascist Party; Ministeri are government ministries.",
      prompt: "NOTICE the shape that holds the whole chart together, and what is at the top of it: find the boxes for the Fascist Party and the ministries. INFER who is meant to be in charge of the owners and workers listed below. What does a chart like this leave out about how much say workers really had?",
      alt: "A tall poster in the shape of an eagle. A large letter M is on its neck. In its chest is a black panel headed Corporazioni with two columns of names, joined by lines to white boxes of small print on both wings. Boxes at the top name the Fascist Party and government ministries."
    },
    {
      title: "The Five-Year Plan in Four Years, 1930",
      url: "../assets/images/commons/1930-db4587.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:1930._%D0%9F%D1%8F%D1%82%D0%B8%D0%BB%D0%B5%D1%82%D0%BA%D0%B0_%D0%B2_%D1%87%D0%B5%D1%82%D1%8B%D1%80%D0%B5_%D0%B3%D0%BE%D0%B4%D0%B0._%D0%9A%D1%80%D0%B5%D0%BF%D0%B8_%D0%9E%D0%91%D0%9E%D0%A0%D0%9E%D0%9D%D0%A3_%D0%A1%D0%A1%D0%A1%D0%A0!.jpg",
      caption: "Soviet poster by Grigory Roze, 1930. The red flag at the top left reads \"The Five-Year Plan in four years.\" The large words at the bottom read \"Strengthen the defense of the USSR!\" The green monsters stand for enemies the government warned about: German fascists (the crocodile made of tanks, marked with swastikas), the Church (the cannon in priest's robes, lettered \"Crusade\") and the Social Democrats, socialist parties in other countries that opposed the Communists (the frog, with \"slander\" on its tongue).",
      prompt: "NOTICE what is painted red on the left and what is painted green on the right, and which side is pushing forward. INFER what reason this poster gives people for working faster. Compare it with Stalin's words in the lesson about being behind. What would a farmer on a collective farm want to add to this picture?",
      alt: "A yellow poster. On the left are a red factory and a pointed red shape pushing to the right. On the right are green monsters: a crocodile whose body is a line of tanks, with swastikas on its helmet and eyes; a figure in church robes with a cannon for a head; and a frog with glasses."
    },
    {
      title: "A Crowd in Damascus, 1920",
      url: "../assets/images/commons/le-mouvement-d-independance-en-syrie-a-damas-la-foule-manifeste-dans-l-913c41.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Le_mouvement_d'ind%C3%A9pendance_en_Syrie%2C_%C3%A0_Damas_la_foule_manifeste_dans_les_rues_-_btv1b530514603.jpg",
      caption: "Photograph sold to newspapers by the French press agency Rol, 1920. The agency's title, translated: \"The independence movement in Syria: in Damascus the crowd demonstrates in the streets.\" The exact day is not certain. National Library of France.",
      prompt: "NOTICE how many flags you can find, and who is sitting or standing at the front. INFER what this crowd wanted, using the title and what you know about Syria in 1919 and 1920. The agency was French and sold pictures to newspapers in France. Why does it matter that even its title calls this an independence movement?",
      alt: "A black and white photograph of a very large crowd in a park or street in Damascus. Many flags fly above the people in the middle distance. Women in dark veils stand and sit in the front rows. Trees and hills are behind."
    },
    {
      title: "The Emperor of Manchukuo",
      url: "../assets/images/commons/image-0257bc.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%E6%BA%A5%E4%BB%AA.jpg",
      caption: "Official portrait of Puyi in the uniform of the emperor of Manchukuo, about 1934 or 1935. He had been China's last emperor as a small boy. Japan made him head of Manchukuo in 1932 and emperor in 1934. The photographer is not recorded.",
      prompt: "NOTICE the uniform, the medals and the sword. INFER what this portrait was meant to make people believe about who ruled Manchukuo. Then use the lesson: who made the real decisions there? Why would Japan want a picture like this one?",
      alt: "A formal black and white portrait of a young man with round glasses, standing in a dark military uniform with large shoulder pieces, a sash, many medals and a sword. A tall feathered hat sits on a table beside him."
    },
    {
      title: "Lamine Senghor Speaks, Brussels, 1927",
      url: "../assets/images/commons/lamine-senghor-a5855c.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Lamine_Senghor.jpg",
      caption: "Lamine Senghor, a veteran from Senegal, at the congress against colonial rule in Brussels, Belgium, February 1927. Printed in the congress's own book, Berlin, 1927. He told the congress: \"It is a lie that slavery has been abolished. It has only been modernized.\"",
      prompt: "NOTICE his hands and the way he leans. INFER why the people who ran the congress chose this picture for their book. Then read his words. In 1905 France had made it a crime to sell or enslave people in West Africa. What do you think he meant by \"modernized\"?",
      alt: "A black and white photograph of a man in a dark suit and tie, seen from the side, leaning forward as if speaking. One hand is a raised fist."
    }
  ];

})();
