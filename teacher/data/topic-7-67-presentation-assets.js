/* Combined lesson 7.67 (Topics 7.6 and 7.7) data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 *
 * Seven new AI reconstructions for this lesson are in assets/images/topics/7-67/.
 * Their prompts, "check before use" lists and check results are in
 * docs/TOPIC-7-67-IMAGE-PROMPTS.md. Every one carries ai:true, so the renderer
 * labels it exactly "Historical Reconstruction - AI Generated". They set a
 * scene, are never evidence and never appear in the Evidence Lab. The
 * photographs and posters from the time are Commons files with their own credits.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const N='../assets/images/topics/7-67/';
const C='../assets/images/commons/';
const made=(file,alt,position)=>({ai:true,url:N+file,alt:'A historical reconstruction, AI-generated: '+alt,position:position||'50% 50%'});
const photo=(file,alt,credit,position)=>({url:C+file,alt,credit,position:position||'50% 50%'});
const KITCHEN=made("recreation-germany-radio-1936.jpg","a German family in a dim kitchen in the winter of 1936: a woman holds a plate and a towel beside a green tiled stove, a man with a mustache leans toward a dark radio on a shelf, a white-haired grandmother knits in a chair, a girl with braids stands at a window with snow on the roofs outside, and a small boy plays on the floor with a wooden train","50% 50%");
const BERLIN=made("recreation-berlin-no-work-1932.jpg","people without work stand along a brick wall on a cold, foggy street in Berlin in the winter of 1932: a tall man in a long gray coat, a stout man with a white beard, a woman in a dark red hat holding a tin cup, a man in a tie and dark coat, and a boy in a cap and scarf, with a tram coming through the fog","70% 50%");
const ROAD=made("recreation-poland-road-1939.jpg","people leave home on a dusty road in Poland in September 1939: a farmer leads a brown horse and a cart piled with bedding and hens in a basket, his wife walks beside him, a small boy sits on top of the load, a girl pushes a bicycle with a suitcase, and a man in a dusty suit carries a briefcase, with smoke rising far behind them","50% 40%");
const SHELTER=made("recreation-london-underground-1940.jpg","Londoners spend the night on the platform of an Underground station in the autumn of 1940: a stout woman in a hat pours from a flask, a man in a uniform cap sleeps against the tiled wall, a mother in a headscarf covers a small boy with a blanket, and a girl reads a book by the light of a lantern","50% 55%");
const URALS=made("recreation-urals-factory-1941.jpg","a factory with no roof in the Ural mountains, Soviet Union, in the winter of 1941: a woman in a shawl works at a metal lathe, a boy stands on a crate to reach his machine, an old man in a fur hat and glasses checks a part, and a young woman works beyond him, while snow falls through the open beams and a fire burns in a barrel","50% 50%");
const VAN=made("recreation-gold-coast-cinema-van-1941.jpg","a village in the Gold Coast, now Ghana, at sunset in 1941: an old man in bright woven cloth sits on a carved stool, a man in a white shirt speaks to people beside a white screen, a woman holds a baby, a farmer leans on a hoe, two children sit on the ground, a woman in blue cloth folds her arms, and a dark green van with a loudspeaker is parked under a tree","62% 50%");
const PAPER=made("recreation-japan-paper-1944.jpg","five schoolgirls in dark work clothes and white headbands paste large sheets of paper on long tables in a cold hall in Japan in the winter of 1944","40% 50%");
const RALLY=photo("reichsparteitag-1935-gro-er-appell-28-1121m-original-88f414.jpg","A black-and-white photograph of thousands of men in helmets and packs standing in rows, seen from behind, facing a building with a swastika banner","Nuremberg, 1935 · Charles Russell Collection, U.S. National Archives · Public domain","50% 60%");
const HESTON=photo("munichagreement-025cfc.jpg","A black-and-white photograph of a large crowd around an airplane; in the middle a man in a dark coat stands at microphones and holds up a sheet of paper","Heston, 30 September 1938 · Ministry of Information · Public domain","55% 45%");
const ZEC=photo("kriegsplakate-6-db-e48a14.jpg","A color poster: a woman in a dark work coat throws her arms wide under lines of planes, above the words Women of Britain, come into the factories","Philip Zec, 1941 · Public domain","50% 30%");
const RIVET=photo("a-girl-riveting-machine-operator-at-the-douglas-aircraft-company-plant-b84843.jpg","A color photograph of a woman in a yellow sweater and a bright headscarf working on a long metal part of an airplane wing","Alfred Palmer, October 1942 · Library of Congress · Public domain","60% 45%");
const SHELLS=photo("76-825e56.jpg","A black-and-white photograph of a young woman in a headscarf at a machine in a factory, with finished artillery shells stacked beside her","Olga Ignatovich, January 1942 · Komsomolskaya Pravda · CC BY-SA 3.0","28% 45%");
const set=(phase,add)=>{const s=T.slides.find(x=>x.phase===phase);if(s)s.template=Object.assign({},s.template||{},add);};
const side=(phase,which,visual)=>{const s=T.slides.find(x=>x.phase===phase);if(s)s.template[which]=Object.assign({},s.template[which],{visual});};
const panel=(phase,i,visual)=>{const s=T.slides.find(x=>x.phase===phase);if(s)s.template.panels[i]=Object.assign({},s.template.panels[i],{visual});};
set('question',{visual:KITCHEN});
set('depression',{visual:BERLIN});
set('power',{visual:RALLY});
set('munich',{visual:HESTON});
set('poland',{visual:ROAD});
set('totalwar',{visual:SHELTER});
panel('work',0,ZEC);
panel('work',1,RIVET);
panel('work',2,SHELLS);
side('reach','left',URALS);
side('reach','right',PAPER);
set('colonies',{visual:VAN});
set('close',{visual:KITCHEN});
})();
