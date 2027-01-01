/* Topic 8.5 data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 *
 * Two scenes are AI reconstructions that Jeff made from
 * docs/TOPIC-8-5-IMAGE-PROMPTS.md, labeled by the template (ai:true): the night
 * landing strip (Biafra) and the voters' line (the closing slide, in place of a
 * 1961 photograph of Sekou Toure). Every other picture is a real photograph or a
 * real object, served from this site with its credit. The third scene, the radio
 * studio, is on the lesson page (BeSurreal).
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const C='../assets/images/commons/';
const photo=(file,alt,credit,position,more)=>Object.assign({url:C+file,alt,credit,position:position||'50% 50%'},more||{});
const SLIP=photo('1958-09-28-bulletin-referendum-fc13d9.jpg','A cream-colored voting slip dated 28 September 1958. One question is printed in French, in Arabic and in a Berber language, and the slip ends with the word Oui','A Yes slip from the vote of 28 September 1958, probably printed for Algeria · Cld.mtrr · CC BY-SA 4.0','50% 30%');
SLIP.tagPos='bl'; /* the top right corner would cover the printed words République Française */
const NEHRU=photo('lord-mountbatten-swears-in-jawaharlal-nehru-as-the-first-prime-ministe-2938fb.jpg','A black-and-white photograph of a large hall: two men in white stand facing each other on a carpet in front of two tall thrones while a crowd in white watches','Jawaharlal Nehru is sworn in, 15 August 1947 · Public domain','50% 30%');
const MODUS=photo('vietnam-france-modus-vivendi-1a36f7.jpg','A black-and-white photograph of two men shaking hands in front of a statue of the Buddha','Ho Chi Minh and Marius Moutet, 1946 · French government · Public domain','50% 30%');
const GENEVA={url:'../assets/images/commons/1954-geneva-conference-b58d28.jpg',alt:'A black-and-white photograph taken from above of a large hall. Delegates sit at long tables set in a square, with rows of people watching behind them',credit:'Geneva Conference, 1954 · US Army · Public domain',position:'50% 50%'};
const ALGIERS=photo('semaine-des-barricades-alger-1960-haute-qualite-1f5664.jpg','A black-and-white photograph of a city street blocked by a high wall of paving stones, with a crowd behind it and a banner that reads Vive Massu','Settlers\' barricade, Algiers, January 1960 · Michel Marcheux, digitized by Christophe Marcheux · CC BY-SA 3.0','50% 60%');
const LISBON=photo('revolucao-dos-cravos-89ca50.jpg','A black-and-white photograph of smiling young people crowded on top of an army vehicle with a gun, in a city street','Lisbon, April 1974 · Photographer not recorded · CC BY 4.0','50% 25%');
const ai=(file,alt,position)=>({ai:true,url:'../assets/images/topics/8-5/'+file,alt:'A historical reconstruction, AI-generated: '+alt,position:position||'50% 50%'});
const VOTERS=ai('voting-day-conakry-1958.jpg','a long, calm line of West African men and women waits outside a whitewashed schoolhouse. In front, a woman looks down at two blank slips of paper in her hands, one cream and one blue','50% 50%');
const AIRSTRIP=ai('night-airstrip-biafra-1968.jpg','at night, on a road in a forest lit by small lamps, men pass sacks from a silver cargo plane to an old truck while a priest in white writes on a clipboard','78% 50%');
const slide=phase=>T.slides.find(x=>x.phase===phase);
const set=(phase,add)=>{const s=slide(phase);if(s)s.template=Object.assign({},s.template||{},add);};
set('question',{visual:SLIP});
set('india',{visual:NEHRU,caption:'New Delhi, 15 August 1947. Lord Mountbatten, who had been the last British viceroy, swears in India\'s first prime minister.'});
set('vietnam',{pictures:[{visual:MODUS,caption:'1946: still talking. Ho Chi Minh and a French minister.'},{visual:GENEVA,caption:'1954: talking again. The conference at Geneva.'}]});
set('algeria',{visual:ALGIERS});
set('angola',{visual:LISBON,caption:'Lisbon, April 1974. Crowds climb onto an army vehicle.'});
set('biafra',{visual:AIRSTRIP,caption:'1968. Food comes in at night, past the blockade.'});
set('close',{visual:VOTERS,place:'top'});
})();
