/* Topic 7.9 data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 *
 * The car (1918 and 1940), the Berlin crowd, the ammonia reactor and Yalta are
 * real photographs, served from this site with their own credit. The other
 * scenes are AI reconstructions made for Topics 7.1, 7.2, 7.5 and 7.6 and used
 * again here for retrieval; the renderer labels each one exactly "Historical
 * Reconstruction - AI Generated". None is called evidence, and none is in the
 * Evidence Lab.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const photo=(file,alt,credit,position)=>({url:'../assets/images/commons/'+file,alt,credit,position:position||'50% 50%'});
const ai=(file,alt,position)=>({ai:true,url:'../assets/images/topics/'+file,alt:'A reconstruction: '+alt,position:position||'50% 50%'});
const CAR1918=photo('armisticetrain-8067df.jpg','A black-and-white photograph: Marshal Foch, with a cane, and other officers in uniform stand beside a dark railway car marked 2419 D, among bare trees','11 November 1918 · Photographer not recorded · Public domain','50% 62%');
const CAR1940=photo('fochs-railway-car-second-time-around-1940-5b5c3d.jpg','A black-and-white photograph: a long wooden railway car stands in a clearing under tall trees while German soldiers walk and stand around it and a truck waits at its far end','June 1940 · German armed forces, photographer not named · Public domain','50% 55%');
const BERLIN=photo('bundesarchiv-bild-146-1976-033-23-unruhen-vor-dem-arbeitsamt-nordost-i-a7c577.jpg','A black-and-white photograph from above: several hundred people in hats and coats press against the doors of a large brick building in Berlin','Seiler · German Federal Archives · CC BY-SA 3.0 de','55% 50%');
const REACTOR=photo('ammoniak-reaktor-1913-oppau-retuschiert-060be9.jpg','A black-and-white photograph: a long steel tube with a ring of heavy bolts hangs from a crane in a tall factory hall, with one small worker standing below','BASF Corporate History · CC BY-SA 3.0','50% 45%');
const YALTA=photo('yalta-conference-churchill-roosevelt-stalin-b-w-ac0276.jpg','A black-and-white photograph: Churchill, Roosevelt and Stalin sit side by side in heavy coats in a courtyard, with officers standing behind them','Yalta, February 1945 · Public domain','50% 45%');
const slide=phase=>T.slides.find(x=>x.phase===phase);
const set=(phase,add)=>{const s=slide(phase);if(s)s.template=Object.assign({},s.template||{},add);};
set('question',{visual:CAR1940});
{const t=slide('car').template;t.left.visual=CAR1918;t.right.visual=CAR1940;}
{const p=slide('orders').template.panels;
 p[0].visual=ai('7-12/forbidden-city-1900.jpg','the great stone courtyard of the Forbidden City in Beijing, about 1900, with weeds between the stones and an old servant sweeping','50% 45%');
 p[1].visual=ai('7-12/petrograd-bread-line-1917.jpg','men, women and children wait in a bread line along a stone building in Petrograd in the winter of 1917','45% 30%');
 p[2].visual=ai('7-12/ankara-street-1923.jpg','a farmer in a wrapped cap talks with a young clerk in a red fez on a street in Ankara in 1923','42% 45%');}
{const t=slide('doors').template;
 t.left.visual=ai('7-2/balkan-border-1913.jpg','a new border post in the misty hills of the Balkans in 1913, where two guards stop a peasant family with an ox cart','50% 55%');
 t.right.visual=ai('7-5/mukden-station-1931.jpg','families with bundles crowd a railway platform in Mukden, Manchuria, in September 1931, beside a steam train','55% 50%');}
set('mexico',{visual:ai('7-12/morelos-sugar-estate-1912.jpg','a farming family walks down a dirt road between fields of sugar cane toward the white walls and smoking chimney of a sugar mill in Morelos, Mexico, about 1912','55% 50%')});
set('pressure',{visual:ai('7-12/agadir-bay-1911.jpg','an old man and a boy with a donkey look out from a hilltop over the bay of Agadir, Morocco, in July 1911, where a grey warship lies far out on the water','50% 45%')});
set('murder',{visual:ai('7-2/paris-mobilization-1914.jpg','people in a Paris street in early August 1914 gather beside a printed notice pasted on a wall','45% 35%')});
set('door',{visual:BERLIN});
set('force',{visual:ai('7-67/recreation-poland-road-1939.jpg','a family walks beside a horse and a loaded cart on a dusty road in Poland in September 1939, with smoke rising far behind them','60% 45%')});
set('ammonia',{visual:REACTOR});
set('close',{visual:YALTA});
})();
