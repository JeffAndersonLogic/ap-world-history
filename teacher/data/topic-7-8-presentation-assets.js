/* Topic 7.8 data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 *
 * Every picture is a real photograph, served from this site with its own
 * credit. None shows violence, a dead person or a person being harmed, and
 * there are no AI pictures in this topic. Modern photographs of memorials and
 * museums say so on the slide or in the notes.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const photo=(url,alt,credit,position)=>({url,alt,credit,position:position||'50% 50%'});
const YEREVAN=photo('../assets/images/commons/armenian-genocide-memorial-complex-landscape-in-the-morning-after-comm-5a75fe.jpg','A wide stone path leads to a ring of tall leaning stone slabs and a thin pointed spire under a cloudy morning sky','Yerevan, April 2023 · Aleksey Chalabyan · CC BY-SA 4.0','50% 60%');
const LEMKIN=photo('../assets/images/commons/raphael-lemkin-photograph-6-ff1aaa.jpg','An old black-and-white portrait photograph of Raphael Lemkin, a man in a suit and patterned tie, looking at the camera','Undated · American Jewish Historical Society · No known copyright restrictions','50% 30%');
const ORPHANS=photo('../assets/images/commons/armenian-orphans-of-the-near-east-relief-orphanage-in-alexandropol-now-30902e.jpg','A black-and-white photograph from above: hundreds of children stand on a field so that they spell out the words America we thank you, in front of a long building with the sign Near East Relief','Alexandropol, now Gyumri, Armenia · Photographer not recorded · Public domain','50% 60%');
const SYNAGOGUE=photo('../assets/images/commons/wielka-synagoga-w-warszawie-przed-1898-4f97be.jpg','An old photograph of the Great Synagogue of Warsaw, a large building with columns and a dome, behind trees on a wide cobbled square','Warsaw, before 1898 · Photographer not recorded · Public domain','50% 45%');
const CAN=photo('../assets/images/commons/ringelblum-archive-milk-churn-ushmm-1d437f.jpg','A large rusted metal milk can with a lid and a handle, standing on a white base in a museum in front of a brick wall','US Holocaust Memorial Museum, 2023 · Brigade Piron · CC BY 3.0','50% 50%');
const DOCK=photo('../assets/images/commons/nuremberg-trials-looking-down-on-defendants-dock-circa-1945-1946-nara-fffe03.jpg','A black-and-white photograph of a courtroom from above: men in suits and uniforms sit in two long rows behind a wooden rail, with guards in white helmets standing behind them','Nuremberg, 1945 to 1946 · Ray D’Addario · US National Archives · Public domain','50% 45%');
const S21=photo('../assets/images/commons/tuol-sleng-s21-phnom-penh-01-ae1288.jpg','A long three-story school building with open walkways, seen across a green lawn with palm trees','Phnom Penh, 2009 · Adam Jones · CC BY-SA 3.0','50% 45%');
const NAMES=photo('../assets/images/commons/kigali-memorial-centre-5-b318c2.jpg','A dark memorial wall covered with columns of names in white letters, with green leaves in front of it','Kigali Genocide Memorial, 2007 · Fanny Schertzer · CC BY-SA 3.0','50% 35%');
const GARDEN=photo('../assets/images/commons/grounds-of-kigali-genocide-memorial-with-city-in-the-distance-kigali-r-42949c.jpg','A garden with a small blue pool and fountain, red paths and palm trees, with the hills and buildings of a city behind','Kigali Genocide Memorial, July 2012 · Adam Jones · CC BY-SA 3.0','50% 55%');
const GACACA=photo('../assets/images/commons/gacaca-trial-58adc0.jpg','People sit on benches under a simple awning beside a tree in a dirt yard, seen from a distance, while others stand nearby','Rwanda, July 2006 · Scott Chacon · CC BY 2.0','50% 50%');
const set=(phase,add)=>{const s=T.slides.find(x=>x.phase===phase);if(s)s.template=Object.assign({},s.template||{},add);};
set('question',{visual:YEREVAN});
set('lemkin',{visual:LEMKIN});
set('orphans',{visual:Object.assign({},ORPHANS,{fit:'contain'})});
set('warsaw',{visual:SYNAGOGUE});
set('resist',{visual:CAN});
set('nuremberg',{visual:DOCK});
set('s21',{visual:S21});
set('hundred',{visual:NAMES});
set('gacaca',{visual:GACACA});
set('close',{visual:GARDEN});
})();
