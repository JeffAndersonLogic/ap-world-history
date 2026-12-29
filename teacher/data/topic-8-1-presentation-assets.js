/* Topic 8.1 data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 *
 * Every picture is a real photograph, served from this site with its own
 * credit. There are no AI pictures in this topic yet: scenes Jeff can add are
 * in docs/TOPIC-8-1-IMAGE-PROMPTS.md, and each slide works without them.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const C='../assets/images/commons/';
const photo=(file,alt,credit,position)=>({url:C+file,alt,credit,position:position||'50% 50%'});
const MISSOURI=photo('surrender-of-japan-uss-missouri-restored-dacbdf.jpg','A color photograph of a battleship deck: Japanese officials in top hats and black coats and officers in green uniforms stand in rows, with American officers in khaki lined up behind them','Tokyo Bay, 2 September 1945 · US Army Signal Corps · Public domain','50% 55%');
const HANOI=photo('ba-dinh-square-september-2nd-1945-b9b523.jpg','An old photograph of a high platform draped in cloth, with a row of people standing on top, a tall flagpole rising behind them, and people and guards at its foot','Hanoi, 2 September 1945 · Photographer not recorded · Public domain','50% 62%');
const HANOI2=photo('president-ho-chi-minh-lit-la-proclamation-d-independance-sur-la-place-714a1a.jpg','A black-and-white photograph of a tall platform draped in dark cloth with a large star, a few men on top under a sunshade, and young guards in shorts standing in front','Hanoi, 2 September 1945 · Vietnamese independence front · Public domain','50% 45%');
const PRINCE=photo('president-roosevelt-and-winston-churchill-seated-on-the-quarterdeck-of-1789e5.jpg','A black-and-white photograph of Franklin Roosevelt in a suit and Winston Churchill in a naval cap, seated side by side on a ship’s deck and talking, with officers standing behind them','HMS Prince of Wales, 10 August 1941 · Lt L. C. Priest, Royal Navy · Public domain','50% 45%');
const SINGAPORE=photo('surrender-singapore-c860ab.jpg','A black-and-white photograph of British officers in helmets and shorts walking along a road beside a Japanese officer, one carrying a white flag and one the Union flag','Singapore, 15 February 1942 · Photographer not recorded · Public domain','45% 50%');
const INDIANS=photo('indian-troops-in-burma-1944-160f31.jpg','A black-and-white photograph of smiling Indian soldiers in helmets sitting on the ground with their rifles and a light machine gun','Burma, 1944 · British official photograph · Public domain','55% 45%');
const RATION=photo('a-ration-book-and-clothing-coupon-book-as-issued-to-british-civilians-e8929c.jpg','A black-and-white photograph of a British ration book standing open on a table, with a clothing coupon book marked 1942-43 lying in front of it','Britain, 1942 to 1943 · Ministry of Information · Public domain','50% 40%');
const RIVET=photo('a-girl-riveting-machine-operator-at-the-douglas-aircraft-company-plant-b84843.jpg','A color photograph of a woman with a patterned headscarf and yellow sweater working at a riveting machine on long metal aircraft parts','Long Beach, California, 1942 · Library of Congress · Public domain','55% 45%');
const TRINITY=photo('trinity-test-fireball-16ms-c3ad1e.jpg','A black-and-white photograph of a smooth glowing dome of fire rising from flat dark ground','New Mexico, 16 July 1945 · Berlyn Brixner, Los Alamos · Public domain','50% 55%');
const BERLIN=photo('berlin-the-capture-and-aftermath-of-war-1945-1947-bu8922-618a05.jpg','A black-and-white photograph of a wide empty road with a row of tanks and lines of soldiers in front of the damaged, burned-out Reichstag building','Berlin, 12 July 1945 · Capt. E. G. Malindine, British Army · Public domain','50% 45%');
const ELBE=photo('elbeday1945-nara-ww2-121-531bc7.jpg','A black-and-white photograph of two smiling young officers, one American in a helmet and one Soviet, with an arm around each other in front of flags and a sign that reads East Meets West','Near Torgau, Germany, April 1945 · Pfc. William E. Poulson, US Army · Public domain','50% 35%');
const YALTA=photo('yalta-conference-churchill-roosevelt-stalin-b-w-ac0276.jpg','A black-and-white photograph of Churchill, Roosevelt and Stalin seated side by side outdoors at Yalta, with officers standing behind them','Yalta, February 1945 · US government photographer · Public domain','50% 45%');
const slide=phase=>T.slides.find(x=>x.phase===phase);
const set=(phase,add)=>{const s=slide(phase);if(s)s.template=Object.assign({},s.template||{},add);};
set('question',{visual:MISSOURI});
const two=slide('ceremonies');
if(two){two.template.panels[0].visual=Object.assign({},MISSOURI,{ratio:1.276});two.template.panels[1].visual=Object.assign({},HANOI,{ratio:.893});}
set('charter',{visual:PRINCE});
set('singapore',{visual:SINGAPORE});
set('soldiers',{visual:INDIANS});
set('money',{visual:RATION});
set('america',{visual:RIVET});
set('technology',{visual:TRINITY});
set('soviet',{visual:BERLIN});
set('partners',{visual:ELBE});
set('model',{visual:HANOI2});
set('close',{visual:YALTA});
})();
