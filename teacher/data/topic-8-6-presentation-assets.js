/* Topic 8.6 data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 *
 * Every picture is a real photograph, served from this site with its credit. The
 * key, the door and the lake on the key-tag slides are drawings by the template.
 * Scenes that Jeff may add are in docs/TOPIC-8-6-IMAGE-PROMPTS.md.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const C='../assets/images/commons/';
const photo=(file,alt,credit,position,more)=>Object.assign({url:C+file,alt,credit,position:position||'50% 50%'},more||{});
const COLUMNS=photo('columns-of-refugees-from-west-punjab-903c6a.jpg','A black-and-white photograph from the air: long lines of ox carts and walking people stretch across a flat plain','Refugees from West Punjab, September 1947 · Photo Division, Government of India · Public domain','50% 45%');
const GALILEE=photo('palestinian-refugees-1948-5baa2a.jpg','A black-and-white photograph: women, men and children walk along a dirt road on a stony hillside with large bundles on their heads and backs','Galilee, fall 1948 · Fred Csasznik · Public domain','50% 55%');
const CAMP=photo('ma-abara-997008136928205171-78289d.jpg','A black-and-white photograph of large dark tents on stony ground, with children at the left, and two smiling adults and two small children beside one tent','Camp for immigrants, Israel, 1950 · Benno Rothenberg, National Library of Israel · CC BY 4.0','50% 55%');
const IRAQ=photo('iraqi-jews-displaced-1951-96778f.jpg','A black-and-white photograph of a crowd of people with their belongings','Jews leaving Iraq, 1951 · Photographer not recorded · Public domain','50% 50%');
const CHEER=photo('nasser-cheered-by-supporters-in-1956-53bd2b.jpg','A black-and-white photograph of a dense crowd in a city street. Above it stands a smiling man in a dark suit, waving a white paper, with soldiers in berets around him','Cairo, 1 August 1956 · Photographer not recorded · Public domain','62% 30%');
const DAM=photo('aswan-high-dam-construction-1964-2-88ca9b.jpg','A black-and-white photograph from above of a building site: tall cranes, rails, steel rods and huge piles of broken rock','Aswan, March 1964 · Manfred Niermann · CC BY-SA 4.0','50% 50%');
const NANTERRE=photo('bidonville-de-nanterre-vers-1965-01-2deebc.jpg','A black-and-white photograph of a crowded field of low homes with patched tin and wood roofs. A few people stand in a gap between them. A large modern building with a curved roof rises behind','Nanterre, near Paris, 1964 · Jean Pottier, Archives of Hauts-de-Seine · CC BY-SA 4.0','50% 55%');
const HONDOGO=photo('collectie-tropenmuseum-de-voorzitter-van-hondogo-begroet-een-bezoeker-b573a5.jpg','A black-and-white photograph: two men talk with their arms around each other\'s shoulders while smiling children look on','The chairman of Hondogo village, Tanzania, greets a visitor, 1976 · National Museum of World Cultures · CC BY-SA 3.0','50% 25%');
const slide=phase=>T.slides.find(x=>x.phase===phase);
const set=(phase,add)=>{const s=slide(phase);if(s)s.template=Object.assign({},s.template||{},add);};
set('question',{visual:COLUMNS});
set('refugees',{visual:GALILEE,caption:'October or November 1948. Families walk from Galilee to Lebanon.'});
set('intoIsrael',{visual:CAMP,caption:'Summer 1950. A camp for new arrivals in Israel.'});
set('egypt',{pictures:[{visual:CHEER,caption:'1956: six days after Nasser takes the canal company.'},{visual:DAM,caption:'1964: the dam going up.'}]});
set('doors',{visual:NANTERRE,caption:'1964. Workers and their families built these homes from scrap. Many came from Algeria.'});
set('close',{visual:HONDOGO,place:'top'});
})();
