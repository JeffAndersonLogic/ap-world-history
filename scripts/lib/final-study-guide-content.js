'use strict';

/**
 * The Semester 1 Final Study Guide: everything on the page that is not
 * already in the Era 2 or Era 3 guide.
 *
 * scripts/build-final-study-guide.js writes
 * study-guides/semester-1-final-study-guide.html. The topic cards for 1.1 to
 * 4.8 are NOT here: the builder copies them byte for byte out of the Era 2 and
 * Era 3 guides, so the three guides can never teach a topic two ways. Edit a
 * Unit 1 to 4 card in its era guide and rebuild.
 *
 * The Unit 5 cards (5.1 to 5.3) are written from the CED,
 * scripts/lib/ced-source/unit-5.js, and from each lesson's success criteria.
 * The final covers Topics 1.1 to 5.3 (Jeff, 2026-11-30), 55 stimulus-based
 * multiple-choice questions in 60 minutes; the question counts per unit below
 * are that exam's blueprint, the way the Era 2 guide's banners printed its
 * own. The exam itself lives only in AndersonLogic-OS.
 */

const UNITS = [
  { n: 1, id: 'unit1', cls: 'u1', name: 'The Global Tapestry', topics: '1.1 to 1.7', range: 'c. 1200 to c. 1450',
    questions: 13, source: 'era-2',
    blurb: 'How did rulers build power, pay for it, and justify it? Every Unit 1 region gave its own answer, so no region is safe to skip.' },
  { n: 2, id: 'unit2', cls: 'u2', name: 'Networks of Exchange', topics: '2.1 to 2.7', range: 'c. 1200 to c. 1450',
    questions: 13, source: 'era-2',
    blurb: 'Three networks, one connected world. They carried goods, and also faiths, technologies, crops, and disease.' },
  { n: 3, id: 'unit3', cls: 'u1', name: 'Land-Based Empires', topics: '3.1 to 3.4', range: 'c. 1450 to c. 1750',
    questions: 8, source: 'era-3',
    blurb: 'How did rulers expand, hold, pay for, and justify their empires? Topic 3.4 asks you to compare the job, not the empire.' },
  { n: 4, id: 'unit4', cls: 'u2', name: 'Transoceanic Interconnections', topics: '4.1 to 4.8', range: 'c. 1450 to c. 1750',
    questions: 15, source: 'era-3',
    blurb: 'The oceans join the hemispheres. Follow the ships, the silver, the crops, and the people, and ask who gained and who paid.' },
  { n: 5, id: 'unit5', cls: 'u1', name: 'Revolutions', topics: '5.1 to 5.3', range: 'c. 1750 to c. 1900',
    questions: 6, source: 'final',
    blurb: 'New ideas about where power comes from, the revolutions they helped start, and the first factories.' }
];

// The three Unit 5 cards, in the era guides' card shape.
const UNIT5_CARDS = [
  {
    topic: '5.1', title: 'The Enlightenment',
    know: [
      'Enlightenment thinkers used reason and evidence to study the natural world and human relationships, and questioned the role of religion in public life',
      'New political ideas: natural rights (Locke), the social contract (Rousseau), and religious toleration (Voltaire)',
      'How the ideas spread before the revolutions began: books such as the Encyclopédie, salons, coffeehouses, and letters',
      'Nationalism becoming a major force that shaped states and empires',
      'Reform movements pushed by Enlightenment ideas and religious faith: the abolition of slavery, the end of serfdom in Russia (1861), wider voting rights, and women’s rights (Olympe de Gouges, Mary Wollstonecraft, Seneca Falls, 1848)'
    ],
    explain: [
      'How Enlightenment ideas challenged the old answer that a ruler’s power came from God, tradition, and birth',
      'Why the spread of Enlightenment ideas often came before revolutions against existing governments',
      'How reform movements expanded rights, and what had still not changed by 1900',
      'How demands for women’s rights and the vote challenged political and gender hierarchies'
    ],
    evidence: ['reason and evidence', 'natural rights', 'social contract', 'religious toleration', 'Locke', 'Rousseau', 'Voltaire', 'Encyclopédie', 'abolition', 'end of serfdom', 'Wollstonecraft', 'Olympe de Gouges', 'Seneca Falls']
  },
  {
    topic: '5.2', title: 'Nationalism and Revolutions',
    know: [
      'Revolutionary documents that carried Enlightenment ideas: the Declaration of Independence (1776), the Declaration of the Rights of Man and of the Citizen (1789), and Bolívar’s Letter from Jamaica (1815)',
      'The American Revolution and its republic as a model for the revolutions that followed',
      'The Haitian Revolution (Haiti independent in 1804) and the Latin American independence movements (most of Spanish America independent by 1826; Spain kept Cuba and Puerto Rico)',
      'Discontent with kings and empires encouraging new ideas about government, including democracy and liberalism',
      'Nationalism: a shared sense of belonging built on language, religion, customs, and homeland, sometimes used by governments to build unity, as with Ottomanism',
      'Nationalists joining states together (Italy, 1861; Germany, 1871) and pulling peoples away from empires (Greece, 1830; Serbia, Montenegro, and Romania, 1878)'
    ],
    explain: [
      'How a grievance, a revolutionary document, and a chance to act came together to cause a revolution',
      'What the American, French, Haitian, and Spanish American revolutions created, and how one revolution helped another start or win',
      'How nationalism could unify divided regions or challenge the borders of empires'
    ],
    evidence: ['Declaration of Independence', 'Declaration of the Rights of Man and of the Citizen', 'Toussaint Louverture', 'Haiti, 1804', 'Bolívar', 'Letter from Jamaica', 'liberalism', 'Italian and German unification', 'Ottomanism']
  },
  {
    topic: '5.3', title: 'Industrial Revolution Begins',
    know: [
      'What nature gave Britain: coal and iron; rivers and a long coast, extended by canals that people dug; and a shortage of wood that made coal valuable',
      'What people built: better farming, growing towns, laws that protected private property, resources from abroad such as cotton, and saved-up capital to invest',
      'The putting-out system, in which families made goods at home for merchants',
      'The factory system: Arkwright’s mill at Cromford (1771) brought workers to water-powered machines in one building',
      'Specialized jobs: cotton work split into carding, drawing, roving, and spinning, and Adam Smith’s pin workshop (1776)'
    ],
    explain: [
      'How Britain’s environment and the things people built worked together to make industrial production grow',
      'How the factory system gathered production in one place and divided the work into specialized jobs',
      'Why dividing the work let a mill make more goods than the putting-out system'
    ],
    evidence: ['coal and iron', 'rivers and canals', 'better farming', 'towns', 'property laws', 'cotton from abroad', 'capital', 'putting-out system', 'Cromford mill', 'specialization of labor', 'Adam Smith']
  }
];

// Six cross-era comparisons. `scope` is the topics Socrates may check against.
const COMPARISONS = [
  { id: 'compare-song-ottoman', title: 'Song China vs. the Ottoman Empire', scope: ['1.1', '3.2'],
    prompt: 'Both needed officials they could trust. Compare the Song civil service examinations with the Ottoman devshirme. What did each system give the ruler?' },
  { id: 'compare-mongol-ottoman-mughal', title: 'The Mongols vs. the Ottomans and Mughals', scope: ['2.2', '3.2', '4.7'],
    prompt: 'All three ruled people of many religions. How did each make room for them, and what did the ruler gain by doing it?' },
  { id: 'compare-indian-ocean-1498', title: 'The Indian Ocean before and after 1498', scope: ['2.3', '4.4'],
    prompt: 'What continued in Indian Ocean trade after Portuguese ships arrived, and what changed? Name who kept trading.' },
  { id: 'compare-plague-columbian', title: 'The Black Death vs. the Columbian Exchange', scope: ['2.6', '4.3'],
    prompt: 'Both spread disease along new connections. Compare what spread, how it moved, and what it did to populations.' },
  { id: 'compare-coerced-labor', title: 'Serfdom, the mit’a, and plantation slavery', scope: ['1.4', '1.6', '4.4'],
    prompt: 'Each made people work for someone else. Which were older systems, which was new, and how did the plantation economy change slavery?' },
  { id: 'compare-divine-right-rights-of-man', title: 'Divine right vs. the rights of man', scope: ['3.2', '5.1', '5.2'],
    prompt: 'Write a one-sentence thesis that explains how ideas about where a ruler’s power comes from changed between 1450 and 1900, and name one thing that stayed the same.' }
];

const TRAPS = [
  ['Who held power', 'Was Song China more like the Ottoman Empire or like feudal Europe? What made the difference?'],
  ['Spreading Islam', 'Did Islam spread only through conquest? Who else carried it, and where?'],
  ['The Mongols and trade', 'Did the Mongols create the Silk Roads, or make existing routes safer and busier?'],
  ['Sunni and Shi’a', 'Did the Ottoman-Safavid rivalry create the split within Islam, or deepen one that already existed?'],
  ['Old labor, new work', 'The mit’a existed before the Spanish arrived. What changed when they used it?'],
  ['Two kinds of empire', 'How is a trading-post empire different from an empire that rules land and people?'],
  ['Ideas and revolution', 'Did Enlightenment ideas alone cause revolutions? What else had to be in place?'],
  ['Factories', 'How is a factory different from the putting-out system? Why did gathering workers in one place matter?']
];

const SELF_CHECK = [
  'I can explain how Song China used Confucianism and a bureaucracy to rule, and how its economy grew more commercial.',
  'I can explain how new Islamic states rose as Abbasid power broke apart, and who spread Islam beyond them.',
  'I can explain how religion and trade helped states in South and Southeast Asia build power.',
  'I can compare how the Inca, the Mexica, Mali, and Great Zimbabwe built and paid for power.',
  'I can explain feudalism, manorialism, and serfdom, and why Europe was decentralized.',
  'I can explain what made the Silk Roads, the Indian Ocean, and the trans-Saharan routes grow, and compare the three.',
  'I can explain how the Mongols increased trade, communication, and the transfer of ideas and technology.',
  'I can explain how trade spread religions, technologies, crops, and diseases, including the bubonic plague.',
  'I can explain how gunpowder empires expanded, and how their rulers recruited officials, collected taxes, and legitimized their rule.',
  'I can explain the Protestant and Catholic reformations, the Sunni-Shi’a rivalry, and the rise of Sikhism.',
  'I can explain how borrowed technology and state sponsorship made ocean voyages possible.',
  'I can explain causes and effects of the Columbian Exchange in both hemispheres.',
  'I can explain why some Asian states limited European trade, and which colonial labor systems were old and which were new.',
  'I can explain how silver, mercantilism, and joint-stock companies connected the global economy.',
  'I can explain one case of resistance to state power and one case of resistance by enslaved people.',
  'I can explain how states made room for or limited different groups, and how new elites such as those of the casta system formed.',
  'I can explain how Enlightenment ideas challenged where rulers got their power, and how reform movements expanded rights.',
  'I can explain the causes and results of the American, French, Haitian, and Spanish American revolutions.',
  'I can explain how nationalism joined some states together and pulled peoples away from empires.',
  'I can explain how Britain’s environment and human factors worked together to start the Industrial Revolution, and how a factory differed from the putting-out system.'
];

const UNIT5_TERMS = ['Enlightenment', 'natural rights', 'social contract', 'religious toleration', 'Encyclopédie', 'abolition',
  'women’s suffrage', 'Seneca Falls', 'Declaration of Independence', 'Declaration of the Rights of Man and of the Citizen',
  'Haitian Revolution', 'Toussaint Louverture', 'Bolívar', 'creoles', 'liberalism', 'nationalism', 'Ottomanism',
  'Italian unification', 'German unification', 'putting-out system', 'factory system', 'specialization of labor', 'capital'];

module.exports = { UNITS, UNIT5_CARDS, COMPARISONS, TRAPS, SELF_CHECK, UNIT5_TERMS };
