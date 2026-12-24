/* Combined lesson 6.45 (Topics 6.4 and 6.5) data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 * Every picture is one the 6.4 and 6.5 builds already stored, looked at and read
 * against its holder's record (see the headers of
 * teacher/data/topic-6-4-presentation-assets.js and
 * teacher/data/topic-6-5-presentation-assets.js). Scenes marked ai:true are
 * AI-generated reconstructions: they set a scene and prove nothing.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const P1={"url":"../assets/images/topics/5-4/great-exhibition-1851-hibbert-platt-spinning-machine.jpg","alt":"An old photograph of a long iron machine on a wooden floor, with rows of upright spindles and bobbins and a rail of large bobbins above","credit":"Cotton machinery by Hibbert, Platt and Sons, Great Exhibition, London, 1851, photograph published 1852 · Rijksmuseum · Public domain","ratio":1.345,"position":"50% 45%"};
const P2={"url":"../assets/images/commons/nile-river-and-delta-from-orbit-593f82.jpg","alt":"A satellite photograph of northeast Africa: a thin green strip of farmland follows the Nile north through brown desert and spreads into a wide green triangle where the river meets the dark blue Mediterranean Sea","credit":"The Nile valley and delta from orbit, a modern satellite photograph, not from the period · NASA (MODIS) · Public domain","ratio":1.273,"position":"40% 50%"};
const P3={"url":"../assets/images/commons/modernegypt-muhammad-ali-by-auguste-couder-bap-17996-d37493.jpg","alt":"A painted portrait of Muhammad Ali, an older man with a long white beard, seated on a red chair in a white turban, a dark robe and a striped sash, a gold-handled sword across his lap, his left hand holding its cord","credit":"Auguste Couder, Muhammad Ali, oil on canvas, 1841 · Versailles · Public domain","ratio":0.791,"position":"50% 30%"};
const P4={"ai":true,"url":"../assets/images/topics/6-5/calcutta-opium-auction-1830s.jpg","alt":"A historical reconstruction, AI-generated: in a high whitewashed hall with tall green-shuttered windows and dark ceiling beams, Indian merchants in white robes and turbans and men in dark coats and tall hats raise their hands to bid, rows of small plain dark wooden chests fill the floor, one chest open on round balls of opium wrapped in dried leaves, a British auctioneer lifts a gavel at a raised wooden rostrum beside two officials, and two clerks write in ledgers at a long table","position":"50% 40%"};
const P5={"ai":true,"url":"../assets/images/topics/6-5/humen-opium-destruction-1839.jpg","alt":"A historical reconstruction, AI-generated: on a grey summer day by the sea at Humen, Chinese laborers in pale and blue tunics and straw hats break open wooden chests, drop dark balls of opium into stone-lined pits of brown water, rake the sludge and tip baskets of white lime into it, while three Qing officials in dark blue robes with square badges and red-tasseled hats watch from a thatched shelter, with green hills and a stone fort across the water","position":"50% 50%"};
const P6={"url":"../assets/images/commons/the-hon-e-i-co-iron-steam-ship-nemesis-with-boats-of-sulphur-calliope-30f381.jpg","alt":"A colored print of a sea battle: Chinese war junks with tall ribbed sails crowd the bay, one blowing apart in smoke and flame, a dark steamship with a smoking funnel lies off to the right, and men in small boats row in the foreground","credit":"Edward Duncan, the Nemesis at Anson's Bay, 7 January 1841, print published in London, 1843 · National Maritime Museum · Public domain","ratio":1.332,"position":"50% 50%"};
const P7={"ai":true,"url":"../assets/images/topics/6-5/buenos-aires-lighters-1880.jpg","alt":"A historical reconstruction, AI-generated: in the shallow brown water of the river at Buenos Aires, men in work shirts and wide hats move hides and bales between small sailing boats and high-wheeled carts whose horses stand in the water, while larger sailing ships and steamships lie at anchor farther out and the domes and towers of the city line the shore","position":"50% 55%"};
const P8={"url":"../assets/images/commons/puerto-madero-silos-1900-fec157.jpg","alt":"An old photograph of a long brick warehouse with arched openings along its front, iron cranes standing high along the building, a sign on its end wall reading DIQUE-1 SECCION-4, and a horse-drawn cart on the open ground in front","credit":"Dock 1 of the Madero port, Buenos Aires, photograph, about 1900 · Photographer unknown · Public domain","ratio":1.712,"position":"50% 50%"};
const P9={"ai":true,"url":"../assets/images/topics/6-5/alexandria-cotton-export-house-1870s.jpg","alt":"A historical reconstruction, AI-generated: in a vaulted stone warehouse in Alexandria, hard pressed bales of cotton bound with iron bands are stacked high, porters in white robes and turbans carry one bale between two men and push another on a low hand truck, a bale hangs in chains from a large iron beam scale, and a clerk in a red fez and a light suit writes in a ledger at a tall wooden desk, while through a wide arch two sailing ships and a steamship with sails and one funnel lie at anchor on open sea","position":"50% 40%"};
const P10={"ai":true,"url":"../assets/images/topics/6-5/opobo-palm-oil-landing-1880s.jpg","alt":"A historical reconstruction, AI-generated: on a muddy river bank in the Niger Delta, men roll large wooden casks of palm oil down planks toward dugout canoes with paddlers, two African traders in patterned wrappers, coral bead necklaces and straw hats watch beside mangroves and an oil palm hung with red fruit, and an old ship with its masts gone and a roof built over its deck lies moored in the brown river","position":"50% 50%"};
// set(phase, path inside the slide's template, picture)
const set=(phase,path,visual)=>{
  const slide=T.slides.find(s=>s.phase===phase);if(!slide)return;
  const keys=path.split('.');const last=keys.pop();
  let at=slide.template=slide.template||{};
  for(const k of keys){at=at[k];if(!at)return;}
  at[last]=visual;
};
set('question','visual',P1);
set('cotton-egypt','visual',P2);
set('cotton-egypt','inset.visual',P3);
set('opium','visual',P4);
set('linwar','visual',P5);
set('context','visual',P6);
set('buenosaires','visual',P7);
set('buenosaires','inset.visual',P8);
set('cotton','visual',P9);
set('oil-terms','visual',P10);
set('close','visual',P8);
})();
