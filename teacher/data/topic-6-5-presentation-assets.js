/* Topic 6.5 data-only visual assignments. Safe to evaluate in Node: no DOM.
 * Read by the teacher surface and by scripts/build-teaching-os-student-decks.js.
 *
 * Two kinds of picture, kept apart:
 *
 * Real historical objects, copied into assets/images/commons/ with their
 * credit in that folder's manifest.json, and checked by eye against their
 * captions in this build:
 *
 * - puerto-madero-silos-1900-fec157.jpg: Dock 1 of the Madero port, Buenos
 *   Aires, about 1900; photographer unknown; public domain. Brick warehouses,
 *   hydraulic cranes and horse-drawn carts; a sign reads "DIQUE-1 SECCION-4".
 *   The Commons file is named "silos", but it shows warehouses.
 * - the-hon-e-i-co-iron-steam-ship-nemesis-...-30f381.jpg: Edward Duncan,
 *   print of the East India Company's iron steamship Nemesis destroying
 *   Chinese war junks in Anson's Bay, 7 January 1841, published in London in
 *   1843; National Maritime Museum, Greenwich (PAH8893); public domain.
 * - inauguration-et-ouverture-...-canal-de-suez-17-novembre-adac37.jpg:
 *   Charles Trotin, bronze medal for the opening of the Suez Canal, 17
 *   November 1869 (inventory ND314); CC0. Lesseps's portrait over a map of
 *   the canal; names Napoleon III and Sultan Abdulaziz.
 *
 * AI reconstructions (Jeff asked for five on 2026-12-13), generated in Canva
 * from the prompts in docs/TOPIC-6-5-IMAGE-PROMPTS.md and checked there
 * against each prompt's "check before use" list. Each carries `ai: true`, so
 * the renderer labels it exactly "Historical Reconstruction - AI Generated".
 * They are scenes, never evidence, and never appear in the Evidence Lab.
 * Files are in assets/images/topics/6-5/.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const by=id=>T.slides.find(s=>s.phase===id);
const COMMONS='../assets/images/commons/';
const A='../assets/images/topics/6-5/';
const ai=(file,alt,position)=>({ai:true,url:A+file,alt:'A historical reconstruction, AI-generated: '+alt,position:position||'50% 50%'});
const CALCUTTA=ai('calcutta-opium-auction-1830s.jpg','in a high whitewashed hall with tall green-shuttered windows and dark ceiling beams, Indian merchants in white robes and turbans and men in dark coats and tall hats raise their hands to bid, rows of small plain dark wooden chests fill the floor, one chest open on round balls of opium wrapped in dried leaves, a British auctioneer lifts a gavel at a raised wooden rostrum beside two officials, and two clerks write in ledgers at a long table','50% 40%');
const HUMEN=ai('humen-opium-destruction-1839.jpg','on a grey summer day by the sea at Humen, Chinese laborers in pale and blue tunics and straw hats break open wooden chests, drop dark balls of opium into stone-lined pits of brown water, rake the sludge and tip baskets of white lime into it, while three Qing officials in dark blue robes with square badges and red-tasseled hats watch from a thatched shelter, with green hills and a stone fort across the water');
const LIGHTERS=ai('buenos-aires-lighters-1880.jpg','in the shallow brown water of the river at Buenos Aires, men in work shirts and wide hats move sacks between small sailing boats and high-wheeled carts whose horses stand in the water, while larger sailing ships and steamships lie at anchor farther out and the domes and towers of the city line the shore','50% 55%');
const ALEXANDRIA=ai('alexandria-cotton-export-house-1870s.jpg','in a vaulted stone warehouse in Alexandria, hard pressed bales of cotton bound with iron bands are stacked high, porters in white robes and turbans carry one bale between two men and push another on a low hand truck, a bale hangs in chains from a large iron beam scale, and a clerk in a red fez and a light suit writes in a ledger at a tall wooden desk, while through a wide arch two sailing ships and a steamship with sails and one funnel lie at anchor on open sea','50% 40%');
const OPOBO=ai('opobo-palm-oil-landing-1880s.jpg','on a muddy river bank in the Niger Delta, men roll large wooden casks of palm oil down planks toward dugout canoes with paddlers, two African traders in patterned wrappers, coral bead necklaces and straw hats watch beside mangroves and an oil palm hung with red fruit, and an old ship with its masts gone and a roof built over its deck lies moored in the brown river');
const DOCK={url:COMMONS+'puerto-madero-silos-1900-fec157.jpg',alt:'An old photograph of a long brick warehouse with arched openings along its front, iron cranes standing high along the building, a sign on its end wall reading DIQUE-1 SECCION-4, and a horse-drawn cart on the open ground in front',credit:'Dock 1 of the Madero port, Buenos Aires, photograph, about 1900 · Photographer unknown · Public domain',ratio:1.712,position:'50% 50%'};
const NEMESIS={url:COMMONS+'the-hon-e-i-co-iron-steam-ship-nemesis-with-boats-of-sulphur-calliope-30f381.jpg',alt:'A colored print of a sea battle: Chinese war junks with tall ribbed sails crowd the bay, one blowing apart in smoke and flame, a dark steamship with a smoking funnel lies off to the right, and men in small boats row in the foreground',credit:'Edward Duncan, the Nemesis at Anson\'s Bay, 7 January 1841, print published in London, 1843 · National Maritime Museum · Public domain',ratio:1.332,position:'50% 50%'};
const setTemplate=(phase,add)=>{const s=by(phase);if(s)s.template=Object.assign({},s.template||{},add);return s;};
const withPics=(phase,key,pics)=>{const s=by(phase);if(!s||!s.template||!Array.isArray(s.template[key]))return;s.template[key]=s.template[key].map((x,i)=>pics[i]?Object.assign({},x,{visual:pics[i]}):x);};
setTemplate('question',{visual:DOCK});
setTemplate('context',{visual:NEMESIS});
setTemplate('opium',{visual:CALCUTTA});
setTemplate('linwar',{visual:HUMEN});
// The real photograph of what the loans built, pinned over the scene of the river before the docks.
setTemplate('buenosaires',{visual:LIGHTERS,inset:{visual:DOCK,caption:'What the loans built: Dock 1, about 1900'}});
setTemplate('cotton',{visual:ALEXANDRIA});
setTemplate('palmoil',{visual:OPOBO});
// Slide 16 (egypt) carries no picture since review pass 3 (2026-12-13): in the case-file
// stamp the medal was too small to read, and full-bleed it sat under the timeline text.
withPics('retell','rows',[HUMEN,LIGHTERS,ALEXANDRIA,OPOBO]);
setTemplate('close',{visual:DOCK});
})();
