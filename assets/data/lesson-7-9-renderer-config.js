// lesson-7-9-renderer-config.js
// Topic 7.9, Causation in Global Conflict
// RUNTIME-AUTHORITATIVE: all College Board CED text below is verbatim from the
// AP World History: Modern CED (scripts/lib/ced-source/unit-7.js, p. 138) and
// must not be paraphrased or truncated. The CED prints no thematic focus and no
// illustrative examples for 7.9, and five review Key Concepts.
// Rebuilt 2026-12-29 from docs/TOPIC-7-9-STORY-DRAFT.md.
// Module 09: a unit's summary topic never gets a BeInTheRoom scenario (Jeff,
// 2026-11-11), so it is the Causation Matrix: a blank chart and one question.
(() => {
  const lesson = window.BEHISTORICAL_LESSON;
  if (!lesson) return;

  lesson.collegeBoardKeyConcepts = [
    {
      "code": "Unit 7: Learning Objective I",
      "theme": "Learning Objective",
      "text": "Explain the relative significance of the causes of global conflict in the period 1900 to the present.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.1",
      "theme": "Unit 7 Review",
      "text": "Rapid advances in science and technology altered the understanding of the universe and the natural world and led to advances in communication, transportation, industry, agriculture, and medicine.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2",
      "theme": "Unit 7 Review",
      "text": "Peoples and states around the world challenged the existing political and social order in varying ways, leading to unprecedented worldwide conflicts.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2.I",
      "theme": "Unit 7 Review",
      "text": "The West dominated the global political order at the beginning of the 20th century, but both land-based and maritime empires gave way to new states by the century's end.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2.I.A",
      "theme": "Unit 7 Review",
      "text": "The older, land-based Ottoman, Russian, and Qing empires collapsed due to a combination of internal and external factors. These changes in Russia eventually led to communist revolution.",
      "illustrativeExamples": []
    },
    {
      "code": "KC-6.2.II.D",
      "theme": "Unit 7 Review",
      "text": "States around the world challenged the existing political and social order, including the Mexican Revolution that arose as a result of political crisis.",
      "illustrativeExamples": []
    }
  ];

  lesson.first10 = {
    ...lesson.first10,
    title: 'First & 10: The Same Railway Car, Twice',
    embedUrl: 'first-and-10-topic-7-9-causation-global-conflict-capture.html?v=response-id-fix-v1',
    note: 'Read the First & 10, answer the three questions and rate your confidence, then return to the 7.9 lesson path.'
  };

  lesson.classPresentation = {
    title: 'Class Slides: The Same Railway Car, Twice',
    desc: 'In 1918 Germany signed the end of its war in a railway car in a French forest. In 1940 Hitler made France sign its defeat in the same car. Give every cause of the two wars a job, put it through three tests, and build a claim that can stand up to the other side.',
    url: 'presentation-topic-7-9-student.html'
  };

  lesson.map = {
    ...lesson.map,
    key: [
      { label: 'Green: before the first war', detail: 'Morocco, where Germany challenged France in 1905 and 1911. The Balkans, where the Ottomans lost nearly all their land in Europe in 1912 and 1913.' },
      { label: 'Purple: invasions of the 1930s', detail: 'Manchuria, by Japan in 1931. Ethiopia, by Italy in 1935. Poland, by Germany in 1939, which began the war in Europe.' },
      { label: 'Tan: never a world war', detail: 'Mexico, where a political crisis in 1910 became a revolution.' },
      { label: 'The dot: both wars', detail: 'Compiègne, France: the railway car, 1918 and 1940.' }
    ]
  };

  const COMMONS = '../assets/images/commons/';
  lesson.stableImages = {
    map: lesson.map.url,
    first10: COMMONS + 'fochs-railway-car-second-time-around-1940-5b5c3d.jpg',
    contentDelivery: COMMONS + 'armisticetrain-8067df.jpg',
    beSurreal: COMMONS + 'kellogg-briand-pen-cd0d72.jpg',
    skill: COMMONS + 'kladderadatsch-1914-der-stanker-e4941e.png',
    checkpoint1: COMMONS + 'bundesarchiv-bild-146-1976-033-23-unruhen-vor-dem-arbeitsamt-nordost-i-a7c577.jpg',
    evidence: COMMONS + 'ammoniak-reaktor-1913-oppau-retuschiert-060be9.jpg',
    source: COMMONS + 'w-e-b-william-edward-burghardt-du-bois-1868-1963-lccn2003681451-419956.jpg',
    causationMatrix: '../assets/images/module-art/unit-7/topic-7-9/causationmatrix.svg',
    checkpoint2: COMMONS + 'yalta-conference-churchill-roosevelt-stalin-b-w-ac0276.jpg'
  };

  lesson.skillBuilder = {
    label: 'Argumentation practice: corroborate, qualify and modify a claim',
    title: 'Let the Evidence Argue Back',
    intro: 'In class you watched one claim get tested: "Competition for empire mattered most." Now test a different one yourself. First, an everyday example. Someone says, "Our team lost because of the referee." You could find more evidence that agrees: two bad calls. You could find evidence that argues back: we missed nine free throws. Then you rewrite it: "Two bad calls hurt us, but we lost because we missed nine free throws." The last sentence is the strongest, because it has already answered the other side.',
    steps: [
      { label: 'The claim to test', text: '"The most significant cause of global conflict was the rise of dictators, because they chose war."' },
      { label: 'Corroborate', text: 'Find evidence that agrees. Look at the 1930s. What did Hitler tell his commanders in November 1937? What did Mussolini, the dictator of Italy, order in 1935?' },
      { label: 'Qualify', text: 'Find evidence that argues back. The claim says "global conflict," and there were two world wars. Who made the choices in July 1914? Were the leaders of those countries dictators like Hitler?' },
      { label: 'Modify', text: 'Rewrite the claim so that it fits both. Words that help: "in the 1930s," "in both wars," "but," "especially," "only when."' }
    ],
    prompt: 'Write three things. 1. ONE piece of evidence that agrees with the claim. 2. ONE piece of evidence that argues back. 3. The claim, rewritten to fit both pieces of evidence. Then finish this sentence: "My new claim is stronger because ..."'
  };

  lesson.checkpoints = [
    {
      title: 'Checkpoint 1: Two Wars, Two Causes, Two Jobs',
      subtitle: 'Checks Learning Targets 1 and 2 and Success Criteria 1 and 2.',
      cardDesc: 'One cause of each world war, the job it did, and what was new the second time.',
      learningTargets: [lesson.learningTargets[0].target, lesson.learningTargets[1].target],
      successCriteria: [lesson.successCriteria[0].criteria, lesson.successCriteria[1].criteria],
      prompt: 'First, choose ONE cause of World War I and ONE cause of World War II. For each, say which job it did (built the pressure, opened the door, chose war, or made the war bigger). Then use specific evidence to explain HOW it did that job. Your board has the evidence; the explanation is yours. Next, compare the two wars. Name ONE cause that was there before both, and ONE cause that was new before the second. Explain why the new one could not have caused the first war.',
      responseType: 'Checkpoint 1',
      terms: ['competition for empire', 'nationalism', 'alliance', 'Morocco', 'Balkans', 'Sarajevo', 'Manchuria', 'Ethiopia', 'Treaty of Versailles', 'Great Depression', 'extremist government', 'ammonia'],
      focus: ['Name the job, then prove it with a person, a place, a date or a number. Then say how: "This helped bring on the war because ..."', 'For the cause that was there both times, give evidence from both wars.', 'For the new cause, think about when it began.']
    },
    {
      title: 'Checkpoint 2: Your Cause, Your Claim',
      subtitle: 'Checks Learning Target 3 and Success Criteria 3, and Unit 7 Learning Objective I.',
      cardDesc: 'Your own claim that one cause mattered more than another, tested against evidence that argues back.',
      learningTargets: [lesson.learningTargets[2].target],
      successCriteria: [lesson.successCriteria[2].criteria],
      prompt: 'In class we argued for competition for empire. Now build a claim of your own. Choose a DIFFERENT cause of global conflict since 1900. Claim that it mattered MORE than one other cause, and say why. Give two pieces of specific evidence that agree. Then give one piece of evidence that argues back, and answer it. End by rewriting your claim so that it fits all of your evidence.',
      responseType: 'Checkpoint 2',
      skill: 'Causation',
      terms: ['relative significance', 'nationalism', 'alliance', 'old orders', 'Treaty of Versailles', 'Great Depression', 'extremist government', 'science and technology', 'corroborate', 'qualify', 'modify'],
      focus: ['Say more than what: your cause, and the cause it beats.', 'Use evidence from both wars if your cause was there both times. If it was not, say so before someone else does.', 'If you take your cause away, what might have changed? Write "might" or "probably."', 'Your last sentence should be different from your first one.']
    }
  ];

  // ── Module 09, the Causation Matrix ─────────────────────────────────────────
  // The table asks the questions and never prints the answers: students fill it
  // in from the board they built in class.
  window.renderCausationMatrix = function() {
    var canvasNote = lesson.meta.canvasSubmissionNote || 'Organize your thinking here, submit your final work in Canvas.';
    var cs = 'padding:.6rem .8rem;border:1px solid var(--gunmetal-gray,#3E4447);color:var(--warm-paper,#F5F0E7);line-height:1.55;vertical-align:top;';
    var th = 'padding:.65rem .8rem;text-align:left;border:1px solid var(--gunmetal-gray,#3E4447);font-weight:700;letter-spacing:.08em;text-transform:uppercase;';
    var heads = ['Cause', 'Its job', 'First war?', 'Second war?', 'Take it away?', 'My rank'];
    var causes = ['Old orders breaking', 'Competition for empire', 'Nationalism and alliances', 'Weak peace and hard times', 'Governments choosing war', 'Science and technology'];
    return '<div class="component-note"><strong>Causation Matrix</strong><br>Use the board you made in class, or copy this one onto paper. A few words in each box are enough. The last column is new: rank the causes from 1 (mattered most) to 6.</div>' +
      '<div style="overflow-x:auto;margin:1rem 0;" tabindex="0" role="region" aria-label="Blank causation chart">' +
      '<table style="width:100%;min-width:680px;border-collapse:collapse;font-family:var(--font-ui,Montserrat,sans-serif);font-size:.85rem;">' +
      '<thead><tr style="background:var(--charcoal-steel,#2B2F31);color:var(--antique-gold,#C9A46A);">' +
      heads.map(function(h) { return '<th scope="col" style="' + th + '">' + h + '</th>'; }).join('') +
      '</tr></thead><tbody>' +
      causes.map(function(c) { return '<tr><th scope="row" style="' + cs + 'text-align:left;font-weight:700;">' + c + '</th>' + ('<td style="' + cs + '"></td>').repeat(5) + '</tr>'; }).join('') +
      '</tbody></table></div>' +
      '<div class="prompt-box" style="margin-top:1.25rem;">' +
      '<h3>Rank Them, Then Change the Question</h3>' +
      '<p>Write your top two causes and say which test put them there. Now change the question. Rank the causes for the first war only. Which cause moves the most, and why? What does that tell you about the word "relative"?</p>' +
      '<textarea class="response-area" id="matrix-synthesis-response" data-response-type="Matrix Analysis" placeholder="My top two causes are... The test that put them there was... For the first war only, the cause that moves most is... because..."></textarea>' +
      '<div class="tool-row">' +
      '<button class="btn" type="button" onclick="saveDraft(\'matrix-synthesis-response\')">Save Draft</button>' +
      '<button class="btn secondary" type="button" onclick="copyResponse(\'matrix-synthesis-response\')">Copy Response</button>' +
      '</div>' +
      '<div id="matrix-synthesis-response-result" class="check-result"></div>' +
      '<p class="canvas-note">' + canvasNote + '</p>' +
      '</div>';
  };

  // ── Custom 10-module grid ─────────────────────────────────────────────────────
  // renderMap, renderFirst10 and the rest live in the shared renderer, which
  // loads after this config; the closures defer the lookup to call time.
  lesson.modules = [
    { id: 'map', label: 'Module 01', title: 'Map & Geography Check', desc: 'Connect geography to historical development.', img: lesson.stableImages.map, render: function() { return renderMap(); } },
    { id: 'first10', label: 'Module 02', title: 'First & 10 Reading', desc: 'Narrative foundation for the topic.', img: lesson.stableImages.first10, render: function() { return renderFirst10(); } },
    { id: 'contentdelivery', label: 'Module 03', title: 'Content Delivery', desc: 'Jump down to the main concept-card section.', img: lesson.stableImages.contentDelivery, jump: '#lecture' },
    { id: 'besurreal', label: 'Module 04', title: 'BeSurreal', desc: 'The day fifteen governments promised to give up war.', img: lesson.stableImages.beSurreal, render: function() { return renderBeSurreal(); } },
    { id: 'skill', label: 'Module 05', title: 'AP Skill Builder', desc: lesson.skillBuilder.label, img: lesson.stableImages.skill, render: function() { return renderSkill(); } },
    { id: 'checkpoint1', label: 'Module 06', title: 'Checkpoint 1', desc: lesson.checkpoints[0].cardDesc, img: lesson.stableImages.checkpoint1, render: function() { return renderCheckpoint(lesson.checkpoints[0], 'checkpoint-one-response'); } },
    { id: 'evidence', label: 'Module 07', title: 'Evidence Lab', desc: 'Six causes, six real sources. Build a claim and test it.', img: lesson.stableImages.evidence, render: function() { return renderEvidence(); } },
    { id: 'source', label: 'Module 08', title: 'Primary Source', desc: 'In 1915 W. E. B. Du Bois looks past the Balkans for a deeper cause of World War I.', img: lesson.stableImages.source, render: function() { return renderPrimarySource(); } },
    { id: 'matrix', label: 'Module 09', title: 'Causation Matrix', desc: 'Rank six causes in one chart, then change the question.', img: lesson.stableImages.causationMatrix, render: function() { return window.renderCausationMatrix(); } },
    { id: 'checkpoint2', label: 'Module 10', title: 'Checkpoint 2', desc: lesson.checkpoints[1].cardDesc, img: lesson.stableImages.checkpoint2, render: function() { return renderCheckpoint(lesson.checkpoints[1], 'checkpoint-two-response'); } }
  ];

  // ── Module 07, Evidence Lab: one card per cause on the board ────────────────
  // Every card is a document in its own words or a real photograph or map.
  lesson.evidenceLab = {
    title: 'Evidence Lab: Build and Test a Claim',
    task: 'There are six cards, one for each cause you weighed in class. Work this as an evidence pool, not a worksheet. Choose at least two cards that show different causes. Name a specific detail in each, explain what you infer from it, and say whether the cards corroborate (support) or complicate one another. You do not have to use every card. End with one limitation of the evidence you used. Captions identify the source and where it came from. The conclusion is yours.',
    prompt: 'Make a claim that one cause of global conflict mattered more than another. Use at least two cards that show different causes, and quote or describe a detail from each. Say which job each cause did: built the pressure, opened the door, chose war, or made the war bigger. Then say which card argues back against your claim, and what your cards cannot show.'
  };

  lesson.images = [
    {
      title: 'The Balkans after the Ottomans lost them, about 1914',
      alt: 'A colored wall map titled Les Balkans, in French. Hungary and Bosnia are yellow at the top left, Serbia is brown in the center, Romania pink, Bulgaria yellow, Greece green, Albania orange, and the Ottoman Empire, brown, holds a small corner of Europe and the land across the water.',
      url: '../assets/images/commons/pre-world-war-i-map-of-the-balkan-peninsula-showing-the-borders-after-826663.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pre-World_War_I_map_of_the_Balkan_peninsula_showing_the_borders_after_the_treaty_of_Treaty_of_Bucharest_in_1913.jpg',
      caption: 'Les Balkans, a Belgian wall map (second edition, Perin, Brussels, about 1914), showing the borders after the Balkan Wars of 1912 and 1913. The names are in French: Serbie is Serbia and Turquie is the Ottoman Empire. Hongrie (Hungary) and Bosnie (Bosnia), top left, belonged to Austria-Hungary. Public domain.',
      prompt: 'NOTICE how small a corner of Europe the Ottoman Empire (Turquie) still holds, on the right side of the map. Find Serbia (Serbie) in the center, and what lies to the north and west of it. INFER what door an old empire\'s retreat opened here, and who might see a danger in it. What can a map of borders not tell you about why leaders went to war?'
    },
    {
      title: 'An emperor speaks to the League of Nations, 1936',
      label: 'Speech · Geneva, 30 June 1936 · quoted',
      alt: 'Three passages from a speech. First: “It is the value of promises made to small States that their integrity and their independence shall be respected and ensured.” Second: “Should it happen that a strong Government finds it may with impunity destroy a weak people, then the hour strikes for that weak people to appeal to the League of Nations to give its judgment in all freedom.” Third: “God and history will remember your judgment.”',
      sourceText: [
        '"It is the value of promises made to small States that their integrity and their independence shall be respected and ensured."',
        '"Should it happen that a strong Government finds it may with impunity destroy a weak people, then the hour strikes for that weak people to appeal to the League of Nations to give its judgment in all freedom."',
        '"God and history will remember your judgment."'
      ],
      caption: 'Haile Selassie, emperor of Ethiopia, spoke almost nine months after Italy invaded his country to build an empire. He is explaining what he thinks is at stake. He spoke in Amharic; this is an English translation. "Integrity" here means keeping all of your land. "With impunity" means without being punished. "The hour strikes" means the time has come.',
      prompt: 'NOTICE who is speaking, and what he says promises are worth. INFER what this speech shows about competition for empire in the 1930s. Now compare it with Morocco in 1911, when a quarrel over empire was settled without a great war. What was different this time? Who else might have been listening to how the League answered?'
    },
    {
      title: 'Germany promises to stand by Austria-Hungary, 1914',
      label: 'Secret telegram · Berlin to Vienna, 6 July 1914 · quoted',
      alt: 'Two passages from a telegram. First: “... he is not blind to the danger which threatens Austria-Hungary ... as a result of the Russian and Serbian Pan-Slavic agitation.” Second: “The Emperor Francis Joseph may, however, rest assured that His Majesty will faithfully stand by Austria-Hungary, as is required by the obligations of his alliance and of his ancient friendship.”',
      sourceText: [
        '"... he is not blind to the danger which threatens Austria-Hungary ... as a result of the Russian and Serbian Pan-Slavic agitation."',
        '"The Emperor Francis Joseph may, however, rest assured that His Majesty will faithfully stand by Austria-Hungary, as is required by the obligations of his alliance and of his ancient friendship."'
      ],
      caption: 'From a telegram by Germany\'s chancellor, Theobald von Bethmann Hollweg, to his ambassador in Vienna, eight days after the murder in Sarajevo. "He" and "His Majesty" mean Germany\'s emperor, Wilhelm II. Francis Joseph is the emperor of Austria-Hungary. "Pan-Slavic agitation" means campaigns to unite the Slavic peoples, such as Serbs and Russians. English translation, 1924.',
      prompt: 'NOTICE the words that show an alliance, and the words that show fear of another people\'s nationalism. INFER how this promise changed what Austria-Hungary dared to do next. Is this card evidence of pressure that had built up, or of a leader making a choice? Could it be both?'
    },
    {
      title: 'Outside an employment office, Berlin, 1932',
      alt: 'A black-and-white photograph from above: a crowd of several hundred people, most of them in hats and coats, pressed against the doors of a large brick building, with others standing in the street with bicycles and children',
      url: '../assets/images/commons/bundesarchiv-bild-146-1976-033-23-unruhen-vor-dem-arbeitsamt-nordost-i-a7c577.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_146-1976-033-23%2C_Unruhen_vor_dem_Arbeitsamt_Nordost_in_Berlin.jpg',
      caption: 'Berlin, 4 May 1932. Photographer: Seiler. German Federal Archives (Bundesarchiv, Bild 146-1976-033-23), CC BY-SA 3.0 de. The archive says the crowd gathered because payments to people out of work were delayed, and its title calls the scene "unrest." About six million Germans were registered as out of work that year. Twelve weeks later the Nazi Party won 37 percent of the vote, more than any other party.',
      prompt: 'NOTICE how many people have come, and read in the caption why they came. INFER how hard times could open a door for a party that promised work and revenge. Be careful: nothing in this photograph tells you how anyone in it voted. What other evidence would you need? Why could this cause not explain World War I?'
    },
    {
      title: 'What Hitler said in private, 1937',
      label: 'Record of a secret meeting · Berlin, 5 November 1937 · quoted',
      alt: 'Two passages from the record of a meeting. First: “... expansion can only be carried out by breaking down resistance and taking risks ...” Second: “Germany\'s problem can be solved only by the use of force, and this is never without attendant risk.”',
      sourceText: [
        '"... expansion can only be carried out by breaking down resistance and taking risks ..."',
        '"Germany\'s problem can be solved only by the use of force, and this is never without attendant risk."'
      ],
      caption: 'Hitler was speaking to the heads of his army, navy and air force, his war minister and his foreign minister. "Expansion" means taking more land, and that was the "problem" he wanted to solve. "Attendant risk" means the danger that comes with it. An officer, Colonel Friedrich Hossbach, wrote the record five days later. German History in Documents and Images.',
      prompt: 'NOTICE the word "only." NOTICE also who wrote this down, and when. INFER what this shows about the job this government did in bringing on World War II. Historians argue about whether this was a real plan or big talk. Which later events would help you decide?'
    },
    {
      title: 'Ammonia from the air: a reactor at Oppau, Germany',
      alt: 'A black-and-white photograph inside a tall factory hall: a long steel tube, closed at the top with a ring of heavy bolts, hangs from a crane between brick walls. A worker standing on the floor beside it looks very small.',
      url: '../assets/images/commons/ammoniak-reaktor-1913-oppau-retuschiert-060be9.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ammoniak-Reaktor_1913_Oppau_(retuschiert).jpg',
      caption: 'A reactor for making ammonia from the air, being put together at the BASF company\'s works at Oppau. Factory production began there in 1913. The year of the photograph is uncertain: the file\'s title says 1913, but its record says 1920. Ammonia can become fertilizer or explosives. BASF Corporate History, CC BY-SA 3.0. The picture has been retouched (cleaned up).',
      prompt: 'NOTICE the size of the tube beside the worker, and the bolts that close it. INFER how much money and skill it took to build this. Nothing in the picture says whether it was for bread or for bombs. What would you need to know to decide which job it did? If you take it away, does World War I still start? Does it last as long?'
    }
  ];
})();
