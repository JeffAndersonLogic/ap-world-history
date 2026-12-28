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
const YEREVAN=photo('https://commons.wikimedia.org/wiki/Special:FilePath/Armenian_Genocide_Memorial_complex_landscape_in_the_morning,_after_commemoration_ceremonies_2023.jpg','A wide stone path leads to a ring of tall leaning stone slabs and a thin pointed spire under a cloudy morning sky','Yerevan, April 2023 · Aleksey Chalabyan · CC BY-SA 4.0','50% 60%');
const LEMKIN=photo('https://commons.wikimedia.org/wiki/Special:FilePath/Raphael_Lemkin,_Photograph_6.jpg','An old black-and-white portrait photograph of Raphael Lemkin, a man in a suit and patterned tie, looking at the camera','Undated · Center for Jewish History · No known copyright restrictions','50% 30%');
const ORPHANS=photo('https://commons.wikimedia.org/wiki/Special:FilePath/Armenian_orphans_of_the_Near_East_Relief_orphanage_in_Alexandropol_(now_Gyumri,_Armenia).jpg','A black-and-white photograph from above: hundreds of children stand on a field so that they spell out the words America we thank you, in front of a long building with the sign Near East Relief','Alexandropol, now Gyumri, Armenia · Photographer not recorded · Public domain','50% 60%');
const SYNAGOGUE=photo('https://commons.wikimedia.org/wiki/Special:FilePath/Wielka_Synagoga_w_Warszawie_przed_1898.jpg','An old photograph of the Great Synagogue of Warsaw, a large building with columns and a dome, behind trees on a wide cobbled square','Warsaw, before 1898 · Photographer not recorded · Public domain','50% 45%');
const CAN=photo('https://commons.wikimedia.org/wiki/Special:FilePath/Ringelblum_archive_milk_churn_(USHMM).jpg','A large rusted metal milk can with a lid and a handle, standing on a white base in a museum in front of a brick wall','US Holocaust Memorial Museum, 2023 · Brigade Piron · CC BY 3.0','50% 50%');
const DOCK=photo('https://commons.wikimedia.org/wiki/Special:FilePath/Nuremberg_Trials._Looking_down_on_defendants_dock,_circa_1945-1946._-_NARA_-_540127.jpg','A black-and-white photograph of a courtroom from above: men in suits and uniforms sit in two long rows behind a wooden rail, with guards in white helmets standing behind them','Nuremberg, 1945 to 1946 · Ray D’Addario · US National Archives · Public domain','50% 45%');
const S21=photo('https://commons.wikimedia.org/wiki/Special:FilePath/Tuol_Sleng_-_S21_-_Phnom_Penh_-_01.JPG','A long three-story school building with open walkways, seen across a green lawn with palm trees','Phnom Penh, 2009 · Adam Jones · CC BY-SA 3.0','50% 45%');
const NAMES=photo('https://commons.wikimedia.org/wiki/Special:FilePath/Kigali_Memorial_Centre_5.jpg','A dark memorial wall covered with columns of names in white letters, with green leaves in front of it','Kigali Genocide Memorial, 2007 · Fanny Schertzer · CC BY-SA 3.0','50% 35%');
const GARDEN=photo('https://commons.wikimedia.org/wiki/Special:FilePath/Grounds_of_Kigali_Genocide_Memorial_with_City_in_the_Distance_-_Kigali_-_Rwanda.jpg','A garden with a small blue pool and fountain, red paths and palm trees, with the hills and buildings of a city behind','Kigali Genocide Memorial, July 2012 · Adam Jones · CC BY-SA 3.0','50% 55%');
const GACACA=photo('https://commons.wikimedia.org/wiki/Special:FilePath/Gacaca_trial.jpg','People sit on benches under a simple awning beside a tree in a dirt yard, seen from a distance, while others stand nearby','Rwanda, July 2006 · Scott Chacon · CC BY 2.0','50% 50%');
/* FETCH ONLY, removed after the runner has copied them:
 * https://commons.wikimedia.org/wiki/Special:FilePath/Holodomor_Genocide_Memorial_Kyiv.JPG
 * https://commons.wikimedia.org/wiki/Special:FilePath/International_Criminal_Court_building_(2016)_in_The_Hague.png
 */
const set=(phase,add)=>{const s=T.slides.find(x=>x.phase===phase);if(s)s.template=Object.assign({},s.template||{},add);};
set('question',{visual:YEREVAN});
set('lemkin',{visual:LEMKIN});
set('orphans',{visual:ORPHANS});
set('warsaw',{visual:SYNAGOGUE});
set('resist',{visual:CAN});
set('nuremberg',{visual:DOCK});
set('s21',{visual:S21});
set('hundred',{visual:NAMES});
set('gacaca',{visual:GACACA});
set('close',{visual:GARDEN});
})();
