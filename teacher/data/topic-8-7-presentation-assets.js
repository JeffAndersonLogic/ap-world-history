/* Topic 8.7 data-only visual assignments.
 * Safe to evaluate in Node: no DOM. Read by the teacher surface and by
 * scripts/build-teaching-os-student-decks.js.
 *
 * Every picture here is a real photograph or a real object, served from this
 * site with its credit. Three AI scenes that Jeff may make are written in
 * docs/TOPIC-8-7-IMAGE-PROMPTS.md; no slide waits for them.
 * No burning towers and no bodies, on any slide.
 */
(function(){
'use strict';
const T=window.BEHISTORICAL_TEACHING;
if(!T||!Array.isArray(T.slides))return;
const C='../assets/images/commons/';
const photo=(file,alt,credit,position,more)=>Object.assign({url:C+file,alt,credit,position:position||'50% 50%'},more||{});
const slide=phase=>T.slides.find(x=>x.phase===phase);
const set=(phase,add)=>{const s=slide(phase);if(s)s.template=Object.assign({},s.template||{},add);};
const panel=(phase,i,visual)=>{const s=slide(phase);if(s)s.template.panels[i].visual=visual;};

set('question',{visual:photo('mohandas-k-gandhi-in-south-africa-1906-01de49.jpg','A black-and-white studio portrait of a young Indian man with a dark mustache, in a dark suit, a white collar and a tie','Johannesburg, 1906 · Photographer not recorded · Public domain','50% 20%')});
set('oath',{visual:photo('transvaal-protest-march-1913-b08712.jpg','A faded photograph of a long line of Indian marchers, some in turbans and some in caps and jackets, on a wide dirt street with low buildings. Words written on the picture read: On march through Volksrust','November 1913 · Photographer not recorded · Public domain','12% 50%'),caption:'November 1913. Strikers march through Volksrust.'});
set('trap',{visual:photo('gandhi-and-policeman-1913-d0fd76.jpg','A faded photograph of a uniformed policeman pointing down the road as he faces a man in a dark jacket. A long line of marchers stands behind them','6 November 1913 · Photographer not recorded · Public domain','50% 50%'),caption:'November 1913. A policeman stops Gandhi. Look at the line of people behind him.'});
set('montgomery',{visual:photo('bus-number-2857-rosa-parks-the-henry-ford-611beb.jpg','A green, yellow and white city bus from the 1950s, number 2857, inside a museum hall','Montgomery city bus 2857, The Henry Ford museum · Photo 2015, Alvintrusty · CC BY-SA 4.0','50% 40%')});
panel('notowar',0,photo('martin-luther-king-jr-nywts-f12c16.jpg','A black-and-white portrait of Martin Luther King Jr. in a suit and tie','Photo 1964 · Dick DeMarsico, New York World-Telegram & Sun · Library of Congress','50% 20%'));
panel('notowar',1,photo('embracing-the-base-greenham-common-december-1982-geograph-org-uk-75909-25d291.jpg','Women in winter coats stand in a line along a high wire fence, beside a muddy track','12 December 1982 · ceridwen · CC BY-SA 2.0','50% 40%'));
panel('notowar',2,photo('abolicion-ejercito-museo-nacional-cri-01-2020-4178-120485.jpg','A dark, rough-surfaced sledgehammer leans at an angle on a wooden stand in a museum','Hammer on display, National Museum of Costa Rica · Photo 2020, Mariordo · CC BY-SA 4.0','50% 45%'));
set('santiago',{visual:photo('la-moneda-en-llamas-11-09-1973-cde267.jpg','A black-and-white newspaper photograph of a large stone palace with thick smoke pouring from it','11 September 1973, printed in La Patria, 1974 · CC0','50% 50%'),caption:'La Moneda, Chile\'s presidential palace, after the air force bombed it.'});
set('chuschi',{visual:photo('memorial-el-ojo-que-llora-detalle-3-1a2462.jpg','Rounded stones of different colors stand in a low gray base. Words are written on them by hand. A white rose leans against one that reads Tarata, 30','El Ojo que Llora, Lima · Photo 2017, Lapalabranecesaria · CC BY-SA 4.0','78% 55%'),caption:'A memorial in Lima to the victims of this war. Stones carry the names of people and places.'});
const N=slide('nairobi').template;
N.left.visual=photo('25th-anniversary-memorial-ceremony-for-the-1998-embassy-bombings-in-na-0304f0.jpg','A gray memorial stone with words and a map of Africa cut into it. It gives the date August 7, 1998, and the names of the two cities, Nairobi and Dar es Salaam','Memorial stone, Arlington National Cemetery · US government · Public domain','50% 45%');
N.right.visual=photo('side-of-the-september-11-memorial-showing-names-of-victims-ac00b7.jpg','Names cut into the dark bronze edge of a large square pool','9/11 Memorial, New York · PointsofNoReturn · CC BY-SA 3.0','50% 60%');
set('close',{visual:photo('agrupacion-de-familiares-de-detenidos-desaparecidos-de-chile-de-kena-l-1cc003.jpg','A black-and-white photograph of women standing together in a street. They hold up signs with the faces of missing people and the words Dónde están','Santiago, between 1976 and 1990 · Kena Lorenzini, Museum of Memory and Human Rights · CC BY-SA 3.0','50% 35%')});
})();
