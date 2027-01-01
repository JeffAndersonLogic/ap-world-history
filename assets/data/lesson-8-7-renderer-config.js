// lesson-8-7-renderer-config.js
// Topic 8.7, Global Resistance to Established Power Structures After 1900
// Rebuilt 2027-01-01 from docs/TOPIC-8-7-STORY-DRAFT.md. Skill 2.B is taught on a letter (Gandhi,
// 1930) and a pair of audiences (Kissinger, 1976) in the deck; the Skill Builder practices it alone.
// No surface writes a finished checkpoint answer, and none says how the Birmingham decision in
// the BeInTheRoom came out.
// RUNTIME-AUTHORITATIVE: all College Board CED text below is verbatim from the
// AP World History: Modern CED and must not be paraphrased or truncated. The dashes in it are
// the College Board's own.
(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  lesson.collegeBoardKeyConcepts = [
    {
      "code": "Unit 8: Learning Objective I",
      "theme": "Learning Objective",
      "text": "Explain various reactions to existing power structures in the period after 1900.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2.V",
      "theme": "Cultural Developments and Interactions",
      "text": "Although conflict dominated much of the 20th century, many individuals and groups—including states—opposed this trend. Some individuals and groups, however, intensified the conflicts.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2.V.A",
      "theme": "Cultural Developments and Interactions",
      "text": "Groups and individuals challenged the many wars of the century, and some, such as Mohandas Gandhi, Martin Luther King Jr., and Nelson Mandela, promoted the practice of nonviolence as a way to bring about political change.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2.V.C",
      "theme": "Cultural Developments and Interactions",
      "text": "Militaries and militarized states often responded to the proliferation of conflicts in ways that further intensified conflict.",
      "illustrativeExamples": [
        "Chile under Augusto Pinochet",
        "Spain under Francisco Franco",
        "Uganda under Idi Amin",
        "The buildup of the military–industrial complex and weapons trading"
      ]
    },
    {
      "code": "KC-6.2.V.D",
      "theme": "Cultural Developments and Interactions",
      "text": "Some movements used violence against civilians in an effort to achieve political aims.",
      "illustrativeExamples": [
        "Shining Path",
        "Al-Qaeda"
      ]
    }
  ];

  lesson.first10 = {
    ...lesson.first10,
    title: 'First & 10: One Date, Three Answers',
    embedUrl: 'first-and-10-topic-8-7-global-resistance-capture.html?v=response-id-fix-v1',
    note: 'Read the First & 10, answer the three questions and rate your confidence, then return to the 8.7 lesson path.'
  };

  lesson.classPresentation = {
    title: 'Class Slides: One Date, Three Answers',
    desc: 'One page of the calendar, torn off in three different years. Follow an oath in a theater, a coup and an attack, and ask the same two questions each time: who was hurt, and who was meant to be watching?',
    url: 'presentation-topic-8-7-student.html'
  };

  lesson.map = {
    ...lesson.map,
    key: [
      { label: 'Nonviolent protest', detail: 'Green. South Africa (Gandhi, then Mandela) and the United States (King).' },
      { label: 'Military rule', detail: 'Brown. Chile under Pinochet, Spain under Franco, Uganda under Amin.' },
      { label: 'A movement that attacked civilians', detail: 'Purple. Peru, where Shining Path fought.' },
      { label: 'One event', detail: 'Dots. Santiago, San José, Greenham Common, Nairobi, New York and Washington.' }
    ]
  };

  const COMMONS = '../assets/images/commons/';
  lesson.stableImages = {
    map: lesson.map.url,
    first10: COMMONS + 'mohandas-k-gandhi-in-south-africa-1906-01de49.jpg',
    contentDelivery: COMMONS + 'transvaal-protest-march-1913-b08712.jpg',
    beSurreal: COMMONS + 'abolicion-ejercito-museo-nacional-cri-01-2020-4178-120485.jpg',
    skill: COMMONS + 'eisenhower-farewell-212421.jpg',
    checkpoint1: COMMONS + 'bus-number-2857-rosa-parks-the-henry-ford-611beb.jpg',
    evidence: '../assets/images/topics/8-7/rosa-parks-police-report-1955.jpg',
    source: COMMONS + 'martin-luther-king-jr-nywts-f12c16.jpg',
    beInTheRoom: '../assets/images/module-art/unit-8/topic-8-7/beintheroom.svg',
    checkpoint2: COMMONS + 'la-moneda-en-llamas-11-09-1973-cde267.jpg'
  };

  lesson.beInTheRoom = {
    url: '../beintheroom/unit-8/who-goes-to-jail.html',
    desc: 'Birmingham, Alabama, 29 April 1963. The protest against segregation is running out of people who are willing to go to jail. Someone says that the high school students are ready. Do you let them march?'
  };

  lesson.beSurreal = {
    "title": "BeSurreal: The Leader Who Hit His Own Fort With a Hammer",
    "image": {
      "url": "../assets/images/commons/abolicion-ejercito-museo-nacional-cri-01-2020-4178-120485.jpg",
      "alt": "A dark, rough-surfaced sledgehammer leans at an angle on a wooden stand",
      "credit": "A hammer on display in the National Museum of Costa Rica, in the old fort. Another museum, on Figueres's farm, says that it has the real one. Photograph by Mariordo (Mario Roberto Durán Ortiz), 2020, CC BY-SA 4.0."
    },
    "desc": "In 1948 the leader of a country won a war. Then he picked up a sledgehammer and got rid of his own army.",
    "intro": "San José, Costa Rica, 1 December 1948. A crowd has come to the main army fort to watch.",
    "detail": "The man with the hammer is the leader of the country. He has on a plain dark suit, and he has an unusual plan for the building.",
    "text": "José Figueres had won a short civil war in Costa Rica, a small country in Central America. Seven months later he stood at the army's main fort in the capital and swung a sledgehammer at the top of the wall. The first blow barely scratched it. The second sent a piece flying, because it had been loosened first. Only one photographer caught that moment. Then the keys were handed to the minister of education: the fort was going to be a museum. Most leaders who win a war keep the soldiers. Why would he send them home? He said that he wanted to end the country's old military spirit. Historians add another reason. An army can overthrow a leader, and now the leader was Figueres. Nine days later armed men crossed the border from Nicaragua. Some of them wanted to put the old leaders back. Costa Rica asked the other countries of the Americas for help, and the attack ended. The next year the new constitution said that there would be no army. There is still none. The fort is the National Museum, and the museum shows visitors a hammer on a stand.",
    "prompt": "Figueres could have signed a paper in an office. Why do it in front of a crowd, with a hammer? Say who was meant to be watching, and what he wanted each audience to think. Then say what Costa Rica was risking."
  };

  lesson.skillBuilder = {
    "label": "Sourcing and situation practice",
    "title": "The Words Somebody Underlined",
    "intro": "In class you asked who a letter and a speech were meant for. Now do it alone. On 17 January 1961 President Dwight Eisenhower gave his last speech in office, on television. This is page 15 of the copy that was made for him to read from. The words are underlined by hand.",
    "steps": [
      {
        "label": "Read the page",
        "text": "<img src=\"../assets/images/topics/8-7/eisenhower-reading-copy-page-15.jpg\" alt=\"A typed page, number 15, in large letters. Most of the lines are underlined in thick black pencil. The words are printed below.\" style=\"display:block;width:100%;max-width:640px;height:auto;margin:8px auto 12px;border-radius:4px\"><em>Page 15 of the reading copy. Dwight D. Eisenhower Presidential Library, US National Archives. Public domain.</em><br><br>\"In the councils of government, we must guard against the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex. The potential for the disastrous rise of misplaced power exists and will persist. We must never let the weight of this combination endanger our liberties or democratic processes. We should take nothing for granted.\""
      },
      {
        "label": "Help with the words",
        "text": "\"Acquisition\" means getting. \"Unwarranted influence\" is more power than someone should have. \"Sought or unsought\" means whether they tried to get it or not. The \"military-industrial complex\" is a huge army and a huge weapons industry together. \"Persist\" means go on."
      },
      {
        "label": "The speaker",
        "text": "Eisenhower had been a five-star general. He led the Allied armies in Europe in the Second World War. He had been president for eight years, and he was about to leave. Three days later a new president would take over."
      },
      {
        "label": "The situation",
        "text": "The Cold War was going strong. The United States and the Soviet Union each had nuclear weapons. Before the Second World War, the United States did not have a large weapons industry that kept going in peacetime. Now it did. In the same speech Eisenhower said that a strong military was needed."
      },
      {
        "label": "The audience",
        "text": "Millions of Americans were watching at home. So were members of Congress, generals, and the owners of companies that made weapons. A page does not tell you which of them he had in mind. You have to make a case from the words."
      }
    ],
    "prompt": "Use the sentence from class: \"Eisenhower was speaking to ... at a time when ... So the purpose was to ... I can tell because ...\" Quote some underlined words. Then add one more sentence: why does it matter that this warning came from a general, and not from someone who had always been against armies?"
  };

  lesson.checkpoints = [
    {
      title: "Checkpoint 1: The Pressure of Saying No",
      subtitle: "Checks Learning Target 1, and Success Criteria 1 and 2.",
      cardDesc: "How two leaders used nonviolence to put pressure on power, and who said no to war.",
      learningTargets: [lesson.learningTargets[0].target],
      successCriteria: [lesson.successCriteria[0].criteria, lesson.successCriteria[1].criteria],
      prompt: "Write two short paragraphs. (1) Choose TWO leaders: Mohandas Gandhi, Martin Luther King Jr. or Nelson Mandela. For each one, name an action that his side took, and explain how it put pressure on the people in power. If you choose Mandela, say when he stopped relying on nonviolence alone, and why. (2) Choose ONE: King in 1967, the women of Greenham Common, or Costa Rica. Explain how they said no to war, and what they risked.",
      responseType: 'Checkpoint 1',
      skill: "Causation",
      terms: ["nonviolence", "unjust law", "pressure", "Mohandas Gandhi", "certificates", "strike", "Martin Luther King Jr.", "Montgomery", "boycott", "Nelson Mandela", "apartheid", "Defiance Campaign", "Sharpeville", "Vietnam", "Greenham Common", "Costa Rica", "because"],
      focus: ["\"They protested and then they won\" does not explain anything. What did the protest cost the people in charge?", "The two leaders faced different governments. Put a place and a date with each one.", "In part 2, a risk is something that could be lost. What could this person, group or country have lost?"]
    },
    {
      title: "Checkpoint 2: When Force Is the Answer",
      subtitle: "Checks Learning Targets 2 and 3, and Success Criteria 3 and 4.",
      cardDesc: "How one government made a conflict bigger, and why one movement attacked civilians.",
      learningTargets: [lesson.learningTargets[1].target, lesson.learningTargets[2].target],
      successCriteria: [lesson.successCriteria[2].criteria, lesson.successCriteria[3].criteria],
      prompt: "Write two paragraphs. (1) Choose ONE: Chile under Augusto Pinochet, Spain under Francisco Franco, Uganda under Idi Amin, or the buildup of weapons during the Cold War. Say what the conflict was before. Then explain how the use of force, or of more weapons, made it bigger: longer, wider, or with more people in it. (2) Choose ONE movement: Shining Path or Al-Qaeda. Explain what it wanted, why it attacked people who were not soldiers, and what came of it. In both paragraphs, show how one thing led to another.",
      responseType: 'Checkpoint 2',
      skill: "Causation",
      terms: ["coup", "Augusto Pinochet", "Salvador Allende", "secret police", "Francisco Franco", "Basque", "ETA", "Idi Amin", "Tanzania", "military-industrial complex", "Shining Path", "Peru", "Al-Qaeda", "Osama bin Laden", "terrorism", "civilians", "led to", "because"],
      focus: ["Start paragraph 1 before the violence. What were people already fighting about?", "\"After\" is not the same as \"because of.\" What did the government do that gave people a reason to fight back, or carried the fight somewhere new?", "In paragraph 2, explaining a plan is not excusing it. Who did the group want to frighten, and what did it hope they would do?"]
    }
  ];

  // ── Module 07, Evidence Lab ───────────────────────────────────────────────
  // Every card is a real document, photograph or object, or a source in its own words.
  // No AI picture and no drawing.
  lesson.evidenceLab = {
    title: 'Evidence Lab: Build and Test a Claim',
    task: 'Work this as an evidence pool, not a worksheet. Choose at least two cards from two different places that fit the claim you want to make. Name a specific detail in each, explain what you infer from it, and say whether the cards corroborate (support) or complicate one another. You do not have to use every card. End with one limitation of the evidence you used. Captions identify the source and where it came from. The conclusion is yours.',
    prompt: 'Make a claim about how people answered power after 1900, or about who was meant to be watching. Use at least two cards from two different places, and describe or quote a detail from each. Say whether your cards corroborate or complicate one another. Then say what your cards cannot show. Remember who made each one, and why.'
  };

  lesson.images = [
    {
      "title": "A Police Report, 1 December 1955",
      "label": "Police form · Montgomery, Alabama",
      "alt": "A typed police form headed Police Department, City of Montgomery. Complainant: J. F. Blake. Date and time: 12-1-55, 6:06 pm. Place: In front of Empire Theatre, on Montgomery Street. The lines for person attacked and how attacked are empty. The details say: We received a call upon arrival the bus operator said he had a colored female sitting in the white section of the bus, and would not move back. We (Day and Mixon) also saw her. The bus operator signed a warrant for her. Rosa Parks, (cf) 634 Cleveland Court. Rosa Parks (cf) was charged with chapter 6 section 11 of the Montgomery City Code.",
      "url": "../assets/images/topics/8-7/rosa-parks-police-report-1955.jpg",
      "sourceUrl": "https://www.archives.gov/education/lessons/rosa-parks",
      "caption": "Page 1 of the report on the arrest of Rosa Parks, made on the night it happened. A second page, filled in by hand, gives her age, her job and other details. The bus driver, J. F. Blake, made the complaint. \"Colored\" was a common word for Black people then, and it is offensive now. The letters \"wm\" and \"cf\" stand for \"white male\" and \"colored female.\" This Empire Theatre was in Montgomery. It is not the one in Johannesburg. US National Archives, public domain.",
      "prompt": "NOTICE which lines on the form are filled in and which are empty. What kind of crime was this form made for? NOTICE also what the officers write about the driver, and what they do not write about Rosa Parks on this page. INFER why such a dull piece of paper could help to start something large. What would you need besides this page to explain that?"
    },
    {
      "title": "Mandela Explains, 1964",
      "label": "Speech in court · quoted",
      "sourceText": [
        "\"... it would be unrealistic and wrong for African leaders to continue preaching peace and non-violence at a time when the Government met our peaceful demands with force.\"",
        "\"There is sabotage, there is guerrilla warfare, there is terrorism, and there is open revolution. We chose to adopt the first method and to exhaust it before taking any other decision.\"",
        "\"Sabotage did not involve loss of life, and it offered the best hope for future race relations.\""
      ],
      "caption": "Nelson Mandela spoke from the prisoner's dock in Pretoria, South Africa, on 20 April 1964. He was on trial for sabotage, which means damaging things such as power lines on purpose. He could have been sentenced to death. \"Guerrilla warfare\" is fighting by small groups that strike and hide. \"Exhaust\" means use up. Later attacks by the group that he helped to start did kill civilians. Text: United Nations.",
      "prompt": "NOTICE the list of four kinds of violence, and which one he says his side chose. INFER what he wanted the judge, and people outside the room, to think about his group. Does this source show that nonviolence failed, or that one government would not listen? Explain.",
      "alt": "Three quotations. \"... it would be unrealistic and wrong for African leaders to continue preaching peace and non-violence at a time when the Government met our peaceful demands with force.\" \"There is sabotage, there is guerrilla warfare, there is terrorism, and there is open revolution. We chose to adopt the first method and to exhaust it before taking any other decision.\" \"Sabotage did not involve loss of life, and it offered the best hope for future race relations.\""
    },
    {
      "title": "Around the Base, 1982",
      "label": "Photograph · Greenham Common, England",
      "alt": "Women in winter coats, hats and boots stand in a line with their backs to a high wire fence. Other women walk or wait on a muddy track beside them.",
      "url": "../assets/images/commons/embracing-the-base-greenham-common-december-1982-geograph-org-uk-75909-25d291.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Embracing_the_base%2C_Greenham_Common_December_1982_-_geograph.org.uk_-_759090.jpg",
      "caption": "12 December 1982. About 30,000 women joined hands around an air base where American nuclear missiles were going to be kept. Someone who was there took this picture and later shared it online. Photograph by ceridwen, CC BY-SA 2.0.",
      "prompt": "NOTICE where the women are standing, and what is right behind them. NOTICE also what the caption says happened that day that you cannot see in this picture. INFER who was meant to see the whole line. How might a person who supported the missiles describe the same picture?"
    },
    {
      "title": "Wanted by the Junta, September 1973",
      "label": "Newspaper notice · Santiago, Chile",
      "alt": "The top of a yellowed newspaper notice in Spanish. It says: República de Chile, Dirección General de Investigaciones. La Junta Militar de Gobierno Ordena: Ubicar y Detener a las siguientes personas.",
      "url": "../assets/images/commons/la-junta-militar-ordena-ubicar-y-detener-ce1371.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:La_Junta_Militar_ordena_UBICAR_Y_DETENER.jpg",
      "caption": "The top of a notice from the newspaper El Mercurio, 26 September 1973, two weeks after the coup. It means: \"Republic of Chile, Office of Investigations. The Military Junta of the Government orders: LOCATE AND DETAIN the following persons.\" To \"detain\" is to hold someone as a prisoner. A \"junta\" (\"hoon-tah\") is a small group of officers who rule together. A list followed, which is not in this picture. Public domain.",
      "prompt": "NOTICE who gives the order, and where it was printed. INFER what it was meant to do to the people on the list. Then INFER what it was meant to do to everybody else who read the newspaper that morning. Which of those two audiences do you think was larger?"
    },
    {
      "title": "The Eye That Cries, Lima",
      "label": "Memorial · photographed in 2017",
      "alt": "Rounded stones of different colors stand in a low gray base. Words are written on them by hand. A stone beside a white rose says Tarata, 30. The writing on the others is only partly in view. Behind them, long curved rows of smaller stones cover the ground.",
      "url": "../assets/images/commons/memorial-el-ojo-que-llora-detalle-3-1a2462.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Memorial_El_ojo_que_llora_(detalle_3).jpg",
      "caption": "Part of a memorial in Lima, the capital of Peru, to the victims of the years of violence from 1980 to 2000. The artist is Lika Mutal. Many stones carry a person's name. These larger ones carry the names of places. On Tarata, a street in Lima, Shining Path set off a car bomb in 1992. Other stones remember people who were killed by soldiers. Photograph by Lapalabranecesaria, CC BY-SA 4.0.",
      "prompt": "NOTICE the stone beside the white rose. Find its name in the caption. Who did the killing there, and who else does the caption say did some of the killing? INFER why the artist put both in one memorial. People have attacked and damaged this memorial more than once. Why might a place like this make some people angry?"
    },
    {
      "title": "Who Speaks for Muslims?",
      "label": "Two statements · quoted",
      "sourceText": [
        "Osama bin Laden and four others, February 1998: \"The ruling to kill the Americans and their allies -- civilians and military -- is an individual duty for every Muslim who can do it ...\"",
        "The chief mufti of Saudi Arabia, 15 September 2001: \"... hijacking planes, terrorizing innocent people and shedding blood, constitute a form of injustice that cannot be tolerated by Islam ...\""
      ],
      "caption": "Both are translated from Arabic. Bin Laden had no formal training in Islamic law. Saudi Arabia, the country he came from, had taken away his citizenship in 1994. A mufti is a senior expert in Islamic law, and this one was the highest in Saudi Arabia, appointed by its king. \"Constitute\" means \"are.\" Texts: Federation of American Scientists; Charles Kurzman, University of North Carolina.",
      "prompt": "NOTICE what position each speaker holds. NOTICE also that both of them say what Islam teaches. INFER whom each one wanted to reach, and what he wanted them to do or think. Why would it matter to people all over the world that the second statement came out only four days after the attacks?",
      "alt": "Two quotations. Osama bin Laden and four others, February 1998: \"The ruling to kill the Americans and their allies -- civilians and military -- is an individual duty for every Muslim who can do it ...\" The chief mufti of Saudi Arabia, 15 September 2001: \"... hijacking planes, terrorizing innocent people and shedding blood, constitute a form of injustice that cannot be tolerated by Islam ...\""
    }
  ];

})();
