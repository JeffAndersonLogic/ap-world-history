/*
 * Topic 5.2 canonical Teaching OS source.
 * CED: Fall 2026 pp. 100 to 101 (scripts/lib/ced-source/unit-5.js). Reasoning
 * process: Causation. Suggested skill: 3.C Claims and Evidence in Sources
 * (compare the arguments or main ideas of two sources). Learning objective C:
 * explain causes and effects of the various revolutions in the period from
 * 1750 to 1900. Key Concepts: KC-5.3.II.ii, KC-5.3, KC-5.3.IV.A.i,
 * KC-5.3.III.B, KC-5.3.I.B, KC-5.3.II.iii.
 * Story: docs/TOPIC-5-2-STORY-DRAFT.md, approval delegated to the independent
 * reviewer loop (Jeff's standing rule of 2026-10-12). First & 10 "How
 * Revolutions Made Nations" is written from the same story, and this deck
 * retells it.
 * Spine: a grievance, the words to name it, and a chance to act: in America,
 * France, Haiti and Spanish America that mix became revolution, and each
 * revolution helped another one start or win. The revolutions built new states
 * and left behind a new loyalty, to the nation, which went on joining some
 * states together and pulling peoples away from empires.
 * Wall version: Grievance + words + a chance = revolution. Then the nation
 * redrew the map.
 * Retelling slide: the cause chain (phase 'retell').
 *
 * Class dates: Green Wednesday 2026-12-02, Silver Thursday 2026-12-03.
 * Required modules, from the schedule: 02 First & 10, 05 Skill Builder,
 * 06 Checkpoint 1, 09 BeInTheRoom (the Saint-Domingue Constitution, added by
 * Jeff's Unit 5 module review, 2026-11-21) and 10 Checkpoint 2. Before that
 * review the set was 02, 05, 06 and 10 (Jeff, 2026-11-08, applying his rule of
 * 2026-10-23: 02, 06 and 10 on every topic, plus at least one chosen). The
 * deck predated that and launched 07 Evidence Lab with Checkpoint 1 optional;
 * the Evidence Lab is now the early-finisher option.
 *
 * Exam-writing spine, 2026-11-22 (Jeff): from 5.1 onward every topic requires
 * 02, 05, 06, 08 and 10. The Skill Builder now ends with a thesis and carries
 * a Writing Move box; the Primary Source asks three separate short-answer
 * parts, (a), (b) and (c), each on one task verb. BeInTheRoom is no longer
 * required on a regular topic (Jeff is weighing it for capstone topics once
 * the scenarios are rebuilt); it stays available where a scenario exists.
 * Decision record: AndersonLogic-OS 04_PRODUCTS/BeHistorical/Decisions.md.
 *
 * Outline format, 2026-11-08 (Jeff: the 4.4 outline is the standard for every
 * topic; slides that only point to a module are cut; the lecture tells the
 * story). The briefing opens on the outline below, a road map before the
 * First & 10 shows students the same six section headers, every story slide's
 * eyebrow names its section, minute counts are off the projected slides, the
 * myths moved to the outline's Watch for list and the retelling slide's notes,
 * and one Work Time slide replaced Myth and Evidence and the four module launch
 * slides (Skill Builder, Checkpoint 1, Evidence Lab, Checkpoint 2). No story
 * slide changed. 29 slides to 26. The deck had no Sharpen slide. The two
 * Compare Two Sources slides stay as story slides in section IV: they model
 * the CED's suggested skill (3.C) where the documents are, a short version of
 * its sample activity. Say It in One Sentence stays as the closer: it answers
 * learning objective C, the topic's only objective, which the recipe slide's
 * band also carries.
 *
 * Two class days, 2026-12-01 (Jeff: "WAY too much content to cover in one
 * class period"). The story was never changed; it is cut at its own seam.
 * Day 1, "What does it take to start a revolution?", is sections I to IV:
 * the recipe, the four revolutions and the chain, with the 3.C comparison,
 * and ends on the Skill Builder and Checkpoint 1. Day 2, "What did the
 * revolutions create?", opens with Class Pulse on Checkpoint 1 and is
 * sections V and VI: new ways to govern and the nation, ending on the
 * Primary Source and Checkpoint 2. One First & 10, read in two parts
 * (sections 1 to 5 on Day 1, 6 and 7 on Day 2). `meta.days` names the slide
 * each day starts on; `scripts/test/teaching-os-architecture.test.js` checks
 * each day as a lesson of its own (BeReady first, a road map before its
 * reading, one Work Time after its recap, launching that day's modules from
 * the schedule, and cinematic opening and closing pictures). New slides, all
 * from facts already in this deck's notes or the story draft: Haiti's order of
 * events (12), the Day 1 sentence, Work Time and landing (19 to 21), the Day 2
 * BeReady, Class Pulse, question, road map and reading (22 to 26), and the
 * Philippines (33), which was a sentence in slide 32's notes. 26 slides to 36.
 * On 2026-12-04 Jeff's political spectrum chart became slide 28 (kind
 * 'spectrum', after the new ways to govern), so Day 2 runs 22 to 37, and his
 * Italy and Germany maps and Bismarck portrait went onto slides 30 and 31.
 */
window.BEHISTORICAL_TEACHING = {
  meta: {
    topic: '5.2',
    minutes: 90,
    title: 'Nationalism and Revolutions',
    subtitle: 'A grievance, the words to name it, and a chance to act: in America, France, Haiti and Spanish America that mix became revolution, and each revolution helped another one start or win. The revolutions built new states and left behind a new loyalty, to the nation, which went on joining some states together and pulling peoples away from empires.',
    essentialQuestion: 'What caused the revolutions of 1750 to 1900, and what did they create?',
    apFocus: 'Causation, with Claims and Evidence in Sources 3.C',
    endTarget: 'Students can explain the causes of the American, French, Haitian and Spanish American revolutions as a grievance, the words of a revolutionary document and a chance to act; show how each revolution helped another one start or win; name what the revolutions created (independent states in the Americas, republics and constitutions, liberalism and democracy); explain the nation as a shared language, religion, customs and homeland that governments used and that nationalists used to unite Italy and Germany and to pull the Balkans away from the Ottoman Empire; and compare the arguments of two of the CED\'s revolutionary documents.',
    // Two class days (Jeff, 2026-12-01). Each day starts on the slide whose
    // phase is `from`; the architecture test checks each day as a lesson.
    days: [
      { label: 'Day 1', from: 'beready', title: 'The revolutions: what does it take to start one?' },
      { label: 'Day 2', from: 'beready2', title: 'What the revolutions created: new ways to govern and the nation' }
    ]
  },

  priorities: {
    must: [
      'Two class days. Day 1 (slides 2 to 21): sections I to IV, then the Skill Builder and Checkpoint 1; students read the First & 10 through "An Empire With No King." Day 2 (slides 22 to 37): Class Pulse on Checkpoint 1, sections V and VI, then the Primary Source and Checkpoint 2; students read the last two sections. Open the Run of Show and click Day 2\'s BeReady to start there.',
      'Answer both halves of the objective: causes AND effects. Every revolution on the slides ends on what it created.',
      'Teach the recipe and use it on every case: a grievance (KC-5.3.IV.A.i\'s "discontent with monarchist and imperial rule"), the words (KC-5.3.I.B\'s documents) and a chance. Ideas are one cause, not the cause.',
      'Show the chain: the American war bankrupts France; the 1789 declaration is claimed in Saint-Domingue; Napoleon\'s invasion of Spain opens Spanish America; Haiti arms Bolívar (KC-5.3.III.B, "a model and inspiration").',
      'Teach nationalism both ways: it joined Italy and Germany together and pulled the Balkans away from the Ottoman Empire, and governments used shared loyalty too (KC-5.3.II.ii, II.iii).',
      'Model 3.C: compare the arguments of two sources, and explain the difference by what caused each one.'
    ],
    should: [
      'Name what the revolutions created as ideas, not only states: the republic, liberalism and democracy, and the uprisings of 1830 and 1848 they set off (KC-5.3.IV.A.i).',
      'Give Haiti its full weight: enslaved people rose first, in 1791; France\'s 1794 law followed the fighting; Haitians won independence by defeating Napoleon\'s army.',
      'Correct three myths when they come up (the outline\'s Watch for list; the retelling slide\'s notes): "the Enlightenment alone caused the revolutions," "France gave Haiti its freedom," and "nationalism only built countries."'
    ],
    could: [
      'Point students who want more depth to the eBook chapter, "How Revolutions Made Nations."',
      'Send students who finish Work Time early to the Saint-Domingue Constitution (Module 09) or the Evidence Lab (Module 07).',
      'For a class that is ahead: the CED\'s other examples, the Māori King movement and the New Zealand Wars, and Lola Rodríguez de Tió\'s poems for Puerto Rico (slide 32 notes).'
    ]
  },

  // The teaching outline, shown first in the Briefing (teacher/teaching-os-shared.js).
  // Section headers match the road-map slide. Every point is from this deck's
  // own slides and notes, the First & 10 "How Revolutions Made Nations" or
  // docs/TOPIC-5-2-STORY-DRAFT.md; nothing is new. Required modules are the
  // schedule's (assets/data/announcements-schedule.js).
  outline: {
    // One list per day, in day order: the schedule's modules for Day 1, then Day 2.
    required: ['02 First & 10, sections 1 to 5 (Day 1)', '05 Skill Builder (Day 1)', '06 Checkpoint 1 (Day 1)', '02 First & 10, sections 6 and 7 (Day 2)', '07 Evidence Lab (Day 2)', '08 Primary Source (Day 2)', '10 Checkpoint 2 (Day 2)'],
    sections: [
      { label: 'I', title: 'The recipe: grievance, words, a chance', kc: 'Learning Objective C', points: [
        'Many people read Locke and went on obeying their kings',
        'Grievance = a wrong many people feel (discontent with kings and empires)',
        'Words = a document that names it',
        'Chance = the ruler is broke, far away or gone',
        'A tool for four cases, not a law of history: "watch for all three"'
      ] },
      { label: 'II', title: 'America and France', kc: 'KC-5.3.III.B · KC-5.3.I.B · KC-5.3', points: [
        'America: war debt, then taxes (Stamp Act, 1765): "no taxation without representation"',
        '1776: power from "the consent of the governed"; the people may "alter or to abolish it"',
        'Chance: an ocean away, no French army next door after 1763; French help from 1778',
        'Created: independence 1783; a republic, Constitution 1787; slavery kept',
        'France: the American war nearly bankrupts the king; Estates-General, May 1789',
        'Privilege, taxes and bread; the Bastille; the Rights of Man, August 1789',
        'A republic 1792, the Terror, Napoleon emperor 1804'
      ] },
      { label: 'III', title: 'Haiti and Spanish America', kc: 'KC-5.3.III.B · KC-5.3.I.B · KC-5.3', points: [
        'Saint-Domingue: more than five enslaved people for every free person',
        'Free people of color claim the declaration; the enslaved rise, August 1791',
        'The order: rising 1791; Toussaint 1793; France ends slavery 1794, after the fighting',
        '1802: Napoleon brings slavery back in Guadeloupe and sends an army; Toussaint dies, 1803',
        'Napoleon\'s army defeated; Dessalines declares Haiti independent, 1 January 1804',
        'Haiti\'s effects: Louisiana sold 1803; US recognition only 1862; the 1825 indemnity',
        'Spanish America: creoles kept out of top offices, which went to peninsulares',
        'Chance: Napoleon takes Spain\'s king, 1808; juntas and Hidalgo, 1810',
        'Letter from Jamaica, 1815; by 1826 Spain keeps only Cuba and Puerto Rico'
      ] },
      { label: 'IV', title: 'The chain, and the words compared', kc: 'KC-5.3.III.B · KC-5.3.I.B', points: [
        'America to France: the debt',
        'France to Saint-Domingue: the declaration claimed',
        'France to Spanish America: Napoleon\'s invasion of Spain, 1808',
        'Haiti to Bolívar: guns, 1816 (helped it win, not start)',
        'Each link is one cause among several'
      ], skill: 'You model 3.C (compare the arguments of two sources) out loud with the frame "Both ... argue that ..., but ..., because ...", on the 1789 declaration and Toussaint\'s 1793 proclamation. Students then compare the 1776 Declaration with Bolívar\'s 1815 letter, and practice it in the Skill Builder. A short version of the CED\'s sample activity, a seminar on the three documents.' },
      { label: 'V', title: 'New ways to govern', kc: 'KC-5.3.IV.A.i', points: [
        'Discontent with kings and empires made new systems and ideas',
        'Republic: no king; leaders elected under a written constitution',
        'Liberalism: a constitution and parliament limit government and protect rights',
        'Democracy: rule by the people; the vote for all men',
        'They helped set off 1830 and 1848; most of 1848 crushed within two years'
      ] },
      { label: 'VI', title: 'The nation redraws the map', kc: 'KC-5.3.II.ii · KC-5.3.II.iii', points: [
        'A state belongs to its people. Which people? The nation',
        'The nation shares a language, a religion, customs and a homeland',
        'Governments use it: France calls the whole nation to war, 1793',
        'Joins states: Italy 1861 (Venetia 1866, Rome 1870); Germany 1871, at Versailles',
        'Bismarck, 1862: "iron and blood," not speeches; Frankfurt 1848 failed',
        'Pulls peoples away: Greece 1830; Serbia, Montenegro, Romania 1878',
        'Ottomanism: one loyalty, to the empire; it did not stop them leaving',
        'Beyond Europe: the Propaganda Movement in the Philippines; Spain executes Rizal, 1896'
      ] }
    ],
    wrap: { title: 'Put it together', columns: ['The causes', 'What it created', 'What came next'], rows: [
      { label: 'America', cells: ['Taxes; the 1776 Declaration; an ocean away', 'A republic under the 1787 Constitution', 'Its war debt nearly bankrupts France'] },
      { label: 'France', cells: ['Privilege, taxes, bread; a bankrupt king; the 1789 declaration', 'A republic, then Napoleon\'s empire', 'Its words claimed in Saint-Domingue; Napoleon takes Spain\'s king'] },
      { label: 'Haiti', cells: ['Slavery; the declaration claimed; France divided', 'Independence, 1804, by people who freed themselves', 'Louisiana sold; Haiti arms Bolívar, 1816'] },
      { label: 'Spanish America', cells: ['Creoles shut out; no king after 1808; the Letter from Jamaica', 'Independent states by 1826', 'Creole elites on top; slavery lasted decades'] },
      { label: 'New ideas', cells: ['Discontent with kings and empires', 'Republics, liberalism, democracy', 'The revolutions of 1830 and 1848'] },
      { label: 'The nation', cells: ['A state belongs to its people: which people?', 'Loyalty to the nation, used by governments', 'Italy and Germany joined; Balkan peoples pulled from the Ottoman Empire'] }
    ] },
    vocabulary: [
      { term: 'Grievance', def: 'A wrong that many people felt, such as an unfair tax or a law that shut them out.' },
      { term: 'Republic', def: 'A country with no king, whose leaders are elected.' },
      { term: 'Estates-General', def: 'France\'s assembly of the clergy, the nobles and everyone else. The king called it to raise taxes; it met in 1789 for the first time since 1614.' },
      { term: 'Sovereignty', def: 'The highest power in a state. In 1789 the French said it "resides essentially in the nation."' },
      { term: 'Free People of Color', def: 'In Saint-Domingue, free people of African or mixed descent, who asked the Assembly in Paris for the equal rights its declaration promised.' },
      { term: 'Creoles', def: 'People of Spanish descent born in the Americas, who owned land and businesses but were kept out of the highest offices.' },
      { term: 'Peninsulares', def: 'Men born in Spain, who held the highest offices in Spain\'s American empire.' },
      { term: 'Liberalism', def: 'The belief that a constitution and an elected parliament should limit the government and protect each person\'s rights, such as free speech, a free press and property.' },
      { term: 'Democracy', def: 'Rule by the people; in the 1800s, the push for the vote to reach all men.' },
      { term: 'Nationalism', def: 'Loyalty to the nation, everyone who shared a language, a religion, customs and a homeland, above loyalty to a king or an empire.' },
      { term: 'Unification', def: 'Joining many small states into one, as in Italy and Germany.' },
      { term: 'Ottomanism', def: 'The Ottoman government\'s answer to nationalism: one loyalty for everyone, to the empire, with equal treatment promised in 1856 and every subject made an Ottoman citizen in 1869.' }
    ],
    watch: [
      { myth: '"The Enlightenment alone caused the revolutions."', fix: 'The ideas gave revolutionaries words. Taxes, debt, bread, slavery and Napoleon\'s invasion of Spain mattered too. Do not swing to "ideas did not matter": the words are one of three causes.' },
      { myth: '"France gave Haiti its freedom."', fix: 'The enslaved rose up in 1791; France\'s 1794 law followed the fighting, and Haitians defeated Napoleon\'s army. But the law did matter: Toussaint joined France after it.' },
      { myth: '"Nationalism only built countries."', fix: 'It joined Italy and Germany together and pulled the Balkans away from the Ottoman Empire. But do not say it broke the Ottoman Empire apart: the empire lasted to 1922.' }
    ]
  },

  flow: [
    { id: 'preflight', label: 'Teacher Preflight', range: 'Before class', minutes: 2, teacher: 'The spine, the two-day split, owns and bridge-only, the three myths.', students: 'Not projected.', slide: 1 },
    { id: 'beready', label: 'Day 1 · BeReady', range: 'Day 1 · 0-4', minutes: 4, teacher: 'Retrieve 5.1. Bridge to the question.', students: 'Answer from memory.', slide: 2 },
    { id: 'question', label: 'The Question', range: 'Day 1 · 4-5', minutes: 1, teacher: 'Pose the topic question over the Bastille.', students: 'Predict what it took.', slide: 3 },
    { id: 'roadmap', label: 'Road Map', range: 'Day 1 · 5-6', minutes: 1, teacher: 'Show today\'s four sections before the reading.', students: 'See where the story is going.', slide: 4 },
    { id: 'first10', label: 'First & 10, Part 1', range: 'Day 1 · 6-19', minutes: 13, teacher: 'Module 02: students read "How Revolutions Made Nations" in class, the first five sections, through "An Empire With No King," and answer questions 1 and 2.', students: 'Find the grievance, the words and the chance in each revolution.', slide: 5 },
    { id: 'recipe', label: 'The Recipe', range: 'Day 1 · 19-21', minutes: 2, teacher: 'Grievance + words + a chance.', students: 'Say why ideas alone are not enough.', slide: 6 },
    { id: 'america', label: 'America', range: 'Day 1 · 21-24', minutes: 3, teacher: 'The recipe, then what it created.', students: 'Name the three ingredients.', slide: 7 },
    { id: 'declaration', label: 'The Words, 1776', range: 'Day 1 · 24-26', minutes: 2, teacher: 'Read the Declaration\'s argument.', students: 'Say where power comes from.', slide: 8 },
    { id: 'france', label: 'France: the Bill Comes Due', range: 'Day 1 · 26-29', minutes: 3, teacher: 'One revolution\'s effect becomes the next one\'s cause.', students: 'Trace the chain.', slide: 9 },
    { id: 'francecreated', label: 'What France Created', range: 'Day 1 · 29-31', minutes: 2, teacher: 'Kingdom, republic, empire.', students: 'Read the timeline.', slide: 10 },
    { id: 'haiti', label: 'Haiti', range: 'Day 1 · 31-34', minutes: 3, teacher: 'The words, claimed by the enslaved.', students: 'Say who acted first.', slide: 11 },
    { id: 'haitiorder', label: 'Who Freed Haiti?', range: 'Day 1 · 34-37', minutes: 3, teacher: 'The order of events, 1791 to 1804.', students: 'Put the events in order and say who acted first.', slide: 12 },
    { id: 'haitieffects', label: 'Haiti\'s Effects', range: 'Day 1 · 37-39', minutes: 2, teacher: 'Effects that reached other countries.', students: 'Pick the biggest effect.', slide: 13 },
    { id: 'spanish', label: 'Spanish America', range: 'Day 1 · 39-42', minutes: 3, teacher: 'An empire with no king.', students: 'Name the chance.', slide: 14 },
    { id: 'jamaica', label: 'The Words, 1815', range: 'Day 1 · 42-44', minutes: 2, teacher: 'Read Bolívar.', students: 'Say what he argues.', slide: 15 },
    { id: 'chain', label: 'The Chain', range: 'Day 1 · 44-46', minutes: 2, teacher: 'Each revolution helped another start or win.', students: 'Say each link.', slide: 16 },
    { id: 'model', label: 'Compare Two Sources', range: 'Day 1 · 46-49', minutes: 3, teacher: 'Model 3.C on the 1789 declaration and Toussaint\'s 1793 proclamation.', students: 'Fill the frame aloud.', slide: 17 },
    { id: 'practice', label: 'Your Turn: 1776 and 1815', range: 'Day 1 · 49-52', minutes: 3, teacher: 'The Declaration beside the Letter from Jamaica.', students: 'Compare the two arguments.', slide: 18 },
    { id: 'recap1', label: 'Day 1 in One Sentence', range: 'Day 1 · 52-54', minutes: 2, teacher: 'The cause half of the objective, answered.', students: 'Fill the sentence from memory.', slide: 19 },
    { id: 'worktime1', label: 'Day 1 Work Time', range: 'Day 1 · 54-84', minutes: 30, teacher: 'Modules 05 and 06: the Skill Builder (3.C), ending in a thesis, then Checkpoint 1 with no coach. Checkpoint 1 must be submitted before next class: Day 2 opens with Class Pulse on it.', students: 'Skill Builder, then Checkpoint 1, and submit it.', slide: 20 },
    { id: 'close1', label: 'Day 1 Landing', range: 'Day 1 · 84-86', minutes: 2, teacher: 'Land the recipe; next class, what the revolutions created.', students: 'Say the recipe with one example.', slide: 21 },
    { id: 'beready2', label: 'Day 2 · BeReady', range: 'Day 2 · 0-4', minutes: 4, teacher: 'Retrieve Day 1. Bridge to what the revolutions created.', students: 'Answer from memory.', slide: 22 },
    { id: 'pulse', label: 'Class Pulse: Checkpoint 1', range: 'Day 2 · 4-14', minutes: 10, teacher: 'Project Class Pulse on Topic 5.2, Checkpoint 1: the criterion to revisit, the wrong ideas, then the model.', students: 'See what the class did well and what to fix.', slide: 23 },
    { id: 'question2', label: 'The Question', range: 'Day 2 · 14-15', minutes: 1, teacher: 'Pose the Day 2 question over the Bastille again.', students: 'Predict what the revolutions left behind.', slide: 24 },
    { id: 'roadmap2', label: 'Road Map', range: 'Day 2 · 15-16', minutes: 1, teacher: 'Show today\'s two sections before the reading.', students: 'See where the story is going.', slide: 25 },
    { id: 'first10b', label: 'First & 10, Part 2', range: 'Day 2 · 16-24', minutes: 8, teacher: 'Module 02: students read the last two sections, "New Ways to Govern, and a New Loyalty" and "Nationalism Redraws the Map," and answer question 3.', students: 'Find what the revolutions created.', slide: 26 },
    { id: 'ideas', label: 'New Ways to Govern', range: 'Day 2 · 24-27', minutes: 3, teacher: 'Republic, liberalism, democracy.', students: 'Say what each one wants.', slide: 27 },
    { id: 'spectrum', label: 'Left, Right and Center', range: 'Day 2 · 27-29', minutes: 2, teacher: 'Where the new ideas sit on one line, and where the words left and right came from.', students: 'Place the Bastille crowd and a king\'s noble on the line.', slide: 28 },
    { id: 'nation', label: 'From the People to the Nation', range: 'Day 2 · 29-31', minutes: 2, teacher: 'Which people? The nation.', students: 'Name what a nation shares.', slide: 29 },
    { id: 'unify', label: 'Uniting Italy and Germany', range: 'Day 2 · 31-34', minutes: 3, teacher: 'Nationalism joins states.', students: 'Compare the two.', slide: 30 },
    { id: 'versailles', label: 'Versailles, 1871', range: 'Day 2 · 34-36', minutes: 2, teacher: 'Iron and blood, then the Hall of Mirrors.', students: 'Say why the place matters.', slide: 31 },
    { id: 'break', label: 'Nation Against Empire', range: 'Day 2 · 36-39', minutes: 3, teacher: 'Nationalism pulls peoples away from an empire, and the empire answers.', students: 'Say why Ottomanism failed.', slide: 32 },
    { id: 'philippines', label: 'Beyond Europe: the Philippines', range: 'Day 2 · 39-41', minutes: 2, teacher: 'The same idea in a Spanish colony in Asia.', students: 'Find the grievance and the words.', slide: 33 },
    { id: 'retell', label: 'How Revolutions Made Nations', range: 'Day 2 · 41-46', minutes: 5, teacher: 'Students redraw the chain from memory, both days; correct the three myths here.', students: 'Retell the whole topic.', slide: 34 },
    { id: 'synthesis', label: 'Say It in One Sentence', range: 'Day 2 · 46-48', minutes: 2, teacher: 'The objective, answered.', students: 'Fill the sentence from memory.', slide: 35 },
    { id: 'worktime', label: 'Day 2 Work Time', range: 'Day 2 · 48-84', minutes: 36, teacher: 'Modules 07, 08 and 10: the Evidence Lab on two cards, the Primary Source as three short answers, then Checkpoint 2. Students still finishing the Skill Builder do that first. Checkpoint 2 finishes at home if needed.', students: 'Evidence Lab, Primary Source, then Checkpoint 2.', slide: 36 },
    { id: 'close', label: 'Landing Sentence', range: 'Day 2 · 84-86', minutes: 2, teacher: 'Land the answer and hand off to 5.3.', students: 'Say the topic in one sentence.', slide: 37 }
  ],

  quickLaunch: [
    { label: 'Student Lesson 5.2', url: '../unit-5/lesson-5-2-nationalism-and-revolutions.html' },
    { label: 'First & 10', url: '../unit-5/first-and-10-topic-5-2-nationalism-and-revolutions-capture.html' },
    { label: 'Deep Reading', url: '../unit-5/deep-reading-topic-5-2-nationalism-and-revolutions.html' },
    { label: 'Class Pulse (Day 2)', url: 'class-pulse.html' }
  ],

  projection: {
    storageKey: 'behistorical-topic-5-2-slide',
    title: 'Topic 5.2 Presentation',
    file: 'present-topic-5-2.html'
  },

  slides: [
    {
      phase: 'preflight', kind: 'question', eyebrow: 'Teacher Preflight',
      title: 'Grievance + words + a chance = revolution. Then the nation redrew the map.',
      subtitle: 'Causation, with Claims and Evidence in Sources 3.C. What caused the revolutions of 1750 to 1900, and what did they create?',
      notes: {
        minutes: 2,
        keys: [
          'Spine: grievance + words + a chance = revolution',
          'Causes AND effects: every case ends on what it created',
          'Ideas are one cause, not the cause',
          'Each revolution helped another start or win',
          'Nationalism joins states, pulls peoples from empires',
          'Model 3.C: compare two documents, explain why',
          'Two days: Day 2 starts at slide 22'
        ],
        land: [
          'CED pp. 100 to 101. One learning objective, C (Governance): explain causes and effects of the various revolutions in the period from 1750 to 1900. The reasoning process is Causation (p. 95); the suggested skill is 3.C, compare the arguments or main ideas of two sources.',
          'Key Concepts: KC-5.3 (an intense period of revolution and rebellion against existing governments, leading to new nation-states around the world); KC-5.3.IV.A.i (discontent with monarchist and imperial rule encouraged new systems of government and ideologies, including democracy and 19th-century liberalism); KC-5.3.III.B (colonial subjects in the Americas rebelled; the American Revolution and its republic were a model; the American, Haitian and Latin American revolutions created independent states); KC-5.3.I.B (Enlightenment ideas, as reflected in the Declaration of Independence, the Declaration of the Rights of Man and of the Citizen, and Bolívar\'s Letter from Jamaica, influenced resistance); KC-5.3.II.ii (a new sense of commonality based on language, religion, social customs and territory, sometimes harnessed by governments); KC-5.3.II.iii (national communities linked identity with borders; nationalists challenged boundaries or sought unification).',
          'The CED\'s illustrative examples, beside KC-5.3.II.iii: the Propaganda Movement in the Philippines; Maori nationalism and the New Zealand wars; Puerto Rico, the writings of Lola Rodríguez de Tió; German and Italian unifications; Balkan nationalisms; Ottomanism. This deck uses the unifications (slides 30 and 31), the Balkans and Ottomanism (slide 32) and the Propaganda Movement (slide 33); slide 32\'s notes carry Māori nationalism and Rodríguez de Tió for a class that is ahead. The CED\'s sample activity (p. 97) is a Socratic seminar on the three documents; slides 17 and 18 and the Skill Builder are a short version of it.',
          'Owns: the revolutions, their causes and effects, the three documents, the new systems and ideologies, and nationalism. Bridge only: the Enlightenment ideas themselves (5.1, named not retaught), abolition and serfdom as long reform movements and de Gouges (5.1), France\'s 1848 vote for all men (5.1). Hand-off: the industrial revolution (5.3).',
          'Two class days (Jeff, 2026-12-01). Day 1, slides 2 to 21: sections I to IV, then the Skill Builder and Checkpoint 1; students read the First & 10 through "An Empire With No King" and answer questions 1 and 2. Checkpoint 1 must be submitted before Day 2. Day 2, slides 22 to 37: Class Pulse on Checkpoint 1, then sections V and VI, then the Primary Source and Checkpoint 2; students read the last two sections and answer question 3. On Day 2, open the Run of Show and click Day 2 \u00b7 BeReady.',
          'Three myths, in the outline\'s Watch for list and corrected on the retelling slide (34) if they come up; the second also on slide 12: "the Enlightenment alone caused the revolutions"; "France gave Haiti its freedom"; "nationalism only built countries."',
          'Every picture is a real object of the period, public domain: Charles Thévenin\'s etching of the storming of the Bastille (1790, Cleveland Museum of Art); a "No Stamp Act" teapot made in England for the American market (1766 to 1775, Metropolitan Museum of Art); a French print of Toussaint Louverture on horseback (1802, the Met); Sébastien Leclerc\'s etching of the Hall of Mirrors at Versailles (1684, the Met); Asher B. Durand\'s engraving of John Trumbull\'s Declaration of Independence (1820 to 1823, the Met). None is AI-generated.'
        ],
        ask: 'What is the one sentence I want every student to leave with?',
        listenFor: 'Revolutions came when a grievance, the words to name it and a chance to act came together, and each revolution helped another one start or win; they created new states, new ideas about government and the nation, which then joined some states together and pulled peoples away from empires.',
        avoid: 'Avoid four separate revolution biographies. Every revolution is a case of the same recipe, and every one ends on what it created. And avoid "the Enlightenment alone caused the revolutions": the ideas are one ingredient of three.'
      }
    },
    {
      phase: 'beready', kind: 'beready-recall', eyebrow: 'BeReady · No Notes',
      title: 'Pull it back from memory.',
      template: {
        questions: [
          { label: 'Topic 5.1', text: 'What question did Enlightenment thinkers ask every old authority?' },
          { label: 'Topic 5.1', text: 'According to Locke, where does a government\'s rightful power come from?' },
          { label: 'Topic 5.1', text: 'In 1789 the French said sovereignty belongs to what?' }
        ],
        turn: '5.1 ended: **by 1789 the ideas were everywhere educated people read.** But reading Locke never overthrew a king. Today: what else did it take, and what did the revolutions build?'
      },
      notes: {
        minutes: 4,
        keys: [
          'Fast answers, no reteaching',
          'Recall: "By what right?", consent, the nation',
          'Bridge: reading Locke never overthrew a king'
        ],
        land: [
          'No notes. Take fast answers and do not reteach.',
          'Accept: "By what right?"; the consent of the people (Locke\'s social contract); the nation ("the principle of all sovereignty resides essentially in the nation," Article 3 of the 1789 declaration, which 5.1 quoted).',
          'The bridge is 5.1\'s hand-off in the unit story map. Prompt 2 returns on slide 8 (the Declaration of Independence); prompt 3 returns on slide 9, and on Day 2 on slide 29 (the nation).'
        ],
        ask: 'If the ideas were everywhere by 1789, why did revolutions break out in some places and not others?',
        listenFor: 'Something else had to be true there: people angry about something, a chance to act. That is today\'s recipe.',
        ap: 'Retrieval plus bridge: 5.1 gave the ideas; 5.2 asks what else caused the revolutions and what they created.'
      }
    },
    {
      phase: 'question', kind: 'frame-subtitle', eyebrow: 'The Question',
      title: 'What does it take to start a revolution?',
      subtitle: 'What caused the revolutions of 1750 to 1900, and what did they create?',
      notes: {
        minutes: 1,
        keys: [
          'Real etching: the Bastille, made in 1790',
          'Ideas, anger and a chance met here',
          'Predict: what else had to be true?'
        ],
        land: [
          'The picture is a real print: Charles Thévenin, The Storming of the Bastille, July 14, 1789, an etching made in 1790, a year after the event. Cleveland Museum of Art 2015.21, public domain. A crowd of Parisians and soldiers who had joined them fights at the fortress gate, with a cannon on the left, wounded men on the ground, and a white flag raised at the right.',
          'Why open here: the picture is the moment ideas, anger and a chance met. The Bastille was a royal fortress and prison; the crowd wanted its gunpowder, and it held seven prisoners that day.',
          'The question is the learning objective in a ninth grader\'s words: causes ("what does it take") and effects ("what did they create").'
        ],
        ask: 'Predict: the ideas had been in books for decades. What else had to be true for this crowd to be here?',
        listenFor: 'They were angry about something (bread, taxes, privilege), and the king was weak enough that they could act.'
      }
    },
    {
      phase: 'roadmap', kind: 'road-map', eyebrow: 'Day 1 of 2 · Today\'s Road Map',
      title: 'Where we are going today.',
      template: {
        question: 'What does it take to start a revolution?',
        stops: [
          { label: 'I', text: 'The recipe: grievance, words, a chance' },
          { label: 'II', text: 'America and France' },
          { label: 'III', text: 'Haiti and Spanish America' },
          { label: 'IV', text: 'The chain, and the words compared' },
          { label: '✓', text: 'Put it together: what it takes to start a revolution', key: true }
        ],
        thenLabel: 'Then',
        then: 'Skill Builder · Checkpoint 1'
      },
      notes: {
        minutes: 1,
        keys: [
          'Day 1 of 2: the revolutions',
          'Four sections, then put it together',
          'Same headers as your outline',
          'Next class: V and VI, what they created'
        ],
        land: [
          'Read the four headers aloud before the First & 10, so students know the story\'s shape before they meet its details. The headers are the briefing outline\'s, and every story slide\'s eyebrow names its section (I to IV today), so the class can see where it is all period.',
          'Tell them the topic takes two classes: today is how the revolutions started; next class is what they created (sections V and VI, on slide 25).',
          'The question at the top is the topic question: in every revolution, students watch for the grievance, the words and the chance, and for what it created.'
        ],
        ask: 'Which revolution do you expect to change the most?',
        listenFor: 'Any reasoned guess; return to it at the chain (slide 16).'
      }
    },
    {
      phase: 'first10', kind: 'action', eyebrow: 'Module 02 · First & 10 · Part 1',
      title: 'Read for three ingredients.',
      subtitle: 'Read the first five sections, through "An Empire With No King," and answer questions 1 and 2. In each revolution, find the grievance, the words and the chance.',
      action: { label: 'Open First & 10', url: '../unit-5/first-and-10-topic-5-2-nationalism-and-revolutions-capture.html?v=response-id-fix-v1' },
      notes: {
        minutes: 13,
        keys: [
          'Read in class: the first five sections',
          'Stop before "New Ways to Govern"',
          'Find grievance, words, chance in each revolution',
          'Answer questions 1 and 2 today; 3 next class',
          'Answers reach Canvas via Gather'
        ],
        land: [
          'Students read "How Revolutions Made Nations" in class, the first five sections: What Does It Take to Start a Revolution?, A Republic With No King, The Bill Comes Due, The Words Claimed by People Left Out, and An Empire With No King (about 1,600 words). They stop before "New Ways to Govern, and a New Loyalty," which is Day 2\'s reading. The slides that follow retell it with evidence, so they are retrieval, not a first telling.',
          'Circulate for students who label the three ingredients in each section, and who notice the links between revolutions (France\'s debt, Napoleon in Spain, Haiti and Bolívar).',
          'Question 01 is causation on one revolution; question 02 is the topic\'s 3.C practice, the 1776 and 1789 declarations compared. Both are today\'s. Question 03, nationalism both ways, waits for Day 2. The reading keeps what a student types, so the same page picks up where they left off. The three answers reach Canvas through Gather All My Work.'
        ],
        ask: 'Which revolution helped another one start or win, and how?',
        listenFor: 'France\'s spending on the American war, on top of older debts, left it nearly bankrupt; Napoleon\'s invasion of Spain left Spanish America with no king; Haiti armed Bolívar.'
      }
    },
    {
      phase: 'recipe', kind: 'equation', eyebrow: 'I · The Recipe',
      kc: 'Unit 5: Learning Objective C', title: 'Ideas alone never overthrew a king.',
      footer: 'Many people read Locke and went on obeying their kings.',
      template: {
        terms: [
          { word: 'Grievance', note: 'a wrong many people feel' },
          { word: 'Words', note: 'a document that names it' },
          { word: 'A chance', note: 'the ruler is broke, far away or gone' }
        ],
        result: { word: 'Revolution', note: 'when all three meet' },
        groups: [
          { from: 0, to: 0, label: 'Why people are angry' },
          { from: 1, to: 1, label: 'What they rally around' },
          { from: 2, to: 2, label: 'When it can work' }
        ]
      },
      notes: {
        minutes: 1,
        keys: [
          'The cause half of Objective C',
          'Grievance, words, a chance: watch for all three',
          'A teaching device, not a law of history',
          'Ideas alone never overthrew a king'
        ],
        land: [
          'Learning objective C asks for causes and effects. This is the cause half, as a tool students carry through four cases. It is a teaching device, not a law of history: say "watch for all three," not "every revolution needs exactly three."',
          'Each ingredient is in the CED. The grievance is KC-5.3.IV.A.i\'s "discontent with monarchist and imperial rule." The words are KC-5.3.I.B: Enlightenment ideas "as reflected in revolutionary documents ... influenced resistance to existing political authority." The chance is what turned discontent and ideas into action in each case on the next slides.'
        ],
        ask: 'Why are the words not enough on their own?',
        listenFor: 'People need a reason to risk their lives (the grievance) and a moment when they can win (the chance).',
        ap: 'Causation: a strong answer names more than one cause and says how they worked together.'
      }
    },
    {
      phase: 'america', kind: 'story-scene', eyebrow: 'II · America and France · America, 1775 to 1783',
      kc: 'KC-5.3.III.B', title: 'A republic with no king.',
      template: {
        caption: 'A teapot made in England for sale in the colonies, 1766 to 1775',
        steps: [
          { label: 'Grievance', text: 'Britain, in debt after the Seven Years\' War, taxes the colonies: the Stamp Act, 1765.' },
          { label: 'Words', text: 'The Declaration of Independence, 4 July 1776.' },
          { label: 'Chance', text: 'Britain is an ocean away, and since 1763 no French army is next door.' },
          { label: 'Created', key: true, text: 'With French help from 1778, independence by 1783; a republic under a constitution written in 1787.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Grievance: war debt, then taxes; Stamp Act 1765',
          'Words: Declaration of Independence, 1776',
          'Chance: an ocean away, no French threat',
          'French alliance, 1778: helped win, did not start',
          'Created: independence 1783; republic, Constitution 1787',
          'Limits: slavery kept, property owners voted'
        ],
        land: [
          'KC-5.3.III.B: "Colonial subjects in the Americas led a series of rebellions inspired by democratic ideals. The American Revolution, and its successful establishment of a republic, the United States of America, was a model and inspiration for a number of the revolutions that followed."',
          'The picture is a real object: a pottery teapot painted "No Stamp Act," made in England between 1766 and 1775 for the American market. Metropolitan Museum of Art 27.232a, b, public domain. English potters sold protest goods to Americans; Parliament repealed the Stamp Act in 1766.',
          'Grievance: the Seven Years\' War (1756 to 1763) left Britain deep in debt; Parliament taxed the colonies with laws such as the Sugar Act (1764) and the Stamp Act (1765). The colonies had no members in Parliament: "no taxation without representation."',
          'Chance: distance, and the end of the French threat. The Treaty of Paris of 1763 gave Britain Canada and the land east of the Mississippi; France had already given Louisiana, west of the river, to Spain in 1762. With France gone from the east, many colonists felt they needed British troops less, while Britain kept about 10,000 troops in America and taxed the colonists to pay for them. Say "felt they needed them less", not "no longer needed them": Pontiac\'s War began in 1763. Created: the fighting began at Lexington and Concord in April 1775; the French alliance of February 1778 brought money, an army and a navy and helped the colonists win; the Treaty of Paris, 1783; the Constitution, signed 17 September 1787, a republic with an elected president and Congress. Avoid calling the 1778 alliance the chance that started the revolution: it came three years into the war.',
          'Limits, and say them: the republic kept slavery, and most states let only men with property vote.'
        ],
        ask: 'Which ingredient here is the grievance, and why is a teapot evidence of it?',
        listenFor: 'The taxes. People bought a teapot that said "No Stamp Act": ordinary colonists were angry enough to put it on the table.',
        ap: 'KC-5.3.III.B.'
      }
    },
    {
      phase: 'declaration', kind: 'source-quote', eyebrow: 'II · America and France · The Words, 1776',
      kc: 'KC-5.3.I.B', title: 'Where does a government\'s power come from?',
      template: {
        quote: 'Governments are instituted among Men, deriving their just powers from the consent of the governed, ... whenever any Form of Government becomes destructive of these ends, it is the Right of the People to alter or to abolish it',
        attribution: 'Declaration of Independence, adopted by the Continental Congress, 4 July 1776',
        notice: 'Power comes from **the people\'s consent**, so the people may **abolish** a government that breaks the deal.'
      },
      notes: {
        minutes: 1,
        keys: [
          'Power from the consent of the governed',
          'The people may alter or abolish it',
          'Argues like Locke; does not copy him',
          'Hold this quote for slides 17 and 18'
        ],
        land: [
          'KC-5.3.I.B names this document first. National Archives transcription, with the middle of the sentence cut: "That to secure these rights, Governments are instituted among Men, deriving their just powers from the consent of the governed, --That whenever any Form of Government becomes destructive of these ends, it is the Right of the People to alter or to abolish it."',
          'This is 5.1\'s social contract (BeReady prompt 2) turned into a reason to break away. The Declaration does not quote Locke; it argues like him. Avoid "copied Locke word for word": it did not.',
          'Hold this quotation: it comes back on slides 17 and 18 for the 3.C comparison.'
        ],
        ask: 'Who gives a government its power, according to this sentence? And what can they do if it fails them?',
        listenFor: 'The governed, the people, by their consent; they can change it or get rid of it.',
        ap: 'KC-5.3.I.B; sets up 3.C.'
      }
    },
    {
      phase: 'france', kind: 'cause-chain', eyebrow: 'II · America and France · France, the Bill Comes Due',
      kc: 'KC-5.3', title: 'One revolution\'s effect becomes the next one\'s cause.',
      footer: 'Grievance: nobles and clergy paid little tax, the Third Estate paid most, and bread prices soared after the bad harvest of 1788.',
      template: {
        steps: [
          { label: 'The American war', text: 'France helps the colonists win' },
          { label: '1788', text: 'The king\'s government is nearly bankrupt' },
          { label: 'May 1789', text: 'The Estates-General meets, first since 1614' },
          { label: 'June to August 1789', text: 'National Assembly, the Bastille, the Declaration of the Rights of Man', key: true }
        ],
        links: ['costs a fortune', 'so he calls', 'and then']
      },
      notes: {
        minutes: 2,
        keys: [
          'American war leaves France nearly bankrupt',
          'Estates-General, May 1789, first since 1614',
          'Grievance: privilege, taxes, bread prices',
          'One revolution\'s effect, the next one\'s cause'
        ],
        land: [
          'KC-5.3: "The 18th century marked the beginning of an intense period of revolution and rebellion against existing governments." The French case shows the chain: the American Revolution\'s cost is France\'s chance.',
          'Britannica: French participation in the American war drove the government "to the brink of bankruptcy"; by 1788 it was "on the verge of bankruptcy." To raise taxes Louis XVI summoned the Estates-General (August 1788, for May 1789), which had last met in 1614.',
          'Grievance (the footer): the clergy and nobles had tax privileges and paid little; the Third Estate paid most; the poor harvest of 1788 sent bread prices up in 1789.',
          '17 June 1789 the Third Estate declared itself the National Assembly; 14 July the Bastille; 4 August the nobles\' privileges ended; 26 August the Declaration of the Rights of Man and of the Citizen.'
        ],
        ask: 'How did the American Revolution help cause the French one?',
        listenFor: 'France\'s spending on the American war left it nearly bankrupt, which forced the king to call the assembly where the revolution began.',
        ap: 'KC-5.3. Causation: an effect becomes a cause.'
      }
    },
    {
      phase: 'francecreated', kind: 'timeline', eyebrow: 'II · America and France · What France Created',
      kc: 'KC-5.3', title: 'A kingdom, then a republic, then an empire.',
      footer: 'France was not breaking away from anyone. It was remaking a kingdom.',
      template: {
        range: [1788, 1806],
        tick: 2,
        events: [
          { year: 1789, label: '1789', text: 'The Bastille; the Declaration of the Rights of Man.' },
          { year: 1792, label: '1792', text: 'Monarchy abolished: a republic.' },
          { year: 1793, label: '1793', text: 'The king executed; the Terror begins.' },
          { year: 1799, label: '1799', text: 'Napoleon takes power.' },
          { year: 1804, label: '1804', text: 'Napoleon crowns himself emperor.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: [
          'Republic 1792; king executed 1793; the Terror',
          'Napoleon takes power 1799, emperor 1804',
          'His armies spread the laws, and resentment',
          'Remaking a kingdom, not breaking away'
        ],
        land: [
          'Dates (Britannica): monarchy abolished 21 September 1792; Louis XVI executed 21 January 1793, before the Terror; the Terror from September 1793 to July 1794, about 17,000 official executions and many more deaths in prison; Napoleon\'s coup of 18 Brumaire, November 1799; crowned emperor 2 December 1804.',
          'What France created, for the effects half: the end of noble privilege, a republic, and then an empire whose armies carried the revolution\'s laws (the Napoleonic Code) across Europe and also made many Europeans resent French rule. That resentment is one root of the nationalism on slides 29 to 32 (Day 2).',
          'The footer is the 3.C contrast for slide 17: the 1789 declaration is not a declaration of independence.'
        ],
        ask: 'The revolution began against a king. How did it end up with an emperor?',
        listenFor: 'War and the Terror made people want order; a general took power and made himself emperor.',
        ap: 'KC-5.3.'
      }
    },
    {
      phase: 'haiti', kind: 'story-scene', eyebrow: 'III · Haiti and Spanish America · Haiti, 1791 to 1804',
      kc: 'KC-5.3.III.B', title: 'The words, claimed by people left out.',
      template: {
        caption: 'Toussaint Louverture, a French print of 1802',
        steps: [
          { label: 'Grievance', text: 'France\'s most valuable colony: more than five enslaved people for every free person.' },
          { label: 'Words', text: 'Free people of color claim the 1789 declaration\'s rights; Toussaint, 1793: "Liberty and Equality."' },
          { label: 'Chance', text: 'With France in revolution and the planters divided, the enslaved rise up, August 1791.' },
          { label: 'Created', key: true, text: 'France ends slavery, 1794; Napoleon\'s army defeated; Haiti independent, 1 January 1804.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'More than five enslaved per free person',
          'Free people of color claim the declaration',
          'The enslaved rise first, August 1791',
          'France ends slavery 1794, after the fighting',
          'Napoleon\'s army defeated; independence 1 January 1804',
          'First state founded by people who freed themselves'
        ],
        land: [
          'KC-5.3.III.B: "The American Revolution, the Haitian Revolution, and the Latin American independence movements facilitated the emergence of independent states in the Americas."',
          'The picture is a real print made in Toussaint\'s lifetime: an anonymous hand-colored etching, Paris, 1802, captioned "Toussaint Louverture, Chef des Noirs Insurgés de Saint Domingue" (chief of the Black insurgents of Saint-Domingue). Metropolitan Museum of Art 83.2.934, public domain. A French printmaker\'s idea of him in a general\'s uniform, not a portrait from life.',
          'Grievance: Britannica calls Saint-Domingue France\'s "most prosperous New World possession." Estimates around 1789: 406,000 to 465,000 enslaved, 40,000 to 45,000 white, 28,000 to 32,000 free people of color. The slide gives the floor every estimate meets.',
          'Words: Julien Raimond and Vincent Ogé petitioned the Assembly for the rights of free people of color in 1789 and 1790; Ogé\'s 1790 revolt was crushed; the Assembly granted free people of color equal political rights on 4 April 1792, after the 1791 rising. Chance: the rising of 22 August 1791 in the northern plain. Toussaint, born enslaved and free by the mid-1770s, became its most famous leader; at Camp Turel, 29 August 1793, he declared, "I want Liberty and Equality to reign in Saint Domingue" (Madison Smartt Bell\'s translation).',
          'Order matters: Sonthonax freed the enslaved in the north in August 1793; the Convention abolished slavery in all French colonies on 4 February 1794; Toussaint changed sides to France in May 1794, after the decree. Leclerc\'s army, about 20,000 men, sailed in December 1801 and landed in February 1802. Then the law of 20 May 1802 kept slavery where it had never ended (Martinique), and the decree of 16 July 1802 restored it in Guadeloupe. Toussaint was arrested in June 1802 and died at the Fort de Joux in April 1803. Dessalines submitted to the French after Crête-à-Pierrot, in spring 1802, and turned on them in October 1802, when it looked as if France would bring back slavery; yellow fever and Vertières (November 1803) broke the French army. 1 January 1804, Gonaïves: independence, the country named Haiti from the Taíno name.',
          'Haiti was the second independent state in the Americas and the first founded by people who had freed themselves from slavery. Avoid ranking it "the most radical": it is a historians\' argument, not today\'s objective.'
        ],
        ask: 'Who acted first: France, or the enslaved people of Saint-Domingue?',
        listenFor: 'The enslaved people, in 1791. France\'s 1794 law came after two and a half years of fighting.',
        ap: 'KC-5.3.III.B.'
      }
    },
    {
      phase: 'haitiorder', kind: 'timeline', eyebrow: 'III · Haiti and Spanish America · Haiti, the Order of Events',
      kc: 'KC-5.3.III.B', title: 'Who freed Haiti?',
      footer: 'Toussaint died in a French prison in 1803. Dessalines fought on, and yellow fever and the war destroyed the French army.',
      template: {
        range: [1790, 1806],
        tick: 2,
        events: [
          { year: 1791, label: 'Aug 1791', text: 'The enslaved rise up in the northern plain.' },
          { year: 1793, label: '1793', text: 'Toussaint: "Liberty and Equality" in Saint-Domingue.' },
          { year: 1794, label: 'Feb 1794', text: 'France ends slavery in its colonies. Toussaint then joins France.' },
          { year: 1802, label: '1802', text: 'Napoleon brings back slavery in Guadeloupe and sends an army.' },
          { year: 1804, label: '1 Jan 1804', text: 'Dessalines declares independence: Haiti.' }
        ]
      },
      notes: {
        minutes: 3,
        keys: [
          'The enslaved rose first, 1791',
          'France\'s law came after the fighting, 1794',
          'Toussaint joined France after the law',
          '1802: Napoleon tries to take it back',
          'Haitians defeated Napoleon\'s army',
          'Myth: "France gave Haiti its freedom"'
        ],
        land: [
          'The order is the argument. The same facts are on slide 11\'s notes: the rising of 22 August 1791 in the northern plain; Toussaint at Camp Turel, 29 August 1793, "I want Liberty and Equality to reign in Saint Domingue" (Madison Smartt Bell\'s translation); Sonthonax freed the enslaved in the north in August 1793; the Convention abolished slavery in all French colonies on 4 February 1794; Toussaint changed sides to France in May 1794, after the decree.',
          '1802: Napoleon restored slavery in Guadeloupe and sent Leclerc\'s army, about 20,000 men. Toussaint was arrested and died at the Fort de Joux in April 1803. Dessalines fought on; yellow fever and Vertières (November 1803) broke the French army. 1 January 1804, Gonaïves: independence, the country named Haiti from the Taíno name.',
          'This is the slide for the myth "France gave Haiti its freedom": the enslaved rose up in 1791, France\'s 1794 law followed two and a half years of fighting, and Haitians defeated Napoleon\'s army. Do not swing to "France\'s law made no difference": Toussaint joined France after it.'
        ],
        ask: 'Someone says "France gave Haiti its freedom." Use two dates on this timeline to answer them.',
        listenFor: 'The enslaved rose up in 1791, before France ended slavery in 1794; and in 1802 France tried to take the colony back, and Haitians beat its army.',
        ap: 'KC-5.3.III.B. Sequence is evidence in a causation argument.'
      }
    },
    {
      phase: 'haitieffects', kind: 'ledger', eyebrow: 'III · Haiti and Spanish America · Haiti\'s Effects',
      kc: 'KC-5.3', title: 'One revolution\'s effects reached other countries.',
      template: {
        rows: [
          { name: 'The United States, 1803', mark: 'L', tool: 'Louisiana:', result: 'sold by Napoleon as his army in Saint-Domingue dies.' },
          { name: 'The United States, 1862', mark: 'R', tool: 'Recognition:', result: 'withheld for 58 years by a country that allowed slavery.' },
          { name: 'France, 1825', mark: 'F', tool: 'The price:', result: '150 million francs to recognize Haiti, later cut to 90 million.' },
          { name: 'Spanish America, 1816', mark: 'B', tool: 'Bolívar:', result: 'armed by Haiti, and asked to free the enslaved.' }
        ],
        payoffLabel: 'The College Board',
        payoff: 'New nation-states around the world'
      },
      notes: {
        minutes: 1,
        keys: [
          'The effects half of the objective',
          'Louisiana sold 1803, as the army died',
          'US recognition only in 1862',
          'Indemnity: 150 million francs, cut to 90',
          'Haiti arms Bolívar, 1816: effect becomes cause'
        ],
        land: [
          'Effects, the second half of the objective, and KC-5.3\'s chain of revolutions.',
          'Louisiana: the BnF and recent scholarship link the failure of the 1802 expedition to the sale of Louisiana in 1803, alongside France\'s coming war with Britain. Get the order right: the sale was signed on 30 April 1803, while Leclerc\'s army was dying of yellow fever and before its final defeat at Vertières (18 November 1803); the Office of the Historian says the army "was being decimated by yellow fever." Not "because of Haiti alone": war with Britain was coming too, and Napoleon needed money for it. Say these troubles "helped push him to sell".',
          'Recognition: the Office of the Historian, US Department of State: the United States recognized Haiti in 1862.',
          'The price: France\'s ordinance of 1825 set 150 million francs as the price of recognition; an 1838 treaty cut it to 90 million. Haiti paid off the indemnity by the 1880s, and loans taken to pay it ran into the twentieth century (BnF). Avoid "paid until 1947," which mixes the indemnity with later loans.',
          'Bolívar: slide 14. JSTOR Daily (citing W. F. Lewis, 1969): Pétion promised rifles, munitions, supplies, a printing press and men, on one condition, that Bolívar abolish slavery.'
        ],
        ask: 'Which of these effects shows one revolution helping cause another?',
        listenFor: 'Bolívar: Haiti, the last revolution\'s creation, armed the next one.',
        ap: 'KC-5.3. Effects that become causes.'
      }
    },
    {
      phase: 'spanish', kind: 'case-file', eyebrow: 'III · Haiti and Spanish America · Spanish America, 1810 to 1826',
      kc: 'KC-5.3.III.B', title: 'An empire with no king.',
      template: {
        tag: 'Case',
        place: 'Spanish America',
        date: '1808 to 1826',
        rows: [
          { label: 'Grievance', text: 'Creoles kept out of the top offices, which went to **peninsulares**.' },
          { label: 'Chance', text: 'Napoleon invades Spain and forces its king from the throne, **1808**.' },
          { label: 'Words', text: 'Five years in, Bolívar in exile writes the Letter from Jamaica, **1815**.' },
          { label: 'Created', text: 'By **1826** Spain keeps only Cuba and Puerto Rico in the Americas.' }
        ],
        proves: 'The French Revolution\'s effects, through Napoleon, became Spanish America\'s chance.'
      },
      notes: {
        minutes: 2,
        keys: [
          'Grievance: creoles shut out by peninsulares',
          'Chance: Napoleon takes Spain\'s king, 1808',
          'Juntas and Hidalgo, 1810',
          'By 1826 Spain keeps only Cuba, Puerto Rico',
          'Limits: creole elites on top, slavery lasted'
        ],
        land: [
          'KC-5.3.III.B: "the Latin American independence movements facilitated the emergence of independent states in the Americas."',
          'Grievance: creoles, of Spanish descent and born in the Americas, owned land and businesses but were kept out of the highest offices, which went to peninsulares, men born in Spain; Spain\'s trade rules also limited what they could grow and make. Bolívar: Spain "has kept us in a sort of permanent infancy with regard to public affairs" (Bertrand\'s translation).',
          'Chance: Britannica: with the Spanish king and his son held by Napoleon (the Bayonne abdications, May 1808), juntas formed 1808 to 1810 to rule in Ferdinand VII\'s name, and many moved to independence: Caracas, 19 April 1810; Buenos Aires, 25 May 1810; in Mexico, Miguel Hidalgo\'s call to rise, 16 September 1810. Hidalgo was defeated, captured and executed in 1811; Mexico won independence in 1821 under conservative creoles led by Agustín de Iturbide, who made himself emperor in 1822 (Library of Congress exhibit).',
          'Created: Britannica: "between 1808 and 1826 all of Latin America except the Spanish colonies of Cuba and Puerto Rico slipped out of the hands of the Iberian powers." Mexico (1821), Gran Colombia, Peru, Chile, the Río de la Plata; Brazil from Portugal in 1822, as an empire under Pedro I.',
          'Limits, for the effects half: creole elites took the top places; most new states kept a sharp hierarchy; slavery lasted for decades (Colombia to 1851, Argentina 1853, Venezuela and Peru 1854). Avoid "everyone gained legal equality."'
        ],
        ask: 'Spanish Americans had grievances for decades. Why 1810?',
        listenFor: 'Because in 1808 Napoleon took Spain\'s king, so there was no king to obey: the chance.',
        ap: 'KC-5.3.III.B.'
      }
    },
    {
      phase: 'jamaica', kind: 'source-quote', eyebrow: 'III · Haiti and Spanish America · The Words, 1815',
      kc: 'KC-5.3.I.B', title: 'Bolívar: the tie to Spain is cut.',
      template: {
        quote: 'The hatred that the Peninsula has inspired in us is greater than the ocean between us.',
        attribution: 'Simón Bolívar, the Letter from Jamaica, Kingston, 6 September 1815 (translated by Lewis Bertrand)',
        notice: 'Bolívar argues that Spain has lost Spanish America for good. But he also doubted that a government **"wholly representative"** suited it yet.'
      },
      notes: {
        minutes: 1,
        keys: [
          'Written 1815, in exile, five years in',
          'Before the campaigns that won, 1819 to 1824',
          'Argues the tie to Spain is cut',
          'Doubts fully elected government suits it yet',
          'Avoid the "single government" misquotation'
        ],
        land: [
          'KC-5.3.I.B names Bolívar\'s "Letter from Jamaica" "on the eve of the Latin American revolutions." Be exact about the date: juntas formed from 1809 (La Paz, Quito), and in Caracas and Buenos Aires in 1810, so the letter came about five years into the struggle, written in exile after the patriots\' defeats, to a British reader, to win support. It came before the campaigns that won independence (1819 to 1824), which is the sense in which it is on the eve.',
          'Bertrand\'s translation (Selected Writings of Bolívar, 1951): "the tie that bound her to Spain has been severed"; "The hatred that the Peninsula has inspired in us is greater than the ocean between us"; "we are, moreover, neither Indian nor European, but a species midway between the legitimate proprietors of this country and the Spanish usurpers"; "Events in Costa Firme have proved that institutions which are wholly representative are not suited to our character, customs, and present knowledge."',
          'A misquotation to avoid: "As it has a single origin, a single language ... it ought to have a single government" is Bolívar describing an idea, a single nation for all Spanish America, which he then rejects: "But this is not possible."',
          'The notice line is the hinge for slide 18: Bolívar argues for independence, but not for full self-government yet.'
        ],
        ask: 'What is Bolívar\'s argument in one sentence?',
        listenFor: 'Spanish America can never go back to Spain; it must be independent, though he doubts it is ready to govern itself fully.',
        ap: 'KC-5.3.I.B; sets up 3.C.'
      }
    },
    {
      phase: 'chain', kind: 'diffusion-path', eyebrow: 'IV · The Chain and the Words · The Chain',
      kc: 'KC-5.3.III.B', title: 'Each revolution helped another start or win.',
      footer: 'Follow the links: a debt, words, an invasion, and guns.',
      template: {
        stops: [
          { place: 'America', date: '1775', text: 'A republic won, with costly French help' },
          { place: 'France', date: '1789', text: 'A declaration of rights, and Napoleon\'s armies' },
          { place: 'Saint-Domingue', date: '1791', text: 'The declaration claimed by people left out' },
          { place: 'Spanish America', date: '1810', text: 'Napoleon takes Spain\'s king; Haiti arms Bolívar, 1816' }
        ]
      },
      notes: {
        minutes: 1,
        keys: [
          'America to France: the debt',
          'France to Saint-Domingue: the declaration claimed',
          'France to Spanish America: Napoleon\'s invasion',
          'Haiti to Bolívar, 1816: helped win, not start',
          'Each link is one cause among several'
        ],
        land: [
          'KC-5.3.III.B: the American Revolution "was a model and inspiration for a number of the revolutions that followed."',
          'Say each link aloud: America to France (the debt); France to Saint-Domingue (the declaration claimed, and a France too divided to hold its colony); France to Spanish America (Napoleon\'s invasion of Spain, 1808); Haiti to Spanish America (Pétion\'s aid, 1816).',
          '"Start or win": the first three links are causes (debt, words, Napoleon\'s invasion); the last one, Haiti\'s aid in 1816, came six years after Spanish America\'s revolution began, so it helped it win, not start. Each link is one cause among several. A student who says "the American Revolution caused the Haitian Revolution" has gone too far.'
        ],
        ask: 'Pick one arrow. What exactly traveled along it: an idea, money, an army, or a chance?',
        listenFor: 'Debt from America to France; the words from France to Saint-Domingue; Napoleon\'s army into Spain; guns from Haiti to Bolívar.',
        ap: 'KC-5.3.III.B. Causation across places.'
      }
    },
    {
      phase: 'model', kind: 'sentence-frame', eyebrow: 'IV · The Chain and the Words · Compare, Model',
      title: 'Compare two sources: alike, different, and why.',
      footer: 'Explain the difference by what caused each document.',
      template: {
        frame: 'Both {{source A}} and {{source B}} argue that {{what they share}}, but {{how they differ}}, because {{what caused each one}}.',
        exampleLabel: '1789 and 1793',
        example: 'Both **the Declaration of the Rights of Man** and **Toussaint Louverture** argue that **liberty and equality belong to people by right**, but **the Assembly wrote the words for France, while Toussaint claimed them for enslaved people in a French colony**, because **the Assembly was answering privilege in France and Toussaint was answering slavery in Saint-Domingue**.'
      },
      notes: {
        minutes: 2,
        keys: [
          'CED skill 3.C: compare two arguments',
          'Frame: both, but, because',
          'Model: 1789 declaration beside Toussaint, 1793',
          'The "because" makes it causation',
          'Not the 1776 and 1789 pair: that is Q2'
        ],
        land: [
          'The CED\'s suggested skill, 3.C: "Compare the arguments or main ideas of two sources." Its sample activity (p. 97) asks of the three documents: "How are the authors\' arguments similar? Why? How are the authors\' arguments different? Why?"',
          'The model uses Article 1 of the 1789 declaration, "Men are born and remain free and equal in rights" (Avalon Project), and Toussaint\'s Camp Turel proclamation of 29 August 1793, "I want Liberty and Equality to reign in Saint Domingue" (Bell\'s translation). It deliberately does not use the 1776 and 1789 pair, which is First & 10 question 02 and a Skill Builder choice: a model of that pair would be the answer.',
          'The "because" is what makes it causation as well as comparison: the difference in each document\'s argument comes from the grievance each one answered.'
        ],
        ask: 'What would a weaker answer leave out?',
        listenFor: 'The "because": it would say they are different without saying why.',
        ap: 'Claims and Evidence in Sources 3.C.'
      }
    },
    {
      phase: 'practice', kind: 'balance', eyebrow: 'IV · The Chain and the Words · Compare, Your Turn',
      kc: 'KC-5.3.I.B', title: 'Two documents from the Americas.',
      template: {
        job: 'Who should govern?',
        left: { tag: 'America, 1776', name: 'Declaration of Independence', when: 'Second paragraph', text: '"Governments ... deriving their just powers from the consent of the governed"' },
        right: { tag: 'Jamaica, 1815', name: 'Simón Bolívar', when: 'Letter from Jamaica', text: '"institutions which are wholly representative are not suited to our character, customs, and present knowledge"' },
        claimLabel: 'Your turn',
        claim: 'Use the frame: Both ... argue that ..., but ..., because ... **What happened in Spanish America that might make Bolívar doubt?**'
      },
      notes: {
        minutes: 2,
        keys: [
          'Declaration, 1776, beside Bolívar, 1815',
          'Alike: a far-off ruler lost the right',
          'Different: consent versus doubts about elected government',
          'Because: party spirit wrecked the first Venezuelan republic',
          'Accept any "because" built on evidence'
        ],
        land: [
          'Both texts are verified word for word: the National Archives transcription of 1776; Bertrand\'s translation of 1815.',
          'A strong answer: both argue that a far-off ruler has lost the right to rule and that the people of the Americas should govern themselves, but the Declaration rests government on the people\'s consent while Bolívar doubts that fully elected governments suit Spanish America yet, because, in his own words, "party spirit" and quarrels had wrecked the first Venezuelan republic (1810 to 1812), and Spain had given creoles no practice in governing ("permanent infancy").',
          'Accept other "because" lines that use evidence: Bolívar was writing in exile, beaten; he wanted a strong government to win a long war.'
        ],
        ask: 'Where do the two documents agree, before they disagree?',
        listenFor: 'Both break with a far-off ruler and claim the right to govern themselves.',
        ap: 'KC-5.3.I.B; 3.C.'
      }
    },
    {
      phase: 'recap1', kind: 'close-retell', recap: true, eyebrow: 'Put It Together · Day 1 in One Sentence',
      title: 'What does it take to start a revolution?',
      template: {
        frame: 'A revolution needed a ___, the ___ to name it, and a ___, and each one helped another start or ___ in the Atlantic world.',
        words: ['grievance', 'words', 'chance', 'win'],
        prompt: 'Fill it in from memory. Then put one revolution\'s example in each blank.'
      },
      notes: {
        minutes: 2,
        keys: [
          'The cause half of Objective C',
          'Fill it from memory, then one example per blank',
          'This is Checkpoint 1 in one sentence'
        ],
        land: [
          'Day 1\'s recap, not the topic\'s retelling slide: that is slide 34, on Day 2, when the story is whole.',
          'A strong version with one case: Spanish America had a grievance (creoles kept out of the top offices), the words (the Letter from Jamaica) and a chance (Napoleon took Spain\'s king in 1808), and Haiti, the last revolution\'s creation, helped it win in 1816.',
          'This sentence is Checkpoint 1\'s answer in short: Work Time is next.'
        ],
        ask: 'Which revolution gives you the easiest example for every blank?',
        listenFor: 'Any of the four, with a real grievance, document and chance; the strongest name a link to another revolution.'
      }
    },
    {
      phase: 'worktime1', kind: 'launch-pad', eyebrow: 'Day 1 Work Time · Modules 05, 06',
      title: 'Now you do the history.',
      footer: 'In this order. Submit Checkpoint 1 before next class: we will look at the class\'s answers together.',
      template: {
        modules: [
          { code: 'Module 05', name: 'Skill Builder', note: 'Compare two sources, then write a thesis.', url: '../unit-5/lesson-5-2-nationalism-and-revolutions.html#modules' },
          { code: 'Module 06', name: 'Checkpoint 1', note: 'On your own, no coach. Then submit it.', url: '../unit-5/lesson-5-2-nationalism-and-revolutions.html#modules' }
        ]
      },
      notes: {
        minutes: 30,
        keys: [
          'Two modules today, in order',
          'Skill Builder: compare sources, then a thesis',
          'Checkpoint 1: no coach, then Submit',
          'Submitted tonight = in Class Pulse next class',
          'Skill Builder unfinished: finish it in Day 2 Work Time',
          'Early finishers: Saint-Domingue Constitution'
        ],
        land: [
          'Day 1\'s required modules, from the schedule: 02 (the reading, Part 1), 05 and 06. Day 2 carries 07, 08 and 10.',
          'The Skill Builder (Module 05) practices the CED\'s suggested skill, 3.C, compare the arguments of two sources. It models the comparison on the 1789 declaration and Toussaint\'s 1793 proclamation, the pair on slide 17, then has students choose a pair, the Declaration of Independence with the Letter from Jamaica or with the 1789 declaration, and write three sentences: each argument in their own words, one way the two agree and one way they differ, and what caused the difference. Circulate for the "because": the difference explained by what caused each document. It ends with a second thesis rep: "What caused the revolutions of 1750 to 1900?" The Writing Move box is folded this time, with a model on a Unit 3 question (how rulers made power look legitimate). Ask: "Which two causes is your thesis promising to prove?"',
          'Checkpoint 1 (Module 06), with no coach, is the diagnostic for Targets 1 and 2: one revolution\'s grievance, words and chance; what it created; and how it helped another revolution start or win, or was helped by one. Liberalism and democracy moved to Checkpoint 2 with the split, because they are Day 2\'s story.',
          'Class Pulse reads only submitted work. Remind students to press Submit on Checkpoint 1 before they leave, or tonight: Day 2 opens with Class Pulse on it.',
          'Early finishers: the Saint-Domingue Constitution (Module 09) puts students on the council in Port-Républicain in spring 1801, deciding how work on the land is organized and how the colony stands with France. Its reflection asks for one cause of the Haitian Revolution, one effect, and how the council\'s choice could have changed what happened next. Or the Evidence Lab (Module 07).'
        ],
        ask: 'What caused the difference you found between your two sources?',
        listenFor: 'Skill Builder: each document\'s argument tied to its grievance or its moment. Thesis: two named causes, not a repeat of the question. Checkpoint 1: a detail for each ingredient, and a link to another revolution.'
      }
    },
    {
      phase: 'close1', kind: 'frame-subtitle', eyebrow: 'Day 1 · The Landing',
      title: 'Grievance + words + a chance = revolution.',
      subtitle: 'Toussaint Louverture, as a French printmaker imagined him in 1802. Next class: what did the revolutions create?',
      notes: {
        minutes: 2,
        keys: [
          'Land the recipe',
          'Real print, 1802: a French view, not a portrait',
          'Next class: what the revolutions created',
          'Reminder: submit Checkpoint 1'
        ],
        land: [
          'The picture is slide 11\'s print: an anonymous hand-colored etching, Paris, 1802, "Toussaint Louverture, Chef des Noirs Insurgés de Saint Domingue." Metropolitan Museum of Art 83.2.934, public domain. A French printmaker\'s idea of him, not a portrait from life.',
          'Land the first half of the spine, then point to next class: the revolutions built new states, new ideas about government, and a new loyalty, to the nation.'
        ],
        ask: 'Say the recipe with one example.',
        listenFor: 'A grievance, the words and a chance, with a real case: the enslaved of Saint-Domingue, the 1789 declaration claimed, France in revolution.'
      }
    },
    {
      phase: 'beready2', kind: 'beready-recall', eyebrow: 'Day 2 of 2 · BeReady · No Notes',
      title: 'Pull it back from memory.',
      template: {
        questions: [
          { label: 'Topic 5.2, Day 1', text: 'A revolution needed three things. What were they?' },
          { label: 'Topic 5.2, Day 1', text: 'How did the American Revolution help cause the French Revolution?' },
          { label: 'Topic 5.2, Day 1', text: 'In Saint-Domingue, who acted first: France, or the enslaved?' }
        ],
        turn: 'Last class: **what it took to start a revolution.** Today: what did the revolutions leave behind?'
      },
      notes: {
        minutes: 4,
        keys: [
          'Fast answers, no reteaching',
          'Recall: grievance, words, chance',
          'The debt; the enslaved rose first, 1791',
          'Bridge: what did they leave behind?'
        ],
        land: [
          'No notes. Take fast answers and do not reteach: Class Pulse is next, and it is the reteach.',
          'Accept: a grievance, the words to name it and a chance to act (slide 6); helping the Americans win cost France a fortune and left the king nearly bankrupt by 1788, so he called the Estates-General (slide 9); the enslaved rose up in August 1791, and France ended slavery in 1794, after the fighting (slide 12).'
        ],
        ask: 'If revolutions were about getting rid of a king, what did people put in the king\'s place?',
        listenFor: 'A republic, a constitution, an elected government: today\'s first section.',
        ap: 'Retrieval plus bridge: Day 1 gave the causes; Day 2 is the effects half of the objective.'
      }
    },
    {
      phase: 'pulse', kind: 'story-steps', review: true, eyebrow: 'Day 2 · Class Pulse · Checkpoint 1',
      title: 'Checkpoint 1, read together.',
      footer: 'No names and no one\'s words: what the class did well, and what to fix.',
      template: {
        steps: [
          { label: 'Criterion 1', text: 'The grievance, the words and the chance, with a detail for each.' },
          { label: 'Criterion 2', text: 'What the revolution created.' },
          { label: 'Criterion 3', text: 'One link to another revolution.', key: true }
        ]
      },
      notes: {
        minutes: 10,
        keys: [
          'Open Class Pulse: Topic 5.2, Checkpoint 1',
          'Projector tab: the wall shows no names',
          'How the class did, then what to revisit',
          'Wrong ideas, then the model answer',
          'Back to the deck: slide 24'
        ],
        land: [
          'The three steps are Checkpoint 1\'s three criteria, the same ones Class Pulse draws a bar for.',
          'Open Class Pulse from Quick launch (Class Pulse, Day 2), choose Topic 5.2 and Checkpoint 1, and pull in the work. Open the Projector tab: teacher/class-pulse-projector.html is a second window for the wall, with no names, no "Student 01" and no student\'s words. Step through it with the arrow keys or the clicker: the question, how the class did, what to revisit, wrong ideas, then a model answer per criterion if one is pasted in.',
          'Class Pulse reads only submitted work. If few answers are in, use this slide alone: name each criterion, take two answers aloud from volunteers, and say what a strong one has.',
          'Students revise their own Checkpoint 1 in Work Time if the class review showed them a gap; the revised answer is what goes to Canvas.'
        ],
        ask: 'Which criterion did the class find hardest, and what would fix it?',
        listenFor: 'Usually criterion 3, the link: France\'s debt from the American war; the 1789 declaration claimed in Saint-Domingue; Napoleon taking Spain\'s king; Haiti arming Bolívar.'
      }
    },
    {
      phase: 'question2', kind: 'frame-subtitle', eyebrow: 'Day 2 · The Question',
      title: 'What did the revolutions create?',
      subtitle: 'The Bastille, 14 July 1789, etched a year later. The revolutions broke the old order. What did they put in its place?',
      notes: {
        minutes: 1,
        keys: [
          'Same etching as Day 1: the Bastille, 1790',
          'Day 1 was causes; today is effects',
          'Predict: what replaced the king?'
        ],
        land: [
          'The picture is Day 1\'s question picture, on purpose: Charles Thévenin, The Storming of the Bastille, July 14, 1789, an etching made in 1790. Cleveland Museum of Art 2015.21, public domain.',
          'The question is the effects half of learning objective C: "Explain causes and effects of the various revolutions."'
        ],
        ask: 'Predict: once the king was gone, what did people need to decide?',
        listenFor: 'Who rules now, who votes, and who counts as "the people."'
      }
    },
    {
      phase: 'roadmap2', kind: 'road-map', eyebrow: 'Day 2 of 2 · Today\'s Road Map',
      title: 'Where we are going today.',
      template: {
        question: 'What did the revolutions create?',
        stops: [
          { label: 'V', text: 'New ways to govern' },
          { label: 'VI', text: 'The nation redraws the map' },
          { label: '✓', text: 'Put it together: how revolutions made nations', key: true }
        ],
        thenLabel: 'Then',
        then: 'Primary Source · Checkpoint 2'
      },
      notes: {
        minutes: 1,
        keys: [
          'Day 2 of 2: what the revolutions created',
          'Two sections, then the whole topic',
          'Same headers as your outline'
        ],
        land: [
          'Read the two headers aloud before the reading. Sections I to IV were Day 1; V and VI finish the story, and the retelling slide (33) puts both days together.'
        ],
        ask: 'What do you think "the nation" means?',
        listenFor: 'Any guess; return to it on slide 29.'
      }
    },
    {
      phase: 'first10b', kind: 'action', eyebrow: 'Module 02 · First & 10 · Part 2',
      title: 'Read for what they created.',
      subtitle: 'Open the same reading. Read the last two sections, "New Ways to Govern, and a New Loyalty" and "Nationalism Redraws the Map," and answer question 3.',
      action: { label: 'Open First & 10', url: '../unit-5/first-and-10-topic-5-2-nationalism-and-revolutions-capture.html?v=response-id-fix-v1' },
      notes: {
        minutes: 8,
        keys: [
          'Same reading, last two sections',
          'Answer question 3: nationalism both ways',
          'Day 1 answers are still there',
          'Answers reach Canvas via Gather'
        ],
        land: [
          'Students open the same First & 10 and read its last two sections (about 1,100 words): New Ways to Govern, and a New Loyalty; and Nationalism Redraws the Map. The reading keeps what a student typed on Day 1 in this browser, so questions 1 and 2 are still there.',
          'Question 03 is nationalism both ways: it joined some states and pulled peoples away from empires. The three answers reach Canvas through Gather All My Work.'
        ],
        ask: 'Name one country nationalism joined together, and one people it pulled away from an empire.',
        listenFor: 'Italy or Germany; Greece, Serbia, Montenegro or Romania from the Ottoman Empire.'
      }
    },
    {
      phase: 'ideas', kind: 'branch-tree', eyebrow: 'V · New Ways to Govern · What the Revolutions Created',
      kc: 'KC-5.3.IV.A.i', title: 'New answers to "how should a country be run?"',
      footer: 'These ideas helped set off new revolutions in Europe in 1830 and 1848. Most of the uprisings of 1848 were crushed within two years.',
      template: {
        claimLabel: 'Discontent with kings and empires made',
        claim: '**New systems and ideas**',
        branches: [
          { label: 'Republic', note: 'No king; leaders elected under a written constitution', items: ['United States, constitution of 1787', 'France, 1792'] },
          { label: 'Liberalism', note: 'A constitution and parliament limit the government and protect rights', items: ['free speech', 'free press', 'property'] },
          { label: 'Democracy', note: 'Rule by the people: the vote for all men', items: ['France, 1848'] }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Discontent with kings made new systems and ideas',
          'Republic: no king, a written constitution',
          '19th-century liberalism: limits and rights, not today\'s meaning',
          'Democracy: the vote for all men',
          '1830 and 1848: most uprisings crushed',
          'An effect that became a cause'
        ],
        land: [
          'KC-5.3.IV.A.i: "Discontent with monarchist and imperial rule encouraged the development of systems of government and various ideologies, including democracy and 19th-century liberalism."',
          'Republic dates: the United States governed without a king from 1776 (state constitutions, the Articles of Confederation ratified 1781), and the 1787 Constitution made the federal republic; France abolished its monarchy in 1792.',
          'Liberalism, as the College Board means "19th-century liberalism": government limited by a constitution and an elected parliament, individual rights (speech, press, religion, property), often a vote limited to men with property. Not today\'s American meaning of "liberal."',
          'Democracy: rule by the people; in the 1800s, the push to give all men the vote. France\'s 1848 vote for all adult men is 5.1\'s (bridge only).',
          '1830: revolutions in France, Belgium, Poland and parts of Germany and Italy. 1848: France, the German and Italian states, the Austrian Empire; most crushed by 1849 to 1850 (Britannica, "Revolutions of 1848").'
        ],
        ask: 'A liberal in 1830 and a democrat in 1848 both wanted a constitution. What would they argue about?',
        listenFor: 'Who gets to vote: only men with property, or all men.',
        ap: 'KC-5.3.IV.A.i. An effect that became a cause.'
      }
    },
    {
      phase: 'spectrum', kind: 'spectrum', eyebrow: 'V · New Ways to Govern · The Political Spectrum',
      kc: 'KC-5.3.IV.A.i', title: 'Left, right, and center.',
      template: {
        valuesLabel: 'Support the values of',
        note: '*In the 1800s these labels meant something different. Free markets and little government interference were **liberal** ideas then, and **conservatives** defended kings, the established church and the old social order.',
        positions: [
          { place: 'Extreme Left', name: 'Radicals', wants: 'Immediate, fundamental change. Extreme radicals favor change through violence.', values: ['Human rights', 'Egalitarianism (equality for all)', 'Freedom', 'Internationalism'] },
          { place: 'Left', name: 'Liberals*', wants: 'Change through peaceful and legal means, through government policy.', values: ['Human rights', 'Personal liberty'] },
          { place: 'Center', name: 'Moderates', wants: 'Gradual change.', values: ['Human rights, with some limits', 'Personal liberty, with some controls', 'Equality, with some inequality', 'International cooperation, while defending national interests'] },
          { place: 'Right', name: 'Conservatives*', wants: 'Usually content with things as they are: keep existing traditions and the social order.', values: ['Little government interference', 'Few limits on personal freedom', 'Private property', 'Law and order', 'Some elitism'] },
          { place: 'Extreme Right', name: 'Reactionaries', wants: 'A return to the "good old days." Extreme reactionaries favor change through violence.', values: ['Authoritarian rule', 'Inequality', 'Private property', 'Preserving and advancing national interests'] }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Left and right: seats in the National Assembly, 1789',
          'Read across: how much change, and how fast?',
          'Liberals sit left of center: change by legal means',
          'Bastille crowd far left, old order far right',
          'Caution: the labels have moved since the 1800s'
        ],
        land: [
          'Jeff\'s political spectrum chart, rebuilt in the deck\'s style on 2026-12-04 (his request). The five positions, what each wants and the values listed are his chart\'s, lightly reworded for a ninth grader ("thorough violence" read as "through violence"; "egalitarianism" glossed).',
          'Say it aloud (it was the slide footer until the asterisk note needed the room): where the words come from. In the late summer of 1789 the National Assembly\'s deputies began to sit by opinion, supporters of the king\'s power to the right of the president\'s chair and those who wanted bigger change to the left. The seating stuck, and so did the words. A Day 1 callback: this is the Assembly the Third Estate declared in June 1789 (slide 9).',
          'The asterisk note on the slide (Jeff, 2026-12-04) is this caution: the chart describes the spectrum as it is usually taught today. In the 1800s the labels sat differently. Free markets and "little government interference" were liberal ideas then (laissez-faire, which the course meets in the industrial topics), and conservatives defended kings, established churches and the old social order, as the great powers did at the Congress of Vienna in 1815. That is why slide 27 says the College Board means "19th-century liberalism," not today\'s American meaning of "liberal."',
          'Placing this topic\'s people: the Paris crowd at the Bastille and the Jacobins of the Terror acted like radicals (immediate, fundamental change, by force); the liberals at Frankfurt in 1848 wanted a constitution and a parliament (slide 31); Bismarck, a Prussian conservative, united Germany by war from the top.'
        ],
        ask: 'Where on this line would you put the crowd that stormed the Bastille? Where would you put a French noble who wanted the king\'s full power back?',
        listenFor: 'The crowd far left, radical: immediate, fundamental change, by force. The noble far right, reactionary: a return to the "good old days."',
        ap: 'KC-5.3.IV.A.i: the ideologies that discontent with monarchy produced, set on one line.'
      }
    },
    {
      phase: 'nation', kind: 'cause-chain', eyebrow: 'VI · The Nation · From the People to the Nation',
      kc: 'KC-5.3.II.ii', title: 'A state belongs to its people. Which people?',
      footer: '1793: "all Frenchmen are in permanent requisition for the service of the armies," and the old are to preach "the unity of the Republic."',
      template: {
        steps: [
          { label: 'The revolutions', text: 'A state belongs to its people' },
          { label: 'The question', text: 'Which people?' },
          { label: 'The nation', text: 'People who share a language, a religion, customs and a homeland', key: true },
          { label: 'Governments use it', text: 'The whole nation called to war' }
        ],
        links: ['raise', 'answer', 'used']
      },
      notes: {
        minutes: 1,
        keys: [
          'A state belongs to its people: which people?',
          'Nation: language, religion, customs, homeland',
          'Governments harness it: France calls everyone, 1793',
          'BeReady prompt 3 returns: sovereignty in the nation'
        ],
        land: [
          'KC-5.3.II.ii: "People around the world developed a new sense of commonality based on language, religion, social customs, and territory. This was sometimes harnessed by governments to foster a sense of unity." The four words in the third box are the CED\'s own list.',
          'BeReady prompt 3 returns here: in 1789 sovereignty "resides essentially in the nation."',
          'The footer is the levée en masse, 23 August 1793 (Fordham Sourcebook, from Anderson, 1908): young men to fight, married men to forge arms, women to make tents and serve in hospitals, children to turn linen into lint, and the old to "preach the hatred of kings and the unity of the Republic." A government harnessing the nation.',
          'Nationalism also cut the other way: Napoleon\'s rule stirred Spanish and German resentment of the French. That is slides 30 to 32.'
        ],
        ask: 'Why would a government want people to feel like one nation?',
        listenFor: 'So they will fight, pay and obey for the nation, not just because a king tells them to.',
        ap: 'KC-5.3.II.ii.'
      }
    },
    {
      phase: 'unify', kind: 'frame-pair', eyebrow: 'VI · The Nation · Nationalism Joins States',
      kc: 'KC-5.3.II.iii', title: 'Two nations, many states, one country each.',
      template: {
        rows: [
          { label: 'Italy', text: '**Cavour**, **Garibaldi**, Piedmont; wars and uprisings → **Italy, 1861**' },
          { label: 'Germany', text: '**Bismarck**, Prussia; three wars → **German Empire, 1871**' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Nationalists sought to unite fragmented regions',
          'Italy: Cavour, Garibaldi; 1861, Venetia 1866, Rome 1870',
          'Germany: Prussia, Bismarck, three wars; 1871',
          'Italy mixed uprisings and war; Germany from the top',
          '"Imagined": a nation is something people believe in'
        ],
        land: [
          'KC-5.3.II.iii: "Newly imagined national communities often linked this new national identity with borders of the state, and in some cases, nationalists ... sought unification of fragmented regions." The CED names "German and Italian unifications."',
          'Italy (Britannica, "Risorgimento"): Piedmont-Sardinia, with France, defeated Austria in 1859; Garibaldi\'s Thousand took Sicily and Naples in 1860; the Kingdom of Italy proclaimed 17 March 1861; Venetia added 1866; Rome taken 1870 and the capital from 1871.',
          'Germany: the German Confederation of 1815 had 39 members; Prussia\'s wars with Denmark (1864), Austria (1866) and France (1870 to 1871); the empire proclaimed 18 January 1871 (slide 31).',
          'The CED\'s word "imagined" matters: a nation is something people come to believe they belong to. Italians in 1861 did not all speak the same Italian.'
        ],
        ask: 'Both countries were united. What is the biggest difference in how?',
        listenFor: 'Italy mixed uprisings like Garibaldi\'s with war; Germany was united mainly by Prussia\'s wars, led from the top by Bismarck.',
        ap: 'KC-5.3.II.iii. A comparison inside a causation topic.'
      }
    },
    {
      phase: 'versailles', kind: 'story-scene', eyebrow: 'VI · The Nation · Germany, 1848 to 1871',
      kc: 'KC-5.3.II.iii', title: 'Not by speeches, but by iron and blood.',
      template: {
        caption: 'The Hall of Mirrors at Versailles, etched in 1684',
        steps: [
          { label: '1848', text: 'Liberals at Frankfurt try to unite Germany with a parliament and a constitution, and fail.' },
          { label: '1862', text: 'Bismarck: great questions are decided "by iron and blood," not "by speeches and majority resolutions."' },
          { label: '1864 to 1871', text: 'Three wars, against Denmark, Austria and France.' },
          { label: '18 January 1871', key: true, text: 'The German Empire is proclaimed in Louis XIV\'s Hall of Mirrors.' }
        ]
      },
      notes: {
        minutes: 1,
        keys: [
          'Frankfurt, 1848: the liberals fail',
          'Bismarck, 1862: iron and blood, not speeches',
          'Reported speech, not his exact words',
          'Empire proclaimed in the Hall of Mirrors, 1871',
          'The etching is from 1684, not 1871'
        ],
        land: [
          'The picture is a real print: Sébastien Leclerc I, Galerie des Glaces at Versailles, etching, 1684, the hall as Louis XIV\'s court knew it, the year it was finished. Metropolitan Museum of Art 53.600.2784, public domain. It is not a picture of 1871. The callback is Topic 3.2: the palace of the divine-right king is where a nation-state was proclaimed, after Prussia\'s army defeated France.',
          'Frankfurt: the National Assembly of 1848 to 1849 wrote a constitution and offered the crown to Frederick William IV of Prussia, who refused it in April 1849.',
          'Bismarck to the Prussian budget committee, 30 September 1862 (German History in Documents and Images, trans. Jeremiah Riemer): "it is not by speeches and majority resolutions that the great questions of the time are decided—that was the big mistake of 1848 and 1849—but by iron and blood." It is a summary in reported speech, not his exact words; GHDI\'s note says it "does not always reproduce Bismarck\'s speech word for word, although on occasion it comes close to a verbatim transcript."',
          'Château de Versailles: the empire was proclaimed in the Hall of Mirrors on 18 January 1871.',
          'The portrait above the hall is Bismarck in a Prussian spiked helmet, a picture Jeff supplied on 2026-12-04; its source and date are not recorded, so do not date it for students. Point at the uniform: the man who said "iron and blood" chose to be seen as a soldier.'
        ],
        ask: 'Bismarck says the liberals of 1848 made a mistake. What does he think works instead?',
        listenFor: 'Armies and war, not parliaments and votes.',
        ap: 'KC-5.3.II.iii; links back to KC-5.3.IV.A.i (the liberals of 1848).'
      }
    },
    {
      phase: 'break', kind: 'face-off', eyebrow: 'VI · The Nation · Pulling Away from an Empire',
      kc: 'KC-5.3.II.iii', title: 'Nation against empire.',
      footer: 'Nationalists challenged boundaries; the empire tried a loyalty of its own.',
      template: {
        left: { name: 'Balkan nationalists', note: 'Greeks, Serbs and others who wanted states of their own.' },
        right: { name: 'Ottoman Empire', note: 'Ruled many peoples, Muslim and Christian.' },
        between: { label: 'Contested', name: 'The Balkans', note: 'Southeastern Europe' },
        disputes: [
          { tag: 'Greece', text: 'Rises in 1821; declared an independent state, to have a king, by Britain, France and Russia in 1830.' },
          { tag: 'Serbia and others', text: 'Serbia wins self-rule; after Russia beats the Ottomans, Serbia, Montenegro and Romania win independence, 1878.' },
          { tag: 'Ottomanism', text: '1856: equal treatment promised to all subjects; 1869: every subject an Ottoman citizen. One loyalty, to the empire.' }
        ]
      },
      notes: {
        minutes: 2,
        keys: [
          'Nationalists challenged boundaries',
          'Greece: rises 1821, independent 1830',
          '1878: Serbia, Montenegro, Romania independent',
          'Ottomanism: one loyalty, to the empire',
          'It did not stop the Balkan states leaving',
          'Class ahead: Māori, Rodríguez de Tió'
        ],
        land: [
          'KC-5.3.II.iii: "in some cases, nationalists challenged boundaries." The CED names "Balkan nationalisms" and "Ottomanism."',
          'Greece (Britannica): the war began in 1821; the London protocol of 3 February 1830 declared Greece "an independent monarchical state" under the powers\' protection; the sultan recognized it in 1832. Serbia: risings of 1804 and 1815 and self-rule recognized by 1830, but full independence only in 1878; Greece was the first to be declared fully independent (1830). If a student says "first," ask whether they mean self-rule or independence. 1878: after Russia defeated the Ottomans in the war of 1877 to 1878 (Serbia, Montenegro and Romania fought on its side), the Congress and Treaty of Berlin recognized Serbia, Montenegro and Romania as independent. War between empires, not nationalism alone, settled it; Bulgaria became a self-governing principality still under the sultan.',
          'Ottomanism is the government harnessing a shared loyalty (KC-5.3.II.ii) against nationalism: the Reform Edict of 1856 promised equality in education, appointments and justice regardless of religion; the nationality law of 1869 made "Ottoman" every subject\'s legal status. The empire\'s wider reforms, the Tanzimat, belong to Topic 5.8; here it is only the idea of one loyalty.',
          'It did not stop the Balkan states from leaving, which is the effect to land.',
          'For a class that is ahead (on the Myth and Evidence slide until 2026-11-08), the CED\'s other cases of nationalists challenging boundaries: in New Zealand, Māori groups chose a king in 1858 (the Kīngitanga) to hold their land against settlers, and fought the New Zealand Wars of the 1840s to 1870s; in Puerto Rico, Lola Rodríguez de Tió wrote revolutionary words for "La Borinqueña" (1868). The Philippines, which was in these notes, has its own slide (32) since 2026-12-01.'
        ],
        ask: 'Why might "be loyal to the empire" lose to "be loyal to your nation"?',
        listenFor: 'A nation is people like you, who share your language and religion; an empire is a ruler far away. And the promised equality often was not real in practice.',
        ap: 'KC-5.3.II.iii, with Ottomanism under KC-5.3.II.ii.'
      }
    },
    {
      phase: 'philippines', kind: 'case-file', eyebrow: 'VI · The Nation · Beyond Europe',
      kc: 'KC-5.3.II.iii', title: 'The idea reaches the Philippines.',
      template: {
        tag: 'Case',
        place: 'The Spanish Philippines',
        date: '1880s to 1896',
        rows: [
          { label: 'Grievance', text: 'Filipinos do not have equal rights with **Spaniards**.' },
          { label: 'Words', text: 'Writers of the **Propaganda Movement**, among them José Rizal, demand equal rights.' },
          { label: 'Then', text: 'Spain executes Rizal in **1896**, during a revolution against its rule.' }
        ],
        proves: 'The idea of the nation reached beyond Europe and the Americas.'
      },
      notes: {
        minutes: 2,
        keys: [
          'A CED example: the Propaganda Movement',
          'Spanish colony in Asia; Filipinos demand equal rights',
          'José Rizal executed by Spain, 1896',
          'Same recipe: grievance, words, a chance',
          'Class ahead: Māori, Rodríguez de Tió (slide 32)'
        ],
        land: [
          'KC-5.3.II.iii: "in some cases, nationalists challenged boundaries." The CED names the "Propaganda Movement in the Philippines" as an illustrative example. Until 2026-12-01 it was one sentence in the reading and in slide 32\'s notes; the two-day split gave it a slide.',
          'The facts are the reading\'s: in the Spanish Philippines in the 1880s and 1890s, Filipino writers in the Propaganda Movement, among them José Rizal, demanded equal rights with Spaniards; Spain executed Rizal in 1896, during a revolution against its rule.',
          'The point to land is reach: the nation as a loyalty was not only a European and American idea by the end of the century. Keep it to these facts; the Philippine Revolution and what followed it are not this topic.'
        ],
        ask: 'Use Day 1\'s recipe on this case. Which ingredients can you find?',
        listenFor: 'A grievance (no equal rights with Spaniards) and the words (the Propaganda Movement\'s writing); by 1896 a revolution against Spain\'s rule had begun.',
        ap: 'KC-5.3.II.iii; the CED\'s illustrative example.'
      }
    },
    {
      retelling: true,
      phase: 'retell', kind: 'cause-chain', eyebrow: 'Put It Together · The Whole Topic',
      title: 'How revolutions made nations.',
      footer: 'Grievance + words + a chance = revolution. Then the nation redrew the map.',
      template: {
        steps: [
          { label: 'The causes', text: 'A grievance, the words, a chance' },
          { label: 'Revolution', text: 'America, France, Haiti, Spanish America, each helping another start or win' },
          { label: 'What it created', text: 'New states, republics, liberalism and democracy' },
          { label: 'The nation', text: 'Joins states (Italy, Germany) or pulls peoples from empires (the Balkans)', key: true }
        ],
        links: ['meet in', 'create', 'leave behind']
      },
      notes: {
        minutes: 4,
        keys: [
          'Close notes, redraw four boxes and three arrows',
          'Causes, revolution, what it created, the nation',
          'Third box: effects become causes',
          'Correct myths here, without the opposite mistake'
        ],
        land: [
          'The retelling slide: the cause chain the whole deck has built. Ask students to close their notes and redraw it, four boxes and three arrows, then compare with the slide.',
          'Point to the third box: it is where effects become causes. Liberalism and democracy (an effect) set off 1830 and 1848 (a cause); the nation (an effect of the revolutions) causes unification and breakup.',
          'Correct the three myths here if they come up (they were the Myth and Evidence slide until 2026-11-08, and are in the outline\'s Watch for list), naming the opposite mistake each time. "The Enlightenment alone caused the revolutions": the ideas gave revolutionaries their words, but taxes, debt, bread, slavery and Napoleon\'s invasion of Spain mattered too; the first box is three causes, and the words are one of them, so do not swing to "ideas did not matter" (the recipe, slide 6). "France gave Haiti its freedom": the enslaved rose up in 1791, France\'s 1794 law followed the fighting, and Haitians defeated Napoleon\'s army; but do not swing to "France\'s law made no difference": Toussaint joined France after it (slides 11 and 12). "Nationalism only built countries": it joined Italy and Germany and also pulled Greece, Serbia, Montenegro and Romania away from the Ottoman Empire; but do not swing to "nationalism broke the Ottoman Empire apart": the empire lasted to 1922 (slides 30 to 32). The one that most hurts an essay is the first: a single cause is a weak causation argument.'
        ],
        ask: 'Redraw it from memory. Which arrow is the one where an effect becomes a cause?',
        listenFor: 'The last two: the ideas and the nation the revolutions created went on to cause new revolutions and new countries.'
      }
    },
    {
      phase: 'synthesis', kind: 'close-retell', eyebrow: 'Put It Together · Say It in One Sentence',
      title: 'Say it in one sentence.',
      template: {
        frame: 'A revolution needed a ___, the ___ to name it, and a ___. Each helped another start or ___. They made new ___ and the nation, which ___ some states and pulled peoples from empires.',
        words: ['grievance', 'words', 'chance', 'win', 'states', 'joined'],
        prompt: 'Fill it in from memory. Then say it with one example in each blank.'
      },
      notes: {
        minutes: 1,
        keys: [
          'Objective C answered in one sentence',
          'Fill it from memory, then one example per blank',
          'An example in each blank makes an AP answer'
        ],
        land: [
          'Learning objective C: "Explain causes and effects of the various revolutions in the period from 1750 to 1900." The sentence is the whole answer; the examples make it an AP answer.',
          'A strong version: Revolutions came when a grievance (British taxes, privilege and bread, slavery, exclusion from office), the words to name it (the 1776 and 1789 declarations, the Letter from Jamaica) and a chance (distance and the end of the French threat, a bankrupt king, a France in revolution, Napoleon\'s invasion of Spain) came together; each one helped another start or win; and they created new states and the nation, which joined Italy and Germany and pulled Greece and Serbia away from the Ottoman Empire.'
        ],
        ask: 'Which blank is hardest to fill with an example?',
        listenFor: 'Students who can name one example per blank have the objective.'
      }
    },
    {
      phase: 'worktime', kind: 'launch-pad', eyebrow: 'Day 2 Work Time · Modules 07, 08, 10',
      title: 'Now you do the history.',
      footer: 'In this order. Skill Builder not finished on Day 1? Do it first. Checkpoint 2 not finished in class? It is homework.',
      template: {
        modules: [
          { code: 'Module 07', name: 'Evidence Lab', note: 'Two cards: what each shows about a cause or an effect, and what it cannot tell you.', url: '../unit-5/lesson-5-2-nationalism-and-revolutions.html#modules' },
          { code: 'Module 08', name: 'Primary Source', note: 'The Letter from Jamaica: three short answers.', url: '../unit-5/lesson-5-2-nationalism-and-revolutions.html#modules' },
          { code: 'Module 10', name: 'Checkpoint 2', note: 'Draft, work with Socrates, revise.', url: '../unit-5/lesson-5-2-nationalism-and-revolutions.html#modules' }
        ]
      },
      notes: {
        minutes: 38,
        keys: [
          'Three modules today, in order',
          'Day 1 leftovers first: Skill Builder, Checkpoint 1 revision',
          'Evidence Lab: two cards, cause or effect, and a limit',
          'Primary Source: (a), (b), (c), one answer each',
          'Checkpoint 2: new ideas, the nation, joins and pulls away',
          'Checkpoint 2 unfinished = homework',
          'Then Gather All My Work into Canvas'
        ],
        land: [
          'Day 2\'s required modules, from the schedule: 02 (the reading, Part 2), 07, 08 and 10 (Jeff added 07 on 2026-12-02). Day 1 carried 05 and 06. Students who did not finish the Skill Builder on Day 1 finish it first, and anyone whose Checkpoint 1 the class review showed a gap revises it.',
          'The Primary Source (Module 08), the Letter from Jamaica, is short-answer practice: (a) identify and describe the grievance in Passage 2 (Spain denied creoles their rights and kept them in "a sort of permanent infancy" in public affairs, shut out of governing); (b) explain what Passage 3 suggests about the government he wanted (something other than a wholly representative government, with more authority at the center); (c) explain one way Passage 3 differs from the Declaration of Independence\'s "consent of the governed" and what caused it (Bolívar thought people kept out of governing under Spain were not ready for it, and he had watched Venezuela\'s first republic fall). Ask: "Which part is your explain, and where is its because?"',
          'Checkpoint 2 (Module 10): draft, Socrates, revise. It assesses Target 3 (KC-5.3.IV.A.i, II.ii and II.iii) and declares Causation. Since the two-day split it opens with one sentence on liberalism or democracy as a new idea about government (moved from Checkpoint 1, because it is Day 2\'s story). A strong answer then explains the nation as shared language, religion, customs and homeland; names how a government used shared loyalty (France 1793; Ottomanism as an attempt to hold back nationalism); names a unification (Italy 1861, with Venetia 1866 and Rome 1870, or Germany 1871) and a people pulled away from the Ottoman Empire (Greece 1830, or Serbia, Montenegro and Romania 1878); and says how: nationalists wanted one state with borders to match the nation. The Ottoman Empire itself lasted to 1922; avoid "nationalism broke the Ottoman Empire apart" for this period. The revised answer in the box is what goes to Canvas; if it is not finished in class, it is homework.',
          'The Evidence Lab (Module 07), required since 2026-12-02, comes first. Its six cards are three real objects (the "No Stamp Act" teapot, Thévenin\'s 1790 Bastille etching, the 1802 French print of Toussaint) and three verified excerpts (the Declaration of Independence, Toussaint\'s 1793 proclamation, and Bismarck\'s 1862 "iron and blood" remarks). For two cards, students say what kind of source it is, what it shows about a cause or an effect of the revolutions, and what it cannot tell them: the Toussaint print is a French printmaker\'s view, not a Haitian one.',
          'The whole topic goes to Canvas as one assignment: Gather All My Work on the lesson page collects every module\'s answers, Day 1\'s and Day 2\'s.'
        ],
        ask: 'In the Primary Source, which part is your explain, and where is its because? In Checkpoint 2, what is the cause, and what are its effects?',
        listenFor: 'Primary Source: three separate answers, each doing what its verb asks. Checkpoint 2: the revolutions\' new ideas (liberalism or democracy) and the nation as effects, and nationalism as a cause that joined states and pulled peoples away from an empire.'
      }
    },
    {
      phase: 'close', kind: 'frame-subtitle', eyebrow: 'The Hand-off',
      title: 'Grievance + words + a chance = revolution. Then the nation redrew the map.',
      subtitle: 'The committee presenting its draft of the Declaration to Congress, 28 June 1776, as an engraver copied a painting of it in 1823. Next, Topic 5.3: even before Paris argued about rights, a different revolution had begun in British workshops.',
      notes: {
        minutes: 2,
        keys: [
          'Real print: the draft presented, 28 June 1776',
          'Not the signing; posed, painted decades later',
          'Land the spine',
          'Hand off to 5.3: British workshops, before 1789'
        ],
        land: [
          'The picture is a real print: Asher B. Durand\'s engraving (1820 to 1823) of John Trumbull\'s painting The Declaration of Independence (1818, now in the United States Capitol). Metropolitan Museum of Art 2022.29, public domain. It does not show the signing: the Architect of the Capitol says the painting "depicts the moment on June 28, 1776, when the first draft of the Declaration of Independence was presented to the Second Continental Congress" by the committee of five. Trumbull painted it more than forty years later, and the men are posed.',
          'Topic 5.3 moves to next semester (Jeff, 2026-12-01); the next class is Intro to the SAQ, then the Semester 1 Final. The hand-off still points to 5.3, because it is the next topic in the story.',
          'Land the spine, then the hand-off to 5.3, the industrial revolution. It began before 1789: Watt\'s improved steam engine was patented in 1769 and Arkwright\'s water-powered mill opened in 1771, while the American colonists were protesting the Townshend taxes (1767 to 1770); the Stamp Act had been repealed in 1766.'
        ],
        ask: 'Say the topic in one sentence, with one example.',
        listenFor: 'The spine with a real case: Spanish creoles\' grievance, Bolívar\'s words, Napoleon\'s invasion as the chance; or nationalism uniting Germany in 1871.'
      }
    }
  ]
};
