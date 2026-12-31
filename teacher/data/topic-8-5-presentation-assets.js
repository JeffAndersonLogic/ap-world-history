/* Topic 8.5 data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 *
 * Every picture here is a real photograph or a real object, served from this
 * site with its credit. docs/TOPIC-8-5-IMAGE-PROMPTS.md holds the prompts for
 * the scenes no photograph shows; the slides work without them.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const C='../assets/images/commons/';
const photo=(file,alt,credit,position,more)=>Object.assign({url:C+file,alt,credit,position:position||'50% 50%'},more||{});
const SLIP=photo('1958-09-28-bulletin-referendum-fc13d9.jpg','A cream-colored voting slip dated 28 September 1958. One question is printed in French, in Arabic and in a Berber language, and the slip ends with the word Oui','A Yes slip from the vote of 28 September 1958, probably printed for Algeria · Cld.mtrr · CC BY-SA 4.0','50% 30%');
const NEHRU=photo('lord-mountbatten-swears-in-jawaharlal-nehru-as-the-first-prime-ministe-2938fb.jpg','A black-and-white photograph of a large hall: two men in white stand facing each other on a carpet in front of two tall thrones while a crowd in white watches','Jawaharlal Nehru is sworn in, 15 August 1947 · Public domain','50% 30%');
const MODUS=photo('vietnam-france-modus-vivendi-1a36f7.jpg','A black-and-white photograph of two men shaking hands in front of a statue of the Buddha','Ho Chi Minh and Marius Moutet, 1946 · French government · Public domain','50% 30%');
const DBP={url:'../assets/images/commons/dien-bien-phu-1954-french-prisoners-c52799.jpg',alt:'A black-and-white photograph of a very long column of soldiers walking across open ground, some with bandages or walking sticks, with armed guards beside them',credit:'Prisoners after Dien Bien Phu, 1954 · AFP · Public domain (Wikimedia Commons)',position:'50% 50%'};
const ALGIERS=photo('semaine-des-barricades-alger-1960-haute-qualite-1f5664.jpg','A black-and-white photograph of a city street blocked by a high wall of paving stones, with a crowd behind it and a banner that reads Vive Massu','Settlers\' barricade, Algiers, January 1960 · Christophe Marcheux · CC BY-SA 3.0','50% 60%');
const LISBON=photo('revolucao-dos-cravos-89ca50.jpg','A black-and-white photograph of smiling young people crowded on top of an army vehicle with a gun, in a city street','Lisbon, April 1974 · Photographer not recorded · CC BY 4.0','50% 25%');
const TOURE=photo('ahmed-sekou-toure-na-obisku-v-ljubljani-1961-3-56315a.jpg','A brown-toned photograph of two men in long dark coats, hats in hand, walking past a long line of soldiers in helmets','Ahmed Sékou Touré, president of Guinea, on a visit to Yugoslavia, 1961 · Danilo Škofič · Public domain','50% 30%');
const slide=phase=>T.slides.find(x=>x.phase===phase);
const set=(phase,add)=>{const s=slide(phase);if(s)s.template=Object.assign({},s.template||{},add);};
set('question',{visual:SLIP});
set('india',{visual:NEHRU,caption:'New Delhi, 15 August 1947. The last British viceroy swears in India\'s first prime minister.'});
set('vietnam',{pictures:[{visual:MODUS,caption:'1946: still talking. Ho Chi Minh and a French minister.'},{visual:DBP,caption:'1954: soldiers of the French side, prisoners after Dien Bien Phu.'}]});
set('algeria',{visual:ALGIERS});
set('angola',{visual:LISBON,caption:'Lisbon, April 1974. Crowds climb onto an army vehicle.'});
set('close',{visual:TOURE});
})();
