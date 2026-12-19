/* Combined lesson 5.57 (Topics 5.5 and 5.7) data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 *
 * Every picture is one the 5.5 and 5.7 builds already stored, looked at and
 * read against its holder's record (see the headers of
 * teacher/data/topic-5-5-presentation-assets.js and
 * teacher/data/topic-5-7-presentation-assets.js); no new picture is sourced
 * and none is AI-generated. The question slide opens on the Currier & Ives
 * Lightning Express (1874) and the landing closes on the Liverpool dock
 * photograph (1893), real historical scenes, under Jeff's standard of
 * 2026-10-14.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const by=id=>T.slides.find(s=>s.phase===id);
const IMG55='../assets/images/topics/5-5/';
const IMG57='../assets/images/topics/5-7/';
const LIGHTNING={url:IMG55+'currier-ives-lightning-express-1874.jpg',alt:'A color print of two black steam locomotives with red cowcatchers pulling out side by side from a busy station, smoke pouring from their stacks; behind them red and yellow freight and mail cars marked From Ocean to Ocean, Through to the Pacific and U.S. Mail, and a river and bridge in the distance',credit:'Currier & Ives, American Railroad Scene: Lightning Express Trains Leaving the Junction, color lithograph, 1874 · Library of Congress · Public domain',ratio:1.678,position:'50% 55%'};
const NEWCOMEN={url:IMG55+'newcomen-engine-engraving-1740s.jpg',alt:'An engraving of a Newcomen steam engine in a brick engine house: a fire under a round boiler at the bottom, a tall cylinder above it, a great wooden beam rocking on the wall, and chains and pump rods hanging down on the left into the mine',credit:'Engineering: a Newcomen steam-engine, engraving, 1740s · Wellcome Collection · Public domain',ratio:0.633,fit:'contain'};
const RIG={url:IMG55+'oil-rig-titusville-c1900.jpg',alt:'An old black-and-white photograph of a tall wooden oil derrick on a hillside, with a group of workmen standing beside a steam boiler and a tall smokestack on the right',credit:'Oil rig at Titusville, Pennsylvania, photograph by Mather, about 1900 · Library of Congress · Public domain',ratio:1.466,fit:'cover',position:'88% 50%'};
const ACROSS={url:IMG55+'currier-ives-across-the-continent-1868.jpg',alt:'A black-and-white print looking down on a new log-cabin town beside a railroad; a train puffs west past the town and a line of telegraph poles, covered wagons move along a road, and two Native American riders watch from the right',credit:'Currier & Ives, Across the Continent, lithograph drawn by Fanny Palmer from a design by J. M. Ives, 1868 · Library of Congress · Public domain',ratio:1.27,fit:'cover',position:'55% 60%'};
const SMITH={url:IMG57+'adam-smith-mackenzie-after-tassie-1805.jpg',alt:'A black-and-white engraving of Adam Smith in profile facing right, with a curled white wig, a dark coat and a high collar, inside a dotted oval',credit:'Adam Smith, engraving by MacKenzie after James Tassie, 1805 · Library of Congress · Public domain',ratio:0.712,position:'50% 38%'};
const SOAP1886={url:IMG57+'lever-sunlight-self-washer-trademark-1886.jpg',alt:'A yellowed United States trademark form headed Trade-Mark, Lever Bros., Soap for household and all other purposes, registered August 31, 1886, with a small printed label pasted in the middle reading Sunlight, the Self-Washer Tablet',credit:'Lever Bros., U.S. trademark registration, 1886 · Library of Congress · Public domain',ratio:0.673};
const SOAP1891={url:IMG57+'lever-sunlight-soap-trademark-1891.jpg',alt:'A yellowed United States trademark form for Lever Brothers, Limited, registered May 5, 1891, with a printed advertisement pasted in: Sunlight Soap in large letters, a drawing of two hands, a sign-language alphabet with a slogan for each letter, and instructions for washing clothes',credit:'Lever Brothers, U.S. trademark registration, 1891 · Library of Congress · Public domain',ratio:0.674};
const DOCK={url:IMG57+'liverpool-dock-fruit-stands-1893.jpg',alt:'An old brown-toned photograph of a cobbled dock: a woman in a striped shawl sits beside a wooden stand piled with fruit, more stands line the quay, well-dressed women and a child walk along the pavement, and brick warehouses and a church spire stand behind',credit:'William H. Rau, Fruit Stands on the Dock, Liverpool, stereograph, photograph 1893 · Library of Congress · Public domain',ratio:1.147,position:'40% 55%'};
const setTemplate=(phase,add)=>{const s=by(phase);if(s)s.template=Object.assign({},s.template||{},add);return s;};
setTemplate('question',{place:'top',visual:Object.assign({},LIGHTNING,{tagPos:'bl'})});
setTemplate('steam',{visual:NEWCOMEN,caption:'A Newcomen engine, engraved in the 1740s'});
setTemplate('oil',{visual:RIG,caption:'An oil rig at Titusville, about 1900'});
setTemplate('effects',{visual:ACROSS,caption:'Across the Continent, a print of 1868'});
setTemplate('smith',{visual:SMITH,caption:'Adam Smith, engraved in 1805'});
const lever=by('lever');
if(lever&&lever.template&&Array.isArray(lever.template.panels)){
  lever.template.panels[0]=Object.assign({},lever.template.panels[0],{visual:SOAP1886});
  lever.template.panels[1]=Object.assign({},lever.template.panels[1],{visual:SOAP1891});
}
setTemplate('close',{visual:Object.assign({},DOCK,{position:'50% 45%'})});
})();
