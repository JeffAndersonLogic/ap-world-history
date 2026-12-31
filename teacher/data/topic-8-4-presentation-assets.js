/* Topic 8.4 data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 *
 * Every picture in this deck is a real photograph, poster or newspaper page,
 * served from this site with its own credit. Three AI scenes that could take
 * the question, famine and BeSurreal places are described in
 * docs/TOPIC-8-4-IMAGE-PROMPTS.md; nothing here waits for them.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const C='../assets/images/commons/';
const photo=(file,alt,credit,position,more)=>Object.assign({url:C+file,alt,credit,position:position||'50% 50%'},more||{});
const SPADES=photo('ethiopian-soldiers-at-a-pro-government-rally-6b28bd.jpg','A photograph, tinted green, of people in uniform shirts and caps at a rally; they hold up spades, and a man in front raises a sickle','Ethiopia, between 1974 and 1980 · Photographer not recorded · Public domain','50% 40%');
const SURVIVORS=photo('long-march-ca4391.jpg','A black-and-white photograph of a huge crowd sitting on the ground in front of village walls, listening to a speaker who stands at a small table','Survivors of the Long March listen to a Communist leader · Photographer not recorded · Public domain','50% 45%');
const MUKDEN=photo('mukden-1931-japan-shenyang-63f17f.jpg','A grainy black-and-white photograph of soldiers on horseback riding down a narrow street of shops','Japanese cavalry enter Mukden (Shenyang), Manchuria, September 1931 · Photographer not recorded · Public domain','50% 55%');
const PRC=photo('mao-proclaiming-establishment-of-prc-ef8422.jpg','A color photograph of Mao Zedong in a dark jacket reading from a paper into a microphone, with another man behind him','Beijing, 1 October 1949 · Photographer not recorded · Public domain','50% 22%');
const FURNACE=photo('backyard-furnace4-caf300.jpg','A black-and-white photograph of a valley of farm fields filled with dozens of small, round furnaces, with people working among them','China, 1958 · Photographer not recorded · Public domain','50% 72%');
const CANTEEN=photo('people-s-commune-canteen-506cae.jpg','A black-and-white photograph of people in caps eating around a crowded table under two lines of large Chinese writing on the wall','A commune kitchen, 1958 · Photographer not recorded · Public domain','50% 78%');
const PAPER=photo('people-s-daily-13-aug-1958-b450d2.jpg','The front page of a Chinese newspaper with one large headline printed in red','People\'s Daily, 13 August 1958 · Public domain','35% 42%');
const NIGHT=photo('xinyang-working-at-night-84defd.jpg','A black-and-white photograph of a dark field at night: two crowds of people work with tools in the light of lamps and flares, with flags standing among them','Xinyang, Henan Province, 1959: commune members work the fields at night · Photographer not recorded · Public domain','50% 50%');
const BURN=photo('cai-cach-ruong-at-thang-loi-nong-dan-vui-suong-ot-van-tu-cu-479626.jpg','An old photograph of a smiling crowd around a fire of burning papers; a person in a cone-shaped straw hat bends over it','Farmers burn old land papers, northern Vietnam, 1950s · Photographer not recorded · Public domain','50% 55%');
const KERALA=photo('kerala-government-secretariat-7aa1ff.jpg','A modern color photograph of a long white government building with a clock tower, a statue in front of it and palm trees','Kerala\'s government building, modern photograph · Syed Shiyaz Mirza · CC BY-SA 4.0','50% 55%');
const SHAH=photo('whiterevolution-32667b.jpg','A black-and-white photograph of the shah of Iran, in uniform, and a man in a turban holding a white bundle between them while officers watch','The shah and a villager, undated · Public domain','60% 45%');
const TIERRA=photo('reforma-agraria-1952-f59eda.jpg','A poster of a farmer walking over a hill with a hoe on his shoulder; the words are Tierra y Libertad con la Reforma Agraria','"Land and Freedom," government poster, 1952 · Public domain','50% 0%',{fit:'contain'});
const MEETING=photo('denunciation-session-north-vietnam-5f325a.jpg','A black-and-white photograph of an outdoor meeting under trees: officials sit at a covered table beneath banners in Vietnamese, and people stand in front of them','A land reform meeting, northern Vietnam, about 1954 · Public domain','50% 40%');
const slide=phase=>T.slides.find(x=>x.phase===phase);
const set=(phase,add)=>{const s=slide(phase);if(s)s.template=Object.assign({},s.template||{},add);};
const many=(phase,key,list)=>{const s=slide(phase);if(s&&s.template&&s.template[key])list.forEach((v,i)=>{if(s.template[key][i])s.template[key][i].visual=v;});};
set('question',{visual:SPADES});
set('apart',{visual:SURVIVORS});
set('japan',{visual:MUKDEN});
set('republic',{visual:PRC});
many('leap','panels',[FURNACE,CANTEEN,PAPER]);
set('famine',{visual:NIGHT});
many('placesA','files',[MEETING,Object.assign({},SPADES,{credit:'Ethiopia, 1974 to 1980 · Public domain'})]);
many('placesB','files',[KERALA,SHAH]);
many('placesC','files',[TIERRA]);
set('close',{visual:BURN});
})();
