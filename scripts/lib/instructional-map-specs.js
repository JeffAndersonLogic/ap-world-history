'use strict';

/**
 * One spec per topic whose Map & Geography Check needs a purpose-built map.
 *
 * These replace slots that previously held a portrait, a painting, a photograph,
 * or a blank world outline: images that could not answer the map questions the
 * lesson asks. Zones come from scripts/lib/map-frame.js.
 *
 * `id` becomes assets/images/instructional-maps/<id>.svg.
 */

module.exports = [
  // ── Foundations ─────────────────────────────────────────────────────────────
  {
    id: 'foundations-0',
    code: 'FOUNDATIONS 0',
    title: 'The Historian\'s World at c. 1200',
    subtitle: 'Foundations 0 · The six AP World regions',
    highlights: [
      { zone: 'eastAsia', label: 'EAST ASIA', tone: 'gold' },
      { zone: 'southAsia', label: 'SOUTH & SE ASIA', tone: 'bronze' },
      { zone: 'swAsia', label: 'SOUTHWEST ASIA', tone: 'sand' },
      { zone: 'westAfrica', label: 'AFRICA', tone: 'sage' },
      { zone: 'europe', label: 'EUROPE', tone: 'slate' },
      { zone: 'andes', label: 'AMERICAS', tone: 'plum' }
    ],
    note: 'BeHistorical instructional map. The AP World regions are analytic categories, not fixed borders; coastlines are simplified for classroom projection.'
  },
  {
    id: 'foundations-1',
    code: 'FOUNDATIONS 1',
    title: 'Geography Shapes Civilization',
    subtitle: 'Foundations 1 · River valleys, steppe, highlands, coasts',
    highlights: [
      { zone: 'egypt', label: 'NILE', tone: 'sage' },
      { zone: 'swAsia', label: 'TIGRIS & EUPHRATES', tone: 'gold' },
      { zone: 'southAsia', label: 'INDUS & GANGES', tone: 'bronze' },
      { zone: 'eastAsia', label: 'YELLOW & YANGTZE', tone: 'sand' },
      { zone: 'steppe', label: 'EURASIAN STEPPE', tone: 'slate' },
      { zone: 'andes', label: 'ANDEAN HIGHLANDS', tone: 'plum' }
    ],
    points: [
      { at: [31, 26], label: 'Nile valley', note: 'flood-fed farming' },
      { at: [95, 47], label: 'steppe corridor', note: 'herding and mobility' }
    ],
    note: 'BeHistorical instructional map. River valleys, steppe, and highland zones are shown schematically to support comparison, not to mark precise boundaries.'
  },
  {
    id: 'foundations-3',
    code: 'FOUNDATIONS 3',
    title: 'Classical States and Empires, c. 200 CE',
    subtitle: 'Foundations 3 · Four answers to the same problem',
    highlights: [
      { zone: 'mediterranean', label: 'ROME', tone: 'slate', legend: 'Rome: law and expanding citizenship' },
      { zone: 'iran', label: 'PARTHIAN PERSIA', tone: 'plum', legend: 'Parthian Persia: heirs of the satrapy model' },
      { zone: 'eastAsia', label: 'HAN CHINA', tone: 'gold', legend: 'Han China: centralized bureaucracy, Mandate of Heaven' }
    ],
    flows: [
      { from: 'eastAsia', to: 'iran', label: 'Silk Roads west' },
      { from: 'iran', to: 'mediterranean', label: 'Parthia sits astride the routes between the two giants', bow: 0.35 }
    ],
    points: [
      { at: [12, 42], label: 'Rome', note: 'imperial capital', side: 'left' },
      { at: [23, 38], label: 'Athens', note: 'the polis' },
      { at: [44, 33], label: 'Ctesiphon', note: 'Parthian seat' },
      { at: [109, 34], label: 'Chang\'an', note: 'Han capital' }
    ],
    note: 'BeHistorical instructional map. Zones show the rough reach of each state at c. 200 CE, not surveyed borders; coastlines are simplified for classroom projection.'
  },
  {
    id: 'foundations-5',
    code: 'FOUNDATIONS 5',
    title: 'The Six AP World Regions at c. 1200',
    subtitle: 'Foundations 5 · Thinking like a historian',
    highlights: [
      { zone: 'eastAsia', label: 'EAST ASIA', tone: 'gold', legend: 'East Asia: Song China, Korea, Japan' },
      { zone: 'seAsia', label: 'SOUTH & SOUTHEAST ASIA', tone: 'bronze', legend: 'South & Southeast Asia: Delhi, Khmer, Srivijaya' },
      { zone: 'swAsia', label: 'DAR AL-ISLAM', tone: 'sand', legend: 'Southwest Asia & North Africa: Dar al-Islam' },
      { zone: 'westAfrica', label: 'AFRICA', tone: 'sage', legend: 'Africa: Mali, Great Zimbabwe, Swahili coast' },
      { zone: 'europe', label: 'EUROPE', tone: 'slate', legend: 'Europe: fragmented feudal states' },
      { zone: 'andes', label: 'AMERICAS', tone: 'plum', legend: 'Americas: Inca, Mexica, Mississippian' }
    ],
    note: 'BeHistorical instructional map. Regions are the AP analytic frame for c. 1200; coastlines are simplified for classroom projection.'
  },

  // ── Unit 1 ──────────────────────────────────────────────────────────────────
  {
    id: 'topic-1-5',
    code: 'Topic 1.5',
    title: 'African States and Trade Routes, c. 1200-1450',
    subtitle: 'Topic 1.5 · State building in Africa',
    highlights: [
      { zone: 'westAfrica', label: 'MALI & HAUSA STATES', tone: 'gold', legend: 'West African states on trans-Saharan routes' },
      { zone: 'ethiopia', label: 'ETHIOPIA', tone: 'bronze', legend: 'Christian Ethiopian highlands' },
      { zone: 'swahiliCoast', label: 'SWAHILI COAST', labelSide: 'right', tone: 'sage', legend: 'Swahili city-states on the Indian Ocean' },
      { zone: 'southernAfrica', label: 'GREAT ZIMBABWE', tone: 'sand', legend: 'Great Zimbabwe: interior gold plateau' }
    ],
    flows: [
      { from: 'westAfrica', to: 'northAfrica', label: 'gold north, salt south' },
      { from: 'southernAfrica', to: 'swahiliCoast', label: 'interior gold to the coast', bow: 0.3 },
      { from: 'swahiliCoast', to: 'southAsia', label: 'Indian Ocean trade' }
    ],
    points: [
      { at: [-3, 17], label: 'Timbuktu', note: 'trade and scholarship' },
      { at: [39, -20], label: 'Great Zimbabwe', note: 'stone capital' },
      { at: [39, -9], label: 'Kilwa', note: 'Swahili port', side: 'left' }
    ]
  },
  {
    id: 'topic-1-7',
    code: 'Topic 1.7',
    title: 'World Regions for Unit 1 Comparison, c. 1200-1450',
    subtitle: 'Topic 1.7 · Comparison across regions',
    highlights: [
      { zone: 'eastAsia', label: 'SONG CHINA', tone: 'gold', legend: 'Centralized bureaucracy and exams' },
      { zone: 'swAsia', label: 'DAR AL-ISLAM', tone: 'sand', legend: 'Trade, scholarship, and political fragmentation' },
      { zone: 'europe', label: 'EUROPE', tone: 'slate', legend: 'Feudal decentralization' },
      { zone: 'westAfrica', label: 'MALI', tone: 'sage', legend: 'Trade wealth and Islamic kingship' },
      { zone: 'andes', label: 'INCA', tone: 'plum', legend: 'Labor tribute without money or writing' },
      { zone: 'seAsia', label: 'KHMER & MAJAPAHIT', tone: 'bronze', legend: 'Water management and maritime tribute' }
    ]
  },

  // ── Unit 2 ──────────────────────────────────────────────────────────────────
  {
    id: 'topic-2-2',
    code: 'Topic 2.2',
    title: 'The Mongol Empire and Its Khanates',
    subtitle: 'Topic 2.2 · Conquest, connection, and the Pax Mongolica',
    highlights: [
      { zone: 'steppe', label: 'MONGOL HEARTLAND', tone: 'gold', legend: 'Mongolian steppe: the empire\'s base' },
      { zone: 'eastAsia', label: 'YUAN', tone: 'bronze', legend: 'Yuan China (Khubilai Khan)' },
      { zone: 'centralAsia', label: 'CHAGATAI', tone: 'sand', legend: 'Chagatai Khanate, Central Asia' },
      { zone: 'iran', label: 'ILKHANATE', tone: 'sage', legend: 'Ilkhanate, Persia' },
      { zone: 'easternEurope', label: 'GOLDEN HORDE', tone: 'slate', legend: 'Golden Horde, Russian steppe' }
    ],
    flows: [
      { from: 'steppe', to: 'eastAsia', label: 'conquest of China' },
      { from: 'steppe', to: 'iran', label: 'conquest of Persia', bow: 0.22 },
      { from: 'steppe', to: 'easternEurope', label: 'campaigns into Europe', bow: -0.2 },
      { from: 'eastAsia', to: 'swAsia', label: 'Pax Mongolica exchange', bow: 0.34, style: 'solid' }
    ],
    points: [
      { at: [102, 47], label: 'Karakorum', note: 'Mongol capital' },
      { at: [116, 40], label: 'Dadu / Beijing', note: 'Yuan capital' }
    ],
    note: 'BeHistorical instructional map. Khanate zones show the four divisions after 1260 schematically; coastlines are simplified for classroom projection.'
  },
  {
    id: 'topic-2-4',
    code: 'Topic 2.4',
    title: 'Trans-Saharan Routes and West African States',
    subtitle: 'Topic 2.4 · Gold, salt, and the spread of Islam',
    highlights: [
      { zone: 'westAfrica', label: 'MALI EMPIRE', tone: 'gold', legend: 'Mali: gold-producing savanna states' },
      { zone: 'northAfrica', label: 'NORTH AFRICA', tone: 'sand', legend: 'North African termini and salt sources' },
      { zone: 'swAsia', label: 'DAR AL-ISLAM', tone: 'sage', legend: 'Wider Islamic world Mali connected to' }
    ],
    flows: [
      { from: 'westAfrica', to: 'northAfrica', label: 'gold, ivory, enslaved people north' },
      { from: 'northAfrica', to: 'westAfrica', label: 'salt, cloth, books, Islam south', bow: -0.28 },
      { from: 'westAfrica', to: 'egypt', label: 'Mansa Musa\'s hajj, 1324', bow: 0.3 }
    ],
    points: [
      { at: [-3, 17], label: 'Timbuktu', note: 'Sankore scholarship' },
      { at: [-8, 12], label: 'Niani', note: 'Mali capital region' },
      { at: [3, 27], label: 'Sahara crossing', note: 'camel caravans' }
    ]
  },
  {
    id: 'topic-2-6',
    code: 'Topic 2.6',
    title: 'The Spread of the Black Death, c. 1340-1353',
    subtitle: 'Topic 2.6 · Environmental consequences of connectivity',
    highlights: [
      { zone: 'centralAsia', label: 'ORIGIN ZONE', tone: 'sand', legend: 'Central Asian plague reservoir' },
      { zone: 'swAsia', label: 'SOUTHWEST ASIA', tone: 'bronze', legend: 'Caravan and port cities struck 1347-1349' },
      { zone: 'mediterranean', label: 'MEDITERRANEAN', tone: 'gold', legend: 'Sea lanes carrying plague west' },
      { zone: 'europe', label: 'EUROPE', tone: 'plum', legend: 'Europe: roughly a third to half of people died' }
    ],
    flows: [
      { from: 'centralAsia', to: 'swAsia', label: 'along the Silk Roads' },
      { from: 'swAsia', to: 'mediterranean', label: 'Black Sea to Italian ports', bow: 0.22 },
      { from: 'mediterranean', to: 'europe', label: 'inland from the ports', bow: -0.24 },
      { from: 'mediterranean', to: 'northAfrica', label: 'into North Africa', bow: 0.3 }
    ],
    points: [
      { at: [34, 45], label: 'Caffa', note: 'siege and outbreak, 1346' },
      { at: [12, 44], label: 'Italian ports', note: 'plague enters Europe, 1347', side: 'left' }
    ],
    note: 'BeHistorical instructional map. Arrows show the broad direction and sequence of transmission, not exact routes; coastlines are simplified for classroom projection.'
  },
  {
    id: 'topic-2-6-crops',
    code: 'Topic 2.6',
    title: 'Crop Diffusion Across Afro-Eurasia, c. 1200-1450',
    subtitle: 'Topic 2.6 · The three CED crop examples',
    highlights: [
      { zone: 'seAsia', label: 'ORIGIN ZONE', tone: 'sand', legend: 'Southeast Asia: banana and fast-ripening rice homelands' },
      { zone: 'centralAfrica', label: 'BANANAS', tone: 'sage', legend: 'Bananas into tropical Africa: farmland the grain crops handled poorly' },
      { zone: 'eastAsia', label: 'NEW RICE', tone: 'gold', legend: 'New rice varieties in East Asia: more harvests from the same land' },
      { zone: 'mediterranean', label: 'CITRUS', tone: 'bronze', legend: 'Citrus around the Mediterranean: changed crops and diets' }
    ],
    flows: [
      { from: 'seAsia', to: 'swahiliCoast', label: 'bananas across the Indian Ocean', bow: 0.26 },
      { from: 'swahiliCoast', to: 'centralAfrica', label: 'inland into tropical Africa', bow: -0.18 },
      { from: 'seAsia', to: 'eastAsia', label: 'new rice varieties north', bow: -0.22 },
      { from: 'southAsia', to: 'mediterranean', label: 'citrus west through Southwest Asia', bow: 0.28 }
    ],
    points: [
      { at: [109, 13], label: 'Champa', note: 'fast-ripening rice' },
      { at: [39, -6], label: 'Swahili coast', note: 'bananas arrive by sea', side: 'left' }
    ],
    note: 'BeHistorical instructional map. Arrows show broad direction, not exact routes or dates. The CED calls this continued diffusion: banana cultivation in Africa and fast-ripening rice in China both began before 1200 and kept spreading through this period.'
  },
  {
    id: 'topic-2-7',
    code: 'Topic 2.7',
    title: 'All Three Afro-Eurasian Trade Networks, c. 1200-1450',
    subtitle: 'Topic 2.7 · Comparing the Silk Roads, Indian Ocean, and Sahara',
    // Explicit coordinates rather than named zones: the named ones put the Silk
    // Roads over Mongolia and the Indian Ocean far south of where the monsoon
    // trade ran, and their centers are inland, so every route between them
    // crossed land. Each route here follows its network: overland through the
    // Tarim and Samarkand, by sea round the Malay peninsula and the tip of
    // India, and north across the desert from the Niger bend. Every name sits
    // clear of every route line.
    highlights: [
      { zone: [86, 39, 24, 6], label: 'SILK ROADS', labelSide: 'above', tone: 'gold', legend: 'Silk Roads: overland, caravan, luxury goods' },
      { zone: [70, -1, 22, 10], label: 'INDIAN OCEAN', tone: 'slate', legend: 'Indian Ocean: monsoon sailing, bulk goods' },
      { zone: [-1, 22, 10, 9.5], label: 'TRANS-SAHARAN', labelSide: 'right', tone: 'sand', legend: 'Trans-Saharan: camel caravans, gold and salt' }
    ],
    flows: [
      { from: [108, 34], via: [[88, 41], [66, 40]], to: [39, 35], label: 'Silk Roads overland, China to the Mediterranean' },
      { from: [116, 20], via: [[108, 9], [103.2, 3.1], [96, 5.6], [80, 4.6]], to: [74.5, 12], label: 'Indian Ocean monsoon route, China to India' },
      { from: [72, 16], via: [[58, 5]], to: [43, -6], label: 'Indian Ocean monsoon route to the Swahili coast' },
      { from: [-3, 14], via: [[-3, 22]], to: [0, 30.5], label: 'Across the Sahara, the Niger bend to North Africa' }
    ]
  },

  // ── Unit 3 ──────────────────────────────────────────────────────────────────
  {
    id: 'topic-3-1',
    code: 'Topic 3.1',
    title: 'Land-Based Empires and Two Rivalries, c. 1450-1750',
    subtitle: 'Topic 3.1 · Ottoman, Safavid, Mughal, Qing, and the Kandahar and Tondibi rivalries',
    // Explicit coordinates, as for 2.7 (centre x, centre y, half-width, half-height
    // in degrees). Zones are the core of each empire,
    // schematic rather than borders (the empires' limits moved across 300
    // years). Kandahar sits on the Safavid-Mughal frontier; Tondibi is on the
    // Niger bend, the end of Morocco's 1591 crossing of the Sahara.
    highlights: [
      { zone: [31, 38.5, 15, 5], label: 'OTTOMAN', labelSide: 'above', tone: 'gold', legend: 'Ottoman: Anatolia, the Balkans, the Arab lands and North Africa' },
      { zone: [55, 32.5, 8, 5.5], label: 'SAFAVID', labelSide: 'below', tone: 'plum', legend: 'Safavid: Iran' },
      { zone: [80, 23.5, 9, 6.5], label: 'MUGHAL', labelSide: 'below', tone: 'bronze', legend: 'Mughal: northern India, then most of the subcontinent' },
      { zone: [110, 34, 13, 8], label: 'QING', labelSide: 'above', tone: 'slate', legend: 'Qing (Manchu): China, then the steppe frontier' },
      { zone: [-6, 32, 5, 3], label: 'MOROCCO', labelSide: 'above', tone: 'sage', legend: 'Morocco: crossed the Sahara with firearms in 1591' },
      { zone: [0, 15.5, 9, 3], label: 'SONGHAI', labelSide: 'below', tone: 'sand', legend: 'Songhai: the Niger bend, broken at Tondibi' }
    ],
    flows: [
      { from: [-8, 31.6], via: [[-4, 24]], to: [0.3, 16.8], label: 'Morocco\'s 1591 expedition across the Sahara' }
    ],
    points: [
      { at: [28.98, 41.0], label: 'Constantinople', note: 'taken 1453' },
      { at: [65.7, 31.6], label: 'Kandahar', note: 'Safavid-Mughal frontier' },
      { at: [0.3, 16.8], label: 'Tondibi', note: '1591' }
    ],
    note: 'BeHistorical instructional map. Empire zones show each core region, not borders, which moved over 300 years; coastlines are simplified for classroom projection.'
  },

  // ── Unit 4 ──────────────────────────────────────────────────────────────────
  {
    id: 'topic-4-7',
    code: 'Topic 4.7',
    title: 'Who Belonged, Who Rose, Who Was Squeezed, 1492 to 1722',
    subtitle: 'Topic 4.7 \u00b7 Changing social hierarchies',
    // Rebuilt 2026-10-18 from the 4.7 story: the cases of the three Key
    // Concepts, colored by kind. The old map ("Colonial Social Hierarchies and
    // Coerced Labor") showed the mita, plantation slavery and the Middle
    // Passage, which are 4.4's labor and slavery material, and no 4.7 case.
    highlights: [
      { zone: [-5.5, 40, 6.5, 5], tone: 'gold', opacity: 0.85 },
      { zone: [22.94, 40.64, 3.6, 2.8], tone: 'gold', opacity: 0.85 },
      { zone: [77.5, 27.5, 6, 5], tone: 'gold', opacity: 0.85 },
      { zone: [116.4, 39.9, 6, 4.6], tone: 'plum', opacity: 0.85 },
      { zone: [-99.13, 19.43, 6, 4.4], tone: 'plum', opacity: 0.85 },
      { zone: [33, 39.5, 6, 3.6], tone: 'sage', opacity: 0.85 },
      { zone: [37.6, 55.75, 7, 4.6], tone: 'sage', opacity: 0.85 },
      { zone: [2.13, 48.8, 3.6, 2.8], tone: 'sage', opacity: 0.85 },
      { zone: [-1.5, 52, 3.4, 3], tone: 'sage', opacity: 0.85 }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'Who could belong: pushed out, welcomed, or used' },
      { kind: 'area', tone: 'plum', text: 'New elites made by conquest and trade' },
      { kind: 'area', tone: 'sage', text: 'Old elites squeezed by stronger rulers, or winning' }
    ],
    points: [
      { at: [2.13, 48.8], label: 'Versailles', note: 'court, 1682', side: 'right' },
      { at: [-1.5, 52.0], label: 'England', note: 'Parliament limits the crown, 1688', side: 'left' },
      { at: [-4.5, 40.0], label: 'Spain and Portugal', note: 'Jews pushed out, 1492 to 1497', side: 'left' },
      { at: [37.6, 55.75], label: 'Russia', note: 'Table of Ranks, 1722', side: 'right' },
      { at: [22.94, 40.64], label: 'Salonica', note: 'refugees settle, 1490s', side: 'left' },
      { at: [33.0, 39.5], label: 'Anatolia', note: 'timars become tax farms', side: 'right' },
      { at: [77.5, 27.2], label: 'Mughal India', note: 'jizya ended 1564, back 1679', side: 'right' },
      { at: [116.4, 39.9], label: 'Beijing', note: 'Qing banners, from 1644', side: 'right' },
      { at: [-99.13, 19.43], label: 'Mexico City', note: 'casta ranking, 1700s', side: 'left' }
    ],
    note: 'BeHistorical instructional map. Shaded areas and dots mark regions, not borders, and coastlines are simplified for classroom projection.'
  },

  // ── Unit 5 ──────────────────────────────────────────────────────────────────
  {
    id: 'topic-5-1',
    code: 'Topic 5.1',
    title: 'Where the Ideas Traveled, and Where Rights Reached, 1750 to 1900',
    subtitle: 'Topic 5.1 · The Enlightenment and its effects over time',
    highlights: [
      { zone: 'westernEurope', label: 'FRANCE', tone: 'bronze', legend: 'Salons and the Encyclopédie, 1751 to 1772' },
      { zone: 'britain', label: 'BRITAIN', tone: 'gold', legend: 'Locke, 1689; abolition society, 1787' },
      { zone: 'easternEurope', label: 'AUSTRIA AND RUSSIA', labelSide: 'right', tone: 'sand', legend: 'Serfdom ends: Austria 1848, Russia 1861' },
      { zone: 'unitedStates', label: 'UNITED STATES', tone: 'slate', legend: 'Women\'s rights convention, Seneca Falls, 1848' },
      { zone: 'brazil', label: 'BRAZIL', tone: 'plum', legend: 'Last in the Americas to end slavery, 1888' }
    ],
    flows: [
      { from: 'westernEurope', to: [-74.07, 4.71], label: 'ideas cross the Atlantic', bow: 0.22 },
      { from: 'britain', to: 'unitedStates', label: 'antislavery and rights networks', bow: -0.16 }
    ],
    points: [
      { at: [2.35, 48.86], label: 'Paris', note: 'salons, 1700s' },
      { at: [-74.07, 4.71], label: 'Bogotá', note: 'rights printed, 1793 or 1794', side: 'left' },
      { at: [-76.8, 42.9], label: 'Seneca Falls', note: '1848', side: 'left' }
    ],
    note: 'Regions are approximate. Dates mark when an idea was published, a right was demanded, or a right was won there.'
  },
  {
    id: 'topic-5-2',
    code: 'Topic 5.2',
    title: 'Revolutions and New Nations, 1775 to 1878',
    subtitle: 'Topic 5.2 · Nationalism and revolutions, 1750 to 1900',
    highlights: [
      { zone: [-76, 38.5, 7, 6.5], label: 'UNITED STATES', tone: 'gold', legend: 'American Revolution, 1775 to 1783' },
      { zone: [2.5, 46.5, 3.5, 3], label: 'FRANCE', tone: 'bronze', legend: 'French Revolution, 1789 to 1799' },
      { zone: [-72.5, 19, 2.6, 1.6], label: 'HAITI', labelSide: 'right', tone: 'plum', legend: 'Haitian Revolution, 1791 to 1804' },
      { zone: [-101, 21, 8, 6], label: 'MEXICO', labelSide: 'left', tone: 'sand' },
      { zone: [-67, -10, 12, 21], label: 'SPANISH AMERICA', labelSide: 'left', tone: 'sand', legend: 'Spanish American independence, 1810 to 1826' },
      { zone: [12.5, 43, 2.6, 3], label: 'ITALY', tone: 'sage', legend: 'Italy united, 1861; Rome added, 1870' },
      { zone: [11, 51.5, 3.6, 2.6], label: 'GERMANY', labelSide: 'above', tone: 'slate', legend: 'German Empire proclaimed, 1871' },
      { zone: [22, 42, 3.6, 3], label: 'BALKANS', labelSide: 'right', tone: 'sky', legend: 'Greece 1830; Serbia, Romania, Montenegro 1878' }
    ],
    flows: [
      { from: [-76, 38.5], to: [2.5, 46.5], label: 'war debt', bow: -0.18 },
      { from: [2.5, 46.5], to: [-72.5, 19], label: 'the declaration claimed', bow: 0.2 },
      { from: [-72.5, 19], to: [-66.9, 9], label: 'Haiti arms Bolívar, 1816', bow: -0.3 }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'American Revolution, 1775 to 1783' },
      { kind: 'area', tone: 'bronze', text: 'French Revolution, 1789 to 1799' },
      { kind: 'area', tone: 'plum', text: 'Haitian Revolution, 1791 to 1804' },
      { kind: 'area', tone: 'sand', text: 'Spanish American independence, 1810 to 1826' },
      { kind: 'area', tone: 'sage', text: 'Italy united, 1861; Rome added, 1870' },
      { kind: 'area', tone: 'slate', text: 'German Empire proclaimed, 1871' },
      { kind: 'area', tone: 'sky', text: 'Greece 1830; Serbia, Romania, Montenegro 1878' },
      { kind: 'flow', step: 1, text: 'war debt' },
      { kind: 'flow', step: 2, text: 'the declaration claimed' },
      { kind: 'flow', step: 3, text: 'Haiti arms Bolívar, 1816' }
    ],
    note: 'Regions are approximate. The numbered arrows are links in the chain of revolutions; Italy, Germany and the Balkans mark new states that nationalism made.'
  },
  {
    id: 'topic-5-3',
    code: 'Topic 5.3',
    title: 'Britain and the Resources It Reached, c. 1700 to 1800',
    subtitle: 'Topic 5.3 · Industrial Revolution begins',
    highlights: [
      { zone: 'britain', label: 'BRITAIN', labelSide: 'left', tone: 'gold', legend: 'Britain: coal, iron and waterways at home' },
      { zone: [-66, 13, 9, 5], label: 'CARIBBEAN AND SOUTH AMERICA', labelSide: 'left', tone: 'bronze', legend: 'Cotton grown by enslaved people, by the 1780s' },
      { zone: [-87, 33, 8, 4], label: 'US SOUTH', labelSide: 'left', tone: 'sand', legend: 'Cotton grown by enslaved people, more and more after the 1790s' },
      { zone: [22, 60, 9, 4], label: 'SWEDEN AND RUSSIA', labelSide: 'right', tone: 'slate', legend: 'Iron from Sweden, later Russia' }
    ],
    flows: [
      { from: [-66, 13], to: [-3, 53], label: 'cotton, 1780s', bow: 0.18 },
      { from: [-87, 33], to: [-3, 53], label: 'cotton, after 1790s', bow: -0.2 },
      { from: [22, 60], to: [-1, 54], label: 'iron', bow: -0.25 }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'Britain: coal, iron and waterways at home' },
      { kind: 'area', tone: 'bronze', text: 'Cotton grown by enslaved people, by the 1780s' },
      { kind: 'area', tone: 'sand', text: 'Cotton grown by enslaved people, after the 1790s' },
      { kind: 'area', tone: 'slate', text: 'Iron from Sweden, later Russia' },
      { kind: 'flow', step: 1, text: 'cotton, 1780s' },
      { kind: 'flow', step: 2, text: 'cotton, after 1790s' },
      { kind: 'flow', step: 3, text: 'iron' }
    ],
    points: [
      { at: [-2.24, 53.48], label: 'Manchester', note: 'cotton mills', side: 'right' }
    ],
    note: 'Regions are approximate. The arrows show resources Britain brought in from abroad; Britain\'s own coalfields, rivers and canals are too small to draw at this scale.'
  },
  {
    id: 'topic-5-4',
    code: 'Topic 5.4',
    title: 'Where the Factory Went, and Who Kept Making Goods, 1750 to 1900',
    subtitle: 'Topic 5.4 · Industrialization spreads',
    highlights: [
      { zone: 'britain', label: 'BRITAIN', labelSide: 'left', tone: 'gold', legend: 'Britain: where the factory began, 1770s' },
      { zone: [-73, 42, 5, 3], label: 'US NORTHEAST', labelSide: 'left', tone: 'bronze', legend: 'Factory methods arrive' },
      { zone: [7, 51, 5, 3], label: 'BELGIUM AND GERMAN STATES', tone: 'bronze', legend: 'Factory methods arrive' },
      { zone: [38, 48, 5, 3], label: 'RUSSIA', labelSide: 'right', tone: 'bronze', legend: 'Factory methods arrive' },
      { zone: [136, 35, 5, 3], label: 'JAPAN', labelSide: 'right', tone: 'bronze', legend: 'Factory methods arrive' },
      { zone: 'southAsia', label: 'INDIA', labelSide: 'left', tone: 'slate', legend: 'Kept making goods, much of it by hand; share fell' },
      { zone: 'eastAsia', label: 'CHINA', tone: 'slate', legend: 'Kept making goods, much of it by hand; share fell' },
      { zone: [37, 35, 3, 2.5], label: 'SYRIA (OTTOMAN)', labelSide: 'left', tone: 'slate', legend: 'Kept making goods, much of it by hand; share fell' }
    ],
    flows: [
      { from: [-2, 54], to: [-71.4, 41.9], label: '1790s', bow: 0.18 },
      { from: [-2, 54], to: [5.6, 50.6], label: '1810s to 1830s', bow: -0.3 },
      { from: [-2, 54], to: [37.8, 48], label: '1870s', bow: -0.22 },
      { from: [-2, 54], to: [135.5, 34.7], label: '1880s', bow: -0.3 }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'Britain: where the factory began, 1770s' },
      { kind: 'area', tone: 'bronze', text: 'Factory methods arrive' },
      { kind: 'area', tone: 'slate', text: 'Kept making goods, much of it by hand; share fell' },
      { kind: 'flow', step: 1, text: 'United States, 1790s' },
      { kind: 'flow', step: 2, text: 'Belgium and German states, 1810s to 1830s' },
      { kind: 'flow', step: 3, text: 'Russia, 1870s' },
      { kind: 'flow', step: 4, text: 'Japan, 1880s' }
    ],
    note: 'Regions are approximate. Each date is the decade of the case this topic uses, not the first factory there; an arrow is not a route. France is not drawn separately.'
  },
  {
    id: 'topic-5-5',
    code: 'Topic 5.5',
    title: 'Power and Reach, 1830 to 1904',
    subtitle: 'Topic 5.5 · Technology of the Industrial Age',
    highlights: [
      { zone: 'britain', label: 'BRITAIN', labelSide: 'left', tone: 'gold', legend: 'Coal: about 225 million tons mined in 1900' },
      { zone: [-78.5, 41, 4, 2.4], label: 'PENNSYLVANIA', labelSide: 'above', tone: 'bronze', legend: 'Oil from 1859' }
    ],
    flows: [
      { from: [-95.9, 41.3], to: [-121.5, 38.6], label: 'Across the US, 1869', bow: -0.25 },
      { from: [37.6, 55.8], to: [131.9, 43.1], label: 'Trans-Siberian, 1891 to 1904', bow: -0.12 },
      { from: [-10.3, 51.9], to: [-53.4, 47.9], label: 'Atlantic cable, 1866', bow: 0.18 },
      { from: [-1, 50.8], to: [72.8, 19], label: 'By steamship through Suez, from 1869', bow: 0.22 }
    ],
    points: [
      { at: [-79.7, 41.6], label: 'Titusville' },
      { at: [72.8, 19], label: 'Bombay', note: 'first train, 1853' }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'Britain: about 225 million tons of coal in 1900' },
      { kind: 'area', tone: 'bronze', text: 'Pennsylvania: oil from 1859, at Titusville' },
      { kind: 'flow', step: 1, text: 'Railroad across the United States, 1869' },
      { kind: 'flow', step: 2, text: 'Trans-Siberian Railway, 1891 to 1904' },
      { kind: 'flow', step: 3, text: 'Telegraph cable across the Atlantic, 1866' },
      { kind: 'flow', step: 4, text: 'Steamships through the Suez Canal, from 1869' }
    ],
    note: 'Each arrow joins the two ends of a line, cable or voyage; it is not the exact path. Regions are approximate.'
  },
  {
    // The combined lesson for Topics 5.5 and 5.7 (docs/claude/combined-lessons.md).
    // Its file is keyed on the internal id; the map prints only the topic numbers.
    id: 'topic-5-57',
    code: 'Topics 5.5 and 5.7',
    title: 'Power, Reach and Money, 1846 to 1900',
    subtitle: 'Topics 5.5 and 5.7 \u00b7 Power, Money, and Markets',
    highlights: [
      { zone: 'britain', label: 'BRITAIN', labelSide: 'left', tone: 'gold', legend: 'Britain: 225 million tons of coal in 1900; Corn Laws repealed, 1846' },
      { zone: [-78.5, 41, 4, 2.4], label: 'PENNSYLVANIA', labelSide: 'above', tone: 'bronze', legend: 'Pennsylvania: oil from 1859' },
      { zone: [10.5, 51.5, 3.2, 2.4], label: 'GERMANY', labelSide: 'right', tone: 'slate', legend: 'Germany: tariffs back on grain from 1879' },
      { zone: [118.5, 27, 4.5, 6.5], label: 'HONG KONG & SHANGHAI', labelSide: 'right', tone: 'sage', legend: 'Hong Kong and Shanghai: HSBC opens, 1865' }
    ],
    flows: [
      { from: [-95.9, 41.3], to: [-121.5, 38.6], label: 'Across the US, 1869', bow: -0.25 },
      { from: [-10.3, 51.9], to: [-53.4, 47.9], label: 'Atlantic cable, 1866', bow: 0.18 },
      { from: [-1, 50.8], to: [72.8, 19], label: 'By steamship through Suez, from 1869', bow: 0.22 },
      { from: [116, 26], to: [3, 52.5], label: '1865', bow: -0.18 }
    ],
    points: [
      { at: [-79.7, 41.6], label: 'Titusville' },
      { at: [72.8, 19], label: 'Bombay', note: 'cable, 1870' }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'Britain: coal; Corn Laws repealed, 1846' },
      { kind: 'area', tone: 'bronze', text: 'Pennsylvania: oil from 1859, at Titusville' },
      { kind: 'area', tone: 'slate', text: 'Germany: tariffs back on grain and iron from 1879' },
      { kind: 'area', tone: 'sage', text: 'Hong Kong and Shanghai: HSBC opens, 1865' },
      { kind: 'flow', step: 1, text: 'Railroad across the United States, 1869' },
      { kind: 'flow', step: 2, text: 'Telegraph cable across the Atlantic, 1866' },
      { kind: 'flow', step: 3, text: 'Steamships through the Suez Canal, from 1869' },
      { kind: 'flow', step: 4, text: 'HSBC opens an office in London, 1865' }
    ],
    note: 'Each arrow joins two places; it is not the exact path. Regions are approximate.'
  },
  {
    // The combined lesson for Topics 5.8 and 5.9, closing with 5.10
    // (docs/claude/combined-lessons.md). Its file is keyed on the internal id;
    // the map prints only the topic numbers.
    id: 'topic-5-89',
    code: 'Topics 5.8 and 5.9, with 5.10',
    title: 'Industrial Society and Calls for Change, 1773 to 1906',
    subtitle: 'Topics 5.8 and 5.9, with 5.10 \u00b7 Industrial Society and Calls for Change',
    highlights: [
      { zone: 'britain', label: 'BRITAIN', labelSide: 'left', tone: 'gold', legend: 'Britain: more than half in towns by 1851; unions, Chartists, reforms' },
      { zone: 'unitedStates', label: 'UNITED STATES', tone: 'sand', legend: 'United States: Manhattan about 1.4 million people by 1890' },
      { zone: [11, 51, 5, 3.6], label: 'GERMANY', labelSide: 'right', tone: 'slate', legend: 'Germany: workers\u2019 party; insurance laws, 1883 to 1889' },
      { zone: 'anatolia', label: 'OTTOMAN EMPIRE', labelSide: 'left', tone: 'plum', legend: 'Ottoman Empire: Tanzimat reforms from 1839; parliament shut, 1878' },
      { zone: 'eastAsia', label: 'QING CHINA', tone: 'sage', legend: 'Qing China: Self-Strengthening from the 1860s; reforms stopped, 1898' }
    ],
    points: [
      { at: [-2.24, 53.48], label: 'Manchester', note: '300,000+ people by 1851', side: 'left' },
      { at: [-0.13, 51.51], label: 'London', note: 'sewers after 1858', side: 'left' },
      { at: [-74.0, 40.71], label: 'New York', note: 'Riis, 1890' },
      { at: [29, 41], label: 'Istanbul', note: 'the sultan' },
      { at: [116.4, 39.9], label: 'Beijing', note: 'the Qing court' }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'Britain: half in towns by 1851; unions legal from 1824' },
      { kind: 'area', tone: 'sand', text: 'United States: Manhattan about 1.4 million by 1890' },
      { kind: 'area', tone: 'slate', text: 'Germany: socialist meetings banned, 1878 to 1890' },
      { kind: 'area', tone: 'plum', text: 'Ottoman Empire: Tanzimat from 1839; parliament shut, 1878' },
      { kind: 'area', tone: 'sage', text: 'Qing China: Self-Strengthening; reforms stopped, 1898' }
    ],
    note: 'The map shows only the places this lesson names. Regions are approximate.'
  },
  {
    id: 'topic-5-6',
    code: 'Topic 5.6',
    title: 'Two States Build Industry, 1820s to 1895',
    subtitle: 'Topic 5.6 · Industrialization: Government\u2019s Role',
    highlights: [
      { zone: 'egypt', label: 'EGYPT', labelSide: 'left', tone: 'gold', legend: 'Egypt: state cotton mills and an army' },
      { zone: [38, 34.5, 4, 3], label: 'SYRIA', labelSide: 'right', tone: 'sand', legend: 'Syria: taken by Egypt in 1831, lost in 1840' },
      { zone: 'japan', label: 'JAPAN', labelSide: 'right', tone: 'sage', legend: 'Japan: Meiji reforms, railways and mills' },
      { zone: 'korea', label: 'KOREA', labelSide: 'left', tone: 'slate', legend: 'Korea: China gives up its claim, 1895' },
      { zone: [121, 23.7, 2.6, 2.6], label: 'TAIWAN', labelSide: 'right', tone: 'bronze', legend: 'Taiwan: given to Japan, 1895' }
    ],
    flows: [
      { from: [30.5, 28], to: [39, 36], label: '1831', bow: 0.3 },
      { from: [136, 34.5], to: [121, 23.7], label: '1895', bow: -0.2 }
    ],
    points: [
      { at: [29, 41], label: 'Istanbul', note: 'the sultan' },
      { at: [139.7, 35.7], label: 'Tokyo', note: 'Perry, 1853' }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'Egypt under Muhammad Ali: state cotton mills, an army' },
      { kind: 'area', tone: 'sand', text: 'Syria: taken by Egypt in 1831, lost in 1840' },
      { kind: 'flow', step: 1, text: 'Egypt\u2019s army invades Syria, 1831' },
      { kind: 'area', tone: 'sage', text: 'Japan: Perry, 1853; reform, railways and mills from 1868' },
      { kind: 'flow', step: 2, text: 'Japan defeats China and takes Taiwan, 1895' },
      { kind: 'area', tone: 'bronze', text: 'Taiwan: given to Japan by China in 1895, and kept' },
      { kind: 'area', tone: 'slate', text: 'Korea: China gives up its claim, 1895' }
    ],
    note: 'Arrows join two places; they are not exact routes. Regions are approximate.'
  },
  {
    id: 'topic-5-7',
    code: 'Topic 5.7',
    title: 'Trade and Money, 1838 to 1900',
    subtitle: 'Topic 5.7 \u00b7 Economic Developments and Innovations in the Industrial Age',
    highlights: [
      { zone: 'britain', label: 'BRITAIN', labelSide: 'left', tone: 'gold', legend: 'Britain: Corn Laws repealed, 1846; free trade' },
      { zone: [2.5, 46.5, 4.2, 3], label: 'FRANCE', labelSide: 'left', tone: 'sand', legend: 'France: trade treaty with Britain, 1860' },
      { zone: [10.5, 51.5, 3.2, 2.4], label: 'GERMANY', labelSide: 'right', tone: 'slate', legend: 'Germany: tariffs back from 1879' },
      { zone: 'unitedStates', label: 'UNITED STATES', tone: 'plum', legend: 'United States: high tariffs on factory goods' },
      { zone: [118.5, 27, 4.5, 6.5], label: 'HONG KONG & SHANGHAI', labelSide: 'right', tone: 'sage', legend: 'Hong Kong and Shanghai: HSBC opens, 1865' }
    ],
    flows: [
      { from: [116, 26], to: [3, 52.5], label: '1865', bow: -0.18 },
      { from: [-6, 55], to: [-80, 40], label: '1886', bow: 0.2 }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'Britain: Corn Laws repealed, 1846; free trade by 1860' },
      { kind: 'area', tone: 'sand', text: 'France: Britain and France cut tariffs, 1860' },
      { kind: 'area', tone: 'slate', text: 'Germany: tariffs back on grain and iron from 1879' },
      { kind: 'area', tone: 'sage', text: 'Hong Kong and Shanghai: HSBC opens, 1865' },
      { kind: 'flow', step: 1, text: 'HSBC opens an office in London, 1865' },
      { kind: 'flow', step: 2, text: 'Lever registers Sunlight Soap in the U.S., 1886' },
      { kind: 'area', tone: 'plum', text: 'United States: high tariffs on factory goods from 1861' }
    ],
    note: 'Arrows join two places; they are not exact routes. Regions are approximate.'
  },
  {
    id: 'topic-5-8',
    code: 'Topic 5.8',
    title: 'Calls for Change, 1799 to 1906',
    subtitle: 'Topic 5.8 \u00b7 Reactions to the Industrial Economy from 1750 to 1900',
    highlights: [
      { zone: 'britain', label: 'BRITAIN', labelSide: 'left', tone: 'gold', legend: 'Britain: union ban lifted, 1824; Chartists, 1838 to 1848; Labour, 1906' },
      { zone: [11, 52, 3.4, 2.6], label: 'GERMANY', labelSide: 'right', tone: 'slate', legend: 'Germany: socialist party banned, 1878 to 1890; insurance laws, 1883 to 1889' },
      { zone: 'anatolia', label: 'OTTOMAN EMPIRE', labelSide: 'right', tone: 'sand', legend: 'Ottoman Empire: Tanzimat reforms from 1839; parliament shut, 1878' },
      { zone: 'eastAsia', label: 'QING CHINA', tone: 'sage', legend: 'Qing China: Self-Strengthening from the 1860s; reforms stopped, 1898' },
      { zone: 'japan', label: 'JAPAN', labelSide: 'right', tone: 'plum', legend: 'Japan: industrialized from 1868 (Topic 5.6)' }
    ],
    flows: [
      { from: [-4, 55], to: [114, 26], label: '1839', bow: -0.3 },
      { from: [137, 36], to: [121, 37], label: '1894', bow: -0.2 }
    ],
    points: [
      { at: [-2.24, 53.48], label: 'Manchester', note: 'Engels, 1845', side: 'left' },
      { at: [29, 41], label: 'Istanbul', note: 'the sultan' },
      { at: [116.4, 39.9], label: 'Beijing', note: 'the Qing court' }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'Britain: union ban lifted, 1824; Chartists, 1838 to 1848; Labour, 1906' },
      { kind: 'area', tone: 'slate', text: 'Germany: socialists banned, 1878 to 1890; insurance laws, 1883 to 1889' },
      { kind: 'area', tone: 'sand', text: 'Ottoman Empire: Tanzimat reforms from 1839; parliament shut, 1878' },
      { kind: 'area', tone: 'sage', text: 'Qing China: Self-Strengthening, 1860s to 1895; reforms stopped, 1898' },
      { kind: 'area', tone: 'plum', text: 'Japan: industrialized from 1868 (Topic 5.6)' },
      { kind: 'flow', step: 1, text: 'Britain at war with China, 1839 to 1842 (Unit 6)' },
      { kind: 'flow', step: 2, text: 'Japan defeats China\u2019s new navy, 1894 to 1895' }
    ],
    note: 'Arrows join two places; they are not exact routes. Regions are approximate.'
  },
  {
    id: 'topic-5-9',
    code: 'Topic 5.9',
    title: 'Industrial Cities, 1773 to 1900',
    subtitle: 'Topic 5.9 \u00b7 Society and the Industrial Age',
    highlights: [
      { zone: 'britain', label: 'BRITAIN', labelSide: 'left', tone: 'gold', legend: 'England and Wales: more than half in towns by 1851' },
      { zone: 'unitedStates', label: 'UNITED STATES', tone: 'sand', legend: 'United States: Manhattan about 1.4 million people by 1890' },
      { zone: 'japan', label: 'JAPAN', labelSide: 'right', tone: 'sage', legend: 'Japan: about 62 percent of private factory workers women, 1900' }
    ],
    points: [
      { at: [-2.24, 53.48], label: 'Manchester', note: '300,000+ people by 1851', side: 'left' },
      { at: [-0.13, 51.51], label: 'London', note: 'cholera, Broad Street, 1854' },
      { at: [-74.0, 40.71], label: 'New York', note: 'Riis, 1890' }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'England and Wales: more than half in towns by 1851' },
      { kind: 'area', tone: 'sand', text: 'United States: Manhattan about 1.4 million people by 1890' },
      { kind: 'area', tone: 'sage', text: 'Japan: about 62 percent of private factory workers women, 1900' }
    ],
    note: 'The map shows only the places this topic names. Regions are approximate.'
  },
  {
    id: 'topic-5-10',
    code: 'Topic 5.10',
    title: 'Deep Change, Uneven Reach, 1750 to 1900',
    subtitle: 'Topic 5.10 \u00b7 Continuity and Change in the Industrial Age',
    highlights: [
      { zone: 'britain', label: 'BRITAIN', labelSide: 'left', tone: 'gold', legend: 'Britain: under 2% of world manufacturing (1750), a fifth (1860)' },
      { zone: 'unitedStates', label: 'UNITED STATES', tone: 'sand', legend: 'United States: coast-to-coast railroad, 1869; two in five farm, 1900' },
      { zone: 'russia', label: 'RUSSIA', tone: 'slate', legend: 'Russia: 27 km of railway (1840), more than 53,000 (1900)' },
      { zone: 'southAsia', label: 'INDIA', labelSide: 'left', tone: 'sage', legend: 'India: first train, 1853; about two-thirds farm (1901 census)' },
      { zone: 'eastAsia', label: 'CHINA', tone: 'plum', legend: 'China: a third of world manufacturing (1750), about 6% (1900)' }
    ],
    flows: [
      { from: [-87.6, 41.9], to: [-3, 53.4], label: 'wheat', bow: -0.25 }
    ],
    points: [
      { at: [-87.6, 41.9], label: 'Chicago', note: 'wheat by rail' },
      { at: [-2.98, 53.41], label: 'Liverpool', note: 'wheat by steamship', side: 'left' }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'Britain: under 2% of world manufacturing (1750), a fifth (1860)' },
      { kind: 'area', tone: 'sand', text: 'United States: coast-to-coast railroad, 1869; two in five farm, 1900' },
      { kind: 'area', tone: 'slate', text: 'Russia: 27 km of railway (1840), more than 53,000 (1900)' },
      { kind: 'area', tone: 'sage', text: 'India: first train, 1853; about two-thirds farm (1901 census)' },
      { kind: 'area', tone: 'plum', text: 'China: a third of world manufacturing (1750), about 6% (1900)' },
      { kind: 'flow', step: 1, text: 'Wheat, Chicago to Liverpool: price gap 57.6% (1870), 15.6% (1913)' }
    ],
    note: 'The map shows only the places this topic names. Shares are historians\u2019 estimates. Regions are approximate.'
  },

  // Combined lesson 6.12 (Topics 6.1 and 6.2; docs/TOPIC-6-12-STORY-DRAFT.md): both
  // halves on one map, where the arguments were made and where land was taken.
  {
    id: 'topic-6-12',
    code: 'Topics 6.1 and 6.2',
    title: 'Where Empire Was Sold, and Where It Was Taken, 1799 to 1908',
    subtitle: 'Topics 6.1 and 6.2 \u00b7 Reasons and Roads to Empire',
    highlights: [
      { zone: 'southAsia', label: 'INDIA', labelSide: 'left', tone: 'bronze', legend: 'Road 1 \u00b7 India: government replaces company, 1858' },
      { zone: 'indonesia', label: 'DUTCH EAST INDIES', tone: 'sage', legend: 'Road 1 \u00b7 Dutch East Indies: state replaces company, 1799' },
      { zone: 'centralAfrica', label: 'CONGO', tone: 'plum', legend: 'Road 1 \u00b7 Congo: a king\u2019s state, 1885; Belgium\u2019s, 1908' },
      { zone: 'westAfrica', label: 'WEST AFRICA', labelSide: 'left', tone: 'sand', legend: 'Road 3 \u00b7 West Africa: French and British treaties and wars' },
      { zone: 'newZealand', label: 'NEW ZEALAND', labelSide: 'left', tone: 'gold', legend: 'Road 4 \u00b7 New Zealand: British settler colony after 1840' },
      { zone: 'centralAsia', label: 'CENTRAL ASIA', labelSide: 'above', tone: 'slate', legend: 'Road 5 \u00b7 Central Asia: Russia conquers neighbors, 1865 to 1876' }
    ],
    flows: [
      { from: [2.35, 48.86], to: [46.9, -19], label: 'a vote, then an army' }
    ],
    points: [
      { at: [2.35, 48.86], label: 'Paris', note: 'Ferry\u2019s speech, 1885', side: 'left' },
      { at: [13.4, 52.52], label: 'Berlin', note: 'conference, 1884 to 1885' },
      { at: [46.9, -19], label: 'Madagascar', note: 'French colony, 1896', side: 'right' },
      { at: [121.0, 23.7], label: 'Taiwan', note: 'to Japan, 1895' },
      { at: [121.0, 14.6], label: 'Philippines', note: 'to the United States, 1898', side: 'right' },
      { at: [142.5, 43.2], label: 'Hokkaido', note: 'Japanese settlers from 1869' },
      { at: [-110, 37], label: 'American West', note: 'U.S. expansion, 1803 to 1848' }
    ],
    legend: [
      { kind: 'area', tone: 'bronze', text: 'Road 1 \u00b7 India: government replaces company, 1858' },
      { kind: 'area', tone: 'sage', text: 'Road 1 \u00b7 Dutch East Indies: state replaces company, 1799' },
      { kind: 'area', tone: 'plum', text: 'Road 1 \u00b7 Congo: a king\u2019s state, 1885; Belgium\u2019s, 1908' },
      { kind: 'area', tone: 'sand', text: 'Road 3 \u00b7 West Africa: French and British treaties and wars' },
      { kind: 'area', tone: 'gold', text: 'Road 4 \u00b7 New Zealand: British settler colony after 1840' },
      { kind: 'area', tone: 'slate', text: 'Road 5 \u00b7 Central Asia: Russia conquers neighbors, 1865 to 1876' },
      { kind: 'flow', step: 1, text: 'Road 3 \u00b7 Paris to Madagascar: war money, 1885; conquest, 1895' }
    ],
    note: 'Other dots: Road 2, Taiwan and the Philippines; Road 5, Hokkaido and the American West. The arrow joins two places; it is not a route. Shaded regions are approximate.'
  },

  // Combined lesson 6.45 (Topics 6.4 and 6.5; docs/TOPIC-6-45-STORY-DRAFT.md): what
  // each place sold, and who set the terms, on one map.
  {
    id: 'topic-6-45',
    code: 'Topics 6.4 and 6.5',
    title: 'What the Land Gave, Who Set the Terms, 1750 to 1900',
    subtitle: 'Topics 6.4 and 6.5 \u00b7 What the Land Gave, Who Set the Terms',
    highlights: [
      { zone: 'egypt', label: 'COTTON', tone: 'gold', legend: 'Egypt, cotton: loans and debt, then British occupation, 1882' },
      { zone: 'nigerDelta', label: 'PALM OIL', labelSide: 'left', tone: 'sage', legend: 'Niger Delta, palm oil: British firms, then force, 1887' },
      { zone: 'riverPlate', label: 'MEAT', labelSide: 'left', tone: 'plum', legend: 'Argentina and Uruguay, meat: independent; British money' },
      { zone: [-76.3, -12.5, 2.6, 5.5], label: 'GUANO', labelSide: 'left', tone: 'slate', legend: 'Peru, guano: its own government controlled the sale' },
      { zone: 'eastAsia', label: 'TEA', tone: 'sand', legend: 'China, tea: Opium Wars and unequal treaties' },
      { zone: 'southAsia', label: 'OPIUM, COTTON', labelSide: 'below', tone: 'bronze', legend: 'India, opium and cotton: ruled by the British' }
    ],
    points: [
      { at: [-0.12, 51.5], label: 'Britain', note: 'factories, cities, banks', side: 'left' },
      { at: [-60.0, -3.1], label: 'Amazon', note: 'rubber, wild trees', side: 'right' },
      { at: [21.5, -1.5], label: 'Congo basin', note: 'rubber, wild vines', side: 'right' },
      { at: [24.77, -28.74], label: 'Kimberley', note: 'diamonds, from 1871', side: 'right' },
      { at: [113.26, 23.13], label: 'Canton', note: 'opium seized, 1839', side: 'right' },
      { at: [-58.38, -34.6], label: 'Buenos Aires', note: 'docks, 1887 to 1897', side: 'right' }
    ],
    flows: [
      { from: 'southAsia', to: 'eastAsia', label: 'opium to China', bow: 0.2 },
      { from: 'britain', to: 'riverPlate', label: 'British money', bow: 0.18 },
      { from: 'egypt', to: [2.6, 47.6], label: 'cotton to Britain', bow: -0.2 },
      { from: 'nigerDelta', to: [-1.6, 47], label: 'palm oil to Britain', bow: 0.12 }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'Egypt: debt, then British occupation, 1882' },
      { kind: 'area', tone: 'sage', text: 'Niger Delta: British protectorate, 1885' },
      { kind: 'area', tone: 'plum', text: 'Argentina, Uruguay: independent; British money' },
      { kind: 'area', tone: 'slate', text: 'Peru: its government controlled guano sales' },
      { kind: 'area', tone: 'sand', text: 'China: not a colony; unequal treaties' },
      { kind: 'area', tone: 'bronze', text: 'India: ruled by the British' },
      { kind: 'flow', step: 1, text: 'Opium from British India to China' },
      { kind: 'flow', step: 2, text: 'British money to Argentina' },
      { kind: 'flow', step: 3, text: 'Egyptian cotton to Britain' },
      { kind: 'flow', step: 4, text: 'Palm oil to Britain' }
    ],
    note: 'Labels in capitals name what each place sold. Arrows join two places; they are not routes. Shaded regions mark places, not borders, and are approximate.'
  },

  // Combined lesson 6.67 (Topics 6.6 and 6.7, with 6.8;
  // docs/TOPIC-6-67-STORY-DRAFT.md): who decided, and where the walls went up.
  {
    id: 'topic-6-67',
    code: 'Topics 6.6 and 6.7, with 6.8',
    title: 'Who Moved, Who Decided, and the Walls, 1750 to 1901',
    subtitle: 'Topics 6.6, 6.7 and 6.8 \u00b7 People on the Move',
    highlights: [
      { zone: [-102.5, 39, 22.5, 7], label: 'U.S. 1875, 1882', labelSide: 'below', tone: 'slate', legend: 'United States: Page Act 1875, Chinese Exclusion Act 1882' },
      { zone: [-104, 57, 17, 4.5], label: 'Canada 1885', labelSide: 'above', tone: 'slate', legend: 'Canada: a $50 head tax on Chinese immigrants, 1885' },
      { zone: [30.5, -28.8, 3.2, 2.6], label: 'Natal 1897', labelSide: 'right', tone: 'slate', legend: 'Natal: a European-language test, 1897' },
      { zone: 'australia', label: 'Australia 1855, 1901', tone: 'slate', legend: 'Victoria: a tax on Chinese, 1855. Australia: dictation test, 1901' }
    ],
    points: [
      { at: [112.8, 22.25], label: 'Taishan', note: 'wives stayed', side: 'right' },
      { at: [13.7, 37.6], label: 'Sicily', note: 'wives stayed', side: 'right' },
      { at: [-122.4, 37.8], label: 'San Francisco', note: 'arrow 3 arrives here', side: 'left' },
      { at: [-61.5, 10.6], label: 'Trinidad', side: 'left' },
      { at: [-82.4, 23.1], label: 'Cuba', side: 'right' },
      { at: [-74, 40.7], label: 'New York', side: 'right' },
      { at: [-58.38, -34.6], label: 'Buenos Aires', side: 'left' }
    ],
    flows: [
      { from: [-8, 53.3], to: [-70.5, 42.2], tone: 'sky', label: 'Irish to New York', bow: -0.12 },
      { from: [9, 44.4], to: [-55.8, -31.6], tone: 'sky', label: 'Italians to Buenos Aires', bow: 0.1 },
      { from: [112.8, 22.25], to: [179, 33], tone: 'sky', label: 'Chinese to San Francisco', bow: -0.12 },
      { from: [88.36, 22.57], to: [-58, 9.4], via: [[24, -43], [-12, -14]], tone: 'bronze', label: 'Indians to Trinidad' },
      { from: [112.8, 22.25], to: [-78.8, 22], via: [[28, -26], [-5, 3]], tone: 'bronze', label: 'Chinese to Cuba' },
      { from: [3, 6.4], to: [-38.5, -13], tone: 'plum', label: 'Enslaved Africans to Brazil', bow: 0.15 },
      { from: [-0.1, 51.5], to: [148, -33.9], via: [[18, -30], [100, -31]], tone: 'plum', label: 'Convicts to Australia' },
      // Arrow 3 again, coming in from the left edge (no label, so no second badge).
      { from: [-180, 33], to: [-126.5, 37.4], tone: 'sky', bow: -0.06 }
    ],
    legend: [
      { kind: 'flow', step: 1, tone: 'sky', text: 'Irish to New York: chose' },
      { kind: 'flow', step: 2, tone: 'sky', text: 'Italians to Buenos Aires: chose' },
      { kind: 'flow', step: 3, tone: 'sky', text: 'Chinese to San Francisco: chose, many in debt' },
      { kind: 'flow', step: 4, tone: 'bronze', text: 'Indians to Trinidad, from 1845: a contract' },
      { kind: 'flow', step: 5, tone: 'bronze', text: 'Chinese to Cuba, from 1847: a contract' },
      { kind: 'flow', step: 6, tone: 'plum', text: 'Enslaved Africans to Brazil: forced' },
      { kind: 'flow', step: 7, tone: 'plum', text: 'Convicts to Australia, to 1868: forced' },
      { kind: 'area', tone: 'slate', text: 'Grey: a wall of law, with its year' }
    ],
    note: 'Arrows join two places; they are not routes. Arrow 3 crosses the Pacific: the right edge and the left edge are the same ocean.'
  },
  // ── Unit 6 ──────────────────────────────────────────────────────────────────
  {
    id: 'topic-6-1',
    code: 'Topic 6.1',
    title: 'Arguments for Empire: Where Made, Where Aimed, 1795 to 1899',
    subtitle: 'Topic 6.1 \u00b7 Rationales for Imperialism',
    highlights: [
      { zone: 'southAsia', label: 'INDIA', labelSide: 'left', tone: 'sage', legend: 'India: Macaulay argues for English-language schools, 1835' },
      { zone: 'seAsia', label: 'VIETNAM', tone: 'plum', legend: 'Vietnam: French and Spanish warships, 1858' },
      { zone: 'eastAsia', label: 'CHINA', tone: 'slate', legend: 'China: Bülow demands Germany\u2019s \u201cplace in the sun,\u201d 1897' },
      { zone: 'philippines', label: 'PHILIPPINES', labelSide: 'right', tone: 'gold', legend: 'Philippines: Kipling urges the United States to rule, 1899' },
      { zone: 'southernAfrica', label: 'SOUTHERN AFRICA', tone: 'sand', legend: 'Southern Africa: Rhodes makes a diamond fortune, from the 1870s' }
    ],
    flows: [
      { from: [2.35, 48.86], to: [46.9, -19], label: 'Madagascar money, 1885' },
      { from: [13.4, 52.52], to: [118, 34], label: 'Bülow, 1897', bow: -0.2 }
    ],
    points: [
      { at: [2.35, 48.86], label: 'Paris', note: 'Ferry and Clemenceau, 1885' },
      { at: [13.4, 52.52], label: 'Berlin', note: 'Bülow, 1897' },
      { at: [-0.13, 51.51], label: 'London', note: 'missionary societies, 1795 and 1799', side: 'left' },
      { at: [46.9, -19], label: 'Madagascar', note: 'France at war, 1883 to 1885' }
    ],
    legend: [
      { kind: 'area', tone: 'sage', text: 'India: Macaulay argues for English-language schools, 1835' },
      { kind: 'area', tone: 'plum', text: 'Vietnam: French and Spanish warships, 1858' },
      { kind: 'area', tone: 'slate', text: 'China: Bülow demands Germany\u2019s \u201cplace in the sun,\u201d 1897' },
      { kind: 'area', tone: 'gold', text: 'Philippines: Kipling urges the United States to rule, 1899' },
      { kind: 'area', tone: 'sand', text: 'Southern Africa: Rhodes makes a diamond fortune, from the 1870s' },
      { kind: 'flow', step: 1, text: 'Paris to Madagascar: Ferry urges a vote for war money, 1885' },
      { kind: 'flow', step: 2, text: 'Berlin to China: Bülow\u2019s speech on German claims in China, 1897' }
    ],
    note: 'The map shows only the places this topic names. Arrows join two places; they are not routes. Regions are approximate.'
  },
  // Rebuilt 2026-12-13 from the approved 6.5 story (docs/TOPIC-6-5-STORY-DRAFT.md):
  // the four cases and their flows. Brazil's coffee and the Ottoman debt are
  // not cases in the story (the Ottoman debt is one clause in the notes), so
  // they are gone; India and the Niger Delta are in.
  {
    id: 'topic-6-5',
    code: 'Topic 6.5',
    title: 'Who Set the Terms? 1750 to 1900',
    subtitle: 'Topic 6.5 \u00b7 Economic Imperialism',
    highlights: [
      { zone: 'eastAsia', label: 'CHINA', tone: 'plum', legend: 'China: not a colony; Opium Wars and unequal treaties' },
      { zone: 'southAsia', label: 'INDIA', tone: 'bronze', legend: 'India: ruled by the British; opium grown in Bengal' },
      { zone: 'riverPlate', label: 'ARGENTINA', labelSide: 'left', tone: 'gold', legend: 'Argentina: not a colony; British money built its docks' },
      { zone: 'egypt', label: 'EGYPT', tone: 'sand', legend: 'Egypt: Ottoman province, not a colony; occupied by Britain from 1882' },
      { zone: 'nigerDelta', label: 'NIGER DELTA', labelSide: 'left', tone: 'sage', legend: 'Niger Delta: British protectorate from 1885; Jaja exiled, 1887' },
      { zone: 'britain', label: 'BRITAIN', tone: 'slate', legend: 'Britain: factories, banks, ships and markets' }
    ],
    points: [
      { at: [88.36, 22.57], label: 'Calcutta', note: 'Opium auctions', side: 'left' },
      { at: [113.26, 23.13], label: 'Canton, Hong Kong', note: 'Opium seized, 1839', side: 'right' },
      { at: [-58.38, -34.6], label: 'Buenos Aires', note: 'Docks built 1887 to 1897', side: 'right' },
      { at: [7.55, 4.51], label: 'Opobo', note: 'Jaja\u2019s trading state', side: 'right' }
    ],
    flows: [
      { from: 'southAsia', to: 'eastAsia', label: 'opium to China', bow: 0.2 },
      { from: 'britain', to: 'riverPlate', label: 'British money', bow: 0.18 },
      { from: 'egypt', to: 'britain', label: 'cotton to Britain', bow: -0.2 },
      { from: 'nigerDelta', to: 'britain', label: 'palm oil to Britain', bow: 0.12 }
    ],
    legend: [
      { kind: 'area', tone: 'plum', text: 'China: not a colony' },
      { kind: 'area', tone: 'bronze', text: 'India: ruled by the British' },
      { kind: 'area', tone: 'gold', text: 'Argentina: not a colony' },
      { kind: 'area', tone: 'sand', text: 'Egypt: not a colony; occupied by Britain, 1882' },
      { kind: 'area', tone: 'sage', text: 'Niger Delta: British protectorate, 1885' },
      { kind: 'area', tone: 'slate', text: 'Britain: where the arrows start and end' },
      { kind: 'flow', step: 1, text: 'Opium from British India to China' },
      { kind: 'flow', step: 2, text: 'British money to Argentina' },
      { kind: 'flow', step: 3, text: 'Egyptian cotton to Britain' },
      { kind: 'flow', step: 4, text: 'Palm oil to Britain' }
    ],
    note: 'The map shows only the places this topic names. Arrows join two places; they are not routes. Shaded regions mark places, not borders, and are approximate.'
  },
  // Rebuilt 2026-12-14 from the 6.6 story (docs/TOPIC-6-6-STORY-DRAFT.md): one
  // arrow per migration the story tells, coloured by who decided (gold chose,
  // bronze a contract, plum enslaved, slate sentenced). The old map ran to 1914,
  // added pogroms and gold rushes the story does not teach, and drew a Pacific
  // crossing the long way round the world; the Pacific arrows now leave the
  // right edge, which is the same ocean as the left.
  {
    id: 'topic-6-6',
    code: 'Topic 6.6',
    title: 'Who Moved, and Who Decided? 1750 to 1900',
    subtitle: 'Topic 6.6 \u00b7 Causes of Migration',
    points: [
      { at: [-74, 40.7], label: 'New York', side: 'left' },
      { at: [-58.38, -34.6], label: 'Buenos Aires', side: 'left' },
      { at: [-157.9, 21.3], label: 'Hawaii', note: 'arrow 5 arrives here', side: 'right' },
      { at: [-77.1, -12], label: 'Peru', note: 'arrow 9 arrives here', side: 'left' },
      { at: [57.5, -20.2], label: 'Mauritius', side: 'right' },
      { at: [113.5, 22.2], label: 'Macao', side: 'right' },
      { at: [88.36, 22.57], label: 'Calcutta', side: 'left' },
      { at: [151.2, -33.9], label: 'Sydney', side: 'right' }
    ],
    flows: [
      { from: [-8, 53.3], to: [-74, 40.7], tone: 'sky', label: 'Irish to the United States', bow: -0.12 },
      { from: [9, 44.4], to: [-58.38, -34.6], tone: 'sky', label: 'Italians to Argentina', bow: 0.1 },
      { from: [35.8, 33.9], to: [-46.6, -23.5], tone: 'sky', label: 'Lebanese to the Americas', bow: 0.18 },
      { from: [-0.1, 51.5], to: [151.2, -33.9], via: [[18, -30], [100, -31]], tone: 'slate', label: 'Convicts to Australia' },
      { from: [132.5, 34.4], to: [179, 22], tone: 'bronze', label: 'Japanese to Hawaii', bow: 0.15 },
      { from: [88.36, 22.57], to: [57.5, -20.2], tone: 'bronze', label: 'Indians to Mauritius', bow: -0.25 },
      { from: [88.36, 22.57], to: [-61.5, 10.6], via: [[22, -31], [-15, -8]], tone: 'bronze', label: 'Indians to Trinidad and British Guiana' },
      { from: [113.5, 22.2], to: [-82.4, 23.1], via: [[28, -26], [-5, 3]], tone: 'bronze', label: 'Chinese to Cuba' },
      { from: [113.5, 22.2], to: [179, -8], tone: 'bronze', label: 'Chinese to Peru', bow: -0.12 },
      { from: [3, 6.4], to: [-38.5, -13], tone: 'plum', label: 'Enslaved Africans to Brazil', bow: 0.15 }
    ],
    legend: [
      { kind: 'flow', step: 1, tone: 'sky', text: 'Irish to the United States: chose' },
      { kind: 'flow', step: 2, tone: 'sky', text: 'Italians to Argentina: chose; many came home' },
      { kind: 'flow', step: 3, tone: 'sky', text: 'Lebanese to the Americas: chose; many came home' },
      { kind: 'flow', step: 4, tone: 'slate', text: 'Convicts to Australia, 1788 to 1868: sentenced' },
      { kind: 'flow', step: 5, tone: 'bronze', text: 'Japanese to Hawaii: three-year contracts' },
      { kind: 'flow', step: 6, tone: 'bronze', text: 'Indians to Mauritius: five-year contracts' },
      { kind: 'flow', step: 7, tone: 'bronze', text: 'Indians to the Caribbean: five-year contracts' },
      { kind: 'flow', step: 8, tone: 'bronze', text: 'Chinese to Cuba: eight years; many tricked' },
      { kind: 'flow', step: 9, tone: 'bronze', text: 'Chinese to Peru: eight years; many tricked' },
      { kind: 'flow', step: 10, tone: 'plum', text: 'Enslaved Africans to Brazil after 1807' }
    ],
    note: 'Blue: chose. Bronze: a contract. Plum: enslaved. Slate: sentenced. Arrows join two places; they are not routes. Arrows 5 and 9 cross the Pacific: the map\u2019s right edge and left edge are the same ocean.'
  },
  // Rebuilt 2026-12-15 from the 6.7 story (docs/TOPIC-6-7-STORY-DRAFT.md):
  // blue arrows from a home society to the enclave the story tells, grey areas
  // for the walls of law with their years, and the two home villages the story
  // follows, so both ends of the journey are on the map. The old map ran to
  // 1914 and drew diaspora zones the story does not teach (East Africa).
  {
    id: 'topic-6-7',
    code: 'Topic 6.7',
    title: 'Enclaves and Walls of Law, 1845 to 1901',
    subtitle: 'Topic 6.7 \u00b7 Effects of Migration',
    highlights: [
      { zone: 'unitedStates', label: 'United States 1875, 1882', tone: 'slate', legend: 'United States: Page Act 1875, Chinese Exclusion Act 1882' },
      { zone: 'canada', label: 'Canada 1885', labelSide: 'above', tone: 'slate', legend: 'Canada: a $50 head tax on Chinese immigrants, 1885' },
      { zone: 'southernAfrica', label: 'Natal 1897', tone: 'slate', legend: 'Natal: a European-language test, 1897' },
      { zone: 'australia', label: 'Australia 1855, 1901', tone: 'slate', legend: 'Victoria: a tax on Chinese, 1855. Australia: dictation test, 1901' }
    ],
    points: [
      { at: [112.8, 22.25], label: 'Taishan', note: 'wives stayed', side: 'right' },
      { at: [13.7, 37.6], label: 'Sicily', note: 'wives stayed', side: 'right' },
      { at: [-122.4, 37.8], label: 'San Francisco', note: 'arrow 1 arrives here', side: 'right' },
      { at: [103.85, 1.29], label: 'Singapore', side: 'left' },
      { at: [-61.5, 10.6], label: 'Trinidad', side: 'left' },
      { at: [31.0, -29.86], label: 'Natal', side: 'right' },
      { at: [-71.06, 42.36], label: 'Boston', side: 'right' },
      { at: [-74, 40.7], label: 'New York', side: 'left' },
      { at: [-58.38, -34.6], label: 'Buenos Aires', side: 'left' }
    ],
    flows: [
      { from: [112.8, 22.25], to: [179, 33], tone: 'sky', label: 'Chinese to San Francisco', bow: -0.12 },
      { from: [112.8, 22.25], to: [103.85, 1.29], tone: 'sky', label: 'Chinese to Singapore', bow: 0.2 },
      { from: [88.36, 22.57], to: [-61.5, 10.6], via: [[24, -43], [-12, -14]], tone: 'sky', label: 'Indians to Trinidad, from 1845' },
      { from: [80.27, 13.08], to: [31.0, -29.86], tone: 'sky', label: 'Indians to Natal, from 1860', bow: 0.15 },
      { from: [-8, 53.3], to: [-71.06, 42.36], tone: 'sky', label: 'Irish to Boston and New York', bow: -0.12 },
      { from: [13.7, 37.6], to: [-74, 40.7], tone: 'sky', label: 'Italians to New York', bow: -0.08 },
      { from: [9, 44.4], to: [-58.38, -34.6], tone: 'sky', label: 'Italians to Buenos Aires', bow: 0.1 }
    ],
    legend: [
      { kind: 'flow', step: 1, tone: 'sky', text: 'Chinese to San Francisco: Chinatown' },
      { kind: 'flow', step: 2, tone: 'sky', text: 'Chinese to Singapore: clan associations' },
      { kind: 'flow', step: 3, tone: 'sky', text: 'Indians to Trinidad, from 1845: Hosay' },
      { kind: 'flow', step: 4, tone: 'sky', text: 'Indians to Natal, from 1860' },
      { kind: 'flow', step: 5, tone: 'sky', text: 'Irish to Boston and New York: parishes' },
      { kind: 'flow', step: 6, tone: 'sky', text: 'Italians to New York: festivals' },
      { kind: 'flow', step: 7, tone: 'sky', text: 'Italians to Buenos Aires: mutual aid' },
      { kind: 'area', tone: 'slate', text: 'Grey: a wall of law, with its year' }
    ],
    note: 'Blue arrows join a home society to an enclave; they are not routes. Grey areas passed laws against Asian migrants, in the years shown. Arrow 1 crosses the Pacific: the right edge and the left edge are the same ocean.'
  },
  // Built 2026-12-15 from the 6.8 story (docs/TOPIC-6-8-STORY-DRAFT.md): the
  // unit's capstone, so one colour per effect the story weighs (bronze new
  // rulers, green (sage) the world economy in lands that kept their own governments, plum pushback, blue
  // people on the move), on places Topics 6.2 to 6.7 already taught. The old
  // entry used the Commons world map of 1898 and a caption naming template
  // categories.
  {
    id: 'topic-6-8',
    code: 'Topic 6.8',
    title: 'Four Effects of Imperialism, 1750 to 1900',
    subtitle: 'Topic 6.8 · Causation in the Imperial Age',
    highlights: [
      { zone: 'southAsia', label: 'INDIA', tone: 'bronze', legend: 'New rulers: British India' },
      { zone: 'centralAfrica', label: 'CONGO', tone: 'bronze', legend: 'New rulers: King Leopold’s Congo' },
      { zone: 'eastAsia', label: 'CHINA', tone: 'sage', legend: 'World economy, own government: China' },
      { zone: 'riverPlate', label: 'ARGENTINA', labelSide: 'left', tone: 'sage', legend: 'World economy, own government: Argentina' },
      { zone: 'ethiopia', label: 'ETHIOPIA', labelSide: 'right', tone: 'plum', legend: 'Pushback: independent after Adwa, 1896' }
    ],
    points: [
      { at: [-2.98, 53.41], label: 'Liverpool', note: 'raw goods in', side: 'left' },
      { at: [4.40, 51.22], label: 'Antwerp', side: 'right' },
      { at: [72.88, 19.08], label: 'Bombay', note: 'Congress, 1885', side: 'left' },
      { at: [-122.4, 37.8], label: 'San Francisco', note: 'Chinatown', side: 'right' },
      { at: [-61.5, 10.6], label: 'Trinidad', side: 'left' }
    ],
    flows: [
      { from: 'centralAfrica', to: 'westernEurope', tone: 'sage', label: 'Congo rubber to Antwerp', bow: -0.15 },
      { from: 'riverPlate', to: 'britain', tone: 'sage', label: 'Argentine beef to Britain', bow: 0.18 },
      { from: [88.36, 22.57], to: [-61.5, 10.6], via: [[24, -43], [-12, -14]], tone: 'sky', label: 'Indians to Trinidad' },
      { from: [112.8, 22.25], to: [179, 33], tone: 'sky', label: 'Chinese to San Francisco', bow: -0.12 },
      { from: [-9.6, 52.6], to: [-74, 40.7], tone: 'sky', label: 'Irish to the United States', bow: -0.12 }
    ],
    legend: [
      { kind: 'area', tone: 'bronze', text: 'Bronze: new rulers' },
      { kind: 'area', tone: 'sage', text: 'Green: the world economy reached it; it kept its own government' },
      { kind: 'area', tone: 'plum', text: 'Plum: pushback kept a state' },
      { kind: 'flow', step: 1, tone: 'sage', text: 'Congo rubber to Antwerp' },
      { kind: 'flow', step: 2, tone: 'sage', text: 'Argentine beef to Britain' },
      { kind: 'flow', step: 3, tone: 'sky', text: 'Indians to Trinidad' },
      { kind: 'flow', step: 4, tone: 'sky', text: 'Chinese to San Francisco' },
      { kind: 'flow', step: 5, tone: 'sky', text: 'Irish to the United States' }
    ],
    note: 'One colour for each effect: bronze new rulers, green the world economy, plum pushback, blue people on the move. Arrows join two places; they are not routes. Arrow 4 crosses the Pacific: the right edge and the left edge are the same ocean.'
  },

  // ── Unit 8 ──────────────────────────────────────────────────────────────────
  {
    id: 'topic-8-7',
    code: 'Topic 8.7',
    title: 'Three Answers, Nine Countries',
    subtitle: 'Nonviolence, military rule and attacks on civilians, 1906 to 2001',
    // Beside Chile, not on top of it: the country is one of the topic's three answers.
    legendX: 720,
    outlines: 'countries',
    highlights: [
      { zone: [24.5, -29, 9, 7], countries: ['South Africa'], label: '', tone: 'sage' },
      { zone: [-98, 39, 30, 14], countries: ['United States of America'], label: '', tone: 'sage' },
      { zone: [-71, -35, 8, 22], countries: ['Chile'], label: '', tone: 'bronze' },
      { zone: [-3.7, 40, 8, 6], countries: ['Spain'], label: '', tone: 'bronze' },
      { zone: [32.4, 1.3, 4, 4], countries: ['Uganda'], label: '', tone: 'bronze' },
      { zone: [-75, -9.5, 8, 10], countries: ['Peru'], label: '', tone: 'plum' }
    ],
    points: [
      { at: [24.5, -30], label: 'South Africa', note: 'Gandhi 1906, Mandela 1952', side: 'right', labelAt: [42, -36], dot: 0 },
      { at: [-98, 41], label: 'United States', note: 'Montgomery, 1955', side: 'left', labelAt: [-108, 42], dot: 0 },
      { at: [-70.7, -33.4], label: 'Santiago, Chile', note: '11 September 1973', side: 'left', labelAt: [-84, -34] },
      { at: [-4, 40], label: 'Spain', note: 'Franco, 1939 to 1975', side: 'left', labelAt: [-20, 36], dot: 0 },
      { at: [32.4, 1.3], label: 'Uganda', note: 'Amin, 1971 to 1979', side: 'left', labelAt: [6, 3], dot: 0 },
      { at: [-75, -10], label: 'Peru', note: 'Shining Path, from 1980', side: 'left', labelAt: [-92, -10], dot: 0 },
      { at: [-84.1, 9.9], label: 'San José, Costa Rica', note: 'gives up its army, 1948', side: 'left', labelAt: [-96, 10] },
      { at: [-1.3, 51.4], label: 'Greenham Common', note: 'England, 1982', side: 'left', labelAt: [-16, 55] },
      { at: [36.8, -1.3], label: 'Nairobi, Kenya', note: '7 August 1998', side: 'right', labelAt: [50, -4] },
      { at: [-74, 40.7], label: 'New York', note: '11 September 2001', side: 'right', labelAt: [-62, 42] },
      { at: [-77, 38.9], label: 'Washington', note: '1976 and 2001', side: 'right', labelAt: [-62, 30] }
    ],
    legend: [
      { kind: 'area', tone: 'sage', text: 'Nonviolent protest' },
      { kind: 'area', tone: 'bronze', text: 'Military rule' },
      { kind: 'area', tone: 'plum', text: 'A movement that attacked civilians' },
      { kind: 'dot', text: 'One event' }
    ],
    note: 'BeHistorical instructional map, drawn from modern outlines. Each place stands for an event in the lesson, not for everything that happened there.'
  },
  {
    id: 'topic-8-8',
    code: 'Topic 8.8',
    title: 'The End of the Cold War, 1979-1991',
    subtitle: 'Topic 8.8 · Geography of collapse',
    highlights: [
      { zone: 'russia', label: 'SOVIET UNION', tone: 'plum', legend: 'Soviet Union: perestroika and dissolution, 1991' },
      { zone: 'easternEurope', label: 'EASTERN BLOC', tone: 'slate', legend: 'Eastern bloc revolutions, 1989' },
      { zone: 'centralAsia', label: 'AFGHANISTAN', tone: 'sand', legend: 'Soviet-Afghan War, 1979-1989' },
      { zone: 'unitedStates', label: 'UNITED STATES', tone: 'gold', legend: 'US arms buildup and summit diplomacy' },
      { zone: 'eastAsia', label: 'CHINA', tone: 'bronze', legend: 'Chinese market reforms without political change' }
    ],
    flows: [
      { from: 'centralAsia', to: 'russia', label: 'withdrawal, 1989' },
      { from: 'unitedStates', to: 'russia', label: 'summits and arms treaties', bow: 0.22, style: 'solid' }
    ],
    points: [
      { at: [13, 52], label: 'Berlin', note: 'the Wall falls, Nov 1989' }
    ]
  },
  {
    id: 'topic-8-9',
    code: 'Topic 8.9',
    title: 'Cold War Effects Across Hemispheres, 1945-1991',
    subtitle: 'Topic 8.9 · Causation in the age of the Cold War',
    highlights: [
      { zone: 'unitedStates', label: 'UNITED STATES', tone: 'gold', legend: 'US bloc and containment' },
      { zone: 'russia', label: 'SOVIET UNION', tone: 'plum', legend: 'Soviet bloc' },
      { zone: 'eastAsia', label: 'KOREA & VIETNAM', tone: 'bronze', legend: 'Hot wars in Korea and Vietnam' },
      { zone: 'centralAfrica', label: 'AFRICAN PROXY WARS', tone: 'sage', legend: 'Angola, Congo, and the Horn' },
      { zone: 'caribbean', label: 'CUBA', tone: 'sand', legend: 'Cuba, 1959-1962' },
      { zone: 'southAsia', label: 'NON-ALIGNED', tone: 'slate', legend: 'Non-Aligned Movement' }
    ],
    flows: [
      { from: 'unitedStates', to: 'eastAsia', label: 'US intervention', bow: 0.2 },
      { from: 'russia', to: 'centralAfrica', label: 'Soviet and Cuban support', bow: -0.18 },
      { from: 'caribbean', to: 'centralAfrica', label: 'Cuban troops to Angola', bow: 0.16 }
    ]
  },

  // ── Unit 9 ──────────────────────────────────────────────────────────────────
  {
    id: 'topic-9-1',
    code: 'Topic 9.1',
    title: 'Global Technology and Exchange After 1900',
    subtitle: 'Topic 9.1 · Advances in technology and exchange',
    highlights: [
      { zone: 'unitedStates', label: 'RESEARCH & ENERGY', tone: 'gold', legend: 'US research, oil, and mass communication' },
      { zone: 'mexico', label: 'GREEN REVOLUTION', tone: 'sage', legend: 'Green Revolution wheat breeding in Mexico' },
      { zone: 'southAsia', label: 'GREEN REVOLUTION', tone: 'sage', legend: 'High-yield seed adoption in India' },
      { zone: 'swAsia', label: 'OIL', tone: 'bronze', legend: 'Persian Gulf oil reshaping global energy' },
      { zone: 'eastAsia', label: 'MANUFACTURING', tone: 'sand', legend: 'East Asian electronics and shipping' }
    ],
    flows: [
      { from: 'mexico', to: 'southAsia', label: 'Green Revolution seeds and methods', bow: 0.24 },
      { from: 'swAsia', to: 'eastAsia', label: 'oil to industrial economies', bow: -0.16 }
    ]
  },
  {
    id: 'topic-9-2',
    code: 'Topic 9.2',
    title: 'Disease, Medicine, and Population After 1900',
    subtitle: 'Topic 9.2 · Technological advances and their limits',
    highlights: [
      { zone: 'unitedStates', label: '1918 INFLUENZA', tone: 'plum', legend: '1918 influenza pandemic, worldwide' },
      { zone: 'europe', label: '1918 INFLUENZA', tone: 'plum', legend: 'Wartime troop movements spread influenza' },
      { zone: 'centralAfrica', label: 'MALARIA & HIV', tone: 'sage', legend: 'Malaria belt; later HIV/AIDS epidemic' },
      { zone: 'southAsia', label: 'SMALLPOX ERADICATION', tone: 'gold', legend: 'Smallpox eradication campaign, ended 1977-1980' },
      { zone: 'eastAsia', label: 'AGING POPULATIONS', tone: 'sand', legend: 'Longer lives and aging populations' }
    ],
    flows: [
      { from: 'unitedStates', to: 'europe', label: 'influenza travels with troops, 1918' },
      { from: 'europe', to: 'southAsia', label: 'pandemic reaches South Asia', bow: 0.2 }
    ]
  },
  {
    id: 'topic-9-3',
    code: 'Topic 9.3',
    title: 'Environmental Change and Resource Competition After 1900',
    subtitle: 'Topic 9.3 · Debates about the environment',
    highlights: [
      { zone: 'brazil', label: 'DEFORESTATION', tone: 'sage', legend: 'Amazon deforestation' },
      { zone: 'centralAsia', label: 'ARAL SEA', tone: 'sand', legend: 'Aral Sea drained by irrigation' },
      { zone: 'eastAsia', label: 'INDUSTRIAL EMISSIONS', tone: 'plum', legend: 'Coal-fired industrial growth and air quality' },
      { zone: 'unitedStates', label: 'HIGH CONSUMPTION', tone: 'gold', legend: 'High per-person energy consumption' },
      { zone: 'indianOcean', label: 'RISING SEAS', tone: 'slate', legend: 'Low-lying coasts and island states at risk' }
    ],
    flows: [
      { from: 'unitedStates', to: 'eastAsia', label: 'emissions are global, not local', bow: 0.2, style: 'solid' }
    ]
  },
  {
    id: 'topic-9-4',
    code: 'Topic 9.4',
    title: 'Economics in the Global Age',
    subtitle: 'Topic 9.4 · Liberalization, trade blocs, and supply chains',
    highlights: [
      { zone: 'unitedStates', label: 'NAFTA', tone: 'gold', legend: 'NAFTA, 1994: US, Canada, Mexico' },
      { zone: 'mexico', label: 'MAQUILADORAS', tone: 'sand', legend: 'Mexican assembly plants for export' },
      { zone: 'europe', label: 'EUROPEAN UNION', tone: 'slate', legend: 'European Union single market' },
      { zone: 'eastAsia', label: 'FACTORY OF THE WORLD', tone: 'bronze', legend: 'Chinese manufacturing after 1978 reforms' },
      { zone: 'seAsia', label: 'ASEAN', tone: 'sage', legend: 'ASEAN export economies' },
      { zone: 'southAsia', label: 'SERVICES', tone: 'plum', legend: 'Indian liberalization and service exports' }
    ],
    flows: [
      { from: 'eastAsia', to: 'unitedStates', label: 'containerized manufactures', bow: 0.26 },
      { from: 'unitedStates', to: 'eastAsia', label: 'capital and orders', bow: -0.26 }
    ]
  },
  {
    id: 'topic-9-5',
    code: 'Topic 9.5',
    title: 'Calls for Reform and Responses After 1900',
    subtitle: 'Topic 9.5 · Rights, law, and political participation',
    highlights: [
      { zone: 'southernAfrica', label: 'END OF APARTHEID', tone: 'sage', legend: 'South Africa: apartheid dismantled, 1990-1994' },
      { zone: 'unitedStates', label: 'CIVIL RIGHTS LAW', tone: 'gold', legend: 'US civil rights and voting rights legislation' },
      { zone: 'eastAfrica', label: 'GREEN BELT MOVEMENT', tone: 'bronze', legend: 'Kenya: Wangari Maathai\'s Green Belt Movement' },
      { zone: 'southAsia', label: 'EDUCATION & SUFFRAGE', tone: 'plum', legend: 'Mass suffrage and expanding schooling' },
      { zone: 'westernEurope', label: 'WOMEN\'S SUFFRAGE', tone: 'slate', legend: 'European suffrage and equal-pay campaigns' },
      { zone: 'southAmerica', label: 'LAND & LABOR', tone: 'sand', legend: 'Latin American land and labor reform' }
    ]
  },
  {
    id: 'topic-9-6',
    code: 'Topic 9.6',
    title: 'Globalized Culture After 1900',
    subtitle: 'Topic 9.6 · Media, sport, and consumer culture',
    highlights: [
      { zone: 'unitedStates', label: 'FILM & MUSIC EXPORT', tone: 'gold', legend: 'Hollywood, jazz, rock, and hip-hop' },
      { zone: 'southAsia', label: 'BOLLYWOOD', tone: 'bronze', legend: 'Indian film industry\'s global audience' },
      { zone: 'eastAsia', label: 'K-POP & ANIME', tone: 'plum', legend: 'Korean and Japanese popular culture' },
      { zone: 'westAfrica', label: 'AFROBEAT', tone: 'sage', legend: 'West African popular music' },
      { zone: 'brazil', label: 'FOOTBALL', tone: 'sand', legend: 'Football as a global common language' },
      { zone: 'europe', label: 'BROADCAST NETWORKS', tone: 'slate', legend: 'European broadcasting and the Olympics' }
    ],
    flows: [
      { from: 'unitedStates', to: 'europe', label: 'media exports' },
      { from: 'southAsia', to: 'eastAfrica', label: 'film circulates south-south', bow: 0.2 },
      { from: 'eastAsia', to: 'unitedStates', label: 'cultural flows are two-way', bow: 0.3 }
    ]
  },
  {
    id: 'topic-9-7',
    code: 'Topic 9.7',
    title: 'Resistance to Globalization After 1900',
    subtitle: 'Topic 9.7 · Protest, critique, and backlash',
    highlights: [
      { zone: 'unitedStates', label: 'SEATTLE 1999', tone: 'gold', legend: 'WTO protests, Seattle, 1999' },
      { zone: 'mexico', label: 'ZAPATISTAS 1994', tone: 'sand', legend: 'Zapatista rising against NAFTA, 1994' },
      { zone: 'brazil', label: 'PORTO ALEGRE', tone: 'sage', legend: 'World Social Forum, Porto Alegre, 2001' },
      { zone: 'westernEurope', label: 'FARM & LABOR PROTEST', tone: 'slate', legend: 'European farm and labor mobilization' },
      { zone: 'southAsia', label: 'ANTI-DAM MOVEMENTS', tone: 'bronze', legend: 'Narmada and other development protests' }
    ],
    flows: [
      { from: 'mexico', to: 'unitedStates', label: 'networked protest movements' },
      { from: 'brazil', to: 'westernEurope', label: 'transnational activist networks', bow: 0.22 }
    ]
  },
  {
    id: 'topic-9-8',
    code: 'Topic 9.8',
    title: 'Institutions in a Globalized World',
    subtitle: 'Topic 9.8 · The UN and the international order',
    highlights: [
      { zone: 'unitedStates', label: 'UN HEADQUARTERS', tone: 'gold', legend: 'United Nations, founded 1945' },
      { zone: 'westernEurope', label: 'EU & NATO', tone: 'slate', legend: 'European Union, NATO, and The Hague courts' },
      { zone: 'centralAfrica', label: 'PEACEKEEPING', tone: 'sage', legend: 'UN peacekeeping deployments' },
      { zone: 'swAsia', label: 'PEACEKEEPING', tone: 'sage', legend: 'Mandates and peacekeeping in Southwest Asia' },
      { zone: 'eastAsia', label: 'SECURITY COUNCIL', tone: 'bronze', legend: 'Permanent Security Council members' },
      { zone: 'southAmerica', label: 'REGIONAL BLOCS', tone: 'sand', legend: 'Mercosur and regional organizations' }
    ],
    flows: [
      { from: 'unitedStates', to: 'centralAfrica', label: 'peacekeeping mandates' },
      { from: 'westernEurope', to: 'swAsia', label: 'humanitarian and legal missions', bow: 0.2 }
    ],
    points: [
      { at: [-74, 40.7], label: 'New York', note: 'UN headquarters', side: 'left' },
      { at: [4.3, 52], label: 'The Hague', note: 'international courts' }
    ]
  },
  {
    id: 'topic-9-9',
    code: 'Topic 9.9',
    title: 'Continuity and Change in a Globalized World',
    subtitle: 'Topic 9.9 · What changed, what held',
    highlights: [
      { zone: 'unitedStates', label: 'TECHNOLOGY & CAPITAL', tone: 'gold', legend: 'Communication, transport, and capital hubs' },
      { zone: 'eastAsia', label: 'PRODUCTION SHIFT', tone: 'bronze', legend: 'Production shifts toward East Asia' },
      { zone: 'southAsia', label: 'POPULATION & SERVICES', tone: 'plum', legend: 'Population growth and service economies' },
      { zone: 'centralAfrica', label: 'PERSISTENT INEQUALITY', tone: 'sage', legend: 'Extraction and inequality persist' },
      { zone: 'europe', label: 'AGING & MIGRATION', tone: 'slate', legend: 'Aging populations and migration debates' },
      { zone: 'indianOcean', label: 'CLIMATE RISK', tone: 'sand', legend: 'Climate risk concentrated in the global south' }
    ],
    flows: [
      { from: 'centralAfrica', to: 'europe', label: 'migration', bow: 0.2 },
      { from: 'eastAsia', to: 'unitedStates', label: 'goods and data', bow: 0.28 }
    ]
  },

  // ── Unit 4 ──────────────────────────────────────────────────────────────────
  // These slots held a real map, just not the map the caption promised: a 1507
  // world map standing in for 1415-1522 voyage routes, or a 1700 political map
  // standing in for Columbian Exchange flows and silver routes.
  {
    id: 'topic-4-1',
    code: 'Topic 4.1',
    title: "Where Europe's Sea Tools Came From",
    subtitle: 'Topic 4.1 \u00b7 Technological innovations',
    highlights: [
      { zone: [-4.5, 40, 5, 3.5], label: 'IBERIAN PILOTS', labelSide: 'left', tone: 'gold', legend: 'Iberia: pilots combine the tools' },
      { zone: [17, 37, 11, 4], label: 'LATEEN SAIL', tone: 'slate', legend: 'Mediterranean: lateen sail, Greek astronomy' },
      { zone: 'swAsia', label: 'ASTRONOMY', tone: 'sand', legend: 'Islamic world: astrolabe, astronomical charts' },
      { zone: 'eastAsia', label: 'COMPASS', tone: 'bronze', legend: 'China: the magnetic compass' },
      { zone: 'indianOcean', label: 'MONSOON', tone: 'slate', legend: 'Indian Ocean: the monsoon world' }
    ],
    flows: [
      { from: 'eastAsia', to: [-2, 41.5], label: 'compass (route debated)', bow: -0.18 },
      { from: 'swAsia', to: [-1.5, 39.5], label: 'astronomy, Arabic to Latin', bow: 0.22 },
      { from: [17, 37], to: [-1.5, 38.5], label: 'lateen sail', bow: 0.3 }
    ],
    note: 'BeHistorical instructional map. Europe combined borrowed tools with new ships and learned the Atlantic winds itself; routes are schematic and coastlines simplified for classroom projection.'
  },
  {
    id: 'topic-4-1-winds',
    code: 'Topic 4.1',
    title: 'The Atlantic Wind Wheel, and the Way Home',
    subtitle: 'Topic 4.1 \u00b7 Trade winds, westerlies, and the volta do mar',
    // Explicit coordinates, as for 2.7. Schematic: the outward leg runs south
    // with the northeast trade winds and the Canary Current along northwest
    // Africa; the way home swings west and north into the open Atlantic, past
    // the latitude of the Azores, then east on the westerlies to Lisbon.
    highlights: [
      { zone: [-8.5, 39.5, 3, 2.2], label: 'PORTUGAL', labelSide: 'above', tone: 'gold', legend: 'Portugal: where the voyages began and ended' },
      { zone: [-14, 12, 5, 4], label: 'WEST AFRICA', labelSide: 'below', tone: 'sand', legend: 'West African coast: where ships turned for home' },
      { zone: [-28, 38.5, 3.5, 1.6], label: 'AZORES', labelSide: 'above', tone: 'slate', legend: 'Azores: on the long loop home' }
    ],
    flows: [
      { from: [-11, 36.5], via: [[-17, 28], [-21, 20]], to: [-19.5, 14], label: 'Out: trade winds and the Canary Current push south' },
      { from: [-21, 12], via: [[-32, 19], [-37, 29], [-29, 37.5]], to: [-11, 39.2], label: 'Home: sail away from land, west and north, then ride the westerlies' }
    ],
    note: 'BeHistorical instructional map. Routes are schematic. Along northwest Africa the trade winds and the Canary Current run south all year, so the way home was the long loop out to sea: the volta do mar.'
  },
  {
    id: 'topic-4-2',
    code: 'Topic 4.2',
    title: 'Three Ways to Asia, and Who Paid',
    subtitle: 'Topic 4.2 \u00b7 Exploration: causes and events',
    // Explicit coordinates. Three groups of sponsors, three directions: Portugal
    // around Africa, Spain west (and on across the Pacific), England, France and
    // the Dutch north. Routes are schematic; Magellan's Pacific crossing runs off
    // the western edge of this world view, and under the key, so the note carries it.
    highlights: [
      { zone: [-5.5, 40, 4.5, 3], label: 'IBERIA', labelSide: 'left', tone: 'gold', legend: 'Iberia (Portugal and Spain): royal sponsors' },
      { zone: [3, 53, 4, 3], label: 'NORTHERN STATES', labelSide: 'right', tone: 'slate', legend: 'Northern states (England, France, Dutch): sponsors' },
      { zone: [-62, 48, 9, 5], label: 'NORTH ATLANTIC COAST', labelSide: 'above', tone: 'sage', legend: 'North Atlantic coast: cod, furs, claims' },
      { zone: [-74, 21, 9, 4], label: 'CARIBBEAN 1492', labelSide: 'below', tone: 'plum', legend: 'Columbus reaches the Caribbean, 1492' }
    ],
    flows: [
      { from: [-9, 37], via: [[-19, 18], [-12, -5], [8, -33], [20, -36], [42, -20], [52, 0]], to: [74, 11.5], label: 'Portugal: around Africa to India, 1498' },
      { from: [-7, 36], via: [[-18, 28], [-45, 24]], to: [-71, 22.5], label: 'Spain: west across the Atlantic, 1492' },
      { from: [-5, 51.5], via: [[-30, 55]], to: [-54, 50], label: 'England: Cabot, 1497' },
      { from: [-4.8, 47.5], via: [[-35, 44.5]], to: [-68, 48.5], label: 'France: Cartier, 1530s' },
      { from: [4, 56], via: [[4, 62], [12, 66.5]], to: [24, 67.5], label: 'Dutch: Barentsz, 1590s, north toward the Arctic' }
    ],
    points: [
      { at: [-1.3, 5.1], label: 'Elmina', note: 'Portuguese fort, 1482', side: 'left' },
      { at: [75.8, 11.2], label: 'Calicut', note: 'da Gama, 1498' },
      { at: [102.2, 2.2], label: 'Malacca', note: 'Portuguese, 1511' }
    ],
    note: 'BeHistorical instructional map. Routes are schematic and coastlines simplified. Magellan\'s fleet crossed the Pacific to the Philippines, where he was killed in 1521; Elcano brought one ship home in 1522. No northern voyage found a sea route to Asia.'
  },
  {
    id: 'topic-4-2-voyages',
    code: 'Topic 4.2',
    title: 'Around Africa, or Across the Atlantic',
    subtitle: 'Topic 4.2 · Dias, da Gama, and Columbus, 1487–1499',
    // Explicit coordinates, outward legs only. Each voyage has its own route
    // tone (bronze, sky, plum) because Dias and da Gama share the West African
    // coast, and the numbered badges still tell them apart without colour. Dias
    // keeps near the coast and ends just past the Cape, where his crew made him
    // turn back; da Gama swings far out into the South Atlantic (the volta),
    // rounds the Cape, runs up East Africa to Malindi, then crosses to Calicut.
    // Columbus leaves Palos, calls at the Canaries, and runs west to the Bahamas.
    highlights: [
      { zone: [-8.4, 39.6, 2.2, 2.8], label: 'PORTUGAL', labelSide: 'left', tone: 'gold', legend: 'Portugal: the crown that sent Dias and da Gama' },
      { zone: [-3.2, 40.3, 3.8, 2.9], label: 'SPAIN', labelSide: 'right', tone: 'plum', legend: 'Spain: Isabella and Ferdinand sent Columbus' }
    ],
    flows: [
      { from: [-9.6, 38.2], via: [[-16, 28], [-20, 18], [-14, 4], [0, -4], [4, -16], [9, -29], [17, -39.5]], to: [28.5, -35.2], tone: 'bronze', label: 'Dias, 1487–1488: rounds the tip of Africa, then turns back' },
      { from: [-10, 37.6], via: [[-20, 26], [-25, 14], [-30, -4], [-27, -24], [-8, -37], [20, -40.5], [37, -30], [41.5, -16], [42.5, -3], [56, 7]], to: [74.3, 11.4], tone: 'sky', label: 'da Gama, 1497–1499: around Africa to India' },
      { from: [-7.2, 36.6], via: [[-17.5, 27.5], [-45, 27]], to: [-73.6, 24.3], tone: 'plum', label: 'Columbus, 1492–1493: west across the Atlantic' }
    ],
    points: [
      { at: [-74.5, 24.1], label: 'Guanahani (Bahamas)', note: 'Columbus lands, Oct. 1492', side: 'left' },
      { at: [18.5, -34.4], label: 'Cape of Good Hope', note: 'Dias sails past it, 1488', side: 'left' },
      { at: [40.1, -3.2], label: 'Malindi', note: 'da Gama hires a guide', side: 'left' },
      { at: [75.8, 11.2], label: 'Calicut', note: 'da Gama arrives, May 1498' }
    ],
    note: 'BeHistorical instructional map. Outward routes only, drawn schematically; coastlines are simplified. All three fleets sailed home: Dias in 1488, Columbus in 1493, da Gama in 1499.'
  },
  {
    id: 'topic-4-3',
    code: 'Topic 4.3',
    title: 'What the Ships Carried, and Which Way',
    subtitle: 'Topic 4.3 \u00b7 The Columbian Exchange',
    // Rebuilt 2026-10-14 from the 4.3 story: arrows show the three ways things
    // crossed (on purpose, by accident, by force) and American crops going east
    // to Europe and Africa. Silver (4.5) and rubber (a later export crop) are
    // gone. The route by which American crops reached China ran through the
    // Philippines and Southeast Asia, off this map's arrows, so a point and the
    // note carry it rather than an invented arrow.
    highlights: [
      { zone: 'europe', label: 'EUROPE', tone: 'slate', legend: 'Europe: horses, cattle, pigs, wheat' },
      { zone: 'westAfrica', label: 'WEST AFRICA', tone: 'sand', legend: 'West Africa: rice and okra' },
      { zone: 'mexico', label: 'MEXICO', tone: 'gold', legend: 'Mexico: maize, tomatoes, cacao' },
      { zone: 'andes', label: 'ANDES', tone: 'bronze', legend: 'Andes: potatoes and maize' },
      { zone: 'brazil', label: 'BRAZIL', tone: 'sage', legend: 'Brazil: cassava; sugar plantations' }
    ],
    flows: [
      { from: [-8, 38], via: [[-35, 30]], to: [-70, 20], label: 'West: animals, crops, germs' },
      { from: [-12, 10], via: [[-28, 2]], to: [-37, -8], label: 'West by force: enslaved Africans' },
      { from: [-82, 23], via: [[-40, 42]], to: [-9, 46], label: 'East, on purpose: maize, potatoes' },
      { from: [-35, -10], via: [[-12, -14]], to: [11, -6.5], label: 'Cassava to Central Africa' }
    ],
    points: [
      { at: [-99.1, 19.4], label: 'Tenochtitlan', note: 'smallpox, autumn 1520', side: 'left' },
      { at: [-69.9, 18.5], label: 'Santo Domingo', note: 'sugar and cattle' },
      { at: [-8, 53], label: 'Ireland', note: 'potato a main food by the 1700s', side: 'left' },
      { at: [12.3, -6.0], label: 'Mouth of the Congo', note: 'cassava from Brazil' },
      { at: [118.6, 25.5], label: 'Fujian, China', note: 'sweet potato promoted, 1594' }
    ],
    note: 'BeHistorical instructional map. Arrows show direction, not single voyages; coastlines are simplified. Sweet potatoes reached southern China from Southeast Asia (Fujian from the Philippines, 1590s), a route not drawn here.'
  },
  {
    id: 'topic-4-4',
    code: 'Topic 4.4',
    title: 'Empires from the Sea, and a World with Its Own Rules',
    subtitle: 'Topic 4.4 \u00b7 Maritime empires established, c. 1480 to 1750',
    // Rebuilt 2026-10-14 from the 4.4 story: European forts on the coasts of
    // Africa and Asia, colonies in the Americas, and the places that kept their
    // own rules (Japan, the Swahili coast, Kongo, Asante). The chartered-company
    // material it used to carry (VOC headquarters, Batavia, the spice monopoly)
    // is Topic 4.5's and is gone, and so is "silver home".
    highlights: [
      { zone: [-1.5, 7, 6, 3.5], label: 'GOLD COAST', tone: 'sand', legend: 'Gold Coast: Elmina fort (1482); Asante rises c. 1700' },
      { zone: [15, -6, 5, 4], label: 'KONGO', tone: 'sage', legend: 'Kingdom of Kongo: Christian kings, trade with Portugal' },
      { zone: 'swahiliCoast', label: 'SWAHILI COAST', tone: 'bronze', legend: 'Swahili coast: Swahili Arab and Omani traders' },
      { zone: 'japan', label: 'JAPAN', labelSide: 'right', tone: 'plum', legend: 'Japan: of Europeans, only the Dutch, on Dejima' },
      { zone: 'caribbean', label: 'CARIBBEAN', tone: 'gold', legend: 'Caribbean: sugar plantations worked by enslaved Africans' }
    ],
    flows: [
      { from: [-8, 38], via: [[-14, 20]], to: [-2, 5.5], label: 'Forts on the coast' },
      { from: [-2, 3], via: [[-30, 8]], to: [-62, 15], label: 'Enslaved Africans west' },
      { from: [12, -8], via: [[-15, -14]], to: [-38, -10], label: 'Enslaved Africans to Brazil' },
      { from: [70, 19], via: [[88, 6]], to: [101, 3], label: 'Intra-Asian trade' }
    ],
    points: [
      { at: [73.8, 15.5], label: 'Goa', note: 'Portugal, 1510', side: 'left' },
      { at: [102.25, 2.2], label: 'Malacca', note: 'Portugal 1511, Dutch 1641' },
      { at: [113.55, 22.2], label: 'Macau', note: 'under Ming rules, from 1557' },
      { at: [39.67, -4.05], label: 'Mombasa', note: 'taken by Oman, 1698' },
      { at: [-65.75, -19.6], label: 'Potos\u00ed', note: 'the mit\u2019a sent workers here', side: 'left' }
    ],
    note: 'BeHistorical instructional map. Points and shaded regions are schematic, not borders, and coastlines are simplified for classroom projection. Arrows show patterns, not single voyages.'
  },
  {
    id: 'topic-4-5',
    code: 'Topic 4.5',
    title: 'Silver, Companies and Rivals, c. 1500 to 1750',
    subtitle: 'Topic 4.5 \u00b7 Maritime empires maintained and developed',
    // Rebuilt 2026-10-15 from the 4.5 story: what the rulers' tools moved
    // (silver toward China by both routes, the Atlantic system) and where
    // economic disputes became wars (Diu, Tondibi, Ambon). "Colonial
    // administration" and the mita legend are 4.4's and are gone, and so are
    // the old key's unsourced "60% of the world's silver" and "first regularly
    // scheduled transoceanic route".
    highlights: [
      { zone: 'andes', label: 'POTOS\u00cd', tone: 'gold', legend: 'Potos\u00ed: Spanish silver from 1545' },
      { zone: 'mexico', label: 'NEW SPAIN', tone: 'bronze', legend: 'New Spain: Zacatecas silver from 1546' },
      { zone: 'eastAsia', label: 'MING CHINA', tone: 'plum', labelSide: 'above', legend: 'China: most taxes paid in silver, so silver was in demand' },
      { zone: 'westernEurope', label: 'EUROPE', tone: 'slate', legend: 'Europe: mercantilist states and their trading companies' },
      { zone: 'westAfrica', label: 'WEST AFRICA', tone: 'sand', legend: 'West Africa: Indian cloth and cowries traded for captives' }
    ],
    flows: [
      { from: [-66, -17], via: [[-42, 6], [-24, 30]], to: [-6, 37.4], label: 'Silver to Seville' },
      { from: 'mexico', to: 'philippines', label: 'Galleon to Manila', bow: 0.2 },
      { from: 'philippines', to: 'eastAsia', label: 'Silver into China', bow: 0.16 },
      { from: [-6, 42], via: [[-16, 2], [16, -36], [58, -12]], to: [72, 17], label: 'Silver around Africa to Asia' },
      { from: [-2, 6], via: [[-30, 4]], to: [-58, 13], label: 'Enslaved Africans west' }
    ],
    points: [
      { at: [70.98, 20.71], label: 'Diu', note: 'Portuguese victory at sea, 1509', side: 'left' },
      { at: [0.0, 16.27], label: 'Tondibi', note: 'Morocco beats Songhai, 1591', side: 'left' },
      { at: [128.18, -3.7], label: 'Ambon', note: 'VOC executes English traders, 1623', side: 'right' },
      { at: [120.98, 14.6], label: 'Manila', note: 'Chinese silk for silver, from 1571', side: 'right' }
    ],
    note: 'BeHistorical instructional map. Points and shaded regions are schematic, not borders, and coastlines are simplified for classroom projection. Arrows show patterns, not single voyages.'
  },
  {
    id: 'topic-4-6',
    code: 'Topic 4.6',
    title: 'Push and Pushback, c. 1600 to 1739',
    subtitle: 'Topic 4.6 \u00b7 Internal and external challenges to state power',
    // Rebuilt 2026-10-16 from the 4.6 story: nine cases of pushback against
    // expanding and centralizing states, colored by kind. The old map's
    // "Resistance and Rivalry" title, privateers zone and Ming and Ottoman
    // zones are gone: European rivalry is 4.5's (KC-4.3.III.ii), and no 4.6
    // surface teaches the Ming collapse or Ottoman revolts.
    highlights: [
      { zone: [2.35, 48.86, 5, 3.6], tone: 'gold', opacity: 0.85 },
      { zone: [48.4, 53.5, 6, 4.6], tone: 'gold', opacity: 0.85 },
      { zone: [75.5, 18.5, 5.5, 5], tone: 'plum', opacity: 0.85 },
      { zone: [16.3, -9.4, 5.5, 4.4], tone: 'plum', opacity: 0.85 },
      { zone: [-106, 35.6, 5.5, 4.4], tone: 'plum', opacity: 0.85 },
      { zone: [-71, 42.6, 4.4, 3.4], tone: 'plum', opacity: 0.85 },
      { zone: [-37.5, -9.2, 4.6, 4], tone: 'sage', opacity: 0.85 },
      { zone: [-77.6, 18.3, 4, 2.8], tone: 'sage', opacity: 0.85 },
      { zone: [-81, 32.6, 4, 3], tone: 'sage', opacity: 0.85 }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'Pushback inside a state' },
      { kind: 'area', tone: 'plum', text: 'Pushback at the edge of an expanding state' },
      { kind: 'area', tone: 'sage', text: 'Organized resistance by enslaved people' }
    ],
    points: [
      { at: [2.35, 48.86], label: 'Paris', note: 'the Fronde, 1648 to 1653', side: 'left' },
      { at: [48.4, 54.32], label: 'Volga', note: 'Razin\u2019s revolt, 1670 to 1671', side: 'right' },
      { at: [73.44, 18.23], label: 'Deccan', note: 'Marathas against the Mughals, 1660s to 1707', side: 'right' },
      { at: [15.8, -9.4], label: 'Ndongo and Matamba', note: 'Njinga, 1622 to 1663', side: 'right' },
      { at: [-105.94, 35.69], label: 'New Mexico', note: 'Pueblo Revolt, 1680', side: 'left' },
      { at: [-70.67, 41.95], label: 'New England', note: 'Metacom\u2019s War, 1675 to 1676', side: 'right' },
      { at: [-36.1, -9.2], label: 'Palmares', note: 'maroon towns, 1600s', side: 'right' },
      { at: [-77.6, 18.3], label: 'Jamaica', note: 'Maroon treaties, 1739', side: 'right' },
      { at: [-80.1, 32.75], label: 'Stono River', note: 'revolt, 1739', side: 'left' }
    ],
    note: 'BeHistorical instructional map. Shaded areas and dots mark regions, not borders or exact battlefields, and coastlines are simplified for classroom projection.'
  },
  {
    id: 'topic-4-8',
    code: 'Topic 4.8',
    title: 'Where the Trade Reached People, 1450 to 1750',
    subtitle: 'Topic 4.8 \u00b7 Continuity and change from 1450 to 1750',
    // Rebuilt 2026-10-18 from the 4.8 story: the places where the new trade
    // changed social structures, colored by what changed. The old map ("The
    // World at c. 1700: Change and Continuity") sorted trade networks and
    // empires, not social structures, which the learning objective asks about.
    highlights: [
      { zone: [-59.5, 13.1, 3.4, 2.8], tone: 'plum', opacity: 0.85 },
      { zone: [-36, -8.5, 5, 4.4], tone: 'plum', opacity: 0.85 },
      { zone: [-65.75, -19.6, 5, 4], tone: 'plum', opacity: 0.85 },
      { zone: [-99.13, 19.43, 6, 4.4], tone: 'plum', opacity: 0.85 },
      { zone: [-1.5, 6.5, 5, 3.6], tone: 'gold', opacity: 0.85 },
      { zone: [15, -8, 7, 6], tone: 'gold', opacity: 0.85 },
      { zone: [4.9, 52.2, 4.4, 3], tone: 'sage', opacity: 0.85 },
      { zone: [78, 20, 8, 7], tone: 'sage', opacity: 0.85 },
      { zone: [120.5, 31, 5, 3.6], tone: 'sage', opacity: 0.85 },
      { zone: [121, 14.6, 3, 2.8], tone: 'sage', opacity: 0.85 }
    ],
    legend: [
      { kind: 'area', tone: 'plum', text: 'Forced labor and new rankings build new societies' },
      { kind: 'area', tone: 'gold', text: 'The trade changes families and states' },
      { kind: 'area', tone: 'sage', text: 'Old work grows, for buyers far away' }
    ],
    points: [
      { at: [4.9, 52.2], label: 'Western Europe', note: 'spinning and weaving at home', side: 'right' },
      { at: [-99.13, 19.43], label: 'Mexico City', note: 'casta ranking', side: 'left' },
      { at: [-59.5, 13.1], label: 'Barbados', note: 'sugar and slavery, from the 1640s', side: 'right' },
      { at: [-36.0, -8.5], label: 'Brazil', note: 'sugar plantations', side: 'right' },
      { at: [-65.75, -19.6], label: 'Potosí', note: 'mit\u2019a draft to the silver mine', side: 'left' },
      { at: [-1.6, 6.7], label: 'Asante', note: 'inland from the Gold Coast, 1701', side: 'left' },
      { at: [15.0, -8.0], label: 'West Central Africa', note: 'more women than men', side: 'right' },
      { at: [78.0, 20.0], label: 'India', note: 'cotton weavers', side: 'left' },
      { at: [120.5, 31.0], label: 'Jiangnan', note: 'silk families need silver for taxes', side: 'right' },
      { at: [121.0, 14.6], label: 'Manila', note: 'silk traded for silver', side: 'right' }
    ],
    note: 'BeHistorical instructional map. Shaded areas and dots mark regions, not borders, and coastlines are simplified for classroom projection.'
  },

  // ── Unit 6 ──────────────────────────────────────────────────────────────────
  {
    // Rebuilt in the 2026-12-08 build of 6.2 (docs/TOPIC-6-2-STORY-DRAFT.md):
    // one example of each of the five roads, the CED's own examples first.
    // The old title ran to 1914 and showed Japan in Korea (1910); both gone.
    id: 'topic-6-2',
    code: 'Topic 6.2',
    title: 'Five Roads to Empire, 1750 to 1900',
    subtitle: 'Topic 6.2 \u00b7 State Expansion',
    highlights: [
      { zone: 'southAsia', label: 'INDIA', labelSide: 'left', tone: 'bronze', legend: 'Road 1 · India: government replaces company, 1858' },
      { zone: 'indonesia', label: 'DUTCH EAST INDIES', tone: 'sage', legend: 'Road 1 · Dutch East Indies: state replaces company, 1799' },
      { zone: 'centralAfrica', label: 'CONGO', tone: 'plum', legend: 'Road 1 · Congo: a king\u2019s state, 1885; Belgium\u2019s, 1908' },
      { zone: 'westAfrica', label: 'WEST AFRICA', labelSide: 'left', tone: 'sand', legend: 'Road 3 · West Africa: French and British treaties and wars' },
      { zone: 'newZealand', label: 'NEW ZEALAND', labelSide: 'left', tone: 'gold', legend: 'Road 4 · New Zealand: British settler colony after 1840' },
      { zone: 'centralAsia', label: 'CENTRAL ASIA', labelSide: 'above', tone: 'slate', legend: 'Road 5 · Central Asia: Russia conquers neighbors, 1865 to 1876' }
    ],
    points: [
      { at: [13.4, 52.52], label: 'Berlin', note: 'conference, 1884 to 1885', side: 'left' },
      { at: [121.0, 23.7], label: 'Taiwan', note: 'to Japan, 1895' },
      { at: [121.0, 14.6], label: 'Philippines', note: 'to the United States, 1898', side: 'right' },
      { at: [142.5, 43.2], label: 'Hokkaido', note: 'Japanese settlers from 1869' },
      { at: [-110, 37], label: 'American West', note: 'U.S. expansion, 1803 to 1848' }
    ],
    legend: [
      { kind: 'area', tone: 'bronze', text: 'Road 1 · India: government replaces company, 1858' },
      { kind: 'area', tone: 'sage', text: 'Road 1 · Dutch East Indies: state replaces company, 1799' },
      { kind: 'area', tone: 'plum', text: 'Road 1 · Congo: a king\u2019s state, 1885; Belgium\u2019s, 1908' },
      { kind: 'area', tone: 'sand', text: 'Road 3 · West Africa: French and British treaties and wars' },
      { kind: 'area', tone: 'gold', text: 'Road 4 · New Zealand: British settler colony after 1840' },
      { kind: 'area', tone: 'slate', text: 'Road 5 · Central Asia: Russia conquers neighbors, 1865 to 1876' }
    ],
    note: 'Dots mark places named in this topic (Road 2: Taiwan, the Philippines; Road 5: Hokkaido, the American West). Shaded regions mark places, not borders, and are approximate.'
  },

  // Rebuilt in the 2026-12-12 build from the story: the places it names,
  // grouped by the four responses. The old spec's Boxer Rising is not in the
  // CED's 6.3 and is gone.
  {
    id: 'topic-6-3',
    code: 'Topic 6.3',
    title: 'Pushed from Outside, Shaped from Inside, 1750 to 1900',
    subtitle: 'Topic 6.3 · Indigenous Responses to State Expansion',
    highlights: [
      { zone: 'andes', label: 'ANDES', labelSide: 'left', tone: 'gold', legend: 'Fight inside · Andes: Túpac Amaru II, 1780 to 1781' },
      { zone: 'southAsia', label: 'INDIA', labelSide: 'left', tone: 'bronze', legend: 'Fight inside · India: rebellion of 1857; Congress, 1885' },
      { zone: 'westAfrica', label: 'WEST AFRICA', labelSide: 'below', tone: 'sand', legend: 'Fight the conquest · Samory, Asante; build · Sokoto, 1804' },
      { zone: 'ethiopia', label: 'ETHIOPIA', tone: 'sage', legend: 'Fight the conquest · Ethiopia wins at Adwa, 1896' },
      { zone: 'southernAfrica', label: 'SOUTHERN AFRICA', tone: 'plum', legend: 'Build · Zulu Kingdom; believe · Xhosa, 1856 to 1857' },
      { zone: 'unitedStates', label: 'UNITED STATES', tone: 'slate', legend: 'Build · Cherokee, 1827; believe · Ghost Dance, 1889 to 1890' }
    ],
    points: [
      { at: [-71.97, -13.53], label: 'Cuzco', note: 'Túpac Amaru II executed, 1781', side: 'right' },
      { at: [-1.62, 6.69], label: 'Kumasi', note: 'Golden Stool demanded, 1900', side: 'left' },
      { at: [32.53, 15.6], label: 'Khartoum', note: 'Mahdist state, 1885 to 1898', side: 'left' },
      { at: [-102.2, 43.14], label: 'Wounded Knee', note: 'December 1890', side: 'left' }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'Fight inside · Andes: Túpac Amaru II, 1780 to 1781' },
      { kind: 'area', tone: 'bronze', text: 'Fight inside · India: rebellion of 1857; Congress, 1885' },
      { kind: 'area', tone: 'sand', text: 'Fight the conquest · Samory, Asante; build · Sokoto, 1804' },
      { kind: 'area', tone: 'sage', text: 'Fight the conquest · Ethiopia wins at Adwa, 1896' },
      { kind: 'area', tone: 'plum', text: 'Build · Zulu Kingdom; believe · Xhosa, 1856 to 1857' },
      { kind: 'area', tone: 'slate', text: 'Build · Cherokee, 1827; believe · Ghost Dance, 1889 to 1890' }
    ],
    note: 'Dots mark places named in this topic. Shaded regions mark places, not borders, and are approximate.'
  },
  // Rebuilt in the 2026-12-13 build from the story: the six export economies
  // the CED names for 6.4, each with what its land gave. The old spec's tea,
  // jute, coffee, tin and Malayan rubber are not in the story and are gone.
  {
    id: 'topic-6-4',
    code: 'Topic 6.4',
    title: 'Raw Goods Out, Finished Goods Back, 1750 to 1900',
    subtitle: 'Topic 6.4 \u00b7 Global Economic Development',
    highlights: [
      { zone: 'egypt', label: 'COTTON', tone: 'gold', legend: 'Egypt · cotton: Nile water and sun' },
      { zone: 'westAfrica', label: 'PALM OIL', labelSide: 'below', tone: 'sand', legend: 'West Africa · palm oil: oil palms of the forest belt' },
      { zone: 'centralAfrica', label: 'RUBBER', tone: 'sage', legend: 'Congo basin · rubber: wild vines' },
      { zone: 'brazil', label: 'RUBBER', tone: 'bronze', legend: 'Amazon · rubber: wild trees in the rainforest' },
      { zone: 'andes', label: 'GUANO', labelSide: 'left', tone: 'slate', legend: 'Peru and Chile · guano: a rainless coast and seabirds' },
      { zone: 'southernCone', label: 'MEAT', labelSide: 'left', tone: 'plum', legend: 'Argentina and Uruguay · meat: grassland all year' }
    ],
    points: [
      { at: [24.77, -28.74], label: 'Kimberley', note: 'Diamonds in volcanic rock, from 1871', side: 'right' },
      { at: [-76.25, -13.65], label: 'Chincha Islands', note: 'Guano, from the 1840s', side: 'left' },
      { at: [-58.31, -33.12], label: 'Fray Bentos', note: 'Meat extract, 1860s', side: 'right' }
    ],
    flows: [
      { from: 'southernCone', to: 'britain', label: 'meat to Britain', bow: 0.2 },
      { from: 'westAfrica', to: 'britain', label: 'palm oil to Britain', bow: 0.12 }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'Egypt: cotton (Nile water and sun)' },
      { kind: 'area', tone: 'sand', text: 'West Africa: palm oil (forest belt)' },
      { kind: 'area', tone: 'sage', text: 'Congo basin: rubber (wild vines)' },
      { kind: 'area', tone: 'bronze', text: 'Amazon: rubber (wild trees)' },
      { kind: 'area', tone: 'slate', text: 'Peru and Chile: guano (rainless coast)' },
      { kind: 'area', tone: 'plum', text: 'Argentina, Uruguay: meat (grassland)' },
      { kind: 'flow', step: 1, text: 'Meat to industrial Britain' },
      { kind: 'flow', step: 2, text: 'Palm oil to industrial Britain' }
    ],
    note: 'Raw goods went to industrial Britain and finished goods came back. Dots mark places named in this topic. Shaded regions mark places, not borders, and are approximate.'
  },

  // Combined lesson 7.12 (Topics 7.1 and 7.2; docs/TOPIC-7-12-STORY-DRAFT.md): the
  // four old orders, and where the war between the powers began and spread.
  {
    id: 'topic-7-12',
    code: 'Topics 7.1 and 7.2',
    title: 'Where the Old Orders Broke, and Where the War Spread, 1900 to 1923',
    subtitle: 'Topics 7.1 and 7.2 \u00b7 Old Orders and Rival Powers',
    highlights: [
      { zone: [106, 34, 14, 9], label: 'QING CHINA', labelSide: 'above', tone: 'gold', legend: 'Qing Empire: broke before the war, 1911 to 1912' },
      { zone: 'mexico', label: 'MEXICO', labelSide: 'left', tone: 'sage', legend: 'D\u00edaz\u2019s Mexico: broke before the war, 1911' },
      { zone: [68, 60, 38, 8], label: 'RUSSIAN EMPIRE', tone: 'slate', legend: 'Russian Empire: broke during the war, 1917' },
      { zone: [37, 36.5, 10, 5], label: 'OTTOMAN EMPIRE', labelSide: 'below', tone: 'plum', legend: 'Ottoman Empire: broke after the war, 1922 to 1923' }
    ],
    points: [
      { at: [18.4, 43.86], label: 'Sarajevo', note: 'the murder, 28 June 1914', side: 'left' },
      { at: [30.3, 59.9], label: 'Petrograd', note: 'bread march, 8 March 1917', side: 'left' },
      { at: [32.9, 39.9], label: 'Ankara', note: 'Republic of Turkey, 1923', side: 'right' },
      { at: [-9.6, 30.4], label: 'Agadir', note: 'crisis over Morocco, 1911', side: 'left' },
      { at: [1.2, 7.5], label: 'Togoland', note: 'fighting, August 1914', side: 'left' },
      { at: [120.4, 36.1], label: 'Qingdao', note: 'Japan attacks, 1914', side: 'right' },
      { at: [114.3, 30.6], label: 'Wuchang', note: 'soldiers rebel, 1911', side: 'right' },
      { at: [-99, 18.7], label: 'Morelos', note: 'Zapata\u2019s villages', side: 'right' }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'Qing Empire: broke before the war, 1911 to 1912' },
      { kind: 'area', tone: 'sage', text: 'D\u00edaz\u2019s Mexico: broke before the war, 1911' },
      { kind: 'area', tone: 'slate', text: 'Russian Empire: broke during the war, 1917' },
      { kind: 'area', tone: 'plum', text: 'Ottoman Empire: broke after the war, 1922 to 1923' }
    ],
    note: 'The dots mark places in the story. Shaded regions show roughly where each old order stood, not its borders.'
  },
  {
    // Topic 7.4. The five governments the lesson compares, and the places in
    // the story. The Soviet Union has its own color because its plan began
    // before the crash and its government ran nearly everything.
    id: 'topic-7-4',
    code: 'Topic 7.4',
    title: 'Five Governments Take Charge, 1928 to 1940',
    subtitle: 'Topic 7.4 \u00b7 Economy in the Interwar Period',
    highlights: [
      { zone: 'unitedStates', label: 'UNITED STATES', labelSide: 'above', tone: 'sage', legend: 'Steered an economy that was mostly in private hands' },
      { zone: 'mexico', label: 'MEXICO', labelSide: 'left', tone: 'sage', legend: 'Steered an economy that was mostly in private hands' },
      { zone: 'brazil', label: 'BRAZIL', tone: 'sage', legend: 'Steered an economy that was mostly in private hands' },
      { zone: [12.5, 43, 5, 4], label: 'ITALY', labelSide: 'below', tone: 'sage', legend: 'Steered an economy that was mostly in private hands' },
      { zone: [72, 54, 42, 11], label: 'SOVIET UNION', labelSide: 'below', tone: 'plum', legend: 'Ran nearly the whole economy; first Five-Year Plan, 1928' }
    ],
    points: [
      { at: [-74.0, 40.7], label: 'New York', note: 'stock crash, Oct. 1929', side: 'right' },
      { at: [-46.3, -23.9], label: 'Santos', note: 'coffee burned from 1931', side: 'right' },
      { at: [-99.1, 19.4], label: 'Mexico City', note: 'oil speech, 18 March 1938', side: 'left' },
      { at: [12.5, 41.9], label: 'Rome', note: '22 corporations, 1934', side: 'right' },
      { at: [36.2, 50.0], label: 'Kharkiv', note: 'famine, 1932 to 1933', side: 'right' },
      { at: [59.0, 53.4], label: 'Magnitogorsk', note: 'steelworks from 1929', side: 'right' }
    ],
    legend: [
      { kind: 'area', tone: 'sage', text: 'Steered an economy that was mostly in private hands' },
      { kind: 'area', tone: 'plum', text: 'Ran nearly the whole economy; first Five-Year Plan, 1928' }
    ],
    note: 'BeHistorical instructional map. The dots mark places in the story. Shaded regions are approximate, not borders.'
  },
  {
    // Topic 7.5. The Key Concept's three verbs on one map: held, gained by
    // treaty settlement, gained by conquest, with the places in the story as
    // dots. Not every colony or mandate is shaded, and the note says so.
    id: 'topic-7-5',
    code: 'Topic 7.5',
    title: 'Whose Land? Empires Between the World Wars',
    subtitle: 'Topic 7.5 \u00b7 Unresolved Tensions After World War I',
    highlights: [
      { zone: [77.5, 22, 8.5, 11], label: 'INDIA', labelSide: 'below', tone: 'sage', legend: 'Held: some of the colonies empires already ruled in 1914' },
      { zone: [-6, 15, 11, 5], label: 'FRENCH WEST AFRICA', labelSide: 'above', tone: 'sage', legend: 'Held: some of the colonies empires already ruled in 1914' },
      { zone: [127.6, 37.4, 2.6, 3.2], label: 'KOREA', labelSide: 'below', tone: 'sage', legend: 'Held: some of the colonies empires already ruled in 1914' },
      { zone: [41, 33.5, 7, 4], label: 'SYRIA, IRAQ', labelSide: 'above', tone: 'plum', legend: 'Gained by treaty settlement, 1919 to 1922: some of the mandates' },
      { zone: [12, 5.5, 4, 5], label: 'CAMEROON', labelSide: 'below', tone: 'plum', legend: 'Gained by treaty settlement, 1919 to 1922: some of the mandates' },
      { zone: [35, -6, 5, 5], label: 'TANGANYIKA', labelSide: 'right', tone: 'plum', legend: 'Gained by treaty settlement, 1919 to 1922: some of the mandates' },
      { zone: [126, 46.5, 8, 5], label: 'MANCHURIA', labelSide: 'above', tone: 'gold', legend: 'Gained by conquest: Manchuria, 1931 to 1932' }
    ],
    points: [
      { at: [36.3, 33.5], label: 'Damascus', note: '1919 and 1920', side: 'left' },
      { at: [74.9, 31.6], label: 'Amritsar', note: 'April 1919', side: 'right' },
      { at: [72.8, 20.9], label: 'Dandi', note: 'April 1930', side: 'left' },
      { at: [1.2, 6.1], label: 'Lom\u00e9', note: '1933', side: 'left' },
      { at: [-16.9, 14.8], label: 'Thi\u00e8s', note: '1938', side: 'left' },
      { at: [123.4, 41.8], label: 'Mukden', note: 'September 1931', side: 'left' }
    ],
    legend: [
      { kind: 'area', tone: 'sage', text: 'Held: some of the colonies empires already ruled in 1914' },
      { kind: 'area', tone: 'plum', text: 'Gained by treaty settlement, 1919 to 1922: some of the mandates' },
      { kind: 'area', tone: 'gold', text: 'Gained by conquest: Manchuria, 1931 to 1932' }
    ],
    note: 'The dots mark places in the story. Shaded regions are approximate, not borders. Not every colony or mandate is shown.'
  },
  {
    // Combined lesson 7.45 (Topics 7.4 and 7.5). Two stories: governments that
    // took charge, and land that changed hands. Not every mandate is shaded.
    id: 'topic-7-45',
    code: 'Topics 7.4 and 7.5',
    title: 'Who Took Control, and Who Pushed Back, 1919 to 1939',
    subtitle: 'Topics 7.4 and 7.5 \u00b7 Crisis and Control Between the Wars',
    highlights: [
      { zone: 'unitedStates', label: 'UNITED STATES', labelSide: 'above', tone: 'sage', legend: 'Governments that took charge after the war and the crash' },
      { zone: 'mexico', label: 'MEXICO', labelSide: 'left', tone: 'sage', legend: 'Governments that took charge after the war and the crash' },
      { zone: 'brazil', label: 'BRAZIL', tone: 'sage', legend: 'Governments that took charge after the war and the crash' },
      { zone: [12.5, 43, 5, 4], label: 'ITALY', labelSide: 'left', tone: 'sage', legend: 'Governments that took charge after the war and the crash' },
      { zone: [70, 60, 36, 8], label: 'SOVIET UNION', labelSide: 'above', tone: 'plum', legend: 'Soviet Union: Five-Year Plans from 1928, before the crash' },
      { zone: [41, 33.5, 7, 4], label: 'SYRIA, IRAQ', labelSide: 'above', tone: 'slate', legend: 'Gained by treaty settlement: some of the mandates' },
      { zone: [12, 5.5, 4, 5], label: 'CAMEROON', labelSide: 'right', tone: 'slate', legend: 'Gained by treaty settlement: some of the mandates' },
      { zone: [35, -6, 5, 5], label: 'TANGANYIKA', labelSide: 'right', tone: 'slate', legend: 'Gained by treaty settlement: some of the mandates' },
      { zone: [126, 46.5, 8, 5], label: 'MANCHURIA', labelSide: 'right', tone: 'gold', legend: 'Gained by conquest: Manchuria, 1931' }
    ],
    points: [
      { at: [36.3, 33.5], label: 'Damascus', note: 'Syrian Congress, 1919', side: 'left' },
      { at: [59.0, 53.4], label: 'Magnitogorsk', note: 'steelworks from 1929', side: 'right' },
      { at: [74.9, 31.6], label: 'Amritsar', note: 'shooting, April 1919', side: 'right' },
      { at: [72.8, 20.9], label: 'Dandi', note: 'salt, 6 April 1930', side: 'right' },
      { at: [1.2, 6.1], label: 'Lom\u00e9', note: 'tax protest, 1933', side: 'left' },
      { at: [-16.9, 14.8], label: 'Thi\u00e8s', note: 'rail strike, 1938', side: 'left' },
      { at: [123.4, 41.8], label: 'Mukden', note: 'railway blast, 1931', side: 'left' }
    ],
    legend: [
      { kind: 'area', tone: 'sage', text: 'Governments that took charge after the war and the crash' },
      { kind: 'area', tone: 'plum', text: 'Soviet Union: Five-Year Plans from 1928, before the crash' },
      { kind: 'area', tone: 'slate', text: 'Gained by treaty settlement: some of the mandates' },
      { kind: 'area', tone: 'gold', text: 'Gained by conquest: Manchuria, 1931' }
    ],
    note: 'The dots mark places in the story. Shaded regions are approximate, not borders. Not every mandate is shown.'
  },
  {
    // Combined lesson 7.67 (Topics 7.6 and 7.7). Who took land by force in the
    // 1930s, who fought them by the end of 1941, and the places in the story.
    id: 'topic-7-67',
    code: 'Topics 7.6 and 7.7',
    title: 'From Broken Peace to Total War, 1931 to 1945',
    subtitle: 'Topics 7.6 and 7.7 \u00b7 A Broken Peace and a Total War',
    highlights: [
      { zone: [10.5, 51.5, 5, 3.5], label: 'GERMANY', labelSide: 'above', tone: 'gold', legend: 'Took land by force in the 1930s' },
      { zone: [12.5, 42.5, 4.5, 4], label: 'ITALY', labelSide: 'left', tone: 'gold', legend: 'Took land by force in the 1930s' },
      { zone: 'japan', label: 'JAPAN', labelSide: 'right', tone: 'gold', legend: 'Took land by force in the 1930s' },
      { zone: [-3, 53, 3.6, 3.6], label: 'BRITAIN', labelSide: 'left', tone: 'sage', legend: 'Fighting Germany by the end of 1941' },
      { zone: 'unitedStates', label: 'UNITED STATES', labelSide: 'above', tone: 'sage', legend: 'Fighting Germany by the end of 1941' },
      { zone: [84, 60, 32, 8], label: 'SOVIET UNION', labelSide: 'above', tone: 'sage', legend: 'Fighting Germany by the end of 1941' },
      { zone: [77, 20, 8, 8], label: 'INDIA', labelSide: 'left', tone: 'slate', legend: 'British colonies that sent soldiers and supplies: two examples' },
      { zone: [-1.2, 8, 3.5, 3.5], label: 'GOLD COAST', labelSide: 'left', tone: 'slate', legend: 'British colonies that sent soldiers and supplies: two examples' }
    ],
    points: [
      { at: [123.4, 41.8], label: 'Mukden', note: 'Manchuria, 1931', side: 'left' },
      { at: [38.7, 9.0], label: 'Addis Ababa', note: 'taken by Italy, May 1936', side: 'right' },
      { at: [116.4, 39.9], label: 'Beijing', note: 'full war, July 1937', side: 'left' },
      { at: [11.6, 48.1], label: 'Munich', note: 'September 1938', side: 'left' },
      { at: [21.0, 52.2], label: 'Warsaw', note: 'invaded, 1939', side: 'right' },
      { at: [-157.9, 21.3], label: 'Pearl Harbor', note: 'December 1941', side: 'right' },
      { at: [88.4, 22.6], label: 'Bengal', note: 'famine, 1943', side: 'right' },
      { at: [132.5, 34.4], label: 'Hiroshima', note: 'August 1945', side: 'left' }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'Took land by force in the 1930s' },
      { kind: 'area', tone: 'sage', text: 'Fighting Germany by the end of 1941' },
      { kind: 'area', tone: 'slate', text: 'British colonies that sent soldiers and supplies: two examples' }
    ],
    note: 'The dots mark places in the story. Shaded regions are approximate, not borders. Many more countries and colonies were in the war.'
  },
  // ── Unit 7 ──────────────────────────────────────────────────────────────────
  {
    id: 'topic-7-3',
    code: 'Topic 7.3',
    title: 'A European War Fought by the World, 1914-1918',
    subtitle: 'Topic 7.3 \u00b7 Conducting World War I',
    highlights: [
      { zone: 'westernEurope', label: 'WESTERN FRONT', tone: 'gold', legend: 'Western Front: trench deadlock in France and Belgium' },
      { zone: 'easternEurope', label: 'EASTERN FRONT', tone: 'slate', legend: 'Eastern Front: longer, and it moved more' },
      { zone: 'southAsia', label: 'INDIA', tone: 'bronze', legend: 'India: about 1.4 million served' },
      { zone: 'westAfrica', label: 'FRENCH WEST AFRICA', tone: 'sage', legend: 'French West Africa: about 200,000 soldiers' },
      { zone: 'eastAfrica', label: 'EAST AFRICA', tone: 'sand', legend: 'East Africa: a war fought with carriers' },
      { zone: 'eastAsia', label: 'CHINA', tone: 'plum', legend: 'China: about 140,000 workers to France' }
    ],
    flows: [
      { from: 'southAsia', to: 'westernEurope', label: 'Indian soldiers to France', bow: 0.24 },
      { from: 'westAfrica', to: 'westernEurope', label: 'West African soldiers', bow: -0.18 },
      { from: 'eastAsia', to: 'westernEurope', label: 'Chinese workers', bow: 0.3 }
    ],
    note: 'BeHistorical instructional map. Shaded regions mark places, not borders. Arrows show where people came from, not routes; most came by sea.'
  },
  {
    id: 'topic-7-6',
    code: 'Topic 7.6',
    title: 'Aggression in the 1930s',
    subtitle: 'Topic 7.6 \u00b7 Causes of World War II',
    highlights: [
      { zone: 'japan', label: 'JAPAN', tone: 'plum', legend: 'Japan: Manchuria 1931, full invasion of China 1937' },
      { zone: 'eastAsia', label: 'CHINA INVADED', tone: 'sand', legend: 'Manchuria and eastern China occupied' },
      { zone: 'europe', label: 'GERMANY', tone: 'slate', legend: 'Germany: Rhineland 1936, Austria and Czechoslovakia 1938-39' },
      { zone: 'mediterranean', label: 'ITALY', tone: 'bronze', legend: 'Italy: Ethiopia 1935, Albania 1939' },
      { zone: 'ethiopia', label: 'ETHIOPIA 1935', tone: 'sage', legend: 'Ethiopia invaded; the League of Nations does not stop it' },
      { zone: 'unitedStates', label: 'NEUTRALITY', tone: 'gold', legend: 'US neutrality laws; appeasement in Britain and France' }
    ],
    flows: [
      { from: 'japan', to: 'eastAsia', label: 'invasion of China' },
      { from: 'mediterranean', to: 'ethiopia', label: 'invasion of Ethiopia', bow: 0.2 }
    ],
    note: 'BeHistorical instructional map. The 1930s crises were tests of collective security that failed one after another; coastlines are simplified for classroom projection.'
  },
  {
    id: 'topic-7-7',
    code: 'Topic 7.7',
    title: 'The World at War, c. 1942',
    subtitle: 'Topic 7.7 \u00b7 Conducting World War II',
    highlights: [
      { zone: 'europe', label: 'EUROPEAN THEATRE', tone: 'slate', legend: 'European theatre: Axis-controlled Europe at its furthest extent' },
      { zone: 'russia', label: 'EASTERN FRONT', tone: 'plum', legend: 'Eastern Front: the war\'s largest and deadliest theatre' },
      { zone: 'northAfrica', label: 'NORTH AFRICA', tone: 'sand', legend: 'North African campaign, 1940-1943' },
      { zone: 'indonesia', label: 'PACIFIC THEATRE', tone: 'bronze', legend: 'Pacific theatre: Japanese expansion to its limit, 1942' },
      { zone: 'eastAsia', label: 'CHINA THEATRE', tone: 'sage', legend: 'China: fighting since 1937' },
      { zone: 'unitedStates', label: 'ARSENAL', tone: 'gold', legend: 'US industry supplying every Allied theatre' }
    ],
    flows: [
      { from: 'unitedStates', to: 'britain', label: 'Lend-Lease and convoys' },
      { from: 'unitedStates', to: 'indonesia', label: 'Pacific island campaign', bow: 0.26 }
    ]
  },
  {
    // Topic 7.8. The five cases the lesson teaches, colored by the one date that
    // divides the topic: before or after the Genocide Convention of 1948. The
    // dots are the four places where leaders were tried.
    id: 'topic-7-8',
    code: 'Topic 7.8',
    title: 'Before the Law and After It: Five Cases, Four Courts',
    subtitle: 'Topic 7.8 \u00b7 Mass Atrocities After 1900',
    highlights: [
      { zone: [40.5, 38.6, 5.5, 2.8], label: 'ARMENIANS, 1915', labelSide: 'right', tone: 'sage', legend: 'Before the Genocide Convention of December 1948' },
      { zone: [33, 49.4, 6, 3], label: 'UKRAINE, 1932-33', labelSide: 'right', tone: 'sage', legend: 'Before the Genocide Convention of December 1948' },
      { zone: [16.5, 52.4, 9, 4.6], label: 'THE HOLOCAUST, 1933 TO 1945', labelSide: 'above', tone: 'sage', legend: 'Before the Genocide Convention of December 1948' },
      { zone: [105, 12.6, 3.4, 3], label: 'CAMBODIA, 1975-79', labelSide: 'above', tone: 'plum', legend: 'After the Convention' },
      { zone: [29.9, -1.9, 2.6, 2.6], label: 'RWANDA, 1994', labelSide: 'above', tone: 'plum', legend: 'After the Convention' }
    ],
    points: [
      { at: [11.1, 49.5], label: 'Nuremberg', note: 'trial, 1945 to 1946', side: 'left' },
      { at: [36.7, -3.4], label: 'Arusha', note: 'UN court for Rwanda', side: 'right' },
      { at: [104.9, 11.6], label: 'Phnom Penh', note: 'verdict, 2018', side: 'right' },
      { at: [4.3, 52.1], label: 'The Hague', note: 'court from 2002', side: 'left' }
    ],
    legend: [
      { kind: 'area', tone: 'sage', text: 'Before the Genocide Convention of December 1948' },
      { kind: 'area', tone: 'plum', text: 'After the Convention' }
    ],
    note: 'The dots mark courts named in this lesson. Shaded regions are approximate, not borders. The Nazis murdered Jews from nearly all of occupied Europe.'
  },

  {
    // Topic 7.9. Where the causes the class weighs can be seen on the ground:
    // green before the first war, plum before the second, sand for the
    // revolution that never became a world war, one dot for the car in both.
    id: 'topic-7-9',
    code: 'Topic 7.9',
    title: 'Where the Causes Were: Two World Wars and One Revolution',
    subtitle: 'Topic 7.9 \u00b7 Causation in Global Conflict',
    highlights: [
      { zone: [-7, 32, 4.6, 3], label: 'MOROCCO, 1905 & 1911', labelSide: 'left', tone: 'sage', legend: 'Trouble before the first war' },
      { zone: [21.8, 42.6, 5, 3.2], label: 'BALKANS, 1912-14', labelSide: 'right', tone: 'sage', legend: 'Trouble before the first war' },
      { zone: [20, 52.4, 4.4, 2.6], label: 'POLAND, 1939', labelSide: 'right', tone: 'plum', legend: 'Invaded in the 1930s' },
      { zone: [39.5, 9, 5, 4], label: 'ETHIOPIA, 1935', labelSide: 'right', tone: 'plum', legend: 'Invaded in the 1930s' },
      { zone: [125, 45.5, 7, 5], label: 'MANCHURIA, 1931', labelSide: 'above', tone: 'plum', legend: 'Invaded in the 1930s' },
      { zone: [-102, 24, 9, 6], label: 'MEXICO, 1910-20', labelSide: 'below', tone: 'sand', legend: 'A revolution that never became a world war' }
    ],
    points: [
      { at: [2.9, 49.4], label: 'Compiègne', note: 'the car, 1918 and 1940', side: 'left' }
    ],
    legend: [
      { kind: 'area', tone: 'sage', text: 'Trouble before the first war' },
      { kind: 'area', tone: 'plum', text: 'Invasions of the 1930s; Poland began the war in Europe' },
      { kind: 'area', tone: 'sand', text: 'A revolution that never became a world war' }
    ],
    note: 'The dot marks the railway car used in 1918 and 1940. Shaded regions are approximate, not borders.'
  },

  // ── Unit 8 ──────────────────────────────────────────────────────────────────
  // Rebuilt 2026-12-29 for the Topic 8.1 rebuild: two superpowers, the new states of
  // 1946 to 1949, and Africa still mostly ruled from Europe in 1950.
  {
    id: 'topic-8-1',
    code: 'Topic 8.1',
    title: 'Who Had Left an Empire by 1950?',
    subtitle: 'Two superpowers, new states, and colonies that waited',
    outlines: 'countries',
    highlights: [
      { zone: [-98, 47, 23, 4], countries: ['United States of America'], label: 'UNITED STATES', tone: 'gold' },
      { zone: [90, 62, 40, 4], countries: ['Russia', 'Estonia', 'Latvia', 'Lithuania', 'Belarus', 'Ukraine', 'Moldova', 'Georgia', 'Armenia', 'Azerbaijan', 'Kazakhstan', 'Uzbekistan', 'Turkmenistan', 'Kyrgyzstan', 'Tajikistan'], label: 'SOVIET UNION', tone: 'gold' },
      { zone: [79, 22, 9, 14], countries: ['India'], label: '', tone: 'sage' },
      { zone: [67, 29, 6, 5], countries: ['Pakistan', 'Bangladesh'], label: '', tone: 'sage' },
      { zone: [96, 20, 4, 7], countries: ['Myanmar'], label: '', tone: 'sage' },
      { zone: [80.7, 7.6, 2.6, 3], countries: ['Sri Lanka'], label: '', tone: 'sage' },
      { zone: [122.5, 12, 4, 7], countries: ['Philippines'], label: 'PHILIPPINES, 1946', labelSide: 'right', tone: 'sage' },
      { zone: [115, -4.9, 19, 6], countries: ['Indonesia'], eastLimit: 130, label: 'INDONESIA', labelSide: 'bottom', tone: 'sage' },
      { zone: [17, 12, 16, 4], countries: ['Morocco', 'W. Sahara', 'Algeria', 'Tunisia', 'Libya', 'Mauritania', 'Senegal', 'Gambia', 'Guinea-Bissau', 'Guinea', 'Sierra Leone', "C\u00f4te d'Ivoire", 'Mali', 'Burkina Faso', 'Ghana', 'Togo', 'Benin', 'Niger', 'Nigeria', 'Chad', 'Cameroon', 'Central African Rep.', 'Eq. Guinea', 'Gabon', 'Congo', 'Dem. Rep. Congo', 'Sudan', 'S. Sudan', 'Eritrea', 'Djibouti', 'Somalia', 'Somaliland', 'Uganda', 'Kenya', 'Rwanda', 'Burundi', 'Tanzania', 'Angola', 'Zambia', 'Malawi', 'Mozambique', 'Zimbabwe', 'Botswana', 'Namibia', 'Madagascar', 'Lesotho', 'eSwatini'], label: 'AFRICA: MOSTLY COLONIES', tone: 'plum', opacity: 0.7 }
    ],
    points: [
      { at: [139.8, 35.4], label: 'Tokyo Bay', note: '2 September 1945', side: 'right' },
      { at: [105.8, 21.0], label: 'Hanoi', note: '2 September 1945', side: 'right' },
      { at: [80.7, 7.6], label: 'Ceylon', note: '1948', side: 'left' },
      { at: [96, 21], label: 'Burma', note: '1948', side: 'right', labelAt: [101, 29.5] },
      { at: [68, 27.5], label: 'Pakistan (west)', note: '1947', side: 'left' },
      { at: [76, 16], label: 'India', note: '1947', side: 'left' },
      { at: [90.2, 24], label: 'Pakistan (east)', note: '1947', side: 'right', labelAt: [82, 38.5] },
      { at: [103.8, 1.3], label: 'Singapore', note: 'February 1942', side: 'left' },
      { at: [-2.2, 53.5], label: 'Manchester', note: 'October 1945', side: 'left' },
      { at: [34.2, 44.5], label: 'Yalta', note: 'February 1945', side: 'right' },
      { at: [23.7, 38.0], label: 'Athens', note: 'Britain can no longer pay, 1947', side: 'left' }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'The two superpowers' },
      { kind: 'area', tone: 'sage', text: 'Six new states, 1946 to 1949 (Indonesia declared in 1945)' },
      { kind: 'area', tone: 'plum', text: 'Still mostly under European rule in 1950' }
    ],
    note: 'BeHistorical instructional map, drawn from modern outlines, not the borders of the time. Not every colony or new state is shaded. Independent in Africa in 1950: Ethiopia, Liberia, Egypt, and South Africa (under white minority rule).'
  },
  {
    // Topic 8.2 (2026-12-30): the two superpowers, the 29 governments at
    // Bandung (Final Communique, 24 April 1955) and the places in the story.
    id: 'topic-8-2',
    code: 'Topic 8.2',
    title: 'Who Was in the Room at Bandung?',
    subtitle: 'Two superpowers, and 29 governments that met without them, April 1955',
    outlines: 'countries',
    highlights: [
      { zone: [-98, 47, 23, 4], countries: ['United States of America'], label: 'UNITED STATES', tone: 'gold' },
      { zone: [92, 52, 40, 4.3], labelSide: 'above', countries: ['Russia', 'Estonia', 'Latvia', 'Lithuania', 'Belarus', 'Ukraine', 'Moldova', 'Georgia', 'Armenia', 'Azerbaijan', 'Kazakhstan', 'Uzbekistan', 'Turkmenistan', 'Kyrgyzstan', 'Tajikistan'], label: 'SOVIET UNION', tone: 'bronze' },
      { zone: [103, 29, 12, 5], labelSide: 'above', countries: ['China'], label: 'CHINA', tone: 'sage' },
      { zone: [79, 22, 9, 14], countries: ['India'], label: 'INDIA', tone: 'sage' },
      { zone: [115, -4.9, 19, 6], countries: ['Indonesia'], eastLimit: 130, label: 'INDONESIA', labelSide: 'bottom', tone: 'sage' },
      { zone: [138, 37, 5, 5], countries: ['Japan'], label: 'JAPAN', labelSide: 'right', tone: 'sage' },
      { zone: [122.5, 12, 4, 7], countries: ['Philippines'], label: 'PHILIPPINES', labelSide: 'right', tone: 'sage' },
      { zone: [30, 27, 5, 4], countries: ['Egypt', 'Sudan', 'S. Sudan', 'Libya', 'Ethiopia', 'Eritrea', 'Liberia', 'Ghana', 'Turkey', 'Syria', 'Lebanon', 'Jordan', 'Iraq', 'Iran', 'Saudi Arabia', 'Afghanistan', 'Pakistan', 'Bangladesh', 'Nepal', 'Sri Lanka', 'Myanmar', 'Thailand', 'Laos', 'Cambodia', 'Vietnam'], label: '', tone: 'sage' },
      // North Yemen only. The line follows the border with the British south, simplified.
      { zone: [44.5, 15.3, 1, 1], countries: ['Yemen'], within: [[41, 12.4], [43.45, 12.6], [44.1, 13.1], [44.7, 13.6], [45.2, 13.95], [45.6, 14.4], [46.1, 15.1], [46.7, 15.8], [47.1, 16.95], [47.1, 18.5], [41, 18.5]], label: '', tone: 'sage' }
    ],
    points: [
      { at: [107.6, -6.9], label: 'Bandung', note: 'April 1955', side: 'left' },
      { at: [20.5, 44.8], label: 'Belgrade', note: 'September 1961', side: 'left' },
      { at: [37.6, 55.8], label: 'Moscow', note: 'the kitchen, July 1959', side: 'right' },
      { at: [13.4, 52.5], label: 'Berlin', note: 'two German states, 1949', side: 'left' },
      { at: [-74, 40.7], label: 'New York', note: 'United Nations, 1960', side: 'right' },
      { at: [-0.2, 5.6], label: 'Accra', note: 'Gold Coast, later Ghana', side: 'left', labelAt: [1, -6] }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'The United States' },
      { kind: 'area', tone: 'bronze', text: 'The Soviet Union' },
      { kind: 'area', tone: 'sage', text: 'Sent a government to Bandung in 1955' }
    ],
    note: 'BeHistorical instructional map, drawn from modern outlines, not the borders of 1955. Vietnam sent two governments, North and South. Only North Yemen is shaded; the south was under British rule. The Gold Coast was still a British colony.'
  },
  {
    id: 'topic-8-3',
    code: 'Topic 8.3',
    title: 'Two Alliances, and Three Wars Somewhere Else',
    borders: [[[10.95, 54.0], [10.9, 53.95], [10.6, 53.35], [11.6, 53.05], [11.2, 52.85], [10.95, 52.5], [11.0, 52.1], [10.6, 51.75], [10.6, 51.55], [10.0, 51.4], [10.2, 51.0], [10.0, 50.7], [10.2, 50.5], [10.7, 50.35], [11.2, 50.45], [11.5, 50.4], [12.1, 50.3]]],
    subtitle: 'NATO and the Warsaw Pact in 1960, and the wars in Korea, Angola and Nicaragua',
    outlines: 'countries',
    highlights: [
      { zone: [-98, 42, 23, 4], countries: ['United States of America', 'Canada', 'Iceland', 'Norway', 'Denmark', 'United Kingdom', 'Belgium', 'Netherlands', 'Luxembourg', 'Portugal', 'Italy', 'Greece', 'Turkey'], label: 'UNITED STATES', tone: 'gold' },
      { zone: [9, 51, 1, 1], countries: ['Germany'], within: [[5,47],[5,55.2],[9.5,55.2],[10.95,54.4],[10.9,53.95],[10.6,53.35],[11.6,53.05],[11.2,52.85],[10.95,52.5],[11.0,52.1],[10.6,51.75],[10.6,51.55],[10.0,51.4],[10.2,51.0],[10.0,50.7],[10.2,50.5],[10.7,50.35],[11.2,50.45],[11.5,50.4],[12.1,50.3],[13.9,48.9],[13.9,47]], label: '', tone: 'gold' },
      { zone: [2, 47, 1, 1], countries: ['France'], within: [[-6, 41], [10, 41], [10, 52], [-6, 52]], label: '', tone: 'gold' },
      { zone: [92, 58, 40, 4.3], labelSide: 'above', countries: ['Russia', 'Estonia', 'Latvia', 'Lithuania', 'Belarus', 'Ukraine', 'Moldova', 'Georgia', 'Armenia', 'Azerbaijan', 'Kazakhstan', 'Uzbekistan', 'Turkmenistan', 'Kyrgyzstan', 'Tajikistan', 'Poland', 'Czechia', 'Slovakia', 'Hungary', 'Romania', 'Bulgaria', 'Albania'], label: 'SOVIET UNION', tone: 'plum' },
      { zone: [12.5, 52, 1, 1], countries: ['Germany'], within: [[10.95,54.4],[10.9,53.95],[10.6,53.35],[11.6,53.05],[11.2,52.85],[10.95,52.5],[11.0,52.1],[10.6,51.75],[10.6,51.55],[10.0,51.4],[10.2,51.0],[10.0,50.7],[10.2,50.5],[10.7,50.35],[11.2,50.45],[11.5,50.4],[12.1,50.3],[15.3,50.6],[15.3,54.8],[12,54.9]], label: '', tone: 'plum' },
      { zone: [127.5, 38, 4, 5], countries: ['North Korea', 'South Korea', 'Angola', 'Nicaragua'], label: '', tone: 'sage' }
    ],
    points: [
      { at: [13.4, 52.5], dot: 4, label: 'Berlin', note: 'tanks face off, 1961', side: 'right' },
      { at: [29, 39.2], label: 'Turkey', note: 'American missiles, 1961-63', side: 'left', labelAt: [18.5, 33.6] },
      { at: [-79, 22], label: 'Cuba', note: 'Soviet missiles, 1962', side: 'right' },
      { at: [127, 37.6], label: 'Korea', note: 'war, 1950-53', side: 'right' },
      { at: [13.2, -8.8], label: 'Angola', note: 'war, 1975-2002', side: 'left' },
      { at: [-86, 12.6], label: 'Nicaragua', note: 'war, 1980s', side: 'left' }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'NATO in 1960' },
      { kind: 'area', tone: 'plum', text: 'The Warsaw Pact in 1960' },
      { kind: 'area', tone: 'sage', text: 'A proxy war was fought here' }
    ],
    note: 'BeHistorical instructional map, drawn from modern outlines, not the borders of 1960. The line between the two German states is simplified. Overseas lands ruled by NATO members are not shaded.'
  },
  {
    id: 'topic-8-4',
    code: 'Topic 8.4',
    title: 'Who Gets the Land?',
    subtitle: 'China, and five other places where a government shared out land, 1950 to 1975',
    outlines: 'countries',
    highlights: [
      { zone: [93, 36.5, 14, 4], countries: ['China'], label: 'CHINA', tone: 'plum' },
      { zone: [105, 20, 3, 3], countries: ['Vietnam'], within: [[101, 17], [109, 17], [109, 24], [101, 24]], label: '', tone: 'plum' },
      { zone: [40, 9, 4, 4], countries: ['Ethiopia'], label: '', tone: 'plum' },
      { zone: [76.5, 10, 1, 2], countries: ['India'], within: [[74.8, 12.9], [75.9, 12.0], [77.0, 10.9], [77.4, 9.6], [77.2, 8.2], [75.5, 8.2], [74.4, 12.5]], label: '', tone: 'plum' },
      { zone: [53, 32, 5, 5], countries: ['Iran', 'Guatemala'], label: '', tone: 'sage' }
    ],
    points: [
      { at: [116.4, 39.9], label: 'Beijing', note: "People's Republic, 1949", side: 'right' },
      { at: [115, 31.2], label: 'Macheng', note: 'the false harvest, 1958', side: 'right' },
      { at: [105.6, 18.6], label: 'Vietnam', note: 'the north, from 1953', side: 'right', labelAt: [111.5, 15], dot: 0 },
      { at: [38.7, 9], label: 'Ethiopia', note: 'land law, 1975', side: 'left' },
      { at: [76.2, 9.9], label: 'Kerala, India', note: 'elected 1957, reform 1970', side: 'left', labelAt: [84, 0], dot: 0 },
      { at: [51.4, 35.7], label: 'Iran', note: 'from 1962', side: 'left' },
      { at: [-91.2, 14.4], label: 'Guatemala', note: '1952 to 1954', side: 'left', labelAt: [-100, 5], dot: 0 }
    ],
    legend: [
      { kind: 'area', tone: 'plum', text: 'Shared out by communists, or by soldiers who became communists' },
      { kind: 'area', tone: 'sage', text: 'Shared out by a king or an elected president' }
    ],
    note: 'BeHistorical instructional map, drawn from modern outlines, not the borders of the time. Ethiopia then included Eritrea, which is not shaded. Kerala is one state of India, and its shape here is simplified. Other countries shared out land too.'
  },
  {
    id: 'topic-8-5',
    code: 'Topic 8.5',
    title: 'Two Roads Out of Empire',
    subtitle: 'Six places that became independent, 1947 to 1975, and three movements that wanted something else',
    outlines: 'countries',
    highlights: [
      { zone: [77, 22, 12, 12], countries: ['India', 'Pakistan', 'Bangladesh'], label: '', tone: 'gold' },
      { zone: [-1.2, 8, 2, 3], countries: ['Ghana'], label: '', tone: 'gold' },
      { zone: [-4, 15, 14, 9], countries: ['Senegal', 'Guinea', 'Mali', 'Niger', "Côte d'Ivoire", 'Benin', 'Burkina Faso', 'Mauritania'], label: '', tone: 'gold' },
      { zone: [106, 16, 4, 8], countries: ['Vietnam'], label: '', tone: 'plum' },
      { zone: [2.6, 28, 9, 9], countries: ['Algeria'], label: '', tone: 'plum' },
      { zone: [17.5, -12.3, 6, 6], countries: ['Angola'], label: '', tone: 'plum' }
    ],
    points: [
      { at: [79, 23], label: 'India', note: 'and Pakistan, 1947', side: 'right', labelAt: [72, 2], dot: 0 },
      { at: [-1.2, 7.5], label: 'Gold Coast', note: 'Ghana, 1957', side: 'left', labelAt: [-22, -6], dot: 0 },
      { at: [-7, 17], label: 'French West Africa', note: 'Guinea 1958, the rest 1960', side: 'left', labelAt: [-30, 22], dot: 0 },
      { at: [107, 16], label: 'Vietnam', note: '1954', side: 'right', labelAt: [113, 31], dot: 0 },
      { at: [2.6, 29], label: 'Algeria', note: '1962', side: 'right', labelAt: [30, 48], dot: 0 },
      { at: [17.5, -12.3], label: 'Angola', note: '1975', side: 'right', labelAt: [48, -20], dot: 0 },
      { at: [74.3, 31.5], label: 'Lahore', note: 'Muslim League, 1940', side: 'right', labelAt: [86, 42] },
      { at: [7.5, 6], label: 'Biafra', note: '1967 to 1970', side: 'right', labelAt: [32, 2] },
      { at: [-71.2, 46.8], label: 'Québec', note: 'votes, 1980 and 1995', side: 'left' }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'Left the empire by talks' },
      { kind: 'area', tone: 'plum', text: 'Left the empire after a war' },
      { kind: 'dot', text: 'A movement that wanted something else' }
    ],
    note: 'BeHistorical instructional map, drawn from modern outlines, not the borders of the time. Many other colonies became independent in these years and are not shaded.'
  },
  {
    id: 'topic-8-6',
    code: 'Topic 8.6',
    title: 'Who Holds the Keys?',
    subtitle: 'New borders, new owners and old ties, 1947 to 1975',
    outlines: 'countries',
    highlights: [
      // Drawn one by one, so that the lines of 1947 show between them.
      { zone: [79, 22, 8, 10], countries: ['India'], label: '', tone: 'gold' },
      { zone: [69, 30, 6, 6], countries: ['Pakistan'], label: '', tone: 'sky' },
      { zone: [90, 24, 2, 2], countries: ['Bangladesh'], label: '', tone: 'sky' },
      { zone: [35, 31.5, 1, 1], countries: ['Israel'], label: '', tone: 'gold' },
      { zone: [105, 12.5, 3, 3], countries: ['Cambodia'], label: '', tone: 'gold' },
      { zone: [30, 27, 4, 4], countries: ['Egypt'], label: '', tone: 'sage' },
      { zone: [80.7, 7.5, 1, 1], countries: ['Sri Lanka'], label: '', tone: 'sage' },
      { zone: [35, -6, 4, 4], countries: ['Tanzania'], label: '', tone: 'sage' }
    ],
    points: [
      { at: [74.3, 31.5], label: 'Lahore', note: 'Partition, 1947', side: 'right', labelAt: [88, 44] },
      { at: [35.2, 31.8], label: 'Jerusalem', note: 'war, 1948', side: 'right', labelAt: [44, 40], dot: 0 },
      { at: [105, 12.5], label: 'Cambodia', note: 'independent, 1953', side: 'right', labelAt: [108, 27], dot: 0 },
      { at: [32.9, 24], label: 'Aswan', note: 'the High Dam, 1970', side: 'left', labelAt: [14, 12] },
      { at: [80.7, 7.5], label: 'Sri Lanka', note: 'tea estates, 1975', side: 'right', labelAt: [86, -6], dot: 0 },
      { at: [35, -6], label: 'Tanzania', note: 'the Arusha Declaration, 1967', side: 'right', labelAt: [46, -16], dot: 0 }
    ],
    flows: [
      { from: [72, 30], to: [-0.1, 52.5], via: [[50, 57]], tone: 'plum', label: 'South Asians to Britain' },
      { from: [3, 36.5], to: [2.4, 47.5], tone: 'plum', label: 'Algerians to France' },
      { from: [122, 14], to: [176, 27], tone: 'plum', label: 'Filipinos to the United States' },
      // Arrow 3 again, coming in from the left edge (no label, so no second badge).
      { from: [-180, 28.5], to: [-121.5, 36.5], tone: 'plum', bow: -0.06 }
    ],
    legend: [
      { kind: 'area', tone: 'gold', text: 'New states: India, Israel and Cambodia' },
      { kind: 'area', tone: 'sky', text: 'A new state in two parts, cut out of British India: Pakistan' },
      { kind: 'area', tone: 'sage', text: 'The government took charge of the economy' },
      { kind: 'flow', step: 1, tone: 'plum', text: 'South Asians to Britain' },
      { kind: 'flow', step: 2, tone: 'plum', text: 'Algerians to France' },
      { kind: 'flow', step: 3, tone: 'plum', text: 'Filipinos to the United States' }
    ],
    note: 'Drawn from modern outlines. Pakistan had two parts until 1971; the eastern one is now Bangladesh. Arrows are not routes; arrow 3 runs off the right edge and in from the left. India\'s government also took charge of banks, in 1969.'
  }
];
