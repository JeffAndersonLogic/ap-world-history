/* Topic 7.1 data-only visual assignments. Safe to evaluate in Node: no DOM.
 * Read by the teacher surface and by scripts/build-teaching-os-student-decks.js.
 *
 * Jeff asked for five or six AI reconstructions (2026-12-15). Their prompts
 * are in docs/TOPIC-7-1-IMAGE-PROMPTS.md, but none could be generated on
 * build day: Canva's image generator failed on every call. Until they are
 * made, four slides use real pictures already mirrored for the course
 * (assets/images/commons/, credits in its manifest.json), each credited on
 * the slide and none labeled as a reconstruction. The planned AI placements
 * are listed, commented out, at the end: when a picture has been generated
 * and checked against its list, copy it to assets/images/topics/7-1/ and
 * swap its line in. Each AI visual must carry `ai: true`, so the renderer
 * labels it exactly "Historical Reconstruction - AI Generated"; never in the
 * Evidence Lab, never called evidence.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const by=id=>T.slides.find(s=>s.phase===id);
const C='../assets/images/commons/';
const BOXER={url:C+'boxer-rebellion-3e23f3.jpg',alt:'A colored print of fighting in China in 1900: on the right, ranks of foreign soldiers in dark and red uniforms fire rifles and a cannon; on the left, Boxer fighters in red and blue fall back through smoke, with a walled city burning in the background',credit:'Print of the Boxer War, 1900 · Public domain',fit:'contain'};
const ZAPATA={url:C+'emiliano-zapata-1914-1e927e.jpg',alt:'A studio photograph of Emiliano Zapata in 1914: a man with a large mustache in a dark jacket and wide sombrero, with a sash across his chest, holding a rifle and a sword',credit:'Emiliano Zapata, 1914 · Public domain',position:'50% 30%'};
const NEVSKY={url:C+'19170704-riot-on-nevsky-prosp-petrograd-12addc.jpg',alt:'A black-and-white photograph of a wide city street in Petrograd on 4 July 1917: people run and scatter in every direction across the pavement, and some lie on the ground',credit:'Viktor Bulla, Petrograd, 4 July 1917 · Public domain',position:'50% 50%'};
const KEMAL={url:C+'kemal-ataturk-portrait-d0bfe1.jpg',alt:'A black-and-white portrait photograph of Mustafa Kemal, a man with light swept-back hair and a dark suit and tie, looking to one side',credit:'Mustafa Kemal · Public domain',fit:'contain'};
const setTemplate=(phase,add)=>{const s=by(phase);if(s)s.template=Object.assign({},s.template||{},add);return s;};
setTemplate('question',{visual:BOXER});
setTemplate('mexico',{visual:ZAPATA,caption:'Emiliano Zapata, 1914: a posed portrait'});
setTemplate('revolutions',{visual:NEVSKY,caption:'Petrograd, 4 July 1917, between the two revolutions'});
setTemplate('close',{visual:KEMAL});
/* Planned AI reconstructions (docs/TOPIC-7-1-IMAGE-PROMPTS.md), not yet made:
   const A='../assets/images/topics/7-1/';
   const ai=(file,alt,position)=>({ai:true,url:A+file,alt:'A historical reconstruction, AI-generated: '+alt,position:position||'50% 50%'});
   setTemplate('question',{visual:ai('forbidden-city-1900.jpg','...')});
   setTemplate('china',{visual:ai('queue-cutting-1912.jpg','...')});
   setTemplate('mexico',{visual:ai('morelos-hacienda-1912.jpg','...')});   (pictures: keep Zapata as the second)
   setTemplate('revolutions',{visual:ai('petrograd-bread-line-1917.jpg','...')});
   setTemplate('ottomans' -> change to a picture template),{visual:ai('bosphorus-fleet-1918.jpg','...')};
   setTemplate('close',{visual:ai('ankara-1923.jpg','...')});
*/
})();
