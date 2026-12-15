/* Topic 6.7 data-only visual assignments. Safe to evaluate in Node: no DOM.
 * Read by the teacher surface and by scripts/build-teaching-os-student-decks.js.
 *
 * Five AI reconstructions (Jeff asked for five or six on 2026-12-15),
 * generated in Canva from the prompts in docs/TOPIC-6-7-IMAGE-PROMPTS.md and
 * checked there against each prompt's "check before use" list, and one real
 * photograph: the Hosay slide shows the Muharram procession in Trinidad,
 * dated 1885 by its online copy, month uncertain (mirrored in assets/images/commons/, credit in
 * its manifest), because a real object outranks an AI scene. Each AI picture
 * is a different place and light, and each is used once. Each carries
 * `ai: true`, so the renderer labels it exactly "Historical Reconstruction -
 * AI Generated". They are scenes, never evidence, and never appear in the
 * Evidence Lab, which keeps the real documents. No picture shows violence:
 * the Hosay photograph is the procession of 1885, not the shooting of 1884.
 * AI files are in assets/images/topics/6-7/.
 *
 * Caption limits from the check results: the Singapore and Chinatown
 * buildings are drawn in the style of the place, not copied from a named
 * building, and every signboard is blank, so nothing claims to read one.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const by=id=>T.slides.find(s=>s.phase===id);
const A='../assets/images/topics/6-7/';
const ai=(file,alt,position)=>({ai:true,url:A+file,alt:'A historical reconstruction, AI-generated: '+alt,position:position||'50% 50%'});
const SINGAPORE=ai('singapore-river-1890.jpg','Chinese porters in loose cotton trousers and straw hats carry sacks on their shoulders from wooden cargo lighters up the stone bank of the Singapore River about 1890, past a row of two-storey shophouses and warehouses with tiled roofs, in the warm light of morning','50% 45%');
const SICILY=ai('sicily-letter-1900.jpg','in a stone hill town in Sicily about 1900, a woman in a dark skirt and headscarf stands in a doorway reading a letter, with a small child beside her, an older woman in black stands in the doorway behind them, a donkey loaded with baskets waits by a stone wall, and dry hills and olive trees stretch behind; no young men are in sight','50% 45%');
const CHINATOWN=ai('chinatown-1885.jpg','a foggy morning on a street in San Francisco\'s Chinatown about 1885: shops under wooden awnings with dried fish and vegetables, paper lanterns and blank signboards, men in dark jackets with long queues, two small boys by a doorway, and a man carrying two baskets on a shoulder pole','50% 45%');
const HOSAY={url:'../assets/images/commons/muharram-in-trinidad-and-tobago-photographed-in-1885-90f1ae.jpg',alt:'An old black-and-white photograph of the Muharram procession (Hosay) in Trinidad, late 1800s: three tall, many-storied decorated tomb models stand on wheeled carts in front of a field of sugar cane, surrounded by a large crowd of men, many in turbans.',credit:'Photograph, Trinidad, late 1800s; photographer and date uncertain · Wikimedia Commons',position:'50% 40%'};
const WHARF=ai('dictation-test-wharf-1902.jpg','on a timber wharf in Western Australia about 1902, a customs officer in a dark uniform reads aloud from a paper while an arriving passenger in a turban sits at a small table, pen over a blank sheet; other arrivals wait in line with their trunks, watched by a second officer, beside a steamship and bales of cargo','50% 45%');
const TAISHAN=ai('taishan-village-1890s.jpg','a village in Taishan, Guangdong, in the 1890s: a young woman in a dark indigo tunic carries two wooden buckets on a bamboo shoulder pole along a path between flooded rice paddies, past a banyan tree and one-storey grey village houses with dark tile roofs, a water buffalo in a far field and hills in morning mist','50% 50%');
const setTemplate=(phase,add)=>{const s=by(phase);if(s)s.template=Object.assign({},s.template||{},add);return s;};
setTemplate('question',{visual:SINGAPORE});
setTemplate('sicily',{visual:SICILY});
setTemplate('chinatown',{visual:CHINATOWN});
setTemplate('hosay',{visual:HOSAY});
setTemplate('dictation',{visual:WHARF});
setTemplate('close',{visual:TAISHAN});
})();
