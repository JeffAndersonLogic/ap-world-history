// lesson-7-8-renderer-config.js
// Topic 7.8, Mass Atrocities After 1900
// RUNTIME-AUTHORITATIVE: all College Board CED text below is verbatim from the
// AP World History: Modern CED and must not be paraphrased or truncated.
// The thematic focus is SIO (Social Interactions and Organization).
// DESIGN DECISION: Topic 7.8 has NO BeInTheRoom scenario. Students are never
// placed in a decision-making role inside a genocide. Module 09 is a Causes &
// Consequences Matrix, a structured analysis module. Students analyze as
// historians; they never role-play as participants.
// IMAGE POLICY (2026-12-28 rebuild): real photographs only, of memorials, buildings,
// objects, courts and survivors. No picture of violence or of the dead, no AI picture.
(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  lesson.collegeBoardKeyConcepts = [
    {
      "code": "Unit 7: Learning Objective H",
      "theme": "Learning Objective",
      "text": "Explain the various causes and consequences of mass atrocities in the period from 1900 to the present.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2.III.C",
      "theme": "Social Interactions and Organization",
      "text": "The rise of extremist groups in power led to the attempted destruction of specific populations, notably the Nazi killing of the Jews in the Holocaust during World War II, and to other atrocities, acts of genocide, or ethnic violence.",
      "illustrativeExamples": [
        "Armenians in the Ottoman Empire during and after World War I",
        "Cambodia during the late 1970s",
        "Tutsi in Rwanda in the 1990s",
        "Ukraine in the Soviet Union in the 1920s and 1930s"
      ]
    }
  ];

  lesson.first10 = {
    ...lesson.first10,
    title: 'First & 10: A Crime Without a Name',
    embedUrl: 'first-and-10-topic-7-8-mass-atrocities-capture.html?v=response-id-fix-v1',
    note: 'Read the First & 10, answer the three questions and rate your confidence, then return to the 7.8 lesson path. It is hard to read. Take your time.'
  };

  lesson.classPresentation = {
    title: 'Class Slides: A Crime Without a Name',
    desc: 'In 1921 a young student asked why the killing of a million people was a lesser crime than the killing of one. Follow his question through five mass atrocities, a word, a law and a courtroom. For each case ask two things: why this group, and why then?',
    url: 'presentation-topic-7-8-student.html'
  };

  lesson.map = {
    ...lesson.map,
    key: [
      { label: 'Before the Genocide Convention', detail: 'The Armenians in the Ottoman Empire, from 1915. Ukraine in the Soviet Union, 1932 and 1933. The Holocaust: mass murder from 1941 to 1945, after years of persecution.' },
      { label: 'After the Convention', detail: 'Cambodia under the Khmer Rouge, 1975 to 1979. Rwanda, April to July 1994.' },
      { label: 'Courts', detail: 'Nuremberg, Germany: Nazi leaders on trial, 1945 to 1946. Arusha, Tanzania: the United Nations court for Rwanda, which gave its first verdict in 1998. Phnom Penh: a Cambodian court with UN help found two old Khmer Rouge leaders guilty of genocide in 2018. The Hague, in the Netherlands: the International Criminal Court, which opened in 2002 and cannot try older crimes.' }
    ]
  };

  const COMMONS = '../assets/images/commons/';
  lesson.stableImages = {
    map: lesson.map.url,
    first10: COMMONS + 'raphael-lemkin-photograph-6-ff1aaa.jpg',
    contentDelivery: COMMONS + 'armenian-genocide-memorial-complex-landscape-in-the-morning-after-comm-5a75fe.jpg',
    beSurreal: '../assets/images/module-art/unit-7/topic-7-8/besurreal.svg',
    skill: COMMONS + 'gacaca-trial-58adc0.jpg',
    checkpoint1: COMMONS + 'wielka-synagoga-w-warszawie-przed-1898-4f97be.jpg',
    evidence: COMMONS + 'ringelblum-archive-milk-churn-ushmm-1d437f.jpg',
    source: COMMONS + 'nuremberg-trials-looking-down-on-defendants-dock-circa-1945-1946-nara-fffe03.jpg',
    matrix: COMMONS + 'kigali-memorial-centre-5-b318c2.jpg',
    checkpoint2: COMMONS + 'grounds-of-kigali-genocide-memorial-with-city-in-the-distance-kigali-r-42949c.jpg'
  };

  lesson.beSurreal = {
    title: 'BeSurreal: The Senator Who Would Not Stop',
    text: 'The United Nations passed the Genocide Convention in December 1948. The United States signed it two days later. But for the United States to join, the Senate had to vote yes, and year after year it did not. On 11 January 1967 a senator from Wisconsin named William Proxmire stood up and called this a "national shame." He promised to give a speech about the treaty every day that the Senate met until it voted. "I thought we could get [the treaty approved] in a year or two," he said later. It took nineteen years and more than 3,000 speeches. The Senate voted yes on 19 February 1986. A law to carry out the treaty took two more years, so the United States joined in 1988, forty years after the Convention was passed. A reporter asked what Proxmire would talk about now. "I\'m going to look around for something else," he said.',
    prompt: 'Is one person giving the same kind of speech more than 3,000 times a waste of time, or a way to change something? Use one other person from this topic, such as Raphael Lemkin or Dawid Graber, to explain your answer in two or three sentences.'
  };

  lesson.skillBuilder = {
    label: 'Making Connections practice: how one development is related to another',
    title: 'What Comes After "Because"? 1948 and 1998',
    intro: 'In class you joined two events with this sentence: "... is connected to ... because ..." Now do it with two events that are fifty years apart. Putting them in time order is not enough. You have to say how the first one led to the second, or made it possible.',
    steps: [
      { label: 'The first event', text: 'December 1948. The United Nations passes the Genocide Convention. Article 4 says: "Persons committing genocide ... shall be punished, whether they are constitutionally responsible rulers [the leaders of a government], public officials or private individuals."' },
      { label: 'The second event', text: 'September 1998. A United Nations court finds Jean-Paul Akayesu guilty of genocide. He had been the mayor of a town in Rwanda in 1994. The judges say that he acted "with the specific intent to destroy the Tutsi group, as such."' },
      { label: 'Find the link', text: 'Read the two quotations side by side. Which words in the first one describe a man like Akayesu? An Ottoman court sentenced Talaat Pasha in 1919, but he had fled, and no law between countries named his crime. What was different by 1998?' },
      { label: 'Test your link', text: 'Read your sentence without the part after "because." If nothing is lost, the link is too weak. "Because it happened later" is a date, not a link.' }
    ],
    prompt: 'Finish this sentence, and then add one more sentence that explains it: "The Genocide Convention of 1948 is connected to the verdict against Akayesu in 1998 because ..." Then write one sentence about a limit. What did the Convention not do for the people of Rwanda in 1994?'
  };

  lesson.checkpoints = [
    {
      title: 'Checkpoint 1: Why This Group? Why Then?',
      subtitle: 'Checks Learning Targets 1 and 2 and Success Criteria 1 and 2.',
      cardDesc: 'The causes of the Holocaust and of one other mass atrocity, and how the causes were different.',
      learningTargets: [lesson.learningTargets[0].target, lesson.learningTargets[1].target],
      successCriteria: [lesson.successCriteria[0].criteria, lesson.successCriteria[1].criteria],
      prompt: 'First, explain how the Nazis moved from lies and laws to the mass murder of the Jews of Europe, and what the war made possible. Then choose ONE other case: the Armenians, Ukraine, Cambodia or Rwanda. Explain why that group was attacked, and why it happened at that time. Finish by saying ONE way the causes of your second case were different from the causes of the Holocaust.',
      responseType: 'Checkpoint 1',
      terms: ['extremist', 'antisemitism', 'Reich Citizenship Law', 'Holocaust', 'ghetto', 'World War II', 'Young Turks', 'deportation', 'blacklist', 'intent', 'Khmer Rouge', 'Tutsi', 'Hutu extremists', 'identity card'],
      focus: ['For the Holocaust, name one step before the war and say what it did to people.', 'Say what changed when the war began.', 'For your second case, answer both questions: why this group, and why then.', 'Say what was different. "It was the same" is not an answer here.']
    },
    {
      title: 'Checkpoint 2: What Followed',
      subtitle: 'Checks Learning Target 3 and Success Criteria 3.',
      cardDesc: 'What mass atrocities did to people and to the law, and how one event is connected to another.',
      learningTargets: [lesson.learningTargets[2].target],
      successCriteria: [lesson.successCriteria[2].criteria],
      prompt: 'First, explain TWO things that followed from mass atrocities after 1900: ONE for the people who lived through them, and ONE for law or courts. Use a specific example for each. Then make a connection. Choose two events from this topic that were not joined for you in class or in the Skill Builder, and explain how the first one led to the second or made it possible. Give a reason after the word "because."',
      responseType: 'Checkpoint 2',
      skill: 'Causation',
      terms: ['survivors', 'orphans', 'memorial', 'buried archive', 'Nuremberg', 'genocide', 'Raphael Lemkin', 'Genocide Convention', 'Akayesu', 'gacaca', 'International Criminal Court', 'prevent', 'punish'],
      focus: ['Name one consequence for people, with an example.', 'Name one consequence for law or courts, with an example.', 'Join two events. After "because," give a link, not only a date.']
    }
  ];

  // ── Matrix module render function ─────────────────────────────────────────────
  // Replaces BeInTheRoom for Topic 7.8. Students analyze as historians; they
  // never role-play as participants in a genocide. The table asks the questions
  // and never prints the answers: students fill it in from their class chart.

  window.renderMatrix = function() {
    var canvasNote = lesson.meta.canvasSubmissionNote || 'Organize your thinking here, submit your final work in Canvas.';
    var cs = 'padding:.6rem .8rem;border:1px solid var(--gunmetal-gray,#3E4447);color:var(--warm-paper,#F5F0E7);line-height:1.55;vertical-align:top;';
    var th = 'padding:.65rem .8rem;text-align:left;border:1px solid var(--gunmetal-gray,#3E4447);font-weight:700;letter-spacing:.08em;text-transform:uppercase;';
    var heads = ['Case', 'Who held power?', 'Why this group?', 'Why then?', 'What followed?'];
    var cases = ['The Armenians, 1915', 'Ukraine, 1932 and 1933', 'The Holocaust, 1933 to 1945', 'Cambodia, 1975 to 1979', 'Rwanda, 1994'];
    return '<div class="component-note"><strong>Causes &amp; Consequences Matrix</strong><br>Use the chart you made in class, or copy this one onto paper. Fill it in from the First &amp; 10 and the class slides. A few words in each box are enough. The last column is new: what followed for the people, for a court or for the law?</div>' +
      '<div style="overflow-x:auto;margin:1rem 0;" tabindex="0" role="region" aria-label="Blank causes and consequences chart">' +
      '<table style="width:100%;min-width:640px;border-collapse:collapse;font-family:var(--font-ui,Montserrat,sans-serif);font-size:.85rem;">' +
      '<thead><tr style="background:var(--charcoal-steel,#2B2F31);color:var(--antique-gold,#C9A46A);">' +
      heads.map(function(h) { return '<th scope="col" style="' + th + '">' + h + '</th>'; }).join('') +
      '</tr></thead><tbody>' +
      cases.map(function(c) { return '<tr><th scope="row" style="' + cs + 'text-align:left;font-weight:700;">' + c + '</th>' + ('<td style="' + cs + '"></td>').repeat(4) + '</tr>'; }).join('') +
      '</tbody></table></div>' +
      '<div class="prompt-box" style="margin-top:1.25rem;">' +
      '<h3>Read Down, Then Across</h3>' +
      '<p>Read down one column of your chart. Write one way that two of the cases are alike and one way that they are different. Then choose one row and explain how something in its last column followed from what is in the other boxes.</p>' +
      '<textarea class="response-area" id="matrix-response" data-response-type="Matrix Analysis" placeholder="Reading down the column ..., two cases are alike because... They are different because... In the row for ..., ... followed because..."></textarea>' +
      '<div class="tool-row">' +
      '<button class="btn" type="button" onclick="saveDraft(\'matrix-response\')">Save Draft</button>' +
      '<button class="btn secondary" type="button" onclick="copyResponse(\'matrix-response\')">Copy Response</button>' +
      '</div>' +
      '<div id="matrix-response-result" class="check-result"></div>' +
      '<p class="canvas-note">' + canvasNote + '</p>' +
      '</div>';
  };

  // ── Custom 10-module grid ─────────────────────────────────────────────────────
  // Module 09 is the Causes & Consequences Matrix (replaces BeInTheRoom).
  // Functions like renderMap, renderFirst10, etc. are defined in the shared
  // renderer which loads after this config; the closures below defer lookup to
  // call time so the references resolve correctly.

  lesson.modules = [
    { id: 'map', label: 'Module 01', title: 'Map & Geography Check', desc: 'Connect geography to historical development.', img: lesson.stableImages.map, render: function() { return renderMap(); } },
    { id: 'first10', label: 'Module 02', title: 'First & 10 Reading', desc: 'Narrative foundation for the topic.', img: lesson.stableImages.first10, render: function() { return renderFirst10(); } },
    { id: 'contentdelivery', label: 'Module 03', title: 'Content Delivery', desc: 'Jump down to the main concept-card section.', img: lesson.stableImages.contentDelivery, jump: '#lecture' },
    { id: 'besurreal', label: 'Module 04', title: 'BeSurreal', desc: 'One senator, one treaty and more than 3,000 speeches.', img: lesson.stableImages.beSurreal, render: function() { return renderBeSurreal(); } },
    { id: 'skill', label: 'Module 05', title: 'AP Skill Builder', desc: (lesson.skillBuilder && lesson.skillBuilder.label) || 'Making Connections practice.', img: lesson.stableImages.skill, render: function() { return renderSkill(); } },
    { id: 'checkpoint1', label: 'Module 06', title: 'Checkpoint 1', desc: (lesson.checkpoints && lesson.checkpoints[0] && lesson.checkpoints[0].cardDesc) || 'First checkpoint.', img: lesson.stableImages.checkpoint1, render: function() { return renderCheckpoint(lesson.checkpoints[0], 'checkpoint-one-response'); } },
    { id: 'evidence', label: 'Module 07', title: 'Evidence Lab', desc: 'Real documents and one buried object. Build a claim and test it.', img: lesson.stableImages.evidence, render: function() { return renderEvidence(); } },
    { id: 'source', label: 'Module 08', title: 'Primary Source', desc: 'Read four articles of the Genocide Convention.', img: lesson.stableImages.source, render: function() { return renderPrimarySource(); } },
    { id: 'matrix', label: 'Module 09', title: 'Causes & Consequences Matrix', desc: 'Compare five cases in one chart, down and across.', img: lesson.stableImages.matrix, render: function() { return renderMatrix(); } },
    { id: 'checkpoint2', label: 'Module 10', title: 'Checkpoint 2', desc: (lesson.checkpoints && lesson.checkpoints[1] && lesson.checkpoints[1].cardDesc) || 'Final checkpoint.', img: lesson.stableImages.checkpoint2, render: function() { return renderCheckpoint(lesson.checkpoints[1], 'checkpoint-two-response'); } }
  ];


  // ── Module 07, Evidence Lab ───────────────────────────────────────────────
  // Every card is a document in its own words or a real object. Photographs of
  // atrocity are deliberately not used here.
  lesson.evidenceLab = {
    title: 'Evidence Lab: Build and Test a Claim',
    task: "Work this as an evidence pool, not a worksheet. Choose at least two cards that fit the claim you want to make: one that helps explain why a mass atrocity happened, and one that shows what people or courts did about it. Name a specific detail in each, explain what you infer from it, and say whether the cards corroborate (support) or complicate one another. You do not have to use every card. End with one limitation of the evidence you used. Captions identify the source and where it came from. The conclusion is yours.",
    prompt: 'Make a claim about mass atrocities after 1900: why one happened, and what followed. Use at least one card about a cause and one card about what people or courts did, and quote or describe a detail from each. Say whether your cards corroborate or complicate one another. Then say what your cards cannot show. Remember who made each one, and why.'
  };

  lesson.images = [
    {
      title: 'The Ottoman Empire: An Ambassador Writes Home, 1915',
      label: 'Telegram · Constantinople, 16 July 1915 · quoted',
      alt: 'Two passages from a telegram. First: “... from harrowing reports of eye witnesses it appears that a campaign of race extermination is in progress under a pretext of reprisal against rebellion.” Second: “Protests as well as threats are unavailing ...”',
      sourceText: [
        '"... from harrowing reports of eye witnesses it appears that a campaign of race extermination is in progress under a pretext of reprisal against rebellion."',
        '"Protests as well as threats are unavailing ..."'
      ],
      caption: 'From a telegram by Henry Morgenthau, the American ambassador to the Ottoman Empire, to the State Department in Washington. "Extermination" means killing off a whole group. A "pretext" is a false reason that hides the real one. "Reprisal" means striking back. "Unavailing" means they do not work. The United States was not in the war in 1915. U.S. National Archives.',
      prompt: 'NOTICE the word "pretext." What reason was the Ottoman government giving, and what does Morgenthau think of it? INFER why it matters that his country was not in the war. Where does he say his information comes from? What other evidence would you want?'
    },
    {
      title: 'The Soviet Union: An Order About Hungry People, 1933',
      label: 'Government order · Moscow, 22 January 1933 · quoted',
      alt: 'Two passages from an order. First: “... do not doubt that this flight of villagers, like the exodus from Ukraine last year, have been organized by enemies of Soviet rule ...” Second: “... to prevent the mass flight of peasants from Ukraine to other regions ...”',
      sourceText: [
        '"... do not doubt that this flight of villagers, like the exodus from Ukraine last year, have been organized by enemies of Soviet rule ..."',
        '"... to prevent the mass flight of peasants from Ukraine to other regions ..."'
      ],
      caption: 'Two passages from an order signed by Vyacheslav Molotov and Joseph Stalin, translated from Russian. "Exodus" means many people leaving at once. The second passage tells officials what to do. Printed in Holodomor of 1932-33 in Ukraine (2008).',
      prompt: 'NOTICE who the order blames for people leaving their villages. INFER what the leaders knew, and what this order would mean for a hungry family. Historians argue about whether the government meant to destroy Ukrainians as a people. What in these lines could each side use? What do they leave out?'
    },
    {
      title: 'Nazi Germany: Who Is a Citizen? 1935',
      label: 'Law · Germany, 15 September 1935 · quoted',
      alt: 'Two passages from a law. First: “A Reich citizen is a subject of the state who is of German or related blood ...” Second: “The Reich citizen is the sole bearer of full political rights in accordance with the law.”',
      sourceText: [
        '"A Reich citizen is a subject of the state who is of German or related blood ..."',
        '"The Reich citizen is the sole bearer of full political rights in accordance with the law."'
      ],
      caption: 'From Article 2 of the Reich Citizenship Law. "Reich" was the name for the German state. "Sole bearer" means the only one who has them. Translation: United States Holocaust Memorial Museum. Most Jews in Germany had been citizens until this law.',
      prompt: 'NOTICE what a person now needs in order to be a citizen. INFER what a family could no longer do after this law. Mass murder began six years later. What does this law help you explain about how it became possible, and what can it not prove by itself?'
    },
    {
      title: 'Warsaw: A Milk Can That Held the Truth',
      alt: 'A large rusted metal milk can with a lid and a handle, standing on a white base in a museum in front of a brick wall',
      url: '../assets/images/commons/ringelblum-archive-milk-churn-ushmm-1d437f.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ringelblum_archive_milk_churn_(USHMM).jpg',
      caption: 'One of the milk cans in which Jews in the Warsaw ghetto hid their secret archive. It was dug up in December 1950. Another part of the archive had been buried earlier, in metal boxes, in August 1942. Dawid Graber, 19 years old, helped bury those boxes and left a note with them: "What we were unable to cry and shriek out to the world we buried in the ground." Photographed at the United States Holocaust Memorial Museum in 2023 by Brigade Piron. CC BY 3.0.',
      prompt: 'NOTICE what kind of object this is and what has happened to its metal. INFER why people who had very little food or time spent both on collecting papers. Who did they hope would read them? Would you call this resistance? Why?'
    },
    {
      title: 'Rwanda: A Warning, Three Months Before',
      label: 'United Nations cable · Kigali, 11 January 1994 · quoted',
      alt: 'Two passages in capital letters. First: “... has trained 1700 men in RGF military camps outside the capital.” Second: “Since UNAMIR mandate he has been ordered to register all Tutsi in Kigali. He suspects it is for their extermination.”',
      sourceText: [
        '"... HAS TRAINED 1700 MEN IN RGF MILITARY CAMPS OUTSIDE THE CAPITAL."',
        '"SINCE UNAMIR MANDATE HE HAS BEEN ORDERED TO REGISTER ALL TUTSI IN KIGALI. HE SUSPECTS IT IS FOR THEIR EXTERMINATION."'
      ],
      caption: 'From a cable by General Roméo Dallaire of Canada, who led the UN force in Rwanda, to UN headquarters in New York. The first passage is about a militia called the Interahamwe. "RGF" is the Rwandan government\'s army. "He" is an informer who trained the militia. "UNAMIR" was the UN force. Dallaire told New York that he planned to seize hidden weapons within 36 hours. He was told that his orders did not allow it. National Security Archive, Washington.',
      prompt: 'NOTICE where the men were trained, and the word "register." Rwandans already carried identity cards that named their group. INFER why someone would also want a list. If you had read this cable in New York in January 1994, what would you have wanted to check? What does the cable make harder for anyone to say afterward?'
    },
    {
      title: 'Rwanda: A Verdict, 1998',
      label: 'Court judgment · Arusha, Tanzania, 2 September 1998 · quoted',
      alt: 'Two passages from a judgment. First: “... the systematic checking of identity cards indicating the ethnic group of their holders, allowed the separation of Hutu from Tutsi ...” Second: “... these various acts were committed by Akayesu with the specific intent to destroy the Tutsi group, as such.”',
      sourceText: [
        '"... the systematic checking of identity cards indicating the ethnic group of their holders, allowed the separation of Hutu from Tutsi ..."',
        '"... these various acts were committed by Akayesu with the specific intent to destroy the Tutsi group, as such."'
      ],
      caption: 'From the judgment against Jean-Paul Akayesu by the International Criminal Tribunal for Rwanda, a court the United Nations set up. In 1994 he was the mayor of a Rwandan town called Taba, with power over its police. It was the first time an international court had found anyone guilty of genocide.',
      prompt: 'The first passage is about roadblocks on Rwanda\'s roads. NOTICE the words "specific intent" in the second. Where have you seen the word "intent" in this lesson? INFER why the judges had to say more than that he did terrible things. The verdict came four years after the killing. What can a verdict do for the people of Taba, and what can it not do?'
    }
  ];

})();
