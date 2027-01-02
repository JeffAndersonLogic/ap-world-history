#!/usr/bin/env node
'use strict';
/* =========================================================
   BUILD THE CANVAS CALENDAR EVENTS FROM THE SCHEDULE

     node scripts/build-canvas-events.js
     node scripts/build-canvas-events.js --check

   Writes docs/canvas/calendar-events.md, one paste-ready event
   per class day in assets/data/announcements-schedule.js.

   ---------------------------------------------------------
   ONE EVENT PER TOPIC, TWO DATES INSIDE IT

   The unit of generation is the TOPIC, not the class day, because
   that is how Canvas works. A calendar event and an assignment are
   created once for all AP students, and Canvas's own Assign to
   feature splits the dates by section. Emitting one event per
   cohort would mean two Canvas objects where the course has one,
   two places for the text to drift, and a student in the wrong
   one seeing the wrong date.

   So the pasted HTML is shared and the dates are per cohort
   INSIDE it: the masthead names both meeting days and Tonight's
   Work carries a due chip per cohort. Each event is printed with
   the Assign to rows to type into Canvas underneath it, since
   those dates are the half this repo can compute and Canvas
   cannot.

   The schedule is still the one place the calendar lives, and the
   dates are still derived from it: a cohort's due date is that
   cohort's next meeting. Add days there and the topic's event
   appears here.

   There used to be a second generator, at tools/build-canvas-events.js,
   deleted on 2026-08-28. It emitted six events keyed to the six
   Foundations topics and knew nothing about cohorts at all, so it
   could not compute either date.

   ---------------------------------------------------------
   WHAT CANVAS DOES TO THIS

   Canvas strips <style> blocks and most class attributes, so
   every rule below is inline on the element. Do not refactor
   this into a stylesheet: it will look right in your editor and
   arrive at the student as an unstyled table.

   Webfonts cannot be loaded either, so the display face is
   requested and allowed to fall back. Cinzel renders for anyone
   who has it and Georgia for everyone else, which is a change of
   face rather than a broken layout.

   The one class that survives is `inline_disabled` on the
   BeHistorical link. Canvas puts it there. Leave it.

   See docs/canvas/CANVAS-BUILD-GUIDE.md for the paste procedure.
   ========================================================= */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { cohort: lookupCohort } = require('./lib/cohorts.js');
const { unitModules, foundationsModules } = require('./lib/module-list.js');
const { renderPastePage, anchorFor } = require('./lib/canvas-paste-page.js');
const { partLabel, pickNumbered, partProblems } = require('./lib/topic-parts');
const { dayDisplay, combinedLesson } = require('./lib/combined-lessons');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'docs', 'canvas', 'calendar-events.md');
const OUT_ASSIGNMENTS = path.join(ROOT, 'docs', 'canvas', 'assignments.md');
/* The HTML flavours: the same blocks as the two .md documents, with a preview
   and a Copy button each. See scripts/lib/canvas-paste-page.js. */
const OUT_HTML = path.join(ROOT, 'docs', 'canvas', 'calendar-events.html');
const OUT_ASSIGNMENTS_HTML = path.join(ROOT, 'docs', 'canvas', 'assignments.html');
const SCHEDULE = path.join(ROOT, 'assets', 'data', 'announcements-schedule.js');
const BASE_URL = 'https://behistorical.com';

const warnings = [];
function warn(msg) { warnings.push(msg); }

/* ---------------------------------------------------------
   Brand
   ---------------------------------------------------------
   Straight out of assets/css/behistorical-deep-reading.css. Antique
   gold is a DARK-SURFACE colour: 7.3:1 on steel and 2.1:1 on paper,
   under the 3:1 that even large text is allowed. It is used here for
   the band and for rules, never for text on a light row. Oxidized
   bronze is the light-surface equivalent at 7.9:1.
   --------------------------------------------------------- */
const STEEL = '#1a1c1d';
const INK = '#151718';
const PAPER = '#f5f0e7';
const CLEAN = '#fffdf7';
const GOLD = '#c9a46a';
const OXIDIZED = '#6b3e1f';
const RULE = '#ddd2be';
const MUTED = '#57544c';
/* One step darker than OXIDIZED, for the small module number inside a list
   item where the label-row bronze reads washed out at 12px. */
const DEEP_BRONZE = '#4a2a15';

const DISPLAY = "Cinzel, 'Trajan Pro', Georgia, serif";

/* The wordmark is an image, not text, and it has to be.
   The globe O is built from CSS gradients and a ::before pseudo-element in
   assets/css/behistorical-brand-lock.css, and Canvas strips <style> blocks and
   cannot express a pseudo-element inline at all. Cinzel is a webfont, which
   Canvas will not load either, so typed text falls back to Georgia and the
   wordmark stops being the wordmark.
   assets/logos/behistorical-wordmark-light.png is rendered from that same
   stylesheet with the real font, so what a student sees in Canvas is the same
   mark the site draws. Light on the steel band; a dark version sits beside it
   for any light surface. Regenerate with scripts/build-wordmark.js. */
const WORDMARK = `${BASE_URL}/assets/logos/behistorical-wordmark-light.png`;
const BODY = "'Libre Baskerville', Georgia, 'Times New Roman', serif";
const UI = "Montserrat, Arial, Helvetica, sans-serif";

/* ---------------------------------------------------------
   OVERVIEW prose

   Hand-written and student-facing. The Foundations entries are
   reproduced byte for byte from the generator this replaced,
   including the &mdash; entities, because F1 is already live in
   Canvas and verified correct. Do not "clean them up".

   A topic with no entry here falls back to its own subtitle from
   the lesson data, and the run warns. The fallback is true and
   authored; it is just thin. Nothing is invented to fill the row,
   because an overview nobody wrote is exactly the kind of second
   copy of the content that can drift from the lesson without
   anything failing.
   --------------------------------------------------------- */
const OVERVIEWS = {
  'Era 3 Study Guide Work Day': 'Use today\'s class to work on your Era 3 study guide for Units 3 and 4.',
  F0: 'Day 0 is the frame for the whole year. Before you learn a single date, you need to know what this course is asking you to become: a historian, with six specific habits of mind. Today you meet the six AP historical thinking skills in plain language, walk through the 10-module rhythm you will see in every class, and write a baseline snapshot of yourself as a historian on Day 1. That baseline becomes the first entry in the Historian\'s Portfolio you receive in May.',

  F1: 'Geography is the first layer of the AP World operating system. Before you can explain any state, empire, or trade network, you need the event that made all of them possible: the Neolithic Agricultural Revolution, the shift from hunting and gathering to farming. Today you build one causal chain &mdash; geography made farming possible, farming produced surplus, surplus produced civilization &mdash; and you learn to treat geography as an argument, not a backdrop.',

  F2: 'Confucianism, Daoism, Hinduism, Buddhism, Christianity, and Islam were never only private spiritual matters. They were public institutions that organized labor, legitimated authority, structured family life, funded education, and connected communities across enormous distances. Today you learn the core idea of each system, how each one spread, and how each one changed when it entered a new region. Seeing belief systems as institutions rather than only theologies is what lets you analyze them with real historical depth.',

  F3: 'States are not natural. They are constructed solutions to specific problems: every state has to extract resources, defend territory, administer distant populations, and make its rule feel legitimate rather than merely forced. Persia, Han China, Greece, and Rome answered those same four problems in strikingly different ways, through tolerance and delegated satrapies, through centralized bureaucracy and the Mandate of Heaven, through citizen self-rule in the polis, and through law and expanding citizenship. If you can compare those four answers, you can analyze any state you meet in Units 1 through 9.',

  F4: 'Trade routes do not simply move goods. They are systems of human interaction that transform everything they touch. A Sogdian merchant carrying silk from Chang\'an to Samarkand is also carrying Tang court aesthetics, Buddhist monastery patronage networks, diseases bred in crowded Chinese cities, and their own religious practice. The goods are the most visible layer, and the invisible layers are often the more consequential ones. Today you learn to see all of them at once.',

  'Foundations Assessment': 'The Foundations Assessment covers Foundations 0 through 5: the six AP historical thinking skills, geography and the Neolithic Revolution, belief systems as institutions, how states solve the four problems every state faces, what trade routes actually move, and the snapshot of the world at c. 1200. Everything after this builds on that snapshot, so treat it as the baseline you will keep referring back to rather than as a unit you are finished with.',

  F5: 'Day 5 does two jobs at once. You build the baseline snapshot of the world at c.1200 CE that every later unit refers back to, and you name the AP historical thinking skills out loud for the first time. Those skills were embedded in everything you did on Days 1 through 4 without being called by name. You leave Foundations holding both the content, what the world looked like at c.1200, and the toolkit, how historians explain it.',

  /* Unit 1. Each of these is built from that topic's own lecture intro, its
     learning targets, and its deep reading, all of which are already
     published to students on the lesson page. Nothing here is a new claim
     about the past; it is the same argument the lesson makes, addressed to a
     student reading Canvas the night before. */

  '1.1': 'Song China ran an empire through paperwork. Where other states of the period rewarded noble families or bought soldiers, the Song recruited officials through a written examination, sealed the candidates\' names so the graders could not know whose paper they held, and rotated the winners between posts so that none of them could build a base. Today you follow that machinery, the Neo-Confucian revival that gave it a moral language, the commercial revolution that paid for it, and the northern frontier where the whole arrangement finally cracked. Hold onto the exam in particular: it is one half of a comparison Topic 1.2 will ask you to make.',

  '1.2': 'The Abbasid caliph did not fall in 1258. He had been powerless for three hundred years already, kept on his throne by the very soldiers who had taken his power, because the legitimacy attached to him was worth more to them intact than removed. Today you follow what grew in that gap: the Turkic states that formed inside a fragmenting caliphate, the merchants and Sufi teachers who carried Islam into regions no army ever reached, and the cheap paper, shared language, and endowed institutions that let scholarship survive the loss of its own capital. Dar al-Islam is this course\'s clearest case of cultural coherence outlasting political unity.',

  '1.3': 'South and Southeast Asia in this period is two problems side by side. Vijayanagara and the Delhi Sultanate were land states, built on rice, water control, and the revenue of farmed territory. Srivijaya, Majapahit, and Melaka were sea states, built on a strait, a monsoon, and the ability to tax whatever passed through. Today you learn what each kind of state needed in order to survive, and what Hinduism, Buddhism, and Islam each did for the rulers who adopted them. The comparison between the two kinds is the thing this topic is actually testing.',

  '1.4': 'The Maya, the Mexica, and the Inca built three of the largest states of the period without a shared writing system between them, without the wheel in practical use, and, in the Inca case, without money. Today you follow how each one answered the same problems every state faces, extracting resources, holding distant territory, and making rule feel legitimate rather than merely forced: the Mexica through tribute, the Inca through labor owed to the state, the Maya through cities that competed rather than combined. The topic closes on the question the evidence forces, which is who wrote these societies down, and what that does to every claim you make about them.',

  '1.5': 'African states in this period were built on connection, not isolation. Mali and the Hausa city-states sat on the trans-Saharan routes, the Swahili coast on the Indian Ocean monsoon, Great Zimbabwe on gold moving toward that coast, and Ethiopia on a Christianity older than most of Europe\'s. Today you learn how each used trade, religion, and architecture to build authority, and you meet a case where the archaeology itself was pressured to produce a politically convenient answer about who built Great Zimbabwe. That last one is a lesson about evidence as much as about Africa.',

  '1.6': 'Europe is this period\'s case of a region that did not centralize, and the useful question is what grew in the space where a large state did not. A Church with its own courts, its own revenue, and the power to excommunicate a king. Chartered towns that bought their independence. Guilds. Assemblies that traded money for a say in how it was spent. Today you follow all four, and then the plague, which did more to end serfdom than any monarch managed. Europe earns its place in this unit mostly as a contrast, so keep asking how each of these looks next to Song China or Dar al-Islam.',

  '1.7': 'This topic adds no new content and one new skill. You already have six regions; today you lay them side by side under one question at a time, how each extracted resources, how each justified its rule, how each ordered its society. Then you learn what a comparison sentence has to contain before it earns anything. Two facts about two places is not a comparison. A claim, the specific evidence underneath it, and the reason the difference existed is.',

  /* Unit 2. Same rule as Unit 1: each entry is the same argument the
     lesson's own lecture intro and learning targets make, addressed to a
     student reading Canvas the night before. */

  '2.1': "Long-distance Silk Roads trade expanded after 1200 because rising demand for luxury goods made the journey worth financing while caravanserais, credit, banking houses, paper money, and periods of relative political stability reduced merchant risk and cost. Today you follow that economic chain from demand to easier exchange to the growth of trading cities such as Kashgar and Samarkand, then to producers in China, Persia, and India expanding output for distant markets.",

  '2.2': "The Mongols first built an enormous Eurasian empire, then divided it into khanates, but their expansion still reshaped exchange across the continent. Today you follow how Mongol rule facilitated trade and communication and how intensified contact transferred knowledge and practices across regions, including Greco-Islamic medical knowledge toward western Europe, numbering systems into Europe, and the adoption of the Uyghur script by the Mongols.",

  '2.3': "Indian Ocean exchange expanded because merchants learned to use predictable monsoon winds and improved maritime technologies such as the compass, astrolabe, and larger ship designs. Today you follow how that expanding system strengthened trading states and cities including the Swahili Coast, Gujarat, and Malacca, created diasporic merchant communities, and connected regions strongly enough for voyages such as Zheng He's to operate across an already mature network.",

  '2.4': "Trans-Saharan trade grew because camel technology and organized caravans made regular long-distance movement across the desert possible. Today you follow how complementary demand for goods such as gold and salt increased the volume and geographic range of exchange and how Mali used its position in that network to facilitate trade, collect wealth, and project power across West Africa.",

  '2.5': "Expanded exchange networks changed culture as well as commerce. Today you follow three connected consequences: religions, artistic traditions, and technologies such as paper and gunpowder diffused across regions; the fortunes of cities rose or fell with changing patterns of trade and urbanization; and a more connected Afro-Eurasia produced more written travel accounts from observers such as Ibn Battuta, Marco Polo, and Margery Kempe.",

  '2.6': "The same exchange networks that moved merchants and goods also moved living things. Today you trace two environmental consequences together: crops such as bananas, new rice varieties, and citrus diffused into new regions and affected production and population, while pathogens such as bubonic plague traveled along trade routes and produced enormous demographic and social disruption.",

  '2.7': "Comparison asks you to explain the networks together rather than retell them one at a time. Today you compare the Silk Roads, Indian Ocean, and trans-Saharan systems through the same categories: environment and transportation, commercial practices and finance, demand and productive capacity, the role of states and cities, and the cultural or environmental effects of exchange. The goal is an AP-style argument built from both meaningful similarities and meaningful differences.",

  'Era 3 Exam, c. 1450 to c. 1750': 'Covers Units 3 and 4 in full. Unit 3 is the land-based empires: how they expanded, how rulers ran their lands and justified their rule, and how belief systems changed and divided them. Unit 4 is the oceans: the voyages, the Columbian Exchange, the maritime empires Europeans built and kept, the resistance they met, and what all of it changed about work and social hierarchies.',
  'Eras 2 Exam, c. 1200 to c. 1450': 'Covers Units 1 and 2 in full: state building across six Unit 1 regions, plus the three Afro-Eurasian trade networks of Unit 2 and their cultural, environmental, and comparative consequences.',

  '3.1': "A few empires got huge after 1450, and guns are a big part of why. Today you follow the story: cannons broke the walls that had protected castles and cities, only big states with big treasuries could afford them, and the Ottoman, Safavid, Mughal, and Qing empires grew. Then you see what happened when growing empires ran into each other, through the Safavid and Mughal rivalry and Morocco's war with Songhai.",
  '3.2': "Gunpowder won these empires their land, but holding it was the hard part. Today you follow the three jobs every ruler had to do: find people who would serve him, convince everyone he deserved to rule, and collect the money to pay for it all. You compare how different rulers did the same job, from the Ottoman devshirme and Japan's salaried samurai to Versailles and Mughal tombs, and explain why they did it differently.",
  '3.3': "Religions changed as much as empires did. Today you track three different kinds of religious change: Christianity split and reformed, Ottoman-Safavid political rivalry intensified an older Sunni-Shia divide, and Sikhism developed as a distinct tradition in a context of Hindu-Muslim interaction. For every case, ask what changed, what continued, and what shaped the change.",
  '3.4': "You already know the Unit 3 evidence. Today you use it to compare how empires increased their influence. Keep one job constant, expand, hold, pay, or justify, compare the different tools two empires used, explain why the methods were similar or different, and connect both examples back to increased influence.",
  '4.1': "Unit 3 was about empires that grew on land. Unit 4 begins at sea, with a problem: in the 1400s, sailing south along the coast of West Africa was the easy part, because the wind and the current fought every ship that tried to come back. Today you follow how sailors solved it. Europe borrowed tools from older worlds, the compass from China, the astrolabe and tables of the sky from Greek and Islamic astronomers, and the lateen sail from the Mediterranean, built new ships around them, and learned to ride the Atlantic's winds home. For each piece, explain where it came from and what it let sailors do.",
  '4.2': "Last class, ships learned to cross the ocean and come home. Today you find out who paid for those voyages and what they got for it. Follow three groups of states, Portugal around Africa, Spain to the west, and England, France, and the Dutch to the north, and for each one explain who paid, what they wanted, and what the voyages actually produced.",
  '4.3': "Last class, rulers paid for ships to cross the ocean. Today you find out what else those ships carried. Some things crossed on purpose, like horses, cattle, and wheat, some crossed by accident, like smallpox and the rats in the cargo, and some crossed with enslaved Africans carried by force. For each one, explain how it crossed and what it did to the people at the other end, in the Americas and in Africa, Asia, and Europe.",
  '4.4': "Last class ended with a question: who would do the work in the new colonies, and who would rule? Today you find out, and the answer reaches Africa and Asia too. Rival European states built forts on the coasts and colonies in the Americas, but China and Japan set their own terms, Asian merchants kept trading, and Kongo and Asante grew stronger. For each case, explain what changed and what kept going, in who ruled, in work, and in slavery.",
  '4.5': "Last class, Europeans built empires from the sea. Today you find out how rulers made those empires pay. Follow the tools they built, mercantilist laws and companies that could go to war, then follow what those tools moved: silver pulled all the way to China, goods and enslaved people across the Atlantic, and more work for ordinary spinners and weavers. For each part, explain what was new and what kept going, then explain what the trade did to families in Africa and compare how religions spread, clashed and blended.",
  '4.6': "Last class, rulers built tools to make their empires pay, and they reached further than ever. Today you find out who pushed back. Judges and nobles in France, peasants and Cossacks in Russia, a warrior kingdom in India, a queen in Africa, and Pueblo towns in New Mexico all resisted a state that was pushing on them, and enslaved people in Brazil, Jamaica and South Carolina organized to challenge the colonies that held them. For each case, explain what the state pushed for, who pushed back and how, and what happened next.",
  '4.7': "Last class, you saw people push back against growing states. Today you find out who ended up where. Every society still ranked people from top to bottom, but empires changed who stood on which rung: the Ottomans took in Jewish refugees that Spain pushed out, the Mughal emperor Akbar welcomed Hindu princes into his army, the Manchus conquered China and built a new elite, the casta system put Spanish-born officials at the top in the Americas, and stronger rulers squeezed old nobles in the Ottoman Empire, Russia, and France. For each case, explain what stayed the same and what changed.",
  '4.8': "Last class ended with a question: trade, work, and the social ladder all moved between 1450 and 1750, so which change mattered most, and what stayed the same? Today you answer it with an argument. Follow the new trade in sugar, silver, and cloth all the way to the people: the workers it needed, the society of masters and slaves it built on Barbados, and the villages it changed in Africa. Then name what stayed the same, connect your evidence, and write a thesis.",
  '5.1': "Last unit ended with a question: by 1750 the oceans were joined and states were stronger than ever, so who do those states belong to? Today you meet the writers who asked every king, church, and noble the same question: by what right? You will learn their new answers, natural rights, the social contract, and religious toleration, see how the ideas spread before the Atlantic revolutions, and follow them into the 1800s, as reformers ended slavery and serfdom, widened the vote, and women demanded equal rights. Then you decide how much had really changed by 1900.",
  '5.2': "By 1789 the new ideas about rights were everywhere educated people read, but ideas alone never overthrew a king. Today you find out what else it took: a grievance, the words to name it, and a chance to act, in America, France, Haiti, and Spanish America, and you see how each revolution helped another one start or win. Then you follow what they left behind, new countries, new ideas about government, and a new loyalty to the nation that joined Italy and Germany together and broke the Balkans away from the Ottoman Empire.",
  // A two-day topic's events, one per day, keyed by topic and day (Jeff,
  // 2026-12-01). The topic's one assignment keeps the whole overview above.
  '5.2 Day 1': "By 1789 the new ideas about rights were everywhere educated people read, but ideas alone never overthrew a king. Today you find out what else it took: a grievance, the words to name it, and a chance to act, in America, France, Haiti, and Spanish America, and you see how each revolution helped another one start or win. Next class, you follow what the revolutions left behind.",
  '5.2 Day 2': "Last class you saw what it took to start a revolution. Today you follow what the revolutions left behind: new countries, new ideas about government such as liberalism and democracy, and a new loyalty to the nation that joined Italy and Germany together and broke the Balkans away from the Ottoman Empire. Class opens with a look at the whole class's Checkpoint 1 answers.",
  '5.3': "Even before Paris argued about rights, a different revolution had begun in Britain: a change in how things were made. Today you find out why it began there. Nature gave Britain coal, iron, and water close together, and a shortage of wood that pushed it to coal. People built the rest: better farms, growing towns, laws that protected property, cotton from abroad, and money to invest. Then you see what the factory changed: it put the work in one place and gave each worker one small job.",
  '5.4': "The factory did not stay in Britain. Today you follow where it went and what carried it there: skilled people like Samuel Slater, who built spinning machines in America from memory, then British machines and investors' money, to other parts of Europe, the United States, Russia, and Japan. Then you find out what happened to India and China, which made most of the world's goods in 1750. They kept making cloth and ships, but their share of the world's goods shrank.",
  '5.5': "Factories needed power, and most coal was still burned for heat. Today you follow how machines unlocked the energy stored in coal and then oil, from Newcomen's mine pump and Watt's engine to the first cars. Then you see what that energy made: cheap steel, new dyes, electric power, and precise machines. Finally you trace how railroads, steamships, and the telegraph reached the middle of continents, and how that led to more trade and more migration.",
  // Day 1 of the January 2027 pilot: the 5.6 lesson, opened by a short check
  // on 5.4 (scripts/lib/day-plans.js). Found by its short form, which a day
  // naming two topic numbers looks up before its own topic number.
  // Says "trouble from outside and inside Egypt" rather than naming causes:
  // 5.6's Checkpoint 1 asks students for one of each.
  '5.4 + 5.6': "Class opens with a quick first look at Topic 5.4: where factory methods spread from Britain, and which parts of the world made a larger or a smaller share of the world's goods between 1750 and 1900. Then the lesson is Topic 5.6. Most early factories were built by private owners, but a few governments decided not to wait. Today you follow two of them. In Egypt, Muhammad Ali used the money from cotton to build state mills that supplied his army, until trouble from outside and inside Egypt closed most of them. In Japan, Perry's warships pushed a new government to reform the country, build railways and silk mills, and sell them to private companies, and Japan became a regional power. Then you find the pattern the two share, and the difference in what happened.",
  '5.5 + 5.7': "Today two topics tell one story. First you follow the machines: steam engines that unlocked the energy in coal and then oil, new ways of making steel, chemicals, and electricity, and railroads, steamships, and the telegraph that carried goods, people, and news into the middle of continents. Then you follow the money: Britain dropped its old trade rules for free trade, partly because of Adam Smith's ideas, and railway companies sold shares to thousands of investors, while new tools such as limited liability, stock markets, and banks let businesses like HSBC and Lever's soap company work across borders. Together they made goods cheaper and more varied, for some.",
  '5.8 + 5.9 + 5.10': "Today two topics tell one story, and you finish by judging the whole unit. First you see what industry did to society: it added a middle class and a working class beside the old landed families, sent working-class women and children into wage jobs while middle-class women were increasingly expected to stay home, and packed people into cities that could not keep up. Then you meet the people who answered: workers who formed unions and parties, thinkers such as Karl Marx, reformers and governments that passed new laws, and Ottoman and Qing officials who tried to modernize against resistance at home. Last, you decide how much industrialization really changed life between 1750 and 1900.",
  '5.6': "Most early factories were built by private owners, but a few governments decided not to wait. Today you follow two of them. In Egypt, Muhammad Ali used the money from cotton to build state mills that supplied his army, until European pressure, missing coal, and forced labor closed most of them. In Japan, Perry's warships pushed a new government to reform the country, build railways and silk mills, and sell them to private companies, and Japan became a regional power. Then you find the pattern the two share, and the difference in what happened.",
  '5.7': "Factories made more goods than ever, and between 1750 and 1900 the world around them changed. Today you follow three changes: Britain dropped its old trade rules for free trade, partly because of Adam Smith's ideas; new tools such as limited liability, stock markets, and banks let businesses like HSBC and Lever's soap company work across borders; and goods became cheaper and more varied, raising living standards for some. Then you connect one change to another, and find what stayed the same.",
  '5.8': "Industry made some people rich and left many working long hours for little pay, and it made a few countries strong enough to push others around. Today you follow the people who called for change: workers who formed unions and parties, thinkers like Karl Marx who imagined a different society, reformers and governments who changed laws, and the Ottoman and Qing governments, which tried to modernize while people inside resisted. You will also practice sourcing: who made a source, why, and for whom.",
  '5.9': "Before industry, society was already a ladder of rank. Today you see how industry rebuilt it: a new middle class rose beside old landed families who kept their power, a new working class lived on wages, women's lives split by class, and cities grew faster than they could house people or keep them healthy. For each part of society you will ask what changed and what kept going, and you will practice contextualization: placing one photograph from New York in 1890 inside the bigger story.",
  '5.10': "Today you are the historian. Industry changed how the world made and moved goods, people and news between 1750 and 1900, but how far did the change reach, and what kept going beside it? You will measure the change with evidence from the whole unit, sort out the other great change of the age, the revolutions in ideas and governments, and practice connecting evidence into an argument about how much changed.",
  '6.1': "Industrial countries had the power to take other people's land, but power is not a reason. Today you see how empire had to be sold at home: four ideas, Social Darwinism, nationalism, the civilizing mission and the desire to convert people to Christianity, were used to persuade parliaments, voters, soldiers and churchgoers. For each idea you will ask what it claimed and who it was meant to persuade, explain how the ideas helped cause empire alongside its other causes, and practice contextualization by placing one speech from Paris in 1885 inside the bigger story.",
  '6.2': "A map of 1900 shows where empires ended up, not how they got there. Today you follow five roads by which states took and held land: a government taking over from a company or a king, new powers like Japan and the United States in Asia and the Pacific, war and diplomacy in Africa, settlers who came to stay, and states that grew by conquering their neighbors. You will compare the roads by asking who held power before, how it changed hands and who moved in, and practice contextualization by placing the Berlin Conference inside the bigger story.",
  // Combined lessons for Unit 6 (undated until Jeff sets the days), keyed by their short form.
  '6.1 + 6.2': "By 1900 a handful of states ruled much of the world. Today you ask two questions about how that happened. First, how was empire sold at home? You take apart four ideas that politicians, poets and churches used to win over voters, soldiers and donors. Then, how was it taken abroad? You follow one vote in Paris to the conquest of Madagascar, and compare five roads by which states took and held land by asking who held power before, how it changed hands and who moved in.",
  '6.4 + 6.5': "Britain's factories needed cotton, oils and rubber they could not grow at home, and its growing cities needed food. Today you follow goods from the ground they came from to the people who set the terms. First, what the land gave: cotton from the Nile, palm oil from West Africa's forests, wild rubber, guano from Peru's rainless coast, and meat from the pampas. Then, who decided the price, the ships, the loans and the rules: Peru's own government for its guano, but British warships and treaties in China, London loans in Argentina, and debt in Egypt that ended with an army.",
  '6.6 + 6.7 + 6.8': "Goods were not the only thing the new steamships carried. Today you follow people: why millions left home between 1750 and 1900, how steam and rails moved them, and who decided, because many chose to go and many others were enslaved, sentenced or bound by a contract. Then you visit both ends of the journey, the villages where wives did more on their own and the cities where migrants built a home away from home and met prejudice and new laws. At the end you become the judge: next to the other effects of imperialism, how much did it matter, and by what yardstick?",
  '6.3': "Every one of those imperial maps was drawn over people who were already there, and they did not wait to be ruled. Today you follow how they pushed back: rising inside empires, like the Andes in 1780 and India in 1857; fighting conquest, like Samory Touré, Yaa Asantewaa and Ethiopia's victory at Adwa; building new states, like Sokoto and the Cherokee Nation; and rebellions shaped by religious hope, like the Xhosa, the Mahdi and the Ghost Dance. You will explain each with three questions, what pushed from outside, what people had inside, and what it built or broke, and practice sourcing by asking how a document's audience limits what it can prove.",
  '6.4': "Britain's factories needed cotton, oils and rubber they could not grow at home, and its growing cities needed food. Today you follow six places that sold them what their land could give: cotton from Egypt's Nile, palm oil from West Africa's forests, wild rubber from the Amazon and the Congo, guano from Peru's rainless coast, diamonds from South Africa's volcanic rock, and meat from the pampas of Argentina and Uruguay. For each you will ask what the land gave, who wanted it and why, and what came back, and then decide what was old and what was new.",
  '6.5': "Selling raw goods and buying finished ones sounds like a fair trade, so who set the terms? Today you follow how industrial countries and their companies controlled the trade of places they never ruled: warships and unequal treaties in China after the Opium Wars, British money building the port of Buenos Aires, and the trade in opium, cotton and palm oil, organized so the ships, the loans and the markets stayed in Europe and the United States. For every case you ask three questions: what was the push, what was the tool, and who set the terms?",
  '6.6': "Between the 1840s and 1940 tens of millions of people left home, more than ever before. Today you find out why: populations grew and good land ran short, steamships and railways made the trip faster and made coming home possible, and farms, mines and cities around the world wanted workers. Then you ask the question that sorts every case: who decided? Many people chose to go, but many others went bound by a contract, a court sentence or enslavement.",
  '6.7': "When millions of people moved between 1750 and 1900, they changed two places at once. Today you follow both ends of the journey: most migrants were young men, so women at home in places like Sicily and Taishan took on work and decisions men had held; migrants built enclaves such as San Francisco's Chinatown that carried their language, faith and festivals; and many receiving countries met them with prejudice and with laws like the Chinese Exclusion Act and Australia's dictation test. Then you connect the two ends: the laws that kept families apart changed the village and the enclave together.",
  '6.8': "Topics 6.1 to 6.7 showed you four big effects of imperialism: new rulers, a world economy built around the factories, people who pushed back, and people on the move. Today you decide which one mattered most. You measure each effect with three yardsticks (how many people did it reach, how long did it last, how deep did it go), see how one effect helped set off another, and then write a claim that answers the evidence that argues back.",
  '7.1': "In 1900 the industrial powers sat on top of the world, and four old orders stood beside them: the Qing in China, the tsars in Russia, the Ottoman sultans and Porfirio Díaz in Mexico. By 1923 none of them was left. Today you find out why: each was squeezed by pressure from inside, such as land-hungry farmers, new armies and peoples who wanted their own nations, and by pressure from outside, such as unequal treaties, foreign debt and the First World War. Then you ask what changed when they fell, and what kept going.",
  '7.2': "On 28 June 1914 a nineteen-year-old shot the heir to Austria-Hungary's throne in Sarajevo. Five weeks later every great power in Europe but Italy was at war, and by November the war had reached Africa, the Middle East and the Pacific. Today you find out why one murder became a world war. First, the tension: the great powers were empires, competing for land, resources and markets all over the world. Then, the escalation: quarrels over land, a web of promises and fierce pride in the nation turned a quarrel in the Balkans into a war of empires. You will explain the five weeks of summer 1914 step by step, naming the decision and the cause at each step.",
  '7.3': "In August 1914 most leaders expected a short war, over by Christmas. Instead, by the end of the year the Western Front had frozen into a line of trenches, and new weapons, machine guns, artillery, gas, tanks and submarines, killed soldiers by the million. Today you find out how governments fought a war that no one could win quickly. They mobilized everything: men, factories, food, newspapers, films and artists, at home and in their colonies, from India to West and East Africa, and turned up nationalism to keep people fighting. You will explain what changed in the way war was fought, and what kept going.",
  '7.4': "In 1931, while people without jobs stood in line for free coffee in Chicago, the government of Brazil began to burn coffee by the ton. Today you find out why. A world war had shown that governments could run an economy, and a world depression made people demand that they try. You follow five governments, the United States, Italy, Brazil, Mexico and the Soviet Union, and build one chart that asks each of them the same questions: what went wrong, what did it take charge of, who gained and who paid, and who could say no? At the end you use your chart to compare two of them.",
  '7.5': "In July 1919 delegates from across Syria met in Damascus and asked for complete independence. One year later a French army marched into the city. Today you find out what happened when people across Asia and Africa asked for a say in who ruled them. You sort the events with four letters: land an empire held, land it gained by treaty, land it gained by conquest, and the places where people pushed back, from the salt beaches of India to the markets and railways of West Africa. At the end you decide which was the bigger story by 1939, what changed or what kept going.",
  '7.8': "Today's topic is a hard one. In 1921 a young student asked why the killing of a million people was a lesser crime than the killing of one. You follow his question through five mass atrocities: the Armenians in the Ottoman Empire, Ukraine under Stalin, the Holocaust, Cambodia and Rwanda. For each one you ask why it happened to that group and why it happened then, and you find that the answers are not the same. Then you see what followed: a new word, a new law and, much later, courts that used it. If you need a break during class, take one, and talk to your teacher.",
  '7.9': "On 22 June 1940 France signed its surrender to Germany in an old railway car in a forest. Hitler had picked that car on purpose: Germany had signed in it in November 1918, to end the First World War. Today you ask why the world ended up back there. You give every cause of global conflict a job (it built the pressure, opened the door, chose war, or made the war bigger), and then you test each one: did it help start the first war or make it bigger, did it do that in the second, and what might have changed without it? At the end you argue that one cause mattered more than another, and you answer the best evidence against you.",
  '8.1': "On 2 September 1945 the Second World War ended on an American ship in Tokyo Bay. The same day, in Hanoi, Vietnam declared that it was free of France. Today you find out what kind of world those two ceremonies came from. You see why the old empires came out of the war weaker, even the ones that won, how two allies came out stronger than anyone else, and why many people in the colonies would not wait again. Then you practice zooming out: taking one event and explaining the bigger picture that shaped it.",
  '8.2': "On 24 July 1959 two of the most powerful men in the world stood in a model kitchen in Moscow and argued. They were not really arguing about kitchens. Today you find out why the United States and the Soviet Union, allies in 1945, became rivals who each told the world that there were two sides. You see what the struggle did to countries far from Washington and Moscow, and you meet leaders in Asia and Africa who said that they would decide for themselves. Then you practice placing a speech: asking how a speaker's situation, audience and purpose shaped the words.",
  '8.3': "On an October evening in 1961 American and Soviet tanks pointed their guns at each other on a street in Berlin. Sixteen hours later they all backed away, and nobody had fired. Today you find out how each superpower kept its influence without a full war against the other: with alliances, with nuclear weapons, and with other people's wars. You see what happened when a friend said no, and you go to Korea, Angola and Nicaragua, where the shooting did happen. Then you practice making a connection: explaining how one event shaped another.",
  '8.4': "In August 1958 a Chinese magazine told the world about a rice field so good that it could not be real. Who wanted numbers like that, and how could believing them leave villages without enough food? Today you follow one question through one country: who gets the land? You see how trouble inside China and an invasion by Japan helped the Communists win power, how farmers were given land and then lost control of it, and how decisions in the Great Leap Forward helped to cause a famine. Then you take the same question to Vietnam, Ethiopia, the state of Kerala in India, Iran and Guatemala, where some of the people who shared out land were not communists at all.",
  '8.5': "On one Sunday in September 1958, people in a French colony called Guinea voted themselves free with a slip of paper. On the same day France was fighting a war to keep Algeria. Why would one empire give two such different answers? Today you follow that question across Asia and Africa. You find out what people asked for, from a share in government to a country of their own. You compare colonies that left their empires by talks with colonies that left by war, and test the reasons for the difference. Then you meet three movements that asked something else: whose country is this, and who decided where its borders are?",
  '8.6': "In August 1947 a grandmother in Lahore locked her front door and walked away from a city that was about to change countries. She thought that she would soon be back. Today you follow the keys. When an empire leaves, who holds them now: to the country, to the houses, to the economy? You see how new borders made new states, and how the Partition of India and the creation of Israel forced millions of people to move. You meet governments in Egypt, India, Sri Lanka and Tanzania that took charge of their economies. Then you look for what kept going anyway, from tea for sale to the road to London, Paris and Los Angeles, and you test one leader's argument that the old powers never really let go.",
  '8.7': "The same day of the year, 11 September, in three different years. In 1906 a theater full of people in South Africa swears to disobey an unjust law. In 1973 an army in Chile crushes its own government. In 2001 hijackers attack civilians in the United States. Today you ask what each answer caused, who was hurt, and who was meant to be watching. You look at how Gandhi, King and Mandela used nonviolence to put pressure on power, at people who said no to war itself, and at armies and movements that made conflicts bigger.",
  // Combined lesson for Unit 7 (undated until Jeff sets the days), keyed by its short form.
  '7.1 + 7.2': "In August 1900 soldiers of eight powers marched together through the palace of China's emperors. Seventeen years later all eight were in the same world war. Today you follow what happened in between. You see how pressure from inside and outside broke the Qing Empire, and how a stolen election became a revolution in Mexico. You trace how rivalry over empire, quarrels over land, a web of promises and pride in the nation turned one murder into a world war. Then you see how that war finished the Russian and Ottoman empires, and decide what really changed and what kept going.",
  '7.4 + 7.5': "On 6 April 1930, on a beach in India, Gandhi picked up a handful of salty mud and broke the law. That handful raises both of today's questions: how much should a government control what people make, buy and sell, and who gets to rule whose land? You see how the winners of the First World War added to their empires, how the world economy crashed, and how governments in the United States, Italy, Brazil, Mexico and the Soviet Union took control in very different ways. Then you see Japan take Manchuria, follow people in India and West Africa as they push back, and decide what had really changed by 1939.",
  '7.6 + 7.7': "In 1933 the new German government started selling a cheap radio. Why would a government want a radio in every kitchen? That question runs through today's two topics. First you find out why the world went back to war only twenty years after the last one: a peace that was hated and weak, a crash that left millions without work, countries that wanted empires, and especially the dictators who took land by force. Then you compare how Britain, the United States, Germany and the Soviet Union put whole nations to work for the war, what people in the colonies were made to give, and what you could be punished for saying. You end with the new weapons, and with why most of the people who died were civilians."
};

/* ---------------------------------------------------------
   OVERVIEW prose, the assignment's own

   A calendar event and an assignment are read at different
   moments and legitimately open differently: "Today you follow
   all four" on the event a student sees in the morning,
   "This assignment asks you to follow all four" on the thing
   they open that night. Jeff's Canvas assignments also drop the
   event's closing meta-sentence, the one that says what the
   topic is a lesson about.

   So an entry here overrides OVERVIEWS for the assignment only,
   and a topic without one uses the event's prose unchanged.

   THIS IS THE ONE PLACE IN THIS FILE WHERE THE SAME PARAGRAPH
   EXISTS TWICE, and that is a real cost, not a free choice:
   revise a topic's overview above and this copy goes stale
   silently, because both still render. It is accepted only
   because the difference is the opening clause, which no
   mechanical transformation can apply to arbitrary prose
   without mangling the topic whose paragraph is shaped
   differently. Keep the list as short as the wording actually
   requires, and when you edit one, edit both.

   The one guard a machine can offer is below: an entry that has
   become identical to its OVERVIEWS text is a dead override and
   warns, because that is the shape the drift takes when someone
   pastes the event prose in here by mistake.
   --------------------------------------------------------- */
const ASSIGNMENT_OVERVIEWS = {
  '1.5': 'African states in this period were built on connection, not isolation. Mali and the Hausa city-states sat on the trans-Saharan routes, the Swahili coast on the Indian Ocean monsoon, Great Zimbabwe on gold moving toward that coast, and Ethiopia on a Christianity older than most of Europe\'s. This assignment asks you to learn how each used trade, religion, and architecture to build authority, and you meet a case where the archaeology itself was pressured to produce a politically convenient answer about who built Great Zimbabwe.',

  '1.6': 'Europe is this period\'s case of a region that did not centralize, and the useful question is what grew in the space where a large state did not. A Church with its own courts, its own revenue, and the power to excommunicate a king. Chartered towns that bought their independence. Guilds. Assemblies that traded money for a say in how it was spent. This assignment asks you to follow all four, and then the plague, which did more to end serfdom than any monarch managed.'
};

/* ---------------------------------------------------------
   MODULE DESCRIPTIONS, AUTHORED

   Where the derived line above is not the line Jeff wrote in
   Canvas, his wording wins and lives here. Two reasons a topic
   needs an entry:

   1. Nothing in the lesson data is a one-line description of
      that module. Module 01's map block carries a long intro
      and a discussion prompt; module 03 is a jump link.
   2. The derived line is close but not his. Topic 1.5's Skill
      Builder card reads 'Causation in African State Building'
      in title case and 1.6's renderer config renames its card
      to 'Compare Europe with Song China'. Both are correct as
      card headings; neither is the sentence he wrote for a
      student reading Canvas the night before.

   Authored prose, trusted raw, exactly like OVERVIEWS above, so
   an entry may carry <strong> or <em>. Everything derived from
   the lesson data is escaped.

   Keep this list SHORT. An entry here is a line no longer
   answerable from the lesson, so a topic whose card wording is
   simply wrong should have its data file fixed instead. See
   docs/canvas/CANVAS-BUILD-GUIDE.md, Section 12.
   --------------------------------------------------------- */
const MODULE_NOTES = {
  '1.5': {
    '01': 'Where African states sat relative to trade routes, and why that geography helped decide which ones grew powerful.',
    '05': 'Causation in African state building.',
    '08': 'Ibn Battuta on African governance, from his 1352 visit to Mali.'
  },
  '1.6': {
    '05': 'Comparison with Song China.',
    '09': 'Enter a feudal manor in crisis and debate how it should respond to the Black Death. Your final <strong>step out of character</strong> reflection is the part that is collected.'
  },
  '2.1': {
    '01': 'The overland routes, relay stations, and pastoral intermediaries that made Silk Road trade possible.'
  },
  '2.2': {
    '01': 'How far the Mongol Empire and its four khanates stretched, and why that reach mattered for trade.'
  },
  '2.3': {
    '01': 'The monsoon winds and port cities that turned the Indian Ocean into a highway rather than a barrier.'
  },
  '2.4': {
    '01': 'The caravan routes, goldfields, and salt mines that made trans-Saharan trade mutually necessary.'
  },
  '2.6': {
    '01': 'Where the plague originated, and the trade routes that carried it from Central Asia into Europe and North Africa.'
  },
  '3.2': {
    '09': 'Serve on Akbar’s administrative commission at Fatehpur Sikri and decide how to rank officers, assess revenue, and assign jagirs without creating independent provincial powers. Your final <strong>Step out of the room</strong> reflection is the part that is collected.'
  },
  '3.3': {
    '09': 'Enter Shah Ismail’s council after Chaldiran and rebuild Safavid authority around Twelver Shiism while the Ottoman Sunni rivalry presses in. Your final <strong>Step out of the room</strong> reflection is the part that is collected.'
  },
  '3.4': {
    '09': 'Act as a historical adviser to the Imperial Influence Council. Choose one job, expand, hold, pay or justify, and compare how two empires used it to increase their influence. Your <strong>Council memorandum</strong> is the part that is collected.'
  }
};

/* Spelled out, because 'DO THESE 6' reads like a form field and this is a
   heading a student reads. Ten is the ceiling by the module standard. */
const COUNT_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five',
  'six', 'seven', 'eight', 'nine', 'ten'];
function countWord(n) {
  return COUNT_WORDS[n] || String(n);
}

/* ---------------------------------------------------------
   Loading
   --------------------------------------------------------- */
/* `alsoLoad` runs more files in the SAME sandbox, after the first. A lesson's
   renderer config is the second half of its data: it runs against
   window.BEHISTORICAL_LESSON and can add the BeInTheRoom link or replace the
   module list outright. Reading the data file alone reports Topic 7.8 running
   nine modules and no Causes & Consequences Matrix, because both of those are
   declared in the config. A config that will not run is the page's problem,
   not this document's, so it is skipped rather than fatal. */
function runFile(file, globalName, alsoLoad) {
  const src = fs.readFileSync(file, 'utf8');
  const sandbox = { window: {} };
  const any = new Proxy(function () {}, {
    get: (t, p) => (p === 'then' ? undefined : any),
    set: () => true, apply: () => any, construct: () => any
  });
  sandbox.document = any;
  sandbox.location = any;
  sandbox.navigator = any;
  vm.createContext(sandbox);
  try {
    vm.runInContext(src, sandbox, { filename: path.basename(file) });
  } catch (err) {
    return null;
  }
  for (const extra of alsoLoad || []) {
    if (!fs.existsSync(extra)) continue;
    try {
      vm.runInContext(fs.readFileSync(extra, 'utf8'), sandbox, { filename: path.basename(extra) });
    } catch (err) { /* see above */ }
  }
  return globalName ? sandbox.window[globalName] : sandbox.window;
}

/* ---------------------------------------------------------
   MODULE DESCRIPTIONS, DERIVED

   The Required Work row on an assignment names each required
   module and says in one line what it is. Almost all of those
   lines are already in the lesson data, because they are the
   same sentence the module card on the page carries: a
   checkpoint's cardDesc, the Skill Builder's own title, the
   reading's title. So they are read from there rather than
   retyped, for the reason every other list in this repo is
   derived: a second copy is a second place to fall out of
   agreement with the lesson, and the student reading Canvas
   would never know which one was current.

   Two modules have no such line in the data. Module 01's map
   block carries a long intro and a discussion prompt, neither
   of which is a one-line description, and module 03 is a jump
   link with only a lecture title. Those are authored in
   MODULE_NOTES below, the same way OVERVIEWS above is authored,
   and a required module with neither a derived line nor an
   authored one prints as its bare name and warns. Nothing is
   invented to fill the row.
   --------------------------------------------------------- */
function sentence(text) {
  const t = String(text || '').trim();
  if (!t) return '';
  return /[.!?]$/.test(t) ? t : t + '.';
}

/* 'AP Skill Builder: Comparison with Song China' is the card heading, and the
   assignment already prints the module name, so the prefix would read twice. */
function stripLabel(text, label) {
  return String(text || '').replace(new RegExp('^\\s*' + label + '\\s*:\\s*', 'i'), '').trim();
}

function deriveModuleDescs(data) {
  const out = {};
  const put = (num, text) => { const t = sentence(text); if (t) out[num] = t; };

  if (data.first10 && data.first10.title) {
    out['02'] = `<em>${esc(data.first10.title)}</em>, plus all three check questions inside the reading.`;
  }
  if (data.beSurreal) put('04', stripLabel(data.beSurreal.title, 'BeSurreal'));
  if (data.skillBuilder) put('05', stripLabel(data.skillBuilder.title, 'AP Skill Builder'));
  if (data.evidenceLab) put('07', data.evidenceLab.task);
  if (data.primarySource) put('08', stripLabel(data.primarySource.title, 'Primary Source'));
  if (data.beInTheRoom) put('09', data.beInTheRoom.desc);

  /* Checkpoint 2 is module 09 on a topic with no BeInTheRoom field at all, so
     the number comes from the module list rather than from the position, the
     same rule module-list.js follows. A topic that declares its own module
     list (7.8, 7.9, 8.9) says there which number each card carries: without
     reading it, 7.8's Checkpoint 2 description printed under its Module 09
     matrix and Module 10 printed bare (2026-12-28). */
  const declared = (Array.isArray(data.modules) ? data.modules : [])
    .map((m) => ({ id: m.id, desc: m.desc, number: (String(m.label || '').match(/(\d+)/) || [])[1] }));
  const own = declared.find((m) => m.id === 'checkpoint2' && m.number);
  const matrix = declared.find((m) => m.id === 'matrix' && m.number);
  if (matrix) put(matrix.number, matrix.desc);
  const checks = Array.isArray(data.checkpoints) ? data.checkpoints : [];
  if (checks.length) {
    put('06', checks[0].cardDesc);
    const last = checks[checks.length - 1];
    if (last !== checks[0]) put(own ? own.number : (data.beInTheRoom ? '10' : '09'), last.cardDesc);
  }
  return out;
}

function buildIndex() {
  const index = new Map();

  const lessonDir = path.join(ROOT, 'assets', 'data');
  for (const name of fs.readdirSync(lessonDir)) {
    if (!/^lesson-\d+-\d+-/.test(name)) continue;
    if (/renderer-config|standards-addon/.test(name)) continue;
    const config = path.join(lessonDir,
      name.replace(/\.js$/, '').replace(/^(lesson-\d+-\d+)-.*$/, '$1') + '-renderer-config.js');
    const data = runFile(path.join(lessonDir, name), 'BEHISTORICAL_LESSON', [config]);
    if (!data || !data.meta) continue;
    const key = String(data.meta.topic || '').replace(/^Topic\s*/i, '').trim();
    if (!key) continue;
    const unitNum = (key.match(/^(\d+)/) || [, ''])[1];
    // A combined lesson is named by its label, never its internal id
    // (scripts/lib/combined-lessons.js).
    const combined = combinedLesson(key);
    index.set(key.toLowerCase(), {
      key,
      unit: data.meta.unit || '',
      title: data.meta.title || '',
      subtitle: data.meta.subtitle || '',
      learningTargets: (data.learningTargets || []).map((t) => t.target || t).filter(Boolean),
      successCriteria: (data.successCriteria || []).map((c) => c.criteria || c).filter(Boolean),
      modules: unitModules(data),
      moduleDescs: deriveModuleDescs(data),
      href: `${BASE_URL}/unit-${unitNum}/${name.replace(/^lesson-/, 'lesson-').replace(/\.js$/, '.html')}`,
      linkText: `${combined ? combined.label : `Topic ${key}`} - ${data.meta.title || ''}`
    });
  }

  const foundationsDir = path.join(ROOT, 'foundations');
  for (const name of fs.readdirSync(foundationsDir)) {
    if (!/-data\.js$/.test(name)) continue;
    const data = runFile(path.join(foundationsDir, name), 'FOUNDATION_TOPIC');
    if (!data) continue;
    const code = String(data.code || data.id || '').toUpperCase();
    const num = (code.match(/(\d+)/) || [, ''])[1];
    if (!num) continue;
    const shell = name.replace(/-data\.js$/, '.html');
    index.set('f' + num, {
      key: 'F' + num,
      unit: 'Foundations',
      title: data.title || '',
      subtitle: data.subtitle || '',
      learningTargets: (data.learningTargets || []).map((t) => t.target || t).filter(Boolean),
      successCriteria: (data.successCriteria || []).map((c) => c.criteria || c).filter(Boolean),
      modules: foundationsModules(),
      moduleDescs: deriveModuleDescs(data),
      href: `${BASE_URL}/foundations/${shell}`,
      linkText: `Foundations ${num} - ${data.title || ''}`
    });
  }

  return index;
}

/* ---------------------------------------------------------
   Dates
   --------------------------------------------------------- */
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December'];

function parseDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '').trim());
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0) : null;
}
function longDate(iso) {
  const d = parseDate(iso);
  return d ? `${WEEKDAYS[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}` : '';
}
function shortDate(iso) {
  const d = parseDate(iso);
  return d ? `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}` : '';
}

function esc(s) {
  return String(s).replace(/&(?!(amp|lt|gt|mdash|nbsp|rsquo|#\d+);)/g, '&amp;')
    .replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/* ---------------------------------------------------------
   The event markup
   --------------------------------------------------------- */
function seal(c) {
  // Filled disc for Green, open ring for Silver. Shape carries the cohort
  // when colour cannot: a grayscale print, a washed-out projector, a reader
  // who cannot separate the hues.
  const fill = c.filled ? c.mark : 'transparent';
  const letterColor = c.filled ? STEEL : c.mark;
  return (
    `<span style="display: inline-block; width: 22px; height: 22px; line-height: 20px; ` +
    `text-align: center; border: 2px solid ${c.mark}; border-radius: 50%; ` +
    `background-color: ${fill}; color: ${letterColor}; font-family: ${UI}; ` +
    `font-weight: bold; font-size: 12px; vertical-align: middle;">${c.letter}</span>`
  );
}

/* The masthead names both meetings, because one event is read by both
   rooms and "which day is mine" is the first question a student has. */
function band(topic) {
  const lines = [
    `<div style="background-color: ${STEEL}; border-top: 4px solid ${GOLD}; padding: 14px 18px; color: ${PAPER};">`,
    `    <img src="${WORDMARK}" alt="BeHistorical" style="display: block; height: 30px; width: auto; max-width: 100%; border: 0;">`,
    `    <div style="font-family: ${UI}; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: ${GOLD}; padding-top: 4px;">${esc(topic.courseName)} &middot; ${esc(topic.unit || '')}</div>`,
    `    <div style="font-family: ${DISPLAY}; font-size: 17px; font-weight: bold; color: ${PAPER}; padding-top: 6px;">${esc(topic.heading)}</div>`,
    `    <div style="padding-top: 10px; font-family: ${UI}; font-size: 13px; color: ${PAPER};">`
  ];
  topic.meetings.forEach((m, i) => {
    const c = m.cohort;
    lines.push(
      `        <span style="display: inline-block; padding-right: 22px;">${seal(c)}` +
      `<span style="padding-left: 8px; font-weight: bold; letter-spacing: 0.12em; text-transform: uppercase; color: ${c.onDark};">${esc(c.label)}</span>` +
      `<span style="padding-left: 8px; color: ${PAPER};">${esc(m.taught || longDate(m.date))}</span></span>`
    );
  });
  lines.push('    </div>', '</div>');
  return lines.join('\n');
}

function labelCell(text) {
  return [
    `            <td style="width: 22%; vertical-align: top; background-color: ${PAPER}; border-left: 5px solid ${OXIDIZED};">`,
    `                <h3 style="font-family: ${UI}; font-size: 13px; font-weight: bold; letter-spacing: 0.12em; text-transform: uppercase; color: ${OXIDIZED}; margin: 0;">${text}</h3>`,
    '            </td>'
  ].join('\n');
}

function row(label, content) {
  return [
    '        <tr>',
    labelCell(label),
    `            <td style="vertical-align: top; background-color: ${CLEAN};">`,
    content,
    '            </td>',
    '        </tr>'
  ].join('\n');
}

function bulletList(items, emptyMessage) {
  if (!items.length) {
    return `                <p style="font-family: ${BODY}; font-size: 15px; color: ${MUTED}; margin: 0;">` +
      `${esc(emptyMessage || 'None listed.')}</p>`;
  }
  return [
    `                <ul style="margin: 0 0 0 18px; padding: 0; font-family: ${BODY}; font-size: 15px; line-height: 1.5; color: ${INK};">`,
    ...items.map((t) => `                    <li style="margin: 0 0 6px 0;">${esc(t)}</li>`),
    '                </ul>'
  ].join('\n');
}

/* One chip per cohort. Canvas will show each student only their own date on
   the assignment itself, but the event body is shared, so both belong here
   and each has to say whose it is. The seal does that, and the letter and the
   shape carry it when the colour does not. */
function dueRow(meetings) {
  const out = ['                <p style="margin: 12px 0 0 0;">'];
  meetings.forEach((m) => {
    const c = m.cohort;
    if (!m.due) return;
    out.push(
      `                    <span style="display: inline-block; margin: 0 10px 6px 0; font-family: ${UI}; ` +
      `font-size: 12px; font-weight: bold; letter-spacing: 0.06em; color: ${c.ink}; ` +
      `border: 1px solid ${c.mark}; border-radius: 2px; padding: 4px 9px;">` +
      `${seal(c)}<span style="padding-left: 7px; text-transform: uppercase;">${esc(c.short)} due ${esc(m.due)}</span></span>`
    );
  });
  out.push('                </p>');
  return out.join('\n');
}

/* Tonight's work. Plain tasks are bullets; a reading is a bullet with its
   sections nested under it, because the sections ARE the assignment and
   five of them inside one sentence is how a student reads three.

   The list itself is shared: both rooms get the same work. Only the date
   differs, and that is what the per-cohort chips underneath are for. If the
   two cohorts are ever assigned different work, the caller has already
   warned and the Green list is what prints, because a silently merged list
   would be wrong for one room with nothing to show it. */
function homeworkCell(topic) {
  const out = [];
  if (!topic.homework.length) {
    out.push(`                <p style="font-family: ${BODY}; font-size: 15px; color: ${MUTED}; margin: 0;">Nothing tonight.</p>`);
    return out.join('\n');
  }

  out.push(`                <ul style="margin: 0 0 0 18px; padding: 0; font-family: ${BODY}; font-size: 15px; line-height: 1.5; color: ${INK};">`);
  for (const h of topic.homework) {
    out.push(`                    <li style="margin: 0 0 8px 0;">${esc(h.text)}`);
    if (h.items && h.items.length) {
      out.push(`                        <ul style="margin: 6px 0 0 18px; padding: 0;">`);
      for (const b of h.items) {
        const rec = b.tone === 'recommended';
        const style = rec ? `margin: 0 0 4px 0; color: ${MUTED};` : `margin: 0 0 4px 0;`;
        const tag = rec
          ? ` <span style="font-family: ${UI}; font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: ${MUTED};">recommended</span>`
          : '';
        out.push(`                            <li style="${style}">${esc(b.text)}${tag}</li>`);
      }
      out.push('                        </ul>');
    }
    if (h.note) {
      out.push(`                        <p style="font-family: ${UI}; font-size: 12px; font-style: italic; color: ${MUTED}; margin: 6px 0 0 0;">${esc(h.note)}</p>`);
    }
    out.push('                    </li>');
  }
  out.push('                </ul>');
  out.push(dueRow(topic.meetings));
  return out.join('\n');
}

/* ---------------------------------------------------------
   Work and links that live outside BeHistorical

   Two optional schedule fields, both read only here:

     outsideWork  required work done on another site, such as the
                  AP Classroom progress checks before an exam:
                    { where: 'AP Classroom', href: 'https://...',
                      tasks: ['Unit 1 Progress Check', ...],
                      note: 'optional line under the list' }
     resources    links a student studies from, such as a study
                  guide: [{ text, href, desc }]. A relative href is
                  a page in this repo and must exist on disk, so a
                  renamed study guide fails the build rather than
                  shipping a blue underlined 404 into Canvas.

   The plain homework strings on the same day still carry the task
   to the board, which cannot click anything. These carry the links.
   --------------------------------------------------------- */
function resourceHref(href) {
  const h = String(href || '').trim();
  if (/^https?:\/\//.test(h)) return h;
  const local = h.replace(/^\/+/, '').split(/[?#]/)[0];
  if (!local || !fs.existsSync(path.join(ROOT, local))) {
    throw new Error(`resource link "${h}" names no file in this repository`);
  }
  return `${BASE_URL}/${h.replace(/^\/+/, '')}`;
}

function linkLine(text, href, desc) {
  return (
    `                    <li style="margin: 0 0 6px 0;"><a class="inline_disabled" href="${resourceHref(href)}" ` +
    `target="_blank" rel="noopener" style="font-family: ${UI}; font-size: 14px; color: ${OXIDIZED}; font-weight: bold;">${esc(text)}</a>` +
    `${desc ? ' ' + esc(desc) : ''}</li>`
  );
}

function resourcesCell(topic) {
  const lines = [];
  const w = topic.outsideWork;
  if (w && w.href) lines.push(linkLine(w.where, w.href, w.linkDesc || ''));
  for (const r of topic.resources || []) lines.push(linkLine(r.text, r.href, r.desc || ''));
  if (!lines.length) return '';
  return [
    `                <ul style="margin: 0 0 0 18px; padding: 0; font-family: ${BODY}; font-size: 15px; line-height: 1.5; color: ${INK};">`,
    ...lines,
    '                </ul>'
  ].join('\n');
}

function outsideWorkBlock(topic) {
  const w = topic.outsideWork;
  if (!w || !w.tasks || !w.tasks.length) return [];
  const out = [
    `                <p style="font-family: ${UI}; font-size: 12px; font-weight: bold; letter-spacing: 0.12em; text-transform: uppercase; color: ${DEEP_BRONZE}; margin: 16px 0 6px;">Also required, in ${esc(w.where)}</p>`,
    `                <ul style="margin: 0 0 0 18px; padding: 0; font-family: ${BODY}; font-size: 15px; line-height: 1.5; color: ${INK};">`,
    ...w.tasks.map((t) => `                    <li style="margin: 0 0 6px 0;"><strong>${esc(t)}.</strong></li>`),
    '                </ul>'
  ];
  if (w.href) {
    out.push(`                <p style="font-family: ${UI}; font-size: 14px; margin: 8px 0 0 0;"><a class="inline_disabled" href="${resourceHref(w.href)}" target="_blank" rel="noopener" style="color: ${OXIDIZED}; font-weight: bold;">Open ${esc(w.where)}</a></p>`);
  }
  if (w.note) {
    out.push(`                <p style="font-family: ${BODY}; font-size: 14px; color: ${MUTED}; margin: 8px 0 0 0;">${esc(w.note)}</p>`);
  }
  return out;
}

function buildEvent(topic) {
  return [
    band(topic),
    `<table style="border-collapse: collapse; width: 100%; border-color: ${RULE}; border-style: solid;" border="1" cellpadding="10">`,
    '    <tbody>',
    row('OVERVIEW', `                <p style="font-family: ${BODY}; font-size: 15px; line-height: 1.55; color: ${INK}; margin: 0;">${topic.overview}</p>`),
    row('LEARNING TARGETS', bulletList(topic.targets, topic.noTargetsMessage)),
    row('SUCCESS CRITERIA', bulletList(topic.criteria, topic.noCriteriaMessage)),
    row("TONIGHT'S WORK", homeworkCell(topic)),
    ...(resourcesCell(topic) ? [row('STUDY RESOURCES', resourcesCell(topic))] : []),
    row('BeHistorical Link',
      `                <p style="font-family: ${UI}; font-size: 14px; margin: 0;"><a class="inline_disabled" href="${topic.href}" target="_blank" rel="noopener" style="color: ${OXIDIZED}; font-weight: bold;">${esc(topic.linkText)}</a></p>`),
    row('ASSIGNMENT', `                <p style="font-family: ${UI}; font-size: 14px; color: ${MUTED}; margin: 0;">[INSERT ASSIGNMENT LINK]</p>`),
    '    </tbody>',
    '</table>'
  ].join('\n');
}

/* A quiz or exam is not a lesson topic: no learning targets of its own, no
   BeHistorical page to link, no Canvas assignment (Canvas grades it
   directly as its own Quiz or graded event). So it gets a much smaller
   event than buildEvent() produces, band plus one OVERVIEW row, rather
   than reusing buildEvent() and printing a fake lesson link and a fake
   "[INSERT ASSIGNMENT LINK]" placeholder that names nothing real. */
function buildAssessmentEvent(topic) {
  return [
    band(topic),
    `<table style="border-collapse: collapse; width: 100%; border-color: ${RULE}; border-style: solid;" border="1" cellpadding="10">`,
    '    <tbody>',
    row('OVERVIEW', `                <p style="font-family: ${BODY}; font-size: 15px; line-height: 1.55; color: ${INK}; margin: 0;">${esc(topic.overview)}</p>`),
    '    </tbody>',
    '</table>'
  ].join('\n');
}

/* One of these per `assessments` entry that names both cohort dates. Built
   straight from the schedule, the same way a topic event is, so a quiz or
   exam date only ever needs to change in one place. */
function assessmentEventTopic(entry, courseName) {
  const green = lookupCohort('green');
  const silver = lookupCohort('silver');
  return {
    code: entry.title,
    courseName,
    unit: entry.type || '',
    heading: entry.title,
    title: '',
    overview: entry.detail || '',
    meetings: [
      { date: entry.greenDate, cohort: green },
      { date: entry.silverDate, cohort: silver }
    ]
  };
}

/* ---------------------------------------------------------
   THE ASSIGNMENT BODY

   A Canvas assignment is a different object from a Canvas
   calendar event, and this is deliberately not a copy of one.
   They share the masthead, the overview, the targets, the
   criteria and the lesson link, and they share them by calling
   the same functions above rather than by having the markup
   twice.

   Where they differ is what each is for. The event answers
   "what is today", so it carries Tonight's Work and points at
   the assignment. The assignment answers "what do I hand in",
   so it carries the required module list and the submission
   path, and its due chips are the whole DUE row rather than a
   footer under the homework.

   THE REQUIRED LIST IS THE POINT. A topic runs ten module cards
   and an assignment collects a subset: Topic 1.5 requires six
   and 1.6 requires five. That subset is a teaching decision,
   nothing in the repo can derive it, and it lives in the same
   place the board reads it from, the `modules` field on the
   schedule day. So the wall board and the Canvas assignment
   cannot name different work.
   --------------------------------------------------------- */
function moduleLine(topic, m) {
  const authored = (MODULE_NOTES[topic.code] || {})[m.number];
  const derived = (topic.moduleDescs || {})[m.number];
  const desc = authored || derived || '';
  if (!desc) {
    warn(`${topic.code}: module ${m.number} (${m.title}) is required but has no ` +
      `description in the lesson data. It prints as its name alone. ` +
      `Add an entry to MODULE_NOTES in scripts/build-canvas-events.js.`);
  }
  return (
    `                    <li style="margin: 0 0 6px 0;">` +
    `<strong style="font-family: ${UI}; font-size: 12px; color: ${DEEP_BRONZE};">${esc(m.number)}</strong> ` +
    `<strong>${esc(m.title)}.</strong>${desc ? ' ' + desc : ''}</li>`
  );
}

/* The exact opening line Jeff's build brief specifies, so a student reads the
   same framing sentence on every topic rather than a paraphrase that could
   drift topic to topic. */
const OPENING_MESSAGE =
  `Today you are responsible only for the modules listed under <strong>Required Work</strong>. ` +
  `You are welcome to use the other BeHistorical modules for review, support, or enrichment, ` +
  `but they are not required unless your teacher tells you otherwise.`;

function requiredCell(topic) {
  const req = topic.required;
  const out = [];
  out.push(`                <p style="font-family: ${BODY}; font-size: 15px; line-height: 1.5; color: ${INK}; margin: 0 0 12px;">${OPENING_MESSAGE}</p>`);
  if (!req.length) {
    out.push(`                <p style="font-family: ${BODY}; font-size: 15px; color: ${MUTED}; margin: 0;">` +
      `No required list in the schedule. Do not paste this assignment.</p>`);
    return out.join('\n');
  }
  out.push(`                <ul style="margin: 0 0 0 18px; padding: 0; font-family: ${BODY}; font-size: 15px; line-height: 1.5; color: ${INK};">`);
  req.forEach((m) => out.push(moduleLine(topic, m)));
  out.push('                </ul>');
  out.push(...outsideWorkBlock(topic));
  return out.join('\n');
}

/* Optional Support / Go Deeper. Same modules a student already sees on the
   lesson page, named so they know what each one is without being told to do
   it. Never "you should also" language, per the build brief: these modules
   are available, not quietly required. No warning on a missing description
   here, unlike moduleLine() above, because an optional module printing as
   its bare name is not a defect the way a required one with no instructions
   would be. */
function optionalModuleLine(topic, m) {
  const authored = (MODULE_NOTES[topic.code] || {})[m.number];
  const derived = (topic.moduleDescs || {})[m.number];
  const desc = authored || derived || '';
  return (
    `                    <li style="margin: 0 0 6px 0;">` +
    `<strong style="font-family: ${UI}; font-size: 12px; color: ${DEEP_BRONZE};">${esc(m.number)}</strong> ` +
    `<strong>${esc(m.title)}.</strong>${desc ? ' ' + desc : ''}</li>`
  );
}

function optionalCell(topic) {
  const reqNums = new Set(topic.required.map((m) => m.number));
  const optional = topic.modules.filter((m) => !reqNums.has(m.number));
  if (!optional.length) return '';
  const out = [];
  out.push(`                <ul style="margin: 0 0 0 18px; padding: 0; font-family: ${BODY}; font-size: 15px; line-height: 1.5; color: ${INK};">`);
  optional.forEach((m) => out.push(optionalModuleLine(topic, m)));
  out.push('                </ul>');
  out.push(`                <p style="font-family: ${BODY}; font-size: 14px; color: ${MUTED}; margin: 10px 0 0 0;">` +
    `These resources are available if you need more explanation, practice, or review. ` +
    `Gather All My Work collects every box on the page, so these will come through empty ` +
    `if you skip them. That is expected, not a mistake.</p>`);
  return out.join('\n');
}

/* The submission path, from Section 8 of CANVAS-BUILD-GUIDE.md. Step 1 is
   where students lose work, so the autosave sentence is in the step itself
   rather than in a note underneath it. */
function submitCell(topic) {
  const n = topic.required.length;
  const work = n ? `Work the ${countWord(n)} modules above in BeHistorical.` : 'Work the lesson in BeHistorical.';
  return [
    `                <ol style="margin: 0 0 0 18px; padding: 0; font-family: ${BODY}; font-size: 15px; line-height: 1.5; color: ${INK};">`,
    `                    <li style="margin: 0 0 8px 0;">${work} <strong>Typing saves on this computer only, and saving is not submitting.</strong> Your drafts do not follow you to another Chromebook and your teacher cannot see them.</li>`,
    `                    <li style="margin: 0 0 8px 0;">Scroll to the <strong>Save Your Work</strong> panel, below the module cards.</li>`,
    `                    <li style="margin: 0 0 8px 0;">Click <strong>Gather All My Work</strong>, then <strong>Copy to Clipboard</strong>.</li>`,
    `                    <li style="margin: 0 0 8px 0;">Come back here, paste into the text box, and submit.</li>`,
    '                </ol>',
    `                <p style="font-family: ${BODY}; font-size: 14px; color: ${MUTED}; margin: 10px 0 0 0;">The First &amp; 10 answers are the fragile ones. The reading opens in its own window, so if you never open it, those three slots come through blank.</p>`
  ].concat(topic.outsideWork && topic.outsideWork.tasks && topic.outsideWork.tasks.length
    ? [`                <p style="font-family: ${BODY}; font-size: 14px; color: ${INK}; margin: 10px 0 0 0;"><strong>The ${esc(topic.outsideWork.where)} work is submitted inside ${esc(topic.outsideWork.where)}</strong> when you finish it. It does not go in this text box, and your teacher sees it there.</p>`]
    : []).join('\n');
}

/* The DUE row is the same per-cohort chips the event carries under Tonight's
   Work, printed on their own. Same seal, same three signals: colour, letter
   and shape. */
/* The course-wide policy on when work is due, stated once here and never
   typed onto a schedule day: it is true of every topic, not a fact about
   this one. The exact per-cohort chips below still carry the real derived
   date, since "the next block period" is a description of that date, not a
   replacement for it. */
const DEADLINE_POLICY =
  `Most of this work is meant to be completed during class. If it is not finished in the block, ` +
  `the next class meeting is the normal soft deadline, and the hard deadline is before the next unit exam, ` +
  `unless your teacher tells you otherwise.`;

function dueCell(topic) {
  const out = [
    `                <p style="font-family: ${BODY}; font-size: 14px; color: ${MUTED}; margin: 0 0 10px;">${DEADLINE_POLICY}</p>`,
    '                <p style="margin: 0;">'
  ];
  topic.meetings.forEach((m) => {
    if (!m.due) return;
    const c = m.cohort;
    out.push(
      `                    <span style="display: inline-block; margin: 0 10px 6px 0; font-family: ${UI}; ` +
      `font-size: 12px; font-weight: bold; letter-spacing: 0.06em; color: ${c.ink}; ` +
      `border: 1px solid ${c.mark}; border-radius: 2px; padding: 4px 9px;">` +
      `${seal(c)}<span style="padding-left: 7px;">${esc(c.short)} due ${esc(m.due)}</span></span>`
    );
  });
  if (out.length === 2) {
    out.push(`                    <span style="font-family: ${BODY}; font-size: 15px; color: ${MUTED};">Your teacher will tell you the due date.</span>`);
  }
  out.push('                </p>');
  return out.join('\n');
}

function buildAssignment(topic) {
  const rows = [
    row('OVERVIEW', `                <p style="font-family: ${BODY}; font-size: 15px; line-height: 1.55; color: ${INK}; margin: 0;">${topic.assignmentOverview}</p>`),
    row('REQUIRED WORK', requiredCell(topic))
  ];
  const optional = optionalCell(topic);
  if (optional) rows.push(row('OPTIONAL SUPPORT / GO DEEPER', optional));
  rows.push(
    row('LEARNING TARGETS', bulletList(topic.targets, topic.noTargetsMessage)),
    row('SUCCESS CRITERIA', bulletList(topic.criteria, topic.noCriteriaMessage)),
    row('HOW TO SUBMIT', submitCell(topic)),
    row('BeHistorical Link',
      `                <p style="font-family: ${UI}; font-size: 14px; margin: 0;"><a class="inline_disabled" href="${topic.href}" target="_blank" rel="noopener" style="color: ${OXIDIZED}; font-weight: bold;">${esc(topic.linkText)}</a></p>`)
  );
  if (resourcesCell(topic)) rows.push(row('STUDY RESOURCES', resourcesCell(topic)));
  rows.push(row('DUE', dueCell(topic)));
  return [
    band(topic),
    `<table style="border-collapse: collapse; width: 100%; border-color: ${RULE}; border-style: solid;" border="1" cellpadding="10">`,
    '    <tbody>',
    ...rows,
    '    </tbody>',
    '</table>'
  ].join('\n');
}

/* ---------------------------------------------------------
   Assemble
   --------------------------------------------------------- */
function build() {
  const index = buildIndex();
  const win = runFile(SCHEDULE, null);
  const schedule = win && win.BEHISTORICAL_SCHEDULE;
  if (!schedule) throw new Error('The schedule did not set window.BEHISTORICAL_SCHEDULE');

  const courseName = (schedule.settings && schedule.settings.courseName) || 'AP World History';

  const calendar = (schedule.days || [])
    .filter((e) => e && e.date)
    .slice()
    .sort((a, b) => String(a.date).localeCompare(String(b.date)));

  function nextMeeting(date, cohortKey) {
    for (const d of calendar) {
      if (d.cohort === cohortKey && String(d.date) > String(date)) return d.date;
    }
    return '';
  }

  /* One record per class day first, then folded into one record per topic.
     The day is what the schedule knows; the topic is what Canvas wants. */
  const days = [];
  /* Days whose Canvas event lives in another file (`canvasEventIn`). Finals
     week is the case: the dates split by class period, S1 and S2 one day and
     S3 and S4 the next, which one event per cohort cannot express. Printing
     a generated event for them anyway would put a second, wrong version next
     to the right one. They are listed instead, and schedule-cohorts.test.js
     fails if the named file does not carry each date. */
  const elsewhere = [];
  for (const entry of calendar) {
    const c = lookupCohort(entry.cohort);
    if (!c) {
      warn(`${entry.date}: no valid cohort, day skipped.`);
      continue;
    }
    if (entry.canvasEventIn) {
      elsewhere.push({ date: entry.date, cohort: c,
        title: entry.topicTitle || entry.topic || entry.date, file: entry.canvasEventIn });
      continue;
    }

    const wanted = String(entry.topic || '').trim();
    const found = wanted ? index.get(wanted.toLowerCase()) : null;
    if (wanted && !found) {
      warn(`${entry.date}: no lesson data for topic "${wanted}", day skipped.`);
      continue;
    }

    const code = found ? found.key : (entry.topicTitle || entry.date);
    const targetsAll = found ? found.learningTargets : (entry.learningTargets || []);
    const criteriaAll = found ? found.successCriteria : (entry.successCriteria || []);
    // A topic taught over two days: each day's event shows only that day's
    // targets, picked by number (scripts/lib/topic-parts.js); the topic's one
    // assignment shows them all.
    const say = (m) => warn(`${entry.date} (${code}): ${m}`);
    const targets = found ? pickNumbered(targetsAll, entry.targets, say) : targetsAll;
    const criteria = found ? pickNumbered(criteriaAll, entry.targets, say) : criteriaAll;
    const part = found && entry.part ? Number(entry.part) : 0;

    // A day with no `topic` is an assessment or a flex day. It has no targets
    // of its own by design, so it gets a sentence rather than a warning and an
    // empty row. Only a day that names a topic and still has none is a defect.
    const isTopicDay = Boolean(found);
    if (isTopicDay && !targets.length) warn(`${entry.date} (${code}): no learning targets.`);
    if (isTopicDay && !criteria.length) warn(`${entry.date} (${code}): no success criteria.`);

    /* The required subset, read off the same `modules` field on the schedule
       day that the announcements board reads. Deriving it here instead would
       be a second answer to "what is due", and the two surfaces could then
       name different work with every structural check still green. */
    const allModules = found ? found.modules : [];
    let required = allModules;
    if (entry.modules) {
      const wanted = (Array.isArray(entry.modules) ? entry.modules : [entry.modules])
        .map((m) => String(m).trim().padStart(2, '0'));
      const missing = wanted.filter((n) => !allModules.some((m) => m.number === n));
      if (missing.length) {
        warn(`${entry.date} (${code}): module ${missing.join(', ')} is not in this ` +
          `topic's module list. It runs ${allModules.map((m) => m.number).join(', ')}.`);
      }
      required = wanted.map((n) => allModules.find((m) => m.number === n)).filter(Boolean);
    }

    // Homework, built the same way the announcements builder builds it, so a
    // student reading Canvas and a student reading the projector see the
    // same assignment with the same due date.
    const homework = [];
    const plain = Array.isArray(entry.homework) ? entry.homework : [entry.homework];
    for (const h of plain) {
      if (typeof h === 'string' && h.trim()) homework.push({ text: h.trim(), items: [] });
    }
    const r = entry.reading;
    if (r && Array.isArray(r.required) && r.required.length) {
      const forKey = String(r.for || '').trim();
      const forTopic = forKey ? index.get(forKey.toLowerCase()) : null;
      const name = forTopic ? `Topic ${forTopic.key}, ${forTopic.title}`
        : (forKey ? `Topic ${forKey}` : 'the next block');
      const where = String(r.where || '').trim();
      homework.push({
        text: `Required eBook reading for ${name}` + (where ? ` (${where})` : '') + '.',
        items: r.required.map((t) => ({ text: t, tone: 'required' }))
          .concat((r.recommended || []).map((t) => ({ text: t, tone: 'recommended' }))),
        note: String(r.note || '').trim()
      });
    }

    const nextDate = nextMeeting(entry.date, entry.cohort);
    const due = entry.homeworkDue || (nextDate ? longDate(nextDate) : '');
    if (homework.length && !due) {
      warn(`${entry.date}: homework with no later ${entry.cohort} meeting, so it carries no due date.`);
    }

    // A day naming more than one topic number (a combined lesson, or a day
    // opening with a check on another topic) is titled with all of them.
    const display = found ? dayDisplay(entry) : { paired: false };

    days.push({
      date: entry.date,
      cohort: c,
      courseName,
      code,
      display,
      isTopicDay,
      unit: entry.unit || (found ? found.unit : ''),
      title: entry.topicTitle || (found ? found.title : ''),
      targets,
      criteria,
      targetsAll,
      criteriaAll,
      part,
      partLabel: part ? partLabel(entry, calendar) : '',
      modules: allModules,
      required,
      hasRequired: Boolean(entry.modules),
      moduleDescs: found ? found.moduleDescs : {},
      homework,
      outsideWork: entry.outsideWork || null,
      resources: Array.isArray(entry.resources) ? entry.resources : [],
      due: homework.length ? due : '',
      href: found ? found.href : `${BASE_URL}/`,
      linkText: found ? found.linkText : 'BeHistorical'
    });
  }

  /* Fold the days into topics. Canvas creates one event and one assignment
     for the whole course and splits the dates by section, so two events for
     one topic would be two Canvas objects where the course has one, two
     places for the text to drift, and a student in the wrong one reading the
     wrong date. */
  const topics = [];
  const byCode = new Map();
  for (const p of partProblems(calendar)) warn(p);
  for (const day of days) {
    // A two-day topic is one event per day (Canvas gives an event one date
    // per section), so its days fold by topic and part.
    const eventKey = day.part ? `${day.code}|${day.part}` : day.code;
    let topic = byCode.get(eventKey);
    if (!topic) {
      const paired = day.display.paired;
      const named = paired ? day.display.label : `Topic ${day.code}`;
      let overview = (day.part && OVERVIEWS[`${day.code} Day ${day.part}`]) ||
        (paired && OVERVIEWS[day.display.short]) || OVERVIEWS[day.code];
      if (!overview) {
        overview = day.title || day.code ? esc((index.get(String(day.code).toLowerCase()) || {}).subtitle || '') : '';
        warn(`${day.code}: no OVERVIEW prose written. Falling back to the lesson subtitle; add an entry to OVERVIEWS in scripts/build-canvas-events.js.`);
      }
      topic = {
        code: day.code,
        courseName: day.courseName,
        unit: day.unit,
        title: day.title,
        paired,
        short: paired ? day.display.short : day.code,
        heading: day.isTopicDay
          ? `${named}${day.partLabel ? ', ' + day.partLabel : ''}${day.title ? ': ' + day.title : ''}`
          : (day.title || day.code),
        part: day.part,
        partLabel: day.partLabel,
        topicHeading: day.isTopicDay ? `${named}${day.title ? ': ' + day.title : ''}` : (day.title || day.code),
        targetsAll: day.targetsAll,
        criteriaAll: day.criteriaAll,
        overview,
        assignmentOverview: (paired && ASSIGNMENT_OVERVIEWS[day.display.short]) || ASSIGNMENT_OVERVIEWS[day.code] ||
          (day.part && OVERVIEWS[day.code]) || overview,
        targets: day.targets,
        criteria: day.criteria,
        modules: day.modules,
        required: day.required,
        hasRequired: day.hasRequired,
        moduleDescs: day.moduleDescs,
        homework: day.homework,
        outsideWork: day.outsideWork,
        resources: day.resources,
        href: day.href,
        linkText: day.linkText,
        noTargetsMessage: day.isTopicDay
          ? 'None listed. Do not paste this event.'
          : 'This day assesses the targets from the block it closes.',
        noCriteriaMessage: day.isTopicDay
          ? 'None listed. Do not paste this event.'
          : 'See the targets for the topics this assessment covers.',
        meetings: []
      };
      byCode.set(eventKey, topic);
      topics.push(topic);
    }

    // Both rooms get the same work; only the date differs. If they ever do
    // not, say so rather than merging two lists into one that is wrong for
    // somebody, and keep the first cohort's, which is Green's.
    /* Canvas has one assignment per topic, so a topic whose two rooms are
       assigned different modules cannot be expressed as one. Say so rather
       than printing one room's list under both their names. */
    if (topic.meetings.length &&
        topic.required.map((m) => m.number).join(',') !== day.required.map((m) => m.number).join(',')) {
      warn(`${topic.code}: ${day.cohort.label} is assigned different modules from ` +
        `${topic.meetings[0].cohort.label}. The assignment prints ` +
        `${topic.meetings[0].cohort.label}'s. Make the schedule agree, or split ` +
        'them into two Canvas assignments.');
    }

    const a = JSON.stringify(topic.homework);
    const b = JSON.stringify(day.homework);
    if (topic.meetings.length && a !== b) {
      warn(`${topic.code}: ${day.cohort.label} is assigned different homework from ` +
        `${topic.meetings[0].cohort.label}. The event prints ${topic.meetings[0].cohort.label}'s. ` +
        `Split them into two Canvas assignments, or make the schedule agree.`);
    }

    if (topic.meetings.length &&
        JSON.stringify([topic.outsideWork, topic.resources]) !==
        JSON.stringify([day.outsideWork, day.resources])) {
      warn(`${topic.code}: ${day.cohort.label} has different outsideWork or resources from ` +
        `${topic.meetings[0].cohort.label}. Canvas prints ${topic.meetings[0].cohort.label}'s. ` +
        'Make the schedule agree.');
    }

    topic.meetings.push({ date: day.date, cohort: day.cohort, due: day.due, hasHomework: day.homework.length > 0 });
  }

  for (const topic of topics) {
    if (ASSIGNMENT_OVERVIEWS[topic.code] === topic.overview) {
      warn(`${topic.code}: its ASSIGNMENT_OVERVIEWS entry is identical to its ` +
        'OVERVIEWS entry, so it overrides nothing. Delete it, or it is a second ' +
        'copy of the same paragraph waiting to fall out of agreement.');
    }

    /* Warned per topic, not per class day: a topic is taught twice and the
       list is a property of the assignment, so twice would be twice. */
    if (topic.meetings.length && !topic.hasRequired && topic.modules.length) {
      warn(`${topic.code}: no required module list in the schedule, so no assignment ` +
        'is printed for it. Read the required-modules row off the Canvas assignment and add ' +
        'a `modules` field to both of its schedule days.');
    }
    if (topic.meetings.length < 2) {
      warn(`${topic.code}: only ${topic.meetings.length} meeting in the schedule. ` +
        `A topic is normally taught to both cohorts.`);
    }
  }

  const scheduledCodes = new Set(topics.map((t) => t.code));
  const assessmentEvents = (schedule.assessments || [])
    .filter((a) => a && a.greenDate && a.silverDate && !scheduledCodes.has(a.title))
    .map((a) => assessmentEventTopic(a, courseName));

  /* ---- the document ---- */
  const out = [];
  out.push('# Canvas Calendar Events, Paste-Ready');
  out.push('');
  out.push('**Generated by `scripts/build-canvas-events.js`. Do not hand-edit.**');
  out.push('');
  out.push('One event per class day, built from `assets/data/announcements-schedule.js`.');
  out.push('LEARNING TARGETS and SUCCESS CRITERIA are lifted verbatim from each topic\'s own');
  out.push('data file, so an event can never disagree with the lesson page. Change a target');
  out.push('in the data file and rerun; never edit one in Canvas, and never edit one here.');
  out.push('');
  out.push('```bash');
  out.push('node scripts/build-canvas-events.js          # write');
  out.push('node scripts/build-canvas-events.js --check  # fail on drift, write nothing');
  out.push('```');
  out.push('');
  out.push('## Green and Silver');
  out.push('');
  out.push('**One event per topic, not one per cohort.** Canvas creates a calendar');
  out.push('event and an assignment once for the whole course and splits the dates with');
  out.push('its own **Assign to** feature, so the HTML below is shared by both rooms and');
  out.push('the dates live per section. Each event is printed with the Assign to rows to');
  out.push('type in, since those dates are the half this repo can compute and Canvas');
  out.push('cannot.');
  out.push('');
  out.push('School days alternate and each topic is taught twice, so the masthead names');
  out.push("both meetings and Tonight's Work carries a due chip per cohort. Each cohort");
  out.push('is marked three ways: the colour, the letter, and the shape, a filled disc');
  out.push('for Green against an open ring for Silver. Colour alone fails on a');
  out.push('washed-out projector, in a grayscale print, and for a reader who cannot');
  out.push('separate the hues.');
  out.push('');
  out.push('Due dates are derived from the schedule, never typed: a cohort\'s work is due');
  out.push('at that cohort\'s own next meeting. A holiday or a cancelled day is one');
  out.push('deleted row in the schedule and every affected date moves with it.');
  out.push('');
  out.push('## How to paste one of these');
  out.push('');
  out.push('1. Canvas Calendar, click the day, **Edit**, then **More Options**.');
  out.push('2. Title the event exactly as given below.');
  out.push('3. In the Rich Content Editor, click the **`</>`** icon to open the HTML editor.');
  out.push('   **Never paste this into the visual editor.** Pasting rendered HTML there');
  out.push('   injects wrapper `<div>`s and inline font declarations that collapse the table.');
  out.push('4. Paste the whole block, the masthead `<div>` and the `<table>` together.');
  out.push('5. Switch back to the visual editor, delete the `[INSERT ASSIGNMENT LINK]`');
  out.push('   placeholder, and insert the real assignment from the right-hand course-links');
  out.push('   panel. Do not hand-type that link; see Section 5 of `CANVAS-BUILD-GUIDE.md`.');
  out.push('6. In **Assign to**, add one row per section using the table printed with the');
  out.push('   event, and remove the Everyone row so no student inherits the wrong date.');
  out.push('7. Save.');
  out.push('');
  out.push('---');
  out.push('');

  /* Each block goes into the .md and, as the same string, into the HTML
     flavour. Collected here so the two documents can never be built from two
     different calls. */
  const eventEntries = [];
  for (const topic of topics) {
    out.push(`## ${topic.heading}`);
    out.push('');
    // A day with no topic number (a work day, an exam) has its title as its code; say it once.
    const eventTitle = `APW - ${topic.paired ? topic.short : topic.code}${topic.part ? ' Day ' + topic.part : ''}${topic.title && topic.title !== topic.code ? ' - ' + topic.title : ''}`;
    out.push(`**Event title:** \`${eventTitle}\``);
    out.push('');
    out.push('**Assign to, one row per section:**');
    out.push('');
    out.push('| Section | Taught | Work due |');
    out.push('| --- | --- | --- |');
    for (const m of topic.meetings) {
      out.push(`| ${m.cohort.label} | ${longDate(m.date)} | ${m.due || (m.hasHomework ? 'no later meeting' : 'nothing assigned')} |`);
    }
    out.push('');
    const eventHtml = buildEvent(topic);
    out.push('```html');
    out.push(eventHtml);
    out.push('```');
    out.push('');
    eventEntries.push({
      anchor: anchorFor(topic.part ? `${topic.code}-day-${topic.part}` : topic.code),
      unit: topic.unit,
      navLabel: topic.part ? `${topic.short || topic.code} Day ${topic.part}` : topic.paired ? topic.short : /^(\d+\.\d+|F\d+)$/i.test(topic.code) ? topic.code : topic.heading,
      heading: topic.heading,
      titleLabel: 'Event title',
      title: eventTitle,
      rowHeads: ['Section', 'Taught', 'Work due'],
      rows: topic.meetings.map((m) => [m.cohort.label, longDate(m.date), m.due || (m.hasHomework ? 'no later meeting' : 'nothing assigned')]),
      html: eventHtml
    });
  }

  if (elsewhere.length) {
    out.push('**Class days with their Canvas event in another file.** These days split');
    out.push('their dates by class period, which one event per cohort cannot express, so');
    out.push('their paste-ready events are kept in the file named on each line:');
    out.push('');
    for (const d of elsewhere) {
      out.push(`- ${longDate(d.date)}, ${d.cohort.label}: ${d.title}, in \`${d.file}\``);
    }
    out.push('');
  }

  if (assessmentEvents.length) {
    out.push('## Quizzes and Exams');
    out.push('');
    out.push('Not a lesson topic, so a much smaller event: a masthead and one');
    out.push('OVERVIEW row, no BeHistorical link and no assignment placeholder,');
    out.push('because neither exists for a quiz or exam. Built from the same');
    out.push('`assessments` entry that puts it on the announcements board\'s');
    out.push('Quizzes & Exams slide.');
    out.push('');
    for (const topic of assessmentEvents) {
      out.push(`## ${topic.heading}`);
      out.push('');
      out.push(`**Event title:** \`APW - ${topic.code}\``);
      out.push('');
      out.push('**Assign to, one row per section:**');
      out.push('');
      out.push('| Section | Date |');
      out.push('| --- | --- |');
      for (const m of topic.meetings) {
        out.push(`| ${m.cohort.label} | ${longDate(m.date)} |`);
      }
      out.push('');
      const assessmentHtml = buildAssessmentEvent(topic);
      out.push('```html');
      out.push(assessmentHtml);
      out.push('```');
      out.push('');
      eventEntries.push({
        anchor: anchorFor(topic.code),
        unit: 'Quizzes and Exams',
        navLabel: topic.code,
        heading: topic.heading,
        titleLabel: 'Event title',
        title: `APW - ${topic.code}`,
        rowHeads: ['Section', 'Date'],
        rows: topic.meetings.map((m) => [m.cohort.label, longDate(m.date)]),
        html: assessmentHtml
      });
    }
  }

  out.push('---');
  out.push('');
  out.push(`${topics.length} events, built from ${days.length} class days ` +
    `(${days.filter((d) => d.cohort.key === 'green').length} green, ` +
    `${days.filter((d) => d.cohort.key === 'silver').length} silver)` +
    (assessmentEvents.length ? `, plus ${assessmentEvents.length} quiz/exam event(s)` : '') + '.');
  out.push('');

  /* ---- the assignment document ---- */
  const splitAssessmentTitles = new Set((schedule.assessments || [])
    .filter((a) => a && a.greenDate && a.silverDate)
    .map((a) => a.title));
  /* A two-day topic has one event per day but one assignment: the students
     gather every module of the topic into one Canvas submission. Its parts
     merge here: every target, the days' required modules in order, and each
     section taught on every day of the topic and due after the last. */
  const merged = [];
  const partsByCode = new Map();
  for (const t of topics) {
    if (!t.part) { merged.push(t); continue; }
    if (!partsByCode.has(t.code)) {
      const whole = Object.assign({}, t, {
        part: 0, partLabel: '', heading: t.topicHeading, overview: OVERVIEWS[t.code] || t.overview,
        targets: t.targetsAll, criteria: t.criteriaAll,
        required: [], hasRequired: true, meetings: [], parts: []
      });
      partsByCode.set(t.code, whole);
      merged.push(whole);
    }
    partsByCode.get(t.code).parts.push(t);
  }
  for (const whole of partsByCode.values()) {
    whole.parts.sort((a, b) => a.part - b.part);
    for (const p of whole.parts) {
      whole.hasRequired = whole.hasRequired && p.hasRequired;
      for (const m of p.required) if (!whole.required.some((r) => r.number === m.number)) whole.required.push(m);
    }
    const last = whole.parts[whole.parts.length - 1];
    whole.homework = last.homework;
    whole.meetings = last.meetings.map((m) => Object.assign({}, m, {
      taught: whole.parts.map((p) => (p.meetings.find((x) => x.cohort.key === m.cohort.key) || {}).date)
        .filter(Boolean).map(longDate).join(' and ')
    }));
  }
  const assignmentTopics = merged.filter((t) => !splitAssessmentTitles.has(t.code));
  const built = assignmentTopics.filter((t) => t.hasRequired && t.required.length);
  const pending = assignmentTopics.filter((t) => !(t.hasRequired && t.required.length));

  const asg = [];
  asg.push('# Canvas Assignment Bodies, Paste-Ready');
  asg.push('');
  asg.push('**Generated by `scripts/build-canvas-events.js`. Do not hand-edit.**');
  asg.push('');
  asg.push('One assignment per topic, the graded companion to the calendar event in');
  asg.push('`calendar-events.md`. Both are generated from the same schedule and the same');
  asg.push('lesson data by the same code, so the two Canvas objects for a topic cannot');
  asg.push('disagree about its targets, its criteria, its dates, or its required work.');
  asg.push('');
  asg.push('```bash');
  asg.push('node scripts/build-canvas-events.js          # write');
  asg.push('node scripts/build-canvas-events.js --check  # fail on drift, write nothing');
  asg.push('```');
  asg.push('');
  asg.push('## The required module list');
  asg.push('');
  asg.push('**A topic runs ten module cards and its assignment collects a subset.** Topic');
  asg.push('1.5 requires six, 1.6 requires five. Which ones is a teaching decision, so it');
  asg.push('is not derived from anything: it is the `modules` field on that topic\'s days in');
  asg.push('`assets/data/announcements-schedule.js`, read off the Required Work row of the');
  asg.push('assignment as it stands in Canvas today.');
  asg.push('');
  asg.push('That is the **same field the announcements board reads** for its "Today\'s');
  asg.push('Required Modules" slide. One field, two surfaces, so the wall and Canvas cannot');
  asg.push('name different work. A topic with no list is not printed below; it is listed as');
  asg.push('pending instead, because an assignment that asked for all ten when the real one');
  asg.push('asks for six is worse than no assignment at all.');
  asg.push('');
  asg.push('Every module the topic runs but does not require prints under its own');
  asg.push('**Optional Support / Go Deeper** row instead, by number and name, with language');
  asg.push('that says the work is available rather than quietly expected. A topic that');
  asg.push('requires everything it runs prints no Optional Support row at all.');
  asg.push('');
  asg.push('Each module\'s one-line description, required or optional, comes from the');
  asg.push('lesson data wherever the lesson data has one, a checkpoint\'s `cardDesc`, the');
  asg.push('reading\'s title, the Skill Builder\'s. Where the Canvas wording differs from the');
  asg.push('card wording, it is authored in `MODULE_NOTES` in the builder, the same way');
  asg.push('OVERVIEWS is. An optional module missing a description prints its bare name');
  asg.push('rather than warning, since only a required module with no instructions is a');
  asg.push('defect.');
  asg.push('');
  asg.push('## How to paste one of these');
  asg.push('');
  asg.push('1. Canvas, Assignments, the assignment for this topic, **Edit**.');
  asg.push('2. In the Rich Content Editor, click the **`</>`** icon to open the HTML editor.');
  asg.push('   **Never paste this into the visual editor.** Pasting rendered HTML there');
  asg.push('   injects wrapper `<div>`s and inline font declarations that collapse the table.');
  asg.push('3. Paste the whole block, the masthead `<div>` and the `<table>` together.');
  asg.push('4. In **Assign to**, add one row per section using the table printed with the');
  asg.push('   assignment, and remove the Everyone row so no student inherits the wrong date.');
  asg.push('5. Save.');
  asg.push('');
  asg.push('**The assignment name is not generated.** It has to be identical in Canvas and');
  asg.push('PowerSchool, character for character, and ASCII only. See Section 2 of');
  asg.push('`CANVAS-BUILD-GUIDE.md`; the topic code and full title are printed with each');
  asg.push('block so the short name can be written from them, not guessed at here.');
  asg.push('');
  asg.push('---');
  asg.push('');

  const assignmentEntries = [];
  for (const topic of built) {
    asg.push(`## ${topic.heading}`);
    asg.push('');
    asg.push(`**Topic:** \`${topic.code}\`${topic.paired ? ` (${topic.short})` : ''}  **Full title:** ${topic.title || '(none)'}`);
    asg.push('');
    const requiredLine = `${topic.required.length} of ${topic.modules.length} modules, ` +
      `${topic.required.map((m) => m.number).join(', ')}` +
      (topic.outsideWork && topic.outsideWork.tasks && topic.outsideWork.tasks.length
        ? `, plus in ${topic.outsideWork.where}: ${topic.outsideWork.tasks.join(', ')}` : '');
    asg.push(`**Required:** ${requiredLine}`);
    asg.push('');
    asg.push('**Assign to, one row per section:**');
    asg.push('');
    asg.push('| Section | Taught | Due |');
    asg.push('| --- | --- | --- |');
    for (const m of topic.meetings) {
      asg.push(`| ${m.cohort.label} | ${m.taught || longDate(m.date)} | ${m.due || 'no later meeting'} |`);
    }
    asg.push('');
    const assignmentHtml = buildAssignment(topic);
    asg.push('```html');
    asg.push(assignmentHtml);
    asg.push('```');
    asg.push('');
    assignmentEntries.push({
      anchor: anchorFor(topic.code),
      unit: topic.unit,
      navLabel: topic.paired ? topic.short : /^(\d+\.\d+|F\d+)$/i.test(topic.code) ? topic.code : topic.heading,
      heading: topic.heading,
      meta: [['Required', requiredLine],
        ['Assignment name', 'Not generated: it must match PowerSchool character for character. See Section 2 of CANVAS-BUILD-GUIDE.md.']],
      rowHeads: ['Section', 'Taught', 'Due'],
      rows: topic.meetings.map((m) => [m.cohort.label, m.taught || longDate(m.date), m.due || 'no later meeting']),
      html: assignmentHtml
    });
  }

  /* Pending topics are listed in teaching order rather than collected out of
     sight, the same reason the eBook library lists an unwritten chapter in
     place: someone looking for Topic 1.3 looks between 1.2 and 1.4, and
     finding it marked "no required list yet" answers the question, while
     finding nothing does not. */
  if (pending.length) {
    asg.push('---');
    asg.push('');
    asg.push('## Not built yet');
    asg.push('');
    asg.push('These topics have no `modules` field on their schedule days, so the required');
    asg.push('subset is unknown and no assignment is printed. Read the DO THESE N row off');
    asg.push('each one as it stands in Canvas, add the numbers to both of that topic\'s days');
    asg.push('in `announcements-schedule.js`, and rerun.');
    asg.push('');
    asg.push('| Topic | Title | Modules it runs |');
    asg.push('| --- | --- | --- |');
    for (const t of pending) {
      asg.push(`| ${t.code} | ${t.title || '(none)'} | ${t.modules.map((m) => m.number).join(', ') || 'none'} |`);
    }
    asg.push('');
  }

  asg.push('---');
  asg.push('');
  asg.push(`${built.length} assignments built, ${pending.length} pending, ` +
    `out of ${assignmentTopics.length} topics in the schedule.`);
  asg.push('');

  const eventsSummary = `${topics.length} events` +
    (assessmentEvents.length ? ` plus ${assessmentEvents.length} quiz/exam event(s).` : '.');
  const eventsHtml = renderPastePage({
    kind: 'events',
    title: 'Canvas Calendar Events',
    intro: 'One event per topic, shared by both rooms. The dates live in Canvas&rsquo;s <strong>Assign to</strong>, one row per section, using the table printed with each event.',
    steps: [
      'Canvas Calendar, click the day, <strong>Edit</strong>, then <strong>More Options</strong>.',
      'Title the event exactly as given (use <strong>Copy title</strong>).',
      'In the Rich Content Editor click the <strong>&lt;/&gt;</strong> icon to open the HTML editor. <strong>Never paste into the visual editor</strong>: it collapses the table.',
      'Press <strong>Copy HTML</strong> and paste the whole block.',
      'Switch back to the visual editor, delete <code>[INSERT ASSIGNMENT LINK]</code>, and insert the real assignment from the course-links panel on the right. Do not hand-type that link.',
      'In <strong>Assign to</strong>, add one row per section from the table, remove the Everyone row, and save.'
    ],
    entries: eventEntries,
    summary: eventsSummary
  });
  const assignmentsHtml = renderPastePage({
    kind: 'assignments',
    title: 'Canvas Assignment Bodies',
    intro: 'One assignment per topic, the graded companion to its calendar event. Built from the same schedule and lesson data, so the two cannot disagree.',
    steps: [
      'Canvas, Assignments, the assignment for this topic, <strong>Edit</strong>.',
      'In the Rich Content Editor click the <strong>&lt;/&gt;</strong> icon to open the HTML editor. <strong>Never paste into the visual editor</strong>.',
      'Press <strong>Copy HTML</strong> and paste the whole block.',
      'In <strong>Assign to</strong>, add one row per section from the table, remove the Everyone row, and save.',
      'The assignment <strong>name</strong> is yours to type: identical in Canvas and PowerSchool, plain ASCII.'
    ],
    entries: assignmentEntries,
    summary: `${built.length} assignments built, ${pending.length} pending.`
  });

  return {
    events: out.join('\n'),
    assignments: asg.join('\n'),
    eventsHtml,
    assignmentsHtml
  };
}

function main() {
  const check = process.argv.includes('--check');
  let docs;
  try {
    docs = build();
  } catch (err) {
    console.error(`build-canvas-events: ${err.message}`);
    process.exit(1);
  }

  warnings.forEach((w) => console.error(`WARNING  ${w}`));

  /* Two documents, one generator, one --check. Splitting them into two scripts
     would mean two copies of the index, the dates, the cohort seals and the
     row markup, which is the drift this repo spends most of its checks
     refusing. See the header of buildAssignment. */
  const files = [
    { path: OUT, text: docs.events, label: 'docs/canvas/calendar-events.md' },
    { path: OUT_ASSIGNMENTS, text: docs.assignments, label: 'docs/canvas/assignments.md' },
    { path: OUT_HTML, text: docs.eventsHtml, label: 'docs/canvas/calendar-events.html' },
    { path: OUT_ASSIGNMENTS_HTML, text: docs.assignmentsHtml, label: 'docs/canvas/assignments.html' }
  ];

  if (check) {
    let stale = false;
    for (const f of files) {
      const current = fs.existsSync(f.path) ? fs.readFileSync(f.path, 'utf8') : null;
      if (current !== f.text) {
        console.error(`FAIL  ${f.label} is out of date.`);
        stale = true;
      }
    }
    if (stale) {
      console.error('      Run: node scripts/build-canvas-events.js');
      process.exit(1);
    }
    console.log('OK  calendar-events and assignments (.md and .html) match the schedule and the lesson data.');
    return;
  }

  for (const f of files) {
    fs.mkdirSync(path.dirname(f.path), { recursive: true });
    fs.writeFileSync(f.path, f.text);
    console.log(`Wrote ${f.label} (${f.text.split('\n').length} lines)`);
  }
}

main();
