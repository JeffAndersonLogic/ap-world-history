/* Combined lesson 7.12 (Topics 7.1 and 7.2) data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 *
 * New AI reconstructions for this lesson are in assets/images/topics/7-12/.
 * Their prompts, "check before use" lists and check results are in
 * docs/TOPIC-7-12-IMAGE-PROMPTS.md. One more scene, the Balkan border, comes from the
 * 7.2 deck and was checked there. Every one carries ai:true, so the renderer labels it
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
const PALACE=made('forbidden-city-1900.jpg','the great stone courtyard of the Forbidden City in Beijing, about 1900, on a hot, hazy day in summer, with green weeds between the paving stones, a vast wooden hall with a double tiled roof on three white marble terraces, an old servant in a light cotton robe with a thin grey braid sweeping with a broom, and a younger servant in dark blue cotton, far across the courtyard, carrying two wooden buckets on a pole','50% 45%');
const MORELOS=made('morelos-sugar-estate-1912.jpg','a farming family in Morelos, Mexico, about 1912, seen from behind on a dirt road between fields of tall sugar cane: a father and small son in white cotton and straw hats, and a mother in a blue shawl, with the white walls, tiled roofs and tall smoking chimney of a sugar mill and a line of mountains beyond','38% 50%');
const DREADNOUGHT=made('dreadnought-slip-1906.jpg','the riveted steel hull of a battleship on a building slip at Portsmouth in January 1906, inside tall wooden scaffolding, with shipbuilders at different jobs in the yard below: an old foreman in a bowler hat reads a plan, a boy carries a bucket, a man in a leather apron warms his hands at a fire, and two men lift a plank','50% 45%');
const BREAD=made('petrograd-bread-line-1917.jpg','men, women and children of different ages wait in a bread line along a stone building in Petrograd, in the last weeks of the winter of 1917: a seated girl with a basket, a bent old woman with a stick, a mother holding a baby, a boy with a sack and an old bearded man in a fur hat, with dirty snow on the street','50% 30%');
const ANKARA=made('ankara-street-1923.jpg','a street in old Ankara in October 1923: a white-bearded farmer in a wrapped cap talks with a young clerk in a red fez and dark suit, two women in white headscarves and patterned shawls talk by a wooden door, and a carter stands with a horse and a cart of sacks and fruit, with stone houses on the hillside behind','50% 45%');
const AGADIR=made('agadir-bay-1911.jpg',"the bay of Agadir in Morocco in July 1911, seen from a crumbling mud-brick wall on a dry hilltop: an old man with a white beard sits on the wall, a barefoot boy in a blue tunic stands beside a loaded donkey, wooden fishing boats lie on the beach below, and a grey warship with two funnels is far out in the bay",'50% 50%');
const TELEGRAPH=made('foreign-ministry-telegraph-1914.jpg','a government telegraph room in Berlin at night in July 1914: a tall old official with white hair, a grey moustache and spectacles reads a telegram form, a heavy, bald clerk with a brown beard works a brass telegraph key at a long desk, and a thin young clerk with fair hair reads a paper tape from a printing telegraph, by the light of green-shaded lamps','50% 45%');
const BALKAN=ai('balkan-border-1913.jpg','a new border post in the misty autumn hills of the Balkans in 1913: a small wooden hut, a carved stone border marker and a red-and-white barrier across a muddy road, where one of two border guards in grey-brown uniforms reads a paper while a peasant family in wool clothes and a headscarf waits beside an ox cart piled with bundles and a wooden chest','50% 45%');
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
