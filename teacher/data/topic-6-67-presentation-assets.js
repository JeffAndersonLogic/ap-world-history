/* Combined lesson 6.67 (Topics 6.6 and 6.7, with 6.8) data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 * Every picture is one the 6.3, 6.6, 6.7 and 6.8 builds already stored, looked at
 * and read against its holder's record (see the headers of
 * teacher/data/topic-6-6-presentation-assets.js, topic-6-7 and topic-6-8).
 * Scenes marked ai:true are AI-generated reconstructions: they set a scene and
 * prove nothing.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const P1={"ai":true,"url":"../assets/images/topics/6-6/genoa-emigrants-1890s.jpg","alt":"A historical reconstruction, AI-generated: Italian emigrant families with sacks, baskets and trunks wait on a stone quay beside a steamship with one funnel and sailing masts in the 1890s, with rowing boats on the water and the city climbing the hillside behind","position":"50% 45%"};
const P2={"ai":true,"url":"../assets/images/topics/6-6/ireland-famine-departure-1847.jpg","alt":"A historical reconstruction, AI-generated: an Irish family in worn wool clothes, the father with a sack on his shoulder and the mother carrying a baby, walks down a muddy lane away from a stone cottage whose thatched roof has fallen in, past potato ridges with blackened stalks, under a grey sky","position":"50% 40%"};
const P3={"ai":true,"url":"../assets/images/topics/6-6/port-louis-depot-1855.jpg","alt":"A historical reconstruction, AI-generated: at an immigration depot in Port Louis, Mauritius, about 1855, newly arrived workers from India in white cotton and saris climb broad grey stone steps toward a low basalt building, where a British clerk and an Indian orderly hold ledgers, with sailing ships in the harbor and a sharp mountain peak behind","position":"50% 45%"};
const P4={"url":"../assets/images/commons/muharram-in-trinidad-and-tobago-photographed-in-1885-90f1ae.jpg","alt":"An old black-and-white photograph of the Muharram procession (Hosay) in Trinidad, late 1800s: three tall, many-storied decorated tomb models stand on wheeled carts in front of a field of sugar cane, surrounded by a large crowd of men, many in turbans.","credit":"Photograph, Trinidad, late 1800s; photographer and date uncertain · Wikimedia Commons","position":"50% 40%"};
const P5={"ai":true,"url":"../assets/images/topics/6-8/district-office-1890.jpg","alt":"A historical reconstruction, AI-generated: in a high whitewashed office in northern India about 1890, under a cloth punkah fan, one British official in a white suit sits at a wooden desk with his sun helmet beside him, while an elderly Indian farmer in a turban and shawl hands him a paper and his son stands behind, Indian clerks in white write at low desks along the wall, and an orderly with a red sash waits by the door","position":"50% 50%"};
const P6={"ai":true,"url":"../assets/images/topics/6-3/adwa-ethiopian-army-1896.jpg","alt":"A historical reconstruction, AI-generated: a vast Ethiopian army in white cotton robes and wrapped headcloths, with slung rifles, cartridge belts and round shields, marches in long columns down rocky slopes among steep flat-topped mountains near Adwa in low morning light, led by riders in lion-mane headdresses, with dust drifting over the valley","position":"50% 50%"};
const P7={"ai":true,"url":"../assets/images/topics/6-3/sokoto-scholars-1820s.jpg","alt":"A historical reconstruction, AI-generated: under a thatched shade roof in a mud-brick compound in Hausaland, five Muslim scholars in white and indigo robes, most in white turbans, sit on woven mats: an old teacher explains, a young student writes on a wooden board, one copies a loose manuscript page and another reads a single leaf, with loose pages in tooled leather satchels, small ink pots, a reed pen and clay water jars, and a low flat-roofed earthen building with small pinnacles across the sandy yard","position":"50% 50%"};
const P8={"ai":true,"url":"../assets/images/topics/6-3/congress-delegates-bombay-1885.jpg","alt":"A historical reconstruction, AI-generated: in a whitewashed hall with tall arched windows and wooden shutters, a bareheaded delegate in a long dark buttoned coat and white trousers stands at a plain wooden table reading from a paper, facing rows of Indian delegates on wooden chairs in long dark coats with white trousers or dhotis, most in tall dark hats or small turbans, some bareheaded, some with pale shawls over their shoulders","position":"50% 45%"};
const P9={"url":"../assets/images/commons/kongokonferenz-e96b3e.jpg","alt":"A wood engraving of the Berlin Conference of 1884: delegates of European powers, the United States and the Ottoman Empire around a table under a large map of Africa","sourceUrl":"https://commons.wikimedia.org/wiki/File:Kongokonferenz.jpg","credit":"After Adalbert von Roessler, Über Land und Meer, 1884-85 · public domain","position":"50% 40%"};
// set(phase, path inside the slide's template, picture)
const set=(phase,path,visual)=>{
  const slide=T.slides.find(s=>s.phase===phase);if(!slide)return;
  const keys=path.split('.');const last=keys.pop();
  let at=slide.template=slide.template||{};
  for(const k of keys){at=at[k];if(!at)return;}
  at[last]=visual;
};
set('question','visual',P1);
set('ireland','visual',P2);
set('connect','visual',P3);
set('hosay','visual',P4);
set('rulers','visual',P5);
set('pushback','panels.0.visual',P6);
set('pushback','panels.1.visual',P7);
set('pushback','panels.2.visual',P8);
set('close','visual',P9);
})();
