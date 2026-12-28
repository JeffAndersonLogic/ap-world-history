/* Topic 7.5 data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 *
 * The photographs are Commons files with their own credits. Three AI
 * reconstructions made for combined lesson 7.4 + 7.5 are reused, and Jeff made
 * five more for this topic on 2026-12-28 (assets/images/topics/7-5/; prompts and
 * retouching in docs/TOPIC-7-5-IMAGE-PROMPTS.md). Each carries ai:true, so the renderer
 * labels it exactly "Historical Reconstruction - AI Generated". They set a
 * scene, are never evidence and never appear in the Evidence Lab.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const N='../assets/images/topics/7-45/';
const C='../assets/images/commons/';
const M='../assets/images/topics/7-5/';
const own=(file,alt,position)=>({ai:true,url:M+file,alt:'A historical reconstruction, AI-generated: '+alt,position:position||'50% 50%'});
const made=(file,alt,position)=>({ai:true,url:N+file,alt:'A historical reconstruction, AI-generated: '+alt,position:position||'50% 50%'});
const photo=(file,alt,credit,position)=>({url:C+file,alt,credit,position:position||'50% 50%'});
const CROWD=photo('le-mouvement-d-independance-en-syrie-a-damas-la-foule-manifeste-dans-l-913c41.jpg','A black-and-white photograph of a very large crowd in Damascus with many flags flying above it, and women in dark veils in the front rows','Agence Rol, 1920 · National Library of France · Public domain','50% 45%');
const FOUR=photo('big-four-f2dee7.jpg','A black-and-white photograph of four men in dark suits standing outside a building: Lloyd George, Orlando, Clemenceau and Wilson','Paris, 27 May 1919 · U.S. Army Signal Corps · Public domain','50% 25%');
const PUYI=photo('image-0257bc.jpg','A formal black-and-white portrait of a young man with round glasses in a dark military uniform with a sash, medals and a sword, a tall feathered hat on the table beside him','Photographer not recorded · Public domain','50% 15%');
const SALT=made('gujarat-salt-1930.jpg','villagers gather salt on a wide muddy beach in Gujarat, western India, in the spring of 1930, with the sun low over the sea: an old woman in a white sari watches, a younger woman in a red sari carries a clay pot, a small boy holds a cloth bundle, an old man with a white mustache kneels and lifts wet salt in both hands, and a man in a white cap scoops up salty water','50% 50%');
const MARCH=photo('gandhi-during-the-salt-march-30-c2-12-105-n-d0655a.jpg','A black-and-white photograph of Mohandas Gandhi walking with a long staff among a group of marchers in white cotton clothes on a tree-lined road','The Salt March, March 1930 · Public domain','50% 30%');
const SENGHOR=photo('lamine-senghor-a5855c.jpg','A black-and-white photograph of Lamine Senghor in a dark suit, seen from the side, leaning forward as he speaks, one hand a raised fist','Brussels, February 1927 · Public domain','50% 30%');
const LOME=made('lome-market-women-1933.jpg','market women talk in a sandy street in Lomé, Togo, in January 1933: one in dark blue cloth and a tall head wrap, one in yellow with a baby on her back, an old woman seated on a stool, and one in green with folded arms, beside a girl carrying a painted basin on her head, with baskets of corn and peppers and a table of folded cloth in front','50% 45%');
const THIES=made('thies-railway-yard-1938.jpg','railway workers at Thiès, Senegal, in September 1938 stand and sit beside a huge black steam locomotive that is not running: an old man in a long pale robe, a tall man in blue overalls with folded arms, a man seated on a crate, a man in a tan jacket holding a folded paper, and a teenage boy leaning on a post, with brick workshops behind','50% 45%');
const PETITION=own('damascus-petition-1919.jpg','five men around a wooden table in the courtyard of a stone house in Damascus in July 1919: a young man in a cream suit and red fez writes with a pen, an older man in a white turban points at the page, and a man in a headcloth and brown cloak, a stout man in a red fez and a gray-bearded priest in black look on');
const CLASSROOM=own('cameroon-classroom-1921.jpg','a village classroom in Cameroon about 1921: eight boys sit on wooden benches, most with slates, repeating after a teacher in a white suit who holds up a book, while the oldest boy looks down at a book on his knees','50% 34%');
const STATION=own('mukden-station-1931.jpg','a crowded railway platform in Mukden in September 1931: an older woman sits on a rolled quilt, a man in a long blue gown lifts a wicker trunk, a woman holds a sleeping child and a boy hugs a cloth bundle, with a steam train full of people behind them','50% 40%');
const GENEVA=own('geneva-walkout-1933.jpg','a large plain hall in Geneva in February 1933: five men in dark overcoats, seen from behind, walk up the center aisle toward the doors while rows of seated men in suits turn to watch and people look down from the balcony');
const LAHORE=own('lahore-congress-1929.jpg','a huge crowd beside a river at Lahore on a winter night in December 1929, lit by lanterns and electric bulbs: in front, an old Sikh man with a white beard, a young woman in a brown shawl, a student in round glasses and a white cap, and a man with a child on his shoulders all look up at something out of view','50% 35%');
const set=(phase,add)=>{const s=T.slides.find(x=>x.phase===phase);if(s)s.template=Object.assign({},s.template||{},add);};
set('question',{visual:CROWD});
set('syria',{visual:PETITION});
set('paris',{visual:FOUR});
set('classroom',{visual:CLASSROOM});
set('leaving',{visual:STATION});
set('geneva',{visual:GENEVA});
set('lahore',{visual:LAHORE});
set('puyi',{visual:PUYI});
set('salt',{visual:SALT,inset:{visual:MARCH,caption:'Real photograph: Gandhi and marchers, March 1930'}});
set('senghor',{visual:SENGHOR});
set('lome',{visual:LOME});
set('thies',{visual:THIES});
set('close',{visual:MARCH});
})();
