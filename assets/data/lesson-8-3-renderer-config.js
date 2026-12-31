// lesson-8-3-renderer-config.js
// Topic 8.3, Effects of the Cold War
// Rebuilt 2026-12-30 from docs/TOPIC-8-3-STORY-DRAFT.md. The deck models a connection
// (5.B) with West Germany and the Warsaw Pact, so Checkpoint 1 leaves that pair out and the
// Skill Builder connects the Korean War to NATO. No surface writes a finished checkpoint
// answer.
// RUNTIME-AUTHORITATIVE: all College Board CED text below is verbatim from the
// AP World History: Modern CED and must not be paraphrased or truncated.
(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  lesson.collegeBoardKeyConcepts = [
    {
      "code": "Unit 8: Learning Objective C",
      "theme": "Learning Objective",
      "text": "Compare the ways in which the United States and the Soviet Union sought to maintain influence over the course of the Cold War.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2.IV.D",
      "theme": "Governance",
      "text": "The Cold War produced new military alliances, including NATO and the Warsaw Pact, and led to nuclear proliferation and proxy wars between and within postcolonial states in Latin America, Africa, and Asia.",
      "illustrativeExamples": [
        "Korean War",
        "Angolan Civil War",
        "Sandinista-Contras conflict in Nicaragua"
      ]
    }
  ];

  lesson.first10 = {
    ...lesson.first10,
    title: 'First & 10: Two Rows of Tanks',
    embedUrl: 'first-and-10-topic-8-3-effects-cold-war-capture.html?v=response-id-fix-v1',
    note: 'Read the First & 10, answer the three questions and rate your confidence, then return to the 8.3 lesson path.'
  };

  lesson.classPresentation = {
    title: 'Class Slides: Two Rows of Tanks',
    desc: 'In 1961 American and Soviet tanks faced each other in Berlin, and nobody fired. See the three tools each superpower used to keep its influence, what happened when somebody said no, and who did the fighting instead.',
    url: 'presentation-topic-8-3-student.html'
  };

  lesson.map = {
    ...lesson.map,
    key: [
      { label: 'NATO in 1960', detail: 'Gold. The United States, Canada and thirteen countries in Europe and next to it, Turkey included.' },
      { label: 'The Warsaw Pact in 1960', detail: 'Purple. The Soviet Union and seven countries of Eastern Europe.' },
      { label: 'A proxy war was fought here', detail: 'Green. Korea, 1950 to 1953. Angola, 1975 to 2002. Nicaragua, in the 1980s.' },
      { label: 'Places in the story', detail: 'Berlin, where the tanks met in 1961. Turkey, which had American missiles from 1961 to 1963. Cuba, where Soviet missiles were found in 1962.' }
    ]
  };

  const COMMONS = '../assets/images/commons/';
  lesson.stableImages = {
    map: lesson.map.url,
    first10: COMMONS + 'us-army-tanks-face-off-against-soviet-tanks-berlin-1961-dfaf97.jpg',
    contentDelivery: COMMONS + 'soviet-tank-in-budapest-1956-5e2e12.jpg',
    beSurreal: '../assets/images/module-art/unit-8/topic-8-3/besurreal.svg',
    skill: COMMONS + 'truman-signing-north-atlantic-treaty-a89d2a.jpg',
    checkpoint1: COMMONS + 'castle-romeo-056b41.jpg',
    evidence: COMMONS + 'nato-3c-1952-issue-u-s-stamp-e7c38f.jpg',
    source: COMMONS + 'u2-image-of-cuban-missile-crisis-3fae9b.jpg',
    beInTheRoom: COMMONS + 'cuban-pt-76-angola-eeacfc.jpg',
    checkpoint2: COMMONS + 'koreanwarrefugeewithbaby-cropped-5b9bca.jpg'
  };

  lesson.beInTheRoom = {
    url: '../beintheroom/unit-8/luanda-decision.html',
    desc: 'Luanda, Angola, 3 November 1975. Independence is eight days away and two armies are coming. Who do you ask for help, and what will they want back?'
  };

  lesson.beSurreal = {
    title: 'BeSurreal: The Bear at the Fence',
    image: {
      url: '../assets/images/topics/8-3/bear-at-the-fence-duluth-1962.jpg',
      alt: 'A historical reconstruction, AI-generated: at night, a black bear stands with its front paws up at a tall wire fence, while far away on the other side a guard points a flashlight'
    },
    desc: 'A bear climbs a fence in Minnesota, and pilots in Wisconsin run to planes armed with nuclear weapons.',
    intro: 'October 1962. The two superpowers are close to war over missiles in Cuba. Everybody is jumpy.',
    detail: 'Around midnight a guard sees something climbing the fence.',
    text: 'It was around midnight, late in October 1962. The two superpowers were close to war over missiles in Cuba, and everybody was jumpy. At an air base in Duluth, Minnesota, a guard saw something climbing the fence. The guard shot at the shape and set off the alarm that means somebody is trying to break in. The alarm rang at other bases too. At Volk Field, in Wisconsin, it had been wired wrongly. Instead of the alarm for a break-in, pilots heard the one that means take off now. Their planes carried nuclear weapons. The pilots believed that a war had started. Before they could take off, the mistake was found. In the best-known account an officer drove a car out to the planes, flashing its lights to stop them. And the enemy at the fence? It was a bear. The story comes from Scott Sagan, who studied military records of accidents with nuclear weapons. The accounts do not agree on every detail.',
    prompt: 'Deterrence is meant to make both sides too afraid to start a nuclear war on purpose. In two or three sentences, say what the bear adds to that idea. Then say which would worry you more in October 1962, an enemy or an accident, and why.'
  };

  lesson.skillBuilder = {
    label: 'Making connections practice',
    title: 'Connect a War in Asia to an Alliance in Europe',
    intro: 'To connect two events you have to say how one of them shaped the other. In class you watched it done with West Germany and the Warsaw Pact. Now do it with two events on opposite sides of the world.',
    steps: [
      { label: 'Event one: Korea, June 1950', text: 'North Korea, with Stalin\'s approval and Soviet weapons, invades South Korea. The fighting is more than 4,000 miles from Berlin.' },
      { label: 'NATO before', text: 'The treaty of April 1949 has twelve members. Their officers meet to plan how to defend Europe. But no single commander is in charge of NATO\'s forces there, and there is no headquarters to run them.' },
      { label: 'NATO after', text: 'In December 1950 an American general, Dwight Eisenhower, is named commander of NATO\'s forces in Europe. More American troops are sent across the Atlantic. In 1952 Greece and Turkey join.' },
      { label: 'A clue', text: 'The historians of the US State Department write that the attack "was widely viewed at the time to be an example of communist aggression directed by Moscow." "Aggression" means attacking first.' },
      { label: 'Ask: what is the link?', text: 'A date before another date is not a link. Why would people in Western Europe look at Korea, split by a line, and think about the line that split Germany?' }
    ],
    prompt: 'In two or three sentences, explain how the war in Korea was connected to the changes in NATO. Name one detail from Korea and one from NATO, and use the clue. Finish with: "The link between them is ..."'
  };

  lesson.checkpoints = [
    {
      title: 'Checkpoint 1: A Move and Its Answer',
      subtitle: 'Checks part of Learning Target 1 (you choose one pair of moves and one alliance) and Success Criteria 1 and 2.',
      cardDesc: 'How a move by one superpower was connected to a move by the other, and how an alliance kept a superpower\'s influence.',
      learningTargets: [lesson.learningTargets[0].target],
      successCriteria: [lesson.successCriteria[0].criteria, lesson.successCriteria[1].criteria],
      prompt: 'Write two short paragraphs. (1) Explain how a move by one superpower was connected to a move by the other. Use EITHER the first American atomic bombs in 1945 and the first Soviet test in 1949, OR the American missiles in Turkey and the Soviet missiles in Cuba. Give a specific detail for each side. (2) Choose NATO or the Warsaw Pact. Explain how that alliance helped a superpower to keep its influence over other countries.',
      responseType: 'Checkpoint 1',
      skill: 'Making Connections',
      terms: ['influence', 'military alliance', 'NATO', 'Warsaw Pact', 'arms race', 'deterrence', 'nuclear proliferation', 'atomic bomb', 'missiles', 'Turkey', 'Cuba', 'Hungary', 'France', 'West Germany', 'superpower', 'ally'],
      focus: ['In part 1, do not stop at "and then." Say how one side\'s move shaped the other\'s.', 'In part 1, give a detail for each side: a year, a place or a number.', 'In part 2, "influence" is about other countries. Who is being kept close, and how?']
    },
    {
      title: 'Checkpoint 2: Other People\'s Wars, and Who Could Say No',
      subtitle: 'Checks Learning Target 2 (you choose one of the three wars), Learning Target 3, and Success Criteria 3 and 4.',
      cardDesc: 'One proxy war from the inside, and then a comparison of the two superpowers.',
      learningTargets: [lesson.learningTargets[1].target, lesson.learningTargets[2].target],
      successCriteria: [lesson.successCriteria[2].criteria, lesson.successCriteria[3].criteria],
      prompt: 'Write two paragraphs. (1) Choose ONE war: Korea, Angola or Nicaragua. Explain what local people were fighting about. Then explain what ONE superpower added to that war. (2) Compare how the United States and the Soviet Union tried to keep their influence during the Cold War. Give one likeness and one difference, with evidence for each. Then give a reason for the difference.',
      responseType: 'Checkpoint 2',
      skill: 'Comparison',
      terms: ['proxy war', 'influence', 'Korean War', 'Angolan Civil War', 'Nicaragua', 'MPLA', 'UNITA', 'FNLA', 'Sandinistas', 'Contras', 'Hungary', 'France', 'Guatemala', 'NATO', 'Warsaw Pact', 'both', 'whereas'],
      focus: ['In paragraph 1, start with the local people. What did they want before any superpower arrived?', 'A comparison asks the same question about both sides.', 'Look for one piece of evidence that does not fit your difference. Can you change the sentence until it fits?']
    }
  ];

  // ── Module 07, Evidence Lab ───────────────────────────────────────────────
  // Every card is a real photograph or object, or a source in its own words. No AI
  // picture and no drawing.
  lesson.evidenceLab = {
    title: 'Evidence Lab: Build and Test a Claim',
    task: 'Work this as an evidence pool, not a worksheet. Choose at least two cards that fit the claim you want to make: one that tells you about the United States, and one that tells you about the Soviet Union or its allies. Some cards tell you about both. Name a specific detail in each, explain what you infer from it, and say whether the cards corroborate (support) or complicate one another. You do not have to use every card. End with one limitation of the evidence you used. Captions identify the source and where it came from. The conclusion is yours.',
    prompt: 'Make a claim that compares how the two superpowers kept their influence. Use at least one card about each of them, and describe or quote a detail from each. Say whether your cards corroborate or complicate one another. Then say what your cards cannot show. Remember who made each one, and why.'
  };

  lesson.images = [
    {
      title: 'Two Promises, 1949 and 1955',
      label: 'Treaties · quoted',
      alt: 'Two quotations. NATO, 1949: “The Parties agree that an armed attack against one or more of them in Europe or North America shall be considered an attack against them all ...” Warsaw Pact, 1955: “... each of the Parties ... shall immediately ... come to the assistance of the state or states attacked with all such means as it deems necessary, including armed force.”',
      sourceText: [
        'NATO, 1949: "The Parties agree that an armed attack against one or more of them in Europe or North America shall be considered an attack against them all ..."',
        'Warsaw Pact, 1955: "... each of the Parties ... shall immediately ... come to the assistance of the state or states attacked with all such means as it deems necessary, including armed force."'
      ],
      caption: 'From Article 5 of the North Atlantic Treaty and Article 4 of the Warsaw Pact. "The Parties" are the countries that signed. "Deems" means thinks. Dots show where words are left out.',
      prompt: 'NOTICE what each treaty says will happen after an attack. Which words in the two promises do the same job? INFER why each side wrote its promise down and showed it to the world. What can a treaty not tell you about how its members were treated?'
    },
    {
      title: 'An Alliance on a Stamp, 1952',
      label: 'Object · postage stamp, United States, 1952',
      alt: 'A purple three-cent stamp. Two hands hold up a burning torch in front of a globe. The words are North Atlantic Treaty Organization, NATO, Peace, Strength, Freedom, and U.S. Postage.',
      url: '../assets/images/commons/nato-3c-1952-issue-u-s-stamp-e7c38f.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:NATO_3c_1952_issue_U.S._stamp.jpg',
      caption: 'A three-cent stamp printed by the American government for the third birthday of NATO. Designed by Charles R. Chickering. Public domain.',
      prompt: 'NOTICE what the hands are holding, what is behind them, and the three words. Is there any weapon? INFER what the American government wanted people to think NATO was for. How might someone in Moscow have designed a stamp about the same alliance?'
    },
    {
      title: 'Two Leaders Say No, 1956 and 1966',
      label: 'Letters · quoted',
      alt: 'Two quotations. Hungary, 1956: “... new Soviet military units entered Hungary ...” and the government “terminated the Treaty of Warsaw, declared the neutrality of Hungary and requested the United Nations to guarantee the neutrality of the country.” France, 1966: “France proposes to recover the entire exercise of her sovereignty over her territory, presently impaired by the permanent presence of allied military elements ...”',
      sourceText: [
        'Hungary, 2 November 1956: "... new Soviet military units entered Hungary ..." The government "terminated the Treaty of Warsaw, declared the neutrality of Hungary and requested the United Nations to guarantee the neutrality of the country."',
        'France, 7 March 1966: "France proposes to recover the entire exercise of her sovereignty over her territory, presently impaired by the permanent presence of allied military elements ..."'
      ],
      caption: 'Prime Minister Imre Nagy to the head of the United Nations, and President Charles de Gaulle to the American president (translated from French). "Terminated" means ended. "The Treaty of Warsaw" is the Warsaw Pact. "Neutrality" means taking no side. "Sovereignty" is a country\'s right to rule itself. "Impaired" means weakened.',
      prompt: 'NOTICE who each leader is writing to. NOTICE also what each one says is in his country. INFER why Nagy turns to the United Nations for help. Use what you know from the lesson: what happened next in each country? Are the two cases exact twins?'
    },
    {
      title: 'Missiles for a Friend, about 1960',
      label: 'Chart · US Army',
      alt: 'A hand-lettered chart headed DEPLOYMENT (TURKEY), with a map of Turkey marking Cigli and Izmir on the west coast. Below it: GOVERNMENT-GOVERNMENT AGREEMENT, 28 OCT 59; TECHNICAL ARRANGEMENTS, 1 JUN 60; DEPLOYMENT SITE, CIGLI (1 SQUADRON, 15 MISSILES); INSTALLATION AND CHECKOUT, USAF. The word SECRET is blacked out at the top and at the bottom. Near each one is the stamp UNCLASSIFIED beside a crossed-out CONFIDENTIAL.',
      url: '../assets/images/commons/jupiter-missile-deployment-in-turkey-1ed783.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Jupiter_missile_deployment_in_Turkey.jpg',
      caption: 'An American army chart about putting nuclear missiles in Turkey, a member of NATO. "Deployment" means putting soldiers or weapons in place. A "squadron" is a military unit. The chart was secret when it was made, and the secret label was crossed out later. Public domain.',
      prompt: 'NOTICE the date of the agreement and the number of missiles. NOTICE what is written at the very top and bottom of the chart. INFER what Turkey\'s government might gain, and what it might risk. The Soviet Union sent missiles to Cuba in 1962. Which came first, and why might that matter to Moscow?'
    },
    {
      title: 'A Tank in Angola',
      label: 'Photograph · printed by the US government, 1982',
      alt: 'A black-and-white photograph of a tank on a city street. Behind it are palm trees and tall buildings.',
      url: '../assets/images/commons/cuban-pt-76-angola-eeacfc.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cuban_PT-76_Angola.JPG',
      caption: 'A Soviet-made tank used by Cuban soldiers in Angola. It was printed in an American government booklet of 1982 about Cuba\'s armed forces and the Soviet Union. The photographer is not recorded. Its page at Wikimedia Commons gives the date 1976. Public domain.',
      prompt: 'NOTICE what the picture shows and what it leaves out. The tank is Soviet-made, the soldiers are Cuban and the street is Angolan. INFER why the American government chose to print it. What does it not tell you about who else had sent weapons or soldiers to Angola?'
    },
    {
      title: 'What the World Court Decided, 1986',
      label: 'Court judgment · 27 June 1986 · quoted',
      alt: 'Two quotations. First: “... by laying mines in the internal or territorial waters of the Republic of Nicaragua during the first months of 1984, the United States of America has acted, against the Republic of Nicaragua, in breach of its obligations under customary international law not to use force against another State ...” Second: “... the United States of America is under a duty immediately to cease and to refrain from all such acts as may constitute breaches of the foregoing legal obligations ...”',
      sourceText: [
        '"... by laying mines in the internal or territorial waters of the Republic of Nicaragua during the first months of 1984, the United States of America has acted, against the Republic of Nicaragua, in breach of its obligations under customary international law not to use force against another State ..."',
        '"... the United States of America is under a duty immediately to cease and to refrain from all such acts as may constitute breaches of the foregoing legal obligations ..."'
      ],
      caption: 'The International Court of Justice, often called the World Court, in the case Nicaragua v. United States of America. "Mines" are bombs left in the water. "In breach of its obligations" means breaking a duty. "Cease" and "refrain" mean stop, and do not do it again. The United States did not accept the ruling.',
      prompt: 'NOTICE what the court says was done, where, and when. INFER why Nicaragua, a small country, took the United States to a court. Then read the last sentence of the caption. What does it tell you about how much a court can do? Which other card would you put beside this one, and why?'
    }
  ];

})();
