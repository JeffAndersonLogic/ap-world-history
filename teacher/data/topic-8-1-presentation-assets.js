/* Topic 8.1 data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 *
 * Real photographs, served from this site with their own credits, except three
 * scenes Jeff made on 2026-12-29 (prompts, checks and retouching in
 * docs/TOPIC-8-1-IMAGE-PROMPTS.md). Each of those carries ai:true, so the
 * renderer prints "Historical Reconstruction - AI Generated". They are never in
 * the Evidence Lab. The July 1945 Berlin photograph gave up its slide to the
 * factory scene, because it shows British troops; it is still on the lesson page.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const C='../assets/images/commons/';
const photo=(file,alt,credit,position)=>({url:C+file,alt,credit,position:position||'50% 50%'});
const MISSOURI=photo('surrender-of-japan-uss-missouri-restored-dacbdf.jpg','A color photograph of a battleship deck: Japanese officials in top hats and black coats and officers in green uniforms stand in rows, with American officers in khaki lined up behind them','Tokyo Bay, 2 September 1945 · US Army Signal Corps · Public domain','50% 55%');
const HANOI=photo('ba-dinh-square-september-2nd-1945-b9b523.jpg','An old photograph of a high platform draped in cloth, with a row of people standing on top, a tall flagpole rising behind them, and people and guards at its foot','Hanoi, 2 September 1945 · Photographer not recorded · Public domain','50% 62%');
const PRINCE=photo('president-roosevelt-and-winston-churchill-seated-on-the-quarterdeck-of-1789e5.jpg','A black-and-white photograph of Franklin Roosevelt in a suit and Winston Churchill in a naval cap, seated side by side on a ship’s deck and talking, with officers standing behind them','HMS Prince of Wales, 10 August 1941 · Lt L. C. Priest, Royal Navy · Public domain','50% 45%');
const SINGAPORE=photo('surrender-singapore-c860ab.jpg','A black-and-white photograph of British officers in helmets and shorts walking along a road beside a Japanese officer, one carrying a white flag and one the Union flag','Singapore, 15 February 1942 · Photographer not recorded · Public domain','45% 50%');
const INDIANS=photo('indian-troops-in-burma-1944-160f31.jpg','A black-and-white photograph of smiling Indian soldiers in helmets sitting on the ground with their rifles and a light machine gun','Burma, 1944 · British official photograph · Public domain','55% 45%');
const RIVET=photo('a-girl-riveting-machine-operator-at-the-douglas-aircraft-company-plant-b84843.jpg','A color photograph of a woman with a patterned headscarf and yellow sweater working at a riveting machine on long metal aircraft parts','Long Beach, California, 1942 · Alfred T. Palmer, Library of Congress · Public domain','55% 45%');
const TRINITY=photo('trinity-test-fireball-16ms-c3ad1e.jpg','A black-and-white photograph of a smooth glowing dome of fire rising from flat dark ground','New Mexico, 16 July 1945 · Berlyn Brixner, Los Alamos · Public domain','50% 55%');
const ELBE=photo('elbeday1945-nara-ww2-121-531bc7.jpg','A black-and-white photograph of two smiling young officers, one American in a helmet and one Soviet, with an arm around each other','Near Torgau, Germany, April 1945 · Pfc. William E. Poulson, US Army · Public domain','50% 35%');
const YALTA=photo('yalta-conference-churchill-roosevelt-stalin-b-w-ac0276.jpg','A black-and-white photograph of Churchill, Roosevelt and Stalin seated side by side outdoors at Yalta, with officers standing behind them','Yalta, February 1945 · US government photographer · Public domain','50% 45%');
const M='../assets/images/topics/8-1/';
const own=(file,alt,position)=>({ai:true,url:M+file,alt:'A historical reconstruction, AI-generated: '+alt,position:position||'50% 50%'});
const QUEUE=own('british-bread-queue-1946.jpg','a line of women, two small children and an older man waits outside a small bakery on a street of brick houses; the baker hands a loaf to a woman with a ration book, and a house beside the shop is missing where a bomb fell');
const FACTORY=own('soviet-factory-moved-1941.jpg','women and older men in padded jackets and headscarves drag a heavy machine wrapped in canvas on a wooden sled over the snow, from a freight train toward an unfinished brick factory','68% 60%');
const CONGRESS=own('manchester-congress-1945.jpg','a full meeting hall, seen from the back: rows of men and women, most of them Black, in 1940s suits, coats and hats, listen to a speaker standing at a long table with three other delegates','60% 40%');
const slide=phase=>T.slides.find(x=>x.phase===phase);
const set=(phase,add)=>{const s=slide(phase);if(s)s.template=Object.assign({},s.template||{},add);};
set('question',{visual:MISSOURI});
const two=slide('ceremonies');
if(two){two.template.panels[0].visual=Object.assign({},MISSOURI,{ratio:1.276});two.template.panels[1].visual=Object.assign({},HANOI,{ratio:.893});}
set('charter',{visual:PRINCE});
set('singapore',{visual:SINGAPORE});
set('soldiers',{visual:INDIANS});
set('america',{visual:RIVET});
set('technology',{visual:TRINITY});
set('money',{visual:QUEUE});
set('soviet',{visual:FACTORY});
set('manchester',{visual:Object.assign({},CONGRESS,{tagPos:'tr'})}); // top right: the full-screen button covers the bottom corner
set('partners',{visual:ELBE});
set('model',{visual:HANOI});
set('close',{visual:YALTA});
})();
