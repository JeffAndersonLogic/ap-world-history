/* Topic 6.3 data-only visual assignments. Safe to evaluate in Node: no DOM.
 * Read by the teacher surface and by scripts/build-teaching-os-student-decks.js.
 *
 * Every scene here is a historical reconstruction, AI-generated on
 * 2026-12-12 with Canva's image generator from the prompts in
 * docs/TOPIC-6-3-IMAGE-PROMPTS.md, each checked by eye against that file's
 * "check before use" list before it was kept. They live in
 * assets/images/topics/6-3/. `ai: true` prints the house label,
 * "Historical Reconstruction - AI Generated", on every one; they evoke a
 * place and a moment, they are not evidence of it, and none appears in the
 * Evidence Lab.
 *
 * No real historical picture could be checked and mirrored in this build:
 * Wikimedia Commons refused the build container (HTTP 429 and 403). The
 * evidence on these slides is the documents' own words (the Cherokee
 * Constitution, Wovoka's message, the 1885 Congress resolutions), set in
 * the templates, not pictures. No slide pictures Wounded Knee, the Xhosa
 * famine, the Ghost Dance ceremony or the Golden Stool.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const by=id=>T.slides.find(s=>s.phase===id);
const A='../assets/images/topics/6-3/';
const ai=(file,alt,position)=>({ai:true,url:A+file,alt:'A historical reconstruction, AI-generated: '+alt,position:position||'50% 50%'});
const KUMASI=ai('kumasi-asante-council-1900.jpg','in a courtyard of Asante buildings with carved relief patterns on white walls, red-ochre bases and thatched roofs, an elder in gold and green kente holding a gold-topped staff stands beside three seated elders, one of them an older woman, on carved wooden stools under large red state umbrellas, with attendants behind them in late golden light','50% 45%');
const ANDES=ai('andes-rising-1780.jpg','on a high grassland plain below snow-capped mountains, a Native leader in a dark coat and black three-cornered hat sits on a horse holding up a paper before a large crowd of Andean men and women in red striped wool ponchos and shawls and round brimmed hats, with llamas, stone walls and a whitewashed colonial church behind them','50% 40%');
const MEERUT=ai('meerut-sepoys-1857.jpg','Indian soldiers in red coats with white cross-belts, white trousers and white cloth caps, holding long rifles, crowd a dusty parade ground at dusk, one on horseback pointing toward the road, while dark smoke rises from behind the trees and low barracks of the cantonment at Meerut','50% 45%');
const SAMORY=ai('samory-smiths-1880s.jpg','under an open thatched shelter on the West African savanna, a blacksmith hammers hot iron on a stone anvil while an older smith works goatskin bellows at a charcoal forge, with iron blades and tools laid on a mat, an apprentice carrying charcoal and men in white and indigo robes watching, round thatched houses behind','50% 50%');
const ADWA=ai('adwa-ethiopian-army-1896.jpg','a vast Ethiopian army in white cotton robes and wrapped headcloths, with slung rifles, cartridge belts and round shields, marches in long columns down rocky slopes among steep flat-topped mountains near Adwa in low morning light, led by riders in lion-mane headdresses, with dust drifting over the valley','50% 50%');
const PRESS=ai('new-echota-print-shop-1828.jpg','in a log-walled print shop at New Echota, a Cherokee man in a patterned head wrap, a long fringed linen hunting frock with a fringed cape and a woven sash holds a composing stick and picks metal type from a slanted wooden type case beside an iron hand press, with an ink slab and two ink balls on a stool, printed sheets pinned to dry on a line, an oil lamp on a worktable and snow and bare trees outside the window','50% 45%');
const SOKOTO=ai('sokoto-scholars-1820s.jpg','under a thatched shade roof in a mud-brick compound in Hausaland, five Muslim scholars in white and indigo robes, most in white turbans, sit on woven mats: an old teacher explains, a young student writes on a wooden board, one copies a loose manuscript page and another reads a single leaf, with loose pages in tooled leather satchels, small ink pots, a reed pen and clay water jars, and a low flat-roofed earthen building with small pinnacles across the sandy yard','50% 50%');
const ZULU=ai('zulu-regiment-1879.jpg','an older Zulu officer in a hide kilt, with cowtail ornaments at his arm and knees, speaks to a regiment standing in a long rank on green grassland, every man holding a matching black-and-white cowhide shield and an upright spear, in front of a large fenced circle of beehive-shaped grass huts around a cattle enclosure, in early morning light','50% 50%');
const XHOSA=ai('xhosa-homestead-1856.jpg','on grassland hills of the eastern Cape under an overcast sky, Xhosa men and women in ochre-red cloaks and beaded collars stand quietly by dome-shaped thatched huts, an older woman holding a grain basket, as a young herder drives a line of thin long-horned cattle out of a thorn-branch enclosure toward a river valley','50% 50%');
const MAHDI=ai('mahdist-army-sudan-1884.jpg','a vast crowd of the Mahdi\'s followers in white tunics sewn with colored square patches and white caps stands on sandy ground by the Nile under plain white, yellow and green banners, with riders on camels and horses at the edges and date palms and mud-brick houses across the water, under a hot pale sky','50% 50%');
const CONGRESS=ai('congress-delegates-bombay-1885.jpg','in a whitewashed hall with tall arched windows and wooden shutters, a bareheaded delegate in a long dark buttoned coat and white trousers stands at a plain wooden table reading from a paper, facing rows of Indian delegates on wooden chairs in long dark coats with white trousers or dhotis, most in tall dark hats or small turbans, some bareheaded, some with pale shawls over their shoulders'','50% 45%');
const setTemplate=(phase,add)=>{const s=by(phase);if(s)s.template=Object.assign({},s.template||{},add);return s;};
const withPics=(phase,key,pics)=>{const s=by(phase);if(!s||!s.template||!Array.isArray(s.template[key]))return;s.template[key]=s.template[key].map((x,i)=>pics[i]?Object.assign({},x,{visual:pics[i]}):x);};
const side=(phase,key,v)=>{const s=by(phase);if(s&&s.template&&s.template[key])s.template[key]=Object.assign({},s.template[key],{visual:v});};
setTemplate('question',{visual:KUMASI});
withPics('questions','tiles',[ANDES,SAMORY,PRESS,XHOSA,CONGRESS]);
setTemplate('andes',{visual:ANDES});
setTemplate('india',{visual:MEERUT});
side('conquest','left',SAMORY);
side('conquest','right',KUMASI);
setTemplate('adwa',{visual:ADWA});
withPics('build','panels',[SOKOTO,ZULU,PRESS]);
setTemplate('cherokee',{visual:PRESS});
side('believe','left',XHOSA);
side('believe','right',MAHDI);
setTemplate('rightrule',{visual:CONGRESS});
withPics('retell','rows',[MEERUT,PRESS,XHOSA,CONGRESS]);
setTemplate('close',{visual:KUMASI});
})();
