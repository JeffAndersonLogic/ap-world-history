/* Topic 6.2 data-only visual assignments. Safe to evaluate in Node: no DOM.
 * Read by the teacher surface and by scripts/build-teaching-os-student-decks.js.
 *
 * Every picture is a real historical object already mirrored in this
 * repository. None is AI-generated (no generator key was set), and no new
 * picture was sourced: the build session could not reach Wikimedia Commons, so
 * the pictures the story wants and the repository lacks are listed for Jeff in
 * the build report instead (the Treaty of Waitangi, an American West painting,
 * a Russian Central Asia scene). The question and landing slides open and
 * close on a real historical scene, under Jeff's standard of 2026-10-14.
 *
 * - kongokonferenz-e96b3e.jpg: wood engraving after Adalbert von Roessler, the Berlin
 *   Conference, 1884 (Commons, public domain). The delegates' names are
 *   printed under the picture.
 * - voc-faaae0.jpg: Joseph Mulder, "'t Oost Indische Magazyn, en
 *   Scheeps-Timmer-Werf," the Dutch East India Company's warehouse and
 *   shipyard in Amsterdam (Commons, public domain; the Rijksmuseum dates its
 *   printed copy, RP-P-2019-659, to 1726).
 * - topics/5-6/kokunimasa-pyongyang-victory-1894.jpg: Utagawa Kokunimasa, "Our
 *   army's great victory at Pyongyang Castle," 1894, right sheet of a
 *   triptych. Library of Congress 2008660405 (already used by Topic 5.6).
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const by=id=>T.slides.find(s=>s.phase===id);
const C='../assets/images/commons/';
const BERLIN={url:C+'kongokonferenz-e96b3e.jpg',alt:'A black-and-white engraving of men in dark coats around a long table in a panelled room, some seated and some standing, with a large map of Africa hanging on the wall behind them and a row of printed names along the bottom',credit:'After Adalbert von Roessler, Über Land und Meer, 1884 · Public domain',ratio:1.30,position:'50% 40%'};
const VOC={url:C+'voc-faaae0.jpg',alt:'A black-and-white engraving of a large three-storey warehouse with a central clock tower, with a shipyard in front of it where workers build a ship\'s hull among stacks of timber, and a sailing ship moored in the water in the foreground',credit:'Joseph Mulder, the Dutch East India Company\'s warehouse and shipyard, Amsterdam · Public domain',ratio:1.262,position:'50% 50%'};
const KOKU={url:'../assets/images/topics/5-6/kokunimasa-pyongyang-victory-1894.jpg',alt:'A colored Japanese woodblock print of Japanese army officers in dark uniforms and peaked caps, some on horseback, gathered around a map spread on the ground under a red and white rising-sun flag, with soldiers behind them',credit:'Utagawa Kokunimasa, 1894 · Library of Congress 2008660405',ratio:0.683,position:'50% 40%'};
const setTemplate=(phase,add)=>{const s=by(phase);if(s)s.template=Object.assign({},s.template||{},add);return s;};
setTemplate('question',{visual:Object.assign({},BERLIN,{fit:'contain'})});
setTemplate('company',{visual:VOC});
setTemplate('context',{visual:KOKU});
setTemplate('berlin',{visual:BERLIN});
setTemplate('close',{visual:Object.assign({},BERLIN,{fit:'contain'})});
})();
