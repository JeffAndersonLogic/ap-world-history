/* Combined lesson 7.12 (Topics 7.1 and 7.2) data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 *
 * New AI reconstructions for this lesson are in assets/images/topics/7-12/.
 * Their prompts, "check before use" lists and check results are in
 * docs/TOPIC-7-12-IMAGE-PROMPTS.md. Three more scenes come from the 7.2 deck
 * and were checked there. Every one carries ai:true, so the renderer labels it
 * exactly "Historical Reconstruction - AI Generated". They set a scene, are
 * never evidence and never appear in the Evidence Lab.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const N='../assets/images/topics/7-12/';
const A='../assets/images/topics/7-2/';
const C='../assets/images/commons/';
const scene=dir=>(file,alt,position)=>({ai:true,url:dir+file,alt:'A historical reconstruction, AI-generated: '+alt,position:position||'50% 50%'});
const made=scene(N),ai=scene(A);
const PALACE=made('forbidden-city-1900.jpg','the great stone courtyard of the Forbidden City in Beijing in the summer of 1900, with weeds between the paving stones, a vast wooden hall with a double yellow-tiled roof on white marble terraces, and two palace servants in plain blue robes sweeping in front of it with straw brooms','50% 45%');
const MORELOS=made('morelos-sugar-estate-1912.jpg','a farming family in Morelos, Mexico, about 1912, in white cotton clothes and straw hats, walks along a dirt road past a field of sugar cane, seen from behind, with the worn white walls and tall brick chimney of a sugar estate and a line of mountains beyond','24% 50%');
const DREADNOUGHT=made('dreadnought-slip-1906.jpg','the hull of a battleship under construction at Portsmouth in January 1906: bare riveted steel inside tall wooden scaffolding on a building slip, with shipyard workers in flat caps and heavy jackets below and a grey winter sky above','50% 40%');
const BREAD=made('petrograd-bread-line-1917.jpg','a long line of women in headscarves, heavy coats, long skirts and felt boots waits with baskets along the wall of a building in Petrograd, in the last weeks of the winter of 1917, with dirty snow piled along the street','50% 30%');
const ANKARA=made('ankara-assembly-1923.jpg','townspeople in wool coats, fezzes and lambskin caps stand outside a two-storey stone building with pointed-arch windows in Ankara in late October 1923, with a horse and cart on a dirt road, houses on a dry hillside and an old castle on the ridge above','50% 45%');
const AGADIR=ai('agadir-1911.jpg','the bay of Agadir in Morocco in July 1911, seen from crumbling mud-brick walls on a hilltop where two Moroccan men in hooded robes look out to sea beside a donkey, with fishing boats on the beach below and a small grey warship with two funnels at anchor far out in the bay','50% 50%');
const BALKAN=ai('balkan-border-1913.jpg','a new border post in the misty autumn hills of the Balkans in 1913: a small wooden hut, a carved stone border marker and a red-and-white barrier across a muddy road, where one of two border guards in grey-brown uniforms reads a paper while a peasant family in wool clothes and a headscarf waits beside an ox cart piled with bundles and a wooden chest','50% 45%');
const TELEGRAPH=ai('foreign-ministry-telegraph-1914.jpg','a government telegraph room at night in July 1914: under green-shaded desk lamps, two clerks in waistcoats work brass telegraph keys and a printing telegraph with a paper tape, while an official in a dark frock coat reads a telegram form, with a wall clock and tall windows onto the night','40% 50%');
const by=phase=>T.slides.find(s=>s.phase===phase);
const set=(phase,add)=>{const s=by(phase);if(s)s.template=Object.assign({},s.template||{},add);};
set('question',{visual:PALACE});
set('mexico',{visual:MORELOS});
set('morocco',{visual:AGADIR});
set('naval',{visual:DREADNOUGHT});
set('balkans',{visual:BALKAN});
set('blankcheck',{visual:TELEGRAPH,side:'right'});
set('russia',{visual:BREAD});
set('close',{visual:ANKARA});
})();
