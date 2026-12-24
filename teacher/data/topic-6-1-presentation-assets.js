/* Topic 6.1 data-only visual assignments. Safe to evaluate in Node: no DOM.
 * Read by the teacher surface and by scripts/build-teaching-os-student-decks.js.
 *
 * Every picture is a real historical object, mirrored from Wikimedia Commons
 * into assets/images/commons/ (credits in its manifest.json) and read against
 * its holder's record in the 6.1 build. None is AI-generated (no generator key
 * was set). The question and landing slides open and close on a real
 * historical object, under Jeff's standard of 2026-10-14.
 *
 * - punch-rhodes-colossus-8330fa.png: Edward Linley Sambourne, "The Rhodes
 *   Colossus," Punch, 10 December 1892.
 * - the-first-step-toward-lightening-...-33acae.jpg: Pears' Soap
 *   advertisement, Cosmopolitan (Advertising Section), 1899. Library of
 *   Congress 2002715038.
 * - atelier-nadar-jules-ferry-...-b95d01.jpg: Jules Ferry, Atelier Nadar,
 *   undated.
 * - herbert-spencer-ceac20.jpg: Herbert Spencer, unidentified photographer,
 *   before 1903.
 * - rudyard-kipling-...-lccn89715806-1c9c4f.jpg: Rudyard Kipling, portrait
 *   print, copyright 1899 by the New Amsterdam Book Co. Library of Congress
 *   89715806.
 * - david-livingstone-...-wellcome-v0026725-b2f686.jpg: David Livingstone,
 *   photograph by Maull & Polyblank, London. Wellcome Collection V0026725.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const by=id=>T.slides.find(s=>s.phase===id);
const C='../assets/images/commons/';
const COLOSSUS={url:C+'punch-rhodes-colossus-8330fa.png',alt:'A black-and-white cartoon of a giant bareheaded man in boots, holding a pith helmet up in one hand, standing with one foot at each end of the map of Africa, arms spread wide, holding a telegraph wire that runs across the continent',credit:'Edward Linley Sambourne, The Rhodes Colossus, Punch, 10 December 1892 · Public domain',ratio:0.772,position:'50% 30%'};
const SOAP={url:C+'the-first-step-toward-lightening-the-white-man-s-burden-in-through-tea-33acae.jpg',alt:'A magazine advertisement: in an oval frame a white-haired naval officer in a white uniform washes his hands at a basin in a ship\'s cabin, with warships at sea above and boxes of soap on a dock below; beneath the picture the words "The first step towards lightening The White Man\'s Burden is through teaching the virtues of cleanliness. Pears\' Soap"',credit:'Pears\' Soap advertisement, Cosmopolitan, 1899 · Library of Congress 2002715038',ratio:0.663,position:'50% 40%'};
const FERRY={url:C+'atelier-nadar-jules-ferry-1832-1893-ministerprasident-1880-1881-1883-1-b95d01.jpg',alt:'An oval black-and-white portrait photograph of a man with long side-whiskers and swept-back dark hair, in a dark coat and bow tie, looking to the left',credit:'Jules Ferry, photograph by the Atelier Nadar, Paris · Public domain',ratio:0.745,position:'50% 30%'};
const SPENCER={url:C+'herbert-spencer-ceac20.jpg',alt:'A black-and-white portrait photograph of an older bald man with white side-whiskers, in a dark coat, white shirt and black bow tie, looking straight ahead',credit:'Herbert Spencer, photograph, before 1903 · Public domain',ratio:0.649,position:'50% 30%'};
const KIPLING={url:C+'rudyard-kipling-head-and-shoulders-portrait-facing-right-lccn89715806-1c9c4f.jpg',alt:'A black-and-white head-and-shoulders portrait of a man with round spectacles and a thick moustache, in a dark suit, facing right',credit:'Rudyard Kipling, portrait print, 1899 · Library of Congress 89715806',ratio:0.63,position:'50% 30%'};
const LIVINGSTONE={url:C+'david-livingstone-photograph-by-maull-polyblank-wellcome-v0026725-b2f686.jpg',alt:'A sepia studio photograph of a seated man with dark hair and a moustache, in a dark coat and checked trousers, one arm resting on a table beside a rolled paper',credit:'David Livingstone, photograph by Maull & Polyblank, London · Wellcome Collection, CC BY 4.0',ratio:0.737,position:'50% 30%'};
const CLEMENCEAU={url:C+'georges-clemenceau-nadar-d28afd.jpg',alt:'An oval sepia portrait photograph of a man with short hair and a drooping moustache, in a dark suit and bow tie, looking to the left',credit:'Georges Clemenceau, photograph by Nadar, probably 1870s · Public domain',ratio:0.778,position:'50% 30%'};
const setTemplate=(phase,add)=>{const s=by(phase);if(s)s.template=Object.assign({},s.template||{},add);return s;};
setTemplate('question',{visual:Object.assign({},COLOSSUS,{fit:'contain',credit:'Sambourne, The Rhodes Colossus, Punch, 1892 · Public domain'}),place:'top'});
setTemplate('need',{visual:FERRY});
setTemplate('science',{visual:SPENCER});
setTemplate('rhodes',{visual:COLOSSUS});
setTemplate('duty',{visual:KIPLING});
setTemplate('clemenceau',{visual:CLEMENCEAU});
setTemplate('context',{visual:Object.assign({},SOAP,{fit:'contain'})});
setTemplate('souls',{visual:LIVINGSTONE});
setTemplate('close',{visual:Object.assign({},COLOSSUS,{fit:'contain',credit:'Sambourne, The Rhodes Colossus, Punch, 1892 · Public domain'}),place:'top'});
})();
