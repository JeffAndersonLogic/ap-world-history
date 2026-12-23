/* Combined lesson 5.57 (Topics 5.5 and 5.7) data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 *
 * Jeff's five uploads, placed 2026-12-23. All five are AI-generated (their
 * files carry Google content credentials), so each is `ai:true`, sets a scene
 * and proves nothing; what each one invents is in that slide's notes and in
 * docs/presentation-image-ledger.json. None goes in the Evidence Lab.
 * - question: a factory city from the hills (5-5/)
 * - ships: the Great Eastern laying cable (5-5/), beside the real 1866 print
 *   of the same ship, already stored for 5.5
 * - corn-laws: the big loaf and the little loaf (5-7/)
 * - hsbc: Hong Kong harbor and a chest of silver (5-7/)
 * - for-some: a Paris department store (5-7/)
 * The Currier & Ives Lightning Express (1874), which opened this deck until
 * then, is still on the 5.5 deck.
 *
 * Every other picture is one the 5.5 and 5.7 builds already stored, looked at
 * and read against its holder's record (see the headers of
 * teacher/data/topic-5-5-presentation-assets.js and
 * teacher/data/topic-5-7-presentation-assets.js). The landing still closes on
 * the Liverpool dock photograph (1893), a real historical scene, under Jeff's
 * standard of 2026-10-14.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const by=id=>T.slides.find(s=>s.phase===id);
const IMG55='../assets/images/topics/5-5/';
const IMG57='../assets/images/topics/5-7/';
const CITY={ai:true,url:IMG55+'factory-city-from-the-hills-reconstruction.jpg',alt:'A reconstruction: from a grassy hillside a barefoot girl in a shawl and a younger boy, with two goats beside them, look down on a brick factory city where dozens of tall chimneys pour black smoke into a golden sky, a steam train crosses a stone viaduct over the river, and rows of small brick houses crowd around two churches',position:'50% 60%'};
const CABLE_SHIP={ai:true,url:IMG55+'great-eastern-laying-cable-reconstruction.jpg',alt:'A reconstruction, seen from above: a huge black iron ship with six masts, three smoking funnels and a great paddle wheel on its side steams across a gray ocean, a thin cable running from its stern down into the water, with two smaller steamships in the distance',position:'50% 58%'};
const CABLE_1866={url:IMG55+'great-eastern-atlantic-cable-1866.jpg',alt:'An engraving of the same ship, a huge iron steamship with six masts, four funnels and American and British flags, beside a smaller ship with three masts at the left, while men in rowing boats wave in the foreground',credit:'Illustrated London News, 14 July 1866 · Library of Congress · Public domain',ratio:1.357,position:'50% 60%'};
const LOAVES={ai:true,url:IMG57+'big-loaf-little-loaf-reconstruction.jpg',alt:'A reconstruction: in a packed square of brick buildings and factory chimneys, two workmen in flat caps hold up loaves of bread on tall poles, one loaf huge and one tiny, while a man in a dark coat speaks from a wooden platform and people watch from windows and rooftops',position:'50% 0%'};
const HARBOR={ai:true,url:IMG57+'hong-kong-harbor-silver-reconstruction.jpg',alt:'A reconstruction: on a stone balcony with white arches, a Chinese merchant in a long blue robe and a European merchant in a black coat stand side by side looking over a harbor at sunset, crowded with Chinese junks, sailing ships and a steamship, below green hills; behind them an open wooden chest overflows with silver coins'};
const STORE={ai:true,url:IMG57+'paris-department-store-reconstruction.jpg',alt:'A reconstruction: a woman in a worn shawl with a bundle on her arm and a small child stand outside in the rain, looking through tall open doors into a glowing department store, where well-dressed shoppers walk among counters, hanging fabrics and a grand staircase under a glass dome'};
const NEWCOMEN={url:IMG55+'newcomen-engine-engraving-1740s.jpg',alt:'An engraving of a Newcomen steam engine in a brick engine house: a fire under a round boiler at the bottom, a tall cylinder above it, a great wooden beam rocking on the wall, and chains and pump rods hanging down on the left into the mine',credit:'Engineering: a Newcomen steam-engine, engraving, 1740s · Wellcome Collection · Public domain',ratio:0.633,fit:'contain'};
const RIG={url:IMG55+'oil-rig-titusville-c1900.jpg',alt:'An old black-and-white photograph of a tall wooden oil derrick on a hillside, with a group of workmen standing beside a steam boiler and a tall smokestack on the right',credit:'Oil rig at Titusville, Pennsylvania, photograph by Mather, about 1900 · Library of Congress · Public domain',ratio:1.466,fit:'cover',position:'88% 50%'};
const ACROSS={url:IMG55+'currier-ives-across-the-continent-1868.jpg',alt:'A black-and-white print looking down on a new log-cabin town beside a railroad; a train puffs west past the town and a line of telegraph poles, covered wagons move along a road, and two Native American riders watch from the right',credit:'Currier & Ives, Across the Continent, lithograph drawn by Fanny Palmer from a design by J. M. Ives, 1868 · Library of Congress · Public domain',ratio:1.27,fit:'cover',position:'55% 60%'};
const SMITH={url:IMG57+'adam-smith-mackenzie-after-tassie-1805.jpg',alt:'A black-and-white engraving of Adam Smith in profile facing right, with a curled white wig, a dark coat and a high collar, inside a dotted oval',credit:'Adam Smith, engraving by MacKenzie after James Tassie, 1805 · Library of Congress · Public domain',ratio:0.712,position:'50% 38%'};
const SOAP1886={url:IMG57+'lever-sunlight-self-washer-trademark-1886.jpg',alt:'A yellowed United States trademark form headed Trade-Mark, Lever Bros., Soap for household and all other purposes, registered August 31, 1886, with a small printed label pasted in the middle reading Sunlight, the Self-Washer Tablet',credit:'Lever Bros., U.S. trademark registration, 1886 · Library of Congress · Public domain',ratio:0.673};
const SOAP1891={url:IMG57+'lever-sunlight-soap-trademark-1891.jpg',alt:'A yellowed United States trademark form for Lever Brothers, Limited, registered May 5, 1891, with a printed advertisement pasted in: Sunlight Soap in large letters, a drawing of two hands, a sign-language alphabet with a slogan for each letter, and instructions for washing clothes',credit:'Lever Brothers, U.S. trademark registration, 1891 · Library of Congress · Public domain',ratio:0.674};
const DOCK={url:IMG57+'liverpool-dock-fruit-stands-1893.jpg',alt:'An old brown-toned photograph of a cobbled dock: a woman in a striped shawl sits beside a wooden stand piled with fruit, more stands line the quay, well-dressed women and a child walk along the pavement, and brick warehouses and a church spire stand behind',credit:'William H. Rau, Fruit Stands on the Dock, Liverpool, stereograph, photograph 1893 · Library of Congress · Public domain',ratio:1.147,position:'40% 55%'};
const setTemplate=(phase,add)=>{const s=by(phase);if(s)s.template=Object.assign({},s.template||{},add);return s;};
setTemplate('question',{place:'top',visual:CITY});
setTemplate('steam',{visual:NEWCOMEN,caption:'A Newcomen engine, engraved in the 1740s'});
setTemplate('oil',{visual:RIG,caption:'An oil rig at Titusville, about 1900'});
const ships=by('ships');
if(ships&&ships.template){
  ships.template.left=Object.assign({},ships.template.left,{visual:CABLE_SHIP});
  ships.template.right=Object.assign({},ships.template.right,{visual:CABLE_1866});
}
setTemplate('corn-laws',{visual:LOAVES});
setTemplate('hsbc',{visual:HARBOR});
setTemplate('for-some',{visual:STORE});
setTemplate('effects',{visual:ACROSS,caption:'Across the Continent, a print of 1868'});
setTemplate('smith',{visual:SMITH,caption:'Adam Smith, engraved in 1805'});
const lever=by('lever');
if(lever&&lever.template&&Array.isArray(lever.template.panels)){
  lever.template.panels[0]=Object.assign({},lever.template.panels[0],{visual:SOAP1886});
  lever.template.panels[1]=Object.assign({},lever.template.panels[1],{visual:SOAP1891});
}
setTemplate('close',{visual:Object.assign({},DOCK,{position:'50% 45%'})});
})();
