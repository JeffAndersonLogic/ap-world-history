/* Topic 5.2 data-only visual assignments. Safe to evaluate in Node: no DOM.
 * Read by the teacher surface and by scripts/build-teaching-os-student-decks.js.
 *
 * Every picture in this deck is a real historical object, public domain (CC0),
 * downloaded through the museum's open-access API on 2026-10-21, looked at, and
 * read against the museum's catalogue record. Wikimedia Commons was rate limited
 * (HTTP 429) for the session, so nothing here comes from Commons. Stored under
 * assets/images/topics/5-2:
 *
 * - storming-of-the-bastille-thevenin-1790.jpg: Charles Thévenin, The Storming
 *   of the Bastille, July 14, 1789, etching, 1790. Cleveland Museum of Art
 *   2015.21.
 * - no-stamp-act-teapot-1766-75.jpg: earthenware teapot painted "No Stamp Act,"
 *   made in England for the American market, 1766 to 1775. Metropolitan Museum
 *   of Art 27.232a, b.
 * - toussaint-louverture-on-horseback-1802.jpg: anonymous French hand-colored
 *   etching, Toussaint Louverture, Chef des Noirs Insurgés de Saint Domingue,
 *   1802. Met 83.2.934.
 * - hall-of-mirrors-leclerc-1684.jpg: Sébastien Leclerc I, Galerie des Glaces
 *   at Versailles, etching, 1684. Met 53.600.2784.
 * - declaration-of-independence-durand-1823.jpg: Asher B. Durand, engraving
 *   after John Trumbull's Declaration of Independence, 1820 to 1823, fifth
 *   state. Met 2022.29.
 *
 * Added 2026-12-04 from Jeff's uploads (he asked for these placements):
 *
 * - unification-of-italy-1858-1870-map.jpg and
 *   unification-of-germany-1865-1871-map.jpg: two modern textbook maps, "The
 *   Unification of Italy, 1858-1870" and "The Unification of Germany,
 *   1865-1871," supplied by Jeff, on slide 30 (Italy and Germany). Read
 *   against the history: the Italy map's 1858 Piedmont-Sardinia, the 1859 to
 *   1860 additions, Savoy and Nice to France in 1860, Venetia 1866 and Rome
 *   1870 are right; so are the Germany map's Prussia of 1865, the 1866
 *   annexations, the North German Confederation of 1867, the south German
 *   states and Alsace-Lorraine in 1871. Cropped only to remove the textbook's
 *   "Geography Skillbuilder" questions under each map, so the maps project
 *   larger. 610x658 and 644x745: big enough shown whole, side by side.
 * - otto-von-bismarck-portrait.jpg: Bismarck in a Prussian spiked helmet,
 *   supplied by Jeff, source and date not recorded, on slide 31 above the
 *   Hall of Mirrors. 280x381, under the usual 400px floor; Jeff asked for it,
 *   so it is shown at about its own size, as half of the picture column.
 *
 * Jeff's political spectrum chart is not stored as a picture: it was rebuilt
 * as a template slide (kind 'spectrum', slide 28), so it is text in the deck.
 *
 * No AI-generated picture is used (no generator key was set). The question and
 * landing slides open and close on real historical scenes, under Jeff's
 * standard of 2026-10-14.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const by=id=>T.slides.find(s=>s.phase===id);
const IMG='../assets/images/topics/5-2/';
const BASTILLE={url:IMG+'storming-of-the-bastille-thevenin-1790.jpg',alt:'Black-and-white etching of a fight at the gate of a stone fortress: a crowd of men, some in uniform, push forward with muskets and pikes through smoke, a cannon tipped over on the left, wounded men lying on the paving stones, and a man on the right raising a flag on a pole beneath the fortress\'s round tower',credit:'Charles Thévenin, The Storming of the Bastille, July 14, 1789, etching, 1790 · Cleveland Museum of Art · Public domain',ratio:1.384,position:'50% 45%'};
const TEAPOT={url:IMG+'no-stamp-act-teapot-1766-75.jpg',alt:'A cream-colored pottery teapot with a twisted handle and spout; on its side, inside a wreath of red and black painted leaves, the words No Stamp Act',credit:'Teapot, made in England for the American market, 1766 to 1775 · Metropolitan Museum of Art · Public domain',ratio:1.178,fit:'contain'};
const TOUSSAINT={url:IMG+'toussaint-louverture-on-horseback-1802.jpg',alt:'A hand-colored print of a Black general in a blue coat with gold braid, a red sash and a plumed hat, raising a curved sword as his brown horse rears; a lighthouse and the sea behind him; below, the words Toussaint Louverture, Chef des Noirs Insurgés de Saint Domingue',credit:'Toussaint Louverture on Horseback, hand-colored etching, France, 1802 · Metropolitan Museum of Art · Public domain',ratio:0.663,fit:'contain'};
const MIRRORS={url:IMG+'hall-of-mirrors-leclerc-1684.jpg',alt:'A small black-and-white etching of a long palace hall with a curved painted ceiling, chandeliers, tall arched windows on the right and statues between them; courtiers in long coats and gowns stroll and talk along the polished floor; at the bottom, the words La Grande Gallerie de Versailles',credit:'Sébastien Leclerc I, Galerie des Glaces at Versailles, etching, 1684 · Metropolitan Museum of Art · Public domain',ratio:0.672,fit:'contain'};
const DURAND={url:IMG+'declaration-of-independence-durand-1823.jpg',alt:'A black-and-white engraving of a large room in which some fifty men in eighteenth-century coats stand and sit facing a table, where five men hand their written draft to a seated man; flags and drums hang on the back wall',credit:'Asher B. Durand, after John Trumbull, The Declaration of Independence, engraving, 1820 to 1823 · Metropolitan Museum of Art · Public domain',ratio:1.498,position:'50% 50%'};
const ITALY_MAP={url:IMG+'unification-of-italy-1858-1870-map.jpg',alt:'A color map titled The Unification of Italy, 1858 to 1870. Purple shows the Kingdom of Sardinia in 1858, Piedmont in the northwest and the island of Sardinia; orange shows the lands added to Sardinia in 1859 to 1860, from Lombardy and Tuscany down to the Kingdom of the Two Sicilies; light purple shows Venetia, added to Italy in 1866; pink shows Rome, added in 1870; Savoy and Nice are marked as going to France in 1860',credit:'Map · The Unification of Italy, 1858 to 1870 · textbook map, supplied by Mr. Anderson',ratio:0.927};
const GERMANY_MAP={url:IMG+'unification-of-germany-1865-1871-map.jpg',alt:'A color map titled The Unification of Germany, 1865 to 1871. Peach shows Prussia in 1865, in two separate pieces, east and west; dark orange shows lands Prussia annexed in 1866, such as Hanover and Schleswig-Holstein; orange shows states that joined Prussia in the North German Confederation in 1867, such as Saxony; yellow shows the south German states, such as Bavaria, that joined to form the German Empire in 1871; lavender shows Alsace and Lorraine, conquered from France in 1871; a purple line outlines the German Empire of 1871',credit:'Map · The Unification of Germany, 1865 to 1871 · textbook map, supplied by Mr. Anderson',ratio:0.864};
const BISMARCK={url:IMG+'otto-von-bismarck-portrait.jpg',alt:'A black-and-white portrait of an older man with a bald head under a spiked military helmet with an eagle badge, a thick white mustache and heavy-lidded eyes, in a dark uniform coat with gold braid on the shoulder',credit:'Otto von Bismarck · supplied by Mr. Anderson · source not recorded',ratio:0.735,fit:'contain'};
const setTemplate=(phase,add)=>{const s=by(phase);if(s)s.template=Object.assign({},s.template||{},add);return s;};
setTemplate('question',{visual:Object.assign({},BASTILLE,{tagPos:'bl'})});
setTemplate('america',{visual:TEAPOT});
setTemplate('haiti',{visual:TOUSSAINT});
// Slide 31: Bismarck over the hall where his empire was proclaimed.
setTemplate('versailles',{visual:null,caption:null,pictures:[{visual:BISMARCK,caption:'Otto von Bismarck, Prussia\'s chief minister'},{visual:MIRRORS,caption:'The Hall of Mirrors at Versailles, etched in 1684'}]});
// Slide 30: the two unifications, each on its own map.
setTemplate('unify',{panels:[{visual:ITALY_MAP,tag:'Italy, 1858 to 1870',text:'Purple: Piedmont-Sardinia in 1858.'},{visual:GERMANY_MAP,tag:'Germany, 1865 to 1871',text:'Peach: Prussia in 1865.'}]});
setTemplate('close',{visual:Object.assign({},DURAND,{tagPos:'bl'})});
// Two class days (2026-12-01): Day 1 lands on the Toussaint print; Day 2 asks
// its question over the Bastille again, on purpose, as a callback to Day 1.
setTemplate('close1',{visual:Object.assign({},TOUSSAINT,{tagPos:'bl'})});
setTemplate('question2',{visual:Object.assign({},BASTILLE,{tagPos:'bl'})});
})();
