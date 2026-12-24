/* Combined lesson 6.12 (Topics 6.1 and 6.2) data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 * Every picture is one the 6.1 and 6.2 builds already stored, looked at and read
 * against its holder's record (see the headers of
 * teacher/data/topic-6-1-presentation-assets.js and
 * teacher/data/topic-6-2-presentation-assets.js). Scenes marked ai:true are
 * AI-generated reconstructions: they set a scene and prove nothing.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const P1={"url":"../assets/images/commons/punch-rhodes-colossus-8330fa.png","alt":"A black-and-white cartoon of a giant bareheaded man in boots, holding a pith helmet up in one hand, standing with one foot at each end of the map of Africa, arms spread wide, holding a telegraph wire that runs across the continent","credit":"Sambourne, The Rhodes Colossus, Punch, 1892 · Public domain","ratio":0.772,"position":"50% 30%","fit":"contain"};
const P2={"url":"../assets/images/commons/atelier-nadar-jules-ferry-1832-1893-ministerprasident-1880-1881-1883-1-b95d01.jpg","alt":"An oval black-and-white portrait photograph of a man with long side-whiskers and swept-back dark hair, in a dark coat and bow tie, looking to the left","credit":"Jules Ferry, photograph by the Atelier Nadar, Paris · Public domain","ratio":0.745,"position":"50% 30%"};
const P3={"url":"../assets/images/commons/herbert-spencer-ceac20.jpg","alt":"A black-and-white portrait photograph of an older bald man with white side-whiskers, in a dark coat, white shirt and black bow tie, looking straight ahead","credit":"Herbert Spencer, photograph, before 1903 · Public domain","ratio":0.649,"position":"50% 30%"};
const P4={"url":"../assets/images/commons/rudyard-kipling-head-and-shoulders-portrait-facing-right-lccn89715806-1c9c4f.jpg","alt":"A black-and-white head-and-shoulders portrait of a man with round spectacles and a thick moustache, in a dark suit, facing right","credit":"Rudyard Kipling, portrait print, 1899 · Library of Congress 89715806","ratio":0.63,"position":"50% 30%"};
const P5={"url":"../assets/images/commons/georges-clemenceau-nadar-d28afd.jpg","alt":"An oval sepia portrait photograph of a man with short hair and a drooping moustache, in a dark suit and bow tie, looking to the left","credit":"Georges Clemenceau, photograph by Nadar, probably 1870s · Public domain","ratio":0.778,"position":"50% 30%"};
const P6={"url":"../assets/images/commons/david-livingstone-photograph-by-maull-polyblank-wellcome-v0026725-b2f686.jpg","alt":"A sepia studio photograph of a seated man with dark hair and a moustache, in a dark coat and checked trousers, one arm resting on a table beside a rolled paper","credit":"David Livingstone, photograph by Maull & Polyblank, London · Wellcome Collection, CC BY 4.0","ratio":0.737,"position":"50% 30%"};
const P7={"ai":true,"url":"../assets/images/topics/6-2/allahabad-proclamation-1858.jpg","alt":"A historical reconstruction, AI-generated: outside the red sandstone walls of a Mughal fort in India, 1858, a British official in a dark coat stands on a red-draped platform reading from a large paper, between ranks of British and Indian soldiers in red coats with rifles, while a crowd of Indian men in white cotton and turbans sits and listens and a Union flag flies","position":"50% 45%"};
const P8={"ai":true,"url":"../assets/images/topics/6-2/japanese-landing-taiwan-1895.jpg","alt":"A historical reconstruction, AI-generated: Japanese soldiers in dark blue uniforms with white cap covers and packs wade ashore from rowing boats onto a rocky beach on Taiwan in the rain, 1895, with steep forested hills behind them and gray steam warships trailing smoke offshore, while two officers point the way from a rock","position":"50% 45%"};
const P9={"ai":true,"url":"../assets/images/topics/6-2/french-column-upper-niger-1890.jpg","alt":"A historical reconstruction, AI-generated: a French column on the upper Niger, about 1890: West African soldiers in red caps, dark blue jackets, red sashes and white trousers march along a red dirt track through dry savanna with acacia trees, behind French officers in white uniforms and helmets on horseback and porters carrying loads on their heads, with dugout canoes poled on the river beside them","position":"50% 55%"};
const P10={"ai":true,"url":"../assets/images/topics/6-2/new-zealand-settler-farm-1860.jpg","alt":"A historical reconstruction, AI-generated: a settler farm in New Zealand, about 1860: on a hillside of burned tree stumps a settler guides a plough behind two oxen, a woman carries a bucket from a wooden cottage and a boy gathers sticks, and across the river stands a Māori village behind a wooden palisade, below hills of dense forest and tree ferns","position":"50% 50%"};
const P11={"ai":true,"url":"../assets/images/topics/6-2/russian-troops-tashkent-1865.jpg","alt":"A historical reconstruction, AI-generated: Russian infantry in white tunics and white caps with neck-covers stand in ranks beside two bronze cannon, with a mounted officer, facing the long mud-brick walls and gate of Tashkent, 1865, with poplar trees, irrigation ditches and snow-capped mountains beyond","position":"50% 50%"};
const P12={"url":"../assets/images/commons/voc-faaae0.jpg","alt":"A black-and-white engraving of a very long warehouse, several storeys high, with a central clock tower, with a shipyard in front of it where workers build a ship's hull among stacks of timber, and a sailing ship moored in the water in the foreground","credit":"Joseph Mulder · Public domain","ratio":1.262,"position":"50% 50%"};
const P13={"ai":true,"url":"../assets/images/topics/6-2/belgian-chamber-congo-vote-1908.jpg","alt":"A historical reconstruction, AI-generated: a parliament chamber in Brussels, 1908, with dark wooden benches, marble columns and chandeliers, where bearded men in dark frock coats sit and stand, one deputy speaking with his hand raised while others raise theirs, and a clerk writes at a table below the presiding officer","position":"50% 40%"};
const P14={"ai":true,"url":"../assets/images/topics/6-2/japanese-landing-taiwan-1895.jpg","alt":"A historical reconstruction, AI-generated: Japanese soldiers in dark blue uniforms with white cap covers and packs wade ashore from rowing boats onto a rocky beach on Taiwan in the rain, 1895, with steep forested hills behind them and gray steam warships trailing smoke offshore, while two officers point the way from a rock","position":"50% 40%"};
const P15={"url":"../assets/images/topics/5-6/kokunimasa-pyongyang-victory-1894.jpg","alt":"A colored Japanese woodblock print of Japanese army officers in dark uniforms and peaked caps, some on horseback, gathered around a map spread on the ground under a red and white rising-sun flag, with soldiers behind them","credit":"Utagawa Kokunimasa, 1894 (one sheet of a three-sheet print) · Library of Congress 2008660405","ratio":0.683,"position":"50% 40%","fit":"contain"};
const P16={"url":"../assets/images/commons/kongokonferenz-e96b3e.jpg","alt":"A black-and-white engraving of men in dark coats around a long table in a panelled room, some seated and some standing, with a large map of Africa hanging on the wall behind them and a row of printed names along the bottom","credit":"After Adalbert von Roessler, Über Land und Meer, 1884-85 · Public domain","ratio":1.3,"position":"50% 40%"};
const P17={"ai":true,"url":"../assets/images/topics/6-2/allahabad-proclamation-1858.jpg","alt":"A historical reconstruction, AI-generated: outside the red sandstone walls of a Mughal fort in India, 1858, a British official in a dark coat stands on a red-draped platform reading from a large paper, between ranks of British and Indian soldiers in red coats with rifles, while a crowd of Indian men in white cotton and turbans sits and listens and a Union flag flies","position":"40% 45%"};
const P18={"ai":true,"url":"../assets/images/topics/6-2/us-railroad-settlers-plains-1868.jpg","alt":"A historical reconstruction, AI-generated: on the Great Plains in the late 1860s, a crew of workers lays iron rails beside a steam locomotive pulling a car of rails, with telegraph poles along the line, a train of covered wagons pulled by oxen on a trail, and a house built of sod","position":"35% 50%"};
const P19={"ai":true,"url":"../assets/images/topics/6-2/hokkaido-settlers-ainu-1870s.jpg","alt":"A historical reconstruction, AI-generated: Japanese settlers on Hokkaido in the 1870s, in dark work jackets and caps, saw a felled log and chop stumps in a birch and fir forest beside a muddy track and a row of new log barracks, a surveyor at a tripod, while two Ainu men in patterned robes stand beside their own thatched house","position":"2% 50%"};
const P20={"url":"../assets/images/commons/kongokonferenz-e96b3e.jpg","alt":"A black-and-white engraving of men in dark coats around a long table in a panelled room, some seated and some standing, with a large map of Africa hanging on the wall behind them and a row of printed names along the bottom","credit":"After Adalbert von Roessler, Über Land und Meer, 1884-85 · Public domain","ratio":1.3,"position":"50% 40%","fit":"contain"};
// set(phase, path inside the slide's template, picture)
const set=(phase,path,visual)=>{
  const slide=T.slides.find(s=>s.phase===phase);if(!slide)return;
  const keys=path.split('.');const last=keys.pop();
  let at=slide.template=slide.template||{};
  for(const k of keys){at=at[k];if(!at)return;}
  at[last]=visual;
};
set('question','visual',P1);
set('need','visual',P2);
set('science','visual',P3);
set('duty','visual',P4);
set('clemenceau','visual',P5);
set('souls','visual',P6);
set('questions','tiles.0.visual',P7);
set('questions','tiles.1.visual',P8);
set('questions','tiles.2.visual',P9);
set('questions','tiles.3.visual',P10);
set('questions','tiles.4.visual',P11);
set('company','inset.visual',P12);
set('company','visual',P7);
set('congo','visual',P13);
set('asia','visual',P14);
set('context','visual',P15);
set('berlin','visual',P16);
set('warfare','visual',P9);
set('settlers','left.visual',P17);
set('settlers','right.visual',P10);
set('nextdoor','panels.0.visual',P18);
set('nextdoor','panels.1.visual',P11);
set('nextdoor','panels.2.visual',P19);
set('close','visual',P20);
})();
