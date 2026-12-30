/* Topic 8.3 data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 *
 * Every picture in this deck is a real photograph, chart or document, served
 * from this site with its own credit. No slide needs an AI scene. Prompts for
 * two optional ones are in docs/TOPIC-8-3-IMAGE-PROMPTS.md.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const C='../assets/images/commons/';
const photo=(file,alt,credit,position,more)=>Object.assign({url:C+file,alt,credit,position:position||'50% 50%'},more||{});
const STANDOFF=photo('us-army-tanks-face-off-against-soviet-tanks-berlin-1961-dfaf97.jpg','A black-and-white photograph of a wide street in Berlin: American tanks with white stars stand beside a booth marked US Army Checkpoint; far down the street another line of tanks faces them; a sign says You are leaving the American sector','Berlin, October 1961 · US Army · Public domain','50% 42%');
const SOVIET=photo('soviet-tanks-in-berlin-1961-8c61a5.jpg','A black-and-white photograph of a line of Soviet tanks, their crews in the hatches, behind a round stop sign; a guard in a long coat stands with his back to the camera','Berlin, October 1961 · CIA · Public domain','50% 38%');
const TRUMAN=photo('truman-signing-north-atlantic-treaty-a89d2a.jpg','A black-and-white photograph of Harry Truman signing a paper at a desk, with a row of men in suits standing behind him','Washington, August 1949 · Abbie Rowe · Public domain','50% 62%');
const WARSAW=photo('warsaw-pact-1955-bfef20.jpg','A black-and-white photograph of a grand hall with a chandelier, where rows of men sit around long tables set in a square','Warsaw, May 1955 · Photographer not recorded · Public domain','50% 58%');
const BUDAPEST=photo('soviet-tank-in-budapest-1956-5e2e12.jpg','A black-and-white photograph of a city square: in the distance a tank stands behind a broken barricade; nearer to the camera a man in a long coat and a boy in short trousers stand and watch','Budapest, 1956 · Published by the CIA · Public domain','62% 45%');
const BOMB=photo('castle-romeo-056b41.jpg','A color photograph of a nuclear explosion: a glowing mushroom cloud in a dark red sky over the sea','Castle Romeo test, Bikini Atoll, March 1954 · US Department of Energy · Public domain','50% 42%');
const JUPITER=photo('jupiter-missile-deployment-in-turkey-1ed783.jpg','A hand-lettered chart headed Deployment, Turkey, with a map of Turkey and the words Government-Government agreement 28 Oct 59 and 1 squadron, 15 missiles','US Army Missile Command chart, about 1960 · Public domain','50% 0%');
const U2=photo('u2-image-of-cuban-missile-crisis-3fae9b.jpg','A black-and-white photograph taken from high above, showing long missile trailers, vehicles and tents in fields in Cuba','Cuba, October 1962 · CIA · Public domain','50% 50%');
const KOREA=photo('koreanwarrefugeewithbaby-cropped-5b9bca.jpg','A black-and-white photograph of a Korean girl carrying a small boy on her back, looking at the camera, in front of a tank','Haengju, Korea, June 1951 · R. V. Spencer, US military · Public domain','62% 42%');
const ANGOLA=photo('cuban-pt-76-angola-eeacfc.jpg','A black-and-white photograph of a tank on a city street, with palm trees and tall buildings behind it','Angola, printed in 1982 · US government booklet · Public domain','50% 45%');
const CONTRAS=photo('contra-commandas-1987-316cc9.jpg','A color photograph of a group of women and men in green uniforms and T-shirts, raising rifles in front of a forest','Nicaragua, 1987 · Tiomono, Wikimedia Commons · CC BY-SA 3.0','62% 60%');
const slide=phase=>T.slides.find(x=>x.phase===phase);
const set=(phase,add)=>{const s=slide(phase);if(s)s.template=Object.assign({},s.template||{},add);};
const pair=(phase,l,r)=>{const s=slide(phase);if(s){s.template.left.visual=l;s.template.right.visual=r;}};
set('question',{visual:STANDOFF});
pair('pact',TRUMAN,WARSAW);
set('budapest',{visual:BUDAPEST,caption:'A Soviet tank at a barricade'});
set('deterrence',{visual:Object.assign({},BOMB,{position:'50% 30%'})});
pair('missiles',JUPITER,U2);
set('korea',{visual:KOREA,caption:'June 1951'});
set('angola',{visual:ANGOLA,caption:'Cuban soldiers in Angola'});
set('nicaragua',{visual:CONTRAS,caption:'Contra fighters, 1987'});
const three=slide('paid');
if(three)[KOREA,ANGOLA,CONTRAS].forEach((v,i)=>{three.template.panels[i].visual=v;});
set('close',{visual:SOVIET});
})();
