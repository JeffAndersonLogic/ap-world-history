/* Topic 8.6 data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 *
 * Three scenes are AI reconstructions that Jeff made from
 * docs/TOPIC-8-6-IMAGE-PROMPTS.md, labeled by the template (ai:true): the locked
 * door in Lahore (Today's Question, in place of an aerial photograph of refugee
 * columns), the wooden key in Nubia (on its key tag, in place of a drawing) and the
 * night shift in Bradford (What Kept Going). Every other picture is a real
 * photograph, served from this site with its credit. The Lahore and Jerusalem keys
 * are drawings by the template.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const C='../assets/images/commons/';
const photo=(file,alt,credit,position,more)=>Object.assign({url:C+file,alt,credit,position:position||'50% 50%'},more||{});
const ai=(file,alt,position)=>({ai:true,url:'../assets/images/topics/8-6/'+file,alt:'A historical reconstruction, AI-generated: '+alt,position:position||'50% 50%'});
const DOOR=ai('locked-door-lahore-1947.jpg','the carved wooden doors of an old brick house are shut with a padlock. An older woman in a white sari walks away down the empty lane with a cloth bundle and a basket, and a ring of keys hangs at her waist','82% 50%');
const NUBIA=ai('nubian-wooden-key-1964.jpg','close up, a man\'s two hands hold a long wooden key with rows of wooden pegs at one end. Behind it are an open gateway painted with white shapes and a line of people walking toward a train','50% 85%');
const MILL=ai('night-shift-bradford-1964.jpg','at night in a textile mill, a man with a mustache and a knitted vest mends a thread on a long machine full of white bobbins. Two more men work farther down the row, and a street lamp shines through a wet window','66% 50%');
const GALILEE=photo('palestinian-refugees-1948-5baa2a.jpg','A black-and-white photograph: women, men and children walk along a dirt road on a stony hillside with large bundles on their heads and backs','Galilee, fall 1948 · Fred Csasznik · Public domain','50% 55%');
const CAMP=photo('ma-abara-997008136928205171-78289d.jpg','A black-and-white photograph of large dark tents on stony ground, with children at the left, and two smiling adults and two small children beside one tent','Camp for immigrants, Israel, 1950 · Benno Rothenberg, National Library of Israel · CC BY 4.0','50% 55%');
const IRAQ=photo('iraqi-jews-displaced-1951-96778f.jpg','A black-and-white photograph of a crowd of people with their belongings','Jews leaving Iraq, 1951 · Photographer not recorded · Public domain','50% 50%');
const CHEER=photo('nasser-cheered-by-supporters-in-1956-53bd2b.jpg','A black-and-white photograph of a dense crowd in a city street. Above it stands a smiling man in a dark suit, waving a white paper, with soldiers in berets around him','Cairo, 1 August 1956 · Photographer not recorded · Public domain','62% 30%');
const DAM=photo('aswan-high-dam-construction-1964-2-88ca9b.jpg','A black-and-white photograph from above of a building site: tall cranes, rails, steel rods and huge piles of broken rock','Aswan, March 1964 · Manfred Niermann · CC BY-SA 4.0','50% 50%');
const NANTERRE=photo('bidonville-de-nanterre-vers-1965-01-2deebc.jpg','A black-and-white photograph of a crowded field of low homes with patched tin and wood roofs. A few people stand in a gap between them. A large modern building with a curved roof rises behind','Nanterre, near Paris, 1964 · Jean Pottier, Archives of Hauts-de-Seine · CC BY-SA 4.0','50% 55%');
const HONDOGO=photo('collectie-tropenmuseum-de-voorzitter-van-hondogo-begroet-een-bezoeker-b573a5.jpg','A black-and-white photograph: two men talk with their arms around each other\'s shoulders while smiling children look on','The chairman of Hondogo village, Tanzania, greets a visitor, 1976 · National Museum of World Cultures · CC BY-SA 3.0','50% 25%');
const slide=phase=>T.slides.find(x=>x.phase===phase);
const set=(phase,add)=>{const s=slide(phase);if(s)s.template=Object.assign({},s.template||{},add);};
set('question',{visual:DOOR});
set('refugees',{visual:GALILEE,caption:'October or November 1948. Families walk from Galilee to Lebanon.'});
set('intoIsrael',{visual:CAMP,caption:'Summer 1950. A camp for new arrivals in Israel.'});
set('egypt',{pictures:[{visual:CHEER,caption:'1956: six days after Nasser takes the canal company.'},{visual:DAM,caption:'1964: the dam going up.'}]});
set('keyNubia',{visual:NUBIA});
set('doors',{visual:NANTERRE,caption:'1964. Workers and their families built these homes from scrap. Many came from Algeria.'});
set('ties',{visual:MILL,caption:'Bradford, England, 1964. The night shift in a woolen mill.'});
set('close',{visual:HONDOGO,place:'top'});
})();
