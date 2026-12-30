/* Topic 8.2 data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 *
 * Every photograph, poster and card is a real object, served from this site
 * with its own credit. One picture is a drawing made for the course
 * (scripts/draw-balloons-8-2.py), because no usable photograph of a leaflet
 * balloon was found; its credit says so. Scenes Jeff could add are in
 * docs/TOPIC-8-2-IMAGE-PROMPTS.md; no slide waits for one.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const C='../assets/images/commons/';
const photo=(file,alt,credit,position,more)=>Object.assign({url:C+file,alt,credit,position:position||'50% 50%'},more||{});
const DEBATE=photo('kitchen-debate-5c4bba.jpg','A black-and-white photograph: Nikita Khrushchev, in a light suit and white hat, holds out an open hand while Richard Nixon, at a microphone, points a finger at his chest; other men crowd behind them in front of a curtain','Moscow, 24 July 1959 · Thomas J. O’Halloran, Library of Congress · Public domain','50% 35%');
const TV=photo('screenshot-of-richard-nixon-and-nikita-khrushchev-debating-on-soviet-t-7e2219.jpg','A grainy black-and-white television picture: Nikita Khrushchev, bareheaded and holding his hat, gestures on the left; Richard Nixon stands behind a microphone; a man in a white hat listens on the right','Soviet television, July 1959 · US National Archives · Public domain');
const CHURCHILL=photo('sir-winston-churchill-19086236948-3e1dab.jpg','A black-and-white portrait of Winston Churchill in a dark suit, one hand on a chair, frowning at the camera','Ottawa, 1941 · Yousuf Karsh · Public domain','50% 24%');
const STALIN=photo('jstalin-secretary-general-cccp-1942-4a754d.jpg','A black-and-white portrait of Joseph Stalin in profile, facing right, with a thick mustache and a plain buttoned coat','About 1942 · Library of Congress · Public domain','50% 42%');
const TRUMAN=photo('special-message-to-congress-on-greece-and-turkey-the-truman-doctrine-8c41d7.jpg','A black-and-white photograph of Harry Truman reading a speech behind a row of microphones','Washington, 12 March 1947 · Harry S. Truman Library · Public domain');
const POSTER=photo('marshall-plan-poster-92b93d.jpg','A color poster of a windmill whose blades are the flags of European countries, with a small American flag as its tail, over the words Whatever the weather we only reach welfare together','E. Spreckmeester, 1950 · Economic Cooperation Administration · Public domain');
const KEMPINSKI=photo('bundesarchiv-bild-183-13498-0010-berlin-marshallplan-bau-hotel-kempins-506201.jpg','A black-and-white photograph of a large building going up behind a fence, with two big German signs in front of it','West Berlin, issued February 1952 · Photographer not recorded · Bundesarchiv, Bild 183-13498-0010 · CC BY-SA 3.0 de');
const BANDUNG=photo('soekarno-at-kaa-1a8dc1.jpg','A black-and-white photograph of Sukarno, in a light uniform and black cap, speaking at a tall lectern on a stage lined with flags, in front of rows of delegates at desks','Bandung, 18 April 1955 · Kepustakaan Presiden · Public domain','50% 40%');
const CARD=photo('belgrade-conference-1961-2e21f4.jpg','A printed sheet with 24 small portraits of leaders, each labeled with a country, around a seal that says Beogradska Konferencija, Septembar 1961','Belgrade, 1961 · Maker not recorded · Public domain');
const ENVOYS=photo('jfkwhp-kn-c18768-82ffb5.jpg','A color photograph of five men walking across a lawn: Dean Rusk, a few steps behind; a man in a cap, partly hidden by Sukarno; Sukarno in uniform and black cap; John F. Kennedy; and Modibo Keita, mostly hidden behind Kennedy','Washington, 12 September 1961 · Cecil Stoughton, White House · Public domain','8% 40%');
const GHANA=photo('president-john-f-kennedy-meets-with-the-president-of-the-republic-of-g-2bbd33.jpg','A black-and-white photograph of John F. Kennedy and Kwame Nkrumah standing side by side indoors, under the seal of the President of the United States, with microphones in front of Kennedy','Washington, 8 March 1961 · Abbie Rowe, White House · Public domain','50% 28%');
const BELGRADE=photo('lideri-pokreta-nesvrstanih-u-beogradu-1961-godine-882ba3.jpg','A black-and-white photograph of a long curved line of leaders in suits, robes and uniforms standing together in a large room','Belgrade, 1961 · Museum of Yugoslavia · CC BY-SA 3.0 RS','50% 45%');
const BALLOONS={url:'../assets/images/topics/8-2/balloons-over-the-border.svg',alt:'A drawing of pale balloons carrying boxes over dark hills at night; leaflets and a book fall beneath them, and two jets fly past',credit:'A drawing made for BeHistorical, not a photograph',position:'30% 50%'};
const slide=phase=>T.slides.find(x=>x.phase===phase);
const set=(phase,add)=>{const s=slide(phase);if(s)s.template=Object.assign({},s.template||{},add);};
set('question',{visual:DEBATE});
set('kitchen',{visual:TV});
const two=slide('curtain');
if(two){two.template.left.visual=CHURCHILL;two.template.right.visual=STALIN;}
set('truman',{visual:TRUMAN});
set('marshall',{visual:POSTER});
set('captions',{visual:KEMPINSKI});
set('balloons',{visual:BALLOONS});
set('bandung',{visual:BANDUNG});
set('belgrade',{visual:CARD});
set('envoys',{visual:ENVOYS});
set('ghana',{visual:GHANA});
set('close',{visual:BELGRADE});
})();
