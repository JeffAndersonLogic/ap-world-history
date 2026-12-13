/* Topic 6.5 data-only visual assignments. Safe to evaluate in Node: no DOM.
 * Read by the teacher surface and by scripts/build-teaching-os-student-decks.js.
 *
 * Every picture here is a real historical object, copied into
 * assets/images/commons/ with its credit in that folder's manifest.json, and
 * checked by eye against its caption in this build. No AI-generated picture is
 * used (no image key in this build); the prompts wait in
 * docs/TOPIC-6-5-IMAGE-PROMPTS.md.
 *
 * - puerto-madero-silos-1900-fec157.jpg: Dock 1 of the Madero port, Buenos
 *   Aires, about 1900; photographer unknown; public domain. Brick warehouses,
 *   hydraulic cranes and horse-drawn carts; a sign reads "DIQUE-1 SECCION-4".
 *   The Commons file is named "silos", but it shows warehouses.
 * - the-hon-e-i-co-iron-steam-ship-nemesis-...-30f381.jpg: Edward Duncan,
 *   print of the East India Company's iron steamship Nemesis destroying
 *   Chinese war junks in Anson's Bay, 7 January 1841, published in London in
 *   1843; National Maritime Museum, Greenwich (PAH8893); public domain.
 * - inauguration-et-ouverture-...-canal-de-suez-17-novembre-adac37.jpg:
 *   Charles Trotin, bronze medal for the opening of the Suez Canal, 17
 *   November 1869 (inventory ND314); CC0. Lesseps's portrait over a map of
 *   the canal; names Napoleon III and Sultan Abdulaziz.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const by=id=>T.slides.find(s=>s.phase===id);
const COMMONS='../assets/images/commons/';
const DOCK={url:COMMONS+'puerto-madero-silos-1900-fec157.jpg',alt:'An old photograph of a long brick warehouse with arched openings along its front, iron cranes standing high along the building, a sign on its end wall reading DIQUE-1 SECCION-4, and a horse-drawn cart on the open ground in front',credit:'Dock 1 of the Madero port, Buenos Aires, photograph, about 1900 · Photographer unknown · Public domain',ratio:1.712,position:'50% 50%'};
const NEMESIS={url:COMMONS+'the-hon-e-i-co-iron-steam-ship-nemesis-with-boats-of-sulphur-calliope-30f381.jpg',alt:'A colored print of a sea battle: Chinese war junks with tall ribbed sails crowd the bay, one blowing apart in smoke and flame, a dark steamship with a smoking funnel lies off to the right, and men in small boats row in the foreground',credit:'Edward Duncan, the Nemesis at Anson\'s Bay, 7 January 1841, print published in London, 1843 · National Maritime Museum · Public domain',ratio:1.332,position:'50% 50%'};
const MEDAL={url:COMMONS+'inauguration-et-ouverture-a-la-navigation-du-canal-de-suez-17-novembre-adac37.jpg',alt:'A round bronze medal: a man\'s head in profile above a raised map of the canal between two seas, with French lettering below',credit:'Charles Trotin, medal for the opening of the Suez Canal, 17 November 1869 · CC0',ratio:1.502,position:'50% 50%'};
const setTemplate=(phase,add)=>{const s=by(phase);if(s)s.template=Object.assign({},s.template||{},add);return s;};
setTemplate('question',{visual:DOCK});
setTemplate('context',{visual:NEMESIS});
setTemplate('egypt',{visual:Object.assign({},MEDAL,{fit:'contain'})});
setTemplate('close',{visual:DOCK});
})();
