(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  // Combined lesson: Topics 7.6 and 7.7 (docs/claude/combined-lessons.md).
  // Every module is written for both topics. BeInTheRoom is 7.6's, unchanged.
  // Story: docs/TOPIC-7-67-STORY-DRAFT.md.

lesson.first10 = { ...lesson.first10 };

lesson.map = { ...lesson.map, ...{
  "key": [
    {
      "label": "Germany, Italy, Japan",
      "detail": "Three governments that took land by force in the 1930s. By December 1941 they were fighting on the same side."
    },
    {
      "label": "Britain, the United States, the Soviet Union",
      "detail": "By the end of 1941 all three were fighting Germany. The Soviet Union had first made a deal with Hitler in 1939 and taken part of Poland. Then Germany invaded it in June 1941."
    },
    {
      "label": "Mukden, 1931, and Beijing, 1937",
      "detail": "Japan took Manchuria after a railway explosion near Mukden. In July 1937 fighting at a bridge near Beijing grew into a full war with China."
    },
    {
      "label": "Addis Ababa, 1936",
      "detail": "Italian troops entered the capital of Ethiopia in May 1936, seven months after the invasion began."
    },
    {
      "label": "Munich, 1938, and Warsaw, 1939",
      "detail": "At Munich Britain and France let Hitler take part of Czechoslovakia. A year later he invaded Poland, and they declared war."
    },
    {
      "label": "Pearl Harbor, 1941",
      "detail": "Japan attacked the American navy in Hawaii in December 1941. The war was now fought around the world."
    },
    {
      "label": "Accra and Bengal",
      "detail": "Two places under British rule. From Accra, vans with movie screens carried war films to villages in the Gold Coast (now Ghana). In Bengal a famine tied to the war killed about 2 to 3 million people."
    },
    {
      "label": "Hiroshima, 1945",
      "detail": "One plane, one bomb, 6 August 1945."
    }
  ]
} };

lesson.stableImages = {
  "map": "../assets/images/instructional-maps/topic-7-67.svg",
  "first10": "../assets/images/commons/winston-churchill-visiting-bomb-damaged-areas-of-the-east-end-of-londo-e74436.jpg",
  "contentDelivery": "../assets/images/commons/munichagreement-025cfc.jpg",
  "beSurreal": "../assets/images/module-art/unit-7/topic-7-67/besurreal.svg",
  "skill": "../assets/images/commons/atomiceffects-hiroshima-ecb120.jpg",
  "checkpoint1": "../assets/images/commons/bundesarchiv-bild-146-1976-033-23-unruhen-vor-dem-arbeitsamt-nordost-i-a7c577.jpg",
  "evidence": "../assets/images/commons/kriegsplakate-6-db-e48a14.jpg",
  "source": "../assets/images/commons/vg-n13x18-12173-9f4ced.jpg",
  "beInTheRoom": "../assets/images/commons/munichagreement-025cfc.jpg",
  "checkpoint2": "../assets/images/commons/a-girl-riveting-machine-operator-at-the-douglas-aircraft-company-plant-b84843.jpg"
};

lesson.classPresentation = {
  "title": "Class Slides: A Broken Peace and a Total War",
  "desc": "Four causes of World War II, then four governments that fought it. With note pages, a comparison chart that grows, and seven new scenes.",
  "url": "presentation-topic-7-67-student.html"
};

lesson.beInTheRoom = {
  "url": "../beintheroom/unit-7/the-munich-table.html",
  "topicKey": "7.6",
  "desc": "Step into Munich in September 1938. Hitler wants part of Czechoslovakia. Decide whether Britain and France should give it to him."
};

lesson.skillBuilder = {
  "label": "Claims and evidence practice",
  "title": "Does the Evidence Hold Up the Claim?",
  "intro": "A claim is what someone says is true. Evidence can do three things to it. It can support the claim, modify it (part of it holds, part of it has to change), or refute it, which means show that it is wrong. Watch the three moves on an example from school, then try them on a president's radio report.",
  "steps": [
    {
      "label": "Find the claim",
      "text": "Put it in your own words. Example: the principal says, “Our new lunch line is faster because we added a second register.”"
    },
    {
      "label": "Support",
      "text": "Find evidence that fits it. Example: a student with a timer shows that the wait dropped from ten minutes to six."
    },
    {
      "label": "Modify",
      "text": "Find evidence that changes part of it. Example: the wait dropped, but fifty students also stopped buying lunch that week. The line is faster, but maybe not because of the register."
    },
    {
      "label": "Refute",
      "text": "Find evidence that shows a part is wrong. Example: a photograph shows that the second register was never turned on."
    }
  ],
  "prompt": "Now try it. On 9 August 1945, three days after the bomb on Hiroshima, President Harry Truman spoke to Americans by radio. SOURCE A, his claim: “The world will note that the first atomic bomb was dropped on Hiroshima, a military base. That was because we wished in this first attack to avoid, insofar as possible, the killing of civilians.” In 1946 a United States government team that had gone to Japan to study the damage published its report. The team did not choose the targets. SOURCE B, from the report: “As the headquarters of the Second Army and of the Chugoku Regional Army, it was one of the most important military command stations in Japan.” And also: “Hiroshima and Nagasaki were chosen as targets because of their concentration of activities and population.” First, put Truman's claim in your own words. It has two parts: what Hiroshima was, and why it was chosen. Second, copy words from Source B that support one part. Third, copy words from Source B that modify or refute the other part. Fourth, finish this sentence: “Source B ... Truman's claim, because ...” Use support, modify or refute.",
  "criteria": [
    "I put both parts of Truman's claim in my own words.",
    "I copied words from the report that support one part, and said how.",
    "I copied words from the report that modify or refute the other part, and said how.",
    "I chose support, modify or refute for the whole claim, and gave a reason."
  ]
};

lesson.checkpoints = [
  {
    "title": "Checkpoint 1: Why a Second World War?",
    "subtitle": "Checks Learning Target 1 and Success Criterion 1, and Unit 7 Learning Objective F: the causes of World War II.",
    "cardDesc": "Four causes of World War II, a fact for each, and which one mattered most.",
    "learningTargets": [lesson.learningTargets[0].target],
    "successCriteria": [lesson.successCriteria[0].criteria],
    "prompt": "Explain why the world went back to war only twenty years after the last one. (1) The peace: explain one way the settlement after World War I made another war more likely. (2) The Great Depression: explain how it helped the Nazis grow, with a fact. (3) Empire: choose Japan or Italy. Say what land it took, and why it wanted it. (4) Dictators: explain how Hitler's government led to war in Europe, with two specific actions it took between 1933 and 1939. (5) Your judgment: which of these four causes mattered most? Give a reason, and explain how it worked together with one other cause.",
    "responseType": "Checkpoint 1",
    "skill": "Causation",
    "terms": [
      "because",
      "led to",
      "Treaty of Versailles",
      "reparations",
      "Rhineland",
      "unemployment",
      "Nazi Party",
      "1928",
      "1932",
      "appointed",
      "fascism",
      "totalitarian",
      "militarism",
      "Manchuria",
      "China",
      "Ethiopia",
      "League of Nations",
      "Austria",
      "Munich",
      "appeasement",
      "Czechoslovakia",
      "Poland"
    ],
    "focus": [
      "Explain one way the peace settlement made another war more likely.",
      "Explain how the Great Depression helped the Nazis grow, with a fact.",
      "Say what land Japan or Italy took, and why it wanted it.",
      "Explain how Hitler's government led to war, with two specific actions.",
      "Choose the cause that mattered most, give a reason, and connect it to one other cause."
    ]
  },
  {
    "title": "Checkpoint 2: How They Fought It",
    "subtitle": "Checks Learning Targets 2 and 3, Success Criteria 2 and 3, and Unit 7 Learning Objective G: similarities and differences in how governments conducted war.",
    "cardDesc": "A democracy and a totalitarian state compared, the colonies, the new weapons, and what came after.",
    "learningTargets": [lesson.learningTargets[1].target, lesson.learningTargets[2].target],
    "successCriteria": [lesson.successCriteria[1].criteria, lesson.successCriteria[2].criteria],
    "prompt": "Compare how governments fought World War II. Choose ONE democracy (Britain or the United States) and ONE totalitarian state (Germany or the Soviet Union). (1) Alike: explain one method both governments used to get people to work, fight or support the war, with a fact for each. (2) Different: explain one important difference in what people were free to say or do, with a fact for each, and give a reason for the difference. (3) The colonies: explain one way a government used people in a colony for the war. (4) The cost: name one new weapon or way of bombing, and explain how it and the idea of total war together raised the number of civilians who died. (5) After: explain one consequence of the war.",
    "responseType": "Checkpoint 2",
    "skill": "Comparison",
    "terms": [
      "both",
      "however",
      "because",
      "total war",
      "mobilize",
      "propaganda",
      "radio",
      "posters",
      "factories",
      "draft",
      "women",
      "Churchill",
      "Roosevelt",
      "Hitler",
      "Stalin",
      "People's Court",
      "forced labor",
      "prison camp",
      "Japanese Americans",
      "Indian Army",
      "Gold Coast",
      "Bengal",
      "fire-bombing",
      "atomic bomb",
      "civilians",
      "United Nations"
    ],
    "focus": [
      "Explain one method that both governments used, with a fact for each.",
      "Explain one important difference in what people were free to say or do, with a fact for each and a reason.",
      "Explain one way a government used people in a colony for the war.",
      "Explain how a new weapon or way of bombing and the idea of total war together raised the number of civilian dead.",
      "Explain one consequence of the war."
    ]
  }
];

lesson.evidenceLab = {
  "title": "Evidence Lab: A Broken Peace and a Total War",
  "task": "Choose at least two evidence cards. Say what kind of source each one is and who made it (or say that the card does not tell you), name one precise detail from each rather than summarizing it, explain what that detail shows, and name one thing each source cannot tell you. The caption identifies the source; it does not supply your conclusion.",
  "prompt": "Make a claim about how governments tried to bring people with them. Support it with two cards from two different countries. Then explain one way your two governments did the same thing and one way they did not."
};

lesson.images = [
  {
    "title": "“Peace for Our Time,” 30 September 1938",
    "url": "../assets/images/commons/munichagreement-025cfc.jpg",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:MunichAgreement.jpg",
    "caption": "Britain's prime minister, Neville Chamberlain, back from Munich, at Heston airport near London. He holds up a paper that he and Hitler had signed that morning. It said that their two peoples wished never to go to war with one another again. He spoke the words in the title later that day, outside his house.",
    "prompt": "NOTICE the size of the crowd, the microphones, and what he is holding up. INFER what the people there hoped the paper meant. Less than six months later Hitler took Prague. What can this photograph not tell you about whether everyone in Britain agreed?",
    "alt": "A black-and-white photograph of a very large crowd of people in hats around an airplane. In the middle a man in a dark coat stands at a group of microphones and holds up a sheet of paper."
  },
  {
    "title": "Women of Britain, Come Into the Factories, 1941",
    "url": "../assets/images/commons/kriegsplakate-6-db-e48a14.jpg",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kriegsplakate_6_db.jpg",
    "caption": "British government poster designed by Philip Zec, 1941. An “employment exchange,” in the small print at the bottom, was an office that matched people with jobs.",
    "prompt": "NOTICE her arms, the planes above her and the buildings at her feet. INFER how the poster wants a woman to feel about factory work. In December 1941 Britain began to draft women. What does that tell you about whether posters were enough?",
    "alt": "A color poster. A blond woman in a dark work coat and blue shirt throws both arms wide against an orange sky. Lines of planes fly over her, and factories with smoking chimneys and tanks are behind her feet. The words read: Women of Britain, come into the factories."
  },
  {
    "title": "Everything for the Front! 1941",
    "url": "../assets/images/commons/everything-for-the-front-ussr-wwii-propaganda-poster-1386e4.jpg",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Everything_for_the_Front%2C_USSR_WWII_propaganda_poster.jpg",
    "caption": "Soviet poster by El Lissitzky, 1941. The words at the top ask for more tanks, planes, guns and shells. The large words at the bottom read “Everything for the front! Everything for victory!”",
    "prompt": "NOTICE the two faces, and what is behind them and around them. INFER who this poster is talking to and what it wants from them. Compare it with the British poster: what do both want? What could happen to a Soviet worker who left a war job without permission, and does the poster say so?",
    "alt": "A red, black and white poster. The faces of a young man with goggles on his forehead and a young woman look to the right. Behind them is a huge factory floor. A bomber with red stars flies above them and a tank with a red star rolls in front. Large Russian words run across the top and bottom."
  },
  {
    "title": "“Total War,” Berlin, 18 February 1943",
    "url": "../assets/images/commons/bundesarchiv-bild-183-j05235-berlin-gro-kundgebung-im-sportpalast-dfa4c0.jpg",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-J05235%2C_Berlin%2C_Gro%C3%9Fkundgebung_im_Sportpalast.jpg",
    "caption": "A Nazi rally in a Berlin sports hall. The banner reads “Total War, Shortest War.” Joseph Goebbels, the minister of propaganda, asked the crowd, “Do you want total war?” and it shouted yes. The audience had been chosen beforehand. German Federal Archives, photographer Schwahn.",
    "prompt": "NOTICE the banner, the flags and how the crowd is arranged. INFER what a German reading the newspaper the next day was meant to think. The caption says the audience was chosen beforehand. How does that change what this photograph is evidence of?",
    "alt": "A black-and-white photograph of a huge indoor hall packed with people in rows. A long white banner with German words hangs above the stage, with flags with swastikas below it."
  },
  {
    "title": "The Mochida Family, California, 8 May 1942",
    "url": "../assets/images/commons/photograph-of-members-of-the-mochida-family-awaiting-evacuation-nara-5-8fa2ae.jpg",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Photograph_of_Members_of_the_Mochida_Family_Awaiting_Evacuation_-_NARA_-_537505_-_Restoration.jpg",
    "caption": "The Mochida family in Hayward, California, waiting for the bus that will take them away from their home. The tags carry numbers given to each family. Dorothea Lange took the photograph while working for the War Relocation Authority, the United States agency that ran the camps.",
    "prompt": "NOTICE what is pinned to their coats and what they have been able to bring. INFER what Lange wanted people to see. The government that paid her was the government that ordered this. Why might it not have wanted the public to see a picture like this one?",
    "alt": "A black-and-white photograph of a family of nine people in their best coats standing close together: a father, a mother and seven children. Paper tags hang from several of their coats. Bags at their feet are marked Mochida."
  },
  {
    "title": "West African Soldiers, 1941",
    "url": "../assets/images/commons/the-west-african-frontier-force-in-east-africa-1941-e2003-485b20.jpg",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:The_West_African_Frontier_Force_in_East_Africa%2C_1941_E2003.jpg",
    "caption": "Soldiers of the West African Frontier Force, from Britain's colonies in West Africa, near the border between Kenya and Italian Somaliland in 1941. They are carrying away stones that marked the edge of Italy's empire. British army photograph.",
    "prompt": "NOTICE what the men are carrying on their shoulders besides their rifles. INFER why a British army photographer would want this picture taken. These men were ruled by one empire and were helping to break another. What question would you want to ask one of them?",
    "alt": "A black-and-white photograph of African soldiers in wide hats walking in a line across dry grassland with rifles on their backs. Two of them carry large carved stone blocks on their shoulders."
  }
];

})();
