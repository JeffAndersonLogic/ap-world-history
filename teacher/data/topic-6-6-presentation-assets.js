/* Topic 6.6 data-only visual assignments. Safe to evaluate in Node: no DOM.
 * Read by the teacher surface and by scripts/build-teaching-os-student-decks.js.
 *
 * Six AI reconstructions (Jeff asked for five or six on 2026-12-14),
 * generated in Canva from the prompts in docs/TOPIC-6-6-IMAGE-PROMPTS.md and
 * checked there against each prompt's "check before use" list. Each is a
 * different place, decade and kind of work, and each is used once. Each
 * carries `ai: true`, so the renderer labels it exactly "Historical
 * Reconstruction - AI Generated". They are scenes, never evidence, and never
 * appear in the Evidence Lab, which keeps the real documents. Files are in
 * assets/images/topics/6-6/.
 *
 * Caption limits from the check results: the Genoa tower is not exactly the
 * Lanterna, so nothing names it; the Port Louis depot is drawn, not copied
 * from the Aapravasi Ghat, so nothing claims it is the Ghat itself.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const by=id=>T.slides.find(s=>s.phase===id);
const A='../assets/images/topics/6-6/';
const ai=(file,alt,position)=>({ai:true,url:A+file,alt:'A historical reconstruction, AI-generated: '+alt,position:position||'50% 50%'});
const GENOA=ai('genoa-emigrants-1890s.jpg','Italian emigrant families with sacks, baskets and trunks wait on a stone quay beside a steamship with one funnel and sailing masts in the 1890s, with rowing boats on the water and the city climbing the hillside behind','50% 45%');
const IRELAND=ai('ireland-famine-departure-1847.jpg','an Irish family in worn wool clothes, the father with a sack on his shoulder and the mother carrying a baby, walks down a muddy lane away from a stone cottage whose thatched roof has fallen in, past potato ridges with blackened stalks, under a grey sky','50% 40%');
const HAWAII=ai('hawaii-cane-field-1890.jpg','Japanese contract workers, women and men, in straw hats, indigo cotton jackets and leggings cut and carry sugar cane on a Hawaiian plantation about 1890, with an ox cart, a brick mill chimney and steep green mountains behind','50% 40%');
const PORTLOUIS=ai('port-louis-depot-1855.jpg','at an immigration depot in Port Louis, Mauritius, about 1855, newly arrived workers from India in white cotton and saris climb broad grey stone steps toward a low basalt building, where a British clerk and an Indian orderly hold ledgers, with sailing ships in the harbor and a sharp mountain peak behind','50% 45%');
const CHINCHA=ai('chincha-islands-guano-1860s.jpg','on a bare pale island of hardened guano off the coast of Peru in the 1860s, Chinese workers in straw hats, some with long queues and cloths over their mouths, dig with picks and push wheelbarrows along a plank path toward a wooden chute, while sailing ships wait at anchor below and an overseer with a notebook watches','50% 45%');
const PAMPA=ai('pampa-wheat-harvest-1895.jpg','on the flat Argentine pampa at the wheat harvest about 1895, a black portable steam engine drives a red wooden threshing machine by a long belt, workers in hats and waistcoats pitch sheaves onto a tall stack, horse-drawn reaping machines work the field behind, and men on horseback watch beside a high-wheeled cart of grain sacks','50% 50%');
const setTemplate=(phase,add)=>{const s=by(phase);if(s)s.template=Object.assign({},s.template||{},add);return s;};
setTemplate('question',{visual:GENOA});
setTemplate('ireland',{visual:IRELAND});
setTemplate('hawaii',{visual:HAWAII});
setTemplate('connect',{visual:PORTLOUIS});
setTemplate('chinese',{visual:CHINCHA});
setTemplate('close',{visual:PAMPA});
})();
