/* Topic 8.4 data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 *
 * Two scenes are AI reconstructions Jeff made from docs/TOPIC-8-4-IMAGE-PROMPTS.md
 * and are labeled by the template (ai:true): the packed rice field on the
 * question slide and the empty kitchen on the famine slide. A third, the war on
 * sparrows, is inside the BeSurreal module. Every other picture is a real
 * photograph, poster or newspaper page, served from this site with its credit.
 * The 1959 night photograph from Xinyang left the famine slide for the kitchen;
 * it stays on the lesson page, in a lecture card and on the BeInTheRoom card.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const C='../assets/images/commons/';
const photo=(file,alt,credit,position,more)=>Object.assign({url:C+file,alt,credit,position:position||'50% 50%'},more||{});
const SPADES=photo('ethiopian-soldiers-at-a-pro-government-rally-6b28bd.jpg','A photograph, tinted green, of people in uniform shirts and caps at a rally; they hold up spades, and a man in front raises a sickle','Student campaign members at a rally, Ethiopia, between 1974 and 1980 · Photographer not recorded · Public domain','50% 40%');
const SURVIVORS=photo('long-march-ca4391.jpg','A black-and-white photograph of a huge crowd sitting on the ground in front of village walls, listening to a speaker who stands at a small table','Survivors of the Long March listen to a Communist leader · Photographer not recorded · Public domain in China','50% 45%');
const PRC=photo('mao-proclaiming-establishment-of-prc-ef8422.jpg','A color photograph of Mao Zedong in a dark jacket reading from a paper into a microphone, with another man behind him','Beijing, 1 October 1949 · Retouched picture, given out by China’s official news agency · Public domain in China','50% 22%');
const FURNACE=photo('backyard-furnace4-caf300.jpg','A black-and-white photograph of a valley of farm fields filled with dozens of small, round furnaces, with people working among them','China, 1958 · Photographer not recorded · Public domain in China','50% 72%');
const CANTEEN=photo('people-s-commune-canteen-506cae.jpg','A black-and-white photograph of people in caps eating around a crowded table under two lines of large Chinese writing on the wall','A commune kitchen, 1958 · Photographer not recorded · Public domain in China','50% 78%');
const PAPER=photo('people-s-daily-13-aug-1958-b450d2.jpg','The front page of a Chinese newspaper with one large headline printed in red','People\'s Daily, 13 August 1958 · Public domain in China','35% 42%');
const AI='../assets/images/topics/8-4/';
const ai=(file,alt,position)=>({ai:true,url:AI+file,alt:'A historical reconstruction, AI-generated: '+alt,position:position||'50% 50%'});
const FIELD=ai('impossible-rice-field-hubei-1958.jpg','farmers carry bundles of uprooted rice on shoulder poles past one small plot packed tight with ripe rice; two people kneel in the mud, pushing in more plants; the fields all around are bare, and a man in a grey jacket writes in a notebook');
const KITCHEN=ai('empty-commune-kitchen-henan-1960.jpg','the inside of a village kitchen in winter, with empty tables and benches, stacks of clean bowls, folded grain sacks and a large empty iron pot on a cold brick stove; through the open door, one person walks away along a snowy path');
const BURN=photo('cai-cach-ruong-at-thang-loi-nong-dan-vui-suong-ot-van-tu-cu-479626.jpg','An old photograph of a smiling crowd around a fire of burning papers; a person in a cone-shaped straw hat bends over it','Farmers burn old land papers, northern Vietnam · Date and photographer not recorded · Public domain in Vietnam','50% 55%');
const KERALA=photo('kerala-government-secretariat-7aa1ff.jpg','A modern color photograph of a long white government building with a clock tower, a statue in front of it and palm trees','Kerala\'s government building, modern photograph · Syed Shiyaz Mirza · CC BY-SA 4.0','50% 55%');
const SHAH=photo('whiterevolution-32667b.jpg','A black-and-white photograph of the shah of Iran, in uniform, and a man in a turban holding a white bundle between them while officers watch','The shah and a villager, undated · Public domain','60% 45%');
const TIERRA=photo('reforma-agraria-1952-f59eda.jpg','A poster of a farmer walking over a hill with a hoe on his shoulder; the words are Tierra y Libertad con la Reforma Agraria','"Land and Freedom," government poster, 1952 · Public domain','50% 0%',{fit:'contain'});
const MEETING=photo('denunciation-session-north-vietnam-5f325a.jpg','A black-and-white photograph of an outdoor meeting under trees: officials sit at a covered table beneath banners in Vietnamese, and people stand in front of them','A land reform meeting, northern Vietnam, about 1954 · Public domain in Vietnam','50% 40%');
const slide=phase=>T.slides.find(x=>x.phase===phase);
const set=(phase,add)=>{const s=slide(phase);if(s)s.template=Object.assign({},s.template||{},add);};
const many=(phase,key,list)=>{const s=slide(phase);if(s&&s.template&&s.template[key])list.forEach((v,i)=>{if(s.template[key][i])s.template[key][i].visual=v;});};
set('question',{visual:FIELD});
set('apart',{visual:SURVIVORS});
set('republic',{visual:PRC});
many('leap','panels',[FURNACE,CANTEEN,PAPER]);
set('famine',{visual:KITCHEN});
many('placesA','files',[MEETING,Object.assign({},SPADES,{credit:'Student campaign members at a rally, Ethiopia, 1974 to 1980 · Public domain'})]);
many('placesB','files',[KERALA,SHAH]);
many('placesC','files',[TIERRA]);
set('close',{visual:BURN});
})();
