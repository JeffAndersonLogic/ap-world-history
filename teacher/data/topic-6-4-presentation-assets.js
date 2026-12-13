/* Topic 6.4 data-only visual assignments. Safe to evaluate in Node: no DOM.
 * Read by the teacher surface and by scripts/build-teaching-os-student-decks.js.
 *
 * Every picture here is real and was already verified in the repository by an
 * earlier topic. No AI-generated picture is used: Wikimedia Commons answered
 * HTTP 429 for the whole build, and the AI image service (Canva) ran out of
 * quota on 2026-12-13 after returning only thumbnails. The prompts for the six
 * scenes this deck was planned around wait in docs/TOPIC-6-4-IMAGE-PROMPTS.md;
 * the slides that would have carried them use picture-free layouts instead.
 *
 * - assets/images/topics/5-4/great-exhibition-1851-hibbert-platt-spinning-machine.jpg:
 *   cotton machinery made by Hibbert, Platt and Sons of Oldham, on show at
 *   the Great Exhibition, London, 1851; a photograph published in 1852,
 *   attributed to C. M. Ferrier and F. von Martens. Rijksmuseum
 *   (id.rijksmuseum.nl/200345908), public domain. Verified for Topic 5.4.
 * - assets/images/commons/nile-river-and-delta-from-orbit-593f82.jpg: the
 *   Nile valley and delta from orbit, a modern satellite image by Jacques
 *   Descloitres, MODIS Rapid Response Team, NASA. Public domain. Labeled on
 *   the slide as modern.
 * - assets/images/commons/modernegypt-muhammad-ali-by-auguste-couder-bap-17996-d37493.jpg:
 *   Auguste Couder, Muhammad Ali, oil on canvas, 1841, Versailles. Public
 *   domain. Verified for Topic 5.6.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const by=id=>T.slides.find(s=>s.phase===id);
const COMMONS='../assets/images/commons/';
const MACHINE={url:'../assets/images/topics/5-4/great-exhibition-1851-hibbert-platt-spinning-machine.jpg',alt:'An old photograph of a long iron machine on a wooden floor, with rows of upright spindles and bobbins and a rail of large bobbins above',credit:'Cotton machinery by Hibbert, Platt and Sons, Great Exhibition, London, 1851, photograph published 1852 · Rijksmuseum · Public domain',ratio:1.345,position:'50% 45%'};
const NILE={url:COMMONS+'nile-river-and-delta-from-orbit-593f82.jpg',alt:'A satellite photograph of northeast Africa: a thin green strip of farmland follows the Nile north through brown desert and spreads into a wide green triangle where the river meets the dark blue Mediterranean Sea',credit:'The Nile valley and delta from orbit, a modern satellite photograph, not from the period · NASA (MODIS) · Public domain',ratio:1.273,position:'40% 50%'};
const COUDER={url:COMMONS+'modernegypt-muhammad-ali-by-auguste-couder-bap-17996-d37493.jpg',alt:'A painted portrait of Muhammad Ali, an older man with a long white beard, seated on a red chair in a white turban, a dark robe and a striped sash, a gold-handled sword across his lap, his left hand holding its cord',credit:'Auguste Couder, Muhammad Ali, oil on canvas, 1841 · Versailles · Public domain',ratio:0.791,position:'50% 30%'};
const setTemplate=(phase,add)=>{const s=by(phase);if(s)s.template=Object.assign({},s.template||{},add);return s;};
setTemplate('question',{visual:MACHINE});
setTemplate('egypt',{visual:NILE,inset:{visual:COUDER,caption:'Muhammad Ali, painted in 1841'}});
setTemplate('close',{visual:MACHINE});
})();
