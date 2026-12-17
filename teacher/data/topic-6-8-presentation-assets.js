/* Topic 6.8 data-only visual assignments. Safe to evaluate in Node: no DOM.
 * Read by the teacher surface and by scripts/build-teaching-os-student-decks.js.
 *
 * Jeff asked (2026-12-15) for five or six photorealistic cinematic
 * reconstructions "or, since this is a capstone topic, reuse images from
 * throughout the unit." The deck does both. Five new AI reconstructions,
 * generated in Canva from the prompts in docs/TOPIC-6-8-IMAGE-PROMPTS.md and
 * checked there against each prompt's "check before use" list, each a place
 * and decade no earlier Unit 6 picture used: Liverpool, a district office, a
 * bazaar, a Congo rubber post and Fashoda (files in assets/images/topics/6-8/); four are used, and Fashoda is kept for Unit 7.
 * Six reused, unchanged, with their own alts, from the topics that taught
 * them: Adwa, Sokoto and the first Congress (6.3), Port Louis and Genoa (6.6),
 * and Chinatown (6.7). Each carries `ai: true`, so the renderer labels it
 * exactly "Historical Reconstruction - AI Generated". They are scenes, never
 * evidence, and never appear in the Evidence Lab, which keeps six real
 * objects. No picture shows violence: the Congo picture shows a weighing
 * line, and the abuses are carried in words.
 *
 * Caption limits from the check results: the bazaar's cloth looks hand
 * block-printed, so nothing on the slide says the picture shows British
 * factory cloth; the argument about cloth is carried in words.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const by=id=>T.slides.find(s=>s.phase===id);
const A='../assets/images/topics/6-8/';
const ai=(file,alt,position,dir)=>({ai:true,url:(dir||A)+file,alt:'A historical reconstruction, AI-generated: '+alt,position:position||'50% 50%'});
const LIVERPOOL=ai('liverpool-quay-1895.jpg','on a wet stone quay at the Liverpool docks about 1895, dock workers in flat caps and waistcoats move bales of cotton with hooks and a hand cart, beside barrels of palm oil, a heap of dark rubber balls and wooden tea chests, while a horse and wagon wait and steamships with tall smoking funnels lie in the basin in front of brick warehouses','50% 50%');
const DISTRICT=ai('district-office-1890.jpg','in a high whitewashed office in northern India about 1890, under a cloth punkah fan, one British official in a white suit sits at a wooden desk with his sun helmet beside him, while an elderly Indian farmer in a turban and shawl hands him a paper and his son stands behind, Indian clerks in white write at low desks along the wall, and an orderly with a red sash waits by the door','50% 50%');
const BAZAAR=ai('cloth-bazaar-1885.jpg','in a covered bazaar lane in northern India about 1885, a cloth seller sits on a white mat among stacked bolts of printed cotton and unrolls a length for a village farmer in a turban and his wife in a sari, while across the lane a weaver sits at a wooden hand loom in a dim doorway','45% 50%');
const CONGO=ai('congo-rubber-post-1900.jpg','at a rubber collection post in the Congo basin about 1900, barefoot villagers wait in line with woven baskets of dark rubber balls beside a hanging balance scale, an African sentry in a dark blue uniform and red fez stands by with a long stick, and a European agent in a white suit and sun helmet writes in a ledger under the eaves of a thatched storehouse','50% 45%');
const BERLIN={url:'../assets/images/commons/kongokonferenz-e96b3e.jpg',alt:'A wood engraving of the Berlin Conference of 1884: delegates of European powers, the United States and the Ottoman Empire around a table under a large map of Africa',sourceUrl:'https://commons.wikimedia.org/wiki/File:Kongokonferenz.jpg',credit:'After Adalbert von Roessler, Über Land und Meer, 1884-85 · public domain',position:'50% 40%'};
// Fashoda (made in this build) is not used: review pass 2 found Fashoda belongs to Topic 7.2, so 6.8 hands off in one line.
const FASHODA_UNUSED=ai('fashoda-1898.jpg','on the White Nile at Fashoda in 1898, French officers in white uniforms and sun helmets and West African soldiers in dark blue uniforms and red caps stand by a low mud-brick wall under a French flag, while a steamer with one tall funnel and an awning sits on the wide brown river, a rowing boat crosses toward the bank, and papyrus and palms line the flat shore','40% 50%');
const ADWA=ai('adwa-ethiopian-army-1896.jpg','a vast Ethiopian army in white cotton robes and wrapped headcloths, with slung rifles, cartridge belts and round shields, marches in long columns down rocky slopes among steep flat-topped mountains near Adwa in low morning light, led by riders in lion-mane headdresses, with dust drifting over the valley','50% 50%','../assets/images/topics/6-3/');
const SOKOTO=ai('sokoto-scholars-1820s.jpg','under a thatched shade roof in a mud-brick compound in Hausaland, five Muslim scholars in white and indigo robes, most in white turbans, sit on woven mats: an old teacher explains, a young student writes on a wooden board, one copies a loose manuscript page and another reads a single leaf, with loose pages in tooled leather satchels, small ink pots, a reed pen and clay water jars, and a low flat-roofed earthen building with small pinnacles across the sandy yard','50% 50%','../assets/images/topics/6-3/');
const CONGRESS=ai('congress-delegates-bombay-1885.jpg','in a whitewashed hall with tall arched windows and wooden shutters, a bareheaded delegate in a long dark buttoned coat and white trousers stands at a plain wooden table reading from a paper, facing rows of Indian delegates on wooden chairs in long dark coats with white trousers or dhotis, most in tall dark hats or small turbans, some bareheaded, some with pale shawls over their shoulders','50% 45%','../assets/images/topics/6-3/');
const PORTLOUIS=ai('port-louis-depot-1855.jpg','at an immigration depot in Port Louis, Mauritius, about 1855, newly arrived workers from India in white cotton and saris climb broad grey stone steps toward a low basalt building, where a British clerk and an Indian orderly hold ledgers, with sailing ships in the harbor and a sharp mountain peak behind','50% 45%','../assets/images/topics/6-6/');
const GENOA=ai('genoa-emigrants-1890s.jpg','Italian emigrant families with sacks, baskets and trunks wait on a stone quay beside a steamship with one funnel and sailing masts in the 1890s, with rowing boats on the water and the city climbing the hillside behind','50% 45%','../assets/images/topics/6-6/');
const CHINATOWN=ai('chinatown-1885.jpg','a foggy morning on a street in San Francisco\'s Chinatown about 1885: shops under wooden awnings with dried fish and vegetables, paper lanterns and blank signboards, men in dark jackets with long queues, two small boys by a doorway, and a man carrying two baskets on a shoulder pole','50% 45%','../assets/images/topics/6-7/');
const setTemplate=(phase,add)=>{const s=by(phase);if(s)s.template=Object.assign({},s.template||{},add);return s;};
const setEach=(phase,key,visuals)=>{const s=by(phase);if(!s||!s.template||!Array.isArray(s.template[key]))return;s.template[key]=s.template[key].map((x,i)=>visuals[i]?Object.assign({},x,{visual:visuals[i]}):x);};
setTemplate('question',{visual:LIVERPOOL});
setTemplate('rulers',{visual:DISTRICT});
setTemplate('bazaar',{visual:BAZAAR});
setEach('pushback','panels',[ADWA,SOKOTO,CONGRESS]);
setEach('move','tiles',[PORTLOUIS,GENOA,CHINATOWN]);
setTemplate('congo',{visual:CONGO});
setTemplate('close',{visual:BERLIN});
})();
