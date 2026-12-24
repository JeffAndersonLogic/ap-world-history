/* Topic 6.2 data-only visual assignments. Safe to evaluate in Node: no DOM.
 * Read by the teacher surface and by scripts/build-teaching-os-student-decks.js.
 *
 * Two kinds of picture, kept apart.
 *
 * Real historical objects, already mirrored in this repository. The question
 * and landing slides open and close on one, under Jeff's standard of
 * 2026-10-14, and the contextualization model uses one:
 * - kongokonferenz-e96b3e.jpg: wood engraving after Adalbert von Roessler, the Berlin
 *   Conference, 1884 (Commons, public domain). The delegates' names are
 *   printed under the picture.
 * - voc-faaae0.jpg: Joseph Mulder, "'t Oost Indische Magazyn, en
 *   Scheeps-Timmer-Werf," the Dutch East India Company's warehouse and
 *   shipyard in Amsterdam (Commons, public domain; the Rijksmuseum dates its
 *   printed copy, RP-P-2019-659, to 1726).
 * - topics/5-6/kokunimasa-pyongyang-victory-1894.jpg: Utagawa Kokunimasa, "Our
 *   army's great victory at Pyongyang Castle," 1894, right sheet of a
 *   triptych. Library of Congress 2008660405 (already used by Topic 5.6).
 *
 * Historical reconstructions, AI-generated on 2026-12-11 at Jeff's request
 * ("photorealistic historical cinematic recreations ... use the images from
 * unit 4 as a reference"), with Canva's image generator, from the prompts in
 * docs/TOPIC-6-2-IMAGE-PROMPTS.md, each checked by eye against that file's
 * "check before use" list before it was kept (two failed and were made again).
 * They live in assets/images/topics/6-2/. `ai: true` prints the house label,
 * "Historical Reconstruction - AI Generated", on every one; they evoke a road,
 * they are not evidence of it, and none appears in the Evidence Lab.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const by=id=>T.slides.find(s=>s.phase===id);
const C='../assets/images/commons/';
const A='../assets/images/topics/6-2/';
const BERLIN={url:C+'kongokonferenz-e96b3e.jpg',alt:'A black-and-white engraving of men in dark coats around a long table in a panelled room, some seated and some standing, with a large map of Africa hanging on the wall behind them and a row of printed names along the bottom',credit:'After Adalbert von Roessler, Über Land und Meer, 1884-85 · Public domain',ratio:1.30,position:'50% 40%'};
const VOC={url:C+'voc-faaae0.jpg',alt:'A black-and-white engraving of a very long warehouse, several storeys high, with a central clock tower, with a shipyard in front of it where workers build a ship\'s hull among stacks of timber, and a sailing ship moored in the water in the foreground',credit:'Joseph Mulder · Public domain',ratio:1.262,position:'50% 50%'};
const KOKU={url:'../assets/images/topics/5-6/kokunimasa-pyongyang-victory-1894.jpg',alt:'A colored Japanese woodblock print of Japanese army officers in dark uniforms and peaked caps, some on horseback, gathered around a map spread on the ground under a red and white rising-sun flag, with soldiers behind them',credit:'Utagawa Kokunimasa, 1894 (one sheet of a three-sheet print) · Library of Congress 2008660405',ratio:0.683,position:'50% 40%',fit:'contain'};
const ai=(file,alt,position)=>({ai:true,url:A+file,alt:'A historical reconstruction, AI-generated: '+alt,position:position||'50% 50%'});
const ALLAHABAD=ai('allahabad-proclamation-1858.jpg','outside the red sandstone walls of a Mughal fort in India, 1858, a British official in a dark coat stands on a red-draped platform reading from a large paper, between ranks of British and Indian soldiers in red coats with rifles, while a crowd of Indian men in white cotton and turbans sits and listens and a Union flag flies','50% 45%');
const CHAMBER=ai('belgian-chamber-congo-vote-1908.jpg','a parliament chamber in Brussels, 1908, with dark wooden benches, marble columns and chandeliers, where bearded men in dark frock coats sit and stand, one deputy speaking with his hand raised while others raise theirs, and a clerk writes at a table below the presiding officer','50% 40%');
const TAIWAN=ai('japanese-landing-taiwan-1895.jpg','Japanese soldiers in dark blue uniforms with white cap covers and packs wade ashore from rowing boats onto a rocky beach on Taiwan in the rain, 1895, with steep forested hills behind them and gray steam warships trailing smoke offshore, while two officers point the way from a rock','50% 45%');
const NIGER=ai('french-column-upper-niger-1890.jpg','a French column on the upper Niger, about 1890: West African soldiers in red caps, dark blue jackets, red sashes and white trousers march along a red dirt track through dry savanna with acacia trees, behind French officers in white uniforms and helmets on horseback and porters carrying loads on their heads, with dugout canoes poled on the river beside them','50% 55%');
const NZ=ai('new-zealand-settler-farm-1860.jpg','a settler farm in New Zealand, about 1860: on a hillside of burned tree stumps a settler guides a plough behind two oxen, a woman carries a bucket from a wooden cottage and a boy gathers sticks, and across the river stands a Māori village behind a wooden palisade, below hills of dense forest and tree ferns','50% 50%');
const TASHKENT=ai('russian-troops-tashkent-1865.jpg','Russian infantry in white tunics and white caps with neck-covers stand in ranks beside two bronze cannon, with a mounted officer, facing the long mud-brick walls and gate of Tashkent, 1865, with poplar trees, irrigation ditches and snow-capped mountains beyond','50% 50%');
const HOKKAIDO=ai('hokkaido-settlers-ainu-1870s.jpg','Japanese settlers on Hokkaido in the 1870s, in dark work jackets and caps, saw a felled log and chop stumps in a birch and fir forest beside a muddy track and a row of new log barracks, a surveyor at a tripod, while two Ainu men in patterned robes stand beside their own thatched house','2% 50%');
const PLAINS=ai('us-railroad-settlers-plains-1868.jpg','on the Great Plains in the late 1860s, a crew of workers lays iron rails beside a steam locomotive pulling a car of rails, with telegraph poles along the line, a train of covered wagons pulled by oxen on a trail, and a house built of sod','35% 50%');
const setTemplate=(phase,add)=>{const s=by(phase);if(s)s.template=Object.assign({},s.template||{},add);return s;};
const withPics=(phase,key,pics)=>{const s=by(phase);if(!s||!s.template||!Array.isArray(s.template[key]))return;s.template[key]=s.template[key].map((x,i)=>pics[i]?Object.assign({},x,{visual:pics[i]}):x);};
const side=(phase,key,v)=>{const s=by(phase);if(s&&s.template&&s.template[key])s.template[key]=Object.assign({},s.template[key],{visual:v});};
setTemplate('question',{visual:Object.assign({},BERLIN,{fit:'contain'})});
withPics('questions','tiles',[ALLAHABAD,TAIWAN,NIGER,NZ,TASHKENT]);
setTemplate('company',{visual:ALLAHABAD});
side('company','inset',VOC);
setTemplate('congo',{visual:CHAMBER});
setTemplate('asia',{visual:Object.assign({},TAIWAN,{position:'50% 40%'})});
setTemplate('context',{visual:KOKU});
setTemplate('berlin',{visual:BERLIN});
setTemplate('warfare',{visual:NIGER});
side('settlers','left',Object.assign({},ALLAHABAD,{position:'40% 45%'}));
side('settlers','right',NZ);
withPics('nextdoor','panels',[PLAINS,TASHKENT,HOKKAIDO]);
withPics('retell','rows',[ALLAHABAD,TAIWAN,NIGER,NZ,TASHKENT]);
setTemplate('close',{visual:Object.assign({},BERLIN,{fit:'contain'})});
})();
