/* Combined lesson 7.45 (Topics 7.4 and 7.5) data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 *
 * Six new AI reconstructions for this lesson are in assets/images/topics/7-45/.
 * Their prompts, "check before use" lists and check results are in
 * docs/TOPIC-7-45-IMAGE-PROMPTS.md. Every one carries ai:true, so the renderer
 * labels it exactly "Historical Reconstruction - AI Generated". They set a
 * scene, are never evidence and never appear in the Evidence Lab. The
 * photographs from the time are Commons files with their own credits.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const N='../assets/images/topics/7-45/';
const C='../assets/images/commons/';
const made=(file,alt,position)=>({ai:true,url:N+file,alt:'A historical reconstruction, AI-generated: '+alt,position:position||'50% 50%'});
const photo=(file,alt,credit,position)=>({url:C+file,alt,credit,position:position||'50% 50%'});
const SALT=made('gujarat-salt-1930.jpg','villagers gather salt on a wide muddy beach in Gujarat, western India, in the spring of 1930, with the sun low over the sea: an old woman in a white sari watches, a younger woman in a red sari carries a clay pot, a small boy holds a cloth bundle, an old man with a white mustache kneels and lifts wet salt in both hands, and a man in a white cap scoops up salty water','50% 50%');
const STEPPE=made('magnitogorsk-camp-1931.jpg','a workers\' camp on the snowy steppe at Magnitogorsk, Russia, about 1931: a woman in a shawl chops wood, a bearded man carries two buckets on a pole, an older man cooks on an iron stove outdoors, and a boy carries planks, with rows of canvas tents and one low wooden barracks behind them and scaffolding and a crane far away','50% 50%');
const GIFTS=made('bellas-artes-gifts-1938.jpg','people line up with gifts inside the Palace of Fine Arts in Mexico City on 12 April 1938: an old woman in a dark blue shawl holds a hen, a woman in a gray suit and small hat takes off a ring, a farmer in white cotton stands by a sack of corn, and a woman in a flowered dress holds a copper pot, while a clerk with glasses writes in a big book at a desk','50% 45%');
const BRUSSELS=made('brussels-congress-1927.jpg','a congress in a chandelier-lit hall in Brussels in February 1927: an African man in a dark suit speaks at a wooden stand, and at a long table with a green cloth two young men, an older woman with gray curls and a bald, bearded man listen and take notes, with a crowd in the shadows behind','50% 45%');
const LOME=made('lome-market-women-1933.jpg','market women talk in a sandy street in Lomé, Togo, in January 1933: one in dark blue cloth and a tall head wrap, one in yellow with a baby on her back, an old woman seated on a stool, and one in green with folded arms, beside a girl carrying a painted basin on her head, with baskets of corn and peppers and a table of folded cloth in front','50% 45%');
const THIES=made('thies-railway-yard-1938.jpg','railway workers at Thiès, Senegal, in September 1938 stand and sit beside a huge black steam locomotive that is not running: an old man in a long pale robe, a tall man in blue overalls with folded arms, a man seated on a crate, a man in a tan jacket holding a folded paper, and a teenage boy leaning on a post, with brick workshops behind','50% 45%');
const ROOSEVELT=photo('signing-of-the-social-security-act-7d6214.jpg','A black-and-white photograph of President Franklin D. Roosevelt seated at a desk, signing a paper, with six men and one woman standing behind him','Washington, 14 August 1935 · Social Security Administration · Public domain','50% 45%');
const STEEL=photo('construcao-da-companhia-siderurgica-nacional-csn-0c47bb.jpg','A black-and-white photograph of a huge steelworks being built: a tall blast furnace, scaffolding and cranes, with three workers seen from behind in the foreground','Volta Redonda, Brazil, 1940s · Arquivo Nacional · Public domain','50% 40%');
const KHARKIV=photo('abb-6-auf-dem-lebensmittelmarkt-in-charkow-c16d81.jpg','A black-and-white photograph of a poor street market: two men in caps and a woman in a headscarf sit behind a table with a few bottles and baskets, and other people in heavy coats stand around them','Alexander Wienerberger, Kharkiv, 1933 · Public domain','40% 45%');
const MARCH=photo('gandhi-during-the-salt-march-30-c2-12-105-n-d0655a.jpg','A black-and-white photograph of Mohandas Gandhi walking with a long staff among a group of marchers in white cotton clothes on a tree-lined road','The Salt March, March 1930 · Public domain','50% 30%');
const set=(phase,add)=>{const s=T.slides.find(x=>x.phase===phase);if(s)s.template=Object.assign({},s.template||{},add);};
const side=(phase,which,visual)=>{const s=T.slides.find(x=>x.phase===phase);if(s)s.template[which]=Object.assign({},s.template[which],{visual});};
set('question',{visual:SALT});
set('newdeal',{visual:ROOSEVELT});
set('brazil',{visual:STEEL});
set('mexico',{visual:GIFTS});
set('soviet',{visual:STEPPE});
set('cost',{visual:KHARKIV});
set('india',{visual:MARCH});
set('brussels',{visual:BRUSSELS});
side('westafrica','left',LOME);
side('westafrica','right',THIES);
set('close',{visual:SALT});
})();
