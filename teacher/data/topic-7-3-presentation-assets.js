/* Topic 7.3 data-only visual assignments. Safe to evaluate in Node: no DOM.
 * Read by the teacher surface and by scripts/build-teaching-os-student-decks.js.
 *
 * AI reconstructions (Jeff asked for five or six on 2026-12-17), generated in
 * Canva from the prompts in docs/TOPIC-7-3-IMAGE-PROMPTS.md and checked there
 * against each prompt's "check before use" list. Each is a different place,
 * year and kind of scene, and each is used once; none shows a battle in
 * progress or a wound. Each carries `ai: true`, so the renderer labels it
 * exactly "Historical Reconstruction - AI Generated". They are scenes, never
 * evidence, and never appear in the Evidence Lab, which keeps the real
 * objects. Files are in assets/images/topics/7-3/.
 *
 * The real photographs and posters are mirrored Commons files, each credited
 * on the slide: the Cheshire Regiment trench (John Warwick Brooke, July 1916),
 * the Indian cyclist troops on the Somme (Brooke, July 1916), and the two
 * recruiting posters (1914 and 1917).
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const by=id=>T.slides.find(s=>s.phase===id);
const A='../assets/images/topics/7-3/';
const C='../assets/images/commons/';
const ai=(file,alt,position)=>({ai:true,url:A+file,alt:'A historical reconstruction, AI-generated: '+alt,position:position||'50% 50%'});
const TRENCH=ai('trench-line-flanders-1914.jpg','a British front-line trench in Flanders at dawn in December 1914: soldiers in greatcoats and soft peaked caps stand on wooden duckboards between walls of sandbags, with barbed wire on wooden stakes beyond the parapet, bare pollarded willows and a ruined farmhouse in the mist','50% 50%');
const AIRSHIP=ai('airship-london-1915.jpg','a German airship caught in the beams of searchlights over the rooftops and chimneys of London at night, 1915 to 1916, with a man in a cloth cap and a woman in a shawl on a rooftop looking up','50% 40%');
const FACTORY=ai('munitions-factory-1917.jpg','women in overalls and caps at work in a British munitions factory in 1917, filling rows of shell cases at long wooden benches under skylights and overhead drive belts','50% 50%');
const CINEMA=ai('cinema-somme-film-1916.jpg','a British cinema audience in 1916 seen from behind, men in flat caps and women in hats, watching a black-and-white war film of soldiers crossing open ground, with a projector beam overhead and a pianist beside the screen','55% 45%');
const CARRIERS=ai('carriers-east-africa-1917.jpg','a long line of African carriers with loads on their heads walking along a dusty track through the East African bush in 1917, some with numbered identity discs on cords, while a British officer in khaki and a sun helmet walks beside the line, with acacia trees and dry grass','50% 50%');
const CEMETERY=ai('war-cemetery-france-1919.jpg','a war cemetery in northern France in 1919 being laid out in long rows of white wooden crosses, with laborers in flat caps and soldiers in khaki digging with spades beside a wheelbarrow, shattered trees and a ruined farm behind','50% 50%');
const SOMME={url:C+'cheshire-regiment-trench-somme-1916-a90b72.jpg',alt:'A black-and-white photograph of British soldiers in a captured German trench on the Somme in July 1916: one man stands on watch at the parapet with his rifle while others sleep slumped against the trench wall',credit:'Men of the 11th Battalion, Cheshire Regiment, in a captured German trench, Ovillers-la-Boisselle, July 1916 · photograph by John Warwick Brooke · Public domain (Wikimedia Commons)',position:'50% 40%'};
const CYCLISTS={url:C+'indian-bicycle-troops-somme-1916-iwm-q-3983-e6155c.jpg',alt:'A black-and-white photograph of Indian soldiers in turbans with bicycles gathered at a crossroads on the Somme in July 1916',credit:'Indian cyclist troops on the Fricourt to Mametz road, Somme, July 1916 · photograph by John Warwick Brooke · Public domain (Wikimedia Commons)',position:'40% 50%'};
const KITCHENER={url:C+'kitchener-britons-1b6165.jpg',alt:'A British recruiting poster of 1914: Lord Kitchener, with a large moustache and a peaked cap, under the word Britons, points straight out at the viewer, above the words Wants You, Join Your Country\'s Army! God Save the King',credit:'"Britons: [Lord Kitchener] Wants You", 1914, after Alfred Leete · Public domain (Wikimedia Commons)',ratio:0.67};
const UNCLESAM={url:C+'j-m-flagg-i-want-you-for-u-s-army-poster-1917-f105b7.jpg',alt:'An American recruiting poster of 1917: Uncle Sam, in a top hat with stars, points straight out at the viewer above the words I Want You for U.S. Army',credit:'"I Want You for U.S. Army", 1917, by James Montgomery Flagg · Public domain (Wikimedia Commons)',ratio:0.753};
const setTemplate=(phase,add)=>{const s=by(phase);if(s)s.template=Object.assign({},s.template||{},add);return s;};
setTemplate('question',{visual:TRENCH});
setTemplate('somme',{visual:SOMME});
setTemplate('deadlock',{visual:AIRSHIP});
setTemplate('munitions',{visual:FACTORY});
setTemplate('cinema',{visual:CINEMA});
setTemplate('carriers',{visual:CARRIERS});
setTemplate('gandhi',{visual:CYCLISTS});
setTemplate('close',{visual:CEMETERY});
const posters=by('posters');
if(posters&&posters.template&&Array.isArray(posters.template.panels)){
  posters.template.panels[0].visual=KITCHENER;
  posters.template.panels[1].visual=UNCLESAM;
}
})();
