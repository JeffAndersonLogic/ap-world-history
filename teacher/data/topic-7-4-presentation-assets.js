/* Topic 7.4 data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 *
 * No new pictures were made for this topic (Jeff, 2026-12-27). The photographs
 * and posters are Commons files from the time, with their own credits. Three
 * AI reconstructions are reused, one from Topic 7.3 and two from combined
 * lesson 7.4 + 7.5; each carries ai:true, so the renderer labels it exactly
 * "Historical Reconstruction - AI Generated". They set a scene, are never
 * evidence and never appear in the Evidence Lab.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const N='../assets/images/topics/';
const C='../assets/images/commons/';
const made=(file,alt,position)=>({ai:true,url:N+file,alt:'A historical reconstruction, AI-generated: '+alt,position:position||'50% 50%'});
const photo=(file,alt,credit,position)=>({url:C+file,alt,credit,position:position||'50% 50%'});
const LINE=photo('unemployed-men-queued-outside-a-depression-soup-kitchen-opened-in-chic-4934af.jpg','A black-and-white photograph of a long line of men in coats and hats outside a shop front under a sign that reads Free soup, coffee and doughnuts for the unemployed','Chicago, February 1931 · National Archives · Public domain','50% 8%');
const FACTORY=made('7-3/munitions-factory-1917.jpg','women in caps and work clothes fill shells at long benches in a British munitions factory in 1917, while a supervisor walks down the middle','30% 50%');
const ROOSEVELT=photo('signing-of-the-social-security-act-7d6214.jpg','A black-and-white photograph of President Franklin D. Roosevelt seated at a desk, signing a paper, with six men and one woman standing behind him','Washington, 14 August 1935 · Social Security Administration · Public domain','52% 60%');
// The two posters are shown whole, so the credit is in the slide's caption: the credit tag would cover their titles.
const EAGLE=photo('ordinamento-corporativo-dello-stato-fascista-order-of-the-corporate-st-d072ee.jpg','A black-and-white Italian poster titled Ordinamento Corporativo dello Stato Fascista: a huge dark eagle whose chest and wings are filled with boxes of small print joined by lines','','50% 50%');EAGLE.fit='contain';
const STEELWORKS=photo('construcao-da-companhia-siderurgica-nacional-csn-0c47bb.jpg','A black-and-white photograph of a huge steelworks being built: a tall blast furnace, scaffolding and cranes','Volta Redonda, Brazil, 1940s · Arquivo Nacional · Public domain','50% 35%');
const GIFTS=made('7-45/bellas-artes-gifts-1938.jpg','people line up with gifts inside the Palace of Fine Arts in Mexico City in April 1938: an old woman in a dark blue shawl holds a hen, a woman in a gray suit takes off a ring, a farmer in white cotton stands by a sack of corn, and a clerk writes in a big book at a desk','50% 34%');
const POSTER=photo('1930-db4587.jpg','A Soviet poster from 1930: on the left a red factory and tower under a flag, and on the right a green crocodile made of tanks and marked with swastikas, a walking cannon and a frog in glasses, over large Russian words','','50% 50%');POSTER.fit='contain';
const STEPPE=made('7-45/magnitogorsk-camp-1931.jpg','a workers\' camp on the snowy steppe at Magnitogorsk, Russia, about 1931: a woman chops wood, a man carries two buckets on a pole, an older man cooks on an iron stove outdoors and a boy carries planks, with rows of tents and one wooden barracks behind them','40% 50%');
const MARKET=photo('abb-6-auf-dem-lebensmittelmarkt-in-charkow-c16d81.jpg','A black-and-white photograph of a poor street market: two men in caps and a woman in a headscarf sit behind a table with a few bottles and baskets','Alexander Wienerberger, Kharkiv, 1933 · Public domain','35% 45%');
const ROAD=photo('abb-10-der-hunger-treibt-die-bauern-auf-der-wanderung-045d72.jpg','A black-and-white photograph, seen from behind, of men, women and children walking along a country road with bundles on their backs','Alexander Wienerberger, Soviet Ukraine, 1933 · Public domain','50% 60%');
const set=(phase,add)=>{const s=T.slides.find(x=>x.phase===phase);if(s)s.template=Object.assign({},s.template||{},add);};
set('question',{visual:LINE});
set('rehearsal',{visual:FACTORY});
set('newdeal',{visual:ROOSEVELT});
set('poster',{visual:EAGLE});
set('vargas',{visual:STEELWORKS});
set('mexico',{visual:GIFTS});
set('fear',{visual:POSTER});
set('steel',{visual:STEPPE});
set('cost',{visual:MARKET});
set('close',{visual:ROAD});
})();
