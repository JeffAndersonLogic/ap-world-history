/* Topic 7.2 data-only visual assignments. Safe to evaluate in Node: no DOM.
 * Read by the teacher surface and by scripts/build-teaching-os-student-decks.js.
 *
 * Five AI reconstructions (Jeff asked for five or six on 2026-12-15),
 * generated in Canva from the prompts in docs/TOPIC-7-2-IMAGE-PROMPTS.md and
 * checked there against each prompt's "check before use" list. Each is a
 * different place, year and kind of scene, and each is used once; none shows
 * a battle or violence. Each carries `ai: true`, so the renderer labels it
 * exactly "Historical Reconstruction - AI Generated". They are scenes, never
 * evidence, and never appear in the Evidence Lab, which keeps the real
 * objects. Files are in assets/images/topics/7-2/.
 *
 * A sixth, soldiers of the Indian Army landing at Marseille in September 1914,
 * was planned for the landing slide; Canva refused every attempt on build day
 * (it had run out of AI credits, as the 7.1 build also found), so the landing
 * slide uses a modern historical map of the empires in 1898, mirrored for the
 * course and credited on the slide. Its prompt is in the prompts file.
 *
 * Caption limits from the check results: the Agadir town is drawn larger than
 * the real Agadir of 1911, so nothing claims it shows the town as it was.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const by=id=>T.slides.find(s=>s.phase===id);
const A='../assets/images/topics/7-2/';
const C='../assets/images/commons/';
const ai=(file,alt,position)=>({ai:true,url:A+file,alt:'A historical reconstruction, AI-generated: '+alt,position:position||'50% 50%'});
const SARAJEVO=ai('sarajevo-quay-1914.jpg','a sunny morning in Sarajevo in June 1914: crowds of townspeople in summer clothes and fezzes line a riverside street hung with flags and garlands, an ornate striped town hall stands at the end of the quay, and far down the street an open touring car drives slowly toward it, with green hills and minarets behind','50% 45%');
const AGADIR=ai('agadir-1911.jpg','the bay of Agadir in Morocco in July 1911, seen from crumbling mud-brick walls on a hilltop where two Moroccan men in hooded robes look out to sea beside a donkey, with fishing boats on the beach below and a small grey warship with two funnels at anchor far out in the bay','50% 50%');
const BALKAN=ai('balkan-border-1913.jpg','a new border post in the misty autumn hills of the Balkans in 1913: a small wooden hut, a carved stone border marker and a red-and-white barrier across a muddy road, where one of two border guards in grey-brown uniforms reads a paper while a peasant family in wool clothes and a headscarf waits beside an ox cart piled with bundles and a wooden chest','50% 45%');
const TELEGRAPH=ai('foreign-ministry-telegraph-1914.jpg','a government telegraph room at night in July 1914: under green-shaded desk lamps, two clerks in waistcoats work brass telegraph keys and a printing telegraph with a paper tape, while an official in a dark frock coat reads a telegram form, with a wall clock and tall windows onto the night','40% 50%');
const PARIS=ai('paris-mobilization-1914.jpg','a Paris street in early August 1914: men in straw boaters and flat caps, women in long skirts and summer hats, a baker\'s boy with a basket of loaves and an old man with a cane gather beside a printed notice pasted on a stone wall, some talking eagerly and one woman looking worried, with a horse-drawn cart and tall apartment buildings behind','45% 50%');
const EMPIRES={url:C+'world-1898-empires-colonies-territory-8ea39f.png',alt:'A modern historical map of the world in 1898, with the empires and colonies of each power in its own color: British territory across Canada, India, Australia and much of Africa, French territory in West and North Africa and Indochina, and Russian territory across northern Asia',credit:'The world\'s empires in 1898 · modern map, CC BY-SA 3.0 (Wikimedia Commons)',fit:'contain'};
const setTemplate=(phase,add)=>{const s=by(phase);if(s)s.template=Object.assign({},s.template||{},add);return s;};
setTemplate('question',{visual:SARAJEVO});
setTemplate('morocco',{visual:AGADIR});
setTemplate('balkans',{visual:BALKAN});
setTemplate('pride',{visual:PARIS});
setTemplate('blankcheck',{visual:TELEGRAPH,side:'right'});
setTemplate('close',{visual:EMPIRES});
})();
