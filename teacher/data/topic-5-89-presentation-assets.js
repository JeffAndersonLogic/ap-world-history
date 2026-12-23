/* Combined lesson 5.89 (Topics 5.8 and 5.9, with 5.10) data-only visual
 * assignments. Safe to evaluate in Node: no DOM. Read by the teacher surface
 * and by scripts/build-teaching-os-student-decks.js.
 *
 * Jeff's five uploads, placed 2026-12-23. All five are AI-generated (their
 * files carry Google content credentials), so each is `ai:true`, sets a scene
 * and proves nothing; what each one invents is in that slide's notes and in
 * docs/presentation-image-ledger.json. None goes in the Evidence Lab.
 * - question: families walking to the mills at dawn (5-9/)
 * - beeton: a middle-class town house, a servant at the area steps (5-9/)
 * - challenges: a crowded street with one shared pump (5-9/)
 * - crime: a Chartist torchlight meeting (5-8/)
 * - ottoman: the opening of the Ottoman parliament (5-8/), with the real
 *   Imperial Fez Factory photograph kept beneath it
 * Wyld's Manchester (1852), which opened this deck until then, stays on the
 * growth slide.
 *
 * Every other picture is one the 5.8, 5.9 and 5.10 builds already stored,
 * looked at and read against its holder's record (see the headers of
 * teacher/data/topic-5-8-presentation-assets.js, topic-5-9-... and
 * topic-5-10-...), placed on the same slide it carried there. The landing
 * still closes on the Kennington Common daguerreotype (1848), a real
 * historical scene, under Jeff's standard of 2026-10-14.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const by=id=>T.slides.find(s=>s.phase===id);
const DAWN={ai:true,url:'../assets/images/topics/5-9/mill-workers-at-dawn-reconstruction.jpg',alt:'A reconstruction: on a frosty morning before sunrise, hundreds of men, women and children in caps and shawls walk away from us down a cobbled street beside a canal, toward tall brick mills with lit windows and smoking chimneys, past a row of small brick houses',position:'50% 60%'};
const TOWNHOUSE={ai:true,url:'../assets/images/topics/5-9/middle-class-townhouse-reconstruction.jpg',alt:'A reconstruction: a tall brick town house on a snowy evening. Through the lit upstairs windows a mother in a wide dress sits with a small girl while an older girl plays the piano; a man in a top hat stands at the front door; at the bottom right a servant in a white cap and apron, carrying a bucket, stands at the steps down to the basement',position:'50% 50%'};
const STREET={ai:true,url:'../assets/images/topics/5-9/crowded-street-shared-pump-reconstruction.jpg',alt:'A reconstruction: a muddy street curves between two long rows of small brick houses with cramped yards and washing lines; about fifteen women and children with buckets wait in line at one water pump, while a steam train crosses a viaduct and factory chimneys smoke behind'};
const TORCHES={ai:true,url:'../assets/images/topics/5-8/chartist-torchlight-meeting-reconstruction.jpg',alt:'A reconstruction: at night on a hillside above a mill town, thousands of working men, women and children hold burning torches, with more torches winding down the hill behind them; a speaker stands on a wooden cart with one arm raised, and a boy in front holds a pole with a red cap on top',position:'50% 50%'};
const PARLIAMENT={ai:true,url:'../assets/images/topics/5-8/ottoman-parliament-opening-reconstruction.jpg',alt:'A reconstruction: inside a vast palace hall with marble columns and a huge crystal chandelier, rows of men in red fezzes, with some in turbans and Arab headdress, face an empty gold throne; a man in uniform stands in front of it while another reads at a gold stand, and guests in dark suits watch from the balconies',position:'35% 50%'};
const WYLD={url:'../assets/images/commons/wyld-william-manchester-from-kersal-moor-with-rustic-figures-and-goats-98dd3c.jpg',alt:'A watercolor of a green hillside with trees, where two women sit and two goats graze, looking across a river valley to a town of church spires and dozens of tall factory chimneys trailing smoke into a hazy golden sky',credit:'William Wyld, Manchester from Kersal Moor, 1852 · Royal Collection · Public domain',ratio:1.561,position:'50% 50%'};
const SNOW={url:'../assets/images/topics/5-9/snow-cholera-map-broad-street-1854.jpg',alt:'A street map of part of Soho, London, with small black bars stacked along the streets, thickest around a pump marked on Broad Street',credit:'John Snow, cholera deaths around Broad Street, 1854 · Wellcome Collection · Public domain',ratio:1.078,position:'50% 50%',fit:'contain'};
const LODGERS={url:'../assets/images/topics/5-9/riis-bayard-street-lodgers-five-cents-a-spot-1890.jpg',alt:'An old flash photograph of a small, cluttered room at night: a man sits on a high bunk, and men and women lie under blankets on the floor and in a lower bunk beside a stove, with pots on shelves and bundles hanging from the wall',credit:'Jacob Riis, lodgers in a Bayard Street tenement, about 1890 · Library of Congress · Public domain',ratio:1.255,position:'50% 50%'};
const SEWING={url:'../assets/images/topics/5-9/riis-sewing-pants-gotham-court-1890.jpg',alt:'An old photograph of an older woman in a headscarf and two girls sitting by a window in a bare room, each sewing a pair of dark trousers on her lap',credit:'Jacob Riis, sewing pants in a Gotham Court flat, about 1890 · Library of Congress · Public domain',ratio:1.263,position:'50% 40%'};
const KENNINGTON={url:'../assets/images/commons/william-edward-kilburn-view-of-the-great-chartist-meeting-on-kenningto-cf2162.jpg',alt:'An early photograph, pale and slightly blurred, of a huge crowd of men in top hats and caps filling an open field, with a small flag on a pole near the middle, a tall factory chimney and long low buildings behind, and a large pale building on the right',credit:'William Edward Kilburn, daguerreotype, 10 April 1848 · Royal Collection · Public domain',ratio:1.405,position:'50% 60%'};
const FEZ={url:'../assets/images/topics/5-8/ottoman-imperial-fez-factory-interior-1880s.jpg',alt:'An old black-and-white photograph of a long factory hall, with leather belts running at angles from wheels on the ceiling down to rows of machines, and finished brimless hats on the workbenches in front',credit:'Abdullah Frères, Imperial Fez Factory, Istanbul, 1880 to 1893 · Library of Congress · Public domain',ratio:1.228,position:'50% 50%'};
const GRANTLI={url:'../assets/images/topics/5-8/grant-and-li-hongzhang-tianjin-1879.jpg',alt:'An old photograph of two men seated on either side of a small table with a vase of flowers: on the left a bearded American in a dark suit, on the right a Chinese official in a round hat and long robes',credit:'Liang Shitai, Ulysses S. Grant and Li Hongzhang, 1879 · Library of Congress · Public domain',ratio:1.266,position:'50% 40%'};
const BASTILLE={url:'../assets/images/topics/5-2/storming-of-the-bastille-thevenin-1790.jpg',alt:'Black-and-white etching of a fight at the gate of a stone fortress: a crowd of men, some in uniform, push forward with muskets and pikes through smoke, a cannon tipped over on the left, wounded men lying on the paving stones, and a man on the right raising a flag on a pole beneath the fortress\'s round tower',credit:'Charles Thévenin, The Storming of the Bastille, July 14, 1789, etching, 1790 · Cleveland Museum of Art · Public domain',ratio:1.384,position:'50% 45%'};
const TRAIN={url:'../assets/images/topics/5-6/kunisada-first-train-leaving-yokohama-1872.jpg',alt:'A Japanese color woodblock print in three sheets: a black steam locomotive pulls a line of red passenger cars along a stone embankment beside a blue bay full of sailing ships, with cherry trees in pink blossom, houses on a cliff and a mountain behind',credit:'Baidō Kunimasa, First Steam Train Leaving Yokohama, woodblock print, about 1872 · Library of Congress · Public domain',ratio:2.042,position:'40% 60%'};
const setTemplate=(phase,add)=>{const s=by(phase);if(s)s.template=Object.assign({},s.template||{},add);return s;};
setTemplate('question',{place:'top',visual:DAWN});
setTemplate('earners',{visual:SEWING});
setTemplate('beeton',{visual:TOWNHOUSE});
setTemplate('growth',{visual:WYLD});
setTemplate('challenges',{visual:STREET});
setTemplate('health',{visual:SNOW});
setTemplate('newyork',{visual:LODGERS});
setTemplate('crime',{visual:TORCHES});
setTemplate('ottoman',{pictures:[{visual:PARLIAMENT,caption:'The parliament opens, 1877'},{visual:FEZ,caption:'The Imperial Fez Factory, 1880s'}]});
setTemplate('qing',{visual:GRANTLI});
setTemplate('nations',{visual:BASTILLE});
setTemplate('nationalism',{visual:TRAIN});
setTemplate('close',{place:'top',visual:KENNINGTON});
})();
