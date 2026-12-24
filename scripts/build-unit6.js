#!/usr/bin/env node
'use strict';

/**
 * Deterministically builds the BeHistorical Unit 6 lesson stacks.
 * Source alignment: AP World History: Modern CED, effective Fall 2026.
 * Run from the repository root with: node scripts/build-unit6.js
 */

const fs = require('fs');
const path = require('path');
const { captureWrapper } = require('./lib/first10-capture-wrapper');
const { inspect } = require('util');
const vm = require('vm');
const { renderFirst10Page } = require('./lib/first10-page');
const { loadCourse } = require('./lib/socrates-course');
const { alignTopicConcepts } = require('./lib/ced-2026-key-concepts');

// The reading's AI Coach prompt carries the same assignment context a checkpoint's
// does, read from the lesson data so the two cannot disagree about what Socrates
// is told. See docs/socrates/socrates-paste-contract.md.
const COURSE = new Map(loadCourse().topics.map(t => [t.id, t]));

function coachContextFor(topicId) {
  const t = COURSE.get(String(topicId).replace(/^Topic\s+/i, '').trim());
  if (!t) return undefined;
  return {
    topic: t.id,
    module: 'First & 10 Reflection',
    title: t.title,
    span: t.span,
    focus: t.period,
    targets: t.targets,
    criteria: t.criteria,
    kcs: t.kcs.map(k => ({ code: k.code, text: k.text })),
    terms: t.terms
  };
}
const F10_CONTENT = require('./lib/f10-content');

const ROOT = path.resolve(__dirname, '..');
const UNIT = path.join(ROOT, 'unit-6');
const DATA = path.join(ROOT, 'assets', 'data');
const ROOM = path.join(ROOT, 'beintheroom', 'unit-6');
const COACH_URL = 'https://student.magicschool.ai/s/login?joinCode=czwb9Q';
const SUBMIT_NOTE = 'Organize your thinking here, submit your final work in Canvas.';

/**
 * The optional deep reading offered under Content Delivery, keyed by topic id.
 *
 * Only the title and the description live here, because only they are editorial.
 * The filename is derived from the topic's own id and slug, for the same reason
 * the lesson link inside the eBook is derived: a declared path is a second place
 * to state where a page lives, and the two can then disagree. The chapter itself
 * is scripts/lib/deep-reading-content/topic-6-N.js, and validate.js checks the
 * pairing in both directions, so a topic listed here with no content module, or
 * a content module no topic points at, fails the push.
 *
 * A topic absent from this map simply shows no deep-reading card, which is how
 * the feature stays optional.
 */
// Module 07 evidence pools for Unit 6, declared here for the same reason
// DEEP_READINGS is: this script writes every Unit 6 renderer config, including
// Topic 6.1's, so a hand edit to one survives exactly until the next rebuild.
// One authored pool per topic, every card a picture or declared text evidence.
// See the authenticity gate in docs/module-07-scaffolding-standard.md.
// Parentheses are the CSS url() delimiter itself, so an unescaped one in a
// filename breaks it; validate.js fails the push over exactly this. Every
// other Commons filename in this file has none, so this is a no-op for them.
const escapeParens = name => name.replace(/\(/g, '%28').replace(/\)/g, '%29');
// Pictures are served from repo-local copies (scripts/mirror-commons-images.js);
// the Commons file page stays the credit link.
const { commonsCopy } = require('./mirror-commons-images');
const COMMONS = name => commonsCopy(name);
const COMMONS_PAGE = name => `https://commons.wikimedia.org/wiki/File:${escapeParens(name)}`;
const picture = (name, title, caption, prompt, alt) => ({ title, url: COMMONS(name), sourceUrl: COMMONS_PAGE(name), ...(alt ? { alt } : {}), caption, prompt });
const localMap = (file, title, caption, prompt) => ({ title, url: `../assets/images/instructional-maps/${file}`, sourceUrl: `../assets/images/instructional-maps/${file}`, caption, prompt });

// Unit 6 sits at "guided independence" in the progressive-release scale, so the
// task still names the moves. Units 7 to 9 drop the procedural wording.
const MODULE07_TASK = 'Choose at least two evidence cards. Decide which historical claim each card is most useful for, name one precise detail from each rather than summarizing it, explain the inference that carries the detail to the claim, and identify one limitation or missing piece of evidence. The caption identifies the object; it does not supply your conclusion.';

const MODULE07_EVIDENCE = {
  '6.1': {
    prompt: 'Build a claim about how ideas helped empire happen between 1750 and 1900. Use at least two cards that show different ideologies, say who each argument was meant to persuade, and name one thing the arguments leave out.',
    cards: [
      picture('Punch_Rhodes_Colossus.png', 'The Rhodes Colossus (Punch, 1892)',
        'A cartoon by Edward Linley Sambourne in the British magazine Punch, December 1892. Cecil Rhodes stands astride Africa from Cape Town in the south to Cairo in the north, holding a telegraph wire.',
        'NOTICE how big the cartoonist drew Rhodes and how Africa looks beneath him. INFER which of the four ideas this picture could stir in a British reader: pride in the nation, a belief in racial superiority, or both. What does the cartoon leave out about the people who lived on the land under his feet?',
        'A black-and-white cartoon. A giant man in boots, with a rifle slung across him, stands with one foot at the southern tip of Africa and the other at the north. His arms are stretched wide. One hand holds up his helmet, and both hold a telegraph wire that runs down to his feet. The map of Africa beneath him is dark and shows no people.'),
      picture("The_first_step_toward_lightening_the_White_man's_burden_in_through_teacing_the_virtues_of_cleanliness_LCCN2002715038.jpg", 'A soap advertisement, 1899',
        'An advertisement for Pears\' Soap in the advertising pages of the American magazine Cosmopolitan, 1899, the year of Kipling\'s poem. It shows a naval officer washing his hands (Library of Congress).',
        'NOTICE the words under the picture, the phrase they borrow from Kipling, and the small scene in the lower right corner. INFER which of the four ideas a soap company expected its readers to recognize. What does an advertisement like this suggest about how far that idea had spread by 1899?',
        'A page from The Cosmopolitan. In an oval picture, a white-haired officer in a white uniform washes his hands at a basin in a ship\'s cabin. Around it are ships and crates of Pears\' soap. At lower right a standing figure in a long coat and hat holds something out to a dark-skinned person, nearly unclothed, who crouches on the ground. The words read: The first step towards lightening The White Man\'s Burden is through teaching the virtues of cleanliness. Pears\' Soap is a potent factor in brightening the dark corners of the earth as civilization advances, while amongst the cultured of all nations it holds the highest place. It is the ideal toilet soap.'),
      { title: 'Ferry urges the vote',
        label: 'Speech · Jules Ferry, Chamber of Deputies, Paris, 28 July 1885 (translated from French)',
        sourceText: [
          '“The superior races have a right because they have a duty. They have the duty to civilize the inferior races.”',
          'A nation that stays at home would “descend from the first rank to the third or the fourth.”'
        ],
        caption: 'Jules Ferry, a former prime minister of France, urging the Chamber of Deputies to vote more money for France\'s war in Madagascar, which had begun in 1883.',
        prompt: 'Which of the four ideologies does each quotation belong to? Ferry needed the deputies\' votes: why might a speaker put two different kinds of reasons in one speech?' },
      { title: 'Bülow on China',
        label: 'Speech · Bernhard von Bülow, German parliament (Reichstag), Berlin, 6 December 1897 (translated from German)',
        sourceText: [
          '“We must demand that German missionaries, merchants, goods, as well as the German flag and German vessels be treated with the same respect in China that other powers enjoy.”',
          '“In short, we do not want to put anyone in our shadow, but we also demand our place in the sun.”'
        ],
        caption: 'Germany\'s foreign secretary speaking about German claims in China. The printed record notes that members called out “Bravo!”',
        prompt: 'Find two different ideologies in the first sentence. How does the second sentence turn empire into a question of national pride? Who in that room was it meant to persuade?' },
      { title: 'Rhodes on race',
        label: 'Private writing · Cecil Rhodes, “Confession of Faith,” Oxford, 1877',
        sourceText: [
          '“I contend that we are the finest race in the world and that the more of the world we inhabit the better it is for the human race.”',
          '“I contend that every acre added to our territory means in the future birth to some more of the English race who otherwise would not be brought into existence.”'
        ],
        caption: 'Rhodes wrote this in 1877, at age 23, as a private statement of his ideas. Years later he sent a copy to the journalist W. T. Stead, who printed a version of it after Rhodes died in 1902.',
        prompt: 'This writing ranks peoples. Which ideology rests on a ranking of races like this, and could another ideology use it too? Rhodes did not write it for a public audience: what can a private writing tell you that a speech cannot?' },
      { title: 'Livingstone at Cambridge',
        label: 'Lecture · David Livingstone, Cambridge University, 4 December 1857',
        sourceText: [
          '“I know that in a few years I shall be cut off in that country, which is now open; do not let it be shut again!”',
          '“I go back to Africa to try to make an open path for commerce and Christianity; do you carry out the work which I have begun.”'
        ],
        caption: 'The missionary explorer ending a lecture to an audience at Cambridge, in the words printed in Dr. Livingstone\'s Cambridge Lectures (1858).',
        prompt: 'Which two goals does Livingstone join in one sentence? How could a missionary\'s faith become an argument that other people used for empire?' }
    ]
  },
  // Rebuilt in the 2026-12-08 build: the documents of the five roads, each
  // quoting only the source. The old pool's three summary plates and its
  // Hawai'i caption (which handed students the inference) are gone, and the
  // map moved to the Map module, where it belongs.
  '6.2': {
    prompt: 'Make a claim comparing two processes by which state power shifted between 1750 and 1900. Use at least two cards from different roads. For each card, say who held power before and how it changed hands. Then explain one way the two processes were alike and one way they were different, and name one thing your cards cannot tell you.',
    cards: [
      picture('Kongokonferenz.jpg', 'The Berlin Conference, 1884',
        'A wood engraving of the Berlin Conference after a drawing by the German artist Adalbert von Roessler, published in the magazine Über Land und Meer in 1884 or 1885. The delegates\' names are printed under the picture.',
        'NOTICE what hangs on the wall and who sits at the table. INFER what this picture shows about who made decisions about Africa in 1884. What can a picture of the conference not tell you about how the claims became borders?'),
      { title: 'The rules for claiming the coast',
        label: 'Treaty · General Act of the Berlin Conference, 26 February 1885, Articles 34 and 35',
        sourceText: [
          'Art. 34: a Power taking “possession of a tract of land on the coasts of the African Continent” must send “a notification thereof, addressed to the other Signatory Powers ...”',
          'Art. 35: the Powers must establish “authority in the regions occupied ... sufficient to protect existing rights ...”'
        ],
        alt: 'Text plate. Article 34 of the General Act of the Berlin Conference, 26 February 1885: a Power taking “possession of a tract of land on the coasts of the African Continent” must send “a notification thereof, addressed to the other Signatory Powers.” Article 35: the Powers must establish “authority in the regions occupied ... sufficient to protect existing rights.”',
        caption: 'Two of the rules the powers agreed at Berlin. They apply to new claims on the coast.',
        prompt: 'Who must a power tell when it takes new land, and who is not on that list? What does Article 35 say a power must set up in the places it occupies? Which tool, diplomacy or war, does this document show, and which tool would a power need to obey Article 35?' },
      { title: 'A new ruler for India',
        label: 'Proclamation · Queen Victoria, read across India, 1 November 1858',
        sourceText: [
          '“We have resolved ... to take upon Ourselves the Government of the territories in India, heretofore administered ... by the Honourable East India Company ...”',
          'To the Native Princes: “... all treaties and engagements made with them by or under the authority of the ... Company are by Us accepted, and will be scrupulously maintained ...”'
        ],
        alt: 'Text plate. Queen Victoria\'s proclamation, 1 November 1858: “We have resolved ... to take upon Ourselves the Government of the territories in India, heretofore administered ... by the Honourable East India Company.” And, to the Native Princes of India: “all treaties and engagements made with them by or under the authority of the ... Company are by Us accepted, and will be scrupulously maintained.”',
        caption: 'Issued in the Queen\'s name after Parliament ended the East India Company\'s rule in India in 1858.',
        prompt: 'Who ruled India before, and who rules it now? What does the second quotation say the Queen will keep? Which road to empire does this document show?' },
      { title: 'The Treaty of Waitangi',
        label: 'Treaty · British Crown and Māori chiefs, Waitangi, New Zealand, 6 February 1840 (English text)',
        sourceText: [
          'Art. 1: the chiefs “cede to Her Majesty the Queen of England absolutely and without reservation all the rights and powers of Sovereignty” over their territories.',
          'Art. 2: the Queen “confirms and guarantees to the Chiefs and Tribes of New Zealand ... the full exclusive and undisturbed possession of their Lands ...”'
        ],
        alt: 'Text plate. Treaty of Waitangi, English text, 6 February 1840. Article 1: the chiefs “cede to Her Majesty the Queen of England absolutely and without reservation all the rights and powers of Sovereignty” over their territories. Article 2: the Queen “confirms and guarantees to the Chiefs and Tribes of New Zealand ... the full exclusive and undisturbed possession of their Lands.”',
        caption: 'The English text. Most chiefs signed a text in the Māori language, which used a word closer to "governorship" and promised the chiefs full authority over their lands. Settlers outnumbered Māori by 1858.',
        prompt: 'What does Article 1 give the Queen, and what does Article 2 promise the chiefs? Read the caption: why might the two texts lead to conflict once settlers wanted land? How is this road different from the one the India card shows?' },
      { title: 'Taiwan changes hands',
        label: 'Treaty · Treaty of Shimonoseki, Japan and Qing China, 17 April 1895, Article 2',
        sourceText: [
          '“China cedes to Japan in perpetuity and full sovereignty the following territories, together with all fortifications, arsenals, and public property thereon: ...”',
          '“(b) The island of Formosa, together with all islands appertaining or belonging to the said island of Formosa.”'
        ],
        alt: 'Text plate. Treaty of Shimonoseki, 17 April 1895, Article 2: “China cedes to Japan in perpetuity and full sovereignty the following territories, together with all fortifications, arsenals, and public property thereon: (b) The island of Formosa, together with all islands appertaining or belonging to the said island of Formosa.”',
        caption: 'The peace treaty that ended the war between Japan and Qing China, 1894 to 1895. Formosa is Taiwan.',
        prompt: 'Who gives up the island, and who gets it? How did power change hands here: by a law, by a treaty after a war, or by settlement? What does this card show about who could build an empire by 1895?' },
      { title: 'The Philippines changes hands',
        label: 'Treaty · Treaty of Paris, the United States and Spain, 10 December 1898, Article III',
        sourceText: [
          '“Spain cedes to the United States the archipelago known as the Philippine Islands ...”',
          '“The United States will pay to Spain the sum of twenty million dollars ($20,000,000) within three months after the exchange of the ratifications of the present treaty.”'
        ],
        alt: 'Text plate. Treaty of Paris, 10 December 1898, Article III: “Spain cedes to the United States the archipelago known as the Philippine Islands.” And: “The United States will pay to Spain the sum of twenty million dollars ($20,000,000) within three months after the exchange of the ratifications of the present treaty.”',
        caption: 'The peace treaty that ended the Spanish-American War of 1898.',
        prompt: 'Who gives up the islands, who gets them, and what is paid? Compare this card with the Taiwan card: what is alike about how power changed hands? Who are the parties to each treaty, and is anyone from the islands themselves a party?' }
    ]
  },
  // Rebuilt in the 2026-12-12 build from the story: four documents read in
  // full from printed copies (docs/TOPIC-6-3-CLAIM-LEDGER.md), each card
  // quoting only its source. The old pool's summary plates (one said no
  // picture "could be sourced", one told students what to conclude) are gone,
  // and the map moved to the Map module, where it belongs.
  '6.3': {
    prompt: 'Make a causal claim about how people answered expanding empires between 1750 and 1900. Use at least two cards. For each card, name one thing that pushed from outside and one thing the people had inside. Then explain how the source\'s purpose or audience limits what it can prove.',
    cards: [
      { title: 'The Cherokee Constitution',
        label: 'Constitution · Cherokee Nation, New Echota, July 1827 (printed in the Cherokee Phoenix, 21 February to 6 March 1828)',
        sourceText: [
          '“WE THE REPRESENTATIVES of the people of the CHEROKEE NATION in Convention assembled, in order to establish justice, ensure tranquility, promote our common welfare ...”',
          'Art. I: the Nation\'s boundaries “shall forever hereafter remain unalterably the same.” Sec. 2: the lands “are, and shall remain the common property of the Nation.”'
        ],
        alt: 'Text plate. Cherokee Constitution, New Echota, July 1827, as printed in the Cherokee Phoenix from 21 February 1828. Preamble: “WE THE REPRESENTATIVES of the people of the CHEROKEE NATION in Convention assembled, in order to establish justice, ensure tranquility, promote our common welfare.” Article I: the Nation\'s boundaries “shall forever hereafter remain unalterably the same.” Section 2: the lands “are, and shall remain the common property of the Nation.”',
        caption: 'Written by delegates from the districts of the Cherokee Nation while Georgia was pressing to take Cherokee land. The Nation\'s newspaper printed it in English and Cherokee.',
        prompt: 'Which famous document does the opening sound like? Who might the writers have wanted to read it besides the Cherokee themselves? Which part of the story does this card show: fighting, building a state, or religious hope?' },
      { title: 'Wovoka\'s message',
        label: 'Religious message · Wovoka, Nevada, August 1891, written down by Arapaho delegate Casper Edson; James Mooney\'s standard-English version, 1896',
        sourceText: [
          '“You must not hurt anybody or do harm to anyone. You must not fight. Do right always.”',
          '“Do not tell the white people about this. Jesus is now upon the earth.”'
        ],
        alt: 'Text plate. Wovoka\'s message, August 1891, written down in broken English by the Arapaho delegate Casper Edson; these lines are from James Mooney\'s standard-English version, 1896: “You must not hurt anybody or do harm to anyone. You must not fight. Do right always.” And: “Do not tell the white people about this. Jesus is now upon the earth.”',
        caption: 'Mooney printed the letter as written, in broken English, and these lines come from his own translation of it. He says the message was meant for the Cheyenne and Arapaho, not for white readers.',
        prompt: 'What does the message tell believers to do, and not to do? The message was meant only for believers: does that make it more or less trustworthy as evidence of what Wovoka taught? Why?' },
      { title: 'Why the letter was handed over',
        label: 'Researcher\'s account · James Mooney, Bureau of Ethnology, The Ghost-Dance Religion (1896), page 780',
        sourceText: [
          'The delegates were “anxious to have the whites know that it was all good and contained nothing bad or hostile.”',
          'The letter was “not intended to be seen by a white man. The daughter of Black Short Nose had attempted to erase this clause ...”'
        ],
        alt: 'Text plate. James Mooney, The Ghost-Dance Religion (1896), page 780: the Cheyenne and Arapaho delegates were “anxious to have the whites know that it was all good and contained nothing bad or hostile.” The letter was “not intended to be seen by a white man. The daughter of Black Short Nose had attempted to erase this clause.”',
        caption: 'Mooney worked for the United States government. A Cheyenne delegate, Black Short Nose, gave him the letter after Wounded Knee, so that, in Mooney\'s words, “I might take it back to show to Washington.”',
        prompt: 'Who handed over the letter, to whom, and why? Someone tried to erase one line first: which line, and why might they have wanted it gone? How does this change what the Wovoka card can prove?' },
      { title: 'Counting the dead at Wounded Knee',
        label: 'Researcher\'s account · James Mooney, The Ghost-Dance Religion (1896), page 871',
        sourceText: [
          '“The Adjutant-General ... states that 128 Indians were killed and 33 wounded. Commissioner Morgan, in his official report, makes the number killed 146.” “Both these estimates are evidently too low.”',
          'Higher counts: “General Miles, in his final report, states that about 200 men, women, and children were killed.” General Colby gives “a total of about 220.” “Agent Royer telegraphed immediately after the fight that about 300 Indians had been killed.”',
          '“The whole number killed on the field, or who later died from wounds and exposure, was probably very nearly 300.”'
        ],
        alt: 'Text plate. James Mooney, The Ghost-Dance Religion (1896), page 871: “The Adjutant-General ... states that 128 Indians were killed and 33 wounded. Commissioner Morgan, in his official report, makes the number killed 146.” Mooney writes of these two official counts: “Both these estimates are evidently too low.” Then the higher counts: General Miles, about 200; General Colby, about 220; and “Agent Royer telegraphed immediately after the fight that about 300 Indians had been killed.” And: “The whole number killed on the field, or who later died from wounds and exposure, was probably very nearly 300.”',
        caption: 'Mooney compared the counts of December 1890: two official ones, then higher counts from two generals and from Royer, the U.S. government\'s agent at Pine Ridge.',
        prompt: 'Why might the Army\'s count be lower than the others? Mooney also worked for the government: what does it tell you that he called the two official counts too low? Why does the course say "about 250 to 300" instead of one number?' },
      { title: 'The first Indian National Congress',
        label: 'Resolutions · Indian National Congress, Bombay, December 1885 (printed 1909)',
        sourceText: [
          'Res. I: an inquiry into the Indian Administration by a Royal Commission, “the people of India being adequately represented thereon ...”',
          'Res. III: “the reform and expansion of the Supreme and existing Local Legislative Councils, by the admission of a considerable proportion of elected members ...”'
        ],
        alt: 'Text plate. Resolutions of the first Indian National Congress, Bombay, December 1885. Resolution I asks for an inquiry into the Indian Administration by a Royal Commission, “the people of India being adequately represented thereon.” Resolution III asks for “the reform and expansion of the Supreme and existing Local Legislative Councils, by the admission of a considerable proportion of elected members.”',
        caption: 'Seventy-two delegates from across British India met in Bombay. The resolutions were addressed to the British government.',
        prompt: 'What do the delegates ask for, and what do they not ask for? Who was the audience, and how might that shape the polite wording? How is this answer to empire different from a rebellion like 1857?' }
    ]
  },
  // Rebuilt in the 2026-12-13 build: the old pool's two text plates were the
  // author's summaries in the quoted-source plate, and the photograph was
  // captioned as if it showed the period. Every quotation below is checked
  // against the original text (docs/TOPIC-6-4-CLAIM-LEDGER.md).
  '6.4': {
    prompt: 'Make a claim about how the environment shaped what places sold to the industrial world between 1750 and 1900. Use at least two cards. For each card, name what the land gave and who wanted it. Then explain how one writer\'s point of view or purpose shapes what the card can show.',
    cards: [
      { title: 'President Fillmore on Peruvian guano',
        label: 'Speech · First Annual Message of President Millard Fillmore to Congress, 2 December 1850',
        sourceText: [
          '“Peruvian guano has become so desirable an article to the agricultural interest of the United States that it is the duty of the Government to employ all the means properly in its power for the purpose of causing that article to be imported into the country at a reasonable price.”',
          '“Nothing will be omitted on my part toward accomplishing this desirable end.”'
        ],
        alt: 'Text plate. President Millard Fillmore, First Annual Message to Congress, 2 December 1850: “Peruvian guano has become so desirable an article to the agricultural interest of the United States that it is the duty of the Government to employ all the means properly in its power for the purpose of causing that article to be imported into the country at a reasonable price.” And: “Nothing will be omitted on my part toward accomplishing this desirable end.”',
        caption: 'The president\'s yearly message to Congress. Guano is dried seabird droppings, dug on islands off Peru\'s rainless coast and sold as fertilizer. Peru\'s government controlled its sale.',
        prompt: 'Who does Fillmore say wants guano (the "agricultural interest" means farmers)? What does he want the government to do about it? What does this card show about how far away the demand for an export could come from?' },
      { title: 'Mary Kingsley on palm oil and wild rubber',
        label: 'Book · Mary Kingsley, Travels in West Africa (abridged edition, 1897), chapter “Trade and Labour in West Africa”',
        sourceText: [
          '“Take rubber, for example, one of the main exports. Owing to the wasteful methods employed in its collection it gets stamped out of districts. ... owing to his cutting down the vine, he clears it off, and every year he has to go further and further afield for a load.”',
          '“The Oil Rivers, which send out the greatest quantity of trade on the West Coast possessions, subsist entirely on palm oil for it. Were anything to happen to the oil palms in the way of blight, or were a cheap substitute to be found for palm oil at home, the population of the Oil Rivers, even at its present density, would starve.”'
        ],
        alt: 'Text plate. Mary Kingsley, Travels in West Africa, abridged edition, 1897, chapter Trade and Labour in West Africa: “Take rubber, for example, one of the main exports. Owing to the wasteful methods employed in its collection it gets stamped out of districts. ... owing to his cutting down the vine, he clears it off, and every year he has to go further and further afield for a load.” And: “The Oil Rivers, which send out the greatest quantity of trade on the West Coast possessions, subsist entirely on palm oil for it. Were anything to happen to the oil palms in the way of blight, or were a cheap substitute to be found for palm oil at home, the population of the Oil Rivers, even at its present density, would starve.”',
        caption: 'A British traveler who went to West Africa on two trips, in 1893 to 1894 and in 1894 to 1895, and traded along the way. The Oil Rivers are the rivers of the Niger Delta. She wrote for readers in Britain, and this chapter drew criticism from missionary societies.',
        prompt: 'What does Kingsley say happens to wild rubber when it is collected? What does she say would happen to the Oil Rivers without palm oil? Kingsley argued for traders. How might that shape what she chose to stress?' },
      { title: 'Congo rubber in the 1911 Britannica',
        label: 'Encyclopedia · “Congo Free State,” Encyclopaedia Britannica, 11th edition (1910 to 1911)',
        sourceText: [
          '“The principal industry is the collection of caoutchouc ... from the rubber vines, which exist in seemingly inexhaustible quantities. The value of the rubber exported, which in 1886 was only £6000, had risen in 1900 to £1,158,000.”',
          '“... in 1891 ... a secret decree was issued (Sept. 21) reserving to the state the monopoly of ivory and rubber in the ‘vacant lands’ ...”'
        ],
        alt: 'Text plate. “Congo Free State,” Encyclopaedia Britannica, 11th edition, 1910 to 1911: “The principal industry is the collection of caoutchouc ... from the rubber vines, which exist in seemingly inexhaustible quantities. The value of the rubber exported, which in 1886 was only £6000, had risen in 1900 to £1,158,000.” And: “in 1891 ... a secret decree was issued (Sept. 21) reserving to the state the monopoly of ivory and rubber in the ‘vacant lands’ ...”',
        caption: 'Caoutchouc (say “COW-chook”) is raw rubber. The Congo Free State was ruled by King Leopold II of Belgium as his own state until 1908. A monopoly means only the state could take and sell the rubber.',
        prompt: 'By about how many times did the value of Congo rubber exports grow between 1886 and 1900? Where did the rubber come from? The writer calls the vines “seemingly inexhaustible”: what did the supply look like to him, and what does Kingsley\'s card say happens to wild rubber vines?' },
      Object.assign(localMap('topic-6-4.svg', 'Six export economies, 1750 to 1900',
        'BeHistorical reference map. Shaded regions mark five of this topic\'s export economies, labeled with what each sold, and a dot marks the diamonds at Kimberley; the key says what each place\'s land gave. Places are approximate.',
        'Which of these exports were grown, which were taken from what was already there, and which were food for cities? The arrows show only two exports going to Britain: who else wanted these goods?'),
        { alt: 'BeHistorical reference map of the world, 1750 to 1900. Shaded regions are labeled with what each sold: COTTON in Egypt, PALM OIL in West Africa, RUBBER in the Amazon and in the Congo basin, GUANO on the coast of Peru and Chile, and MEAT in Argentina and Uruguay. Dots mark Kimberley (diamonds), the Chincha Islands (guano) and Fray Bentos (meat extract). Two numbered arrows run to Britain: 1, meat from Argentina and Uruguay, and 2, palm oil from West Africa.' })
    ]
  },
  // Rebuilt in the 2026-12-13 build from documents in their own words (claim
  // ledger): the old cards were author's summaries in the quoted-source plate,
  // and the photograph was titled "grain silos" when it shows Dock 1's
  // warehouses and cranes.
  '6.5': {
    prompt: 'Make a claim about who set the terms of trade in places that industrial countries and their companies did not rule. Use at least two cards from different places. For each card, name the push (what the industrial country or its businesses wanted) and the tool (how they got it). Then explain how one card\'s point of view shapes what it can show.',
    cards: [
      { title: 'The Treaty of Nanjing',
        label: 'Treaty · Britain and China, signed 29 August 1842, Articles 2 and 10 (the treaty\'s English text)',
        sourceText: [
          '“His Majesty the Emperor of China agrees, that British Subjects, with their families and establishments, shall be allowed to reside, for the purpose of carrying on their mercantile pursuits, without molestation or restraint, at the cities and towns of Canton, Amoy, Foochowfoo, Ningpo, and Shanghai ...”',
          '“His Majesty the Emperor of China agrees to establish at all the Ports which are ... to be thrown open for the resort of British Merchants, a fair and regular Tariff of Export and Import Customs and other Dues ...”'
        ],
        alt: 'Text plate. Treaty of Nanjing, 29 August 1842, Article 2: “His Majesty the Emperor of China agrees, that British Subjects, with their families and establishments, shall be allowed to reside, for the purpose of carrying on their mercantile pursuits, without molestation or restraint, at the cities and towns of Canton, Amoy, Foochowfoo, Ningpo, and Shanghai.” Article 10: “His Majesty the Emperor of China agrees to establish at all the Ports which are ... to be thrown open for the resort of British Merchants, a fair and regular Tariff of Export and Import Customs and other Dues.”',
        caption: 'Signed aboard a British warship at Nanjing after China lost the first Opium War. "Mercantile pursuits" means trading; a tariff is a tax on goods coming in or going out.',
        prompt: 'What does China agree to in these two articles? Who gains from each? China signed this after losing a war. Does "agrees" mean China wanted this? Who decided what was "fair"?' },
      { title: 'The opium trade in the 1911 Britannica',
        label: 'Encyclopedia · “Opium,” Encyclopaedia Britannica, 11th edition (1910 to 1911)',
        sourceText: [
          '“... in 1776 the annual export reached 1000 chests, and 5054 chests in 1790. Although the importation was forbidden by the Chinese imperial authorities in 1796 ... the trade continued and had increased during 1820–1830 to 16,877 chests per annum.”',
          '“... 20,201 chests of opium ... valued at £2,000,000, were destroyed by the Chinese commissioner Lin ... The importation of opium continued and was legalized in 1858.”'
        ],
        alt: 'Text plate. “Opium,” Encyclopaedia Britannica, 11th edition, 1910 to 1911: “In 1776 the annual export reached 1000 chests, and 5054 chests in 1790. Although the importation was forbidden by the Chinese imperial authorities in 1796 ... the trade continued and had increased during 1820-1830 to 16,877 chests per annum.” And: “20,201 chests of opium ... valued at £2,000,000, were destroyed by the Chinese commissioner Lin ... The importation of opium continued and was legalized in 1858.”',
        caption: 'A British encyclopedia, written about seventy years after the first Opium War. "The annual export" means opium sent each year from Company-ruled India to China; "per annum" means each year. Commissioner Lin is Lin Zexu. Old counts differ: modern historians put the 1790 figure at about 4,000 chests.',
        prompt: 'How did the opium trade change between 1776 and the 1820s? What did China\'s government do about it in 1796, and did it work? What happened to the opium trade after the first war, by 1858?' },
      { title: 'The Buenos Aires docks in the 1911 Britannica',
        label: 'Encyclopedia · “Buenos Aires (city),” Encyclopaedia Britannica, 11th edition (1910 to 1911)',
        sourceText: [
          '“Previously to the construction of the new port, ocean-going vessels of over 15 ft. draught were compelled to anchor in the outer roads some 12 m. from the city ...”',
          '“... in 1887 work was begun on plans executed by Sir John Hawkshaw for a series of four docks and two basins in front of the city ... The total cost of the new port works up to 1908 was about £8,000,000 sterling ($40,000,000 gold).”'
        ],
        alt: 'Text plate. “Buenos Aires (city),” Encyclopaedia Britannica, 11th edition, 1910 to 1911: “Previously to the construction of the new port, ocean-going vessels of over 15 ft. draught were compelled to anchor in the outer roads some 12 m. from the city.” And: “In 1887 work was begun on plans executed by Sir John Hawkshaw for a series of four docks and two basins in front of the city. The total cost of the new port works up to 1908 was about £8,000,000 sterling ($40,000,000 gold).”',
        caption: 'A British encyclopedia. "15 ft. draught" means ships that sat more than 15 feet deep in the water; "12 m." is twelve miles; "£8,000,000 sterling" is eight million British pounds, and "$40,000,000 gold" is the same cost in Argentine gold pesos. Sir John Hawkshaw was a British engineer.',
        prompt: 'What problem did big ships have at Buenos Aires before the new port? Who drew the plans for the docks, and where was he from? The article does not say who paid for the port: what other evidence would you need to find out?' },
      { title: 'The Nemesis in Anson\'s Bay, 1841',
        label: 'Print · by Edward Duncan, published in London, 30 May 1843 · National Maritime Museum, Greenwich',
        url: COMMONS("The_Hon._E.I._Co._Iron_Steam_Ship_Nemesis,_..._with_boats_of_Sulphur,_Calliope,_Larne_and_Starling,_destroying_the_Chinese_War_Junks,_in_Anson's_Bay,_Jany_7th_1841_PAH8893.jpg"),
        sourceUrl: COMMONS_PAGE("The_Hon._E.I._Co._Iron_Steam_Ship_Nemesis,_..._with_boats_of_Sulphur,_Calliope,_Larne_and_Starling,_destroying_the_Chinese_War_Junks,_in_Anson's_Bay,_Jany_7th_1841_PAH8893.jpg"),
        alt: 'A print of a battle at sea. Wooden Chinese war junks fill the scene; one in the center blows apart in flames, and small boats full of sailors row among them. Off to the right lies a dark steamship with a smoking funnel.',
        caption: 'Its title calls it the East India Company\'s iron steamship Nemesis, with boats from four British warships, destroying Chinese war junks on 7 January 1841, in the first Opium War. The print was dedicated to the Company\'s chairman and directors.',
        prompt: 'What does the artist show the Nemesis doing? Who owned the ship, and who was the print dedicated to? How might that shape the way the battle is shown?' },
      { title: 'Dock 1 of the Madero port, Buenos Aires',
        label: 'Photograph · about 1900, photographer unknown',
        url: COMMONS('Puerto_madero_silos_1900.jpg'),
        sourceUrl: COMMONS_PAGE('Puerto_madero_silos_1900.jpg'),
        alt: 'An old photograph of a dock. A long row of brick warehouses runs along the quay, with hydraulic cranes in front of them and horse-drawn carts below; a painted sign on one building reads DIQUE-1 SECCION-4.',
        caption: 'Brick warehouses and hydraulic cranes along Dock 1 of the docks built from 1887 to 1897 (the sign reads "DIQUE-1 SECCION-4", Dock 1, Section 4).',
        prompt: 'What was this dock built to do? Look at the cranes, the warehouses and the carts. What can this photograph not tell you about who paid for the dock or who earned the most from it?' },
      Object.assign(localMap('topic-6-5.svg', 'Who set the terms? 1750 to 1900',
        'BeHistorical reference map. Shaded regions mark China, Argentina, Egypt, India and the Niger Delta; the key says what happened in each. Four numbered arrows show opium, British money, cotton and palm oil. Places are approximate.',
        'Use the key: which of these places kept their own governments, which were ruled by Britain, and which came under British protection or occupation? Follow the arrows: where did the money come from, and where did the goods go?'),
        { alt: 'BeHistorical reference map of the world, 1750 to 1900. Shaded regions are labeled CHINA, ARGENTINA, EGYPT, INDIA and NIGER DELTA. Dots mark Calcutta, Canton and Hong Kong (one dot, labeled with both), Buenos Aires and Opobo. Four numbered arrows: 1, opium from India to China; 2, British money from Britain to Argentina; 3, cotton from Egypt to Britain; 4, palm oil from the Niger Delta to Britain.' })
    ]
  },
  // Rebuilt in the 2026-12-14 build from documents and objects in their own
  // words (claim ledger): two old cards were author's summaries in the quoted-
  // source plate, and "Technology lowers the cost of conquest" was 6.2's
  // material, not migration.
  '6.6': {
    prompt: 'Make a claim about why people migrated between 1750 and 1900, and who decided whether they went. Use at least two cards. For each card, say what it shows about a push, a pull, or who decided. Then explain one thing a card cannot tell you about the people in it.',
    cards: [
      { title: 'An indenture agreement: the way home',
        label: 'Agreement · Form of Agreement for Intending Emigrants to Fiji, in force in Madras in 1912, clauses 9 and 10',
        sourceText: [
          '“9. Conditions as to return passage. - Emigrants may return to India at their own expense after completing five years\' industrial residence in the Colony.”',
          '“10. After ten years\' continuous residence every emigrant who was above the age of twelve years on introduction into the Colony and who during that period has completed an industrial residence of five years, shall be entitled to a free return passage if he claims it within two years after the completion of the ten years\' continuous residence ...”'
        ],
        alt: 'Text plate. Form of Agreement for Intending Emigrants, in force in Madras in 1912, clause 9: “Conditions as to return passage. Emigrants may return to India at their own expense after completing five years\' industrial residence in the Colony.” Clause 10: “After ten years\' continuous residence every emigrant who was above the age of twelve years on introduction into the Colony and who during that period has completed an industrial residence of five years, shall be entitled to a free return passage if he claims it within two years after the completion of the ten years\' continuous residence.”',
        caption: 'The terms a recruiter in India offered to people who might sign up to work in Fiji, printed in K. L. Gillion\'s history of Indians in Fiji (1958). "Industrial residence" means time worked under the contract; "the Colony" is Fiji.',
        prompt: 'When could a worker go home for free, and when only by paying the fare? How many years would a worker have to stay to get a free passage? Does this agreement tell you how many workers actually went home?' },
      { title: 'Register of the Fatel Razack, 1845',
        label: 'Ship\'s register · the Fatel Razack, Trinidad, May 1845',
        url: COMMONS('Futtle_Rozack.jpg'),
        sourceUrl: COMMONS_PAGE('Futtle_Rozack.jpg'),
        alt: 'A handwritten page from a register, headed with the ship\'s name and dated May 1845. Columns list a number, a name, a father\'s name, sex, age and remarks for each person.',
        caption: 'A page from the register of the Indian indentured workers who arrived in Trinidad on the Fatel Razack in May 1845, the first ship to bring them there. The page lists each person in columns: a number, a name, a father\'s name, sex, age and remarks. This copy is too small to read the names.',
        prompt: 'The caption lists what the clerk wrote down about each person. Why would the colony keep a record like this? What would you want to know about these people that the register does not tell you?' },
      { title: 'Indian workers in Trinidad',
        label: 'Photograph · by Félix Morin, Trinidad, late 1800s',
        url: COMMONS('Felix_Morin_-_Coolies,Trinidad_3099109878.jpg'),
        sourceUrl: COMMONS_PAGE('Felix_Morin_-_Coolies,Trinidad_3099109878.jpg'),
        alt: 'An old black-and-white photograph of about forty men, women and children, some standing and some sitting on the ground, in front of a rock face and trees. Many of the men wear turbans; many of the women wear long cloths over their heads.',
        caption: 'Photograph by Félix Morin, a photographer working in Trinidad in the late 1800s. He titled it with "coolies", the word Europeans then used for Asian contract workers; it is an insult today.',
        prompt: 'Who is in this photograph: men only, or families? What does that suggest about whether these workers planned to stay? The photographer chose where they stood and what to call them: what can a posed photograph not tell you about their lives?' },
      { title: 'The census of Ireland, 1841 and 1851',
        label: 'Census · official population of Ireland, 1841 and 1851',
        sourceText: [
          'Population of Ireland, census of 1841: 8,175,124',
          'Population of Ireland, census of 1851: 6,552,385'
        ],
        alt: 'Text plate. Population of Ireland, census of 1841: 8,175,124. Population of Ireland, census of 1851: 6,552,385.',
        caption: 'Ireland\'s official census counted everyone in the country every ten years. The potato blight struck in 1845 and came back year after year until about 1852.',
        prompt: 'How many fewer people lived in Ireland in 1851 than in 1841? The census counts people; it does not say why they are gone. What two things happened to the missing people, and what other evidence would you need to know how many of each?' },
      Object.assign(localMap('topic-6-6.svg', 'Who moved, and who decided? 1750 to 1900',
        'BeHistorical reference map. Ten numbered arrows join the places people left to the places they went; the color says who decided. Arrows are not routes, and places are approximate.',
        'Use the colors: which migrations did people choose, which were by contract, and which were forced? Find one arrow whose migrants often came home.'),
        { alt: 'BeHistorical reference map of the world. Ten numbered arrows: 1, Irish to the United States; 2, Italians to Argentina; 3, Lebanese to the Americas (all blue: chose); 4, convicts from Britain to Australia (slate: sentenced); 5, Japanese to Hawaii; 6, Indians to Mauritius; 7, Indians to the Caribbean; 8, Chinese to Cuba; 9, Chinese to Peru (all bronze: a contract); 10, enslaved Africans to Brazil (plum). Dots mark New York, Buenos Aires, Hawaii, Peru, Mauritius, Macao, Calcutta and Sydney.' })
    ]
  },
  // Rebuilt in the 2026-12-15 build from documents and objects in their own
  // words (claim ledger): the old cards were author's summaries in the quoted-
  // source plate ("Migration became explicitly regulated by national origin"),
  // one was labeled a reconstruction, and the Harper's caption described an
  // article no one had checked.
  '6.7': {
    prompt: 'Make a claim about how migration affected society between 1750 and 1900, at one or both ends of the journey. Use at least two cards. For each card, say what it shows about an enclave, about prejudice, or about a law. Then explain one thing a card cannot tell you about the people in it.',
    cards: [
      { title: 'The Chinese Exclusion Act, first page',
        label: 'Law · Act of Congress, approved 6 May 1882 · National Archives',
        url: COMMONS('Chineseexclusionact.JPG'),
        sourceUrl: COMMONS_PAGE('Chineseexclusionact.JPG'),
        alt: 'A handwritten page under a printed heading, "Congress of the United States, At the First Session". The title reads "An Act To execute certain treaty stipulations relating to Chinese." The text begins "Whereas, In the opinion of the Government of the United States the coming of Chinese laborers to this country endangers the good order of certain localities within the territory thereof" and goes on to sections 1, 2 and the start of 3.',
        caption: 'The first page of the act as Congress passed it, kept by the National Archives. Its first section stops Chinese laborers from coming for ten years. Section 2 fines a ship\'s captain who brings one. Section 3 lets laborers who were already in the country stay.',
        prompt: 'Read the first lines after "Whereas". What reason does the law give for stopping Chinese laborers? What does it say is in danger? What does the law not say about who the laborers were or why they came?' },
      { title: 'A sop to Cerberus, Puck, 1882',
        label: 'Cartoon · by Bernhard Gillam, cover of Puck, New York, 17 May 1882',
        url: COMMONS('A_sop_to_Cerberus_-_Gillam_-_Chester_A._Arthur.jpg'),
        sourceUrl: COMMONS_PAGE('A_sop_to_Cerberus_-_Gillam_-_Chester_A._Arthur.jpg'),
        alt: 'A color magazine cover. President Chester Arthur, dressed in a Greek robe, holds out a flat cake labeled "Bill excluding Chinese for 10 years" to a three-headed dog labeled "Western Vote". The heads wear collars labeled "Irish", "Demagogue" and "Hoodlum". A basket behind him is labeled "Sops for everybody", and the Capitol glows in the distance under the date 1884.',
        caption: 'Puck was a humor magazine in New York. Eleven days after President Arthur signed the Exclusion Act, its cover showed him feeding the act to Cerberus, the three-headed dog of Greek myth, as a "sop" (a bribe to keep it quiet) to win western votes in the election of 1884.',
        prompt: 'What is the cartoonist saying about why the law passed? Look at the three heads: which group of immigrants does the cartoonist also mock? What does that tell you about prejudice in 1882, and about the magazine itself?' },
      { title: 'Hosay in Trinidad, late 1800s',
        label: 'Photograph · Trinidad, late 1800s; photographer and holder unknown',
        url: COMMONS('Muharram_in_Trinidad_and_Tobago_photographed_in_1885.jpg'),
        sourceUrl: COMMONS_PAGE('Muharram_in_Trinidad_and_Tobago_photographed_in_1885.jpg'),
        alt: 'An old black-and-white photograph. Three tall, many-storied tower models, richly decorated, stand on wheeled carts in front of a field of sugar cane, with low wooded hills behind. A large crowd of men, many in turbans and some in brimmed hats, stands around them.',
        caption: 'The Muharram procession, which Indians in Trinidad called Hosay. The tall towers are models of the tomb of Husayn, the grandson of the Prophet Muhammad. A copy shared online dates it to March 1885, but it names no photographer or archive, and the procession is held in the month of Muharram, which fell in October that year, so its date is uncertain.',
        prompt: 'What does this photograph show Indian workers carried with them to Trinidad? Look at the crowd: who has come to watch? The photograph cannot tell you what the people in it believed or felt: what other evidence would you need?' },
      { title: 'A Holiday in Chinatown, 1880',
        label: 'Wood engraving · by Paul Frenzeny, Harper\'s Weekly, New York, 20 March 1880',
        url: COMMONS('A_Holiday_in_Chinatown,_San_Francisco_(P._Frenzeny,_Harper\'s,_1880-03-20).jpg'),
        sourceUrl: COMMONS_PAGE('A_Holiday_in_Chinatown,_San_Francisco_(P._Frenzeny,_Harper\'s,_1880-03-20).jpg'),
        alt: 'A black-and-white engraving of a narrow street between wooden buildings with balconies. Chinese men on the balconies and on a rooftop platform hold long strings of firecrackers out over the street on poles, and the firecrackers burst in the air. Round lanterns hang from the balconies, women look out from one, and Chinese men and white visitors in hats crowd the street below.',
        caption: 'An engraving printed in Harper\'s Weekly, a national magazine published in New York, two years before the Exclusion Act. The artist shows a holiday in San Francisco\'s Chinatown.',
        prompt: 'What does the engraving show about the culture Chinese migrants carried to San Francisco? Find the white visitors in the crowd: who was this picture made for? How might a picture made for readers in New York differ from one made by someone who lived on this street?' },
      { title: 'A House committee on the Chinese, 1892',
        label: 'Government report · U.S. House, Select Committee on Immigration, 1892',
        sourceText: [
          '“They, as a rule, have no families here; all are men, save a few women, usually prostitutes.”',
          '“They never assimilate with our people ...”'
        ],
        alt: 'Text plate. U.S. House, Select Committee on Immigration, 1892, on the Chinese: “They, as a rule, have no families here; all are men, save a few women, usually prostitutes.” And: “They never assimilate with our people.”',
        caption: 'From a report of a committee of the House of Representatives in 1892, the year Congress renewed the Exclusion Act. "Assimilate" means become part of a society, and "save" here means except.',
        prompt: 'What reasons does the committee give for keeping the Chinese out? The Page Act (1875) and the Exclusion Act (1882) had kept most Chinese women from coming. How does that change the way you read the first sentence?' },
      Object.assign(localMap('topic-6-7.svg', 'Enclaves and walls of law, 1845 to 1901',
        'BeHistorical reference map. Seven numbered blue arrows join a home society to an enclave; grey areas passed laws against Asian migrants, labeled with their years. Arrows are not routes, and places are approximate.',
        'Pick one arrow: what did the migrants build at its end, and who did they leave behind at its start? Then read the grey areas: which wall of law came first, and which came last?'),
        { alt: 'BeHistorical reference map of the world. Seven numbered blue arrows: 1, Chinese to San Francisco; 2, Chinese to Singapore; 3, Indians to Trinidad, from 1845; 4, Indians to Natal, from 1860; 5, Irish to Boston and New York; 6, Italians to New York; 7, Italians to Buenos Aires. Dots mark Taishan and Sicily, labeled "wives stayed". Grey areas: the United States, 1875 and 1882; Canada, 1885; Natal, 1897; Australia (the colony of Victoria, 1855; the new nation, 1901).' })
    ]
  },

  // Rebuilt in the 2026-12-15 build from the 6.8 story: the old pool ranked
  // the causes of imperialism (6.2's job) and two of its plates were the
  // author's summaries. 6.8 weighs effects, so every card below is a verified
  // object from Topics 6.2 to 6.6, its label, alt and caption copied from that
  // topic's pool, with a new prompt that asks which effect it shows and which
  // yardstick it measures (docs/TOPIC-6-8-CLAIM-LEDGER.md).
  '6.8': {
    prompt: 'Make a claim about which effect of imperialism mattered most between 1750 and 1900. Use at least two cards that show different effects. For each card, name the effect it shows, one precise detail, and the yardstick it helps you measure (how many people, how long, how deep). Then name one thing your cards cannot tell you.',
    cards: [
      picture('Kongokonferenz.jpg', 'The Berlin Conference, 1884',
        'A wood engraving of the Berlin Conference after a drawing by the German artist Adalbert von Roessler, published in the magazine Über Land und Meer in 1884 or 1885. The delegates\' names are printed under the picture.',
        'Which effect of imperialism does this picture show being decided? Look at who sits at the table and what hangs on the wall: who is missing? Which yardstick does this card help you measure, how many, how long or how deep, and what can a picture of a meeting not tell you?'),
      { title: 'A new ruler for India',
        label: 'Proclamation · Queen Victoria, read across India, 1 November 1858',
        sourceText: [
          '“We have resolved ... to take upon Ourselves the Government of the territories in India, heretofore administered ... by the Honourable East India Company ...”',
          'To the Native Princes: “... all treaties and engagements made with them by or under the authority of the ... Company are by Us accepted, and will be scrupulously maintained ...”'
        ],
        alt: 'Text plate. Queen Victoria\'s proclamation, 1 November 1858: “We have resolved ... to take upon Ourselves the Government of the territories in India, heretofore administered ... by the Honourable East India Company.” And, to the Native Princes of India: “all treaties and engagements made with them by or under the authority of the ... Company are by Us accepted, and will be scrupulously maintained.”',
        caption: 'Issued in the Queen\'s name after Parliament ended the East India Company\'s rule in India in 1858.',
        prompt: 'Which effect does this document show: new rulers, the world economy, pushback, or people on the move? It came in 1858, while the rising that began in 1857 was still being put down: how could a rising that failed still cause this? Measure it with one yardstick: how many people did the change reach, how long did it last, or how deep did it go?' },
      { title: 'Congo rubber in the 1911 Britannica',
        label: 'Encyclopedia · “Congo Free State,” Encyclopaedia Britannica, 11th edition (1910 to 1911)',
        sourceText: [
          '“The principal industry is the collection of caoutchouc ... from the rubber vines, which exist in seemingly inexhaustible quantities. The value of the rubber exported, which in 1886 was only £6000, had risen in 1900 to £1,158,000.”',
          '“... in 1891 ... a secret decree was issued (Sept. 21) reserving to the state the monopoly of ivory and rubber in the ‘vacant lands’ ...”'
        ],
        alt: 'Text plate. “Congo Free State,” Encyclopaedia Britannica, 11th edition, 1910 to 1911: “The principal industry is the collection of caoutchouc ... from the rubber vines, which exist in seemingly inexhaustible quantities. The value of the rubber exported, which in 1886 was only £6000, had risen in 1900 to £1,158,000.” And: “in 1891 ... a secret decree was issued (Sept. 21) reserving to the state the monopoly of ivory and rubber in the ‘vacant lands’ ...”',
        caption: 'Caoutchouc (say “COW-chook”) is raw rubber. The Congo Free State was ruled by King Leopold II of Belgium as his own state until 1908. A monopoly means only the state could take and sell the rubber.',
        prompt: 'By about how many times did the value of Congo rubber exports grow between 1886 and 1900? Which two effects of imperialism does this card show at once? The encyclopedia gives a value in pounds: what does that number measure, and what does it leave out about the people who gathered the rubber?' },
      { title: 'Dock 1 of the Madero port, Buenos Aires',
        label: 'Photograph · about 1900, photographer unknown',
        url: COMMONS('Puerto_madero_silos_1900.jpg'),
        sourceUrl: COMMONS_PAGE('Puerto_madero_silos_1900.jpg'),
        alt: 'An old photograph of a dock. A long row of brick warehouses runs along the quay, with hydraulic cranes in front of them and horse-drawn carts below; a painted sign on one building reads DIQUE-1 SECCION-4.',
        caption: 'Brick warehouses and hydraulic cranes along Dock 1 of the docks built from 1887 to 1897 (the sign reads "DIQUE-1 SECCION-4", Dock 1, Section 4).',
        prompt: 'Argentina had been independent since 1816. Which effect of imperialism does this dock show reaching it anyway? Look at the cranes, the warehouses and the carts: what were they built to move? Which yardstick does this card help you measure, and what can a photograph not tell you about who earned the most from the dock?' },
      { title: 'The first Indian National Congress',
        label: 'Resolutions · Indian National Congress, Bombay, December 1885 (printed 1909)',
        sourceText: [
          'Res. I: an inquiry into the Indian Administration by a Royal Commission, “the people of India being adequately represented thereon ...”',
          'Res. III: “the reform and expansion of the Supreme and existing Local Legislative Councils, by the admission of a considerable proportion of elected members ...”'
        ],
        alt: 'Text plate. Resolutions of the first Indian National Congress, Bombay, December 1885. Resolution I asks for an inquiry into the Indian Administration by a Royal Commission, “the people of India being adequately represented thereon.” Resolution III asks for “the reform and expansion of the Supreme and existing Local Legislative Councils, by the admission of a considerable proportion of elected members.”',
        caption: 'Seventy-two delegates from across British India met in Bombay. The resolutions were addressed to the British government.',
        prompt: 'Which effect does this document show? What do the delegates ask for, and what do they not ask for? Measure this effect by how long: the Congress first met in 1885, and in the next century it led India\'s movement for independence. Does that make this card stronger evidence than its polite wording suggests?' },
      { title: 'Indian workers in Trinidad',
        label: 'Photograph · by Félix Morin, Trinidad, late 1800s',
        url: COMMONS('Felix_Morin_-_Coolies,Trinidad_3099109878.jpg'),
        sourceUrl: COMMONS_PAGE('Felix_Morin_-_Coolies,Trinidad_3099109878.jpg'),
        alt: 'An old black-and-white photograph of about forty men, women and children, some standing and some sitting on the ground, in front of a rock face and trees. Many of the men wear turbans; many of the women wear long cloths over their heads.',
        caption: 'Photograph by Félix Morin, a photographer working in Trinidad in the late 1800s. He titled it with "coolies", the word Europeans then used for Asian contract workers; it is an insult today.',
        prompt: 'Which effect of imperialism does this photograph show? Who is in it: men only, or families? Which yardstick does one photograph of one group help you measure, and which yardstick can it not measure at all?' }
    ]
  }
};

const DEEP_READINGS = {
  // 6.2's to 6.8's deep-reading cards are in their hand-owned lesson data
  // (since the builds of 2026-12-08 to 2026-12-15).
};

const topics = [
  {
    id: '6.2', slug: 'state-expansion', title: 'State Expansion', theme: 'Governance',
    lo: 'Compare processes by which state power shifted in various parts of the world from 1750 to 1900.',
    kc: [
      ['KC-5.2.I.A', 'States strengthened existing colonies and established direct control over territories previously held by non-state entities.'],
      ['KC-5.2.I.B', 'European states, the United States, and Japan acquired territories in Asia and the Pacific while older Spanish and Portuguese influence declined.'],
      ['KC-5.2.I.C', 'European states used warfare and diplomacy to establish empires in Africa.'],
      ['KC-5.2.I.D', 'Europeans established settler colonies in some parts of their empires.'],
      ['KC-5.2.II.B', 'The United States, Russia, and Japan expanded into neighboring territories.']
    ],
    // Since the 2026-12-08 build the 6.2 lesson data is hand-owned, as 6.1's is
    // (assets/data/lesson-6-2-state-expansion.js): this script no longer writes
    // it, and still writes 6.2's renderer config, reading, shell and room.
    handOwned: true,
    presentation: {
      title: 'Class Slides: Five Roads to Empire',
      desc: 'Five ways states took and held land between 1750 and 1900 (taking over from a company or a king, new powers in Asia and the Pacific, war and diplomacy in Africa, settler colonies, and growing next door), compared with three questions.',
      url: 'presentation-topic-6-2-student.html'
    },
    scenario: {
      file: 'the-congo-annexation-vote.html', title: 'The Congo Annexation Vote', date: 'Brussels, August 1908 (just after this unit\'s 1750 to 1900 period)',
      dilemma: 'Since 1885 the Congo Free State has belonged to King Leopold II himself, not to Belgium. Reports of forced labor and killing to collect rubber have shamed the country. In August 1908 the Belgian Chamber of Representatives votes on a treaty to take the Congo from the king and make it a Belgian colony. You are a member of the Chamber, and you must decide how to vote. Nobody from the Congo sits in the Chamber.',
      roles: ['A Catholic member from the governing party, who wants Belgium to take control so the abuses can be stopped', 'A Socialist member who distrusts the king and doubts that a Belgian colony will treat Congolese people better', 'A Liberal member from a port city whose merchants trade with the Congo', 'A member from a farming district whose voters fear the cost of running a colony'],
      choices: ['Vote for the treaty: only the Belgian government, answering to parliament, can end the king\'s abuses', 'Vote against the treaty: Belgium should not take on a colony at all', 'Vote for the treaty only if the colony\'s law forbids forced labor and lets parliament inspect it', 'Abstain, and say the Chamber cannot decide without hearing from the Congo'],
      evidence: ['In 1884 and 1885, before and during the Berlin Conference, the United States and the European powers signed agreements accepting Leopold\'s claim to the Congo. From 1885 it was his own state, not a Belgian colony.', 'Leopold\'s agents forced people to collect wild rubber, using beatings, hostage-taking and killing.', 'In 1904 a British consul, Roger Casement, reported on the abuses, and missionaries sent reports and photographs to Europe.', 'A commission Leopold himself appointed confirmed many of the abuses in 1905.', 'Under the treaty, Belgium would pay money to settle Leopold\'s interests in the Congo.', 'Leopold\'s Congo Free State answered to no parliament. A Belgian colony would answer to the Belgian parliament.'],
      reflection: 'Step out of your role. Which road to empire from Topic 6.2 did the Congo travel in 1908, and how was it different from the road it traveled in 1885? Then explain one thing that changing the ruler could not change by itself.'
    }
  },
  {
    id: '6.3', slug: 'indigenous-responses-to-state-expansion', title: 'Indigenous Responses to State Expansion', theme: 'Governance',
    // The learning objective and Key Concepts in the CED's own words
    // (scripts/lib/ced-source/unit-6.js, page 118); the 2026-12-12 build
    // replaced the paraphrases that stood here.
    lo: 'Explain how and why internal and external factors have influenced the process of state building from 1750 to 1900.',
    kc: [
      ['KC-5.3.III.D', 'Increasing questions about political authority and growing nationalism contributed to anticolonial movements.'],
      ['KC-5.2.II.C', 'Anti-imperial resistance took various forms, including direct resistance within empires and the creation of new states on the peripheries.'],
      ['KC-5.3.III.E', 'Increasing discontent with imperial rule led to rebellions, some of which were influenced by religious ideas.']
    ],
    // Since the 2026-12-12 build the 6.3 lesson data is hand-owned, as 6.2's is
    // (assets/data/lesson-6-3-indigenous-responses-to-state-expansion.js): this
    // script no longer writes it, and still writes 6.3's renderer config,
    // reading, shell and room.
    handOwned: true,
    presentation: {
      title: 'Class Slides: Pushed from Outside, Shaped from Inside',
      desc: 'How people answered expanding empires between 1750 and 1900 (fighting inside an empire, fighting a conquest, building new states, following religious hope, and asking who had the right to rule), explained with three questions: what pushed from outside, what people had inside, and what it built or broke.',
      url: 'presentation-topic-6-3-student.html'
    },
    // Rebuilt in the 2026-12-12 build from documented facts only (claim
    // ledger): the old evidence lines were summaries, and one choice was a
    // regional coalition the record does not support as a live option.
    scenario: {
      file: 'the-golden-stool-council.html', title: 'The Golden Stool Council', date: 'Kumasi, Asante, late March 1900',
      dilemma: 'On 28 March 1900, at a meeting in Kumasi, the British governor of the Gold Coast demanded that the Asante hand over the Golden Stool. Since 1896 the Asante king, Prempeh I, has been in exile, and British soldiers hold a fort in Kumasi. You sit with the Asante leaders who must decide how to answer.',
      roles: ['Yaa Asantewaa, queen mother of Ejisu, who keeps the right to help choose her town\'s ruler', 'A chief of a town near Kumasi, whose soldiers would do the fighting', 'A Kumasi trader, whose business depends on the roads to the coast staying open', 'An elder trusted to know where the Golden Stool is hidden'],
      choices: ['Fight: refuse the demand and drive the British from Kumasi', 'Hide the Stool and refuse quietly, without starting a war', 'Send messengers to the governor to bargain: other demands in exchange for leaving the Stool alone and bringing Prempeh home', 'Wait: keep the Stool hidden and see what the British do next before deciding'],
      evidence: ['In 1896 Britain sent the Asante king, Prempeh I, into exile, and British officials took control in Kumasi.', 'The Asante believe the Golden Stool holds the soul of the Asante nation. It is so sacred that no one sits on it, not even the king.', 'The governor demanded that the Stool be handed over to Britain.', 'British soldiers hold a fort in Kumasi.', 'In 1874 a British army had marched into Kumasi and burned it.', 'The Asante chiefs still command soldiers of their own, in forest country they know well.'],
      reflection: 'Step out of your role. Answer the three questions from Topic 6.3 about the Asante in 1900: what pushed from outside, what did the Asante have inside, and what did the war that followed build or break?'
    }
  },
  {
    id: '6.4', slug: 'global-economic-development', title: 'Global Economic Development', theme: 'Humans and the Environment',
    // The learning objective and Key Concept in the CED's own words
    // (scripts/lib/ced-source/unit-6.js, page 119); the 2026-12-13 build
    // replaced the paraphrases that stood here (the old lo dropped "various").
    lo: 'Explain how various environmental factors contributed to the development of the global economy from 1750 to 1900.',
    kc: [['KC-5.1.II.A', 'The need for raw materials for factories and increased food supplies for the growing population in urban centers led to the growth of export economies around the world that specialized in commercial extraction of natural resources and the production of food and industrial crops. The profits from these raw materials were used to purchase finished goods.']],
    cases: ['Cotton production in Egypt', 'Rubber extraction in the Amazon and the Congo basin', 'The palm oil trade in West Africa', 'The guano industries in Peru and Chile', 'Meat from Argentina and Uruguay', 'Diamonds from Africa'],
    // Since the 2026-12-13 build the 6.4 lesson data is hand-owned, as 6.2's and
    // 6.3's are (assets/data/lesson-6-4-global-economic-development.js): this
    // script no longer writes it, and still writes 6.4's renderer config,
    // reading, shell and room.
    handOwned: true,
    presentation: {
      title: 'Class Slides: Raw Goods Out, Finished Goods Back',
      desc: 'How the land, water and climate of places around the world decided what they sold to factories and growing cities between 1750 and 1900 (Egyptian cotton, West African palm oil, Amazon and Congo rubber, Peruvian guano, South African diamonds and meat from the pampas), what the profits bought, and what was old and what was new.',
      url: 'presentation-topic-6-4-student.html'
    },
    // Rebuilt in the 2026-12-13 build from documented facts only (claim
    // ledger): the old choices included a regional refusal network and a
    // negotiated quota, options the record does not show a Congo village had,
    // and the old evidence lines were general statements.
    scenario: {
      file: 'the-rubber-quota.html', title: 'The Rubber Quota', date: 'A river village in the Congo Free State, about 1900',
      dilemma: 'The state post downriver has sent word: your village must bring in more rubber next month. The rubber comes from wild vines in the forest, and the vines near the village are gone. You sit with the people who must decide what to do.',
      roles: ['The village headman, who must answer to the state post for the rubber', 'A young man who gathers rubber, and now spends many days at a time in the forest finding vines', 'A woman who farms the cassava fields that feed the village', 'A man who knows the way to a Protestant mission station downriver'],
      choices: ['Meet the quota: send the men deeper into the forest for longer, and leave more of the farming to the women', 'Leave: move the village deeper into the forest, or across the river into French territory', 'Send word to the missionaries, some of whom have begun writing to Europe about the rubber system', 'Fight: attack the armed sentries, as some villages did'],
      evidence: ['Since 1891 the Congo Free State, ruled by King Leopold II of Belgium as his own state, has claimed the rubber of the forests.', 'The rubber here comes from wild vines. Collectors cut and drain them, so the vines near a village run out and collectors must go farther into the forest each year.', 'Armed sentries stay in villages to see that rubber is brought in. Villages that bring too little are punished with beatings, hostage-taking and killing.', 'Collectors are paid little, in trade goods such as cloth or beads.', 'The value of rubber the Congo exported rose from about £6,000 in 1886 to over £1,100,000 in 1900.', 'In Europe and America, factories want more rubber than ever, for bicycle tires and other rubber goods.'],
      reflection: 'Step out of your role. Answer the three questions from Topic 6.4 about Congo rubber: what did the land give, who wanted it and why, and what came back to the village that gathered it?'
    }
  },
  {
    id: '6.5', slug: 'economic-imperialism', title: 'Economic Imperialism', theme: 'Economic Systems',
    // The learning objective and Key Concepts in the CED's own words
    // (scripts/lib/ced-source/unit-6.js, page 120); the 2026-12-13 build
    // replaced the paraphrases that stood here (the old lo dropped "various";
    // the old kc dropped "primarily", "within those states", "some" and
    // "distinct").
    lo: 'Explain how various economic factors contributed to the development of the global economy from 1750 to 1900.',
    kc: [
      ['KC-5.2.I.E', 'Industrialized states and businesses within those states practiced economic imperialism primarily in Asia and Latin America.'],
      ['KC-5.1.II.C', 'Trade in some commodities was organized in a way that gave merchants and companies based in Europe and the U.S. a distinct economic advantage.']
    ],
    cases: ['Britain and France expanding their influence in China through the Opium Wars', 'The construction of the Port of Buenos Aires with the support of British firms', 'Opium produced in the Middle East or South Asia and exported to China', 'Cotton grown in South Asia and Egypt and exported to Great Britain and other European countries', 'Palm oil produced in sub-Saharan Africa and exported to European countries', 'Copper extracted in Chile'],
    // Since the 2026-12-13 build the 6.5 lesson data is hand-owned, as 6.2's to
    // 6.4's are (assets/data/lesson-6-5-economic-imperialism.js): this script no
    // longer writes it, and still writes 6.5's renderer config, reading, shell
    // and room.
    handOwned: true,
    presentation: {
      title: 'Class Slides: Who Set the Terms?',
      desc: 'How industrial states and their companies came to control the trade of places they did not rule between 1750 and 1900: the opium trade and the Opium Wars in China, British money and the Buenos Aires docks, debt and occupation in Egypt, and the palm oil trade and Jaja of Opobo. Whoever set the terms kept the advantage.',
      url: 'presentation-topic-6-5-student.html'
    },
    // Rebuilt in the 2026-12-13 build from documented facts only (claim
    // ledger): the old room, a British syndicate's customs-house loan in 1884,
    // was invented. The file name is kept so no link breaks.
    scenario: {
      file: 'the-customs-house-loan.html', title: 'The Port Vote', date: 'Argentina\'s Congress, Buenos Aires, 1882',
      dilemma: 'Buenos Aires needs a real port. Congress must choose between two plans: the merchant Eduardo Madero\'s, drawn by a British engineer with the money raised in London, and the Argentine engineer Luis Huergo\'s. You sit with the people who must decide.',
      roles: ['A senator who must vote on the port', 'Eduardo Madero, a Buenos Aires merchant whose plan uses a British engineer and money raised in London', 'Luis Huergo, an Argentine engineer who runs the works on the Riachuelo, the river on the city\'s south side, and has a plan of his own', 'A landowner who sells wool and hides to Europe and wants them shipped cheaply'],
      choices: ['Vote for Madero\'s plan: a British engineer\'s design of closed docks in front of the city, with the money raised in London', 'Vote for Huergo\'s plan: an Argentine engineer\'s design of open docks running north from the Riachuelo, which could be extended later', 'Vote to wait, and keep loading ships with boats and carts until the country can pay for a port itself'],
      evidence: ['Buenos Aires sits on a wide, shallow river. Big ocean ships must anchor about twelve miles out, and goods come ashore in small boats or in carts driven out into the water.', 'Argentina sells more and more wool and hides to Europe, mostly to Belgium and France, and much of the money lent to Argentina comes from Britain.', 'Madero has been to London. A British engineer, Sir John Hawkshaw, is to design his docks, and money for it can be raised in London through Barings, a British bank that lends to Argentina.', 'Huergo presented his plan for open docks, beginning at the mouth of the Riachuelo, in 1881. Madero presented his in 1882. The two plans have started a fierce argument.', 'A loan raised in London has to be paid back in London, with interest, whatever happens to the price of wool and hides.'],
      reflection: 'Step out of your role. Answer the three questions from Topic 6.5 about the Buenos Aires port: what was the push, what was the tool, and who set the terms?'
    }
  },
  {
    id: '6.6', slug: 'causes-of-migration', title: 'Causes of Migration', theme: 'Humans and the Environment / Economic Systems',
    // Both learning objectives and the four Key Concepts in the CED's own words
    // (scripts/lib/ced-source/unit-6.js, pp. 121 and 122); the 2026-12-14 build
    // replaced the paraphrases that stood here (the old lo merged F and G and
    // dropped "various" and "the development of"; the old kc dropped "both
    // industrialized and unindustrialized societies", "relocated to cities",
    // "continued to" and "Chinese and Indian").
    lo: 'Explain how various environmental factors contributed to the development of varied patterns of migration from 1750 to 1900. Explain how various economic factors contributed to the development of varied patterns of migration from 1750 to 1900.',
    kc: [
      ['KC-5.4.I', 'Migration in many cases was influenced by changes in demographics in both industrialized and unindustrialized societies that presented challenges to existing patterns of living.'],
      ['KC-5.4.I.B', 'Because of the nature of new modes of transportation, both internal and external migrants increasingly relocated to cities. This pattern contributed to the significant global urbanization of the 19th century. The new methods of transportation also allowed for many migrants to return, periodically or permanently, to their home societies.'],
      ['KC-5.4.II.A', 'Many individuals chose freely to relocate, often in search of work.'],
      ['KC-5.4.II.B', 'The new global capitalist economy continued to rely on coerced and semicoerced labor migration, including enslavement Chinese and Indian indentured servitude, and convict labor.']
    ],
    cases: ['Japanese agricultural workers in the Pacific', 'Lebanese merchants in the Americas', 'Italian industrial workers in Argentina', 'Irish to the United States', 'British engineers and geologists to South Asia and Africa'],
    // Since the 2026-12-14 build the 6.6 lesson data is hand-owned, as 6.1's to
    // 6.5's are (assets/data/lesson-6-6-causes-of-migration.js): this script no
    // longer writes it, and still writes 6.6's renderer config, reading, shell
    // and room.
    handOwned: true,
    presentation: {
      title: 'Class Slides: A Reason to Leave, a Way to Go',
      desc: 'Why more people moved between 1750 and 1900 than ever before: too many people for too little land and the Irish potato blight, steamships and railways that carried migrants to cities and back home, the many who chose to go for work, and the many who did not: enslaved, indentured and convict workers. Many chose. Many did not.',
      url: 'presentation-topic-6-6-student.html'
    },
    // Rebuilt in the 2026-12-14 build from documented facts only (claim
    // ledger): the old room gave a recruit in 1870 choices no source records
    // ("Demand translated terms", "Organize a group contract"). The file name is
    // kept so no link breaks.
    scenario: {
      file: 'the-passage-contract.html', title: 'The Passage Contract', date: 'A registering officer\'s court, Madras Presidency, 1912',
      dilemma: 'A recruiter has brought a young man from a village in south India to the registering officer of his district. Before he can be registered and sent on to the depot at Madras to sail for a sugar plantation in Fiji, in the Pacific, the officer must read him the terms and witness his signature. You are in the room when it happens.',
      roles: ['The recruit, a young farm worker whose family owes money and whose share of the land is too small to live on', 'The recruiter, who is paid a fee for every person who signs', 'The registering officer, who must read the terms and witness the signature', 'A man who has come back from Fiji after ten years there'],
      choices: ['Sign the five-year contract and go to Fiji', 'Refuse to sign and go back to the village', 'Refuse to sign and look for work in the city instead'],
      evidence: ['The agreement says: five years of work on a plantation, nine hours a day on weekdays and five on Saturdays, at least one shilling a day for a man, and a house free of rent. A worker may go home at his own cost after five years, or free after ten years in the colony.', 'After Britain ended slavery in its colonies in the 1830s, sugar planters in Mauritius, British Guiana and Trinidad turned to indentured workers from India. Fiji\'s planters have hired them too since 1879, though Fiji had no enslaved workers to replace.', 'The colony pays for the voyage to Fiji, which takes several weeks by ship.', 'Under the colony\'s law, a worker who leaves the plantation without permission or refuses to work can be fined or jailed. The agreement does not say so.', 'Recruiters are paid for every person who signs. Some have told recruits that Fiji is a district near Calcutta, or that the work is very light.', 'Some workers come home after ten years with savings; most stay in the colony.', 'This scene is set in 1912, just after the years this unit covers. Indian indenture contracts in the 1800s had much the same terms.'],
      reflection: 'Step out of your role. Answer the four questions from Topic 6.6 about the recruit: why did he think of leaving, how would he go, what pulled him, and who really decided?'
    }
  },
  {
    id: '6.7', slug: 'effects-of-migration', title: 'Effects of Migration', theme: 'Social Interactions and Organization',
    // The CED's own words (scripts/lib/ced-source/unit-6.js, p. 123), restored in
    // the 2026-12-15 build: the old strings paraphrased all three Key Concepts
    // ("Because many migrants were male ..."), which the CED rule forbids.
    lo: 'Explain how and why new patterns of migration affected society from 1750 to 1900.',
    kc: [
      ['KC-5.4.III.A', 'Migrants tended to be male, leaving women to take on new roles in the home society that had been formerly occupied by men.'],
      ['KC-5.4.III.B', 'Migrants often created ethnic enclaves in different parts of the world that helped transplant their culture into new environments.'],
      ['KC-5.4.III.C', 'Receiving societies did not always embrace immigrants, as seen in the various degrees of ethnic and racial prejudice and the ways states attempted to regulate the increased flow of people across their borders.']
    ],
    cases: ['Chinese in Southeast Asia, the Caribbean, South America, and North America', 'Indians in East and Southern Africa, the Caribbean, and Southeast Asia', 'Irish in North America', 'Italians in North and South America', 'Chinese Exclusion Act', 'White Australia policy'],
    // Since the 2026-12-15 build the 6.7 lesson data is hand-owned, as 6.1's to
    // 6.6's are (assets/data/lesson-6-7-effects-of-migration.js): this script no
    // longer writes it, and still writes 6.7's renderer config, reading, shell
    // and room.
    handOwned: true,
    presentation: {
      title: 'Class Slides: Both Ends of the Journey',
      desc: 'How migration between 1750 and 1900 changed both ends of the journey: mostly male migration and the women who took over at home in Sicily and Taishan, the enclaves migrants built from San Francisco to Singapore and Trinidad, and the prejudice and laws many receiving societies met them with, from burned churches to the Chinese Exclusion Act and the dictation test. Women took over at home. Migrants built home away from home. Many hosts built walls.',
      url: 'presentation-topic-6-7-student.html'
    },
    // Rebuilt in the 2026-12-15 build from documented facts only (claim
    // ledger): the old room asked for a policy recommendation in 1882 from
    // invented roles and offered choices no one at the time proposed ("neutral
    // labor standards"). It is now set where the act's effects landed, on one
    // laborer with a family at both ends. The file name is kept so no link
    // breaks.
    scenario: {
      file: 'the-exclusion-hearing.html', title: 'The Return Certificate', date: 'A district association hall, San Francisco, 1882',
      dilemma: 'In May 1882 Congress passed the Chinese Exclusion Act. A laborer from Taishan has worked in California for eight years and sends money home to his wife and son. He has come to his district association for advice: should he stay, or go home? You are in the room when the association talks it over.',
      roles: ['The laborer, who sends money home to his wife and son in Taishan', 'An elder of the district association, which houses newcomers, lends money and helps with legal trouble', 'A merchant from the same district, whom the act does not stop from traveling', 'A letter-writer, who writes the letters home for men who cannot write'],
      choices: ['Stay in California and keep sending money home', 'Go home to Taishan for a visit, with a certificate to return', 'Go home to Taishan for good'],
      evidence: ['The act stops new Chinese laborers from coming to the United States for ten years, starting ninety days after it passed.', 'Laborers who were already in the United States may stay. A laborer who leaves can get a certificate from the customs collector that lets him come back.', 'The act says no court may make a Chinese immigrant a citizen.', 'Chinese merchants, teachers, students and travelers may still come and go.', 'Since the Page Act of 1875, very few Chinese women have been able to come. Very few wives have joined their husbands in California.', 'District associations house newcomers, lend money and help with legal trouble. Joined together as the Chinese Six Companies, they speak for the community to the city.', 'In 1877 the Workingmen\'s Party in San Francisco, led by Denis Kearney, made "The Chinese must go!" its slogan.', 'In Taishan, many families live on money sent from California. Wives whose husbands are abroad raise the children without them, often for years, and some run the whole household.'],
      reflection: 'Step out of your role. Explain how one law passed in Washington changed life at both ends of the journey: for the laborer in San Francisco, and for his wife in Taishan.'
    }
  },
  {
    id: '6.8', slug: 'causation-in-the-imperial-age', title: 'Causation in the Imperial Age', theme: 'Unit 6 Synthesis',
    // The CED's own words (scripts/lib/ced-source/unit-6.js, p. 124, "Review:
    // Unit 6 Key Concepts"), restored in the 2026-12-15 build: the old strings
    // paraphrased all four ("Industrial capitalism expanded manufacturing,
    // commodity demand, and uneven gains ..."), which the CED rule forbids.
    lo: 'Explain the relative significance of the effects of imperialism from 1750 to 1900.',
    kc: [
      ['KC-5.1', 'The development of industrial capitalism led to increased standards of living for some, and to continued improvement in manufacturing methods that increased the availability, affordability, and variety of consumer goods.'],
      ['KC-5.2', 'As states industrialized, they also expanded existing overseas empires and established new colonies and transoceanic relationships.'],
      ['KC-5.3', 'The 18th century marked the beginning of an intense period of revolution and rebellion against existing governments, leading to the establishment of new nation-states around the world.'],
      ['KC-5.4', 'As a result of the emergence of transoceanic empires and a global capitalist economy, migration patterns changed dramatically, and the numbers of migrants increased significantly.']
    ],
    // The CED gives 6.8 no illustrative examples; these name the four effects
    // the story weighs, for the generator's skills-map plumbing only.
    cases: ['New rulers', 'A world economy built around the factories', 'Pushback and new states', 'People on the move'],
    // Since the 2026-12-15 build the 6.8 lesson data is hand-owned, as 6.1's to
    // 6.7's are (assets/data/lesson-6-8-causation-in-the-imperial-age.js): this
    // script no longer writes it, and still writes 6.8's renderer config,
    // reading and shell. The reading is the authored entry in f10-content.js.
    handOwned: true,
    presentation: {
      title: 'Class Slides: Which Change Mattered Most?',
      desc: 'The capstone of Unit 6: four effects of imperialism (new rulers, a world economy built around the factories, pushback, and people on the move) weighed with three yardsticks, how many people each reached, how long it lasted and how deep it went, then one claim tested in the open: corroborate, qualify, modify. Weigh it, don\'t list it.',
      url: 'presentation-topic-6-8-student.html'
    },
    // A unit's summary topic never gets a scenario (Jeff, 2026-11-11).
    scenario: null
  }
];

const scenario61 = {
  id: '6.1', file: 'the-madagascar-vote.html', title: 'The Madagascar Vote', date: 'Paris, July 1885',
  dilemma: 'On 28 July 1885 Jules Ferry urged France\'s Chamber of Deputies to vote the government\'s request for more money for its war in Madagascar, with reasons about French factories, France\'s rank among the great powers, and a “duty to civilize.” You are a deputy, and you must decide how to vote. Nobody from Madagascar sits in the Chamber. France has been at war there since 1883.',
  roles: ['A deputy from a port city whose merchants want new places to sell French goods', 'A Catholic deputy whose voters give money to the overseas missions', 'A deputy from a farming district whose voters will pay the taxes for the war', 'A Radical deputy who sits with Georges Clemenceau and distrusts Ferry'],
  choices: ['Vote for the money: France must keep its rank and do its “duty”', 'Vote against the money: Clemenceau is right that “superior races” is no argument', 'Vote for a smaller sum to protect the French already in Madagascar, but not for conquest', 'Abstain, and say the Chamber cannot decide without hearing from Madagascar'],
  evidence: ['Ferry told the Chamber that France\'s industry needed new places to sell its goods.', 'Ferry said: “The superior races have a right because they have a duty. They have the duty to civilize the inferior races.” (translated from French)', 'Ferry warned that a France that stayed at home would “descend from the first rank to the third or the fourth.” Germany had defeated France in the war of 1870 and 1871.', 'A few days later Georges Clemenceau answered: “Superior races? Inferior races? That is easily said!” (translated from French)', 'French forces had been fighting in Madagascar since 1883, and French Catholic missionaries had worked openly in its capital since the 1860s.', 'Madagascar had its own government: a kingdom ruled from Antananarivo by Queen Ranavalona III.'],
  reflection: 'Step out of your role. Choose one idea from Topic 6.1 that Ferry used to ask for money for the war in Madagascar. Who was it meant to persuade, and how could it help win their votes?'
};

/**
 * `--check` compares instead of writing, and exits 1 on any difference.
 *
 * Every file this script produces is generated, so a hand-edit to one is the
 * worst kind of change: it looks like it worked, and the next rebuild silently
 * reverts it. Intercepting the single write helper covers the readings, the
 * lesson data, the shells and the rooms in one place, and lets
 * scripts/test/readings-reproducible.test.js gate this unit the same way it
 * gates the others.
 */
const CHECK_ONLY = process.argv.includes('--check');
const DRIFTED = [];

if (CHECK_ONLY) {
  process.on('exit', (code) => {
    if (code) return;
    if (DRIFTED.length) {
      console.error(`${DRIFTED.length} generated file(s) differ from what this script produces:`);
      for (const d of DRIFTED) console.error(`  ${d}`);
      console.error('\nEdit the source, then rerun this script without --check.');
      process.exitCode = 1;
      return;
    }
    console.log('all generated files match this script');
  });
}

function write(file, content) {
  const normalized = content.replace(/\r?\n/g, '\n');
  if (CHECK_ONLY) {
    const onDisk = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
    if (onDisk !== normalized) DRIFTED.push(require('path').relative(process.cwd(), file));
    return;
  }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content.replace(/\r?\n/g, '\n'), 'utf8');
}

function esc(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function jsObject(value) {
  return inspect(value, { depth: null, compact: false, breakLength: 110, maxArrayLength: null });
}

function jsonAssignmentValue(value) {
  return JSON.stringify(value, null, 2).replace(/\n/g, '\n  ');
}

// Media contract for Unit 6.
//
// Every topic used to point all ten module slots, all three concept cards, and
// all three evidence cards at one picture, which meant a photograph of a rubber
// tapper captioned as a map of Egyptian cotton. Now each topic declares:
//   map      the Map & Geography image (a local instructional map, or a real map)
//   photo    the one period photograph the topic legitimately owns
//   onCard   which lecture card the photograph belongs on (0 = none)
//   onEvidence  which Evidence Lab item the photograph actually depicts (0 = none)
// Any slot the photograph does not belong in renders the generated per-slot
// artwork for that topic, which is always on-topic and can never 404.
const commons = (file) => commonsCopy(file);
const commonsSource = (file) => `https://commons.wikimedia.org/wiki/File:${escapeParens(file)}`;
const instructionalMap = (id) => `../assets/images/instructional-maps/topic-${id.replace('.', '-')}.svg`;
const moduleArt = (id, slot) => `../assets/images/module-art/unit-6/topic-${id.replace('.', '-')}/${slot}.svg`;
const TOPIC_ART = '';

const MEDIA = {
  // 6.2 to 6.8 have no entry: their lesson data is hand-owned and names its own pictures.
};

function mediaFor(topic) {
  const media = MEDIA[topic.id];
  if (!media) throw new Error(`no media contract for Topic ${topic.id}`);
  return media;
}

function cardImage(topic, index) {
  const media = mediaFor(topic);
  if (media.photo && media.onCard === index) {
    return { url: commons(media.photo), sourceUrl: commonsSource(media.photo), title: media.photoTitle, caption: media.photoCaption };
  }
  return { url: TOPIC_ART, sourceUrl: TOPIC_ART, title: null, caption: null };
}

function evidenceImage(topic, index) {
  const media = mediaFor(topic);
  if (media.photo && media.onEvidence === index) {
    return { url: commons(media.photo), sourceUrl: commonsSource(media.photo) };
  }
  return { url: TOPIC_ART, sourceUrl: TOPIC_ART };
}

function buildLesson(topic) {
  const media = mediaFor(topic);
  const concepts = alignTopicConcepts(topic.id, topic.kc.map(([code, text]) => ({
    code,
    theme: topic.theme,
    text,
    illustrativeExamples: topic.cases
  })));
  const evidenceItems = topic.cases.map((name, i) => ({
    title: name,
    detail: `${name} helps explain ${i % 2 ? 'how institutions and local choices shaped this global pattern' : 'how power and economic incentives turned a broad trend into a specific historical outcome'}. Use it to support a claim, then explain why the evidence proves the claim.`
  }));
  const lesson = {
    meta: {
      course: 'AP WORLD HISTORY', unit: 'Unit 6: Consequences of Industrialization', topic: `Topic ${topic.id}`,
      title: topic.title, subtitle: topic.lo, feedbackToolUrl: COACH_URL, canvasSubmissionNote: SUBMIT_NOTE
    },
    learningTargets: [
      { target: `I can ${topic.lo.charAt(0).toLowerCase()}${topic.lo.slice(1)}`, kc: topic.kc[0][0], theme: topic.theme },
      { target: `I can use specific evidence from ${topic.cases[0]} and ${topic.cases[1]} to support a defensible historical claim.`, kc: topic.kc[Math.min(1, topic.kc.length - 1)][0], theme: topic.theme },
      { target: `I can explain variation across regions instead of treating ${topic.title.toLowerCase()} as one uniform process.`, kc: topic.kc[topic.kc.length - 1][0], theme: topic.theme }
    ],
    successCriteria: [
      { criteria: `I accurately explain the relationship among ${topic.cases.slice(0, 3).join(', ')} and the topic learning objective.`, kc: topic.kc[0][0] },
      { criteria: 'I distinguish description from analysis by explaining how or why each piece of evidence supports my claim.', kc: 'AP Historical Reasoning' },
      { criteria: 'I qualify my argument with a meaningful regional difference, limitation, or counterexample.', kc: 'AP Argumentation' }
    ],
    collegeBoardKeyConcepts: concepts,
    stableImages: {
      map: moduleArt(topic.id, 'map'), first10: moduleArt(topic.id, 'first10'),
      contentDelivery: moduleArt(topic.id, 'contentdelivery'), beSurreal: moduleArt(topic.id, 'besurreal'),
      skill: moduleArt(topic.id, 'skill'), checkpoint1: moduleArt(topic.id, 'checkpoint1'),
      evidence: moduleArt(topic.id, 'evidence'), source: moduleArt(topic.id, 'source'),
      beInTheRoom: moduleArt(topic.id, 'beintheroom'), checkpoint2: moduleArt(topic.id, 'checkpoint2')
    },
    lecture: {
      title: `${topic.title}: Power, Process, and Consequence`,
      intro: `${topic.lo} This lesson connects institutional change to lived experience and asks you to compare processes rather than memorize a list.`,
      videos: [],
      segments: [
        { title: 'The historical mechanism', bullets: [
          `**Start with the process:** ${topic.kc[0][1]}`,
          `**Track power:** Ask who could make rules, mobilize labor, control land, or redirect trade, and how that power changed from 1750 to 1900.`,
          `**Anchor the pattern:** ${topic.cases[0]} and ${topic.cases[1]} show how a global development took different institutional forms.`
        ], image: { title: cardImage(topic, 1).title || topic.title, caption: cardImage(topic, 1).caption || `The mechanism behind Topic ${topic.id}, drawn as BeHistorical topic artwork.`, url: cardImage(topic, 1).url, sourceUrl: cardImage(topic, 1).sourceUrl } },
        { title: 'Comparison across regions', bullets: [
          `**Case one:** ${topic.cases[0]} reveals the role of policy, bargaining, and coercion.`,
          `**Case two:** ${topic.cases[1]} shows that similar pressures could produce a different balance of state, company, and community power.`,
          `**Comparison rule:** A meaningful comparison identifies a shared process and then explains why its form or result differed.`
        ], image: { title: cardImage(topic, 2).title || 'Regional comparison', caption: cardImage(topic, 2).caption || `Compare ${topic.cases[0]} with ${topic.cases[1]}.`, url: cardImage(topic, 2).url, sourceUrl: cardImage(topic, 2).sourceUrl } },
        { title: 'From evidence to AP argument', bullets: [
          `**Use a third case:** ${topic.cases[2]} can confirm, complicate, or limit your emerging claim.`,
          `**Name the mechanism:** Link evidence with because, therefore, while, or although; do not leave the relationship implied.`,
          `**Qualify the result:** ${topic.cases[3]} reminds us that global patterns were uneven and changed over time.`
        ], image: { title: cardImage(topic, 3).title || 'Argumentation', caption: cardImage(topic, 3).caption || 'Evidence becomes analysis when its relationship to a claim is explained.', url: cardImage(topic, 3).url, sourceUrl: cardImage(topic, 3).sourceUrl } }
      ]
    },
    map: {
      title: `Mapping ${topic.title}`, url: media.map, sourceUrl: media.mapSource || media.map,
      caption: `Locate the regions connected to ${topic.cases.join(', ')}.`,
      intro: 'Geography shaped access to resources, markets, transport routes, and state power. Use the map to connect location to historical process.',
      prompt: `Which geographic relationship best helps explain ${topic.title.toLowerCase()}, and what evidence supports your answer?`,
      key: topic.cases.map((name) => ({ label: name, detail: `Use ${name} to connect a specific place to the topic learning objective.` }))
    },
    ...(DEEP_READINGS[topic.id] ? {
      deepReading: {
        title: DEEP_READINGS[topic.id].title,
        desc: DEEP_READINGS[topic.id].desc,
        url: `deep-reading-topic-${topic.id.replace('.', '-')}-${topic.slug}.html`
      }
    } : {}),
    first10: {
      title: `First & 10: ${topic.title}`, embedUrl: `first-and-10-topic-${topic.id.replace('.', '-')}-${topic.slug}-capture.html`,
      note: 'Read the narrative, answer all three questions, build your feedback prompt, and return to the lesson path.'
    },
    evidenceLab: {
      title: `Evidence Lab: ${topic.title}`, intro: 'Select evidence for a defensible claim and explain its relevance.',
      task: 'Select one evidence card, explain what it reveals, and connect it to a defensible claim.',
      prompt: `Which evidence most strongly supports a claim answering this objective: ${topic.lo}`,
      items: evidenceItems
    },
    primarySource: {
      title: `Primary-Source Workshop: ${topic.title}`,
      intro: 'The passages below are concise classroom adaptations based on period policies, contracts, speeches, and reports. Analyze perspective and historical situation before using them as evidence.',
      text: [
        `Adapted period claim: Supporters described ${topic.title.toLowerCase()} as necessary for order, prosperity, security, or progress.`,
        `Adapted critical response: People affected by the policy argued that its costs and claimed benefits were distributed unequally.`,
        `Historical context: ${topic.cases[0]} and ${topic.cases[1]} provide concrete settings in which to test those competing claims.`
      ].join('<br><br>'),
      questions: ['Who benefits from the first claim, and how does that shape its language?', 'What historical evidence would corroborate or challenge the critical response?', 'How can the sources support a qualified answer to the learning objective?'],
      prompt: `Write one paragraph that uses a source claim and one specific historical example to answer: ${topic.lo}`
    },
    beSurreal: {
      title: `BeSurreal: The ${topic.title} Contradiction`, desc: 'Use an imaginative analogy to expose a historical contradiction.',
      intro: 'Surreal thinking is useful when it clarifies causation rather than replacing evidence.',
      detail: `Imagine a machine labeled “progress” whose gears are powered by the competing interests visible in ${topic.cases[0]} and ${topic.cases[1]}.`,
      text: `Imagine a machine labeled “progress” whose gears are powered by the competing interests visible in ${topic.cases[0]} and ${topic.cases[1]}.`,
      prompt: `Describe the machine, then explain in historically precise language what your analogy reveals about ${topic.title.toLowerCase()}.`
    },
    skillBuilder: {
      label: topic.id === '6.8' ? 'Causation practice' : 'Comparison and causation practice',
      title: `Building an AP claim about ${topic.title}`,
      intro: 'Move from evidence to reasoning in three deliberate steps.',
      steps: [
        { label: 'Make a claim', text: `Answer the objective directly: ${topic.lo}` },
        { label: 'Explain evidence', text: `Use ${topic.cases[0]} and ${topic.cases[1]}, explaining how each proves the claim.` },
        { label: 'Qualify', text: `Use ${topic.cases[2]} or ${topic.cases[3]} to identify variation, limitation, or a competing effect.` }
      ],
      prompt: `Write a defensible thesis that answers: ${topic.lo} Include a clear line of reasoning and a qualification.`
    },
    checkpoints: [
      {
        title: 'Checkpoint 1: Explain the Process', subtitle: 'Check core content and causal mechanism.', cardDesc: `Use ${topic.cases[0]} and ${topic.cases[1]}.`,
        learningTargets: [`Explain the process behind ${topic.title.toLowerCase()}.`], successCriteria: ['Use two accurate examples and connect each to the claim.'],
        prompt: `Explain how ${topic.cases[0]} and ${topic.cases[1]} illustrate the learning objective.`, responseType: 'Checkpoint 1',
        terms: topic.cases, focus: ['Answer the objective', 'Use specific evidence', 'Explain the relationship']
      },
      {
        title: 'Checkpoint 2: Defend the Argument', subtitle: 'Check comparison, qualification, and significance.', cardDesc: 'Turn the full lesson into an AP-ready argument.',
        learningTargets: ['Defend a claim with evidence and reasoning.'], successCriteria: ['State criteria, weigh evidence, and qualify the conclusion.'],
        prompt: `Develop an argument in response to: ${topic.lo}`, responseType: 'Checkpoint 2', terms: topic.cases,
        focus: ['Defensible thesis', 'Two explained examples', 'Meaningful qualification']
      }
    ],
    beInTheRoom: topic.scenario ? {
      url: `../beintheroom/unit-6/${topic.scenario.file}`,
      desc: topic.scenario.dilemma
    } : {
      url: '', desc: 'Unit synthesis uses the full lesson evidence set instead of a separate simulation.'
    },
    images: evidenceItems.slice(0, 3).map((item, i) => ({
      title: item.title, url: evidenceImage(topic, i + 1).url, sourceUrl: evidenceImage(topic, i + 1).sourceUrl, caption: item.detail,
      prompt: `How does ${item.title} support or complicate a claim about ${topic.title.toLowerCase()}?`
    }))
  };
  return lesson;
}

function dataFile(topic) {
  return `(() => {\n  const brandCss = '../assets/css/behistorical-brand-lock.css';\n  if (!document.querySelector(\`link[href="\${brandCss}"]\`)) {\n    const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = brandCss; document.head.appendChild(link);\n  }\n})();\n\nwindow.BEHISTORICAL_LESSON = ${jsObject(buildLesson(topic))};\n`;
}

// Module 07's authored pool, emitted into a generated renderer config. A topic
// with no entry emits nothing.
function module07Block(topicId) {
  const pool = MODULE07_EVIDENCE[topicId];
  if (!pool) return '';
  const lab = { title: 'Evidence Lab: Build and Test a Claim', task: MODULE07_TASK, prompt: pool.prompt };
  return `\n  lesson.evidenceLab = ${jsonAssignmentValue(lab)};\n  lesson.images = ${jsonAssignmentValue(pool.cards)};`;
}

function rendererConfig(topic) {
  const concepts = alignTopicConcepts(topic.id, topic.kc.map(([code, text]) => ({
    code,
    theme: topic.theme,
    text,
    illustrativeExamples: topic.cases
  })));
  // A hand-owned lesson (6.2) states its Key Concepts, from the CED source file,
  // in its own data file, so the config does not write a second copy; it wires
  // the room and the class presentation instead, as 6.1's config does.
  const conceptsLine = topic.handOwned ? '' : `\n  lesson.collegeBoardKeyConcepts = ${jsonAssignmentValue(concepts)};`;
  const roomLines = topic.handOwned && topic.scenario
    ? `\n  lesson.beInTheRoom = {\n    url: '../beintheroom/unit-6/${topic.scenario.file}',\n    desc: '${topic.scenario.dilemma.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'\n  };`
    : '';
  // Written in the shape 6.1's config has: the architecture test and validate
  // read `url: '...'` with an unquoted key.
  const q = v => String(v).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  const deckLines = topic.presentation
    ? `\n  lesson.classPresentation = {\n    title: '${q(topic.presentation.title)}',\n    desc: '${q(topic.presentation.desc)}',\n    url: '${q(topic.presentation.url)}'\n  };`
    : '';
  return `(() => {\n  const lesson = window.BEHISTORICAL_LESSON;\n  if (!lesson) return;\n  lesson.meta.canvasSubmissionNote = '${SUBMIT_NOTE}';\n  lesson.meta.feedbackToolUrl = '${COACH_URL}';${conceptsLine}${roomLines}${deckLines}${module07Block(topic.id)}\n})();\n`;
}

function first10Page(topic) {
  const f = F10_CONTENT[topic.id] || topic.f10;
  if (f) {
    return renderFirst10Page({
      unit: 6,
      topicId: topic.id,
    coachContext: coachContextFor(topic.id),
      coachContext: coachContextFor(topic.id),
      title: topic.title,
      subtitle: f.deck,
      learningObjective: topic.lo,
      skillTags: f.skillTags,
      supportCards: f.support,
      vocabulary: f.vocab,
      sections: f.sections,
      skills: f.questions.map((q) => q.skill),
      questions: f.questions,
      takeaway: f.takeaway,
      lessonHref: `lesson-${topic.id.replace('.', '-')}-${topic.slug}.html`,
      coachUrl: COACH_URL,
      submitNote: SUBMIT_NOTE,
      // Optional chrome a story-first rewrite carries (6.2 since 2026-12-08). A
      // topic whose entry omits them renders exactly as before.
      ...(f.titleHtml ? { titleHtml: f.titleHtml } : {}),
      ...(f.supportHeadings ? { supportHeadings: f.supportHeadings } : {}),
      ...(f.padQuestionNumbers ? { padQuestionNumbers: true } : {}),
      ...(f.checkBadge ? { checkBadge: f.checkBadge } : {}),
      ...(f.checkTitle ? { checkTitle: f.checkTitle } : {})
    });
  }
  const skills = ['Developments and Processes', 'Causation', 'Argumentation'];
  const questions = [
    'What historical process is introduced here, and what specific detail matters most?',
    'Explain one causal relationship in the reading using because, therefore, or although.',
    'How does the reading complicate or strengthen a defensible claim about the topic?'
  ];
  return renderFirst10Page({
    unit: 6,
    topicId: topic.id,
    coachContext: coachContextFor(topic.id),
    title: topic.title,
    subtitle: 'Read closely for the historical mechanism, then test each claim with specific evidence and a meaningful qualification.',
    learningObjective: topic.lo,
    vocabulary: topic.cases,
    sections: topic.first10.map((text, index) => ({
      label: `Part ${index + 1}`,
      heading: topic.cases[index] || topic.title,
      text,
      skill: skills[index]
    })),
    skills,
    questions,
    takeaway: topic.first10[2],
    lessonHref: `lesson-${topic.id.replace('.', '-')}-${topic.slug}.html`,
    coachUrl: COACH_URL,
    submitNote: SUBMIT_NOTE
  });
}


function capturePage(topic) {
  const src = `first-and-10-topic-${topic.id.replace('.', '-')}-${topic.slug}.html`;
  return captureWrapper(src, `First &amp; 10 Capture | Topic ${topic.id}`);
}

function lessonShell(topic) {
  const templatePath = path.join(UNIT, 'lesson-6-1-rationales-for-imperialism.html');
  let html = fs.readFileSync(templatePath, 'utf8');
  html = html.replace(/<title>BeHistorical \| AP World 6\.1<\/title>/, `<title>BeHistorical | AP World ${topic.id}</title>`);
  html = html.replace(/\.\.\/assets\/data\/lesson-6-1-rationales-for-imperialism\.js[^"']*/, `../assets/data/lesson-${topic.id.replace('.', '-')}-${topic.slug}.js`);
  html = html.replace(/\.\.\/assets\/data\/lesson-6-1-renderer-config\.js[^"']*/, `../assets/data/lesson-${topic.id.replace('.', '-')}-renderer-config.js`);
  return html;
}

// A scenario may carry its own reflection question (the 6.1 audit's adjacent
// finding: the shared line was above a ninth grader and named no topic's own
// target). A scenario without one keeps the shared line, word for word.
function reflectionFor(s) {
  return s.reflection || `How does this dilemma illuminate Topic ${s.id}? Explain how the available choices were constrained by institutions, power, and historical context.`;
}

function scenarioPage(s) {
  const payload = JSON.stringify(s).replace(/</g, '\\u003c');
  return `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BeInTheRoom | ${esc(s.title)}</title><link rel="stylesheet" href="../../assets/css/behistorical-brand-lock.css"><style>:root{--ink:#13233c;--gold:#d4a84f;--paper:#f3ecdc}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.55 Georgia,serif}header,main,footer{max-width:980px;margin:auto;padding:24px}header{background:var(--ink);color:#fff}h1,h2{font-family:Montserrat,sans-serif}.panel{background:#fff;padding:22px;margin:18px 0;border-top:5px solid var(--gold)}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}.choice{display:block;border:1px solid #8791a0;padding:14px;border-radius:6px;cursor:pointer}.choice:has(input:checked){outline:3px solid var(--gold)}textarea{width:100%;min-height:130px;padding:12px}button,a.button{display:inline-block;background:var(--ink);color:#fff;padding:10px 14px;border:0;border-radius:4px;text-decoration:none;margin:5px}.status{font-weight:bold;color:#76530f}</style></head><body><header><a href="../index.html" style="color:#f4cf7b">← BeInTheRoom hub</a><div>${esc(s.date)}</div><h1>${esc(s.title)}</h1><p>${esc(s.dilemma)}</p></header><main><section class="panel"><h2>1. Choose a role</h2><div class="grid" id="roles"></div></section><section class="panel"><h2>2. Review the evidence</h2><div id="evidence"></div></section><section class="panel"><h2>3. Make the decision</h2><div id="choices"></div></section><section class="panel"><h2>4. Defend it historically</h2><label for="argument">Write a claim, use two checked facts, and address one tradeoff.</label><textarea id="argument"></textarea><p><button onclick="saveWork()">Save locally</button><button onclick="buildCoachPrompt()">Build AI Coach prompt</button><a class="button" id="magicschool-open-link" data-default-href="${COACH_URL}" href="${COACH_URL}" target="_blank" rel="noopener">Open MagicSchool</a></p><div class="status" id="status"></div><textarea id="coach" readonly aria-label="AI Coach prompt"></textarea></section><section class="panel"><h2>AP Reflection</h2><p>${esc(reflectionFor(s))}</p><textarea id="reflection"></textarea><p>${SUBMIT_NOTE}</p></section></main><footer>BeHistorical · BeInTheRoom</footer><script src="../../assets/js/behistorical-classroom.js"></script><script src="../../assets/js/behistorical-beintheroom-capture.js"></script><script>var SCENARIO=${payload};var KEY='behistorical-room-'+SCENARIO.id;var REFLECTION_PROMPT=${s.reflection ? JSON.stringify(s.reflection).replace(/</g, '\\u003c') : "'How does this dilemma illuminate Topic '+SCENARIO.id+'? Explain how the available choices were constrained by institutions, power, and historical context.'"};function render(){document.getElementById('roles').innerHTML=SCENARIO.roles.map(function(x,i){return'<label class="choice"><input type="radio" name="role" value="'+i+'"> '+x+'</label>';}).join('');document.getElementById('evidence').innerHTML=SCENARIO.evidence.map(function(x,i){return'<label class="choice"><input type="checkbox" name="fact" value="'+i+'"> '+x+'</label>';}).join('');document.getElementById('choices').innerHTML=SCENARIO.choices.map(function(x,i){return'<label class="choice"><input type="radio" name="decision" value="'+i+'"> '+x+'</label>';}).join('');var saved=JSON.parse(localStorage.getItem(KEY)||'null');if(saved){if(saved.role!=null)document.querySelector('[name=role][value="'+saved.role+'"]').checked=true;if(saved.decision!=null)document.querySelector('[name=decision][value="'+saved.decision+'"]').checked=true;(saved.facts||[]).forEach(function(v){document.querySelector('[name=fact][value="'+v+'"]').checked=true;});argument.value=saved.argument||'';reflection.value=saved.reflection||'';}}function state(){var r=document.querySelector('[name=role]:checked'),d=document.querySelector('[name=decision]:checked');return{role:r&&r.value,decision:d&&d.value,facts:Array.from(document.querySelectorAll('[name=fact]:checked')).map(function(x){return x.value;}),argument:argument.value,reflection:reflection.value};}function saveWork(){localStorage.setItem(KEY,JSON.stringify(state()));status.textContent='Saved on this device.';if(window.BHBeInTheRoomCapture)window.BHBeInTheRoomCapture.save(SCENARIO.id,REFLECTION_PROMPT,reflection.value);}function buildCoachPrompt(){var s=state(),role=s.role==null?'not chosen':SCENARIO.roles[s.role],decision=s.decision==null?'not chosen':SCENARIO.choices[s.decision],facts=s.facts.map(function(i){return SCENARIO.evidence[i];});coach.value='Socrates, I am in a BeInTheRoom simulation for Topic '+SCENARIO.id+' and you are in the room with me. I am playing '+role+'. My decision: '+decision+'. Evidence: '+facts.join(' | ')+'. My reasoning: '+s.argument+'. Coach me on one thing: is my decision defensible given my role, my evidence, and the tradeoff I accepted? Name the weakest part of it and tell me what to revise. After I revise once, tell me whether it holds. When it does, I will step out of character and answer the AP Reflection box on this page, which is what reaches Canvas through Gather All My Work on the lesson page. Give me one thing to work on at a time. Do not write my final answer for me.';}document.addEventListener('DOMContentLoaded',render);reflection.addEventListener('input',saveWork);(function(){var link=document.getElementById('magicschool-open-link');if(link&&window.BHClassroom){link.href=window.BHClassroom.resolveMagicSchoolUrl(link.getAttribute('data-default-href')||link.href);}})();</script></body></html>\n`;
}

function updateHub() {
  const file = path.join(UNIT, 'index.html');
  let html = fs.readFileSync(file, 'utf8');
  const hubTopics = [{ id: '6.1', slug: 'rationales-for-imperialism' }, ...topics];
  for (const topic of hubTopics) {
    const href = `lesson-${topic.id.replace('.', '-')}-${topic.slug}.html`;
    const marker = `<div class="unit-num">TOPIC ${topic.id}</div>`;
    const pos = html.indexOf(marker);
    if (pos < 0) throw new Error(`Unit hub marker not found: ${topic.id}`);
    const anchor = html.lastIndexOf('<a class="unit-card" href="', pos);
    const hrefStart = html.indexOf('href="', anchor) + 6;
    const hrefEnd = html.indexOf('"', hrefStart);
    html = html.slice(0, hrefStart) + href + html.slice(hrefEnd);
  }
  write(file, html);
}

fs.mkdirSync(ROOM, { recursive: true });
for (const topic of topics) {
  const stem = `lesson-${topic.id.replace('.', '-')}-${topic.slug}`;
  if (!topic.handOwned) write(path.join(DATA, `${stem}.js`), dataFile(topic));
  write(path.join(DATA, `lesson-${topic.id.replace('.', '-')}-renderer-config.js`), rendererConfig(topic));
  write(path.join(UNIT, `${stem}.html`), lessonShell(topic));
  write(path.join(UNIT, `first-and-10-topic-${topic.id.replace('.', '-')}-${topic.slug}.html`), first10Page(topic));
  write(path.join(UNIT, `first-and-10-topic-${topic.id.replace('.', '-')}-${topic.slug}-capture.html`), capturePage(topic));
  if (topic.scenario) write(path.join(ROOM, topic.scenario.file), scenarioPage({ id: topic.id, ...topic.scenario }));
}
write(path.join(ROOM, scenario61.file), scenarioPage(scenario61));

// Recovered Topic 6.1 already has rich lesson data and First & 10 content; wire its scenario and current submission language.
write(path.join(DATA, 'lesson-6-1-renderer-config.js'), `(() => {\n  const lesson = window.BEHISTORICAL_LESSON;\n  if (!lesson) return;\n  lesson.meta.canvasSubmissionNote = '${SUBMIT_NOTE}';\n  lesson.meta.feedbackToolUrl = '${COACH_URL}';\n  lesson.beInTheRoom = {\n    url: '../beintheroom/unit-6/${scenario61.file}',\n    desc: '${scenario61.dilemma.replace(/'/g, "\\'")}'\n  };\n  lesson.classPresentation = {\n    title: 'Class Slides: Selling Empire at Home',\n    desc: 'Four ideas that justified empire (Social Darwinism, nationalism, the civilizing mission and religious conversion): what each claimed, who it persuaded, and how they helped empire happen.',\n    url: 'presentation-topic-6-1-student.html'\n  };${module07Block('6.1')}\n})();\n`);

updateHub();
console.log('Built Unit 6 Topics 6.2–6.8, wired Topic 6.1, and generated seven BeInTheRoom scenarios.');
