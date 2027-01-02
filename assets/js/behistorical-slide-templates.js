/* BeHistorical slide templates: the one implementation.
 *
 * Every Teaching OS renderer (the six teacher pages and the student
 * presentation renderer) hands a slide to this module before its own switch:
 *
 *   if(window.BHSlideTemplates&&window.BHSlideTemplates.has(s.kind))return window.BHSlideTemplates.render(s);
 *
 * so a template written once works on the teacher screen, the projector and
 * the generated student deck alike. scripts/test/slide-templates.test.js fails
 * the push if a renderer loses that line or a deck stops loading this file.
 *
 * A template slide is ordinary slide data. `kind` names the template,
 * `eyebrow`, `title`, `subtitle` and `footer` work as they do everywhere else,
 * and everything the template needs beyond those lives in one `template`
 * object. The catalog, with a real example of every kind, is
 * teacher/slide-templates.html, built from teacher/data/slide-template-examples.js.
 *
 * Images: a visual is { url, alt, ai, credit, position, cropBottom, fit }.
 * fit:'contain' shows the whole picture, letterboxed, instead of filling the frame.
 * `ai: true` prints the house label, "Historical Reconstruction - AI
 * Generated", small, and nothing else, so no template can show an
 * AI-generated picture unlabeled or labeled some other way. `cropBottom`
 * (0 to 0.3) hides a strip along the bottom edge, for source files that have a
 * label printed into the picture.
 *
 * Text: `**bold**` is the one markup allowed in authored strings, and
 * `[[phrase]]` marks an error in a Fix the Error passage. The note-taking
 * templates (round 21) add `==phrase==`, highlighted for students to write
 * down, and `___`, a blank to fill in. Everything else is escaped.
 *
 * Every size below is written in design pixels on a 1280x720 board, as `64u`,
 * and becomes calc(64*var(--u)), where --u is 1/1280 of the board width. The
 * board keeps 16:9 inside whatever box the host renderer gives it, including
 * a full-window projector stage that is not 16:9.
 */
(function(){
'use strict';

const LABEL='Historical Reconstruction - AI Generated';

const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rich=v=>esc(v).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\[\[(.+?)\]\]/g,'<span class="bht-err">$1</span>');
const arr=v=>Array.isArray(v)?v:[];
const num=(v,d)=>{const n=Number(v);return Number.isFinite(n)?n:d;};

/* ── shared pieces ─────────────────────────────────────────────────────── */

function board(kind,theme,inner){
  return `<section class="slide bht-slide" data-template="${esc(kind)}"><div class="bht ${theme==='paper'?'paper':'dark'} bht-${esc(kind)}"><div class="bht-in">${inner}</div></div></section>`;
}
function themeOf(t,def){return t&&(t.theme==='paper'||t.theme==='dark')?t.theme:def;}
function eyebrow(s){return s.eyebrow?`<div class="bht-eb">${esc(s.eyebrow)}</div>`:'';}
function title(s,cls){return s.title?`<h2 class="bht-h ${cls||''}">${rich(s.title)}</h2>`:'';}
function sub(s){return s.subtitle?`<p class="bht-sub">${rich(s.subtitle)}</p>`:'';}
function foot(text){return text?`<div class="bht-foot"><i></i><p>${rich(text)}</p></div>`:'';}
function head(s){return eyebrow(s)+title(s)+sub(s);}

/* A visual may name its own corner (tl, tr, bl, br) when the default would
   cover something printed on the picture, such as a map's own title. A corner
   the template chooses still wins. */
function tag(v,pos){
  if(!v)return '';
  const where=pos||(/^(tl|tr|bl|br)$/.test(v.tagPos)?v.tagPos:'tr');
  if(v.ai)return `<span class="bht-tag bht-ai ${where}">${LABEL}</span>`;
  if(v.credit)return `<span class="bht-tag bht-src ${where}">${esc(v.credit)}</span>`;
  return '';
}
/* A picture that fills its box. Always absolutely positioned inside a
   position:relative, overflow:hidden box the caller provides. */
function pic(v,opts){
  const o=opts||{};
  if(!v||!v.url)return `<div class="bht-ph"><span>${esc(o.placeholder||'Add an image')}</span></div>`;
  const crop=Math.max(0,Math.min(.3,num(v.cropBottom,0)));
  const pos=esc(v.position||o.position||'50% 50%');
  // A visual may ask to be shown whole (a map, a document) in any frame.
  const fit=o.fit==='contain'||v.fit==='contain'?'contain':'cover';
  const h=crop?` height:${(100/(1-crop)).toFixed(2)}%;`:'';
  const p=crop?pos.replace(/\S+$/,'0%'):pos;
  // A picture that fails to load (a file not yet uploaded, a dead link) hides
  // itself, leaving the frame's dark ground, instead of showing a broken-image
  // icon and its alt text to the room (2026-12-06). Its credit or AI label
  // stays: the browser suite requires every AI label to be visible.
  return `<img class="bht-img" src="${esc(v.url)}" alt="${esc(v.alt||'')}" loading="eager" onerror="this.style.visibility='hidden'" style="object-fit:${fit}; object-position:${p};${h}">`;
}
function frame(v,cls,opts){
  const o=opts||{};
  return `<div class="bht-frame ${cls||''}">${pic(v,o)}${o.noTag?'':tag(v,o.tagPos)}</div>`;
}
function dots(n,filled){
  const count=Math.max(1,Math.min(40,num(n,1)));
  let out='';
  for(let i=0;i<count;i++)out+=`<i class="${filled?'on':''}"></i>`;
  return `<div class="bht-dots ${count===1?'one':''}">${out}</div>`;
}
function pad(inner,cls){return `<div class="bht-pad ${cls||''}">${inner}</div>`;}
function grow(inner,cls){return `<div class="bht-grow ${cls||''}">${inner}</div>`;}

/* ── relationships ─────────────────────────────────────────────────────── */

function equation(s){
  const t=s.template||{},terms=arr(t.terms),n=terms.length;
  // The terms share one line, so their size comes from how much they say:
  // Cinzel caps run about .8em a letter, and the operators and gaps take the rest.
  const chars=terms.reduce((a,x)=>a+String(x.word||'').length,0)||1;
  const size=Math.max(30,Math.min(56,Math.floor((1128-Math.max(0,n-1)*96)/(chars*.8))));
  const cols=[];let cells='';
  terms.forEach((x,i)=>{
    cols.push('auto');
    cells+=`<div class="bht-eq-term" style="grid-column:${2*i+1};grid-row:1;font-size:calc(${size}*var(--u))"><b>${esc(x.word)}</b><span>${esc(x.note)}</span></div>`;
    if(i<n-1){cols.push('auto');cells+=`<div class="bht-eq-op" style="grid-column:${2*i+2};grid-row:1">+</div>`;}
  });
  arr(t.groups).forEach((g,k)=>{
    const a=Math.max(0,num(g.from,0)),b=Math.min(n-1,num(g.to,a));
    cells+=`<div class="bht-eq-brace ${k%2?'alt':''}" style="grid-column:${2*a+1} / ${2*b+2};grid-row:2"><i></i><span>${esc(g.label)}</span></div>`;
  });
  const r=t.result||{};
  const res=`<div class="bht-eq-res"><em>=</em><b>${esc(r.word)}</b><span>${esc(r.note)}</span></div>`;
  return board('equation',themeOf(t,'dark'),pad(head(s)+grow(`<div class="bht-eq" style="grid-template-columns:${cols.join(' ')||'auto'}">${cells}</div>${res}`)+foot(s.footer)));
}

function equationStack(s){
  const t=s.template||{},terms=arr(t.terms),r=t.result||{};
  const rows=terms.map((x,i)=>`<div class="bht-stk-row"><div class="op">${i?'+':''}</div><div class="w">${esc(x.word)}</div><div class="n">${esc(x.note)}</div></div>`).join('');
  return board('equation-stack',themeOf(t,'paper'),pad(head(s)+grow(`<div class="bht-stk">${rows}<div class="bht-stk-line"></div><div class="bht-stk-row res"><div class="op">=</div><div class="w">${esc(r.word)}</div><div class="n">${esc(r.note)}</div></div></div>`)+foot(s.footer)));
}

function equationRemove(s){
  const t=s.template||{},terms=arr(t.terms);
  const cells=terms.map(x=>`<div class="bht-rm"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20"></circle><line x1="14" y1="14" x2="30" y2="30"></line><line x1="30" y1="14" x2="14" y2="30"></line></svg><b>${esc(x.word)}</b><p>${rich(x.without)}</p></div>`).join('');
  return board('equation-remove',themeOf(t,'dark'),pad(head(s)+grow(`<div class="bht-rm-row" style="grid-template-columns:repeat(${Math.max(1,terms.length)},minmax(0,1fr))">${cells}</div>`)+foot(s.footer)));
}

function exchange(s){
  const t=s.template||{},places=arr(t.places).slice(0,4),flows=arr(t.flows).slice(0,2);
  const tones=['steel','mid','bronze','mid'];
  const bands=places.map((p,i)=>`<div class="bht-band ${esc(p.tone||tones[i])}"><div class="tg">${esc(p.tag)}</div><div class="tx"><b>${esc(p.name)}</b><span>${rich(p.text)}</span></div></div>`).join('');
  const arrows=flows.map((f,i)=>{
    const up=f.dir!=='down';
    const hd='<i class="hd"></i>',sh=`<i class="sh ${i?'dash':''}"></i>`,lb=`<span>${esc(f.label)}</span>`;
    return `<div class="bht-varrow ${up?'up':'down'} ${i?'second':''}">${up?hd+sh+lb:lb+sh+hd}</div>`;
  }).join('');
  const left=`<div class="bht-col">${head(s)}${t.lede?`<p class="bht-lede">${rich(t.lede)}</p>`:''}<div class="bht-fill"></div>${foot(s.footer)}</div>`;
  return board('exchange',themeOf(t,'paper'),pad(`<div class="bht-ex">${left}<div class="bht-ex-map"><div class="bht-bands">${bands}</div><div class="bht-arrows">${arrows}</div></div></div>`,'row'));
}

function exchangeFlow(s){
  const t=s.template||{},pl=arr(t.places),fl=arr(t.flows);
  const place=(p,al)=>`<div class="bht-fl-place ${al}"><b>${esc(p&&p.name)}</b><span>${esc(p&&p.note)}</span></div>`;
  const f0=fl[0]||{},f1=fl[1]||{};
  const a0=f0.dir==='left'?'M540 70 Q280 0 20 70':'M20 70 Q280 0 540 70';
  const a1=f1.dir==='right'?'M20 140 Q280 210 540 140':'M540 140 Q280 210 20 140';
  const svg=`<svg class="bht-fl-svg" viewBox="0 0 560 210" aria-hidden="true"><defs><marker id="bhtA" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="m1"></path></marker><marker id="bhtB" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="m2"></path></marker></defs>${fl[0]?`<path d="${a0}" class="a1" marker-end="url(#bhtA)"></path><text x="280" y="22" class="t1">${esc(f0.label)}</text>`:''}${fl[1]?`<path d="${a1}" class="a2" marker-end="url(#bhtB)"></path><text x="280" y="202" class="t2">${esc(f1.label)}</text>`:''}</svg>`;
  return board('exchange-flow',themeOf(t,'dark'),pad(head(s)+grow(`<div class="bht-fl">${place(pl[0],'l')}${svg}${place(pl[1],'r')}</div>`)+foot(s.footer)));
}

function exchangeHub(s){
  const t=s.template||{},spokes=arr(t.spokes).slice(0,6),W=1128,H=480,cx=W/2,cy=H/2;
  let lines='',labels='';
  spokes.forEach((p,i)=>{
    const ang=num(p.angle,-150+i*(300/Math.max(1,spokes.length-1)));
    const a=ang*Math.PI/180,x0=cx+300*Math.cos(a),y0=cy+300*Math.sin(a)*.75,x1=cx+110*Math.cos(a),y1=cy+110*Math.sin(a)*.75;
    lines+=`<line x1="${x0.toFixed(0)}" y1="${y0.toFixed(0)}" x2="${x1.toFixed(0)}" y2="${y1.toFixed(0)}" marker-end="url(#bhtH)"></line>`;
    const left=x0<cx;
    labels+=`<div class="bht-hub-lab ${left?'l':'r'}" style="${left?`right:${((W-x0+14)/W*100).toFixed(2)}%`:`left:${((x0+14)/W*100).toFixed(2)}%`};top:${((y0-26)/H*100).toFixed(2)}%"><b>${esc(p.name)}</b><span>${esc(p.note)}</span></div>`;
  });
  const c=t.center||{};
  const svg=`<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><marker id="bhtH" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z"></path></marker></defs>${lines}<circle cx="${cx}" cy="${cy}" r="96"></circle></svg>`;
  return board('exchange-hub',themeOf(t,'paper'),pad(head(s)+grow(`<div class="bht-hub">${svg}<div class="bht-hub-c">${esc(c.name)}</div>${labels}</div>`)+foot(s.footer)));
}

function splitContrast(s){
  const t=s.template||{},L=t.left||{},R=t.right||{};
  const items=arr(R.items).map(x=>`<div class="k">${esc(x.label)}</div><div class="v">${rich(x.text)}</div>`).join('');
  const ltext=arr(L.text).map(p=>`<p>${rich(p)}</p>`).join('');
  return board('split-contrast','paper',`<div class="bht-sc"><div class="bht-sc-l"><div class="bht-eb">${esc(L.tag)}</div><h2 class="bht-h">${rich(L.title)}</h2><div class="bht-sc-track">${dots(L.count||1,true)}</div><div class="bht-sc-text">${ltext}</div></div><div class="bht-sc-r"><div class="bht-eb">${esc(R.tag)}</div><h2 class="bht-h">${rich(R.title)}</h2>${dots(R.count||27,false)}<div class="bht-kv">${items}</div><div class="bht-fill"></div>${foot(s.footer)}</div></div>`);
}

function splitMirror(s){
  const t=s.template||{},L=t.left||{},R=t.right||{};
  const rows=arr(t.rows).map(r=>`<div class="bht-mr-row"><div class="l">${rich(r.left)}</div><div class="m">${esc(r.label)}</div><div class="r">${rich(r.right)}</div></div>`).join('');
  return board('split-mirror',themeOf(t,'paper'),pad(head(s)+grow(`<div class="bht-mr"><div class="bht-mr-head"><div class="l">${esc(L.name)}</div><div></div><div class="r">${esc(R.name)}</div></div>${rows}</div>`)+foot(s.footer)));
}

function splitMatrix(s){
  const t=s.template||{},cols=arr(t.columns).slice(0,4),n=Math.max(1,cols.length);
  const heads=cols.map(c=>`<div class="c">${esc(c.name)}</div>`).join('');
  const rows=arr(t.rows).map(r=>`<div class="bht-mx-row"><div class="m">${esc(r.label)}</div>${cols.map((_,i)=>`<div class="c">${rich(arr(r.cells)[i])}</div>`).join('')}</div>`).join('');
  const span=t.result?`<div class="bht-mx-row bht-mx-span"><div class="m">${esc(t.result.label)}</div><div class="c">${rich(t.result.text)}</div></div>`:'';
  return board('split-matrix',themeOf(t,'paper'),pad(head(s)+grow(`<div class="bht-mx" style="--n:${n}"><div class="bht-mx-head"><div></div>${heads}</div>${rows}${span}</div>`)+foot(s.footer)));
}

function splitDiagonal(s){
  const t=s.template||{},B=t.before||{},A=t.after||{};
  return board('split-diagonal','paper',`<svg class="bht-dg-cut" viewBox="0 0 1280 720" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,0 780,0 500,720 0,720"></polygon></svg><div class="bht-dg-b"><div class="bht-eb">${esc(B.tag||'Before')}</div><h2 class="bht-h">${rich(B.title)}</h2><p>${rich(B.text)}</p></div><div class="bht-dg-date"><span>${esc(t.date)}</span></div><div class="bht-dg-a"><div class="bht-eb">${esc(A.tag||'After')}</div><h2 class="bht-h">${rich(A.title)}</h2><p>${rich(A.text)}</p></div>`);
}

function compounding(s){
  const t=s.template||{},st=arr(t.steps),n=Math.max(1,st.length);
  const rows=st.map((x,i)=>{const pct=n===1?100:Math.round(30+70*i/(n-1));return `<div class="bht-cp-row"><div class="lab"><b>${esc(x.label)}</b><span>${rich(x.text)}</span></div><div class="bht-cp-bar" style="width:${pct}%"><i></i><em></em></div></div>`;}).join('');
  return board('compounding',themeOf(t,'paper'),pad(head(s)+grow(`<div class="bht-cp">${rows}</div>`)+foot(s.footer)));
}

function compoundingSnowball(s){
  const t=s.template||{},st=arr(t.steps),n=Math.max(1,st.length);
  const out=st.map((x,i)=>{const d=Math.round(70+102*(n===1?1:i/(n-1)));const twist=x.twist||(t.twistLast&&i===n-1);return `<div class="bht-sb-step"><i class="${twist?'tw':''}" style="width:calc(${d}*var(--u));height:calc(${d}*var(--u));opacity:${twist?1:(.35+.55*(n===1?1:i/(n-1))).toFixed(2)}"></i><b>${esc(x.label)}</b><span>${rich(x.text)}</span></div>${i<n-1?'<div class="bht-sb-ar">&#8594;</div>':''}`;}).join('');
  return board('compounding-snowball',themeOf(t,'dark'),pad(head(s)+grow(`<div class="bht-sb">${out}</div>`)+foot(s.footer)));
}

function compoundingStairs(s){
  const t=s.template||{},st=arr(t.steps),n=Math.max(1,st.length);
  const cols=st.map((x,i)=>`<div class="bht-st-col"><b>${esc(x.label)}</b><span>${rich(x.text)}</span><i style="height:calc(${Math.round(90+285*(n===1?1:i/(n-1)))}*var(--u));opacity:${(.45+.55*(n===1?1:i/(n-1))).toFixed(2)}"></i></div>`).join('');
  return board('compounding-stairs',themeOf(t,'paper'),pad(head(s)+grow(`<div class="bht-st" style="grid-template-columns:repeat(${n},minmax(0,1fr))">${cols}</div>`)+foot(s.footer)));
}

/* A wide picture can ask for a wider box: `imageWidth` is its share of the
   board's width (default .39, at most .62), and `ratio`, the picture's own
   width over height after any cropBottom, sizes the box to the picture so
   nothing is cropped away. Pins stay fractions of the box. The lines stretch
   with the box (it is rarely 1128 by 560 once a title and footer take their
   room) and the rings are drawn in HTML, so both stay on the picture.
   With a `ratio` the box is sized in container units against the area it
   really gets, not the 1128 by 560 design box: that area is usually much
   wider than 2:1, and a box drawn as a share of it came out the wrong shape,
   so `cover` cut the top and bottom off the picture (Topic 4.1's three ships,
   2026-10-30). The pins follow the box, and the leader from each pin is an
   HTML line turned with atan2(), because an SVG coordinate cannot follow a
   box whose shape is only known at layout. */
function annotated(s){
  const t=s.template||{},pins=arr(t.pins).slice(0,5),n=Math.max(1,pins.length);
  const wide=t.imageWidth!=null||t.ratio!=null,fit=t.ratio!=null;
  const IW=wide?Math.round(1128*Math.max(.2,Math.min(.62,num(t.imageWidth,.39)))):440;
  const R=Math.max(.2,num(t.ratio,1));
  const IH=fit?Math.min(520,IW/R):520;
  const IT=10+(520-IH)/2,rowH=520/n,X1=IW+80,X2=IW+120;
  const cq=(v,d,ax)=>`${(v/d*100).toFixed(2)}cq${ax}`;
  let svg='',dots='',labels='';
  const lab=wide?`left:${((X2+15)/1128*100).toFixed(2)}%;width:${(96-(X2+15)/1128*100).toFixed(2)}%;`:'';
  pins.forEach((p,i)=>{
    const px=num(p.x,.5)*IW,py=IT+num(p.y,.5)*IH,ly=10+rowH*i+rowH/2;
    if(fit){
      const x=`calc(${num(p.x,.5)} * var(--aw))`,y=`calc(var(--at) + ${num(p.y,.5)} * var(--ah))`;
      dots+=`<i class="bht-an-ld" style="left:${x};top:${y};--dx:calc(${cq(X1,1128,'w')} - ${x});--dy:calc(${cq(ly,560,'h')} - ${y})"></i><i class="bht-an-pin" style="left:${x};top:${y}"></i>`;
    }else{
      svg+=`<line x1="${px.toFixed(0)}" y1="${py.toFixed(0)}" x2="${X1}" y2="${ly.toFixed(0)}"></line>`;
      dots+=`<i class="bht-an-pin" style="left:${(px/1128*100).toFixed(2)}%;top:${(py/560*100).toFixed(2)}%"></i>`;
    }
    svg+=`<line x1="${X1}" y1="${ly.toFixed(0)}" x2="${X2}" y2="${ly.toFixed(0)}"></line>`;
    labels+=`<div class="bht-an-lab" style="${lab}top:${((ly-20)/560*100).toFixed(2)}%"><b>${esc(p.label)}</b><span>${rich(p.text)}</span></div>`;
  });
  const box=fit?' style="top:var(--at);width:var(--aw);height:var(--ah)"':wide?` style="top:${(IT/560*100).toFixed(2)}%;width:${(IW/1128*100).toFixed(2)}%;height:${(IH/560*100).toFixed(2)}%"`:'';
  const area=fit?` fit" style="--aw:min(${cq(IW,1128,'w')}, ${(520/560*100*R).toFixed(2)}cqh);--ah:calc(var(--aw) / ${R});--at:calc((100cqh - var(--ah)) / 2)`:'';
  const img=frame(t.visual,'bht-an-img',{placeholder:t.placeholder||'Add the real object this slide annotates'}).replace('<div class="bht-frame bht-an-img">',`<div class="bht-frame bht-an-img"${box}>`);
  return board('annotated',themeOf(t,'dark'),pad(head(s)+`<div class="bht-an${area}">${img}<svg class="bht-an-svg" viewBox="0 0 1128 560" preserveAspectRatio="none" aria-hidden="true">${svg}</svg>${dots}${labels}</div>`+foot(s.footer)));
}

/* ── time ──────────────────────────────────────────────────────────────── */

function axis(t,events){
  const years=events.length?events:[0];
  const r=arr(t.range);
  const y0=num(r[0],Math.min(...years)),y1=num(r[1],Math.max(...years));
  return {y0,y1:y1===y0?y0+1:y1};
}
function ticks(y0,y1,step,xp,top,bottom,cls,avoid){
  // A tick number printed beside an event's own year (1325 under 1324) reads
  // as a second date, so ticks that land next to an event keep the line and
  // drop the number.
  const near=x=>(avoid||[]).some(a=>Math.abs(a-x)<34);
  let out='';const st=Math.max(1,num(step,0)||Math.pow(10,Math.floor(Math.log10(Math.max(1,y1-y0))))/2||1);
  for(let y=Math.ceil(y0/st)*st;y<=y1;y+=st)out+=`<line x1="${xp(y).toFixed(0)}" y1="${top}" x2="${xp(y).toFixed(0)}" y2="${bottom}" class="${cls||'tk'}"></line>${near(xp(y))?'':`<text x="${xp(y).toFixed(0)}" y="${bottom+26}" class="ty">${y}</text>`}`;
  return out;
}

function timeline(s){
  const t=s.template||{},ev=arr(t.events).slice(0,6),ax=axis(t,ev.map(e=>num(e.year,0)));
  const X0=40,X1=1088,W=1128,LW=200,GAP=14,xp=y=>X0+(y-ax.y0)/(ax.y1-ax.y0)*(X1-X0);
  let svg=`<line x1="${X0}" y1="150" x2="${X1}" y2="150" class="axis"></line>`+ticks(ax.y0,ax.y1,t.tick,xp,144,156,'tk',ev.map(e=>xp(num(e.year,ax.y0))));
  // Each label goes above or below the line, whichever side has room for it
  // next to the label before it, so events that crowd together in time (the
  // point of a to-scale timeline) do not print on top of each other.
  const right={up:-Infinity,down:-Infinity};let labels='';
  ev.map(e=>({e,x:xp(num(e.year,ax.y0))})).sort((p,q)=>p.x-q.x).forEach(({e,x},i)=>{
    const want=Math.max(0,Math.min(x-20,W-LW));
    const fits=side=>want>=right[side]+GAP;
    const pref=i%2?'down':'up',other=pref==='up'?'down':'up';
    const side=fits(pref)?pref:fits(other)?other:(right.up<=right.down?'up':'down');
    const left=Math.min(W-LW,Math.max(want,right[side]+GAP));
    right[side]=left+LW;
    const up=side==='up',anchor=Math.min(Math.max(x,left+8),left+LW-8);
    svg+=`<polyline points="${x.toFixed(0)},${up?140:160} ${x.toFixed(0)},${up?128:172} ${anchor.toFixed(0)},${up?118:196}" class="st"></polyline><circle cx="${x.toFixed(0)}" cy="150" r="10" class="pt"></circle>`;
    const alignRight=left+LW>=W-4&&x>left+LW/2;
    labels+=`<div class="bht-tl-lab ${up?'up':'down'} ${alignRight?'r':''}" style="left:${(left/W*100).toFixed(2)}%"><b>${esc(e.label||e.year)}</b><span>${rich(e.text)}</span></div>`;
  });
  return board('timeline',themeOf(t,'paper'),pad(head(s)+grow(`<div class="bht-tl"><svg viewBox="0 0 1128 330" aria-hidden="true">${svg}</svg><div class="bht-tl-labs">${labels}</div></div>`)+foot(s.footer)));
}

/* The last bar ends above the grid's foot (330 units), so it never covers the
   year labels under it. At 300 it hid two of Topic 7.4's. */
function timelineSpans(s){
  const t=s.template||{},sp=arr(t.spans).slice(0,5),ax=axis(t,sp.flatMap(x=>[num(x.start,0),num(x.end,0)]));
  const X0=200,X1=1128,xp=y=>X0+(y-ax.y0)/(ax.y1-ax.y0)*(X1-X0),gap=Math.min(105,270/Math.max(1,sp.length-1||1));
  let svg=ticks(ax.y0,ax.y1,t.tick,xp,0,330,'grid'),labels='';
  const tones=['bronze','ox','steel','rust','iron'];
  sp.forEach((x,i)=>{
    const yy=20+i*gap,a=xp(num(x.start,ax.y0)),b=xp(num(x.end,ax.y0));
    const lab=x.range||`${num(x.start,'')} to ${num(x.end,'')}`;
    const inside=b>1128-130;
    svg+=`<rect x="${a.toFixed(0)}" y="${yy}" width="${Math.max(6,b-a).toFixed(0)}" height="34" rx="17" class="${tones[i%5]}"></rect><text x="${inside?(b-14).toFixed(0):(b+12).toFixed(0)}" y="${yy+23}" class="rl ${inside?'in':''}">${esc(lab)}</text>`;
    labels+=`<div class="bht-sp-lab" style="top:${((yy-8)/370*100).toFixed(2)}%"><b>${esc(x.name)}</b><span>${esc(x.note)}</span></div>`;
  });
  return board('timeline-spans',themeOf(t,'paper'),pad(head(s)+grow(`<div class="bht-sp"><svg viewBox="0 0 1128 370" aria-hidden="true">${svg}</svg>${labels}</div>`)+foot(s.footer)));
}

/* An event's label is pinned by its bottom edge, 12 units above its lane, so a
   long one grows upward and never runs into the line (lesson 5.89's "American
   Federation of Labor" did). The minimum height, 66 of 440 units, starts one-
   and two-line labels level with each other. */
function timelineLanes(s){
  const t=s.template||{},lanes=arr(t.lanes).slice(0,3),all=lanes.flatMap(l=>arr(l.events).map(e=>num(e.year,0))),ax=axis(t,all);
  const X0=210,X1=1128,xp=y=>X0+(y-ax.y0)/(ax.y1-ax.y0)*(X1-X0),n=Math.max(1,lanes.length),laneY=i=>Math.round(120+i*Math.min(180,280/Math.max(1,n-1)));
  let svg=ticks(ax.y0,ax.y1,t.tick,xp,20,400,'grid'),labels='';
  lanes.forEach((l,i)=>{
    const ly=n===1?220:laneY(i),cls=i%2?'b':'a';
    svg+=`<line x1="${X0}" y1="${ly}" x2="${X1}" y2="${ly}" class="lane ${cls}"></line>`;
    labels+=`<div class="bht-ln-name" style="top:${((ly-16)/440*100).toFixed(2)}%">${esc(l.name)}</div>`;
    arr(l.events).slice(0,5).forEach(e=>{
      const x=xp(num(e.year,ax.y0));
      svg+=`<circle cx="${x.toFixed(0)}" cy="${ly}" r="9" class="pt ${cls}"></circle>`;
      labels+=`<div class="bht-ln-ev ${cls}" style="left:${((x-64)/1128*100).toFixed(2)}%;bottom:${((440-ly+12)/440*100).toFixed(2)}%"><b>${esc(e.label||e.year)}</b><span>${esc(e.text)}</span></div>`;
    });
  });
  return board('timeline-lanes',themeOf(t,'dark'),pad(head(s)+grow(`<div class="bht-ln"><svg viewBox="0 0 1128 440" aria-hidden="true">${svg}</svg>${labels}</div>`)+foot(s.footer)));
}

/* ── voice and judgment ────────────────────────────────────────────────── */

function sourceQuote(s){
  const t=s.template||{},a=t.attribution||{};
  const who=[esc(a.author),a.work?`<i>${esc(a.work)}</i>`:'',esc(a.year)].filter(Boolean).join(', ');
  const side=t.visual||t.notice?`<div class="bht-sq-side">${t.visual?frame(t.visual,'bht-sq-img',{fit:'contain'}):''}${t.notice?`<div class="bht-eb">Notice</div><p>${rich(t.notice)}</p>`:''}</div>`:'';
  return board('source-quote',themeOf(t,'paper'),pad(`<div class="bht-sq ${side?'':'solo'}"><div class="bht-col">${eyebrow(s)}<div class="bht-sq-mark">&#8220;</div><p class="bht-sq-q">${rich(t.quote)}</p><div class="bht-sq-who">${who}</div><div class="bht-fill"></div>${foot(s.footer)}</div>${side}</div>`,'row'));
}

function sharpen(s){
  const t=s.template||{};
  return board('sharpen',themeOf(t,'paper'),pad(eyebrow(s)+grow(`<div class="bht-sh"><div class="bht-sh-k weak">${esc(t.weakLabel||'Too small')}</div><div class="bht-sh-weak"><span>${rich(t.weak)}</span><i></i></div><div class="bht-sh-k">${esc(t.strongLabel||'AP-sized')}</div><p class="bht-sh-strong">${rich(t.strong)}</p></div>`)+foot(s.footer)));
}

/* ── BeReady: one frame, a different move each day ─────────────────────── */

function beready(kind,mode,middle,s,t,defTheme){
  const theme=themeOf(t,defTheme);
  /* No minute count on a projected slide (Jeff, 2026-12-15): the four-minute
     chip that stood here is gone; BeReady's time lives in the run of show. */
  const notes=t.noNotes===false?'':'No notes';
  const pills=notes?`<div class="bht-pills"><span>${notes}</span></div>`:'';
  const eb=s.eyebrow||`BeReady · ${mode}`;
  const turn=t.turn?`<div class="bht-turn"><div>${esc(t.turnLabel||'The turn')}</div><p>${rich(t.turn)}</p></div>`:'';
  return board(kind,theme,`<div class="bht-br"><div class="bht-br-top"><div class="bht-col"><div class="bht-eb">${esc(eb)}</div>${title(s)}${pills}</div><div class="bht-br-mid">${middle}</div></div>${turn}</div>`);
}
function brRecall(s){const t=s.template||{};return beready('beready-recall','Recall',`<div class="bht-rl">${arr(t.questions).slice(0,4).map(q=>`<div><b>${esc(q.label)}</b><p>${rich(q.text)}</p></div>`).join('')}</div>`,s,t,'dark');}
function brFix(s){const t=s.template||{};return beready('beready-fix','Fix the Error',`<div class="bht-fx"><div class="k">${esc(t.source||'A student wrote this')}</div><div class="card"><p>${rich(t.passage)}</p></div><p class="ask">${rich(t.instruction||'Something here is wrong. Fix it in your own words.')}</p></div>`,s,t,'paper');}
function brBank(s){const t=s.template||{};return beready('beready-bank','Word Bank',`<div class="bht-bk"><div class="chips">${arr(t.words).slice(0,10).map(w=>`<span>${esc(w)}</span>`).join('')}</div><p class="ask">${rich(t.prompt||'Pick **two**. Write one sentence that explains how they are connected.')}</p>${t.push?`<p class="push">${rich(t.push)}</p>`:''}</div>`,s,t,'paper');}
function brAnswer(s){const t=s.template||{};return beready('beready-answer','Answer First',`<div class="bht-af"><div class="k">${esc(t.label||'Here is the answer')}</div><div class="a">${esc(t.answer)}</div><p class="ask">${rich(t.prompt)}</p></div>`,s,t,'dark');}
function brOdd(s){const t=s.template||{};return beready('beready-odd','Odd One Out',`<div class="bht-oo"><div class="list">${arr(t.terms).slice(0,5).map(w=>`<div>${esc(w)}</div>`).join('')}</div><p class="ask">${rich(t.prompt||'Which one does not belong? **Defend it in one sentence.**')}</p><p class="push">${rich(t.note||'More than one answer can win if the reason holds.')}</p></div>`,s,t,'dark');}

/* ── image frames ──────────────────────────────────────────────────────── */

/* Round 7, 2026-11-03: one picture that is the whole slide, shown whole. For a
   finished graphic that carries its own title, key and labels (Topic 4.3's
   exchange map), where a slide heading or footer would only shrink it. The
   slide's eyebrow and title still name it in the cockpit and the student nav,
   so the picture's alt text must carry everything the picture says. */
function fFull(s){
  const t=s.template||{};
  return board('frame-full','dark',frame(t.visual,'bht-ff-img',{fit:'contain'}));
}
function fLetterbox(s){
  const t=s.template||{};
  return board('frame-letterbox','dark',`<div class="bht-lb-top">${eyebrow(s)}</div>${frame(t.visual,'bht-lb-img')}<div class="bht-lb-bot">${title(s)}${sub(s)}</div>`);
}
function fQuestion(s){
  const t=s.template||{},right=t.side!=='left';
  const copy=`<div class="bht-fq-copy">${head(s)}</div>`,img=frame(t.visual,'bht-fq-img');
  return board('frame-question','paper',`<div class="bht-fq ${right?'':'flip'}">${right?copy+img:img+copy}</div>`);
}
function fPlacard(s){
  const t=s.template||{},p=t.placard||{};
  return board('frame-placard','paper',`${frame(t.visual,'bht-pl-img')}<div class="bht-pl-card"><div class="bht-eb">${esc(p.tag||s.eyebrow)}</div><div class="n">${esc(p.name||s.title)}</div><p>${rich(p.text||s.subtitle)}</p></div>`);
}
function fTriptych(s){
  const t=s.template||{},panels=arr(t.panels).slice(0,4);
  return board('frame-triptych','dark',pad(eyebrow(s)+title(s)+`<div class="bht-tp" style="grid-template-columns:repeat(${Math.max(1,panels.length)},minmax(0,1fr))">${panels.map(p=>`<div class="bht-tp-p">${frame(p.visual,'bht-tp-img',{tagPos:'tl'})}<div class="cap">${esc(p.title)}</div></div>`).join('')}</div>`,'tight'));
}
function fStepIn(s){
  const t=s.template||{};
  return board('frame-stepin','dark',`${frame(t.visual,'bht-full',{tagPos:'tl'})}<div class="bht-si-veil"></div><div class="bht-si-copy"><div class="bht-eb">${esc(s.eyebrow||'Step Into the Scene')}</div>${arr(t.lines).map(l=>`<p class="l">${rich(l)}</p>`).join('')}${t.question?`<p class="q">${rich(t.question)}</p>`:''}${t.note?`<p class="n">${rich(t.note)}</p>`:''}</div>`);
}
function fEvidence(s){
  const t=s.template||{},ev=t.evidence||{};
  return board('frame-evidence','paper',pad(head(s)+`<div class="bht-fe"><div class="c">${frame(t.scene,'bht-fe-img',{tagPos:'tl'})}<div class="k">${esc(t.sceneLabel||'Imagine it')}</div></div><div class="c">${frame(ev,'bht-fe-img ev',{fit:'contain',tagPos:'tl'})}<div class="k ev">${esc(t.evidenceLabel||'Reason from it')}</div></div></div>`,'tight'));
}
/* `place: 'top'` sets the line in the sky instead of along the bottom, for a
   picture whose subject sits low in the frame (Topic 4.1's lone caravel was
   covered by its own caption). The AI label then moves to the bottom corner. */
function fSubtitle(s){
  const t=s.template||{},top=t.place==='top';
  return board('frame-subtitle','dark',`${frame(t.visual,'bht-full',top?{tagPos:'br'}:{})}<div class="bht-sub-veil${top?' up':''}"></div>${s.eyebrow?`<div class="bht-sub-top"></div><div class="bht-sub-eb">${eyebrow(s)}</div>`:''}<div class="bht-sub-line${top?' up':''}"><p>${rich(t.line||s.title)}</p>${s.subtitle?`<p class="s">${rich(s.subtitle)}</p>`:''}</div>`);
}
/* A strip of small pictures carries one label for the strip: a label per
   frame is cut off by frames this narrow. A strip that mixes AI images with
   real sources labels each frame instead, since one label would then be false
   for some of them. */
function stripTag(panels){
  const vs=panels.map(p=>p.visual).filter(v=>v&&v.url);
  if(!vs.length)return '';
  if(vs.every(v=>v.ai))return `<span class="bht-tag bht-ai bht-sbd-tag">${LABEL}</span>`;
  return '';
}
function fStoryboard(s){
  const t=s.template||{},panels=arr(t.panels).slice(0,5),n=Math.max(1,panels.length);
  const allAi=!!stripTag(panels);
  let holes='';for(let i=0;i<34;i++)holes+='<i></i>';
  return board('frame-storyboard','dark',pad(`<div class="bht-sbd-h">${eyebrow(s)}${title(s)}</div><div class="bht-sbd"><div class="holes">${holes}</div><div class="cells" style="grid-template-columns:repeat(${n},minmax(0,1fr))">${panels.map(p=>`<div class="cell">${frame(p.visual,'bht-sbd-img',{noTag:allAi,tagPos:'tl'})}<b>${esc(p.title)}</b><span>${rich(p.text)}</span></div>`).join('')}</div><div class="holes">${holes}</div>${stripTag(panels)}</div>`,'tight'));
}
function fPostcard(s){
  const t=s.template||{};
  let lines='';for(let i=0;i<num(t.lines,5);i++)lines+='<i></i>';
  return board('frame-postcard','paper',`<div class="bht-pc">${frame(t.visual,'bht-pc-img',{tagPos:'bl'})}<div class="bht-pc-back">${t.stamp?`<div class="stamp">${esc(t.stamp)}</div>`:''}<div class="bht-eb">${esc(s.eyebrow||'Postcard Home')}</div><div class="h">${rich(s.title)}</div><p>${rich(t.prompt)}</p><div class="lines">${lines}</div></div></div>`);
}
function fPorthole(s){
  const t=s.template||{};
  let rivets='';[[0,-.92],[.92,0],[0,.92],[-.92,0],[.65,-.65],[.65,.65],[-.65,.65],[-.65,-.65]].forEach(([x,y])=>{rivets+=`<i style="left:${(50+50*x*1.02).toFixed(1)}%;top:${(50+50*y*1.02).toFixed(1)}%"></i>`;});
  return board('frame-porthole','dark',`<div class="bht-ph-ring">${frame(t.visual,'bht-ph-img',{noTag:true})}${rivets}</div>${t.visual&&t.visual.ai?`<span class="bht-tag bht-ai bht-ph-tag">${LABEL}</span>`:tag(t.visual,'bht-ph-tag')}<div class="bht-ph-copy">${head(s)}</div>`);
}
function fNumber(s){
  const t=s.template||{};
  return board('frame-number','paper',`<div class="bht-nb">${frame(t.visual,'bht-nb-img',{tagPos:'tl'})}<div class="bht-nb-copy">${eyebrow(s)}<div class="big">${esc(t.number)}</div>${t.unit?`<div class="unit">${esc(t.unit)}</div>`:''}${t.range?`<div class="rng">${esc(t.range)}</div>`:''}${t.text?`<p>${rich(t.text)}</p>`:''}</div></div>`);
}
function fCover(s){
  const t=s.template||{},st=t.story||{};
  return board('frame-cover','dark',`${frame(t.visual,'bht-full',{noTag:true})}<div class="bht-cv-top"></div><div class="bht-cv-bot"></div><div class="bht-cv-mast"><div class="m">${esc(t.masthead)}</div><div class="i">${esc(t.issue)}</div></div>${tag(t.visual,'bht-cv-tag')}<div class="bht-cv-story"><div class="bht-eb">${esc(st.tag||'Cover Story')}</div><div class="t">${rich(st.title||s.title)}</div></div><div class="bht-cv-lines">${arr(t.lines).slice(0,3).map(l=>`<p>${rich(l)}</p>`).join('<i></i>')}</div>`);
}

/* ── round 2 (2026-09-27) ──────────────────────────────────────────────── */

/* Cause and effect in a row. `links` are the connector words printed on the
   arrows ("so", "until"); a step marked `key: true` is the mechanism, and is
   the one filled in. */
function causeChain(s){
  const t=s.template||{},st=arr(t.steps).slice(0,5),n=Math.max(1,st.length),links=arr(t.links);
  // Five cards leave each one about 140u of text room, so the arrows and the
  // padding narrow, and the type is sized from the longest single word: a word
  // that cannot fit its card gets broken mid-word ("Treasu / ry"), which is the
  // defect this replaces. Cinzel runs about .72em a letter at its widest, Libre
  // Baskerville about .58em; break-word stays underneath as the floor.
  const linkW=n>=5?60:84,padX=n>=5?18:22,room=(1128-(n-1)*linkW)/n-2*padX;
  const longest=list=>list.reduce((m,v)=>Math.max(m,...String(v||'').replace(/\*\*/g,'').split(/\s+/).map(w=>w.length)),1);
  const lab=Math.max(18,Math.min(26,Math.floor(room/(longest(st.map(x=>x.label))*.72))));
  const txt=Math.max(14,Math.min(17,Math.floor(room/(longest(st.map(x=>x.text))*.58))));
  const cols=[];let cells='';
  st.forEach((x,i)=>{
    cols.push('minmax(0,1fr)');
    cells+=`<div class="bht-cc-step ${x.key?'key':''}" style="padding-left:calc(${padX}*var(--u));padding-right:calc(${padX}*var(--u))"><div class="k">${esc(x.tag||String(i+1).padStart(2,'0'))}</div><b style="font-size:calc(${lab}*var(--u))">${esc(x.label)}</b><span style="font-size:calc(${txt}*var(--u))">${rich(x.text)}</span></div>`;
    if(i<n-1){cols.push(`calc(${linkW}*var(--u))`);cells+=`<div class="bht-cc-link"><em>${esc(links[i]||'')}</em><svg viewBox="0 0 84 24" aria-hidden="true" style="width:calc(${linkW}*var(--u))"><line x1="4" y1="12" x2="70" y2="12"></line><path d="M66 4 L80 12 L66 20 z"></path></svg></div>`;}
  });
  const tpl=cols.join(' ');
  return board('cause-chain',themeOf(t,'dark'),pad(head(s)+grow(`<div class="bht-cc" style="grid-template-columns:${tpl||'1fr'}">${cells}</div>`)+foot(s.footer)));
}

/* One thing moving place to place, changing at each stop. The route winds so
   the labels can alternate above and below it. */
function diffusionPath(s){
  const t=s.template||{},st=arr(t.stops).slice(0,6),n=st.length,W=1128,H=400,hi=150,lo=250;
  const dx=n>1?(W-160)/(n-1):0,xs=st.map((_,i)=>n>1?80+i*dx:W/2),ys=st.map((_,i)=>i%2?lo:hi);
  let d=n?`M${xs[0]} ${ys[0]}`:'';
  for(let i=1;i<n;i++)d+=` C${(xs[i-1]+dx/2).toFixed(0)} ${ys[i-1]} ${(xs[i]-dx/2).toFixed(0)} ${ys[i]} ${xs[i].toFixed(0)} ${ys[i]}`;
  const lw=Math.min(250,n>1?dx-14:360);
  let dots='',labels='';
  st.forEach((x,i)=>{
    dots+=`<circle cx="${xs[i].toFixed(0)}" cy="${ys[i]}" r="${i?11:17}" class="${i?'':'origin'}"></circle>`;
    const left=Math.max(0,Math.min(W-lw,xs[i]-lw/2)),up=!(i%2);
    labels+=`<div class="bht-dp-lab ${up?'up':'down'}" style="left:${(left/W*100).toFixed(2)}%;width:${(lw/W*100).toFixed(2)}%;${up?`bottom:${((H-hi+26)/H*100).toFixed(2)}%`:`top:${((lo+26)/H*100).toFixed(2)}%`}"><em>${esc(x.date)}</em><b>${esc(x.place)}</b><span>${rich(x.text)}</span></div>`;
  });
  return board('diffusion-path',themeOf(t,'paper'),pad(head(s)+grow(`<div class="bht-dp"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${d?`<path d="${d}"></path>`:''}${dots}</svg>${labels}</div>`)+foot(s.footer)));
}

/* Rise and fall: the shape of several places' fortunes on one clock. Levels
   run 0 to 4 and are a direction, not a measurement, and the slide says so. */
function timelineFortunes(s){
  const t=s.template||{},cs=arr(t.cases).slice(0,4),n=Math.max(1,cs.length);
  const years=cs.flatMap(c=>arr(c.points).map(p=>num(p.year,0)));
  const ax=axis(t,years.length?years:[0,1]);
  const W=900,RH=Math.min(108,Math.floor(318/n)),TOP=40,X=y=>(y-ax.y0)/(ax.y1-ax.y0)*W,Y=l=>RH-8-(Math.max(0,Math.min(4,num(l,0)))/4)*(RH-8-TOP);
  const rows=cs.map((c,k)=>{
    const pts=arr(c.points).map(p=>[X(num(p.year,ax.y0)),Y(p.level)]);
    const line=pts.map((p,i)=>`${i?'L':'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
    const area=pts.length?`${line} L${pts[pts.length-1][0].toFixed(1)} ${RH} L${pts[0][0].toFixed(1)} ${RH} Z`:'';
    let marks='',labs='';
    arr(c.events).slice(0,3).forEach((e,j)=>{
      const x=X(num(e.year,ax.y0));
      // The event sits on the line: find the line's height at that year.
      let y=RH/2;for(let i=1;i<pts.length;i++)if(x>=pts[i-1][0]&&x<=pts[i][0]){const f=(x-pts[i-1][0])/Math.max(.001,pts[i][0]-pts[i-1][0]);y=pts[i-1][1]+f*(pts[i][1]-pts[i-1][1]);break;}
      // Labels sit in a strip across the top of the row, on two alternating
      // lines so neighbours cannot overprint, each on a dotted leader down to
      // its point, so no label can land on the line itself.
      marks+=`<line x1="${x.toFixed(1)}" y1="${j%2?TOP-2:TOP-20}" x2="${x.toFixed(1)}" y2="${(y-7).toFixed(1)}" class="lead"></line><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6"></circle>`;
      const right=x>W*.62;
      labs+=`<div class="bht-ft-ev ${right?'r':''}" style="${right?`right:${((W-x-4)/W*100).toFixed(2)}%`:`left:${((x-4)/W*100).toFixed(2)}%`};top:${j%2?'calc(19*var(--u))':'0'}"><b>${esc(e.label||e.year)}</b> ${esc(e.text)}</div>`;
    });
    return `<div class="bht-ft-row"><div class="bht-ft-name"><b>${esc(c.name)}</b><span>${esc(c.note)}</span></div><div class="bht-ft-plot" style="height:calc(${RH}*var(--u))"><svg viewBox="0 0 ${W} ${RH}" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="${RH}" x2="${W}" y2="${RH}" class="base"></line>${area?`<path d="${area}" class="area t${k%3}"></path><path d="${line}" class="line t${k%3}"></path>`:''}${marks}</svg>${labs}</div></div>`;
  }).join('');
  let ticks='';
  if(ax.y1>ax.y0){const step=Math.max(1,num(t.tick,50));for(let y=Math.ceil(ax.y0/step)*step;y<=ax.y1;y+=step)ticks+=`<span style="left:${(X(y)/W*100).toFixed(2)}%">${y}</span>`;}
  const note=t.note===false?'':esc(t.note||'Direction only, not a measurement.');
  return board('timeline-fortunes',themeOf(t,'paper'),pad(head(s)+grow(`<div class="bht-ft">${rows}<div class="bht-ft-row axis"><div class="bht-ft-name"><span>${note}</span></div><div class="bht-ft-ticks">${ticks}</div></div></div>`)+foot(s.footer)));
}

/* Two overlapping circles: what only one side has, and what both share.
   Each side may stand a figure beside its circle (`left.visual`,
   `right.visual`): a cut-out on a transparent ground, drawn whole and standing
   on the bottom edge, so two figures cut from one picture at one scale keep
   their true heights. Two AI figures share one label, as a film strip does. */
function splitVenn(s){
  const t=s.template||{},L=t.left||{},R=t.right||{};
  const figs=[[L.visual,'l'],[R.visual,'r']].filter(([v])=>v&&v.url);
  const allAi=figs.length>0&&figs.every(([v])=>v.ai);
  const fig=figs.map(([v,c])=>`<div class="bht-vn-fig ${c}"><img src="${esc(v.url)}" alt="${esc(v.alt||'')}" loading="eager">${allAi?'':tag(v,c==='l'?'bl':'br')}</div>`).join('')+(allAi?`<span class="bht-tag bht-ai br bht-vn-tag">${LABEL}</span>`:'');
  // Every line has to sit inside its own region of the circles, so each region
  // gets the largest rectangle that fits it (VENN, in the 1128x430 box) and the
  // type is sized to fill that rectangle by a word-wrap estimate. The browser
  // test measures every rendered line against the real circles.
  const V=VENN,box=VENN_BOX,pct=(v,of)=>(v/of*100).toFixed(2)+'%';
  const left=arr(L.items).slice(0,4),both=arr(t.both).slice(0,4),right=arr(R.items).slice(0,4);
  const side=Math.min(vennFont(left,box.side.w,box.side.h,.56),vennFont(right,box.side.w,box.side.h,.56));
  const mid=vennFont(both,box.mid.w,box.mid.h,.6);
  const list=(a,cls,b,size)=>`<div class="bht-vn-list ${cls}" style="left:${pct(b.x,1128)};top:${pct(b.y,430)};width:${pct(b.w,1128)};height:${pct(b.h,430)};font-size:calc(${size}*var(--u))">${a.map(v=>`<p>${rich(v)}</p>`).join('')}</div>`;
  const svg=`<svg viewBox="0 0 1128 430" aria-hidden="true"><circle cx="${V.cxL}" cy="${V.cy}" r="${V.r}" class="l"></circle><circle cx="${V.cxR}" cy="${V.cy}" r="${V.r}" class="r"></circle></svg>`;
  const nameSize=v=>Math.max(16,Math.min(28,Math.floor(360/(Math.max(1,String(v||'').length)*.74))));
  const names=`<div class="bht-vn-name l" style="font-size:calc(${nameSize(L.name)}*var(--u))">${esc(L.name)}</div><div class="bht-vn-name r" style="font-size:calc(${nameSize(R.name)}*var(--u))">${esc(R.name)}</div><div class="bht-vn-both">${esc(t.bothLabel||'Both')}</div>`;
  return board('split-venn',themeOf(t,'paper'),pad(head(s)+grow(`<div class="bht-vn">${svg}${names}${list(left,'l',box.left,side)}${list(both,'m',box.mid,mid)}${list(right,'r',box.right,side)}${fig}</div>`)+foot(s.footer)));
}
/* The Venn's geometry, in the units of its 1128x430 box. Two circles of radius
   r whose centers are d apart leave a left-only region exactly d wide at every
   height, so a rectangle spanning cy-h to cy+h fits it from cxL-sqrt(r²-h²) to
   cxR-r. The shared lens at half-height h runs from cxR-sqrt(r²-h²) to
   cxL+sqrt(r²-h²). A margin keeps type off the stroke. */
const VENN={cxL:459,cxR:669,cy:235,r:195};
const VENN_BOX=(function(){
  const {cxL,cxR,cy,r}=VENN,sq=h=>Math.sqrt(r*r-h*h),m=12;
  const hs=112,hm=92;
  const sx=cxL-sq(hs)+m,sw=(cxR-r-m)-sx;
  const left={x:sx,y:cy-hs,w:sw,h:2*hs};
  const right={x:1128-sx-sw,y:cy-hs,w:sw,h:2*hs};
  const mx=cxR-sq(hm)+m*.6,mw=(cxL+sq(hm)-m*.6)-mx;
  const mid={x:mx,y:cy-hm,w:mw,h:2*hm};
  return {left,right,mid,side:{w:sw,h:2*hs},mid:mid};
})();
/* The largest size, 12u to 18u, at which a greedy word wrap of the items fits
   the box. `k` is the face's average letter width in ems: about .56 for Libre
   Baskerville, .6 bold. Lines run 1.3, items sit 10u apart. */
function vennFont(items,w,h,k){
  const words=items.map(v=>String(v||'').replace(/\*\*/g,'').split(/\s+/).filter(Boolean));
  for(let f=18;f>=12;f--){
    let lines=0,fits=true;
    words.forEach(ws=>{let cur=0,n=1;ws.forEach(word=>{const ww=word.length*k*f;if(ww>w)fits=false;const add=cur?cur+.28*f+ww:ww;if(add>w){n++;cur=ww;}else cur=add;});lines+=n;});
    if(fits&&lines*1.3*f+Math.max(0,items.length-1)*10<=h)return f;
  }
  return 12;
}

/* Continuity and change: before and after on either side of a turning point,
   with what carried on drawn as one unbroken band underneath both. */
function continuityChange(s){
  const t=s.template||{},B=t.before||{},A=t.after||{},C=t.continued||{};
  const side=(x,cls)=>`<div class="bht-cy-side ${cls}"><div class="bht-eb">${esc(x.tag||(cls==='b'?'Before':'After'))}</div>${arr(x.items).slice(0,3).map(v=>`<p>${rich(v)}</p>`).join('')}</div>`;
  const band=`<div class="bht-cy-band"><div class="tg">${esc(C.tag||'Continued')}</div><div class="its">${arr(C.items).slice(0,3).map(v=>`<p>${rich(v)}</p>`).join('<i></i>')}</div></div>`;
  return board('continuity-change',themeOf(t,'paper'),pad(head(s)+grow(`<div class="bht-cy"><div class="bht-cy-top">${side(B,'b')}<div class="bht-cy-turn"><span>${esc(t.date)}</span><i></i></div>${side(A,'a')}</div>${band}</div>`)+foot(s.footer)));
}

/* HIPP sourcing: the source in the middle, the four questions around it. */
function sourceHipp(s){
  const t=s.template||{},a=t.attribution||{};
  const who=[esc(a.author),a.work?`<i>${esc(a.work)}</i>`:'',esc(a.year)].filter(Boolean).join(', ');
  const Q=[['H','Historical situation',t.situation],['I','Intended audience',t.audience],['P','Purpose',t.purpose],['P','Point of view',t.pov]];
  const card=(q,cls)=>`<div class="bht-hp-card ${cls}"><div class="l">${q[0]}</div><div class="c"><div class="bht-eb">${q[1]}</div><p>${rich(q[2]||'')}</p></div></div>`;
  const mid=t.visual?frame(t.visual,'bht-hp-img',{fit:'contain'}):`<div class="bht-sq-mark">&#8220;</div><p class="q">${rich(t.quote)}</p>`;
  return board('source-hipp',themeOf(t,'paper'),pad(head(s)+grow(`<div class="bht-hp">${card(Q[0],'a')}${card(Q[1],'b')}<div class="bht-hp-src">${mid}${who?`<div class="bht-sq-who">${who}</div>`:''}</div>${card(Q[2],'c')}${card(Q[3],'d')}</div>`)+foot(s.footer)));
}

/* Claim, evidence, reasoning, stacked the way the paragraph is built. */
function claimEvidence(s){
  const t=s.template||{},ev=arr(t.evidence).slice(0,3);
  return board('claim-evidence',themeOf(t,'paper'),pad(eyebrow(s)+grow(`<div class="bht-ce"><div class="bht-ce-claim"><div class="tg">${esc(t.claimLabel||'Claim')}</div><p>${rich(t.claim||s.title)}</p></div><div class="bht-ce-ev" style="grid-template-columns:repeat(${Math.max(1,ev.length)},minmax(0,1fr))">${ev.map(e=>`<div class="card"><div class="tg">${esc(t.evidenceLabel||'Evidence')}</div><p>${rich(e.text)}</p>${e.source?`<span>${esc(e.source)}</span>`:''}</div>`).join('')}</div><div class="bht-ce-why"><div class="tg">${esc(t.reasoningLabel||'Reasoning')}</div><p>${rich(t.reasoning)}</p></div></div>`)+foot(s.footer)));
}

/* Rank the causes. Leave `weight` out and the bars stay empty for the room to
   decide; give each a weight from 0 to 1 to show a ranking. */
function causeRank(s){
  const t=s.template||{},cs=arr(t.causes).slice(0,5);
  const rows=cs.map((c,i)=>{
    const w=c.weight==null?null:Math.max(0,Math.min(1,num(c.weight,0)));
    return `<div class="bht-rk-row"><div class="n">${i+1}</div><div class="w"><b>${esc(c.label)}</b><span>${rich(c.note)}</span></div><div class="bht-rk-track ${w==null?'open':''}">${w==null?'':`<i style="width:${Math.round(w*100)}%"></i>`}</div></div>`;
  }).join('');
  return board('cause-rank',themeOf(t,'dark'),pad(head(s)+grow(`<div class="bht-rk">${rows}</div>${t.prompt?`<p class="bht-rk-ask">${rich(t.prompt)}</p>`:''}`)+foot(s.footer)));
}

/* A common belief struck out, and what the evidence actually shows. */
function mythEvidence(s){
  const t=s.template||{},rows=arr(t.rows).slice(0,3);
  const out=rows.map(r=>`<div class="bht-my-row"><div class="m"><span>${rich(r.myth)}</span></div><div class="ar">&#8594;</div><div class="e"><p>${rich(r.evidence)}</p>${r.source?`<span>${esc(r.source)}</span>`:''}</div></div>`).join('');
  return board('myth-evidence',themeOf(t,'paper'),pad(head(s)+grow(`<div class="bht-my"><div class="bht-my-head"><div>${esc(t.mythLabel||'People say')}</div><div></div><div>${esc(t.evidenceLabel||'The evidence says')}</div></div>${out}</div>`)+foot(s.footer)));
}

function brSort(s){const t=s.template||{},cols=arr(t.columns).slice(0,4);return beready('beready-sort','Sort It',`<div class="bht-so"><div class="chips">${arr(t.words).slice(0,10).map(w=>`<span>${esc(w)}</span>`).join('')}</div><div class="cols" style="grid-template-columns:repeat(${Math.max(1,cols.length)},minmax(0,1fr))">${cols.map(c=>`<div><b>${esc(c)}</b><i></i></div>`).join('')}</div></div>`,s,t,'paper');}

/* Closers: the last thing on the screen before the bell. */
function close321(s){
  const t=s.template||{},it=arr(t.items).slice(0,3);
  const cols=it.map(x=>{const k=Math.max(1,Math.min(4,num(x.n,1)));let l='';for(let i=0;i<k;i++)l+='<i></i>';return `<div class="bht-c3-col"><div class="big">${esc(x.n)}</div><p>${rich(x.text)}</p><div class="lines">${l}</div></div>`;}).join('');
  return board('close-321',themeOf(t,'paper'),pad(head(s)+grow(`<div class="bht-c3" style="grid-template-columns:repeat(${Math.max(1,it.length)},minmax(0,1fr))">${cols}</div>`)+foot(s.footer)));
}
function closeRetell(s){
  const t=s.template||{};
  const frameText=rich(t.frame).replace(/_{3,}/g,'<span class="bht-rt-blank"></span>');
  return board('close-retell',themeOf(t,'paper'),pad(head(s)+grow(`<div class="bht-rt"><p class="f">${frameText}</p>${arr(t.words).length?`<div class="bht-rt-bank"><div class="bht-eb">${esc(t.bankLabel||'Word bank')}</div><div class="chips">${arr(t.words).slice(0,8).map(w=>`<span>${esc(w)}</span>`).join('')}</div></div>`:''}${t.prompt?`<p class="ask">${rich(t.prompt)}</p>`:''}</div>`)+foot(s.footer)));
}

/* Two real sources side by side, each with its own label. */
function fCompare(s){
  const t=s.template||{},P=arr(t.panels).slice(0,2);
  const cell=p=>`<div class="c">${frame(p.visual,'bht-cm-img',{fit:'contain',tagPos:'tl'})}<div class="k"><b>${esc(p.tag)}</b><span>${rich(p.text)}</span></div></div>`;
  return board('frame-compare','paper',pad(head(s)+`<div class="bht-cm">${P.map(cell).join('')}</div>${t.question?`<p class="bht-cm-q">${rich(t.question)}</p>`:''}`,'tight'));
}

/* A route on a real map. `view` crops the picture to a region ({x,y,w,h} as
   fractions of the whole image), `ratio` is the image's own width over
   height, and every stop's x and y are fractions of the whole image, so the
   pins stay put whatever the crop. A view wider than the map's box keeps its
   shape and gets a shorter box, never a stretched picture; `maxWidth` (design
   pixels, default 640, at most 800) widens the box. `path: false` leaves out
   the dashed line between stops, for a map that draws its own routes. */
function fRoute(s){
  const t=s.template||{},v=t.view||{},st=arr(t.stops).slice(0,8);
  const vx=num(v.x,0),vy=num(v.y,0),vw=Math.max(.05,num(v.w,1)),vh=Math.max(.05,num(v.h,1)),ratio=Math.max(.2,num(t.ratio,1));
  const MW=Math.max(320,Math.min(800,num(t.maxWidth,640))),aspect=ratio*vw/vh;
  const H=Math.min(592,Math.round(MW/aspect)),Wd=Math.round(Math.min(MW,592*aspect));
  const px=p=>((num(p.x,0)-vx)/vw*100),py=p=>((num(p.y,0)-vy)/vh*100);
  const vis=t.visual;
  const img=vis&&vis.url?`<img class="bht-img" src="${esc(vis.url)}" alt="${esc(vis.alt||'')}" loading="eager" style="width:${(100/vw).toFixed(3)}%;height:${(100/vh).toFixed(3)}%;left:${(-vx/vw*100).toFixed(3)}%;top:${(-vy/vh*100).toFixed(3)}%;object-fit:fill">`:`<div class="bht-ph"><span>Add a map or satellite image</span></div>`;
  const path=st.length>1&&t.path!==false?`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${st.map(p=>`${px(p).toFixed(2)},${py(p).toFixed(2)}`).join(' ')}"></polyline></svg>`:'';
  const pins=st.map((p,i)=>`<div class="bht-ro-pin" style="left:${px(p).toFixed(2)}%;top:${py(p).toFixed(2)}%">${i+1}</div>`).join('');
  const legend=st.map((p,i)=>`<div class="bht-ro-leg"><div class="n">${i+1}</div><div><b>${esc(p.name)}</b><span>${rich(p.text)}</span></div></div>`).join('');
  return board('frame-route','dark',pad(`<div class="bht-ro-map" style="width:calc(${Wd}*var(--u))${H<592?`;height:calc(${H}*var(--u));align-self:center`:''}">${img}${path}${pins}${tag(vis,vis&&/^(tl|tr|bl|br)$/.test(vis.tagPos)?vis.tagPos:'bl')}</div><div class="bht-col bht-ro-side">${head(s)}<div class="bht-ro-legend">${legend}</div><div class="bht-fill"></div>${foot(s.footer)}</div>`,'row'));
}

/* ── round 3 (2026-10-04): Unit 3, land-based empires ──────────────────────
   Built for the four moves Unit 3 keeps making: take one event apart (a siege,
   a battle, a policy), show one claim holding up several branches, set two
   states against each other over a contested place, and hand students the
   sentence they will have to write. Each takes up to four lines of text and
   no more, so a slide stays readable from the back of the room. */

/* One event or place taken apart: where and when on a stamp, up to four
   labeled facts, and what the case proves. */
function caseFile(s){
  const t=s.template||{},rows=arr(t.rows).slice(0,4);
  const stamp=`<div class="bht-cf-stamp">${t.tag?`<div class="tg">${esc(t.tag)}</div>`:''}<div class="pl${String(t.place||'').length>10?' lg':''}">${esc(t.place)}</div>${t.date?`<div class="dt">${esc(t.date)}</div>`:''}${t.visual?frame(t.visual,'bht-cf-pic',{fit:'contain'}):''}</div>`;
  const body=rows.map(r=>`<div class="bht-cf-row"><div class="l">${esc(r.label)}</div><p>${rich(r.text)}</p></div>`).join('');
  const proves=t.proves?`<div class="bht-cf-proves"><div class="tg">${esc(t.provesLabel||'What it proves')}</div><p>${rich(t.proves)}</p></div>`:'';
  return board('case-file',themeOf(t,'paper'),pad(head(s)+grow(`<div class="bht-cf">${stamp}<div class="bht-cf-rows">${body}</div></div>`)+proves));
}

/* A story told in a few beats, stacked top to bottom so every beat gets the
   whole width and the type can be large: a label, one sentence, and an arrow
   to the next beat. Three to five beats a student can retell from the back of
   the room. A beat marked `key: true` is the one the lesson drives to and is
   filled in. It replaces the numbered circles of the older process slide,
   whose four columns left each sentence about 150 design pixels of room and
   set it at 15. */
function storySteps(s){
  const t=s.template||{},st=arr(t.steps).slice(0,5),n=Math.max(1,st.length);
  // The label column is 250u less its padding. Cinzel runs about .76em a
  // letter, so the longest label word sets one size for the whole slide.
  const longest=Math.max(1,...st.map(x=>Math.max(1,...String(x.label||'').split(/\s+/).map(w=>w.length))));
  const lab=Math.max(20,Math.min(30,Math.floor(210/(longest*.76))));
  const txt=n>=5?26:n===4?30:34;
  const rows=st.map(x=>`<li class="bht-ss-row${x.key?' key':''}"><span class="lb" style="font-size:calc(${lab}*var(--u))">${esc(x.label)}</span><p style="font-size:calc(${txt}*var(--u))">${rich(x.text)}</p></li>`).join('');
  return board('story-steps',themeOf(t,'dark'),pad(head(s)+grow(`<ol class="bht-ss">${rows}</ol>`)+foot(s.footer)));
}

/* Two tall pictures, side by side and shown whole, with the story beside
   them: for two portraits or paintings that only make sense as a pair, where
   frame-compare's half-width frames would leave a tall picture small. Each
   panel's visual gives `ratio` (its width over its height), and both are drawn
   at one shared height, so neither is cropped or letterboxed. Beside them go
   up to three labeled rows and an optional line saying what the pair proves.
   A third picture and a fourth row are allowed (Topic 5.1 sets Hobbes beside
   Locke and Montesquieu, Jeff, 2026-11-29); a slide that uses them should set a
   lower pictureHeight so the rows keep their width. Two pictures and three rows
   render exactly as before. Four pictures stack two by two (Topic 5.1 adds
   Rousseau, Jeff, 2026-11-30); a four-picture slide should set pictureHeight
   near 220 so both rows of portraits and their credits fit the board. */
function fPair(s){
  const t=s.template||{},P=arr(t.panels).slice(0,4),rows=arr(t.rows).slice(0,4);
  const H=Math.max(P.length>2?180:300,Math.min(520,num(t.pictureHeight,440)));
  const cell=p=>{
    const v=p.visual||{},r=Math.max(.4,Math.min(1.6,num(v.ratio,.75)));
    const cap=!v.url?'':v.ai?`<span class="bht-tag bht-ai bht-pr-cap">${LABEL}</span>`:v.credit?`<span class="bht-tag bht-src bht-pr-cap">${esc(v.credit)}</span>`:'';
    return `<div class="c" style="width:calc(${(H*r).toFixed(1)}*var(--u))">${frame(v,'bht-pr-img',{fit:'contain',noTag:true})}<div class="k"><b>${esc(p.tag)}</b>${p.text?`<span>${rich(p.text)}</span>`:''}${cap}</div></div>`;
  };
  const body=rows.map(r=>`<div class="r"><div class="l">${esc(r.label)}</div><p>${rich(r.text)}</p></div>`).join('');
  const proves=t.proves?`<div class="bht-pr-proves"><div class="tg">${esc(t.provesLabel||'What it proves')}</div><p>${rich(t.proves)}</p></div>`:'';
  return board('frame-pair',themeOf(t,'paper'),`<div class="bht-pr${rows.length>3?' many':''}" style="--ph:${H}"><div class="bht-pr-pics${P.length>3?' grid':''}">${P.map(cell).join('')}</div><div class="bht-pr-side${proves?' full':''}">${head(s)}<div class="bht-pr-rows">${body}</div>${proves}</div></div>`);
}

/* One claim and the branches that hold it up. Each branch has a name, a line
   of explanation, and up to three examples as chips. */
function branchTree(s){
  const t=s.template||{},br=arr(t.branches).slice(0,4),n=Math.max(1,br.length);
  const ys=br.map((_,i)=>((i+.5)/n*100).toFixed(2));
  const lines=br.length?`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50 H46 M46 ${ys[0]} V${ys[ys.length-1]} M46 ${ys.join(' H100 M46 ')} H100"></path></svg>`:'';
  const rows=br.map((b,i)=>`<div class="bht-bt-br"><div class="n">${esc(b.tag||String(i+1))}</div><div class="w"><b>${esc(b.label)}</b>${b.note?`<span>${rich(b.note)}</span>`:''}${arr(b.items).length?`<div class="chips">${arr(b.items).slice(0,3).map(x=>`<i>${esc(x)}</i>`).join('')}</div>`:''}</div></div>`).join('');
  return board('branch-tree',themeOf(t,'dark'),pad(head(s)+grow(`<div class="bht-bt"><div class="bht-bt-claim"><div class="tg">${esc(t.claimLabel||'The claim')}</div><p>${rich(t.claim)}</p></div><div class="bht-bt-lines">${lines}</div><div class="bht-bt-brs" style="grid-template-rows:repeat(${n},minmax(0,1fr))">${rows}</div></div>`)+foot(s.footer)));
}

/* Two states over one contested place, and the disputes that set them against
   each other. */
function faceOff(s){
  const t=s.template||{},L=t.left||{},R=t.right||{},M=t.between||{},ds=arr(t.disputes).slice(0,3);
  const side=(x,cls)=>`<div class="bht-fo-side ${cls}"><b>${esc(x.name)}</b>${x.note?`<span>${rich(x.note)}</span>`:''}</div>`;
  const mid=`<div class="bht-fo-mid"><div class="pt"><em>${esc(M.label||'Contested')}</em><b>${esc(M.name)}</b>${M.note?`<span>${rich(M.note)}</span>`:''}</div></div>`;
  const dis=ds.length?`<div class="bht-fo-ds" style="grid-template-columns:repeat(${ds.length},minmax(0,1fr))">${ds.map(d=>`<div class="bht-fo-d"><div class="tg">${esc(d.tag)}</div><p>${rich(d.text)}</p></div>`).join('')}</div>`:'';
  return board('face-off',themeOf(t,'dark'),pad(head(s)+grow(`<div class="bht-fo"><div class="bht-fo-top">${side(L,'l')}${mid}${side(R,'r')}</div>${dis}</div>`)+foot(s.footer)));
}

/* The sentence students will write, with the blanks showing what goes in
   each, and one finished example under it. Write a blank as {{hint}}. */
function sentenceFrame(s){
  const t=s.template||{};
  const parts=String(t.frame==null?'':t.frame).split(/\{\{(.+?)\}\}/);
  const html=parts.map((x,i)=>i%2?`<span class="bht-sf-slot"><i>${esc(x)}</i></span>`:rich(x)).join('');
  const ex=t.example?`<div class="bht-sf-ex"><div class="tg">${esc(t.exampleLabel||'Filled in')}</div><p>${rich(t.example)}</p></div>`:'';
  return board('sentence-frame',themeOf(t,'paper'),pad(head(s)+grow(`<div class="bht-sf${t.largeLabels?' lg':''}"><p class="bht-sf-line">${html}</p>${ex}</div>`)+foot(s.footer)));
}

/* ── round 5 (2026-10-13): pictures inside the story ─────────────────────
   Built for Topics 3.3 and 3.4, where every beat already has its shape (a
   short sequence, or one job done two ways) and the uploaded scene belongs on
   the same slide rather than on a picture slide of its own. */

/* Story steps beside the scene they happen in. One or two pictures fill one
   edge of the board top to bottom; the steps, in the story-steps look, take
   the rest. `pictures` is up to two { visual, caption }, stacked; `visual`
   and `caption` are the one-picture shorthand. `side: 'left'` puts the
   pictures on the left. A tall slice of a wide picture is a heavy crop, so
   give each visual a `position` that keeps its subject. */
function sceneCase(s){const t=s.template||{},steps=arr(t.steps||t.rows).slice(0,5),sources=arr(t.sources).slice(0,3);const strip=sources.length?`<div class="bht-scase-sources" style="grid-template-columns:repeat(${sources.length},minmax(0,1fr))">${sources.map(p=>`<div class="bht-scase-source">${frame(p.visual,'bht-scase-object',{fit:'contain',tagPos:'bl'})}${p.caption?`<p class="bht-scase-caption">${esc(p.caption)}</p>`:''}</div>`).join('')}</div>`:'';const side=t.sourcesSide&&sources.length===1;const media=`<div class="bht-scase-media${sources.length?' with-sources':''}${side?' side':''}">${frame(t.visual,'bht-scase-scene',{fit:'contain',tagPos:'tl'})}${strip}</div>`;const rows=`<div class="bht-scase-copy" style="--sc-text:${steps.length>=5?20:22}">${steps.map(x=>`<div class="bht-scase-row${x.key?' key':''}"><b>${esc(x.label)}</b><p>${rich(x.text)}</p></div>`).join('')}</div>`;return board('scene-case',themeOf(t,'dark'),pad(head(s)+grow(`<div class="bht-scase">${media}${rows}</div>`)+foot(t.proves||s.footer),'tight'));}
function storyScene(s){
  const t=s.template||{},st=arr(t.steps).slice(0,5),n=Math.max(1,st.length);
  const pics=(arr(t.pictures).length?arr(t.pictures):(t.visual?[{visual:t.visual,caption:t.caption}]:[])).slice(0,2);
  // The label column leaves 165u for the longest word, at about .76em a letter.
  const longest=Math.max(1,...st.map(x=>Math.max(1,...String(x.label||'').split(/\s+/).map(w=>w.length))));
  const lab=Math.max(16,Math.min(24,Math.floor(165/(longest*.76))));
  const txt=n>=5?20:n===4?22:25;
  const rows=st.map(x=>`<li class="bht-ss-row${x.key?' key':''}"><span class="lb" style="font-size:calc(${lab}*var(--u))">${esc(x.label)}</span><p style="font-size:calc(${txt}*var(--u))">${rich(x.text)}</p></li>`).join('');
  const panel=`<div class="bht-sn-pics">${pics.length?pics.map(p=>`<div class="bht-sn-pic">${frame(p.visual,'bht-sn-img',{tagPos:'tl'})}${p.caption?`<div class="cap">${esc(p.caption)}</div>`:''}</div>`).join(''):`<div class="bht-sn-pic">${frame(null,'bht-sn-img',{placeholder:'Add the scene this story happens in'})}</div>`}</div>`;
  const copy=`<div class="bht-sn-copy">${head(s)}${grow(`<ol class="bht-ss">${rows}</ol>`)}${foot(s.footer)}</div>`;
  const left=t.side==='left';
  return board('story-scene',themeOf(t,'dark'),`<div class="bht-sn${left?' flip':''}">${left?panel+copy:copy+panel}</div>`);
}

/* One job, two tools, each one seen at work: a picture over each side's name
   and up to three points, and what the two have in common along the bottom.
   The comparison shape of Topic 3.4, "compare the job, not the empire": the
   pictures make the two tools concrete, the bottom row keeps the category
   constant. A cut-out figure or a portrait takes `fit: 'contain'`. */
function splitScenes(s){
  const t=s.template||{},L=t.left||{},R=t.right||{},both=arr(t.both).slice(0,3);
  const col=(x,c)=>`<div class="bht-sx-col ${c}">${frame(x.visual,'bht-sx-img',{tagPos:'tl',placeholder:'Add a picture of this tool at work'})}<div class="bht-sx-name">${esc(x.name)}</div>${arr(x.items).length?`<ul>${arr(x.items).slice(0,3).map(i=>`<li>${rich(i)}</li>`).join('')}</ul>`:''}</div>`;
  const bottom=both.length?`<div class="bht-sx-both"><div class="tg">${esc(t.bothLabel||'Same job')}</div><div class="chips">${both.map(b=>`<span>${rich(b)}</span>`).join('')}</div></div>`:'';
  return board('split-scenes',themeOf(t,'dark'),pad(head(s)+`<div class="bht-sx">${col(L,'l')}${col(R,'r')}</div>`+bottom+foot(s.footer),'tight'));
}

/* A ledger of jobs that all pay into one outcome: up to five rows, each a
   lettered seal, a name, and what did the job (`tool`) over what it achieved
   (`result`), with a bracket down the right edge gathering every row into the
   `payoff`. Built for the Topic 3.4 retelling slide, four jobs and one
   increased influence, where the 2x2 grid of small cards was hard to read from
   the back of the room: one row per job reads left to right in large type, the
   way a student retells it. A row may carry `text` instead of tool and
   result. The seal letter defaults to the name's first letter. `open: true`
   replaces the panels and seals with open rows and larger projection text. */
function ledger(s){
  const t=s.template||{},R=arr(t.rows).slice(0,5),n=Math.max(1,R.length);
  // The name column is 230u. Cinzel runs about .76em a letter, so the longest
  // name sets one size for the whole slide, and never above the row's own size.
  const longest=Math.max(1,...R.map(x=>String(x.name||'').length));
  const nameMax=n>=5?30:n===4?36:40;
  const nm=Math.max(20,Math.min(nameMax,Math.floor(214/(longest*.76))));
  const tx=t.open?(n>=5?30:n===4?34:40):(n>=5?25:n===4?29:32);
  const body=x=>x.tool||x.result?`${x.tool?`<p class="tool">${rich(x.tool)}</p>`:''}${x.result?`<p class="res"><i aria-hidden="true">&rarr;</i> ${rich(x.result)}</p>`:''}`:`<p class="res">${rich(x.text)}</p>`;
  const rows=R.map(x=>{
    const mark=String(x.mark||String(x.name||'').trim().charAt(0)||'').slice(0,2);
    return `<li class="bht-lg-row">${t.open?'':`<span class="seal" aria-hidden="true">${esc(mark)}</span>`}<span class="nm" style="font-size:calc(${nm}*var(--u))">${esc(x.name)}</span><div class="tx" style="font-size:calc(${tx}*var(--u))">${body(x)}</div></li>`;
  }).join('');
  const pay=t.payoff?`<div class="bht-lg-pay"><div class="br" aria-hidden="true"></div><div class="pt">${t.payoffLabel?`<div class="bht-eb">${esc(t.payoffLabel)}</div>`:''}<p>${rich(t.payoff)}</p></div></div>`:'';
  return board('ledger',themeOf(t,'dark'),pad(head(s)+grow(`<div class="bht-lg${pay?' has-pay':''}${t.open?' open':''}"><ol>${rows}</ol>${pay}</div>`)+foot(s.footer),`tight${t.open?' ledger-open':''}`));
}

/* A good comparison beside a bad one, each stamped with its verdict: the
   pair named large, one line on why, and a stamp naming the job (or saying
   the jobs differ). Under them, the questions every comparison then has to
   answer. Built for the Topic 3.4 comparison rule, where four small cards
   (Good, Bad, Ask, Land) made the room read a rule instead of seeing one.
   The verdict is carried by a symbol and a word as well as the colour. */
function verdict(s){
  const t=s.template||{},C=arr(t.cases).slice(0,2),Q=arr(t.questions).slice(0,3);
  const card=c=>{
    const good=c.verdict!=='bad';
    return `<div class="bht-vd-case ${good?'good':'bad'}"><div class="vh"><span class="sym" aria-hidden="true">${good?'&#10003;':'&#10007;'}</span><span class="vw">${esc(c.label||(good?'Good comparison':'Bad comparison'))}</span></div><div class="pair"><span>${esc(c.a)}</span><i>vs.</i><span>${esc(c.b)}</span></div>${c.text?`<p class="why">${rich(c.text)}</p>`:''}${c.stamp?`<div class="stamp">${esc(c.stamp)}</div>`:''}</div>`;
  };
  const qs=Q.length?`<div class="bht-vd-q">${t.questionsLabel?`<div class="bht-eb">${esc(t.questionsLabel)}</div>`:''}<div class="qs" style="grid-template-columns:repeat(${Q.length},minmax(0,1fr))">${Q.map(q=>`<div class="q">${q.tag?`<b>${esc(q.tag)}</b>`:''}<p>${rich(q.text)}</p></div>`).join('')}</div></div>`:'';
  return board('verdict',themeOf(t,'dark'),pad(head(s)+grow(`<div class="bht-vd" style="grid-template-columns:repeat(${Math.max(1,C.length)},minmax(0,1fr))">${C.map(card).join('')}</div>`)+qs+foot(s.footer),'tight'));
}

/* Two cases weighed on one beam: the job they share sits on the pivot, each
   case rests on an end of the beam with its name, date and what it did, and
   the claim the pair supports runs underneath. For "same job, different
   tools" when there is no picture worth putting over each side (that is
   split-scenes); built for Topic 3.4's Expand slide. */
function balance(s){
  const t=s.template||{},L=t.left||{},R=t.right||{};
  const side=(x,c)=>`<div class="bht-bl-pan ${c}">${x.tag?`<div class="bht-eb">${esc(x.tag)}</div>`:''}<div class="nm">${esc(x.name)}</div>${x.when?`<div class="wh">${esc(x.when)}</div>`:''}${x.text?`<p>${rich(x.text)}</p>`:''}</div>`;
  const pivot=`<div class="bht-bl-pivot"><div class="seal"><span>${esc(t.jobLabel||'Same job')}</span><b>${esc(t.job)}</b></div><div class="tri" aria-hidden="true"></div></div>`;
  const claim=t.claim?`<div class="bht-bl-claim">${t.claimLabel?`<span class="tg">${esc(t.claimLabel)}</span>`:''}<p>${rich(t.claim)}</p></div>`:'';
  return board('balance',themeOf(t,'dark'),pad(head(s)+grow(`<div class="bht-bl"><div class="beam" aria-hidden="true"></div>${side(L,'l')}${pivot}${side(R,'r')}</div>`)+claim+foot(s.footer),'tight'));
}

/* Round 9: reusable reasoning layouts. Copyable examples are deliberately
   topic-neutral: a layout never prescribes a topic's story or evidence.
   Keep labels short and body entries to one or two projected lines. */
function reasoningBoard(s,kind,body,def){
  return board(kind,themeOf(s.template||{},def||'dark'),`<div class="bht-r9">${head(s)}<div class="r9-body">${body}</div>${foot(s.footer)}</div>`);
}
const r9Label=x=>`<div class="r9-label">${esc(x)}</div>`;
const r9Text=x=>`<p>${rich(x)}</p>`;
function focusLens(s){
  const t=s.template||{};
  return reasoningBoard(s,'focus-lens',`<div class="r9-lens"><div class="r9-orbit"><span>${rich(t.concept)}</span></div><div class="r9-definition">${r9Label(t.label||'The idea')}${r9Text(t.meaning)}<div class="r9-rule"></div>${r9Label(t.promptLabel||'Look for')}${r9Text(t.prompt)}</div></div>`);
}
function causalFork(s){
  const t=s.template||{};
  return reasoningBoard(s,'causal-fork',`<div class="r9-fork"><div class="r9-origin">${r9Label(t.originLabel||'Shared pressure')}${r9Text(t.origin)}</div><div class="r9-fork-arms">${arr(t.branches).slice(0,2).map(b=>`<div class="r9-arm">${r9Label(b.label)}<h3>${rich(b.outcome)}</h3>${r9Text(b.why)}</div>`).join('')}</div></div>`);
}
function convergence(s){
  const t=s.template||{},drivers=arr(t.drivers).slice(0,3);
  return reasoningBoard(s,'convergence',`<div class="r9-converge"><div class="r9-drivers">${drivers.map(d=>`<div>${r9Label(d.label)}${r9Text(d.text)}</div>`).join('')}</div><div class="r9-gather" aria-hidden="true"></div><div class="r9-result">${r9Label(t.resultLabel||'Together') }<h3>${rich(t.result)}</h3>${r9Text(t.link)}</div></div>`,'paper');
}
function perspectiveBands(s){
  const t=s.template||{};
  return reasoningBoard(s,'perspective-bands',`<div class="r9-voices">${arr(t.voices).slice(0,3).map((v,i)=>`<div class="r9-voice"><div class="r9-voice-name"><span>${String(i+1).padStart(2,'0')}</span><h3>${rich(v.name)}</h3></div><div>${r9Label(v.label||'Priority')}${r9Text(v.priority)}</div><div>${r9Label(v.responseLabel||'Response')}${r9Text(v.response)}</div></div>`).join('')}</div>`);
}
function scaleLadder(s){
  const t=s.template||{};
  return reasoningBoard(s,'scale-ladder',`<div class="r9-scales">${arr(t.levels).slice(0,3).map((l,i)=>`<div class="r9-scale" style="--step:${i}"><div class="r9-scale-tag">${r9Label(l.label)}</div><h3>${rich(l.change)}</h3>${r9Text(l.connection)}</div>`).join('')}</div>`,'paper');
}
function evidenceWeave(s){
  const t=s.template||{};
  return reasoningBoard(s,'evidence-weave',`<div class="r9-weave"><div class="r9-sources">${arr(t.sources).slice(0,2).map(v=>`<div>${r9Label(v.label)}<h3>${rich(v.observation)}</h3>${r9Text(v.limit)}</div>`).join('')}</div><div class="r9-inference">${r9Label(t.label||'Read together')}${r9Text(t.inference)}</div></div>`);
}
function periodWindow(s){
  const t=s.template||{};
  return reasoningBoard(s,'period-window',`<div class="r9-periods">${arr(t.periods).slice(0,3).map((p,i)=>`<div class="r9-period${i===1?' r9-pivot':''}">${r9Label(p.label)}<h3>${rich(p.when)}</h3>${r9Text(p.text)}<div class="r9-period-note">${rich(p.note)}</div></div>`).join('')}</div>`,'paper');
}
function thesisBuild(s){
  const t=s.template||{};
  return reasoningBoard(s,'thesis-build',`<div class="r9-thesis"><div class="r9-thesis-claim">${r9Label(t.claimLabel||'Argument')}<h3>${rich(t.claim)}</h3></div><div class="r9-thesis-base"><div>${r9Label(t.evidenceLabel||'Because')}${r9Text(t.evidence)}</div><div>${r9Label(t.qualificationLabel||'Although')}${r9Text(t.qualification)}</div></div></div>`);
}
function decisionCrossroads(s){
  const t=s.template||{};
  return reasoningBoard(s,'decision-crossroads',`<div class="r9-decision"><div class="r9-constraint">${r9Label(t.contextLabel||'The constraint')}${r9Text(t.context)}</div><div class="r9-options">${arr(t.options).slice(0,2).map(o=>`<div>${r9Label(o.label)}<h3>${rich(o.action)}</h3>${r9Text(o.tradeoff)}</div>`).join('')}</div><div class="r9-decision-question">${rich(t.question)}</div></div>`,'paper');
}
function retrievalBridge(s){
  const t=s.template||{};
  return reasoningBoard(s,'retrieval-bridge',`<div class="r9-retrieval"><div class="r9-recall">${arr(t.prompts).slice(0,3).map((p,i)=>`<div><span>${i+1}</span>${r9Text(p)}</div>`).join('')}</div><div class="r9-bridge">${r9Label(t.bridgeLabel||'Carry it forward')}<h3>${rich(t.bridge)}</h3></div></div>`);
}

/* Round 10 (2026-11-06, Jeff): lesson flow. A road map shows students the
   whole period's story before the First & 10, in the same section headers the
   teacher's briefing outline uses, so the reading and the lecture have a shape
   to hang on. A launch pad replaces a run of one-module "go do this" slides
   with one Work Time slide: every module the day requires, in order, each a
   button. Both are drawn here so the teacher projector and the student deck
   show them the same way. */
function roadMap(s){
  const t=s.template||{},st=arr(t.stops).slice(0,7),n=Math.max(1,st.length);
  const size=n>=7?24:n===6?28:n===5?31:34;
  const q=t.question?`<p class="bht-rm-q">${rich(t.question)}</p>`:'';
  const rows=st.map(x=>`<li class="bht-rm-stop${x.key?' key':''}"><span class="n">${esc(x.label)}</span><p style="font-size:calc(${size}*var(--u))">${rich(x.text)}</p></li>`).join('');
  const then=t.then?`<div class="bht-rm-then">${t.thenLabel?`<span class="tg">${esc(t.thenLabel)}</span>`:''}<p>${rich(t.then)}</p></div>`:'';
  return board('road-map',themeOf(t,'dark'),pad(head(s)+q+grow(`<ol class="bht-rm">${rows}</ol>`)+then+foot(s.footer),'tight'));
}
function launchPad(s){
  const t=s.template||{},M=arr(t.modules).slice(0,4),cols=M.length>2?2:Math.max(1,M.length);
  const card=m=>{
    const inner=`${m.code?`<span class="cd">${esc(m.code)}</span>`:''}<span class="nm">${esc(m.name)}</span>${m.note?`<span class="nt">${rich(m.note)}</span>`:''}`;
    return m.url?`<a class="bht-lp-mod" href="${esc(m.url)}" target="_blank" rel="noopener">${inner}</a>`:`<div class="bht-lp-mod">${inner}</div>`;
  };
  return board('launch-pad',themeOf(t,'dark'),pad(head(s)+grow(`<div class="bht-lp" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${M.map(card).join('')}</div>`)+foot(s.footer),'tight'));
}

/* ── round 11 (2026-12-04, Jeff): a spectrum ────────────────────────────
   Positions along one axis, read left to right, built from Jeff's political
   spectrum chart for Topic 5.2. A band across the top names each position's
   place on the axis and ends in arrows both ways, because a spectrum runs on
   past its last label. Under it, one column per position: its name, what it
   wants (`wants`), then, under the shared `valuesLabel` strip, up to five
   things it values. An optional `note` prints under the columns, for a
   footnote marked with an asterisk in a name or value. Three to six positions; keep each `wants` to about twenty
   words and each value to a short phrase, or the five columns crowd. */
function spectrum(s){
  const t=s.template||{},P=arr(t.positions).slice(0,6),n=Math.max(1,P.length);
  const cells=(f)=>P.map(f).join('');
  const band=cells(p=>`<span>${esc(p.place)}</span>`);
  const names=cells(p=>`<div class="nm">${esc(p.name)}</div>`);
  const wants=cells(p=>`<p class="wt">${rich(p.wants)}</p>`);
  const vals=cells(p=>`<ul>${arr(p.values).slice(0,5).map(v=>`<li>${rich(v)}</li>`).join('')}</ul>`);
  const vl=`<div class="vl"><span>${esc(t.valuesLabel||'They value')}</span></div>`;
  const note=t.note?`<p class="bht-spx-note">${rich(t.note)}</p>`:'';
  return board('spectrum',themeOf(t,'paper'),pad(head(s)+grow(`<div class="bht-spx" style="--n:${n}"><div class="band">${band}</div>${names}${wants}${vl}${vals}</div>`)+note+foot(s.footer),'tight'));
}

/* ── round 12 (2026-12-06, Jeff): a journey and a cause funnel ──────────
   Both built for Topic 5.3. A journey is a process drawn as a trip along a
   road, from Jeff's drawing of the putting-out system: up to six stops, read
   left to right, each with a line icon, a step word, a name and one sentence,
   with an arrow to the next stop and an optional result band under the road.
   A cause funnel is many causes feeding one result, from the CED's list of
   seven factors behind industrialization: the causes numbered down the board
   in up to three named groups, every one joined by a line to the result on
   the right. Icons are drawn here, in the deck's line style, so no picture
   file is needed and nothing can fail to load. Name one with `icon`; an
   unknown name draws the stop's number instead.

   A journey with `animate: true` builds itself each time the slide is drawn
   (Jeff, 2026-12-06): the road draws in, a cart rolls along it, each stop
   appears as the cart reaches it and its arrow follows, then the result
   band. About 1.1 seconds a stop. Afterwards the spinning wheel turns and
   the loom's shuttle moves, slowly. Every renderer redraws a slide on
   arrival, so stepping back and forward replays it. CSS only, no script,
   and a viewer who asks for reduced motion sees the finished slide. */
const ICONS={
  cart:'<path class="g" d="M6 90h88"/><path d="M12 52h62v12H12z"/><g class="spin"><circle cx="34" cy="74" r="15"/><path d="M34 59v30M19 74h30M23.4 63.4l21.2 21.2M44.6 63.4L23.4 84.6"/></g><path d="M74 58l20 7"/><path d="M16 52V35a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v17M42 52V29a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v23M16 42h22M42 38h24"/>',
  cloth:'<path class="g" d="M6 90h88"/><path d="M12 52h62v12H12z"/><g class="spin"><circle cx="34" cy="74" r="15"/><path d="M34 59v30M19 74h30M23.4 63.4l21.2 21.2M44.6 63.4L23.4 84.6"/></g><path d="M74 58l20 7"/><rect x="16" y="40" width="54" height="12" rx="6"/><rect x="22" y="28" width="42" height="12" rx="6"/><path d="M58 40v12M54 28v12"/>',
  wheel:'<path class="g" d="M6 90h88"/><g class="spin"><circle cx="60" cy="40" r="24"/><circle cx="60" cy="40" r="4" class="f"/><path d="M60 16v48M36 40h48M43 23l34 34M77 23L43 57"/></g><path d="M60 64l-6 26M60 64l8 26M16 70h48M20 70v20M22 70V54M14 54h16"/><path d="M38 22L22 54M41 62L24 58"/>',
  loom:'<path class="g" d="M6 90h88"/><path d="M16 90V20M84 90V20M10 20h80M16 36h68M16 72h68"/><path d="M28 36v36M36 36v36M44 36v36M52 36v36M60 36v36M68 36v36"/><rect x="24" y="58" width="52" height="14" class="f h"/><path class="shuttle" d="M34 50h32l6 3-6 3H34l-6-3z"/>',
  cottage:'<path class="g" d="M6 90h88"/><path d="M16 50L50 22l34 28"/><path d="M22 45v45h56V45"/><path d="M44 90V72a6 6 0 0 1 12 0v18"/><rect x="29" y="58" width="9" height="9"/><rect x="62" y="58" width="9" height="9"/><path d="M66 34V20h8v20"/>',
  town:'<path class="g" d="M6 90h88"/><path d="M12 90V58l8-18 8 18v32M28 90V64h14v26M42 90V54l9-8 9 8v36"/><path d="M80 90V36"/><path d="M64 40h24l6 7-6 7H64z"/>',
  water:'<path d="M8 50q10-8 21 0t21 0 21 0 21 0M8 66q10-8 21 0t21 0 21 0 21 0M8 82q10-8 21 0t21 0 21 0 21 0"/><path d="M30 38h40l-6 8H36z"/><path d="M50 38V14l14 18H50"/>',
  coal:'<path class="g" d="M6 90h88"/><path class="f" d="M14 90l5-13 12-5 11 8 2 10zM46 90l4-12 14-7 13 6 5 13z"/><path d="M36 60L66 16M48 12q16-2 28 10"/>',
  wheat:'<path d="M50 92V22"/><path d="M50 30c-9-2-13-8-13-16 9 2 13 8 13 16zM50 30c9-2 13-8 13-16-9 2-13 8-13 16zM50 48c-9-2-13-8-13-16 9 2 13 8 13 16zM50 48c9-2 13-8 13-16-9 2-13 8-13 16zM50 66c-9-2-13-8-13-16 9 2 13 8 13 16zM50 66c9-2 13-8 13-16-9 2-13 8-13 16z"/>',
  scroll:'<path d="M26 12h36l12 12v62H26z"/><path d="M62 12v12h12M34 34h30M34 44h30M34 54h18"/><circle cx="62" cy="70" r="9" class="f"/><path d="M57 78l-4 14 9-5 9 5-4-14"/>',
  ship:'<path d="M14 64h72l-10 16H24z"/><path d="M50 64V12"/><path d="M50 16l24 42H50zM50 24L30 58h20"/><path d="M8 90q10-6 21 0t21 0 21 0 21 0"/>',
  coins:'<ellipse cx="38" cy="44" rx="20" ry="7"/><path d="M18 44v32a20 7 0 0 0 40 0V44M18 55a20 7 0 0 0 40 0M18 66a20 7 0 0 0 40 0"/><circle cx="72" cy="66" r="17"/><circle cx="72" cy="66" r="10"/>'
};
function icon(name){
  const p=ICONS[name];
  return p?`<svg class="bht-ico" viewBox="0 0 100 100" aria-hidden="true" focusable="false">${p}</svg>`:'';
}
/* animate: true builds the whole journey by itself on arrival. animate:
   'click' builds it one stop per click instead (Jeff, 2026-12-06): the slide
   opens on the first stop, each forward press (arrow, space, the deck's next
   button, the iPad remote) adds the next stop and then the result band, and
   only then does the deck move on. The stepper at the end of this file does
   the pressing. */
function journey(s){
  const t=s.template||{},st=arr(t.stops).slice(0,6),n=Math.max(1,st.length);
  const click=t.animate==='click'&&n>1;
  const an=click?' steps':t.animate&&n>1?' anim':'';
  const stop=(x,i)=>`<div class="st${x.key?' key':''}${click&&i===0?' on':''}" style="--i:${i}"><div class="ic">${icon(x.icon)||`<span class="no">${i+1}</span>`}</div>${x.step?`<div class="sp">${esc(x.step)}</div>`:''}<div class="nm">${esc(x.label)}</div>${x.text?`<p>${rich(x.text)}</p>`:''}</div>`;
  const result=t.result?`<div class="bht-jy-res${an}" style="--n:${n}"><span class="tg">${esc(t.resultLabel||'The result')}</span><p>${rich(t.result)}</p></div>`:'';
  return board('journey',themeOf(t,'dark'),pad(head(s)+grow(`<div class="bht-jy${an}"${click?' data-at="1"':''} style="--n:${n}${click?';--at:1':''}">${an?`<div class="trav" aria-hidden="true">${icon('cart')}</div>`:''}${st.map(stop).join('')}</div>`)+result+foot(s.footer),'tight'));
}
function causeFunnel(s){
  const t=s.template||{},G=arr(t.groups).slice(0,3);
  const rows=[];let at=0;
  const labels=G.map(g=>{
    const F=arr(g.factors).slice(0,Math.max(0,8-at)),from=at+1;
    F.forEach(f=>{rows.push(f);at++;});
    return F.length?`<div class="gl" style="grid-row:${from} / span ${F.length}"><b>${esc(g.label)}</b>${g.note?`<span>${rich(g.note)}</span>`:''}</div>`:'';
  }).join('');
  const N=Math.max(1,rows.length);
  const fx=rows.map((f,i)=>`<div class="fx" style="grid-row:${i+1}"><div class="in"><span class="n">${i+1}</span>${icon(f.icon)}<div class="w"><b>${rich(f.text)}</b>${f.gloss?`<span>${rich(f.gloss)}</span>`:''}</div></div></div>`).join('');
  const lines=`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${rows.map((_,i)=>{const y=((i+.5)/N*100).toFixed(2);return `<path d="M0 ${y} C55 ${y} 45 50 100 50"/>`;}).join('')}</svg>`;
  const src=t.source?`<div class="bht-cfn-src">${esc(t.source)}</div>`:'';
  const res=`<div class="bht-cfn-res">${t.resultLabel?`<span class="tg">${esc(t.resultLabel)}</span>`:''}<p>${rich(t.result)}</p>${t.resultNote?`<i>${rich(t.resultNote)}</i>`:''}</div>`;
  return board('cause-funnel',themeOf(t,'dark'),pad(head(s)+grow(`${src}<div class="bht-cfn"><div class="bht-cfn-list" style="grid-template-rows:repeat(${N},minmax(0,1fr))">${labels}${fx}</div><div class="bht-cfn-lines">${lines}</div>${res}</div>`)+foot(s.footer),'tight'));
}

/* ── round 13: five more ways to show many causes (Jeff, 2026-12-07) ──────

   The cause funnel put seven causes in one column, so each got a sliver of
   the board and its words came out at 18 design pixels, too small for the
   back of the room. These five spend the board differently, and every one
   reads the cause funnel's own data (groups of factors, each with text, an
   optional gloss and an optional icon, then result, resultLabel and
   resultNote), so a slide moves between all six by changing `kind` alone.

     cause-cards    a wall of big numbered cards; reveal: 'click' deals them
                    one per click, then the result
     cause-pillars  a building: the base group is the foundation, the other
                    causes are columns, the result is the roof they hold up
     cause-wheel    the result as a hub, every cause a spoke around it
     cause-gallery  one real picture per cause, captioned, the result as the
                    last tile; a cause with no picture shows its icon
     cause-map      a map down the left edge with a numbered pin per cause,
                    and the causes listed beside it with where each happened

   A factor may add `visual` (gallery), `place` (map) and `pin` (map: x and y
   are fractions of the map where the numbered pin sits; `to: [x, y]` draws a
   leader line to the spot it marks, so a pin can sit out in the sea instead
   of covering a town). Up to eight causes, as in the funnel. */
function causesOf(t){
  const out=[],G=arr(t.groups).slice(0,3);
  G.forEach((g,gi)=>arr(g.factors).forEach(f=>{if(out.length<8)out.push(Object.assign({},f,{g:gi,gl:g.label||''}));}));
  return {G,C:out};
}
function causeResult(t,cls){
  if(!t.result)return '';
  return `<div class="${cls}">${t.resultLabel?`<span class="tg">${esc(t.resultLabel)}</span>`:''}<div class="rt"><p>${rich(t.result)}</p>${t.resultNote?`<i>${rich(t.resultNote)}</i>`:''}</div></div>`;
}
function causeKey(G){
  return G.length>1?`<div class="bht-ck">${G.map((g,i)=>`<span class="g${i}"><i></i>${esc(g.label)}</span>`).join('')}</div>`:'';
}
function causeCards(s){
  const t=s.template||{},{G,C}=causesOf(t),n=Math.max(1,C.length);
  const click=t.reveal==='click'&&n>1;
  const card=(c,i)=>`<div class="st g${c.g}${click&&i===0?' on':''}" style="--i:${i}"><div class="top"><span class="n">${i+1}</span>${icon(c.icon)}</div><b>${rich(c.text)}</b>${c.gloss?`<span>${rich(c.gloss)}</span>`:''}</div>`;
  const total=n+(t.result?1:0),cols=total<=4?total:Math.ceil(total/2);
  const res=causeResult(t,`res${click?' bht-steps-res steps':''}`);
  const src=t.source?`<div class="bht-cause-src">${esc(t.source)}</div>`:'';
  return board('cause-cards',themeOf(t,'dark'),pad(`<div class="bht-cause-head">${head(s)}${causeKey(G)}</div>`+src+grow(`<div class="bht-ccd${click?' bht-steps steps':''}"${click?' data-at="1"':''} style="--cols:${cols}">${C.map(card).join('')}${res}</div>`)+foot(s.footer),'tight'));
}
function causePillars(s){
  const t=s.template||{},G=arr(t.groups).slice(0,3);
  const base=Math.max(0,Math.min(G.length-1,num(t.base,0)));
  let k=0;const numbered=G.map((g,gi)=>arr(g.factors).slice(0,gi===base?3:6).map(f=>Object.assign({},f,{g:gi,no:++k})));
  const ground=numbered[base]||[],cols=numbered.filter((_,gi)=>gi!==base).flat().slice(0,6);
  const colsLabel=G.filter((_,gi)=>gi!==base).map(g=>g.label).filter(Boolean).join(' · ');
  const pillar=c=>`<div class="col g${c.g}"><div class="cap"></div><div class="shaft"><div class="hd"><span class="n">${c.no}</span>${icon(c.icon)}</div><b>${rich(c.text)}</b>${c.gloss?`<span>${rich(c.gloss)}</span>`:''}</div><div class="foot"></div></div>`;
  const slab=c=>`<div class="sl"><span class="n">${c.no}</span>${icon(c.icon)}<div><b>${rich(c.text)}</b>${c.gloss?`<span>${rich(c.gloss)}</span>`:''}</div></div>`;
  const g0=G[base]||{};
  return board('cause-pillars',themeOf(t,'dark'),pad(head(s)+grow(`<div class="bht-pl">
    <div class="roof"><div class="ped">${t.resultLabel?`<span>${esc(t.resultLabel)}</span>`:''}</div><div class="ent"><p>${rich(t.result)}</p>${t.resultNote?`<i>${rich(t.resultNote)}</i>`:''}</div></div>
    ${colsLabel?`<div class="lbl">${esc(colsLabel)}</div>`:''}
    <div class="cols" style="--n:${Math.max(1,cols.length)}">${cols.map(pillar).join('')}</div>
    <div class="base g${base}">${g0.label?`<div class="bl"><b>${esc(g0.label)}</b>${g0.note?`<span>${rich(g0.note)}</span>`:''}</div>`:''}<div class="slabs" style="--n:${Math.max(1,ground.length)}">${ground.map(slab).join('')}</div></div>
  </div>`)+foot(s.footer),'tight'));
}
function causeWheel(s){
  const t=s.template||{},{G,C}=causesOf(t),n=Math.max(1,C.length);
  const at=i=>{const a=(-90+i*360/n)*Math.PI/180;return [50+Math.cos(a)*35.5,50+Math.sin(a)*39];};
  const spokes=C.map((_,i)=>{const [x,y]=at(i);return `<line x1="${x.toFixed(2)}" y1="${y.toFixed(2)}" x2="50" y2="50"/>`;}).join('');
  const nodes=C.map((c,i)=>{const [x,y]=at(i);return `<div class="nd g${c.g}" style="left:${x.toFixed(2)}%;top:${y.toFixed(2)}%"><span class="n">${i+1}</span><b>${rich(c.text)}</b></div>`;}).join('');
  return board('cause-wheel',themeOf(t,'dark'),pad(head(s)+grow(`<div class="bht-wh">${causeKey(G)}<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${spokes}</svg><div class="hub">${t.resultLabel?`<span class="tg">${esc(t.resultLabel)}</span>`:''}<p>${rich(t.result)}</p>${t.resultNote?`<i>${rich(t.resultNote)}</i>`:''}</div>${nodes}</div>`)+foot(s.footer),'tight'));
}
function causeGallery(s){
  const t=s.template||{},{C}=causesOf(t);
  const total=C.length+(t.result?1:0)||1;
  const cols=total<=4?total:Math.ceil(total/2);
  const tile=(c,i)=>`<div class="tl g${c.g}">${c.visual&&c.visual.url?frame(c.visual,'',{tagPos:'tr'}):`<div class="noimg">${icon(c.icon)}</div>`}<div class="cap"><span class="n">${i+1}</span><div><b>${rich(c.text)}</b>${c.gloss?`<span>${rich(c.gloss)}</span>`:''}</div></div></div>`;
  return board('cause-gallery',themeOf(t,'dark'),pad(head(s)+grow(`<div class="bht-gl" style="--cols:${cols}">${C.map(tile).join('')}${causeResult(t,'tl res')}</div>`)+foot(s.footer),'tight'));
}
function causeMap(s){
  const t=s.template||{},{C}=causesOf(t),v=t.visual||{};
  const ratio=Math.max(.4,Math.min(1.4,num(v.ratio,.77)));
  const pt=p=>[Math.max(0,Math.min(1,num(p&&p[0],.5)))*100,Math.max(0,Math.min(1,num(p&&p[1],.5)))*100];
  const pinned=C.map((c,i)=>Object.assign({},c,{no:i+1})).filter(c=>c.pin);
  const leaders=pinned.filter(c=>Array.isArray(c.pin.to)).map(c=>{const [x1,y1]=pt([c.pin.x,c.pin.y]),[x2,y2]=pt(c.pin.to);return `<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}"/>`;}).join('');
  const dots=pinned.filter(c=>Array.isArray(c.pin.to)).map(c=>{const [x,y]=pt(c.pin.to);return `<i class="dt" style="left:${x.toFixed(2)}%;top:${y.toFixed(2)}%"></i>`;}).join('');
  const pins=pinned.map(c=>{const [x,y]=pt([c.pin.x,c.pin.y]);return `<span class="pn g${c.g}" style="left:${x.toFixed(2)}%;top:${y.toFixed(2)}%">${c.no}</span>`;}).join('');
  const rows=C.map((c,i)=>`<div class="rw g${c.g}"><span class="n">${i+1}</span><div><b>${rich(c.text)}</b>${c.place?`<span>${rich(c.place)}</span>`:''}</div></div>`).join('');
  return board('cause-map',themeOf(t,'dark'),`<div class="bht-cm"><div class="map" style="aspect-ratio:${ratio}">${pic(Object.assign({},v),{fit:'contain',placeholder:'Add a map'})}<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${leaders}</svg>${dots}${pins}${tag(v,'bl')}</div>${pad(head(s)+grow(`<div class="bht-cm-list">${rows}</div>`)+causeResult(t,'bht-cm-res')+foot(s.footer),'tight side')}</div>`);
}

/* ── round 14: cinematic scenes (Jeff, 2026-12-11) ───────────────────────
   Ten layouts built around a photorealistic historical reconstruction, in the
   look of the Unit 4 decks, made for Topic 6.2. The picture carries the room
   into the moment; the words on top of it carry the history. Every one of
   them works with a real source just as well, and a real object outranks an
   AI scene wherever one exists. An AI picture still prints the house label,
   once per frame, or once for a set of small frames that are all AI (a
   mosaic, a matrix), where a label per frame would not fit. */

/* One house label for a set of small frames, only when every picture in the
   set is AI: on a mix, one label would be false for some of them, so each
   frame keeps its own. */
function setTag(vs,cls){
  const v=arr(vs).filter(x=>x&&x.url);
  return v.length&&v.every(x=>x.ai)?`<span class="bht-tag bht-ai ${cls}">${LABEL}</span>`:'';
}

/* The scene fills the board, and the story runs along the bottom like a
   film's lower third: title, then two to five dated beats left to right.
   `inset` pins a small real object in the top corner, for the moment the
   scene grew out of (Topic 6.2 sets the Dutch East India Company's warehouse
   beside the proclamation that ended company rule in India). */
function cineLower(s){
  const t=s.template||{},B=arr(t.beats||t.steps).slice(0,5),n=Math.max(1,B.length);
  const I=t.inset||{};
  const inset=I.visual&&I.visual.url?`<div class="bht-cl-inset">${frame(I.visual,'bht-cl-in',{tagPos:'bl'})}${I.caption?`<p>${esc(I.caption)}</p>`:''}</div>`:'';
  const beats=B.map(b=>`<div class="bht-cl-beat${b.key?' key':''}"><span>${esc(b.label)}</span><p>${rich(b.text)}</p></div>`).join('');
  const size=n>=5?17:n===4?18:20;
  return board('cine-lower','dark',`${frame(t.visual,'bht-full',{tagPos:inset?'tl':'tr',placeholder:'Add the scene'})}<div class="bht-cl-veil"></div>${inset}<div class="bht-cl-band">${eyebrow(s)}${title(s)}<div class="bht-cl-beats" style="grid-template-columns:repeat(${n},minmax(0,1fr));--cl:${size}">${beats}</div>${foot(s.footer)}</div>`);
}

/* Power changes hands: the scene across the top, then who held it, the act
   that moved it (a date over an arrow) and who held it after, with what the
   change shows underneath. For a transfer by law, sale or treaty. */
function cineHandover(s){
  const t=s.template||{},F=t.from||{},A=t.act||{},T=t.to||{};
  const side=(x,c)=>`<div class="bht-ch-side ${c}"><span class="tg">${esc(x.tag)}</span><b class="nm">${rich(x.name)}</b>${x.text?`<p>${rich(x.text)}</p>`:''}</div>`;
  const act=`<div class="bht-ch-act"><span class="dt">${esc(A.date)}</span><i class="ln"></i>${A.text?`<p>${rich(A.text)}</p>`:''}</div>`;
  const proves=t.proves?`<div class="bht-ch-proves"><span>${esc(t.provesLabel||'What it shows')}</span><p>${rich(t.proves)}</p></div>`:'';
  return board('cine-handover','dark',`<div class="bht-ch"><div class="bht-ch-pic">${frame(t.visual,'bht-full',{tagPos:'tr',placeholder:'Add the moment power changed hands'})}<div class="bht-ch-veil"></div><div class="bht-ch-head">${eyebrow(s)}${title(s)}</div></div><div class="bht-ch-bar">${side(F,'from')}${act}${side(T,'to')}</div>${proves}</div>`);
}

/* Two scenes side by side, each named, and the comparison read across them
   row by row, the category in the middle. The two pictures make the two
   cases concrete; the middle column keeps the questions the same. */
function cineMirror(s){
  const t=s.template||{},L=t.left||{},R=t.right||{};
  const pic=(x,c)=>`<div class="bht-cmr-pic ${c}">${frame(x.visual,'bht-full',{tagPos:'tl',placeholder:'Add a scene'})}<div class="bht-cmr-name">${esc(x.name)}</div></div>`;
  const rows=arr(t.rows).slice(0,4).map(r=>`<div class="bht-cmr-row"><p class="l">${rich(r.left)}</p><span class="m">${esc(r.label)}</span><p class="r">${rich(r.right)}</p></div>`).join('');
  return board('cine-mirror','dark',pad(head(s)+`<div class="bht-cmr-pics">${pic(L,'l')}${pic(R,'r')}</div><div class="bht-cmr-rows">${rows}</div>`+foot(s.footer),'tight'));
}

/* One pattern, two to four cases, each a tall scene with its name, a short
   note and up to four items over the bottom of the picture, and the pattern
   they share stated once above them. */
function cineTrio(s){
  const t=s.template||{},P=arr(t.panels).slice(0,4),n=Math.max(1,P.length);
  const claim=t.claim?`<div class="bht-ct-claim"><span>${esc(t.claimLabel||'The pattern')}</span><p>${rich(t.claim)}</p></div>`:'';
  const panels=P.map(p=>`<div class="bht-ct-p">${frame(p.visual,'bht-full',{tagPos:'tl',placeholder:'Add a scene'})}<div class="bht-ct-veil"></div><div class="bht-ct-copy"><b>${esc(p.label)}</b>${p.note?`<span>${esc(p.note)}</span>`:''}${arr(p.items).length?`<ul>${arr(p.items).slice(0,4).map(i=>`<li>${rich(i)}</li>`).join('')}</ul>`:''}</div></div>`).join('');
  return board('cine-trio','dark',pad(head(s)+claim+`<div class="bht-ct" style="grid-template-columns:repeat(${n},minmax(0,1fr))">${panels}</div>`+foot(s.footer),'tight'));
}

/* A chain of causes laid over the scene it produced: up to five linked cards
   along the bottom, each link a word (and, so, helped by), the last card the
   result. The title sits in the sky, so pick a picture with room at the top. */
function cineChain(s){
  const t=s.template||{},S=arr(t.steps).slice(0,5),L=arr(t.links),n=Math.max(1,S.length);
  let cells='';
  S.forEach((x,i)=>{
    cells+=`<div class="bht-cc-card${x.key?' key':''}"><span>${esc(x.label)}</span><p>${rich(x.text)}</p></div>`;
    if(i<n-1)cells+=`<div class="bht-cc-link"><i></i><em>${esc(L[i]||'then')}</em></div>`;
  });
  const cols=S.map((_,i)=>i<n-1?'minmax(0,1fr) calc(76*var(--u))':'minmax(0,1fr)').join(' ');
  return board('cine-chain','dark',`${frame(t.visual,'bht-full',{tagPos:'tr',placeholder:'Add the scene'})}<div class="bht-cc-top"></div><div class="bht-cc-head">${eyebrow(s)}${title(s)}</div><div class="bht-cc-veil"></div><div class="bht-cc-band"><div class="bht-cc" style="grid-template-columns:${cols}">${cells}</div>${foot(s.footer)}</div>`);
}

/* A comparison matrix whose rows each open with a small scene, so a room that
   retells the topic from memory has a picture to hang each row on. Up to six
   rows and three columns, and a result row across the bottom. Give every row
   a picture of the same kind: all AI scenes share one label, under the table. */
function cineMatrix(s){
  const t=s.template||{},C=arr(t.columns).slice(0,3),R=arr(t.rows).slice(0,6),n=Math.max(1,C.length);
  const one=setTag(R.map(r=>r.visual),'bht-cmx-tag');
  const heads=`<div class="bht-cmx-row hd"><div></div>${C.map(c=>`<div class="c">${esc(c.name)}</div>`).join('')}</div>`;
  const rows=R.map(r=>`<div class="bht-cmx-row"><div class="lab">${r.visual&&r.visual.url?frame(r.visual,'bht-cmx-th',{noTag:!!one,tagPos:'tl'}):''}<b>${esc(r.label)}</b></div>${C.map((_,i)=>`<p class="c">${rich(arr(r.cells)[i])}</p>`).join('')}</div>`).join('');
  const res=t.result?`<div class="bht-cmx-res"><span>${esc(t.result.label)}</span><p>${rich(t.result.text)}</p></div>`:'';
  return board('cine-matrix','dark',pad(head(s)+grow(`<div class="bht-cmx" style="--n:${n}">${heads}${rows}${one}</div>`)+res+foot(s.footer),'tight'));
}

/* A voice over the scene: a primary source's own words, large, on the dark
   side of the picture, with who said it, when, and one question to read it
   with. Quote only what a source says, word for word. `side: 'right'` sets the
   words on the right, for a scene whose subject stands on the left. The
   picture's label sits at the top: the full-screen button covers the bottom
   right corner. `caption` names the scene when its date or place differs from
   the quotation's. */
function cineQuote(s){
  const t=s.template||{};
  const who=t.who?`<div class="bht-cq-who"><b>${esc(t.who)}</b>${t.when?`<span>${esc(t.when)}</span>`:''}</div>`:'';
  const right=t.side==='right';
  // A picture may move its own label: the full-screen button sits bottom right, so the default is top right.
  const tagPos=(t.visual&&t.visual.tagPos)||(right?'bl':'tr');
  return board('cine-quote','dark',`${frame(t.visual,'bht-full',{tagPos,placeholder:'Add the scene'})}<div class="bht-cq-veil${right?' r':''}"></div><div class="bht-cq${right?' r':''}">${eyebrow(s)}${title(s)}<div class="bht-cq-mk" aria-hidden="true">&ldquo;</div><blockquote><p>${rich(t.quote)}</p></blockquote>${who}${t.question?`<p class="bht-cq-q">${rich(t.question)}</p>`:''}</div>${t.caption?`<span class="bht-tag bht-src ${right?'tl':'bl'}">${esc(t.caption)}</span>`:''}`);
}

/* A wide scene as a banner across the top, carrying the title, over a ledger
   that sets two sides against each other row by row: what one side gave up,
   what the other took. */
function cineBanner(s){
  const t=s.template||{},L=t.left||{},R=t.right||{};
  const rows=arr(t.rows).slice(0,4).map(r=>`<div class="bht-cb-row"><span class="m">${esc(r.label)}</span><p class="l">${rich(r.left)}</p><p class="r">${rich(r.right)}</p></div>`).join('');
  return board('cine-banner','dark',`<div class="bht-cb-pic">${frame(t.visual,'bht-full',{tagPos:'tr',placeholder:'Add a wide scene'})}<div class="bht-cb-veil"></div><div class="bht-cb-head">${eyebrow(s)}${title(s)}</div></div><div class="bht-cb-body">${grow(`<div class="bht-cb"><div class="bht-cb-row hd"><span></span><p class="l">${esc(L.name)}</p><p class="r">${esc(R.name)}</p></div>${rows}</div>`)}${foot(s.footer)}</div>`);
}

/* Many roads, one set of questions: a mosaic of up to six scenes, each with a
   short label, beside a card that holds the title and up to four numbered
   lines. For a preview of every case a lesson will visit, before it visits
   them. The last scene widens to fill a short row. */
function cineMosaic(s){
  const t=s.template||{},T=arr(t.tiles).slice(0,6),n=Math.max(1,T.length),cols=n<=4?2:3,rows=Math.ceil(n/cols);
  /* Every tile carries its own label: one label in a corner of a mosaic
     reads as belonging to that tile alone (6.2 review pass 4). */
  const one='';
  const span=n%cols?cols-(n%cols)+1:1;
  const tiles=T.map((x,i)=>`<div class="bht-cmo-tile"${i===n-1&&span>1?` style="grid-column:span ${span}"`:''}>${frame(x.visual,'bht-full',{noTag:!!one,tagPos:'tl',placeholder:' '})}${x.label?`<div class="lb">${esc(x.label)}</div>`:''}</div>`).join('');
  const L=arr(t.lines||t.steps).slice(0,4);
  const lines=L.map((x,i)=>`<li${x.key?' class="key"':''}><span>${esc(x.label||String(i+1))}</span><p>${rich(x.text)}</p></li>`).join('');
  return board('cine-mosaic','dark',`<div class="bht-cmo"><div class="bht-cmo-card">${eyebrow(s)}${title(s)}${sub(s)}${L.length?`<ol>${lines}</ol>`:''}${foot(s.footer)}</div><div class="bht-cmo-grid" style="grid-template-columns:repeat(${cols},minmax(0,1fr));grid-template-rows:repeat(${rows},minmax(0,1fr))">${tiles}${one}</div></div>`);
}

/* Contextualization drawn as what it is: the event, with its picture, sits
   inside a larger frame that is the bigger story, and beside them the
   connection and what it explains. Skill 4.B in one shape. An optional `caption` says what the picture
   is when it is not a picture of the event itself. */
function cineContext(s){
  const t=s.template||{},E=t.event||{},B=t.bigger||{},C=t.connect||{},S=t.so||{};
  const outer=`<div class="bht-cxt-outer"><div class="bht-cxt-big"><span>${esc(B.label||'The bigger story')}</span><p>${rich(B.text)}</p></div><div class="bht-cxt-inner">${t.caption?`<div class="bht-cxt-fig">${frame(t.visual,'bht-cxt-pic',{tagPos:'tl',placeholder:'Add the event'})}<p>${esc(t.caption)}</p></div>`:frame(t.visual,'bht-cxt-pic',{tagPos:'tl',placeholder:'Add the event'})}<div class="bht-cxt-ev"><span>${esc(E.label||'The event')}</span><p>${rich(E.text)}</p></div></div></div>`;
  const right=`<div class="bht-cxt-link"><div class="card"><span>${esc(C.label||'Connect')}</span><p>${rich(C.text)}</p></div><i class="dn"></i><div class="card key"><span>${esc(S.label||'So')}</span><p>${rich(S.text)}</p></div></div>`;
  return board('cine-context','dark',pad(head(s)+grow(`<div class="bht-cxt">${outer}${right}</div>`)+foot(s.footer),'tight'));
}

/* ── round 15: who moved, and why (Jeff, 2026-12-14) ─────────────────────
   Five layouts made for Topic 6.6, the causes of migration, and built to
   serve any topic about people or goods on the move: flows sized by how many
   went, the push and pull on one journey, a round trip, the fine print of a
   contract, and a station departure board for retelling who went where and
   who decided. Migration tones are shared with the 6.6 map: blue for those
   who chose, bronze for a contract, plum for the enslaved, slate for the
   sentenced. */

const MOVE_TONES={chose:'Chose to go',contract:'A contract',enslaved:'Enslaved',sentenced:'Sentenced',mixed:'Chose and bound, together'};
const moveTone=v=>Object.prototype.hasOwnProperty.call(MOVE_TONES,v)?v:'chose';

/* Who went where, and how many: each flow is one row on the left (who, with
   a short note such as the dates and the number), drawn as a ribbon to its
   destination on the right. Ribbon width follows `weight`; the thinnest are
   drawn at a minimum width so they stay visible, which the scale note says.
   Up to seven flows and five destinations. Order the flows so that ribbons
   to the same place sit together, and few will cross. */
function flowRibbons(s){
  const t=s.template||{},F=arr(t.flows).slice(0,7),n=Math.max(1,F.length);
  const W=1160,H=410,X0=266,X1=884;
  const dest=[];F.forEach(f=>{const k=String(f.to||'');if(k&&dest.indexOf(k)<0)dest.push(k);});
  const D=dest.slice(0,5),m=Math.max(1,D.length);
  const notes=t.destinations||{};
  const max=Math.max(1,...F.map(f=>num(f.weight,1)));
  const yo=i=>Math.round(H*(i+.5)/n),yd=j=>Math.round(H*(j+.5)/m);
  const wd=f=>Math.max(5,Math.round(30*num(f.weight,1)/max));
  let paths='',left='',right='';
  F.forEach((f,i)=>{
    const j=Math.max(0,D.indexOf(String(f.to||''))),a=yo(i),b=yd(j),mid=Math.round((X0+X1)/2);
    const tone=moveTone(f.tone);
    paths+=`<path class="rb ${tone}" d="M${X0} ${a} C ${mid} ${a}, ${mid} ${b}, ${X1} ${b}" stroke-width="${wd(f)}"/><circle class="nd ${tone}" cx="${X0}" cy="${a}" r="6"/>`;
    left+=`<div class="bht-fr-o" style="top:calc(${a-30}*var(--u))"><b>${esc(f.from)}</b>${f.note?`<span>${esc(f.note)}</span>`:''}</div>`;
  });
  D.forEach((d,j)=>{
    const b=yd(j);
    paths+=`<rect class="dn" x="${X1}" y="${b-22}" width="8" height="44" rx="3"/>`;
    right+=`<div class="bht-fr-d" style="top:calc(${b-30}*var(--u))"><b>${esc(d)}</b>${notes[d]?`<span>${esc(notes[d])}</span>`:''}</div>`;
  });
  const used=[];F.forEach(f=>{const k=moveTone(f.tone);if(used.indexOf(k)<0)used.push(k);});
  const legend=`<div class="bht-fr-key">${used.map(k=>`<span class="${k}"><i></i>${esc((t.tones||{})[k]||MOVE_TONES[k])}</span>`).join('')}<em>${esc(t.scaleNote||'Width shows how many went. The thinnest are drawn wider so they show.')}</em></div>`;
  return board('flow-ribbons','dark',pad(head(s)+`<div class="bht-fr"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${paths}</svg>${left}${right}</div>`+legend+foot(s.footer),'tight'));
}

/* One journey, three forces: what pushed people out on the left, what pulled
   them in on the right, and between them the way they went (the ship, the
   railway, the contract) over a long arrow. A scene can sit behind the whole
   slide, darkened, so the room sees the moment while it reads the forces.
   Up to four pushes and four pulls; `who` names who decided to go. */
function pushPull(s){
  const t=s.template||{},P=arr(t.push).slice(0,4),L=arr(t.pull).slice(0,4),W=t.way||{};
  const list=(x,c)=>x.map(i=>`<li class="${c}"><p>${rich(typeof i==='string'?i:i.text)}</p></li>`).join('');
  const col=(c,lab,place,items)=>`<div class="bht-pp-col ${c}"><div class="bht-pp-hd"><span>${esc(lab)}</span>${place?`<b>${esc(place)}</b>`:''}</div><ul>${list(items,c)}</ul></div>`;
  const chips=arr(W.chips).slice(0,3).map(c=>`<span>${esc(c)}</span>`).join('');
  const way=`<div class="bht-pp-way"><span class="lab">${esc(W.label||'The way')}</span><b>${rich(W.text)}</b><i class="ar"></i>${chips?`<div class="ch">${chips}</div>`:''}</div>`;
  const who=t.who?`<div class="bht-pp-who"><span>${esc(t.whoLabel||'Who decided')}</span><p>${rich(t.who)}</p></div>`:'';
  const bg=t.visual&&t.visual.url?`${frame(t.visual,'bht-full',{tagPos:'tr'})}<div class="bht-pp-veil"></div>`:'';
  return board('push-pull','dark',bg+pad(head(s)+grow(`<div class="bht-pp">${col('push',t.pushLabel||'Push',t.from,P)}${way}${col('pull',t.pullLabel||'Pull',t.to,L)}</div>`)+who+foot(s.footer),'tight'));
}

/* A round trip: home on the left, the place of work on the right, the trip
   out along the upper arc and the trip home along the lower one, each with
   its own why and when. For migration that ran both ways, seasonal or
   return. Chips underneath name other cases that ran the same way. */
function roundTrip(s){
  const t=s.template||{},A=t.home||{},B=t.away||{},O=t.out||{},R=t.back||{};
  const node=(x,c)=>`<div class="bht-rtp-node ${c}"><span>${esc(x.tag||(c==='a'?'Home':'Work'))}</span><b>${esc(x.name)}</b>${x.note?`<p>${rich(x.note)}</p>`:''}</div>`;
  const leg=(x,c,def)=>`<div class="bht-rtp-leg ${c}"><span>${esc(x.label||def)}</span><p>${rich(x.text)}</p></div>`;
  const svg=`<svg viewBox="0 0 1160 330" preserveAspectRatio="none" aria-hidden="true"><defs><marker id="bht-rtp-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#c9a46a"/></marker></defs><path class="o" d="M232 140 C 450 8, 710 8, 928 140" marker-end="url(#bht-rtp-ah)"/><path class="r" d="M928 190 C 710 322, 450 322, 232 190" marker-end="url(#bht-rtp-ah)"/></svg>`;
  const chips=arr(t.chips).slice(0,4);
  const also=chips.length?`<div class="bht-rtp-also"><span>${esc(t.chipsLabel||'Also both ways')}</span>${chips.map(c=>`<b>${rich(c)}</b>`).join('')}</div>`:'';
  return board('round-trip','dark',pad(head(s)+grow(`<div class="bht-rtp">${svg}${node(A,'a')}${node(B,'b')}${leg(O,'o','Out')}${leg(R,'r','Home')}</div>`)+also+foot(s.footer),'tight'));
}

/* The fine print: a document's own clauses on paper at the left, each read
   in the margin beside it, and, last, what the document leaves out, set as
   an empty dashed clause with its note. `quoted: true` says the clauses are
   word for word (an ellipsis marks a cut); otherwise the label says they are
   summarized, so a paraphrase never passes for the source. Up to five
   clauses. */
function finePrint(s){
  const t=s.template||{},C=arr(t.clauses).slice(0,5),M=t.missing;
  const how=t.quoted?'Quoted word for word':'Summarized, not quoted';
  let rows=`<div class="bht-fp-row hd"><div class="doc"><b>${esc(t.docTitle||'The document')}</b><span>${esc(how)}</span></div><i></i><div class="nt hd">${esc(t.notesLabel||'Read it')}</div></div>`;
  C.forEach(c=>{rows+=`<div class="bht-fp-row${c.key?' key':''}"><div class="doc"><em>${esc(c.n)}</em><p>${rich(c.text)}</p></div><i></i><div class="nt"><p>${rich(c.note)}</p></div></div>`;});
  if(M)rows+=`<div class="bht-fp-row miss"><div class="doc"><em>?</em><p>${rich(M.text||'Nothing here.')}</p></div><i></i><div class="nt"><span>${esc(M.label||'What it leaves out')}</span><p>${rich(M.note)}</p></div></div>`;
  if(t.source)rows+=`<div class="bht-fp-row src"><div class="doc"><p>${esc(t.source)}</p></div><i></i><div></div></div>`;
  const wideN=C.some(c=>String(c.n||'').length>4); /* a word label ("Preamble", "Sec. 14") needs a wider column than "4." (6.7, 2026-12-15) */
  const roomy=C.length+(M?1:0)<=3; /* three rows or fewer leave room for a source line the back of the room can read (8.1, 2026-12-30); 6.7's five do not */
  const large=C.length<=3&&!M; /* three clauses and nothing left out: the board has height to spare, so the words can be bigger (8.2, 2026-12-30) */
  return board('fine-print','dark',pad(head(s)+grow(`<div class="bht-fp${wideN?' wide-n':''}${roomy?' roomy':''}${large?' large':''}">${rows}</div>`)+foot(s.footer),'tight'));
}

/* A station departure board for retelling a topic: one row per group of
   travelers, with where they went, the push, the pull, a status that says
   who decided (chose, contract, sentenced, enslaved) and whether many came
   home. Built for the retelling slide; up to six rows. */
function departureBoard(s){
  const t=s.template||{},R=arr(t.rows).slice(0,6),H=t.headers||{};
  const hd=['who','route','push','pull','status','home'].map(k=>`<div class="h">${esc(H[k]||{who:'Who',route:'From → To',push:'Push',pull:'Pull',status:'Who decided',home:'Came home?'}[k])}</div>`).join('');
  const rows=R.map(r=>{const tone=moveTone(r.status);return `<div class="bht-db-row"><div class="c who">${esc(r.who)}</div><div class="c rt"><span>${esc(r.from)} <i>→</i> ${esc(r.to)}</span></div><div class="c">${rich(r.push)}</div><div class="c">${rich(r.pull)}</div><div class="c st"><em class="${tone}">${esc(r.statusText||MOVE_TONES[tone])}</em></div><div class="c hm">${esc(r.home)}</div></div>`;}).join('');
  const clock=t.board?`<div class="bht-db-top"><span>${esc(t.board)}</span><i></i></div>`:'';
  return board('departure-board','dark',pad(head(s)+grow(`<div class="bht-db">${clock}<div class="bht-db-row hd">${hd}</div>${rows}</div>`)+foot(s.footer),'tight'));
}

/* ── round 16: both ends of the journey (Topic 6.7) ────────────────────── */

/* Role swap: the jobs that moved from one person to another when the first
   one left. One row per job, the job in the middle, who did it before on the
   left (dimmed) and who did it after on the right (lit), and, underneath,
   what did not change. Built for KC-5.4.III.A; up to five jobs. */
function roleSwap(s){
  const t=s.template||{},J=arr(t.jobs).slice(0,5),B=t.before||{},A=t.after||{};
  const hd=`<div class="bht-rs-row hd"><div class="b"><span>${esc(B.label||'Before')}</span><b>${esc(B.who)}</b></div><div class="j"><span>${esc(t.jobsLabel||'The job')}</span></div><div class="a"><span>${esc(A.label||'After')}</span><b>${esc(A.who)}</b></div></div>`;
  const rows=J.map(j=>`<div class="bht-rs-row"><div class="b"><p>${rich(j.before)}</p></div><div class="j"><b>${esc(j.job)}</b><i></i></div><div class="a"><p>${rich(j.after)}</p></div></div>`).join('');
  const kept=t.kept?`<div class="bht-rs-kept"><span>${esc(t.keptLabel||'What did not change')}</span><p>${rich(t.kept)}</p></div>`:'';
  const place=t.place?`<div class="bht-rs-place">${esc(t.place)}</div>`:'';
  return board('role-swap','dark',pad(head(s)+grow(`<div class="bht-rs">${place}${hd}${rows}</div>`)+kept+foot(s.footer),'tight'));
}

/* Main street: an enclave drawn as a row of storefronts. Each front is one
   institution, with the need it met for a newcomer and the piece of home it
   carried. The street's name runs along the curb. Built for KC-5.4.III.B;
   three to five fronts, each about ten words a line. */
function mainStreet(s){
  const t=s.template||{},F=arr(t.fronts).slice(0,5);
  const fronts=F.map((f,i)=>`<div class="bht-ms-front t${i%4}"><div class="aw"></div><div class="sg"><b>${esc(f.name)}</b></div><div class="bd"><div class="ln"><span>${esc(t.needLabel||'The need')}</span><p>${rich(f.need)}</p></div><div class="ln c"><span>${esc(t.carriedLabel||'Carried from home')}</span><p>${rich(f.carried)}</p></div></div><div class="dr"></div></div>`).join('');
  const curb=`<div class="bht-ms-curb"><b>${esc(t.street||'Main street')}</b>${t.place?`<span>${esc(t.place)}</span>`:''}</div>`;
  return board('main-street','dark',pad(head(s)+grow(`<div class="bht-ms"><div class="bht-ms-row" style="grid-template-columns:repeat(${Math.max(1,F.length)},minmax(0,1fr))">${fronts}</div>${curb}</div>`)+foot(s.footer),'tight'));
}

/* Brick wall: laws laid as bricks, oldest at the bottom, the wall growing
   course by course. Each brick has its year, place, the law's name and what
   it did; a brick marked key is lit. A note beside the wall names who it was
   built against. Built for KC-5.4.III.C; two to eight bricks, two a course. */
function brickWall(s){
  const t=s.template||{},B=arr(t.bricks).slice(0,8);
  const courses=[];for(let i=0;i<B.length;i+=2)courses.push(B.slice(i,i+2));
  const brick=b=>`<div class="bht-bw-brick${b.key?' key':''}"><em>${esc(b.year)}</em><div><span>${esc(b.place)}</span><b>${esc(b.law)}</b><p>${rich(b.did)}</p></div></div>`;
  const wall=courses.map((c,i)=>`<div class="bht-bw-course${i%2?' off':''}">${c.map(brick).join('')}</div>`).reverse().join('');
  const side=t.against?`<div class="bht-bw-side"><span>${esc(t.againstLabel||'Built against')}</span><p>${rich(t.against)}</p>${t.arrow?`<p class="up">${rich(t.arrow)}</p>`:''}</div>`:'';
  return board('brick-wall','dark',pad(head(s)+grow(`<div class="bht-bw"><div class="bht-bw-wall">${wall}<div class="bht-bw-ground">${esc(t.ground||'Oldest at the bottom')}</div></div>${side}</div>`)+foot(s.footer),'tight'));
}

/* Feedback loop: three to five developments on a ring, each arrow saying
   how one fed the next, back round to the first. The middle names what the
   loop shows. Built for 5.B, Making Connections, when the connection runs
   both ways. Each node: a tag (a Key Concept code or a place), a name, and
   about twelve words. */
function feedbackLoop(s){
  const t=s.template||{},N=arr(t.nodes).slice(0,5),n=Math.max(3,N.length);
  const W=1160,H=440,cx=W/2,cy=H/2,rx=430,ry=160;
  const at=i=>{const a=-Math.PI/2+2*Math.PI*i/n;return [cx+rx*Math.cos(a),cy+ry*Math.sin(a)];};
  let arcs='',nodes='';
  N.forEach((x,i)=>{
    const [x1,y1]=at(i),[x2,y2]=at((i+1)%n);
    const mx=(x1+x2)/2,my=(y1+y2)/2,ox=(mx-cx)*.22,oy=(my-cy)*.22;
    const qx=mx+ox,qy=my+oy,pt=u=>[(1-u)*(1-u)*x1+2*(1-u)*u*qx+u*u*x2,(1-u)*(1-u)*y1+2*(1-u)*u*qy+u*u*y2];
    const inBox=(p,bx,by)=>Math.abs(p[0]-bx)<162&&Math.abs(p[1]-by)<70;
    let u0=0,u1=1;while(u0<.5&&inBox(pt(u0),x1,y1))u0+=.01;while(u1>.5&&inBox(pt(u1),x2,y2))u1-=.01;
    const seg=[];for(let k=0;k<=24;k++){const p=pt(u0+(u1-u0)*k/24);seg.push(`${p[0].toFixed(1)} ${p[1].toFixed(1)}`);}
    arcs+=`<path d="M${seg.join(' L')}" marker-end="url(#bht-fb-ah)"/>`;
    nodes+=`<div class="bht-fb-node${x.key?' key':''}" style="left:calc(${(x1-150).toFixed(1)}*var(--u));top:calc(${(y1-58).toFixed(1)}*var(--u))">${x.tag?`<span>${esc(x.tag)}</span>`:''}<b>${esc(x.name)}</b>${x.text?`<p>${rich(x.text)}</p>`:''}</div>`;
  });
  const svg=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><defs><marker id="bht-fb-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#c9a46a"/></marker></defs>${arcs}</svg>`;
  const mid=t.center?`<div class="bht-fb-mid"><span>${esc(t.centerLabel||'The loop')}</span><p>${rich(t.center)}</p></div>`:'';
  return board('feedback-loop','dark',pad(head(s)+`<div class="bht-fb">${svg}${mid}${nodes}</div>`+foot(s.footer),'tight'));
}

/* Both ends: two shores and the water between. The home society on the left,
   the receiving society on the right, and in the middle what crossed and
   which way (out, back, or blocked). Built for the 6.7 retelling slide; up to
   four lines a shore and four crossings. */
function bothEnds(s){
  const t=s.template||{},L=t.left||{},R=t.right||{},X=arr(t.crossings).slice(0,4);
  const shore=(x,c,def)=>`<div class="bht-be-shore ${c}"><div class="hd"><span>${esc(x.label||def)}</span><b>${esc(x.name)}</b></div><ul>${arr(x.items).slice(0,4).map(i=>`<li><p>${rich(i)}</p></li>`).join('')}</ul></div>`;
  const dir=d=>d==='back'?'back':d==='blocked'?'blocked':'out';
  const cross=X.map(c=>`<div class="bht-be-x ${dir(c.dir)}"><i></i><p>${rich(c.text)}</p></div>`).join('');
  return board('both-ends','dark',pad(head(s)+grow(`<div class="bht-be">${shore(L,'l','The place they left')}<div class="bht-be-sea"><span>${esc(t.seaLabel||'Between them')}</span>${cross}</div>${shore(R,'r','The place they reached')}</div>`)+foot(s.footer),'tight'));
}

/* ── round 17: weighing the evidence (Topic 6.8) ───────────────────────── */

/* Yardstick board: effects as rows, yardsticks as columns, each cell a meter
   (level 0 to 4) and a short measured answer; a cell marked top is lit as the
   leader of its column. A verdict line underneath says what the board shows.
   Built for the 6.8 retelling slide; up to five rows and three yardsticks,
   each cell about eight words. */
function yardstick(s){
  const t=s.template||{},Y=arr(t.yardsticks).slice(0,3),R=arr(t.rows).slice(0,5),n=Math.max(1,Y.length);
  const cols=`grid-template-columns:calc(210*var(--u)) repeat(${n},minmax(0,1fr))`;
  const meter=l=>{const v=Math.max(0,Math.min(4,Math.round(num(l,0))));let o='';for(let i=0;i<4;i++)o+=`<i class="${i<v?'on':''}"></i>`;return `<div class="m" aria-hidden="true">${o}</div>`;};
  const hd=`<div class="bht-ys-row hd" style="${cols}"><div class="e"><span>${esc(t.effectsLabel||'Effect')}</span></div>${Y.map(y=>`<div class="y"><b>${esc(y.label)}</b>${y.hint?`<span>${esc(y.hint)}</span>`:''}</div>`).join('')}</div>`;
  const rows=R.map(r=>`<div class="bht-ys-row" style="${cols}"><div class="e">${r.tag?`<span>${esc(r.tag)}</span>`:''}<b>${esc(r.name)}</b></div>${Y.map((y,i)=>{const c=arr(r.cells)[i]||{};return `<div class="c${c.top?' top':''}">${meter(c.level)}<p>${rich(c.text)}</p></div>`;}).join('')}</div>`).join('');
  const verdict=t.verdict?`<div class="bht-ys-verdict"><span>${esc(t.verdictLabel||'Verdict')}</span><p>${rich(t.verdict)}</p></div>`:'';
  return board('yardstick','dark',pad(head(s)+grow(`<div class="bht-ys">${hd}${rows}</div>`)+verdict+foot(s.footer),'tight'));
}

/* Ripple: one effect's reach in rings, from where it started to the farthest
   people it touched. Each ring is numbered on the drawing and named in the
   list beside it, with what changed there; a ring marked key is lit. Built
   for the reach of one export (KC-5.1, KC-5.2); two to four rings, each
   about fifteen words. */
function ripple(s){
  const t=s.template||{},R=arr(t.rings).slice(0,4),n=Math.max(1,R.length),C=t.center||{};
  const S=400,c=200,r0=58,step=(196-r0)/n,col=['#c9a46a','#b5673a','#6fa8d6','#8fb38a'];
  let rings='',badges='';
  for(let i=n-1;i>=0;i--){const r=r0+step*(i+1);rings+=`<circle cx="${c}" cy="${c}" r="${r.toFixed(1)}" fill="${col[i%4]}" fill-opacity="${(.10+.05*(n-1-i)).toFixed(2)}" stroke="${col[i%4]}" stroke-width="2.5"/>`;}
  R.forEach((x,i)=>{const r=r0+step*(i+.5),a=-Math.PI/4;const px=(c+r*Math.cos(a))/S*100,py=(c+r*Math.sin(a))/S*100;badges+=`<em style="left:${px.toFixed(2)}%;top:${py.toFixed(2)}%;background:${col[i%4]}">${i+1}</em>`;});
  const svg=`<svg viewBox="0 0 ${S} ${S}" aria-hidden="true"><circle cx="${c}" cy="${c}" r="${r0}" fill="#101213" stroke="#fffdf7" stroke-width="2.5"/>${rings}<circle cx="${c}" cy="${c}" r="${r0}" fill="#101213" stroke="#fffdf7" stroke-width="2.5"/></svg>`;
  const mid=`<div class="bht-rp-mid"><b>${esc(C.name)}</b>${C.text?`<span>${esc(C.text)}</span>`:''}</div>`;
  const list=R.map((x,i)=>`<div class="bht-rp-item${x.key?' key':''}"><em style="background:${col[i%4]}">${i+1}</em><div><b>${esc(x.name)}</b><p>${rich(x.text)}</p></div></div>`).join('');
  return board('ripple','dark',pad(head(s)+grow(`<div class="bht-rp"><div class="bht-rp-fig">${svg}${mid}${badges}</div><div class="bht-rp-list">${t.listLabel?`<span class="lb">${esc(t.listLabel)}</span>`:''}${list}</div></div>`)+foot(s.footer),'tight'));
}

/* Long shadow: how long each effect lasted. One row per effect on a shared
   time axis: a solid bar while it was being built, then its shadow fading
   out to when it ended, or past the edge with an arrow if it is still with
   us (ongoing: true). A dashed marker names one year on every row, such as
   where the unit ends. Up to five rows; each note about ten words. */
function longShadow(s){
  const t=s.template||{},A=t.axis||{},from=num(A.from,1750),to=num(A.to,2000),span=Math.max(1,to-from),R=arr(t.rows).slice(0,5),M=t.marker||null;
  const cl=y=>Math.max(from,Math.min(to,num(y,from)));
  const pc=y=>((cl(y)-from)/span*100);
  const ticks=(arr(A.ticks).length?arr(A.ticks):(()=>{const o=[];for(let y=from;y<=to;y+=50)o.push(y);return o;})()).filter(y=>y>=from&&y<=to);
  const mk=M?`<i class="mk" style="left:${pc(M.year).toFixed(2)}%"></i>`:'';
  const rows=R.map(r=>{const a=pc(r.from),b=pc(r.peak),e=r.ongoing?100:pc(r.to);
    return `<div class="bht-ls-row"><div class="n">${r.tag?`<span>${esc(r.tag)}</span>`:''}<b>${esc(r.name)}</b></div><div class="tr">${mk}<i class="sol" style="left:${a.toFixed(2)}%;width:${Math.max(.5,b-a).toFixed(2)}%"></i><i class="sh${r.ongoing?' on':''}" style="left:${b.toFixed(2)}%;width:${Math.max(0,e-b).toFixed(2)}%"></i></div><div class="nt"><p>${rich(r.note)}</p></div></div>`;}).join('');
  const axis=`<div class="bht-ls-row ax"><div class="n"></div><div class="tr">${ticks.map(y=>`<em style="left:${pc(y).toFixed(2)}%">${esc(y)}</em>`).join('')}${M?`<strong style="left:${pc(M.year).toFixed(2)}%">${esc(M.label||M.year)}</strong>`:''}</div><div class="nt"></div></div>`;
  const key=`<div class="bht-ls-key"><span><i class="sol"></i>${esc(t.solidLabel||'Being built')}</span><span><i class="sh"></i>${esc(t.shadowLabel||'Its shadow: how long it lasted')}</span></div>`;
  return board('long-shadow','dark',pad(head(s)+grow(`<div class="bht-ls">${rows}${axis}</div>`)+key+foot(s.footer),'tight'));
}

/* Redline: a claim revised in the open. The sentence is set on paper with
   its deleted words struck in red and its added words written in; each
   addition can carry a number that points to a margin note naming the move
   (corroborate, qualify or modify) and the evidence behind it. A last line
   says why the revised claim is stronger. Built for 6.D; up to three notes
   and about sixty words of claim. */
function redline(s){
  const t=s.template||{},P=arr(t.parts),N=arr(t.notes).slice(0,3);
  const names={corroborate:'Corroborate',qualify:'Qualify',modify:'Modify'};
  const claim=P.map(p=>p.del!=null?`<del>${rich(p.del)}</del>`:p.ins!=null?`<ins>${p.mark?`<sup>${esc(p.mark)}</sup>`:''}${rich(p.ins)}</ins>`:`<span>${rich(p.text)}</span>`).join(' ');
  const notes=N.map(x=>{const mv=names[x.move]?x.move:'modify';return `<div class="bht-rd-note ${mv}"><em>${esc(x.mark||'')}</em><div><span>${esc(x.label||names[mv])}</span><p>${rich(x.text)}</p></div></div>`;}).join('');
  const result=t.result?`<div class="bht-rd-result"><span>${esc(t.resultLabel||'Why it is stronger')}</span><p>${rich(t.result)}</p></div>`:'';
  return board('redline','dark',pad(head(s)+grow(`<div class="bht-rd"><div class="bht-rd-paper"><span class="lb">${esc(t.claimLabel||'The claim, revised')}</span><p class="cl">${claim}</p></div><div class="bht-rd-notes">${notes}</div></div>`)+result+foot(s.footer),'tight'));
}

/* Podium: one ranking, on a podium. First in the middle and highest, second
   on the left, third on the right, each with its reason; the yardstick the
   ranking used is named above it, and a panel beside it lists what else could
   be argued. Built for a ranking of significance (the 6.8 sample activity);
   three places and up to three others, each reason about twelve words. */
function podium(s){
  const t=s.template||{},P=arr(t.places).slice(0,3),O=arr(t.others).slice(0,3);
  const at=r=>P.find(p=>num(p.rank,0)===r)||P[r-1];
  const step=r=>{const p=at(r);if(!p)return '';return `<div class="bht-pd-step r${r}"><div class="who"><b>${esc(p.name)}</b><p>${rich(p.reason)}</p></div><div class="blk"><em>${r}</em></div></div>`;};
  const by=t.rankedBy?`<div class="bht-pd-by"><span>${esc(t.rankedByLabel||'Ranked by')}</span><b>${esc(t.rankedBy)}</b></div>`:'';
  const side=O.length||t.note?`<div class="bht-pd-side"><span>${esc(t.othersLabel||'Also in the running')}</span>${O.map(o=>`<div class="o"><b>${esc(o.name)}</b><p>${rich(o.reason)}</p></div>`).join('')}${t.note?`<p class="nt">${rich(t.note)}</p>`:''}</div>`:'';
  return board('podium','dark',pad(head(s)+grow(`<div class="bht-pd"><div class="bht-pd-main">${by}<div class="bht-pd-stand">${step(2)}${step(1)}${step(3)}</div></div>${side}</div>`)+foot(s.footer),'tight'));
}

/* ── round 18: old orders and new states (Jeff, 2026-12-15; numbered 18 when merged after rounds 16 and 17) ──────────────
   Five layouts made for Topic 7.1, how internal and external factors broke
   the old orders after 1900, and built to serve any topic about states under
   pressure, revolutions and what they left behind: two dated bookends with
   what fell between them, a state caught in a vise of inside and outside
   pressure, one event's shockwave through several states, a revolution's
   promise checked against what happened, and a succession board for
   retelling which order fell, why, what came next and what kept going. */

/* Two bookends, a start and an end, each with its year, a name for the order
   of things at that moment and up to three lines; between them, on a dated
   track, what fell or changed on the way (up to six marks, one `key`). A
   result band says what the arc adds up to. For continuity and change across
   a span: the 1900 world against the 1923 world. */
function centuryBookends(s){
  const t=s.template||{},A=t.from||{},B=t.to||{},M=arr(t.marks).slice(0,6),R=t.result;
  const end=(x,c)=>`<div class="bht-cbk-end ${c}"><em>${esc(x.year)}</em><b>${rich(x.name)}</b>${arr(x.items).slice(0,3).map(i=>`<p>${rich(i)}</p>`).join('')}</div>`;
  const marks=M.map(m=>`<li${m.key?' class="key"':''}><em>${esc(m.year)}</em><p>${rich(m.text)}</p></li>`).join('');
  const track=`<div class="bht-cbk-track">${t.trackLabel?`<span class="lab">${esc(t.trackLabel)}</span>`:''}<ol>${marks}</ol></div>`;
  const res=R?`<div class="bht-cbk-res"><span>${esc(R.label||'Across the span')}</span><p>${rich(R.text)}</p></div>`:'';
  return board('century-bookends','dark',pad(head(s)+grow(`<div class="bht-cbk">${end(A,'a')}${track}${end(B,'b')}</div>`)+res+foot(s.footer),'tight'));
}

/* One state caught between two jaws: pressure from inside on the left,
   pressure from outside on the right, each pressing in toward the state in
   the middle, which names the old order, its ruler and, under a crack, when
   and how it broke. Up to four pressures a side. A scene can sit behind the
   whole slide, darkened. `alone` says what neither side did by itself. */
function pressureVise(s){
  const t=s.template||{},I=arr(t.inside).slice(0,4),O=arr(t.outside).slice(0,4),S=t.state||{},F=S.fell||{};
  const list=x=>x.map(i=>`<li><p>${rich(typeof i==='string'?i:i.text)}</p></li>`).join('');
  const jaw=(c,lab,items)=>`<div class="bht-pv-jaw ${c}"><div class="bht-pv-hd"><span>${esc(lab)}</span><i></i></div><ul>${list(items)}</ul></div>`;
  const crack='<svg class="bht-pv-crack" viewBox="0 0 220 24" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12 L34 6 L52 18 L80 4 L104 16 L128 7 L150 19 L176 5 L196 15 L220 10"/></svg>';
  const state=`<div class="bht-pv-state"><span>${esc(S.tag||'The old order')}</span><b>${esc(S.name)}</b>${S.note?`<p>${rich(S.note)}</p>`:''}${crack}<div class="fell"><em>${esc(F.date)}</em><p>${rich(F.text)}</p></div></div>`;
  const bg=t.visual&&t.visual.url?`${frame(t.visual,'bht-full',{tagPos:'tr'})}<div class="bht-pv-veil"></div>`:'';
  const alone=t.alone?`<div class="bht-pv-alone"><span>${esc(t.aloneLabel||'Neither alone')}</span><p>${rich(t.alone)}</p></div>`:'';
  return board('pressure-vise','dark',bg+pad(head(s)+grow(`<div class="bht-pv">${jaw('in',t.insideLabel||'Pressure inside',I)}${state}${jaw('out',t.outsideLabel||'Pressure outside',O)}</div>`)+alone+foot(s.footer),'tight'));
}

/* One event and the states it hit: the event at the left with its date, the
   shockwave drawn as rings spreading right, and one row per state saying
   what the shock did there, with an outcome stamp (up to five rows, one
   `key`). Contextualization (4.B) for a single event that explains several
   cases at once, such as the First World War. */
function shockwave(s){
  const t=s.template||{},E=t.event||{},H=arr(t.hits).slice(0,5),S=t.so;
  const rings='<svg class="bht-sw-rings" viewBox="0 0 300 420" preserveAspectRatio="none" aria-hidden="true"><path d="M150 160 A 70 70 0 0 1 150 260"/><path d="M175 110 A 120 120 0 0 1 175 310"/><path d="M200 60 A 170 170 0 0 1 200 360"/><path d="M225 10 A 220 220 0 0 1 225 410"/></svg>';
  const ev=`<div class="bht-sw-ev">${rings}<div class="core"><span>${esc(E.label||'The event')}</span><b>${esc(E.name)}</b>${E.date?`<em>${esc(E.date)}</em>`:''}${E.text?`<p>${rich(E.text)}</p>`:''}</div></div>`;
  const rows=H.map(h=>`<div class="bht-sw-row${h.key?' key':''}"><b>${esc(h.name)}</b><p>${rich(h.text)}</p>${h.outcome?`<em>${esc(h.outcome)}</em>`:'<i></i>'}</div>`).join('');
  const so=S?`<div class="bht-sw-so"><span>${esc(S.label||'So')}</span><p>${rich(S.text)}</p></div>`:'';
  return board('shockwave','dark',pad(head(s)+grow(`<div class="bht-sw">${ev}<div class="bht-sw-hits">${rows}</div></div>`)+so+foot(s.footer),'tight'));
}

/* A revolution's promise checked against what happened: the promise at the
   top, in its own words when `quoted: true` (otherwise labeled as a
   summary, so a paraphrase never passes for the source), then one row per
   part of the promise with a stamp, kept, partly or not kept, and the facts
   that decide it. A verdict band closes it. Up to five rows. */
const PROMISE={kept:'Kept',partly:'Partly',broken:'Not kept'};
function promiseCheck(s){
  const t=s.template||{},P=t.promise||{},R=arr(t.rows).slice(0,5),V=t.verdict;
  const how=P.quoted?'In their own words':'Summarized, not quoted';
  const top=`<div class="bht-pmc-promise"><div class="lab"><span>${esc(P.label||'The promise')}</span><em>${esc(how)}</em></div><blockquote><p>${P.quoted?'&ldquo;':''}${rich(P.text)}${P.quoted?'&rdquo;':''}</p></blockquote>${P.who||P.when?`<div class="who">${P.who?`<b>${esc(P.who)}</b>`:''}${P.when?`<span>${esc(P.when)}</span>`:''}</div>`:''}</div>`;
  const hd=`<div class="bht-pmc-row hd"><div>${esc(t.itemLabel||'Promised')}</div><div>${esc(t.stampLabel||'Result')}</div><div>${esc(t.textLabel||'What happened')}</div></div>`;
  const rows=R.map(r=>{const k=Object.prototype.hasOwnProperty.call(PROMISE,r.result)?r.result:'partly';return `<div class="bht-pmc-row"><div class="it">${rich(r.item)}</div><div class="st"><em class="${k}">${esc(r.resultText||PROMISE[k])}</em></div><div class="tx"><p>${rich(r.text)}</p></div></div>`;}).join('');
  const v=V?`<div class="bht-pmc-verdict"><span>${esc(V.label||'Verdict')}</span><p>${rich(V.text)}</p></div>`:'';
  return board('promise-check','dark',pad(head(s)+grow(`<div class="bht-pmc">${top}<div class="bht-pmc-table">${hd}${rows}</div></div>`)+v+foot(s.footer),'tight'));
}

/* A succession board for retelling a topic about states that fell: one row
   per old order, read left to right as before, the break and after: the old
   order and its years, the pressure inside, the pressure outside, the year
   it fell, what came next and what kept going. Built for the retelling
   slide; up to five rows. */
function successionBoard(s){
  const t=s.template||{},R=arr(t.rows).slice(0,5),H=t.headers||{};
  const def={old:'Old order',inside:'Pressure inside',outside:'Pressure outside',fell:'Fell',next:'What came next',kept:'What kept going'};
  const h=k=>esc(H[k]||def[k]);
  const groups=`<div class="bht-scb-row grp"><div class="g bf">${esc(t.beforeLabel||'Before')}</div><div class="g af">${esc(t.afterLabel||'After')}</div></div>`;
  const hd=`<div class="bht-scb-row hd"><div>${h('old')}</div><div>${h('inside')}</div><div>${h('outside')}</div><div class="f">${h('fell')}</div><div>${h('next')}</div><div>${h('kept')}</div></div>`;
  const rows=R.map(r=>`<div class="bht-scb-row"><div class="c old"><b>${esc(r.name)}</b>${r.years?`<span>${esc(r.years)}</span>`:''}</div><div class="c"><p>${rich(r.inside)}</p></div><div class="c"><p>${rich(r.outside)}</p></div><div class="c f"><em>${esc(r.fell)}</em></div><div class="c nx"><p>${rich(r.next)}</p></div><div class="c kp"><p>${rich(r.kept)}</p></div></div>`).join('');
  return board('succession-board','dark',pad(head(s)+grow(`<div class="bht-scb">${groups}${hd}${rows}</div>`)+foot(s.footer),'tight'));
}

/* ── round 19: the road to war (Topic 7.2, 2026-12-15; numbered 19 when merged after rounds 16 to 18) ───────────────────
   Five layouts made for Topic 7.2, the causes of World War I, and built for
   any topic where tension builds and then escalates: the crises that were
   settled before the one that was not, a web of promises typed by what each
   promise was, the days of a crisis on a real calendar, the telegrams that
   made the decisions, and the powder and the fuse for the retelling slide. */

/* The near misses: up to five crises on one track, each with its date, what
   happened and how it ended, stamped Settled, and the one that was not
   settled (outcome: 'war') lit red. A gold band underneath asks what was
   different about the last one. For a war, a revolution or a collapse that
   had come close before. */
function nearMisses(s){
  const t=s.template||{},C=arr(t.crises).slice(0,5),n=Math.max(1,C.length);
  const cards=C.map(c=>{
    const war=c.outcome==='war';
    return `<div class="bht-nm-card${war?' war':''}"><div class="bht-nm-pin"><i></i></div><div class="bht-nm-body"><span class="dt">${esc(c.date)}</span><b>${esc(c.name)}</b><p>${rich(c.text)}</p><div class="end"><div class="eh"><em>${esc(c.endLabel||(war?'This time':'How it ended'))}</em><span class="bht-nm-stamp">${esc(c.stamp||(war?'War':'Settled'))}</span></div><p>${rich(c.ended)}</p></div></div></div>`;
  }).join('');
  const q=t.difference?`<div class="bht-nm-q"><span>${esc(t.differenceLabel||'What was different?')}</span><p>${rich(t.difference)}</p></div>`:'';
  return board('near-misses','dark',pad(head(s)+grow(`<div class="bht-nm" style="grid-template-columns:repeat(${n},minmax(0,1fr))">${cards}</div>`)+q+foot(s.footer),'tight'));
}

/* The web of promises: up to eight powers as nodes and up to twelve links
   between them, each drawn by what kind of promise it was, so a room can see
   that not every line meant the same thing. Types: alliance (a promise to
   fight, solid), understanding (no promise to fight, dashed), guarantee (of
   a neutral state, dotted) and protector (backing without a treaty, thin).
   Nodes take a bloc, a or b, colored bronze and blue, or n for neither, and
   sit at x and y (percent of the web) or around a circle. Up to four flaws
   are listed beside the web. */
const PACT_LINKS={alliance:'Alliance: a promise to fight',understanding:'Understanding: no promise to fight',guarantee:'Guarantee of a neutral country',protector:'Backing, with no treaty'};
const pactType=v=>Object.prototype.hasOwnProperty.call(PACT_LINKS,v)?v:'alliance';
const pactBloc=v=>v==='a'||v==='b'?v:'n';
function pactWeb(s){
  const t=s.template||{},N=arr(t.powers).slice(0,8),L=arr(t.links).slice(0,12),F=arr(t.flaws).slice(0,4);
  const W=680,H=400,at={},bloc={};
  N.forEach((p,i)=>{
    const a=Math.PI*2*i/Math.max(1,N.length)-Math.PI/2;
    const x=p.x!=null?num(p.x,50):50+38*Math.cos(a),y=p.y!=null?num(p.y,50):50+40*Math.sin(a);
    const k=String(p.id||p.name||i);
    at[k]={x:Math.round(x*W/100),y:Math.round(y*H/100)};bloc[k]=pactBloc(p.bloc);
  });
  let lines='',labels='';const used=[];
  L.forEach(l=>{
    const a=at[String(l.from)],b=at[String(l.to)];if(!a||!b)return;
    const type=pactType(l.type);if(used.indexOf(type)<0)used.push(type);
    const tone=type==='alliance'?bloc[String(l.from)]:'x';
    lines+=`<line class="${type} ${tone}" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>`;
    if(l.label){const mx=Math.round((a.x+b.x)/2+num(l.dx,0)),my=Math.round((a.y+b.y)/2+num(l.dy,0));labels+=`<span class="bht-pw-ll ${type}" style="left:calc(${mx}*var(--u));top:calc(${my}*var(--u))">${esc(l.label)}</span>`;}
  });
  const nodes=N.map((p,i)=>{const k=String(p.id||p.name||i),q=at[k];return `<div class="bht-pw-node ${bloc[k]}${p.key?' key':''}" style="left:calc(${q.x}*var(--u));top:calc(${q.y}*var(--u))"><b>${esc(p.name)}</b>${p.note?`<span>${esc(p.note)}</span>`:''}</div>`;}).join('');
  const B=t.blocs||{};
  const blocs=['a','b','n'].filter(k=>B[k]).map(k=>`<span class="bl ${k}"><i></i>${esc(B[k])}</span>`).join('');
  const kinds=used.map(k=>`<span class="ln ${k}"><svg viewBox="0 0 40 10" aria-hidden="true">${k==='alliance'?'<line class="a" x1="2" y1="5" x2="20" y2="5"/><line class="b" x1="20" y1="5" x2="38" y2="5"/>':'<line x1="2" y1="5" x2="38" y2="5"/>'}</svg>${esc((t.linkLabels||{})[k]||PACT_LINKS[k])}</span>`).join('');
  const flaws=F.length?`<div class="bht-pw-fl"><span>${esc(t.flawsLabel||'The flaws')}</span><ol>${F.map(f=>`<li><p>${rich(f)}</p></li>`).join('')}</ol></div>`:'';
  return board('pact-web','dark',pad(head(s)+grow(`<div class="bht-pw"><div class="bht-pw-net"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${lines}</svg>${labels}${nodes}</div><div class="bht-pw-side"><div class="bht-pw-key">${blocs}${kinds}</div>${flaws}</div></div>`)+foot(s.footer),'tight'));
}

/* A month on the calendar: the days of a crisis laid out in real calendar
   weeks, from start to end (YYYY-MM-DD, at most seven weeks), so the room
   sees the quiet stretch and then the cascade. Up to one event a day, each
   with a short label (about twenty characters a line, two lines) and a tone:
   spark, decision, promise or war. Days outside the range are left blank;
   the first of a month is named. Weeks start on Monday unless weekStart is
   'sun'. */
const CAL_TONES={spark:'The spark',decision:'A decision',promise:'A promise',war:'A declaration of war'};
const CAL_MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function calendarMonth(s){
  const t=s.template||{},DAY=864e5;
  const day=v=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v||''));return m?Date.UTC(+m[1],+m[2]-1,+m[3]):NaN;};
  const a=day(t.start);let b=day(t.end);
  if(!Number.isFinite(a)||!Number.isFinite(b)||b<a)return board('calendar-month','dark',pad(head(s)+grow('<div class="bht-ph"><span>Give a start and an end date</span></div>')+foot(s.footer),'tight'));
  const mon=t.weekStart!=='sun',dow=d=>{const w=new Date(d).getUTCDay();return mon?(w+6)%7:w;};
  const first=a-dow(a)*DAY;
  b=Math.min(b,first+49*DAY-1);
  const last=b+(6-dow(b))*DAY;
  const ev={},used=[];
  arr(t.events).forEach(e=>{const k=day(e.date);if(!Number.isFinite(k))return;const tone=Object.prototype.hasOwnProperty.call(CAL_TONES,e.tone)?e.tone:'decision';ev[k]={label:e.label,tone};if(used.indexOf(tone)<0)used.push(tone);});
  const names=mon?['Mon','Tue','Wed','Thu','Fri','Sat','Sun']:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  let cells=names.map(x=>`<div class="bht-cal-h">${x}</div>`).join(''),rows=0;
  for(let d=first;d<=last;d+=DAY){
    if(dow(d)===0)rows++;
    if(d<a||d>b){cells+='<div class="bht-cal-d out"></div>';continue;}
    const dt=new Date(d),n=dt.getUTCDate(),e=ev[d];
    const m=(n===1||d===a)?`<em>${CAL_MONTHS[dt.getUTCMonth()]}</em>`:'';
    cells+=`<div class="bht-cal-d${e?' ev '+e.tone:''}"><span class="n">${m}${n}</span>${e?`<p>${rich(e.label)}</p>`:''}</div>`;
  }
  const T=t.tones||{};
  const key=`<div class="bht-cal-key">${used.map(k=>`<span class="${k}"><i></i>${esc(T[k]||CAL_TONES[k])}</span>`).join('')}${t.note?`<em>${rich(t.note)}</em>`:''}</div>`;
  return board('calendar-month','dark',pad(head(s)+grow(`<div class="bht-cal" style="grid-template-rows:auto repeat(${Math.max(1,rows)},minmax(0,1fr))">${cells}</div>`)+key+foot(s.footer),'tight'));
}

/* The telegram stack: up to five messages as telegram slips, each with its
   date, who sent it to whom and its words, and beside it what it set off.
   `quoted: true` on a message says its words are the telegram's own, word
   for word, and prints them in quotation marks; otherwise the slip is
   labeled Summarized, so a paraphrase never passes for the source. key:
   true lights one slip. For decisions made by message: a crisis, a treaty,
   an order. */
function telegramStack(s){
  const t=s.template||{},M=arr(t.messages).slice(0,5);
  const rows=M.map((m,i)=>`<div class="bht-tg-row${m.key?' key':''}"><div class="bht-tg-slip" style="transform:rotate(${i%2?.5:-.5}deg)"><div class="top"><span class="st">${esc(m.date)}</span><span class="rt">${esc(m.from)} <i>→</i> ${esc(m.to)}</span><span class="how">${m.quoted?'Quoted':'Summarized'}</span></div><p>${m.quoted?'“'+rich(m.text)+'”':rich(m.text)}</p></div><i class="ar"></i><div class="bht-tg-fx"><span>${esc(m.effectLabel||t.effectLabel||'What it set off')}</span><p>${rich(m.effect)}</p></div></div>`).join('');
  const src=t.source?`<div class="bht-tg-src">${esc(t.source)}</div>`:'';
  return board('telegram-stack','dark',pad(head(s)+grow(`<div class="bht-tg">${rows}</div>`)+src+foot(s.footer),'tight'));
}

/* The powder and the fuse, for the retelling slide: up to four kegs, the
   long causes, each with one piece of evidence, and under them the fuse,
   from the spark at the left through up to six steps to what it set off at
   the right. Each step names the kegs it drew on by number, so a student
   retelling the topic has to say which cause was at work in which step.
   The metaphor is the course's: say so in the notes when it is not the
   period's own. */
function fuseAndPowder(s){
  const t=s.template||{},K=arr(t.kegs).slice(0,4),F=t.fuse||{},S=arr(F.steps).slice(0,6),st=F.start||{},en=F.end||{};
  const kegs=K.map((k,i)=>`<div class="bht-pf-keg k${i+1}"><div class="bar"><em>${i+1}</em><b>${esc(k.name)}</b></div><p>${rich(k.evidence)}</p></div>`).join('');
  const badges=x=>arr(x).map(n=>num(n,0)).filter(n=>n>=1&&n<=K.length).map(n=>`<em class="k${n}">${n}</em>`).join('');
  const steps=S.map(x=>`<div class="bht-pf-st"><i class="dot"></i><span class="dt">${esc(x.date)}</span><p>${rich(x.label)}</p><div class="ks">${badges(x.kegs)}</div></div>`).join('');
  const spark=`<div class="bht-pf-st spark"><i class="dot"></i><span class="dt">${esc(st.date)}</span><p>${rich(st.label)}</p><div class="ks">${badges(st.kegs)}</div></div>`;
  const end=`<div class="bht-pf-end"><b>${rich(en.label)}</b>${en.note?`<p>${rich(en.note)}</p>`:''}${arr(en.kegs).length?`<div class="ks">${badges(en.kegs)}</div>`:''}</div>`;
  const lab=(x,d)=>`<div class="bht-pf-lab">${esc(x||d)}</div>`;
  return board('fuse-and-powder','dark',pad(head(s)+grow(`${lab(t.powderLabel,'The powder')}<div class="bht-pf-kegs" style="grid-template-columns:repeat(${Math.max(1,K.length)},minmax(0,1fr))">${kegs}</div>${lab(t.fuseLabel,'The fuse')}<div class="bht-pf-fuse" style="grid-template-columns:calc(150*var(--u)) repeat(${Math.max(1,S.length)},minmax(0,1fr)) calc(204*var(--u))">${spark}${steps}${end}</div>`)+foot(s.footer),'tight'));
}

/* ── round 20: the first total war (Topic 7.3, 2026-12-17) ───────────────────
   Five layouts made for Topic 7.3, how governments conducted World War I, and
   built for any topic where a state reaches further than before: why one side
   of a battlefield beat the other, the levers a government pulled, the
   evidence a source offers for its claim, what an empire asked of the people
   it ruled and what it promised them, and a before-and-after wiring diagram
   for the retelling slide. */

/* No man's land: a cross-section of the ground between two trench lines. On
   the left, the attacker and what he had (up to three things, usually men on
   foot); on the right, the defender and his tools (up to five), with lines of
   fire drawn across the gap. Under it, up to three numbers and the result,
   the verdict the picture argues. For any battle where the defense held the
   advantage: a siege, a fortress line, a trench war. */
function noMansLand(s){
  const t=s.template||{},A=t.attacker||{},D=t.defender||{};
  const ah=arr(A.has).slice(0,3),dt=arr(D.tools).slice(0,5),ST=arr(t.stats).slice(0,3);
  const W=1160,H=200,g=150;
  // The ground: a trench cut at each end, craters between, wire in front of the defender.
  let craters='';
  [[330,22],[470,16],[600,26],[730,18]].forEach(([x,r])=>{craters+=`<path class="cr" d="M${x-r*2} ${g} Q ${x} ${g+r*1.6} ${x+r*2} ${g}"/>`;});
  let wire='';
  for(let x=808;x<=880;x+=24)wire+=`<path class="wr" d="M${x} ${g} l0 -38 M${x-12} ${g-10} q12 -14 24 0 q12 14 24 0 M${x-12} ${g-26} q12 14 24 0 q12 -14 24 0"/>`;
  let fire='';
  dt.forEach((_,i)=>{const y=g-30-i*7;fire+=`<line class="fl" x1="${960}" y1="${g-14}" x2="${250+i*60}" y2="${y+8}"/>`;});
  const svg=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path class="earth" d="M0 ${g} L120 ${g} L120 ${g+38} L190 ${g+38} L190 ${g} L960 ${g} L960 ${g+38} L1030 ${g+38} L1030 ${g} L${W} ${g} L${W} ${H} L0 ${H} Z"/>${craters}${fire}${wire}<rect class="sb" x="186" y="${g-16}" width="30" height="16" rx="4"/><rect class="sb" x="934" y="${g-16}" width="30" height="16" rx="4"/><path class="man" d="M240 ${g} l8 -22 l8 22 M248 ${g-22} l0 -20 M240 ${g-34} l16 0"/><circle class="man" cx="248" cy="${g-49}" r="6"/></svg>`;
  const lab=(x,d)=>esc(x||d);
  const att=`<div class="bht-nml-side att"><span>${lab(A.label,'The attacker')}</span>${ah.map(x=>`<b>${rich(x)}</b>`).join('')}</div>`;
  const def=`<div class="bht-nml-side def"><span>${lab(D.label,'The defender')}</span><div class="tl">${dt.map(x=>`<b>${rich(x)}</b>`).join('')}</div></div>`;
  const gap=t.gap?`<div class="bht-nml-gap">${esc(t.gap)}</div>`:'';
  const stats=ST.length?`<div class="bht-nml-st" style="grid-template-columns:repeat(${ST.length},minmax(0,1fr))">${ST.map(x=>`<div><b>${esc(x.value)}</b><p>${rich(x.label)}</p></div>`).join('')}</div>`:'';
  const res=t.result?`<div class="bht-nml-res"><span>${esc(t.resultLabel||'So')}</span><p>${rich(t.result)}</p></div>`:'';
  return board('no-mans-land','dark',pad(head(s)+grow(`<div class="bht-nml">${att}${def}${gap}<div class="bht-nml-x">${svg}</div></div>${stats}${res}`)+foot(s.footer),'tight'));
}

/* The state's levers: a control panel of up to six levers, each one thing a
   government took control of (name), when (year), what it took (took) and
   from whom (from). pull (0 to 1) sets how far the handle is down, so a room
   can see which levers were pulled hardest; key: true lights one. For any
   topic where a state reaches into its society: a war economy, a revolution,
   a planned economy, a reform. */
function stateLevers(s){
  const t=s.template||{},L=arr(t.levers).slice(0,6),n=Math.max(1,L.length);
  const levers=L.map(l=>{
    const p=Math.max(0,Math.min(1,num(l.pull,1)));
    return `<div class="bht-sl-lv${l.key?' key':''}"><div class="nm"><b>${esc(l.name)}</b>${l.year?`<em>${esc(l.year)}</em>`:''}</div><div class="slot"><i class="track"></i><i class="hd" style="top:calc(${Math.round(4+p*96)}*var(--u))"></i><span class="on">${esc(t.onLabel||'On')}</span><span class="off">${esc(t.offLabel||'Off')}</span></div><div class="tx"><span>${esc(t.tookLabel||'Took')}</span><p>${rich(l.took)}</p>${l.from?`<span>${esc(t.fromLabel||'From')}</span><p>${rich(l.from)}</p>`:''}</div></div>`;
  }).join('');
  const plate=t.plate?`<div class="bht-sl-plate"><i></i><b>${esc(t.plate)}</b><i></i></div>`:'';
  return board('state-levers','dark',pad(head(s)+grow(`<div class="bht-sl">${plate}<div class="bht-sl-row" style="grid-template-columns:repeat(${n},minmax(0,1fr))">${levers}</div></div>`)+foot(s.footer),'tight'));
}

/* The evidence X-ray: a source on the left, its claim quoted, and on the right
   up to four pieces of evidence it offers, each pulled out with a line, named
   by what kind of evidence it is (kind), and where it came from (from). A
   pull is printed in quotation marks only with quoted: true, so a summary
   never passes for the source's words; the claim follows the same rule
   (claimQuoted). An optional limit says what the evidence cannot show. For
   the skill of identifying the evidence a source uses (AP 3.B). */
function evidenceXray(s){
  const t=s.template||{},S=t.source||{},P=arr(t.pulls).slice(0,4);
  const q=(x,on)=>on?'“'+rich(x)+'”':rich(x);
  const card=`<div class="bht-ex-src"><div class="hd"><span>${esc(S.kind||'The source')}</span>${S.date?`<em>${esc(S.date)}</em>`:''}</div><b>${esc(S.title)}</b>${S.by?`<p class="by">${rich(S.by)}</p>`:''}<div class="cl"><span>${esc(t.claimLabel||'Its claim')}</span><p>${q(t.claim,t.claimQuoted)}</p><em>${t.claimQuoted?'Quoted':'Summarized'}</em></div></div>`;
  const pulls=P.map((p,i)=>`<div class="bht-ex-p"><i class="ln"></i><div class="bx"><div class="tp"><em>${i+1}</em><span>${esc(p.kind)}</span><small>${p.quoted?'Quoted':'Summarized'}</small></div><p>${q(p.text,p.quoted)}</p>${p.from?`<p class="fr"><b>${esc(t.fromLabel||'From')}:</b> ${rich(p.from)}</p>`:''}</div></div>`).join('');
  const lim=t.limit?`<div class="bht-ex-lim"><span>${esc(t.limitLabel||'What it cannot show by itself')}</span><p>${rich(t.limit)}</p></div>`:'';
  return board('evidence-xray','dark',pad(head(s)+grow(`<div class="bht-ex">${card}<div class="bht-ex-ps"><div class="lab">${esc(t.pullsLabel||'The evidence it uses')}</div>${pulls}</div></div>`)+lim+foot(s.footer),'tight'));
}

/* Asked and promised: an empire's demands, place by place. Up to five rows,
   each a place, what was asked of it (asked, with a number), how people were
   brought in (how: up to three of pay, force, quota, promise, nation), and
   what was promised. The last column is an open question by default, stamped
   (openLabel), because what came after belongs to a later topic; give a row
   an `after` to fill it instead. For colonies, conscripts, allies or any
   group mobilized by a state that did not answer to them. */
const AP_HOW={pay:'Pay',force:'Force',quota:'Quotas',promise:'Promises',nation:'Nationalism'};
function askedPromised(s){
  const t=s.template||{},R=arr(t.rows).slice(0,5),C=t.columns||{},used=[];
  const how=x=>arr(x).slice(0,3).map(h=>{const k=Object.prototype.hasOwnProperty.call(AP_HOW,h)?h:'pay';if(used.indexOf(k)<0)used.push(k);return `<i class="${k}">${esc((t.howLabels||{})[k]||AP_HOW[k])}</i>`;}).join('');
  const hd=`<div class="h">${esc(C.place||'Where')}</div><div class="h">${esc(C.asked||'What was asked')}</div><div class="h">${esc(C.how||'How')}</div><div class="h">${esc(C.promised||'What was promised')}</div><div class="h">${esc(C.after||'Kept?')}</div>`;
  const rows=R.map(r=>`<div class="pl${r.key?' key':''}"><b>${esc(r.place)}</b>${r.who?`<span>${esc(r.who)}</span>`:''}</div><div class="ak${r.key?' key':''}"><p>${rich(r.asked)}</p></div><div class="hw${r.key?' key':''}">${how(r.how)}</div><div class="pr${r.key?' key':''}"><p>${rich(r.promised||'Nothing stated')}</p></div><div class="af${r.key?' key':''}">${r.after?`<p>${rich(r.after)}</p>`:`<span class="stamp">${esc(t.openLabel||'Open')}</span>`}</div>`).join('');
  const note=t.note?`<div class="bht-ap-note">${rich(t.note)}</div>`:'';
  return board('asked-promised','dark',pad(head(s)+grow(`<div class="bht-ap">${hd}${rows}</div>`)+note+foot(s.footer),'tight'));
}

/* Rewired, for the retelling slide: the same state drawn twice. On the left,
   before (up to three wires: what a government used to fight a war); on the
   right, after (up to eight wires, each a node with a name and how). Then a
   "kept going" line of up to five chips, and a cost stamp. A student who can
   redraw it can say what changed and what kept going. */
function rewired(s){
  const t=s.template||{},B=t.before||{},A=t.after||{},bw=arr(B.wires).slice(0,3),aw=arr(A.wires).slice(0,8),K=arr(t.kept).slice(0,5),cost=t.cost||{};
  const panel=(P,W,cls,w,h,nw)=>{
    const cx=w/2,cy=h/2,n=Math.max(1,W.length),rx=w/2-nw/2,ry=h/2-30;
    let lines='',nodes='';
    W.forEach((x,i)=>{
      const a=Math.PI*2*i/n-Math.PI/2+(n===2?Math.PI/2:0);
      const px=cx+rx*Math.cos(a),py=cy+ry*Math.sin(a);
      lines+=`<line x1="${cx}" y1="${cy}" x2="${px.toFixed(0)}" y2="${py.toFixed(0)}"/>`;
      nodes+=`<div class="nd" style="width:calc(${nw}*var(--u));left:calc(${(px).toFixed(0)}*var(--u));top:calc(${(py).toFixed(0)}*var(--u))"><b>${esc(x.name)}</b>${x.how?`<span>${esc(x.how)}</span>`:''}</div>`;
    });
    return `<div class="bht-rw-p ${cls}"><div class="hd"><span>${esc(P.label)}</span>${P.date?`<em>${esc(P.date)}</em>`:''}</div><div class="net" style="width:calc(${w}*var(--u));height:calc(${h}*var(--u))"><svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${lines}</svg><div class="core" style="left:calc(${cx}*var(--u));top:calc(${cy}*var(--u))">${esc(t.core||'The state')}</div>${nodes}</div></div>`;
  };
  const kept=K.length?`<div class="bht-rw-k"><span>${esc(t.keptLabel||'Kept going')}</span>${K.map(x=>`<b>${esc(x)}</b>`).join('')}</div>`:'';
  const st=cost.value?`<div class="bht-rw-cost"><b>${esc(cost.value)}</b><span>${esc(cost.label)}</span></div>`:'';
  return board('rewired','dark',pad(head(s)+grow(`<div class="bht-rw">${panel(B,bw,'bf',330,330,150)}<i class="ar"></i>${panel(A,aw,'af',720,300,170)}</div>`)+`<div class="bht-rw-bt">${kept}${st}</div>`+foot(s.footer),'tight'));
}

/* ── round 21: the note-taker's set (Topics 7.1 and 7.2, 2026-12-25) ────────
   Five layouts made for taking notes, asked for by Jeff. They share one rule,
   so "what do I write down?" always has the same answer: words marked
   ==like this== are printed in one highlighter color, and the highlighted
   words are the notes. `___` prints a blank to fill in. With reveal: 'click'
   a slide opens on its first piece and adds one per press (the stepper at the
   bottom of this file), so a class writes or predicts before it sees the
   next one. */
const PEN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21l1.2-5L16.5 3.7a1.8 1.8 0 0 1 2.6 0l1.2 1.2a1.8 1.8 0 0 1 0 2.6L8 19.8z"/><path d="M14.5 5.7l3.8 3.8"/></svg>';
const note=v=>rich(v).replace(/==(.+?)==/g,'<mark>$1</mark>').replace(/_{3,}/g,'<i class="bk" aria-label="blank"></i>');
function noteHead(s,key){return `<div class="bht-nh"><div class="hd">${head(s)}</div><div class="bht-pen">${PEN}<span>${key||'<mark>Highlighted</mark> = write it down'}</span></div></div>`;}
const stepAttrs=t=>t.reveal==='click'?{cls:' bht-steps steps',data:' data-at="1"',on:i=>i===0?' st on':' st',res:' bht-steps-res steps'}:{cls:'',data:'',on:()=>'',res:''};

/* Boil it down: one full sentence, the short note it shrinks to, and the few
   words or signs that hold it all, each line smaller in words and larger in
   type. A strip of shorthand signs sits beside it. For teaching students how
   to take a note, once, near the start of a lesson. */
function boilDown(s){
  const t=s.template||{},r=stepAttrs(t),K=arr(t.keys).slice(0,6);
  const row=(i,cls,lab,txt)=>txt?`<div class="bht-bd-row ${cls}${r.on(i)}"><span class="lab"><em>${i+1}</em>${esc(lab)}</span><p class="ink">${note(txt)}</p></div>`:'';
  const keys=K.length?`<aside class="bht-bd-keys"><span>${esc(t.keysLabel||'Shorthand')}</span>${K.map(k=>`<div><b>${esc(k.sign)}</b><p>${esc(k.means)}</p></div>`).join('')}</aside>`:'';
  return board('boil-down','dark',pad(noteHead(s)+grow(`<div class="bht-bd${K.length?'':' solo'}"><div class="bht-bd-rows${r.cls}"${r.data}>${row(0,'full',t.sentenceLabel||'The whole sentence',t.sentence)}${row(1,'short',t.noteLabel||'Your note',t.note)}${row(2,'core',t.coreLabel||'In a few words',t.core)}</div>${keys}</div>`)+foot(s.footer),'tight'));
}

/* The notebook page: a page of notes as it should look on the student's desk.
   Up to four rows, each a question in the margin and one to three short lines
   beside it, and a summary line across the bottom with blanks to finish. An
   optional picture is clipped to the page. With reveal: 'click' every question
   shows from the start and its notes appear one row at a time, so the class
   answers first. */
function notebookPage(s){
  const t=s.template||{},r=stepAttrs(t),R=arr(t.rows).slice(0,4),v=t.visual;
  const rows=R.map((x,i)=>`<div class="bht-np-row${r.on(i)}"><div class="cue">${note(x.cue)}</div><div class="ink">${arr(x.lines).slice(0,3).map(l=>`<p>${note(l)}</p>`).join('')}</div></div>`).join('');
  const sum=t.summary?`<div class="bht-np-sum"><span>${esc(t.summaryLabel||'Finish the summary')}</span><p>${note(t.summary)}</p></div>`:'';
  return board('notebook-page','dark',pad(noteHead(s)+grow(`<div class="bht-np${v?' pic':''}"><div class="bht-np-page"><div class="bht-np-rows${r.cls}"${r.data}>${rows}</div>${sum}</div>${v?`<div class="bht-np-pic">${frame(v,'',{})}${t.caption?`<p>${rich(t.caption)}</p>`:''}</div>`:''}</div>`)+foot(s.footer),'tight'));
}

/* The growing chart: one chart that comes back through a lesson with a row
   more each time, and comes back full on the retelling slide. Up to six rows;
   a row's state is done, now (lit, the one to write) or next (named, its cells
   left as dotted lines). band: true makes a row one line across the chart, for
   an event the other rows sit before and after. */
function growingChart(s){
  const t=s.template||{},C=arr(t.columns).slice(0,5),R=arr(t.rows).slice(0,6);
  const hd=`<div class="bht-gc-row hd"><div>${esc(t.rowLabel||'')}</div>${C.map(c=>`<div>${esc(c)}</div>`).join('')}</div>`;
  const rows=R.map(x=>{
    const st=x.state==='now'||x.state==='next'?x.state:'done';
    if(x.band)return `<div class="bht-gc-band ${st}"><b>${esc(x.name)}</b><p>${st==='next'?'<i class="dot"></i>':note(x.text)}</p></div>`;
    const cells=C.map((_,i)=>`<div class="c">${st==='next'?'<i class="dot"></i>':`<p>${note(arr(x.cells)[i]||'')}</p>`}</div>`).join('');
    return `<div class="bht-gc-row ${st}"><div class="c nm"><b>${esc(x.name)}</b>${x.note?`<span>${esc(x.note)}</span>`:''}</div>${cells}</div>`;
  }).join('');
  return board('growing-chart','dark',pad(noteHead(s,t.penKey?note(t.penKey):'')+grow(`<div class="bht-gc" style="--cols:${Math.max(1,C.length)}">${hd}${rows}</div>`)+foot(s.footer),'tight'));
}

/* Sketch it: a diagram a student can draw in two to four moves. Each frame
   repeats the drawing so far and adds its own nodes and lines, new ones in
   highlighter, with one sentence under it saying what the new line means.
   Nodes are short codes, spelled out in the key, because a student has to
   draw them. Lines: promise (solid), loose (dashed, not a promise to fight),
   backs (thin) and plan (a red arrow). x and y are percent of the frame. */
const SKETCH_LINES={promise:'Promise to fight together',loose:'Friendly, but no promise',backs:'Backs it up',plan:'War plan'};
function sketchSteps(s){
  const t=s.template||{},r=stepAttrs(t),F=arr(t.frames).slice(0,4),n=Math.max(1,F.length),W=260,H=200;
  const at={},used=[];let nodes=[],links=[];
  const out=F.map((f,i)=>{
    const newN=arr(f.nodes),newL=arr(f.links);
    newN.forEach(q=>{at[String(q.id)]={x:Math.round(num(q.x,50)*W/100),y:Math.round(num(q.y,50)*H/100)};});
    nodes=nodes.map(q=>({q:q.q,fresh:false})).concat(newN.map(q=>({q,fresh:true})));
    links=links.map(q=>({q:q.q,fresh:false})).concat(newL.map(q=>({q,fresh:true})));
    const svg=links.map(({q,fresh})=>{
      const a=at[String(q.from)],b=at[String(q.to)];if(!a||!b)return '';
      const type=Object.prototype.hasOwnProperty.call(SKETCH_LINES,q.type)?q.type:'promise';if(used.indexOf(type)<0)used.push(type);
      let tip='',bx=b.x,by=b.y;
      if(type==='plan'){const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,back=24;bx=Math.round(b.x-ux*back);by=Math.round(b.y-uy*back);const px=-uy,py=ux;tip=`<polygon class="plan" points="${bx},${by} ${Math.round(bx-ux*13+px*8)},${Math.round(by-uy*13+py*8)} ${Math.round(bx-ux*13-px*8)},${Math.round(by-uy*13-py*8)}"/>`;}
      return `<line class="${type}${fresh?' new':''}" x1="${a.x}" y1="${a.y}" x2="${bx}" y2="${by}"/>${tip}`;
    }).join('');
    const dots=nodes.map(({q,fresh})=>{const p=at[String(q.id)];return `<span class="nd${fresh?' new':''}" style="left:${(p.x/W*100).toFixed(1)}%;top:${(p.y/H*100).toFixed(1)}%">${esc(q.id)}</span>`;}).join('');
    return `<div class="bht-sk-f${r.on(i)}"><div class="nt"><em>${i+1}</em><b>${esc(f.label)}</b></div><div class="draw"><div class="ink"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${svg}</svg>${dots}</div></div><p class="ink">${note(f.text)}</p></div>`;
  }).join('');
  const names=arr(t.names).slice(0,10).map(x=>`<span><b>${esc(x.id)}</b> ${esc(x.name)}</span>`).join('');
  const L=t.lines||{};
  const kinds=used.map(k=>`<span class="ln"><svg viewBox="0 0 44 12" aria-hidden="true"><line class="${k}" x1="2" y1="6" x2="${k==='plan'?30:42}" y2="6"/>${k==='plan'?'<polygon class="plan" points="42,6 29,0 29,12"/>':''}</svg>${esc(L[k]||SKETCH_LINES[k])}</span>`).join('');
  return board('sketch-steps','dark',pad(noteHead(s,'Draw the <mark>new part</mark> each time')+grow(`<div class="bht-sk${r.cls}"${r.data} style="grid-template-columns:repeat(${n},minmax(0,1fr))">${out}</div><div class="bht-sk-key"><div>${kinds}</div>${names?`<div>${names}</div>`:''}</div>`)+foot(s.footer),'tight'));
}

/* Code the margin: up to eight events in order, each with an empty box where
   the student writes a letter for the idea at work, from a key of two to five
   codes across the top. Every row carries its answer: the codes and a few
   words of why. The first row is worked as the model. With reveal: 'click' the
   boxes stay empty until each row is pressed, so the class codes first. */
function marginCodes(s){
  const t=s.template||{},r=stepAttrs(t),K=arr(t.codes).slice(0,5),R=arr(t.rows).slice(0,8);
  const idx=c=>K.findIndex(k=>String(k.letter)===String(c));
  const key=K.map((k,i)=>`<div class="k c${i+1}"><em>${esc(k.letter)}</em><span>${esc(k.name)}</span></div>`).join('');
  const rows=R.map((x,i)=>{
    const cs=arr(x.codes).filter(c=>idx(c)>=0);
    return `<div class="bht-mg-row${r.on(i)}"><div class="box"><span class="ans">${cs.map(c=>`<em class="c${idx(c)+1}">${esc(c)}</em>`).join('')}</span></div><span class="dt">${esc(x.date)}</span><p>${note(x.text)}</p><p class="why ans">${rich(x.why)}</p></div>`;
  }).join('');
  return board('margin-codes','dark',pad(noteHead(s,t.penKey?note(t.penKey):'Write the <mark>letter</mark> in your margin')+`<div class="bht-mg-key">${key}</div>`+grow(`<div class="bht-mg${R.length>6?' many':''}${r.cls}"${r.data}>${rows}</div>`)+foot(s.footer),'tight'));
}

/* ── round 22: an argument with a third side (Topic 8.2, 2026-12-30) ─────────
   Six shapes for a contest of ideas and the people who would not line up.
   Color carries the same meaning in all six: blue for one side, red for the
   other, green for the answer that is neither. A word always says it too. */

/* Rival offers: two sides answer the same question, each as an offer with its
   promise, how it works, and the small print the offer leaves out. */
function rivalOffers(s){
  const t=s.template||{};
  const card=(x,c)=>{const o=x||{};
    return `<div class="bht-ro-card ${c}"><div class="top"><span>${esc(o.tag||'')}</span><b>${esc(o.name)}</b></div><div class="pr"><em>${esc(t.promiseLabel||'The promise')}</em><p>${rich(o.promise)}</p></div><ul>${arr(o.how).slice(0,4).map(h=>`<li>${rich(h)}</li>`).join('')}</ul><div class="fine"><em>${esc(t.fineLabel||'The small print')}</em><p>${rich(o.fine)}</p></div></div>`;};
  const q=t.question?`<div class="bht-ro-q"><p>${rich(t.question)}</p></div>`:'';
  return board('rival-offers','dark',pad(head(s)+q+grow(`<div class="bht-ro">${card(t.left,'l')}${card(t.right,'r')}</div>`)+foot(s.footer),'tight'));
}

/* Mirror moves: the same event in the middle, what one side called it on the
   left and what the other side called it on the right. Up to three moves. */
function mirrorMoves(s){
  const t=s.template||{},R=arr(t.moves).slice(0,3);
  const hd=`<div class="bht-mm-row hd"><b class="l">${esc((t.left||{}).name)}</b><b class="m">${esc(t.middle||'The move')}</b><b class="r">${esc((t.right||{}).name)}</b></div>`;
  const rows=R.map(x=>`<div class="bht-mm-row"><div class="see l">${x.leftWord?`<span>${esc(x.leftWord)}</span>`:''}<p>${rich(x.left)}</p></div><div class="mv"><em>${esc(x.date)}</em><p>${rich(x.move)}</p></div><div class="see r">${x.rightWord?`<span>${esc(x.rightWord)}</span>`:''}<p>${rich(x.right)}</p></div></div>`).join('');
  return board('mirror-moves','dark',pad(head(s)+grow(`<div class="bht-mm">${hd}${rows}</div>`)+foot(s.footer),'tight'));
}

/* Two captions: one real picture, shown whole, and two writers' words about
   it. A caption prints in quotation marks only when quoted is true; otherwise
   it says Summarized. For teaching that a caption is a source too. */
function twoCaptions(s){
  const t=s.template||{},C=arr(t.captions).slice(0,2);
  const card=(c,i)=>`<div class="bht-tc-card ${i?'r':'l'}"><span>${esc(c.who)}</span><p>${c.quoted?'&#8220;':''}${rich(c.text)}${c.quoted?'&#8221;':''}</p>${c.quoted?'':'<em>Summarized</em>'}${c.note?`<small>${rich(c.note)}</small>`:''}</div>`;
  return board('two-captions','dark',pad(head(s)+grow(`<div class="bht-tc"><div class="bht-tc-pic" style="aspect-ratio:${Math.max(.4,num(t.ratio,1.5))}">${pic(t.visual,{fit:'contain',placeholder:'Add the real picture'})}${tag(t.visual,(t.visual||{}).tagPos||'tl')}</div><div class="bht-tc-cards">${C.map(card).join('')}${t.question?`<p class="ask">${rich(t.question)}</p>`:''}</div></div>`)+foot(s.footer),'tight'));
}

/* Roll call: everyone who was in the room, as desk cards in alphabetical
   order, colored by group, so the class sees how mixed the room was. Up to
   thirty names; groups carry a tone (blue, red, green, gold, plain) and a
   mark, so color is never the only cue. */
function rollCall(s){
  const t=s.template||{},G=arr(t.groups).slice(0,4),N=arr(t.names).slice(0,30),by={};
  G.forEach(g=>{by[String(g.id)]=g;});
  const mark=g=>g&&g.mark?`<i>${esc(g.mark)}</i>`:'';
  const cells=N.map(n=>{const g=by[String(n.group)]||{};return `<div class="c ${esc(g.tone||'plain')}">${mark(g)}<b>${esc(n.name)}</b></div>`;}).join('');
  const key=G.map(g=>`<div class="k ${esc(g.tone||'plain')}"><em>${N.filter(n=>String(n.group)===String(g.id)).length}</em><p>${mark(g)}${rich(g.label)}</p></div>`).join('');
  return board('roll-call','dark',pad(head(s)+grow(`<div class="bht-rcl"><div class="bht-rcl-g">${cells}</div><div class="bht-rcl-k">${key}</div></div>`)+foot(s.footer),'tight'));
}

/* A third answer: someone divides the world in two, and the people left out
   stand in the middle, larger than either side. */
function thirdAnswer(s){
  const t=s.template||{},C=t.center||{};
  const side=(x,c)=>{const o=x||{};return `<div class="bht-ta-side ${c}"><span>${esc(o.tag)}</span><b>${esc(o.name)}</b>${o.text?`<p>${rich(o.text)}</p>`:''}</div>`;};
  return board('third-answer','dark',pad(head(s)+grow(`<div class="bht-ta">${side(t.left,'l')}<div class="bht-ta-mid">${C.quote?`<p class="q">&#8220;${rich(C.quote)}&#8221;</p>`:''}<b>${esc(C.number)}</b>${C.unit?`<span>${esc(C.unit)}</span>`:''}${C.text?`<p>${rich(C.text)}</p>`:''}</div>${side(t.right,'r')}</div>${t.source?`<p class="bht-ta-src">${rich(t.source)}</p>`:''}`)+foot(s.footer),'tight'));
}

/* The fault line: up to three causes on the left, two sides split by a crack in
   the middle, up to four effects on the right, and a path that goes round the
   crack for those who refused both sides. For the retelling slide of a
   conflict that split a world and met a third answer. */
function faultLine(s){
  const t=s.template||{},A=arr(t.causes).slice(0,3),E=arr(t.effects).slice(0,4),L=t.left||{},R=t.right||{},P=t.path||{};
  const col=(h,X,c)=>`<div class="bht-fl2-col ${c}"><span class="h">${esc(h)}</span>${X.map(x=>`<div class="it"><b>${esc(x.name)}</b>${x.text?`<p>${rich(x.text)}</p>`:''}</div>`).join('')}</div>`;
  const crack=`<svg viewBox="0 0 60 300" preserveAspectRatio="none" aria-hidden="true"><polyline points="34,0 20,42 40,84 16,130 42,172 18,216 38,258 26,300"></polyline></svg>`;
  const camp=(x,c)=>`<div class="camp ${c}"><b>${esc(x.name)}</b><p>${rich(x.text)}</p></div>`;
  return board('fault-line','dark',pad(head(s)+grow(`<div class="bht-fl2">${col(t.causesLabel||'Causes',A,'cs')}<i class="ar"></i><div class="bht-fl2-mid"><span class="h">${esc(t.middleLabel||'The struggle')}</span><div class="bd">${camp(L,'l')}${crack}${camp(R,'r')}</div>${t.both?`<p class="both">${rich(t.both)}</p>`:''}</div><i class="ar"></i>${col(t.effectsLabel||'Effects',E,'ef')}</div><div class="bht-fl2-path"><b>${esc(P.label)}</b><p>${rich(P.text)}</p><i></i></div>`)+foot(s.footer),'tight'));
}


/* ── round 23: a comparison of two powers (Topic 8.3, 2026-12-30) ────────────
   Five shapes for two rivals who reach for the same tools and use them
   differently. Color means the same thing in all five, as in round 22: blue
   for one side, red for the other, green for the people in between. A word or
   a line pattern always says it too, so color is never the only cue. */

const TANK='<svg class="tk" viewBox="0 0 120 60" aria-hidden="true"><path d="M8 38h84l10 8-8 10H14L4 46z"></path><path d="M26 36l6-14h34l10 14z"></path><rect x="66" y="25" width="50" height="5" rx="2"></rect></svg>';

/* The standoff: two lines facing each other across a measured gap, with what
   stands behind each line underneath. The empty middle is the point, so it
   carries the numbers: how far, how long, how many shots. */
function standoff(s){
  const t=s.template||{},G=t.gap||{};
  const side=(x,c)=>{const o=x||{},n=Math.max(1,Math.min(5,num(o.count,4)));return `<div class="bht-sdf-side ${c}"><div class="row">${Array.from({length:n},()=>TANK).join('')}</div><b>${esc(o.name)}</b><span>${esc(t.behindLabel||'Behind them')}</span><ul>${arr(o.behind).slice(0,3).map(b=>`<li>${rich(b)}</li>`).join('')}</ul></div>`;};
  return board('standoff','dark',pad(head(s)+grow(`<div class="bht-sdf">${side(t.left,'l')}<div class="bht-sdf-gap"><div class="m"><i></i><em>${esc(G.distance)}</em><i></i></div><div class="ns">${arr(G.facts).slice(0,2).map(f=>`<div><b>${esc(f.number)}</b><span>${esc(f.label)}</span></div>`).join('')}</div>${G.question?`<p>${rich(G.question)}</p>`:''}</div>${side(t.right,'r')}</div>`)+foot(s.footer),'tight'));
}

/* Two exits: the same request, to leave, made to two different powers. One
   door is blocked and one is open, and the last strip says how the two cases
   are not the same, so the comparison stays honest. */
function twoExits(s){
  const t=s.template||{};
  const door=(x,c)=>{const o=x||{},open=o.door==='open';
    const art=open?'<svg viewBox="0 0 110 150" aria-hidden="true"><rect class="fr" x="5" y="5" width="100" height="140"></rect><rect class="lt" x="14" y="14" width="82" height="131"></rect><path class="lf" d="M14 14l34 16v124l-34-9z"></path><path class="aw" d="M54 84h30m-10-11l11 11-11 11"></path></svg>':'<svg viewBox="0 0 110 150" aria-hidden="true"><rect class="fr" x="5" y="5" width="100" height="140"></rect><rect class="dk" x="14" y="14" width="82" height="131"></rect><path class="br" d="M10 44l90 22M10 66l90-22M10 98l90 22M10 120l90-22"></path></svg>';
    return `<div class="bht-txt2-d ${c} ${open?'open':'shut'}"><div class="hd"><span>${esc(o.tag)}</span><b>${esc(o.name)}</b></div><div class="mid"><div class="dr">${art}<em>${esc(o.stamp||(open?'Open':'Blocked'))}</em></div><div class="tx"><div><i>${esc(t.saidLabel||'It said')}</i><p>${rich(o.said)}</p></div><div><i>${esc(t.answerLabel||'The answer')}</i><p>${rich(o.answer)}</p></div></div></div></div>`;};
  return board('two-exits','dark',pad(head(s)+grow(`<div class="bht-txt2">${door(t.left,'l')}${door(t.right,'r')}</div>${t.careful?`<div class="bht-txt2-c"><b>${esc(t.carefulLabel||'Be careful')}</b><p>${rich(t.careful)}</p></div>`:''}`)+foot(s.footer),'tight'));
}

/* Stockpiles: two real series climbing on one honest scale that starts at
   zero, named at the end of each line, with the others who joined marked on
   the same years. The right-hand series is dashed, so the lines can be told
   apart without color. Give the source. */
function stockpiles(s){
  const t=s.template||{},x0=num(t.from,1945),x1=num(t.to,1990),mx=Math.max(1,num(t.max,45000)),W=1160,H=386,L=74,R=196,T=14,B=78;
  const X=y=>L+(num(y,x0)-x0)/(x1-x0)*(W-L-R),Y=v=>H-B-num(v,0)/mx*(H-T-B);
  const fmt=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,',');
  const grid=arr(t.ticks).map(v=>`<line class="g" x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}"></line><text class="ax" x="${L-10}" y="${Y(v)+6}" text-anchor="end">${fmt(v)}</text>`).join('');
  const yrs=arr(t.years).map(y=>`<text class="ax" x="${X(y)}" y="${H-B+24}" text-anchor="middle">${esc(y)}</text>`).join('');
  const line=(o,c)=>{const p=arr((o||{}).points);if(!p.length)return '';const e=p[p.length-1];
    return `<polyline class="ln ${c}" points="${p.map(q=>`${X(q[0]).toFixed(1)},${Y(q[1]).toFixed(1)}`).join(' ')}"></polyline><text class="nm ${c}" x="${X(e[0])+12}" y="${Y(e[1])+num(o.dy,6)}">${esc(o.name)}</text>`;};
  const pts=arr(t.marks).slice(0,4).map(m=>`<circle class="pt ${m.side==='right'?'r':'l'}" cx="${X(m.year)}" cy="${Y(m.value)}" r="7"></circle><text class="pv" x="${X(m.year)+num(m.dx,0)}" y="${Y(m.value)+num(m.dy,-14)}" text-anchor="${m.anchor==='end'?'end':m.anchor==='start'?'start':'middle'}">${esc(m.label)}</text>`).join('');
  const club=arr(t.joined).slice(0,5).map(j=>`<line class="jn" x1="${X(j.year)}" x2="${X(j.year)}" y1="${H-B}" y2="${H-B+34}"></line><circle class="jc" cx="${X(j.year)}" cy="${H-B}" r="6"></circle><text class="jt" x="${X(j.year)}" y="${H-B+50}" text-anchor="${j.anchor==='end'?'end':j.anchor==='start'?'start':'middle'}">${esc(j.name)}</text><text class="jy" x="${X(j.year)}" y="${H-B+69}" text-anchor="${j.anchor==='end'?'end':j.anchor==='start'?'start':'middle'}">${esc(j.year)}</text>`).join('');
  return board('stockpiles','dark',pad(head(s)+grow(`<div class="bht-skp"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t.alt||s.title)}">${t.unit?`<text class="ax" x="0" y="14">${esc(t.unit)}</text>`:''}${grid}${yrs}${line(t.left,'l')}${line(t.right,'r')}${pts}${club}</svg><div class="nt"><p>${rich(t.note)}</p>${t.source?`<small>${esc(t.source)}</small>`:''}</div></div>`)+foot(s.footer),'tight'));
}

/* Supply lines: one war with its own local sides in the middle, and what each
   outside power sent from its edge of the board. An open line is solid and a
   secret one is dashed, so the class can see who was hiding what. Other
   helpers go underneath their side. Built to be used several times in a row,
   so that the shape stays and only the war changes. */
function supplyLines(s){
  const t=s.template||{},M=t.war||{};
  const line=(x,c)=>`<div class="ln ${x.secret?'sec':'opn'}"><p>${rich(x.text)}</p><i></i><em>${esc(x.label||(x.secret?(t.secretLabel||'In secret'):(t.openLabel||'In the open')))}</em></div>`;
  const power=(x,c)=>{const o=x||{};return `<div class="bht-sup-p ${c}"><b>${esc(o.name)}</b>${arr(o.sent).slice(0,3).map(l=>line(l,c)).join('')}${o.others?`<p class="ot">${rich(o.others)}</p>`:''}</div>`;};
  const local=(x,c)=>{const o=x||{};return `<div class="sd ${c}"><b>${esc(o.name)}</b><p>${rich(o.wants)}</p></div>`;};
  return board('supply-lines','dark',pad(head(s)+grow(`<div class="bht-sup">${power(t.left,'l')}<div class="bht-sup-w"><div class="tp"><span>${esc(M.kind)}</span><b>${esc(M.place)}</b><em>${esc(M.dates)}</em></div><div class="lc">${local(M.a,'l')}<u>against</u>${local(M.b,'r')}</div><p class="ct">${rich(M.cost)}</p></div>${power(t.right,'r')}</div>`)+foot(s.footer),'tight'));
}

/* The toolbox: a retelling slide for two powers with the same tools. Each row
   is one tool, named in the middle, with how each side used it; the band
   underneath asks the question that separates them. */
function toolbox(s){
  const t=s.template||{},R=arr(t.tools).slice(0,3),N=t.no||{};
  const row=x=>`<div class="bht-tbx-r"><p class="l">${rich(x.left)}</p><div class="t"><b>${esc(x.name)}</b><span>${rich(x.text)}</span></div><p class="r">${rich(x.right)}</p></div>`;
  return board('toolbox','dark',pad(head(s)+grow(`<div class="bht-tbx"><div class="bht-tbx-r hd"><b class="l">${esc((t.left||{}).name)}</b><b class="t">${esc(t.middle||'Same tools')}</b><b class="r">${esc((t.right||{}).name)}</b></div>${R.map(row).join('')}<div class="bht-tbx-n"><p class="l">${rich(N.left)}</p><div class="t"><b>${esc(N.label)}</b></div><p class="r">${rich(N.right)}</p></div>${t.cost?`<p class="bht-tbx-c">${rich(t.cost)}</p>`:''}</div>`)+foot(s.footer),'tight'));
}

/* ── round 24: a promise and what became of it (Topic 8.4, 2026-12-31) ───────
   Six shapes for a story about land, grain and numbers. Gold is what was said
   or promised, green is what was really there, and red is what was taken away.
   A word or a pattern always says it too, so color is never the only cue. */

/* Good for, bad for: one source on paper, who made it and for whom, and then
   what it can and cannot prove. For teaching that a false source is still
   evidence of something. Leave either list empty and the slide asks for it. */
function goodFor(s){
  const t=s.template||{},A=arr(t.about).slice(0,3);
  const list=(x,c)=>{const o=x||{},it=arr(o.items).slice(0,3);return `<div class="bht-gf-c ${c}"><b><i>${c==='y'?'&#10003;':'&#10007;'}</i>${esc(o.label)}</b>${it.length?`<ul>${it.map(q=>`<li>${rich(q)}</li>`).join('')}</ul>`:`<p class="ask">${rich(o.prompt||'What do you think?')}</p>`}</div>`;};
  return board('good-for','dark',pad(head(s)+grow(`<div class="bht-gf"><div class="bht-gf-s"><q>${rich(t.quote)}</q><cite>${esc(t.source)}</cite>${t.gloss?`<p>${rich(t.gloss)}</p>`:''}</div><div class="bht-gf-r"><div class="bht-gf-a">${A.map(x=>`<div><span>${esc(x.label)}</span><p>${rich(x.text)}</p></div>`).join('')}</div><div class="bht-gf-v">${list(t.good,'y')}${list(t.poor,'n')}</div></div></div>`)+foot(s.footer),'tight'));
}

/* One field: the same piece of land drawn up to three times. Only the owner
   changes, so the drawing stays still while the words under it move. */
function oneField(s){
  const t=s.template||{},O=arr(t.owners).slice(0,3),L=arr(t.links);
  const furrow=k=>{let r='';for(let i=0;i<9;i++)r+=`<path d="M${20+i*30} 116L${84+i*14} 62"></path>`;
    const mark=k==='many'?'<g class="hs"><path d="M96 58h108v-22l-54-18-54 18z"></path><rect x="140" y="38" width="20" height="20"></rect></g>'
      :k==='house'?'<g class="hs"><path d="M126 58h48v-20l-24-16-24 16z"></path><rect x="143" y="44" width="13" height="14"></rect></g>'
      :'<g class="hs"><path d="M102 58h96V30h-96zM92 30h116l-22-15h-72z"></path><rect x="140" y="38" width="20" height="20"></rect></g>';
    return `<svg viewBox="0 0 300 122" aria-hidden="true"><path class="gd" d="M4 118L76 58h148l72 60z"></path><g class="fw">${r}</g>${mark}</svg>`;};
  const col=(o,i)=>`<div class="bht-of-c n${i}"><span class="yr">${esc(o.when)}</span>${furrow(o.art)}<b>${esc(o.owner)}</b><dl>${arr(o.rows).slice(0,3).map(r=>`<dt>${esc(r.label)}</dt><dd>${rich(r.text)}</dd>`).join('')}</dl></div>`;
  let out='';O.forEach((o,i)=>{if(i)out+=`<div class="bht-of-l"><i></i><p>${rich(L[i-1])}</p></div>`;out+=col(o,i);});
  return board('one-field','dark',pad(head(s)+grow(`<div class="bht-of k${O.length}">${out}</div>`)+foot(s.footer),'tight'));
}

/* Number ladder: a figure climbs one office at a time and gets bigger at each
   desk, and an order based on it comes back down to people who never had it.
   Say on the slide when the figures are invented to show the pattern. */
function numberLadder(s){
  const t=s.template||{},R=arr(t.rungs).slice(0,4),D=t.down||{};
  const n=R.length,mx=Math.max(1,...R.map(r=>num(r.size,1)));
  const rows=R.map((r,i)=>`<div class="bht-nl-r" style="margin-left:calc(${i*34}*var(--u))"><span class="of">${esc(r.office)}</span><div class="br"><i style="width:calc(${Math.max(16,num(r.size,1)/mx*300).toFixed(0)}*var(--u))"></i><b>${esc(r.figure)}</b></div>${r.said?`<em>${rich(r.said)}</em>`:''}</div>`).reverse().join('');
  return board('number-ladder','dark',pad(head(s)+grow(`<div class="bht-nl"><div class="bht-nl-u"><span class="hd">${esc(t.upLabel||'The number goes up')}</span>${rows}${t.note?`<small>${esc(t.note)}</small>`:''}</div><div class="bht-nl-d"><span class="hd">${esc(t.downLabel||'The order comes down')}</span><div class="ar" aria-hidden="true"></div><p class="od">${rich(D.order)}</p><p class="rs">${rich(D.result)}</p></div></div>`)+foot(s.footer),'tight'));
}

/* Claimed and grown: one row a year. The dashed outline is what was claimed or
   expected, the solid bar is what was really there, and the hatched part is
   what was taken from it. All on one scale that starts at zero. */
function claimedGrown(s){
  const t=s.template||{},Y=arr(t.years).slice(0,5),mx=Math.max(1,num(t.max,550));
  const w=v=>(Math.max(0,num(v,0))/mx*100).toFixed(2)+'%';
  const row=y=>`<div class="bht-cg-r"><b>${esc(y.year)}</b><div class="tk">${y.claimed?`<i class="cl" style="width:${w(y.claimed)}"><span>${esc(y.claimedLabel||y.claimed)}</span></i>`:''}<i class="gr" style="width:${w(y.grown)}"></i><i class="tn" style="width:${w(y.taken)}"><span>${esc(y.taken)}</span></i><em style="left:${w(y.grown)}">${esc(y.grown)}</em></div></div>`;
  const K=t.key||{};
  return board('claimed-grown','dark',pad(head(s)+grow(`<div class="bht-cg"><div class="bht-cg-k"><span class="cl">${esc(K.claimed||'Expected')}</span><span class="gr">${esc(K.grown||'Really grown')}</span><span class="tn">${esc(K.taken||'Taken by the state')}</span><u>${esc(t.unit)}</u></div>${Y.map(row).join('')}<div class="bht-cg-n"><p>${rich(t.note)}</p>${t.source?`<small>${esc(t.source)}</small>`:''}</div></div>`)+foot(s.footer),'tight'));
}

/* Land file: one or two places on one slide, each asked the same three
   questions. Use it again for each place, so only the answers change. */
function landFile(s){
  const t=s.template||{},F=arr(t.files).slice(0,2),q=arr(t.questions);
  const Q=[q[0]||'What was the problem?',q[1]||'Who decided?',q[2]||'What came of it?'];
  const file=f=>`<div class="bht-lf-f"><div class="hd"><div class="pc">${pic(f.visual,{})}${tag(f.visual,'br')}</div><div class="nm"><span>${esc(f.when)}</span><b>${esc(f.place)}</b><em class="${f.communist?'c':'n'}">${esc(f.mark)}</em></div></div>${[f.problem,f.decided,f.result].map((x,i)=>`<div class="rw r${i}"><span>${esc(Q[i])}</span><p>${rich(x)}</p></div>`).join('')}</div>`;
  return board('land-file','dark',pad(head(s)+grow(`<div class="bht-lf k${F.length}">${F.map(file).join('')}</div>`)+foot(s.footer),'tight'));
}

/* Land question: a retelling slide. One question on top, one place's whole
   chain under it, and then up to five other places with who decided and what
   came of it. Color is backed by a word in each card. */
function landQuestion(s){
  const t=s.template||{},M=t.main||{},P=arr(t.places).slice(0,5);
  const steps=arr(M.steps).slice(0,5).map((x,i)=>`${i?'<i class="ar" aria-hidden="true"></i>':''}<div class="st t${esc(x.tone||'g')}"><b>${esc(x.name)}</b><p>${rich(x.text)}</p></div>`).join('');
  return board('land-question','dark',pad(head(s)+grow(`<div class="bht-lq"><div class="bht-lq-m"><span class="wh">${esc(M.name)}</span><div class="ch">${steps}</div></div><div class="bht-lq-b">${esc(t.otherLabel||'And not only there')}</div><div class="bht-lq-p">${P.map(p=>`<div class="${p.communist?'c':'n'}"><b>${esc(p.name)}</b><span>${rich(p.who)}</span><p>${rich(p.result)}</p></div>`).join('')}</div></div>`)+foot(s.footer),'tight'));
}

/* ── round 25: a question put to a people (Topic 8.5, 2026-12-31) ────────────
   Six shapes for how colonies became countries. Gold is asking and talking,
   red is a refusal or a war, green is what people got. A word, a mark or a
   dashed line always says it too, so color is never the only cue. */

/* Ballot: one question, two slips of paper, what each one meant and how many
   chose it. Use it again whenever a ballot comes back in the lesson. */
function ballot(s){
  const t=s.template||{},S=arr(t.slips).slice(0,2);
  const slip=(x,i)=>{const r=x.share==null?'':`<div class="rs"><i style="width:${Math.max(0,Math.min(100,num(x.share,0)))}%"></i><b>${esc(x.result||x.share)}</b></div>`;
    return `<div class="bht-bv-c n${i}"><div class="pp"><b>${esc(x.word)}</b><span>${esc(x.gloss)}</span></div><p>${rich(x.means)}</p>${r}</div>`;};
  return board('ballot','dark',pad(head(s)+grow(`<div class="bht-bv"><div class="bht-bv-q"><span>${esc(t.place)}</span><q>${rich(t.question)}</q>${t.note?`<p>${rich(t.note)}</p>`:''}</div><div class="bht-bv-s">${S.map(slip).join('')}</div></div>`)+foot(s.footer),'tight'));
}

/* Asking ladder: up to four steps, lowest first, each a larger demand, with
   the people who stood on it and when. The same name can stand on two steps. */
function askingLadder(s){
  const t=s.template||{},R=arr(t.steps).slice(0,4);
  const step=(r,i)=>`<div class="bht-al-c"><div class="up">${arr(r.who).slice(0,2).map(w=>`<div class="wh${w.mover?' mv':''}"><span>${esc(w.when)}</span><b>${esc(w.name)}</b><p>${rich(w.text)}</p></div>`).join('')}</div><div class="st" style="height:calc(${84+i*50}*var(--u))"><b>${esc(r.label)}</b><p>${rich(r.text)}</p></div></div>`;
  return board('asking-ladder','dark',pad(head(s)+grow(`<div class="bht-al" style="grid-template-columns:repeat(${Math.max(1,R.length)},minmax(0,1fr))">${R.map(step).join('')}</div>${t.key?`<p class="bht-al-k"><i></i>${esc(t.key)}</p>`:''}`)+foot(s.footer),'tight'));
}

/* Eight answers: up to eight places that faced one vote, each with its answer
   and what came next. The one that answered differently is stamped and boxed. */
function eightAnswers(s){
  const t=s.template||{},T=arr(t.tiles).slice(0,8);
  return board('eight-answers','dark',pad(head(s)+grow(`<div class="bht-ea">${T.map(x=>`<div class="${x.apart?'ap':''}"><em>${esc(x.answer)}</em><b>${esc(x.name)}</b><span>${esc(x.then)}</span></div>`).join('')}</div><div class="bht-ea-n">${arr(t.notes).slice(0,2).map(n=>`<p>${rich(n)}</p>`).join('')}</div>`)+foot(s.footer),'tight'));
}

/* Fit test: reasons down the side, cases across the top, a mark in every box,
   and how each case ended. For testing an explanation against a case that does
   not fit it. */
function fitTest(s){
  const t=s.template||{},C=arr(t.cases).slice(0,5),R=arr(t.reasons).slice(0,4);
  const cols=`style="grid-template-columns:330u repeat(${Math.max(1,C.length)},minmax(0,1fr))"`.replace('330u','calc(330*var(--u))');
  const mark=v=>v===true?'<i class="y">&#10003;</i><span>Yes</span>':v===false?'<i class="n">&#10007;</i><span>No</span>':`<i class="p">~</i><span>${esc(v)}</span>`;
  const od=c=>c.odd?' od':'';
  return board('fit-test','dark',pad(head(s)+grow(`<div class="bht-fv"><div class="rw hd" ${cols}><div class="rl">${esc(t.corner||'')}</div>${C.map(c=>`<div class="cs${od(c)}"><b>${esc(c.name)}</b></div>`).join('')}</div>${R.map((r,i)=>`<div class="rw" ${cols}><div class="rl"><b>${esc(r.label)}</b><span>${esc(r.text)}</span></div>${C.map(c=>`<div class="mk${od(c)}">${mark(arr(c.marks)[i])}</div>`).join('')}</div>`).join('')}<div class="rw ed" ${cols}><div class="rl"><b>${esc(t.endLabel||'How it ended')}</b></div>${C.map(c=>`<div class="rd ${c.war?'w':'t'}${od(c)}">${esc(c.end)}</div>`).join('')}</div></div>`)+foot(s.footer),'tight'));
}

/* Whose border: up to three groups that wanted a different line on the map,
   each with a small drawing of what they asked for. art: split (two countries),
   pulled (a piece leaves and is brought back), inside (self-rule within). */
function whoseBorder(s){
  const t=s.template||{},C=arr(t.cards).slice(0,3);
  const art=k=>{const A='M22 20h196l18 34-14 62-70 18-104-8-34-40z';
    const w=k==='split'?'<path class="a" d="M22 20h92l-10 36 12 34-8 38-60-4-34-40z"></path><path class="b" d="M134 20h84l18 34-14 62-70 18-20-2 8-42-12-34z"></path>'
      :k==='pulled'?`<path class="a" d="${A}"></path><path class="c" d="M146 74l84-2-8 44-70 18-20-2z"></path><path class="ar" d="M252 104h-34M228 93l-12 11 12 11"></path>`
      :`<path class="a" d="${A}"></path><path class="d" d="M146 24h70l18 32-10 30-74 4z"></path>`;
    return `<svg viewBox="0 0 270 146" aria-hidden="true">${w}</svg>`;};
  return board('whose-border','dark',pad(head(s)+grow(`<div class="bht-wb" style="grid-template-columns:repeat(${Math.max(1,C.length)},minmax(0,1fr))">${C.map(c=>`<div class="bht-wb-c"><div class="hd">${art(c.art)}<div><span>${esc(c.type)}</span><b>${esc(c.name)}</b><em>${esc(c.when)}</em></div></div>${arr(c.rows).slice(0,3).map(r=>`<div class="rw"><span>${esc(r.label)}</span><p>${rich(r.text)}</p></div>`).join('')}</div>`).join('')}</div>`)+foot(s.footer),'tight'));
}

/* Two roads: a retelling slide. Two roads, up to three places on each, every
   row read left to right as asked, answered, ended. Under them, the groups who
   asked a different question. */
function twoRoads(s){
  const t=s.template||{},H=arr(t.heads),O=t.other||{};
  const road=(r,i)=>`<div class="bht-tr-g ${i?'w':'t'}"><div class="lb"><span>${esc(r.label)}</span></div><div class="rs">${arr(r.rows).slice(0,3).map(x=>`<div class="rw"><b>${esc(x.name)}</b><p>${rich(x.asked)}</p><i aria-hidden="true"></i><p>${rich(x.answer)}</p><i aria-hidden="true"></i><p>${rich(x.end)}</p></div>`).join('')}</div></div>`;
  return board('two-roads','dark',pad(head(s)+grow(`<div class="bht-tr"><div class="bht-tr-h"><span></span><span>${esc(H[0]||'They asked')}</span><span>${esc(H[1]||'The empire answered')}</span><span>${esc(H[2]||'How it ended')}</span></div>${arr(t.roads).slice(0,2).map(road).join('')}<div class="bht-tr-o"><b>${rich(O.label)}</b>${arr(O.items).slice(0,3).map(x=>`<div><b>${esc(x.name)}</b><p>${rich(x.text)}</p></div>`).join('')}</div></div>`)+foot(s.footer),'tight'));
}

/* ── round 26: who holds the keys (Topic 8.6, 2027-01-01) ─────────────────
   Six shapes for what changes hands when an empire leaves, and what does not.
   Gold is a key or a new holder, green is what kept going, red is a loss or an
   objection. A word or a mark always says it too. */

/* The key itself, drawn. house: a door key. wood: a long wooden key with pegs,
   the kind that fits a Nubian door lock. */
function keyArt(kind){
  return kind==='wood'
    ?'<svg viewBox="0 0 300 120" aria-hidden="true"><path class="w" d="M14 62c0-14 10-20 24-20h226c12 0 22 6 22 18s-10 18-22 18H38C24 78 14 74 14 62z"></path><path class="p" d="M206 42V18M228 42V18M250 42V18M272 44V22"></path><circle class="h" cx="36" cy="60" r="7"></circle></svg>'
    :'<svg viewBox="0 0 300 120" aria-hidden="true"><path class="k" d="M62 18a42 42 0 1 0 40 54h120v26h18V72h14v18h18V72h14V50H102A42 42 0 0 0 62 18zm0 24a18 18 0 1 1 0 36 18 18 0 0 1 0-36z" fill-rule="evenodd"></path></svg>';
}

/* Key tag: one real key on a luggage tag, with whose it was, where and when;
   the story in up to three steps; the owner's or a witness's words; and what
   the key opens now. Use it again each time a key comes back. An optional
   `visual` puts a picture on the tag in place of the drawn key. */
function keyTag(s){
  const t=s.template||{},S=arr(t.steps).slice(0,3);
  return board('key-tag','dark',pad(head(s)+grow('<div class="bht-kx'+(t.visual?' pic':'')+'"><div class="bht-kx-t"><i class="ho"></i>'+(t.visual?frame(t.visual,'bht-kx-img',{tagPos:'tl'}):keyArt(t.key))+'<b>'+esc(t.whose)+'</b><span>'+esc(t.place)+'</span><em>'+esc(t.when)+'</em></div><div class="bht-kx-s">'+(t.quote?'<blockquote>'+rich(t.quote)+(t.by?'<cite>'+esc(t.by)+'</cite>':'')+'</blockquote>':'')+'<ol>'+S.map(x=>'<li>'+rich(x)+'</li>').join('')+'</ol></div></div><div class="bht-kx-o"><span>'+esc(t.opensLabel||'What does it open now?')+'</span><p>'+rich(t.opens)+'</p></div>')+foot(s.footer),'tight'));
}

/* Line days: a strip of calendar pages. gap: true marks the days when people
   did not know; they are hatched, and a bracket over them says so. */
function lineDays(s){
  const t=s.template||{},D=arr(t.days).slice(0,6);
  const from=D.findIndex(d=>d.gap),count=D.filter(d=>d.gap).length;
  const cols='grid-template-columns:repeat('+Math.max(1,D.length)+',minmax(0,1fr))';
  return board('line-days','dark',pad(head(s)+grow('<div class="bht-ldy" style="'+cols+'">'+(count?'<div class="br" style="grid-column:'+(from+1)+'/span '+count+'"><b>'+esc(t.gapLabel)+'</b></div>':'')+D.map((d,i)=>'<div class="dy'+(d.gap?' gp':'')+(d.key?' ky':'')+'" style="grid-column:'+(i+1)+'"><div class="pg"><span>'+esc(d.month)+'</span><b>'+esc(d.day)+'</b></div><p>'+rich(d.text)+'</p></div>').join('')+'</div>'+(arr(t.notes).length?'<div class="bht-ldy-n">'+arr(t.notes).slice(0,3).map(n=>'<p>'+rich(n)+'</p>').join('')+'</div>':''))+foot(s.footer),'tight'));
}

/* Share bars: up to four bars cut into shares of one hundred, so a claim about
   who had what can be checked by eye. tone a, b or c; each part is named. */
function shareBars(s){
  const t=s.template||{},R=arr(t.rows).slice(0,4);
  return board('share-bars','dark',pad(head(s)+grow('<div class="bht-shb">'+R.map(r=>'<div class="rw"><div class="lb"><b>'+esc(r.label)+'</b><span>'+esc(r.when)+'</span></div><div><div class="ba">'+arr(r.parts).map(p=>'<div class="'+esc(p.tone||'a')+'" style="flex:'+num(p.share,1)+' 1 0">'+(p.name?'<b>'+esc(p.name)+'</b><span>'+esc(p.text)+'</span>':'')+'</div>').join('')+'</div>'+(r.note?'<p>'+rich(r.note)+'</p>':'')+'</div></div>').join('')+'</div>')+foot(s.footer),'tight'));
}

/* Both ways: one new border and the people who crossed it in both directions,
   with what is known about how many. */
function bothWays(s){
  const t=s.template||{},L=t.left||{},R=t.right||{};
  const row=f=>'<div class="ar '+(f.dir==='left'?'l':'r')+'"><b>'+esc(f.who)+'</b><span>'+rich(f.text)+'</span></div>';
  return board('both-ways','dark',pad(head(s)+grow('<div class="bht-bwy"><div class="sd"><b>'+esc(L.name)+'</b><span>'+esc(L.note)+'</span></div><div class="md"><em>'+esc(t.border)+'</em>'+arr(t.flows).slice(0,3).map(row).join('')+'</div><div class="sd"><b>'+esc(R.name)+'</b><span>'+esc(R.note)+'</span></div></div><div class="bht-bwy-c">'+arr(t.counts).slice(0,3).map(c=>'<div><b>'+esc(c.number)+'</b><p>'+rich(c.text)+'</p></div>').join('')+'</div>')+foot(s.footer),'tight'));
}

/* Argument test: one writer's claim at the top, and up to three facts held up
   against it, each stamped supports, modifies or refutes, with a because. */
function argumentTest(s){
  const t=s.template||{},W={supports:['Supports','&#10003;'],modifies:['Modifies','&#8644;'],refutes:['Refutes','&#10007;']};
  return board('argument-test','dark',pad(head(s)+grow('<div class="bht-atx-q"><p>'+rich(t.claim)+'</p><cite>'+esc(t.by)+'</cite></div><div class="bht-atx" style="grid-template-columns:repeat('+Math.max(1,arr(t.cards).length)+',minmax(0,1fr))">'+arr(t.cards).slice(0,3).map(c=>{const w=W[c.verdict]||W.modifies;return '<div class="cd '+esc(c.verdict)+'"><div class="st"><i>'+w[1]+'</i>'+w[0]+'</div><b>'+esc(c.name)+'</b><p>'+rich(c.fact)+'</p><p class="bc"><span>because</span> '+rich(c.because)+'</p></div>';}).join('')+'</div>')+foot(s.footer),'tight'));
}

/* Key ring: a retelling slide. Up to four keys on one ring; under each, who
   held it before, who held it after, and what kept going. */
function keyRing(s){
  const t=s.template||{},K=arr(t.keys).slice(0,4),H=arr(t.heads);
  const cols='grid-template-columns:calc(132*var(--u)) repeat('+Math.max(1,K.length)+',minmax(0,1fr))';
  const line=(k,i,c)=>'<div class="ln '+c+'" style="'+cols+'"><span>'+esc(H[i])+'</span>'+K.map(x=>'<p>'+rich(x[k])+'</p>').join('')+'</div>';
  return board('key-ring','dark',pad(head(s)+grow('<div class="bht-krg"><div class="hd" style="'+cols+'"><i class="rg"></i>'+K.map(x=>'<div class="ky">'+keyArt('house')+'<b>'+esc(x.name)+'</b><em>'+esc(x.note)+'</em></div>').join('')+'</div>'+line('before',0,'bf')+line('after',1,'af')+line('kept',2,'kp')+'</div>')+foot(s.footer),'tight'));
}

/* ── round 26: a day torn from the calendar (Topic 8.7, 2027-01-01) ──────────
   One date that comes back in different years, and what people did with it. */

/* Calendar leaves: up to three pages torn from a calendar, the same day in
   different years. With no rows it is an opening: each leaf over its own short
   story. With `labels` and each leaf's `rows` it is a table under the leaves,
   and with a `strip` it is a retelling slide. A row's text of '?' prints an
   empty box for the class to fill by talking. */
function calendarLeaves(s){
  const t=s.template||{},L=arr(t.leaves).slice(0,3),B=arr(t.labels).slice(0,4),S=t.strip;
  const tone=i=>['a','b','c'][i%3];
  const leaf=(x,i)=>`<div class="bht-cl-leaf ${tone(i)}"><div class="tp"><i></i><i></i><span>${esc(t.month)}</span></div><div class="dy"><b>${esc(t.day)}</b><em>${esc(x.year)}</em></div>${x.weekday?`<small>${esc(x.weekday)}</small>`:''}</div>`;
  const word=(x,i)=>x.word?`<div class="bht-cl-w ${tone(i)}">${esc(x.word)}</div>`:'';
  const cols=`style="grid-template-columns:${B.length?'calc(150*var(--u)) ':''}repeat(${Math.max(1,L.length)},minmax(0,1fr))"`;
  let body='';
  if(B.length){
    const cell=(v,i)=>v==='?'?`<div class="cv q ${tone(i)}" aria-label="To be filled in by the class">?</div>`:`<div class="cv ${tone(i)}"><p>${rich(v)}</p></div>`;
    body=`<div class="bht-cl rows${S?' full':''}"><div class="bht-cl-r top" ${cols}><div></div>${L.map((x,i)=>`<div class="hd">${leaf(x,i)}<div>${word(x,i)}<span>${esc(x.where)}</span></div></div>`).join('')}</div>${B.map((b,j)=>`<div class="bht-cl-r" ${cols}><div class="lb">${esc(b)}</div>${L.map((x,i)=>cell(arr(x.rows)[j],i)).join('')}</div>`).join('')}</div>`;
  }else body=`<div class="bht-cl open" ${cols}>${L.map((x,i)=>`<div class="bht-cl-c">${leaf(x,i)}${word(x,i)}<span class="wr">${esc(x.where)}</span><p>${rich(x.text)}</p></div>`).join('')}</div>`;
  const strip=S?`<div class="bht-cl-s"><b>${rich(S.label)}</b>${arr(S.items).slice(0,3).map(x=>`<div><b>${esc(x.name)}</b><p>${rich(x.text)}</p></div>`).join('')}</div>`:'';
  return board('calendar-leaves','dark',pad(head(s)+grow(body+strip)+foot(s.footer),'tight'));
}

/* No good choice: what people do, the two answers open to the people in
   charge, and what each answer costs them. Both arrows end badly for the one
   who has to choose, which is how nonviolent pressure works. */
function noGoodChoice(s){
  const t=s.template||{},A=arr(t.arms).slice(0,2);
  const arm=(a,i)=>`<div class="bht-ng-a"><div class="do"><span>${esc(i?'Or':'Either')}</span><b>${esc(a.does)}</b></div><i class="ar" aria-hidden="true"></i><div class="co"><span>${esc(t.costLabel||'What it costs')}</span><p>${rich(a.cost)}</p></div></div>`;
  return board('no-good-choice','dark',pad(head(s)+grow(`<div class="bht-ng"><div class="bht-ng-l">${frame(t.visual,'bht-ng-img',{tagPos:'tl'})}${t.caption?`<p class="cap">${rich(t.caption)}</p>`:''}</div><div class="bht-ng-r"><div class="act"><span>${esc(t.actLabel||'People do this')}</span><p>${rich(t.act)}</p></div><div class="who">${esc(t.who)}</div>${A.map(arm).join('')}</div></div>`)+foot(s.footer),'tight'));
}

/* Conflict grew: up to three places read left to right, a dispute, then the
   force used, then the larger dispute, with the circle growing in each row so
   the claim can be seen before it is read. A row whose last cell is '?' shows the
   question mark inside its big circle, for students to fill in. */
function conflictGrew(s){
  const t=s.template||{},H=arr(t.heads),R=arr(t.rows).slice(0,3);
  const dot=(r,q)=>`<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="${r}"></circle>${q?'<text x="30" y="43" text-anchor="middle" style="font:800 36px Montserrat,Helvetica,sans-serif;fill:#1f1a14">?</text>':''}</svg>`;
  return board('conflict-grew','dark',pad(head(s)+grow(`<div class="bht-cg"><div class="rw hd"><span></span><span>${esc(H[0]||'First, a dispute')}</span><span>${esc(H[1]||'Then, force')}</span><span>${esc(H[2]||'Then, a bigger dispute')}</span></div>${R.map(r=>`<div class="rw"><div class="nm"><b>${esc(r.place)}</b><span>${esc(r.who)}</span></div><div class="c1">${dot(9)}<p>${rich(r.dispute)}</p></div><div class="c2">${dot(17)}<p>${rich(r.force)}</p></div><div class="c3">${dot(28,r.grew==='?')}<p>${r.grew==='?'?rich('**You finish it.** Who joined in? Where did it go?'):rich(r.grew)}</p></div></div>`).join('')}</div>`)+foot(s.footer),'tight'));
}

/* Out of every hundred: one or two shares drawn as a hundred small squares,
   counted from the top left, with the number printed large. Say where the
   figure comes from and what it is a share of. */
function perHundred(s){
  const t=s.template||{},P=arr(t.panels).slice(0,2);
  const grid=n=>{let o='';for(let i=0;i<100;i++)o+=`<rect class="${i<n?'on':'of'}" x="${(i%10)*20+1}" y="${Math.floor(i/10)*20+1}" width="17" height="17" rx="2"></rect>`;return `<svg viewBox="0 0 200 200" role="img" aria-label="${n} of 100 squares filled">${o}</svg>`;};
  return board('per-hundred','dark',pad(head(s)+grow(`<div class="bht-ph2${P.length<2?' one':''}">${P.map(x=>{const n=Math.max(0,Math.min(100,Math.round(num(x.n,0))));return `<div class="bht-ph2-p">${grid(n)}<div><b>${n}</b><span>${esc(x.of||'in every 100')}</span><p>${rich(x.text)}</p>${x.rest?`<small>${rich(x.rest)}</small>`:''}</div></div>`;}).join('')}</div>${t.source?`<p class="bht-ph2-s">${rich(t.source)}</p>`:''}`)+foot(s.footer),'tight'));
}

/* Two rooms: one speaker on one day, and what was said to two different
   audiences. Each room names its hour, who was listening and the exact words.
   An optional visual shows the page one of them comes from. For skill 2.B. */
function twoRooms(s){
  const t=s.template||{},R=arr(t.rooms).slice(0,2);
  const room=(r,i)=>`<div class="bht-rm2-r ${i?'b':'a'}"><div class="hd"><span>${esc(r.time)}</span><b>${esc(r.place)}</b></div><div class="au"><span>Who is listening</span><p>${rich(r.audience)}</p></div><q>${rich(r.quote)}</q>${r.visual?`<div class="im">${pic(r.visual,{fit:'contain'})}</div>`:''}${r.note?`<small>${rich(r.note)}</small>`:''}</div>`;
  return board('two-rooms','dark',pad(head(s)+grow(`<div class="bht-rm2"><div class="bht-rm2-s"><b>${esc((t.speaker||{}).name)}</b><span>${esc((t.speaker||{}).role)}</span><em>${esc(t.date)}</em></div><div class="bht-rm2-g">${R.map(room).join('')}</div>${t.question?`<p class="ask">${rich(t.question)}</p>`:''}</div>`)+foot(s.footer),'tight'));
}

const KINDS={
  'focus-lens':focusLens,'causal-fork':causalFork,'convergence':convergence,
  'perspective-bands':perspectiveBands,'scale-ladder':scaleLadder,
  'evidence-weave':evidenceWeave,'period-window':periodWindow,
  'thesis-build':thesisBuild,'decision-crossroads':decisionCrossroads,
  'retrieval-bridge':retrievalBridge,
'scene-case':sceneCase,
  'equation':equation,'equation-stack':equationStack,'equation-remove':equationRemove,
  'exchange':exchange,'exchange-flow':exchangeFlow,'exchange-hub':exchangeHub,
  'split-contrast':splitContrast,'split-mirror':splitMirror,'split-matrix':splitMatrix,'split-diagonal':splitDiagonal,
  'compounding':compounding,'compounding-snowball':compoundingSnowball,'compounding-stairs':compoundingStairs,
  'annotated':annotated,
  'timeline':timeline,'timeline-spans':timelineSpans,'timeline-lanes':timelineLanes,
  'source-quote':sourceQuote,'sharpen':sharpen,
  'beready-recall':brRecall,'beready-fix':brFix,'beready-bank':brBank,'beready-answer':brAnswer,'beready-odd':brOdd,
  'frame-letterbox':fLetterbox,'frame-question':fQuestion,'frame-placard':fPlacard,'frame-triptych':fTriptych,
  'frame-stepin':fStepIn,'frame-evidence':fEvidence,'frame-subtitle':fSubtitle,'frame-storyboard':fStoryboard,
  'frame-postcard':fPostcard,'frame-porthole':fPorthole,'frame-number':fNumber,'frame-cover':fCover,
  /* round 2 */
  'cause-chain':causeChain,'diffusion-path':diffusionPath,'split-venn':splitVenn,'continuity-change':continuityChange,
  'timeline-fortunes':timelineFortunes,
  'source-hipp':sourceHipp,'claim-evidence':claimEvidence,'cause-rank':causeRank,'myth-evidence':mythEvidence,
  'beready-sort':brSort,'close-321':close321,'close-retell':closeRetell,
  'frame-compare':fCompare,'frame-route':fRoute,
  /* round 3 */
  'case-file':caseFile,'branch-tree':branchTree,'face-off':faceOff,'sentence-frame':sentenceFrame,
  /* round 4 */
  'story-steps':storySteps,'frame-pair':fPair,
  /* round 5 */
  'story-scene':storyScene,'split-scenes':splitScenes,
  /* round 6 */
  'ledger':ledger,'verdict':verdict,'balance':balance,
  /* round 7 */
  'frame-full':fFull,
  /* round 10 */
  'road-map':roadMap,'launch-pad':launchPad,
  /* round 11 */
  'spectrum':spectrum,
  /* round 12 */
  'journey':journey,'cause-funnel':causeFunnel,
  /* round 13 */
  'cause-cards':causeCards,'cause-pillars':causePillars,'cause-wheel':causeWheel,
  'cause-gallery':causeGallery,'cause-map':causeMap,
  /* round 14 */
  'cine-lower':cineLower,'cine-handover':cineHandover,'cine-mirror':cineMirror,'cine-trio':cineTrio,
  'cine-chain':cineChain,'cine-matrix':cineMatrix,'cine-quote':cineQuote,'cine-banner':cineBanner,
  'cine-mosaic':cineMosaic,'cine-context':cineContext,
  /* round 15 */
  'flow-ribbons':flowRibbons,'push-pull':pushPull,'round-trip':roundTrip,
  'fine-print':finePrint,'departure-board':departureBoard,
  'role-swap':roleSwap,'main-street':mainStreet,'brick-wall':brickWall,
  'feedback-loop':feedbackLoop,'both-ends':bothEnds,
  /* round 17 */
  'yardstick':yardstick,'ripple':ripple,'long-shadow':longShadow,
  'redline':redline,'podium':podium,
  /* round 18 */
  'century-bookends':centuryBookends,'pressure-vise':pressureVise,'shockwave':shockwave,
  'promise-check':promiseCheck,'succession-board':successionBoard,
  /* round 19 */
  'near-misses':nearMisses,'pact-web':pactWeb,'calendar-month':calendarMonth,
  'telegram-stack':telegramStack,'fuse-and-powder':fuseAndPowder,
  /* round 20 */
  'no-mans-land':noMansLand,'state-levers':stateLevers,'evidence-xray':evidenceXray,
  'asked-promised':askedPromised,'rewired':rewired,
  /* round 26 (two topics built the same day), round 25, round 24, round 23, round 22, then round 21 */
  'key-tag':keyTag,'line-days':lineDays,'share-bars':shareBars,'both-ways':bothWays,
  'argument-test':argumentTest,'key-ring':keyRing,
  'calendar-leaves':calendarLeaves,'no-good-choice':noGoodChoice,'conflict-grew':conflictGrew,
  'per-hundred':perHundred,'two-rooms':twoRooms,
  'ballot':ballot,'asking-ladder':askingLadder,'eight-answers':eightAnswers,
  'fit-test':fitTest,'whose-border':whoseBorder,'two-roads':twoRoads,
  'good-for':goodFor,'one-field':oneField,'number-ladder':numberLadder,
  'claimed-grown':claimedGrown,'land-file':landFile,'land-question':landQuestion,
  'standoff':standoff,'two-exits':twoExits,'stockpiles':stockpiles,
  'supply-lines':supplyLines,'toolbox':toolbox,
  'rival-offers':rivalOffers,'mirror-moves':mirrorMoves,'two-captions':twoCaptions,
  'roll-call':rollCall,'third-answer':thirdAnswer,'fault-line':faultLine,
  'boil-down':boilDown,'notebook-page':notebookPage,'growing-chart':growingChart,
  'sketch-steps':sketchSteps,'margin-codes':marginCodes
};

/* ── the Key Concept band ─────────────────────────────────────────────── */

/* A slide that teaches a CED Key Concept names it, `kc: 'KC-3.1.IV'`, and
   every renderer passes what it drew through withKeyConcept() on the way to the stage:

     $('stage').innerHTML=window.BHSlideTemplates?window.BHSlideTemplates.withKeyConcept(s,renderSlide(s)):renderSlide(s);

   withKeyConcept() puts a band across the top of the 16:9 board carrying the code and
   the CED wording, in the look of the cockpit's Essential Question strip, and
   draws the slide below it, scaled to the room left. The band sits on the
   board, so it projects: the cockpit strip is hidden in project mode.

   The slide is scaled rather than overlaid on purpose. An overlay covers
   whatever that slide put at its top edge, an eyebrow or the top of a picture,
   and which slide that is depends on its kind, so every slide type would need
   its own fix. Shrinking the slide into the space below keeps every existing
   layout exactly as designed, a little smaller.

   The wording is never in the slide. It comes from
   window.BEHISTORICAL_KEY_CONCEPTS, generated from each lesson's
   collegeBoardKeyConcepts by scripts/build-key-concepts.js, for the topic of
   the deck on the page. A slide with no `kc` comes back untouched. */

const KC_TWO_LINES=250;
/* Past this a sentence runs to five lines. Only KC-6.2.IV.A.ii (Topic 7.7, 539
   characters) is this long; the next longest, 458, fits the three-line band. */
const KC_FOUR_LINES=480;
function deckTopic(){
  if(typeof window==='undefined')return '';
  const d=window.BEHISTORICAL_TEACHING||window.BEHISTORICAL_STUDENT_DECK;
  return d&&d.meta?String(d.meta.topic||'').replace(/^Topic\s+/i,'').trim():'';
}
function deckSlides(){
  if(typeof window==='undefined')return [];
  const d=window.BEHISTORICAL_TEACHING||window.BEHISTORICAL_STUDENT_DECK;
  return d&&Array.isArray(d.slides)?d.slides:[];
}
function keyConcept(code,topic){
  const all=typeof window!=='undefined'&&window.BEHISTORICAL_KEY_CONCEPTS||{};
  const list=arr(all[topic===undefined?deckTopic():topic]);
  return list.find(k=>k.code===code)||null;
}
/* One band height for the whole deck, so the slide does not change size
   between two slides that both carry a band. Three lines only when some KC on
   this deck needs them. */
function bandLines(topic){
  const longest=deckSlides().reduce((n,x)=>{const k=x&&x.kc&&keyConcept(x.kc,topic);return Math.max(n,k?k.text.length:0);},0);
  return longest>KC_FOUR_LINES?5:longest>KC_TWO_LINES?3:2;
}
function withKeyConcept(s,html){
  if(!s||typeof s.kc!=='string'||!s.kc)return html;
  installCss();
  const topic=deckTopic();
  const k=keyConcept(s.kc,topic);
  const text=k?k.text:'';
  return `<div class="bhkc bhkc-l${bandLines(topic)}" data-kc="${esc(s.kc)}"><div class="bhkc-band" role="note" aria-label="Key concept ${esc(s.kc)}"><span class="bhkc-code">${esc(s.kc)}</span><span class="bhkc-text">${esc(text)}</span></div><div class="bhkc-slide">${html}</div></div>`;
}

/* ── styles ────────────────────────────────────────────────────────────── */

const CSS=`
/* Round 9: scoped, fixed 16:9 design units, shared on every surface. */
.bht-slide .bht-r9{position:absolute;inset:0;padding:48u 60u;display:flex;flex-direction:column;gap:16u}
.bht-slide .bht-r9 .bht-h{font-size:42u;max-width:none}
.bht-slide .bht-r9 .bht-sub{font-size:20u;max-width:none}
.bht-slide .bht-r9 .bht-foot p{font-size:18u}
.bht-slide .r9-body{flex:1;min-height:0;display:flex;align-items:stretch;padding:8u 0}
.bht-slide .r9-body>div{width:100%;min-height:0}
.bht-slide .r9-body h3{font:700 30u/1.22 'Cinzel',Georgia,serif;color:var(--head);margin:0;overflow-wrap:break-word}
.bht-slide .r9-body p{font:400 24u/1.45 'Libre Baskerville',Georgia,serif;color:var(--fg);margin:0;overflow-wrap:break-word}
.bht-slide .r9-label{font:800 13u/1.3 'Montserrat',Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--acc);margin-bottom:12u}
.bht-slide .r9-lens{display:grid;grid-template-columns:440u 1fr;align-items:center;gap:76u}
.bht-slide .r9-orbit{width:390u;height:390u;border:2u solid var(--acc);border-radius:50%;display:flex;align-items:center;justify-content:center;position:relative}
.bht-slide .r9-orbit:before{content:'';position:absolute;inset:16u;border:1u solid var(--rulec);border-radius:50%}
.bht-slide .r9-orbit span{font:700 46u/1.1 'Cinzel',Georgia,serif;text-align:center;max-width:290u;overflow-wrap:break-word;color:var(--head)}
.bht-slide .r9-definition{display:flex;flex-direction:column;justify-content:center}
.bht-slide .r9-rule{height:2u;width:72u;background:var(--acc);margin:24u 0}
.bht-slide .r9-fork{display:flex;flex-direction:column;justify-content:center;gap:32u}
.bht-slide .r9-origin{max-width:700u;text-align:center;margin:0 auto;border-bottom:2u solid var(--acc);padding:0 20u 24u}
.bht-slide .r9-fork-arms{display:grid;grid-template-columns:1fr 1fr;gap:80u;position:relative}
.bht-slide .r9-arm{padding:18u 0 0 24u;border-left:2u solid var(--acc);display:flex;flex-direction:column;gap:14u}
.bht-slide .r9-arm .r9-label{margin:0}
.bht-slide .r9-converge{display:grid;grid-template-columns:1fr 70u 1fr;gap:36u;align-items:center}
.bht-slide .r9-drivers{display:flex;flex-direction:column;gap:24u}
.bht-slide .r9-drivers>div{border-bottom:1u solid var(--rulec);padding-bottom:18u}
.bht-slide .r9-gather{border:2u solid var(--acc);border-left:0;height:80%;position:relative}
.bht-slide .r9-gather:after{content:'';position:absolute;top:50%;left:100%;width:36u;height:2u;background:var(--acc)}
.bht-slide .r9-result{padding-left:12u;display:flex;flex-direction:column;gap:20u}
.bht-slide .r9-result h3{font-size:38u}
.bht-slide .r9-voices{display:flex;flex-direction:column;justify-content:center}
.bht-slide .r9-voice{display:grid;grid-template-columns:270u 1fr 1fr;gap:30u;align-items:center;border-top:1u solid var(--rulec);padding:24u 0}
.bht-slide .r9-voice:last-child{border-bottom:1u solid var(--rulec)}
.bht-slide .r9-voice-name{display:flex;align-items:center;gap:20u}
.bht-slide .r9-voice-name span{font:700 18u 'Montserrat',Arial,sans-serif;color:var(--acc)}
.bht-slide .r9-voice h3{font-size:26u}
.bht-slide .r9-voice p{font-size:22u}
.bht-slide .r9-scales{display:flex;flex-direction:column;justify-content:center;gap:20u}
.bht-slide .r9-scale{margin-left:calc(var(--step)*70*var(--u));padding:24u 0 22u 26u;border-left:4u solid var(--acc);border-bottom:1u solid var(--rulec);display:grid;grid-template-columns:160u 1fr;gap:8u 22u}
.bht-slide .r9-scale-tag{grid-row:span 2;padding-top:6u}
.bht-slide .r9-scale h3{font-size:28u}
.bht-slide .r9-scale p{font-size:22u}
.bht-slide .r9-weave{display:flex;flex-direction:column;justify-content:center;gap:40u}
.bht-slide .r9-sources{display:grid;grid-template-columns:1fr 1fr;gap:70u}
.bht-slide .r9-sources>div{border-top:3u solid var(--acc);padding-top:22u;display:flex;flex-direction:column;gap:12u}
.bht-slide .r9-sources p{font-size:22u;color:var(--sub)}
.bht-slide .r9-inference{display:grid;grid-template-columns:210u 1fr;gap:32u;border-top:1u solid var(--rulec);padding-top:26u}
.bht-slide .r9-inference p{font-size:28u}
.bht-slide .r9-periods{display:grid;grid-template-columns:1fr 1.15fr 1fr;align-items:stretch;gap:36u;padding:18u 0}
.bht-slide .r9-period{border-top:2u solid var(--acc);padding:28u 12u;display:flex;flex-direction:column;gap:20u}
.bht-slide .r9-pivot{background:var(--head);padding:28u;color:var(--bg)}
.bht-slide .r9-pivot h3,.bht-slide .r9-pivot p{color:var(--bg)}
.bht-slide .r9-pivot .r9-label{color:#d2b48c}
.bht-slide .r9-period h3{font-size:34u}
.bht-slide .r9-period p{font-size:23u}
.bht-slide .r9-period-note{font:600 16u/1.4 'Montserrat',Arial,sans-serif;margin-top:auto;border-top:1u solid var(--rulec);padding-top:18u}
.bht-slide .r9-thesis{display:flex;flex-direction:column;justify-content:center;gap:36u}
.bht-slide .r9-thesis-claim{border-left:5u solid var(--acc);padding:12u 0 12u 30u}
.bht-slide .r9-thesis-claim h3{font-size:38u;max-width:1000u}
.bht-slide .r9-thesis-base{display:grid;grid-template-columns:1fr 1fr;gap:60u;padding-left:35u}
.bht-slide .r9-thesis-base>div{border-top:1u solid var(--rulec);padding-top:22u}
.bht-slide .r9-decision{display:flex;flex-direction:column;justify-content:center;gap:26u}
.bht-slide .r9-constraint{display:grid;grid-template-columns:220u 1fr;gap:30u;border-bottom:2u solid var(--acc);padding-bottom:22u}
.bht-slide .r9-options{display:grid;grid-template-columns:1fr 1fr;gap:70u}
.bht-slide .r9-options>div{display:flex;flex-direction:column;gap:14u}
.bht-slide .r9-options p{font-size:23u}
.bht-slide .r9-decision-question{font:italic 24u/1.4 'Libre Baskerville',Georgia,serif;border-top:1u solid var(--rulec);padding-top:22u;color:var(--sub)}
.bht-slide .r9-retrieval{display:grid;grid-template-columns:1.4fr 1fr;gap:65u;align-items:center}
.bht-slide .r9-recall{display:flex;flex-direction:column;gap:26u}
.bht-slide .r9-recall>div{display:grid;grid-template-columns:42u 1fr;gap:20u;border-bottom:1u solid var(--rulec);padding-bottom:24u}
.bht-slide .r9-recall span{font:700 32u/1.2 'Cinzel',Georgia,serif;color:var(--acc)}
.bht-slide .r9-bridge{border-left:3u solid var(--acc);padding:22u 0 22u 30u}
.bht-slide .r9-bridge h3{font-size:34u;line-height:1.3}
.bht-slide{position:absolute!important;inset:0!important;width:auto!important;height:auto!important;padding:0!important;margin:0!important;background:#050606!important;container-type:size;overflow:hidden!important}
.bht{position:absolute;left:50%;top:50%;width:min(100cqw,177.7778cqh);aspect-ratio:16/9;transform:translate(-50%,-50%);container-type:inline-size;overflow:hidden;text-align:left}
.bht-in{--u:calc(100cqw/1280);position:absolute;inset:0;overflow:hidden;background:var(--bg);color:var(--fg);font-family:'Libre Baskerville',Georgia,serif;font-size:20u;line-height:1.5;letter-spacing:0;text-shadow:none}
.bht.dark{--bg:#101213;--fg:#f5f0e7;--acc:#c9a46a;--head:#fffdf7;--sub:#d2b48c;--soft:#aeb6b8;--rulec:#364044;--b:#c9a46a}
.bht.paper{--bg:#f5f0e7;--fg:#151718;--acc:#6b3e1f;--head:#1a1c1d;--sub:#5a5f5c;--soft:#5a5f5c;--rulec:#ddd2be;--b:#6b3e1f}
.bht *{box-sizing:border-box}
.bht b{color:var(--b);font-weight:700}
.bht p{margin:0}
.bht h2{margin:0}
.bht-pad{position:absolute;inset:0;padding:64u 76u;display:flex;flex-direction:column;gap:18u}
.bht-pad.tight{padding:52u 60u 48u}
.bht-pad.row{flex-direction:row}
.bht-grow{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;justify-content:center}
.bht-fill{flex:1 1 auto}
.bht-col{display:flex;flex-direction:column;gap:18u;min-width:0}
.bht-eb{font:800 14u/1.3 'Montserrat',Helvetica,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--acc)}
.bht-h{font:800 44u/1.12 'Cinzel',Georgia,serif;color:var(--head);max-width:26ch;overflow-wrap:break-word}
.bht-h b{color:inherit}
.bht-sub{font-size:21u;line-height:1.5;color:var(--sub);max-width:52ch}
.bht-lede{font-size:20u;line-height:1.55}
.bht-foot{display:flex;align-items:center;gap:18u}
.bht-foot i{width:56u;height:3u;background:var(--acc);flex:none}
.dark .bht-foot i{background:#c9a46a}
.paper .bht-foot i{background:#8c5a2b}
.bht-foot p{font-style:italic;font-size:20u;line-height:1.4;color:var(--sub)}
.bht-tag{position:absolute;z-index:4;border-radius:3u;padding:3u 7u;font:600 10u/1.3 'Montserrat',Helvetica,sans-serif;letter-spacing:.03em;white-space:nowrap}
.bht-tag.tr{right:14u;top:14u}.bht-tag.tl{left:14u;top:14u}.bht-tag.bl{left:14u;bottom:14u}.bht-tag.br{right:14u;bottom:14u}
.bht-ai{background:rgba(16,18,19,.62);color:rgba(245,240,231,.88)}
/* On these two picture slides the reconstruction label is big enough to read from the back row (7.5, 2026-12-28). */
.bht-cine-lower .bht-full>.bht-ai,.bht-story-scene .bht-sn-pic .bht-ai{font-size:16u;padding:5u 10u;background:rgba(16,18,19,.8);color:#f5f0e7;letter-spacing:.01em}
.bht-src{background:rgba(255,253,247,.86);color:#1a1c1d;white-space:normal;max-width:calc(100% - 28u)}
.bht-frame{position:relative;overflow:hidden;background:#0b0d0e}
.bht-img{position:absolute;left:0;top:0;width:100%;height:100%;display:block;max-width:none}
.bht-ph{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;border:2u dashed #5a5f5c;background:#1d2123;padding:24u;text-align:center}
.paper .bht-ph{background:#fffdf7;border-color:#ddd2be}
.bht-ph span{font:700 15u/1.5 'Montserrat',Helvetica,sans-serif;color:var(--soft)}
.bht-full{position:absolute;inset:0}
.bht-err{border-bottom:3u dotted #a8652d}
.bht-dots{display:flex;flex-wrap:wrap;gap:8u 12u;max-width:280u}
.bht-dots i{width:14u;height:14u;border-radius:50%;background:#8c5a2b}
.bht-dots i.on{background:#c9a46a;width:18u;height:18u}

/* equation */
.bht-eq{display:grid;justify-content:start;align-items:start;column-gap:24u;row-gap:10u;max-width:100%}
.bht-eq-term{display:flex;flex-direction:column;gap:10u;min-width:0}
.bht-eq-term b{font-family:'Cinzel',Georgia,serif;font-weight:900;font-size:1em;line-height:1;color:var(--head)}
.bht-eq-res{display:flex;align-items:baseline;gap:22u;margin-top:30u}
.bht-eq-res em{font:600 52u/1 'Cinzel',Georgia,serif;font-style:normal;color:var(--acc)}
.bht-eq-res b{font:900 60u/1 'Cinzel',Georgia,serif;color:var(--acc)}
.bht-eq-res span{font:600 16u/1.35 'Montserrat',Helvetica,sans-serif;color:var(--soft)}
.bht-eq-term span{font:600 16u/1.35 'Montserrat',Helvetica,sans-serif;color:var(--soft);max-width:190u}
.bht-eq-op{font:600 48u/1 'Cinzel',Georgia,serif;color:var(--acc);padding-top:2u}
.bht-eq-brace{display:flex;flex-direction:column;align-items:center;gap:10u;padding-top:6u}
.bht-eq-brace i{align-self:stretch;height:14u;border:2u solid var(--sub);border-top:0}
.bht-eq-brace.alt i{border-color:var(--acc)}
.bht-eq-brace span{font:800 14u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--sub)}
.bht-eq-brace.alt span{color:var(--acc)}
.bht-stk{display:flex;flex-direction:column;gap:14u}
.bht-stk-row{display:grid;grid-template-columns:60u 420u minmax(0,1fr);column-gap:24u;align-items:baseline}
.bht-stk-row .op{font:700 40u/1 'Cinzel',Georgia,serif;color:#8c5a2b;text-align:right}
.bht-stk-row .w{font:800 36u/1.1 'Cinzel',Georgia,serif;color:var(--head)}
.bht-stk-row .n{font-size:18u;line-height:1.4;color:var(--soft)}
.bht-stk-row.res .op,.bht-stk-row.res .w{color:var(--acc)}
.bht-stk-row.res .w{font-size:44u;font-weight:900}
.bht-stk-line{margin-left:84u;width:420u;height:4u;background:var(--head);margin-top:6u}
.bht-rm-row{display:grid;column-gap:40u}
.bht-rm{display:flex;flex-direction:column;gap:14u;min-width:0}
.bht-rm svg{width:44u;height:44u}
/* The equation-remove template also uses .bht-rm, with a 14u gap between its
   cards; without this the gap lands between every road-map stop too, and a
   six- or seven-stop road map runs off the board (found 2026-11-08 on the 5.10
   build branch; brought to main with 5.9 and 5.10, 2026-11-17). */
ol.bht-rm{gap:0}
.bht-rm svg *{fill:none;stroke:#a8652d;stroke-width:3}
.bht-rm b{font:900 44u/1.05 'Cinzel',Georgia,serif;color:var(--head);overflow-wrap:break-word}
.bht-rm p{font-size:20u;line-height:1.45}

/* exchange */
.bht-ex{display:grid;grid-template-columns:420u minmax(0,1fr);column-gap:56u;width:100%;height:100%}
.bht-ex .bht-h{font-size:42u;max-width:14ch}
.bht-ex-map{display:grid;grid-template-columns:minmax(0,1fr) 120u;column-gap:20u;min-height:0}
.bht-bands{display:flex;flex-direction:column;gap:12u}
.bht-band{flex:1;border-radius:10u;padding:0 28u;display:flex;align-items:center;gap:22u}
.bht-band .tg{font:800 12u/1.3 'Montserrat',Helvetica,sans-serif;letter-spacing:.18em;text-transform:uppercase;width:88u;flex:none}
.bht-band .tx{display:flex;flex-direction:column;gap:4u}
.bht-band .tx b{font:800 28u/1.15 'Cinzel',Georgia,serif;color:inherit}
.bht-band .tx span{font-size:17u;line-height:1.35;opacity:.88}
.bht-band.steel{background:#1a1c1d;color:#f5f0e7}.bht-band.steel .tg{color:#c9a46a}
.bht-band.mid{background:#e9dcc4;color:#1a1c1d}.bht-band.mid .tg{color:#6b3e1f}
.bht-band.bronze{background:#8c5a2b;color:#fffdf7}.bht-band.bronze .tg{color:#f3e2c4}
.bht-arrows{display:flex;justify-content:space-around}
.bht-varrow{display:flex;flex-direction:column;align-items:center;gap:6u;padding:18u 0}
.bht-varrow.second{padding-top:170u}
.bht-varrow .sh{flex:1;width:4u;background:#6b3e1f}
.bht-varrow .sh.dash{background:repeating-linear-gradient(180deg,#5a5f5c 0 10u,transparent 10u 17u)}
.bht-varrow .hd{width:18u;height:16u;background:#6b3e1f;flex:none}
.bht-varrow.second .hd{background:#5a5f5c}
.bht-varrow.up .hd{clip-path:polygon(50% 0,100% 100%,0 100%)}
.bht-varrow.down .hd{clip-path:polygon(0 0,100% 0,50% 100%)}
.bht-varrow span{font:800 13u/1 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#6b3e1f}
.bht-varrow.second span{color:#5a5f5c}
.dark .bht-varrow span{color:#d2b48c}
.bht-fl{display:flex;align-items:center;justify-content:space-between;gap:20u}
.bht-fl-place{display:flex;flex-direction:column;gap:6u;width:260u}
.bht-fl-place.r{text-align:right}
.bht-fl-place b{font:900 44u/1.05 'Cinzel',Georgia,serif;color:var(--head)}
.bht-fl-place span{font:600 16u/1.4 'Montserrat',Helvetica,sans-serif;color:var(--soft)}
.bht-fl-svg{width:560u;height:210u;flex:none;overflow:visible}
.bht-fl-svg path.a1{fill:none;stroke:#c9a46a;stroke-width:4}
.bht-fl-svg path.a2{fill:none;stroke:#d2b48c;stroke-width:4;stroke-dasharray:12 8}
.paper .bht-fl-svg path.a1{stroke:#6b3e1f}.paper .bht-fl-svg path.a2{stroke:#5a5f5c}
.bht-fl-svg .m1{fill:#c9a46a}.bht-fl-svg .m2{fill:#d2b48c}
.paper .bht-fl-svg .m1{fill:#6b3e1f}.paper .bht-fl-svg .m2{fill:#5a5f5c}
.bht-fl-svg text{text-anchor:middle;font:800 14px 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase}
.bht-fl-svg .t1{fill:#c9a46a}.bht-fl-svg .t2{fill:#d2b48c}
.paper .bht-fl-svg .t1{fill:#6b3e1f}.paper .bht-fl-svg .t2{fill:#5a5f5c}
.bht-hub{position:relative;width:100%;aspect-ratio:1128/480;max-height:100%}
.bht-hub svg{position:absolute;inset:0;width:100%;height:100%}
.bht-hub svg line{stroke:#8c5a2b;stroke-width:4}
.bht-hub svg marker path{fill:#8c5a2b}
.bht-hub svg circle{fill:#1a1c1d}
.dark .bht-hub svg circle{fill:#2b2f31}
.bht-hub-c{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:180u;text-align:center;font:900 28u/1.1 'Cinzel',Georgia,serif;color:#c9a46a}
.bht-hub-lab{position:absolute;width:200u;display:flex;flex-direction:column;gap:2u}
.bht-hub-lab.l{text-align:right}
.bht-hub-lab b{font:800 26u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-hub-lab span{font:600 15u/1.35 'Montserrat',Helvetica,sans-serif;color:var(--soft)}

/* splits */
.bht-sc{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr}
.bht-sc-l,.bht-sc-r{display:flex;flex-direction:column;gap:22u;min-width:0}
.bht-sc-l{background:#101213;color:#f5f0e7;padding:64u 56u 64u 76u;--acc:#c9a46a;--head:#fffdf7;--sub:#d2b48c}
.bht-sc-r{background:#f5f0e7;color:#151718;padding:64u 76u 64u 56u}
.bht-sc .bht-h{font-size:42u;max-width:13ch}
.bht-sc-track{position:relative;height:40u;display:flex;align-items:center;padding-left:120u;background:repeating-linear-gradient(90deg,#aeb6b8 0 4u,transparent 4u 14u) 0 50%/100% 2u no-repeat}
.bht-sc-text{display:flex;flex-direction:column;gap:14u}
.bht-sc-text p{font-size:21u;line-height:1.45}
.bht-kv{display:grid;grid-template-columns:110u minmax(0,1fr);row-gap:12u;column-gap:18u;align-items:baseline}
.bht-kv .k{font:800 14u/1.3 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#6b3e1f}
.bht-kv .v{font-size:19u;line-height:1.4}
.bht-mr-head,.bht-mr-row{display:grid;grid-template-columns:minmax(0,1fr) 170u minmax(0,1fr);align-items:center}
.bht-mr-head{margin-bottom:6u}
.bht-mr-head .l{font:900 34u/1.1 'Cinzel',Georgia,serif;color:#8c5a2b;text-align:right;padding-right:28u}
.bht-mr-head .r{font:900 34u/1.1 'Cinzel',Georgia,serif;color:var(--acc);padding-left:28u}
.bht-mr-row{border-bottom:1u solid var(--rulec);padding:18u 0}
.bht-mr-row .l{font-size:22u;line-height:1.4;text-align:right;padding-right:28u}
.bht-mr-row .r{font-size:22u;line-height:1.4;padding-left:28u}
.bht-mr-row .m{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#fffdf7;background:#1a1c1d;text-align:center;padding:10u 4u;border-radius:999u}
.dark .bht-mr-row .m{background:#c9a46a;color:#101213}
.bht-mx-head,.bht-mx-row{display:grid;grid-template-columns:150u repeat(var(--n),minmax(0,1fr));column-gap:24u;align-items:center}
.bht-mx-head{margin-bottom:6u}
.bht-mx-head .c{font:900 30u/1.1 'Cinzel',Georgia,serif;color:var(--acc);text-align:center}
.bht-mx-row{border-bottom:1u solid var(--rulec);padding:15u 0}
.bht-mx-row .c{font-size:21u;line-height:1.35;text-align:center}
.bht-mx-row .m{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#fffdf7;background:#1a1c1d;text-align:center;padding:10u 4u;border-radius:999u}
.bht-mx-span{border-bottom:0}
.bht-mx-span .c{grid-column:2 / -1;font-weight:700}
.dark .bht-mx-row .m{background:#c9a46a;color:#101213}
.bht-dg-cut{position:absolute;inset:0;width:100%;height:100%}
.bht-dg-cut polygon{fill:#1a1c1d}
.bht-dg-b{position:absolute;left:76u;top:64u;width:430u;display:flex;flex-direction:column;gap:18u;--acc:#c9a46a;--head:#fffdf7}
.bht-dg-b p{font-size:21u;line-height:1.5;color:#f5f0e7}
.bht-dg-a{position:absolute;right:76u;bottom:90u;width:430u;display:flex;flex-direction:column;gap:18u;align-items:flex-end;text-align:right}
.bht-dg-a p{font-size:21u;line-height:1.5}
.bht-dg-b .bht-h,.bht-dg-a .bht-h{font-size:38u;max-width:16ch}
.bht-dg-date{position:absolute;left:530u;top:250u;width:220u;height:220u;border-radius:50%;background:#c9a46a;display:flex;align-items:center;justify-content:center;box-shadow:0 10u 40u rgba(0,0,0,.3)}
.bht-dg-date span{font:900 58u/1 'Cinzel',Georgia,serif;color:#1a1c1d;text-align:center;padding:0 12u}

/* compounding */
.bht-cp{display:flex;flex-direction:column;gap:26u}
.bht-cp-row{display:flex;flex-direction:column;gap:8u}
.bht-cp-row .lab{display:flex;align-items:baseline;gap:16u}
.bht-cp-row .lab b{font:800 28u/1.1 'Cinzel',Georgia,serif;color:var(--head)}
.bht-cp-row .lab span{font-size:18u;color:var(--soft)}
.bht-cp-row .bht-cp-bar{display:flex;align-items:center}
.bht-cp-row .bht-cp-bar i{flex:1;height:8u;background:#8c5a2b;border-radius:4u 0 0 4u}
.bht-cp-row .bht-cp-bar em{width:18u;height:18u;border-radius:50%;background:var(--acc)}
.bht-sb{display:flex;align-items:flex-end;justify-content:space-between}
.bht-sb-step{display:flex;flex-direction:column;align-items:center;gap:14u;width:220u;text-align:center}
.bht-sb-step i{border-radius:50%;background:#c9a46a}
.paper .bht-sb-step i{background:#8c5a2b}
.bht-sb-step i.tw{background:#a8652d}
.bht-sb-step b{font:800 26u/1.1 'Cinzel',Georgia,serif;color:var(--head)}
.bht-sb-step span{font:600 15u/1.4 'Montserrat',Helvetica,sans-serif;color:var(--soft)}
.bht-sb-ar{font:400 34u/1 'Cinzel',Georgia,serif;color:var(--sub);padding-bottom:90u}
/* The stairs fill the space under the title and stand on its floor. A bar
   is the only part that gives way: when a two-line title, a Key Concept band
   or long step text leaves too little height, the bars shrink (each column by
   its own overflow) instead of running down through the footer (Topic 7.2,
   2026-12-15: a two-line title pushed every bar under the footer). */
.bht-st{display:grid;column-gap:10u;align-items:stretch;border-bottom:4u solid var(--head);flex:1 1 auto;min-height:0}
.bht-st-col{display:flex;flex-direction:column;justify-content:flex-end;gap:10u;min-width:0;min-height:0}
.bht-st-col b{font:800 26u/1.1 'Cinzel',Georgia,serif;color:var(--head);flex-shrink:0}
.bht-st-col span{font-size:17u;line-height:1.4;color:var(--soft);flex-shrink:0}
.bht-st-col i{display:block;background:#8c5a2b;border-radius:6u 6u 0 0;flex-shrink:1;min-height:18u}

/* annotated */
.bht-an{position:relative;flex:1;min-height:0}
.bht-an-img{position:absolute;left:0;top:1.8%;width:39%;height:92.9%;border-radius:10u}
.bht-an-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.bht-an-svg line{stroke:#c9a46a;stroke-width:1.5;vector-effect:non-scaling-stroke}
.bht-an-pin{position:absolute;width:18u;height:18u;margin:-9u 0 0 -9u;border:3u solid #c9a46a;border-radius:50%;box-sizing:border-box;pointer-events:none}
.bht-an-pin::after{content:'';position:absolute;left:50%;top:50%;width:6u;height:6u;margin:-3u 0 0 -3u;border-radius:50%;background:#c9a46a}
.paper .bht-an-svg line{stroke:#6b3e1f}.paper .bht-an-pin{border-color:#6b3e1f}.paper .bht-an-pin::after{background:#6b3e1f}
.bht-an.fit{container-type:size}
.bht-an-ld{position:absolute;width:0;width:hypot(var(--dx),var(--dy));height:0;margin-top:-.75px;border-top:1.5px solid #c9a46a;transform-origin:0 0;transform:rotate(atan2(var(--dy),var(--dx)));pointer-events:none}
.paper .bht-an-ld{border-top-color:#6b3e1f}
.bht-an-lab{position:absolute;left:51%;width:45%}
.bht-an-lab b{display:block;font:800 15u/1.3 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--acc)}
.bht-an-lab span{display:block;font-size:20u;line-height:1.4;margin-top:4u}

/* timelines */
.bht-tl{position:relative;width:100%;aspect-ratio:1128/330}
.bht-tl svg,.bht-sp svg,.bht-ln svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.bht-tl .axis{stroke:var(--head);stroke-width:3}
.bht-tl .tk{stroke:var(--soft);stroke-width:1.5}
.bht svg .ty{text-anchor:middle;font:600 13px 'Montserrat',Helvetica,sans-serif;fill:var(--soft)}
.bht-tl .pt{fill:#8c5a2b;stroke:var(--bg);stroke-width:3}
.bht-tl .st{fill:none;stroke:#8c5a2b;stroke-width:1.5}
.bht-tl-labs{position:absolute;inset:0}
.bht-tl-lab{position:absolute;width:17.73%}
.bht-tl-lab.up{bottom:64.2%}
.bht-tl-lab.down{top:59.4%}
.bht-tl-lab.r{text-align:right}
.bht-tl-lab b{display:block;font:900 26u/1.15 'Cinzel',Georgia,serif;color:var(--acc)}
.bht-tl-lab span{display:block;font-size:16u;line-height:1.35;margin-top:2u}
.bht-sp{position:relative;width:100%;aspect-ratio:1128/370}
.bht-sp .grid,.bht-ln .grid{stroke:var(--rulec);stroke-width:1.5}
.bht-sp rect.bronze{fill:#8c5a2b}.bht-sp rect.ox{fill:#6b3e1f}.bht-sp rect.steel{fill:#1a1c1d}.bht-sp rect.rust{fill:#a8652d}.bht-sp rect.iron{fill:#5a5f5c}
.dark .bht-sp rect.steel{fill:#aeb6b8}
.bht-sp .rl{font:700 15px 'Montserrat',Helvetica,sans-serif;fill:var(--soft)}
.bht-sp .rl.in{text-anchor:end;fill:#fffdf7}
.bht-sp-lab{position:absolute;left:0;width:16.4%}
.bht-sp-lab b{display:block;font:800 22u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-sp-lab span{display:block;font:600 13u/1.35 'Montserrat',Helvetica,sans-serif;color:var(--soft)}
.bht-ln{position:relative;width:100%;aspect-ratio:1128/440}
.bht-ln .lane.a{stroke:#c9a46a;stroke-width:3}.bht-ln .lane.b{stroke:#d2b48c;stroke-width:3}
.paper .bht-ln .lane.a{stroke:#6b3e1f}.paper .bht-ln .lane.b{stroke:#8c5a2b}
.bht-ln .pt{stroke:var(--bg);stroke-width:3}.bht-ln .pt.a{fill:#c9a46a}.bht-ln .pt.b{fill:#d2b48c}
.paper .bht-ln .pt.a{fill:#6b3e1f}.paper .bht-ln .pt.b{fill:#8c5a2b}
.bht-ln-name{position:absolute;left:0;font:800 22u/1.1 'Cinzel',Georgia,serif;color:var(--head);width:18%}
.bht-ln-ev{position:absolute;width:11.35%;min-height:15%;text-align:center}
.bht-ln-ev b{display:block;font:900 20u/1.15 'Cinzel',Georgia,serif;color:#c9a46a}
.bht-ln-ev.b b{color:#d2b48c}
.paper .bht-ln-ev b{color:#6b3e1f}
.bht-ln-ev span{display:block;font:600 14u/1.3 'Montserrat',Helvetica,sans-serif;color:var(--fg)}

/* source and sharpen */
.bht-sq{display:grid;grid-template-columns:minmax(0,1fr) 300u;column-gap:64u;width:100%;height:100%}
.bht-sq.solo{grid-template-columns:minmax(0,1fr)}
.bht-sq-mark{font:900 160u/.7 'Cinzel',Georgia,serif;color:#8c5a2b;margin-top:30u;height:80u}
.bht-sq-q{font-size:34u;line-height:1.45;color:var(--head);max-width:26ch}
.bht-sq-who{font:700 16u/1.4 'Montserrat',Helvetica,sans-serif;letter-spacing:.06em;color:var(--soft)}
.bht-sq-who i{font-family:'Libre Baskerville',Georgia,serif}
.bht-sq-side{display:flex;flex-direction:column;gap:14u;padding-top:18u}
.bht-sq-side p{font-size:18u;line-height:1.5}
.bht-sq-img{height:360u;border-radius:10u;background:#fffdf7;border:1u solid var(--rulec)}
.bht-sh{display:flex;flex-direction:column;gap:12u}
.bht-sh-k{font:800 14u/1.3 'Montserrat',Helvetica,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:var(--acc)}
.bht-sh-k.weak{color:var(--soft)}
.bht-sh-weak{position:relative;align-self:flex-start;margin-bottom:28u}
.bht-sh-weak span{font:800 60u/1.2 'Cinzel',Georgia,serif;color:#8d8f8c}
.bht-sh-weak span b{color:inherit}
.bht-sh-weak i{position:absolute;left:-8u;right:-8u;top:52%;height:6u;background:#a8652d;border-radius:3u;transform:rotate(-1.5deg)}
.bht-sh-strong{font-size:32u;line-height:1.45;color:var(--head);max-width:42ch}

/* BeReady */
.bht-br{position:absolute;inset:0;display:flex;flex-direction:column}
.bht-br-top{flex:1;min-height:0;padding:64u 76u 30u;display:grid;grid-template-columns:360u minmax(0,1fr);column-gap:60u}
.bht-br .bht-h{font-size:40u;max-width:12ch}
.bht-br-mid{display:flex;flex-direction:column;justify-content:center;min-width:0}
.bht-pills{display:flex;gap:10u;margin-top:8u;flex-wrap:wrap}
.bht-pills span{font:800 14u/1 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;border-radius:999u;padding:8u 16u;border:1.5u solid var(--sub);color:var(--sub)}
.bht-pills span.fill{background:var(--sub);color:var(--bg);border-color:var(--sub)}
.paper .bht-pills span{border-color:#6b3e1f;color:#6b3e1f}.paper .bht-pills span.fill{background:#6b3e1f;color:#fffdf7}
.bht-turn{padding:30u 76u 56u;display:grid;grid-template-columns:360u minmax(0,1fr);column-gap:60u;align-items:center;background:#f5f0e7;color:#151718;--b:#6b3e1f}
.paper .bht-turn{background:#1a1c1d;color:#f5f0e7;--b:#c9a46a}
.bht-turn div{font:900 34u/1.1 'Cinzel',Georgia,serif;color:var(--b)}
.bht-turn p{font-size:24u;line-height:1.45}
.bht-turn b{color:var(--b)}
.bht-rl{border-top:1u solid var(--rulec)}
.bht-rl > div{display:grid;grid-template-columns:130u minmax(0,1fr);column-gap:24u;padding:18u 0;border-bottom:1u solid var(--rulec);align-items:baseline}
.bht-rl b{font:800 14u/1.3 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--acc)}
.bht-rl p{font-size:24u;line-height:1.4}
.bht-fx .k,.bht-af .k{font:800 13u/1.3 'Montserrat',Helvetica,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:var(--soft);margin-bottom:14u}
.bht-fx .card{background:#fffdf7;border:1u solid #ddd2be;border-radius:10u;padding:28u 32u;color:#151718}
.bht-fx .card p{font-size:26u;line-height:1.55}
.bht-fx .ask{margin-top:18u;font:700 18u/1.4 'Montserrat',Helvetica,sans-serif;color:var(--acc)}
.bht-bk .chips{display:flex;flex-wrap:wrap;gap:12u}
.bht-bk .chips span{font:700 20u/1.2 'Montserrat',Helvetica,sans-serif;color:#6b3e1f;background:#efe4d0;border:1u solid #ddd2be;border-radius:999u;padding:10u 20u}
.bht-bk .ask,.bht-oo .ask,.bht-af .ask{margin-top:24u;font-size:26u;line-height:1.5}
.bht-bk .push,.bht-oo .push{margin-top:10u;font:700 16u/1.4 'Montserrat',Helvetica,sans-serif;color:var(--soft)}
.bht-af .a{font:900 96u/1 'Cinzel',Georgia,serif;color:var(--acc);overflow-wrap:break-word}
.bht-oo .list{border-top:1u solid var(--rulec)}
.bht-oo .list div{font:900 40u/1.2 'Cinzel',Georgia,serif;color:var(--head);padding:12u 0;border-bottom:1u solid var(--rulec)}

/* frames */
.bht-lb-top{position:absolute;left:0;right:0;top:0;height:110u;background:#050606;display:flex;align-items:flex-end;padding:0 76u 18u}
.bht-lb-img{position:absolute;left:0;right:0;top:110u;height:420u}
.bht-ff-img{position:absolute;inset:0;background:#030404}
.bht-lb-bot{position:absolute;left:0;right:0;bottom:0;height:190u;background:#050606;padding:26u 76u;display:flex;flex-direction:column;gap:10u}
.bht-lb-bot .bht-h{font-size:46u;max-width:none}
.bht-fq{position:absolute;inset:0;display:grid;grid-template-columns:520u minmax(0,1fr)}
.bht-fq.flip{grid-template-columns:minmax(0,1fr) 520u}
.bht-fq-copy{background:#f5f0e7;padding:64u 56u 64u 76u;display:flex;flex-direction:column;justify-content:center;gap:20u}
.bht-fq.flip .bht-fq-copy{padding:64u 76u 64u 56u}
.bht-fq-copy .bht-h{font-size:40u;max-width:14ch}
.bht-fq-img{height:100%}
.bht-pl-img{position:absolute;left:76u;top:56u;width:900u;height:506u;border:10u solid #fffdf7;border-radius:4u;box-shadow:0 24u 60u rgba(21,23,24,.28)}
.bht-pl-card{position:absolute;right:76u;bottom:76u;width:400u;background:#fffdf7;border:1u solid #ddd2be;border-radius:4u;padding:26u 28u;box-shadow:0 12u 30u rgba(21,23,24,.14);display:flex;flex-direction:column;gap:10u}
.bht-pl-card .n{font:900 34u/1.1 'Cinzel',Georgia,serif;color:#1a1c1d}
.bht-pl-card p{font-size:18u;line-height:1.5}
.bht-tp{display:grid;column-gap:16u;flex:1;min-height:0}
.bht-tp-p{position:relative;border-radius:4u;overflow:hidden}
.bht-tp-img{position:absolute;inset:0}
.bht-tp-p .cap{position:absolute;left:0;right:0;bottom:0;padding:60u 22u 18u;background:linear-gradient(180deg,rgba(5,6,6,0),rgba(5,6,6,.88));font:800 26u/1.15 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-frame-triptych .bht-h{font-size:38u;max-width:30ch}
.bht-si-veil{position:absolute;inset:0;background:linear-gradient(90deg,rgba(5,6,6,0) 30%,rgba(5,6,6,.9) 70%)}
.bht-si-copy{position:absolute;right:76u;top:0;bottom:0;width:470u;display:flex;flex-direction:column;justify-content:center;gap:20u}
.bht-si-copy .l{font-size:30u;line-height:1.45;color:#fffdf7}
.bht-si-copy .q{font-size:30u;line-height:1.45;font-weight:700;color:#c9a46a}
.bht-si-copy .n{margin-top:8u;font:600 15u/1.5 'Montserrat',Helvetica,sans-serif;color:#aeb6b8}
.bht-fe{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);column-gap:24u;flex:1;min-height:0}
.bht-fe .c{display:flex;flex-direction:column;gap:10u;min-height:0}
.bht-fe-img{flex:1;border-radius:4u}
.bht-fe-img.ev{background:#fffdf7;border:1u solid #ddd2be}
.bht-fe .k{font:800 13u/1.3 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#5a5f5c}
.bht-fe .k.ev{color:#6b3e1f}
.bht-frame-evidence .bht-h{font-size:36u;max-width:34ch}
.bht-sub-veil{position:absolute;left:0;right:0;bottom:0;height:280u;background:linear-gradient(180deg,rgba(5,6,6,0),rgba(5,6,6,.88) 65%)}
.bht-sub-top{position:absolute;left:0;right:0;top:0;height:150u;background:linear-gradient(180deg,rgba(5,6,6,.8),rgba(5,6,6,0))}
.bht-sub-eb{position:absolute;left:76u;top:56u;text-shadow:0 2u 10u rgba(0,0,0,.9)}
.bht-sub-line{position:absolute;left:140u;right:140u;bottom:64u;text-align:center}
.bht-sub-veil.up{top:0;bottom:auto;height:330u;background:linear-gradient(0deg,rgba(5,6,6,0),rgba(5,6,6,.82) 55%)}
.bht-sub-line.up{bottom:auto;top:104u}
.bht-sub-line p{font-size:30u;line-height:1.45;color:#fffdf7;text-shadow:0 2u 14u rgba(0,0,0,.8)}
.bht-sub-line p.s{margin-top:10u;font-size:21u;line-height:1.45;color:#e6d3b3}
.bht-sbd-h{padding-left:20u;display:flex;flex-direction:column;gap:12u}
.bht-sbd-h .bht-h{font-size:38u;max-width:30ch}
.bht-sbd{position:relative;background:#050606;border-radius:4u;padding:12u 0}
.bht-sbd-tag{right:20u;top:-26u}
.bht-sbd .holes{display:flex;justify-content:space-between;padding:0 20u}
.bht-sbd .holes i{width:18u;height:11u;border-radius:2u;background:#1f2426}
.bht-sbd .cells{display:grid;column-gap:18u;padding:18u 20u}
.bht-sbd .cell{display:flex;flex-direction:column;gap:12u;min-width:0}
.bht-sbd-img{height:250u;border-radius:2u}
.bht-sbd .cell b{font:800 24u/1.15 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-sbd .cell span{font:600 15u/1.4 'Montserrat',Helvetica,sans-serif;color:#aeb6b8}
.bht-pc{position:absolute;left:64u;top:90u;width:1152u;height:560u;background:#fffdf7;box-shadow:0 30u 70u rgba(21,23,24,.25);transform:rotate(-1.2deg);display:grid;grid-template-columns:600u minmax(0,1fr)}
.bht-pc-img{margin:22u}
.bht-pc-back{position:relative;border-left:2u solid #ddd2be;margin:30u 0;padding:0 40u;display:flex;flex-direction:column;gap:14u}
.bht-pc-back .stamp{position:absolute;right:36u;top:0;width:86u;height:104u;border:2u dashed #8c5a2b;display:flex;align-items:center;justify-content:center;font:900 26u/1 'Cinzel',Georgia,serif;color:#6b3e1f}
.bht-pc-back .bht-eb{margin-top:8u}
.bht-pc-back .h{font:800 30u/1.2 'Cinzel',Georgia,serif;color:#1a1c1d;max-width:12ch}
.bht-pc-back p{font-size:19u;line-height:1.5;max-width:30ch}
.bht-pc-back .lines i{display:block;height:44u;border-bottom:1.5u solid #ddd2be}
.bht-ph-ring{position:absolute;left:90u;top:90u;width:540u;height:540u;border-radius:50%;border:18u solid #8c5a2b;box-shadow:0 0 0 6u #5a3a1c,0 30u 80u rgba(0,0,0,.6)}
.bht-ph-img{position:absolute;inset:0;border-radius:50%}
.bht-ph-ring i{position:absolute;width:14u;height:14u;margin:-7u 0 0 -7u;border-radius:50%;background:#caa36a;z-index:2}
.bht-ph-tag{left:280u;top:648u}
.bht-ph-copy{position:absolute;left:700u;top:0;bottom:0;width:500u;display:flex;flex-direction:column;justify-content:center;gap:20u}
.bht-ph-copy .bht-h{max-width:13ch}
.bht-ph-copy .bht-sub{font-size:22u;color:#f5f0e7}
.bht-nb{position:absolute;inset:0;display:grid;grid-template-columns:700u minmax(0,1fr);grid-template-rows:minmax(0,1fr)}
.bht-nb-img{height:100%;min-height:0}
.bht-nb-copy{background:#f5f0e7;padding:64u 70u;display:flex;flex-direction:column;justify-content:center;gap:14u}
.bht-nb-copy .big{font:900 220u/.9 'Cinzel',Georgia,serif;color:#6b3e1f;overflow-wrap:break-word}
.bht-nb-copy .unit{font:800 34u/1.1 'Cinzel',Georgia,serif;color:#1a1c1d}
.bht-nb-copy .rng{font:800 18u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#5a5f5c}
.bht-nb-copy p{margin-top:10u;font-size:20u;line-height:1.5;max-width:24ch}
.bht-cv-top{position:absolute;left:0;right:0;top:0;height:300u;background:linear-gradient(180deg,rgba(5,6,6,.82),rgba(5,6,6,0))}
.bht-cv-bot{position:absolute;left:0;right:0;bottom:0;height:280u;background:linear-gradient(0deg,rgba(5,6,6,.85),rgba(5,6,6,0))}
.bht-cv-mast{position:absolute;left:76u;right:76u;top:40u;display:flex;align-items:baseline;justify-content:space-between;gap:20u}
.bht-cv-mast .m{font:900 92u/1 'Cinzel',Georgia,serif;letter-spacing:.04em;color:#fffdf7;white-space:nowrap}
.bht-cv-mast .i{font:800 14u/1.3 'Montserrat',Helvetica,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#c9a46a;text-align:right}
.bht-cv-tag{right:20u;top:150u}
.bht-cv-story{position:absolute;left:76u;bottom:60u;width:560u;display:flex;flex-direction:column;gap:10u}
.bht-cv-story .t{font:800 40u/1.15 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-cv-lines{position:absolute;right:76u;bottom:60u;width:330u;display:flex;flex-direction:column;gap:14u;text-align:right}
.bht-cv-lines p{font-size:19u;line-height:1.4;color:#f5f0e7}
.bht-cv-lines i{display:block;height:1u;background:rgba(201,164,106,.6)}

/* round 2: cause chain */
.bht-cc{display:grid;align-items:stretch}
.bht-cc-step{display:flex;flex-direction:column;gap:10u;min-width:0;padding:24u 22u 26u;border-radius:10u;background:#1a1d1f;border-top:5u solid #8c5a2b}
.paper .bht-cc-step{background:#fffdf7;border:1u solid #ddd2be;border-top:5u solid #8c5a2b}
.bht-cc-step .k{font:800 13u/1 'Montserrat',Helvetica,sans-serif;letter-spacing:.18em;color:var(--sub)}
.bht-cc-step b{font:800 26u/1.15 'Cinzel',Georgia,serif;color:var(--head);overflow-wrap:break-word}
.bht-cc-step span{font-size:17u;line-height:1.45;color:var(--fg)}
.bht-cc-step.key{background:#c9a46a;border-top-color:#fffdf7}
.bht-cc-step.key .k,.bht-cc-step.key b,.bht-cc-step.key span{color:#101213}
.bht-cc-link{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6u;padding:0 4u}
.bht-cc-link em{font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;font-style:normal;letter-spacing:.12em;text-transform:uppercase;color:var(--acc);text-align:center}
.bht-cc-link svg{width:84u;height:24u}
.bht-cc-link line{stroke:var(--acc);stroke-width:3}
.bht-cc-link path{fill:var(--acc)}

/* diffusion path */
.bht-dp{position:relative;width:100%;aspect-ratio:1128/400}
.bht-dp svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.bht-dp path{fill:none;stroke:#8c5a2b;stroke-width:4;stroke-dasharray:2 12;stroke-linecap:round}
.bht-dp circle{fill:#8c5a2b;stroke:var(--bg);stroke-width:4}
.bht-dp circle.origin{fill:var(--bg);stroke:#8c5a2b;stroke-width:6}
.bht-dp-lab{position:absolute;display:flex;flex-direction:column;gap:3u;text-align:center}
.bht-dp-lab em{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;font-style:normal;letter-spacing:.16em;text-transform:uppercase;color:var(--acc)}
.bht-dp-lab b{font:800 25u/1.1 'Cinzel',Georgia,serif;color:var(--head)}
.bht-dp-lab span{font-size:16u;line-height:1.35;color:var(--fg)}

/* rise and fall */
.bht-ft{display:flex;flex-direction:column;gap:10u}
.bht-ft-row{display:grid;grid-template-columns:200u minmax(0,1fr);column-gap:28u;align-items:center}
.bht-ft-name{display:flex;flex-direction:column;gap:3u}
.bht-ft-name b{font:800 26u/1.1 'Cinzel',Georgia,serif;color:var(--head)}
.bht-ft-name span{font:600 13u/1.35 'Montserrat',Helvetica,sans-serif;color:var(--soft)}
.bht-ft-plot{position:relative}
.bht-ft-plot svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.bht-ft-plot .base{stroke:var(--rulec);stroke-width:1.5;vector-effect:non-scaling-stroke}
.bht-ft-plot .line{fill:none;stroke-width:4;vector-effect:non-scaling-stroke;stroke-linejoin:round}
.bht-ft-plot .area{stroke:none;opacity:.1}
.bht-ft-plot .lead{stroke:var(--soft);stroke-width:1.5;stroke-dasharray:3 4;vector-effect:non-scaling-stroke}
.bht-ft-plot .t0{stroke:#8c5a2b;fill:#8c5a2b}.bht-ft-plot .t1{stroke:#1a1c1d;fill:#1a1c1d}.bht-ft-plot .t2{stroke:#a8652d;fill:#a8652d}
.dark .bht-ft-plot .t1{stroke:#aeb6b8;fill:#aeb6b8}
.bht-ft-plot .line.t0,.bht-ft-plot .line.t1,.bht-ft-plot .line.t2{fill:none}
.bht-ft-plot circle{fill:var(--bg);stroke:var(--head);stroke-width:3;vector-effect:non-scaling-stroke}
.bht-ft-ev{position:absolute;font:600 13u/1.3 'Montserrat',Helvetica,sans-serif;color:var(--fg);white-space:nowrap}
.bht-ft-ev b{font-weight:800;color:var(--acc)}
.bht-ft-ev.r{text-align:right}
.bht-ft-row.axis{align-items:start}
.bht-ft-ticks{position:relative;height:22u;border-top:2u solid var(--head)}
.bht-ft-ticks span{position:absolute;top:4u;transform:translateX(-50%);font:600 13u/1.3 'Montserrat',Helvetica,sans-serif;color:var(--soft)}
.bht-ft-row.axis .bht-ft-name span{font-style:italic;font-family:'Libre Baskerville',Georgia,serif;font-weight:400}

/* venn */
.bht-vn{position:relative;width:100%;aspect-ratio:1128/430}
.bht-vn svg{position:absolute;inset:0;width:100%;height:100%}
.bht-vn circle.l{fill:rgba(140,90,43,.16);stroke:#8c5a2b;stroke-width:3}
.bht-vn circle.r{fill:rgba(26,28,29,.08);stroke:#1a1c1d;stroke-width:3}
.dark .bht-vn circle.r{fill:rgba(174,182,184,.12);stroke:#aeb6b8}
.bht-vn-name{position:absolute;top:0;width:360u;white-space:nowrap;font:900 28u/1.1 'Cinzel',Georgia,serif;color:var(--head)}
.bht-vn-name.l{right:calc(50% + 16u);text-align:right}.bht-vn-name.r{left:calc(50% + 16u)}
.bht-vn-both{position:absolute;left:0;right:0;top:23.6%;text-align:center;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--acc)}
.bht-vn-list{position:absolute;display:flex;flex-direction:column;justify-content:center;gap:10u;text-align:center}
.bht-vn-list p{font-size:1em;line-height:1.3}
.bht-vn-list.m p{font-weight:700}
.bht-vn-fig{position:absolute;bottom:0;height:100%;width:250u}
.bht-vn-fig.l{left:0}.bht-vn-fig.r{right:0}
.bht-vn-fig img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%}
.bht-tag.bht-vn-tag{right:-56u;top:0;bottom:auto}

/* continuity and change */
.bht-cy{display:flex;flex-direction:column;gap:0}
.bht-cy-top{display:grid;grid-template-columns:minmax(0,1fr) 190u minmax(0,1fr);align-items:stretch}
.bht-cy-side{display:flex;flex-direction:column;gap:12u;padding:10u 0 30u}
.bht-cy-side.a{text-align:right;align-items:flex-end}
.bht-cy-side p{font-size:22u;line-height:1.4;max-width:24ch}
.bht-cy-turn{position:relative;display:flex;flex-direction:column;align-items:center}
.bht-cy-turn span{font:900 44u/1 'Cinzel',Georgia,serif;color:#fffdf7;background:#8c5a2b;border-radius:999u;padding:18u 24u;z-index:1}
.bht-cy-turn i{flex:1;width:4u;background:repeating-linear-gradient(180deg,#8c5a2b 0 10u,transparent 10u 18u)}
.bht-cy-band{background:#1a1c1d;color:#f5f0e7;border-radius:10u;padding:22u 28u;display:grid;grid-template-columns:150u minmax(0,1fr);column-gap:24u;align-items:center}
.dark .bht-cy-band{background:#f5f0e7;color:#151718}
.bht-cy-band .tg{font:900 26u/1.1 'Cinzel',Georgia,serif;color:#c9a46a}
.dark .bht-cy-band .tg{color:#6b3e1f}
.bht-cy-band .its{display:flex;align-items:center;gap:20u}
.bht-cy-band .its p{font-size:18u;line-height:1.4;flex:1}
.bht-cy-band .its i{width:8u;height:8u;border-radius:50%;background:#c9a46a;flex:none}

/* HIPP */
.bht-hp{display:grid;grid-template-columns:minmax(0,1fr) 420u minmax(0,1fr);grid-template-rows:1fr 1fr;column-gap:26u;row-gap:18u;height:100%;max-height:430u}
.bht-hp-card{display:flex;gap:16u;align-items:flex-start;background:#fffdf7;border:1u solid var(--rulec);border-radius:10u;padding:18u 20u;min-height:0}
.dark .bht-hp-card{background:#1a1d1f}
.bht-hp-card.a{grid-column:1;grid-row:1}.bht-hp-card.b{grid-column:1;grid-row:2}.bht-hp-card.c{grid-column:3;grid-row:1}.bht-hp-card.d{grid-column:3;grid-row:2}
.bht-hp-card .l{font:900 50u/1 'Cinzel',Georgia,serif;color:var(--acc);width:40u;flex:none}
.bht-hp-card .c{display:flex;flex-direction:column;gap:6u;min-width:0}
.bht-hp-card .bht-eb{font-size:12u}
.bht-hp-card p{font-size:17u;line-height:1.42}
.bht-hp-src{grid-column:2;grid-row:1 / 3;display:flex;flex-direction:column;justify-content:center;gap:12u;background:#1a1c1d;color:#f5f0e7;border-radius:10u;padding:26u 30u}
.bht-hp-src .bht-sq-mark{color:#c9a46a;font-size:110u;height:74u;margin-top:10u}
.bht-hp-src .q{font-size:22u;line-height:1.5;color:#fffdf7}
.bht-hp-src .bht-sq-who{color:#aeb6b8}
.bht-hp-img{flex:1;min-height:0;border-radius:6u;background:#0b0d0e}

/* claim, evidence, reasoning */
.bht-ce{display:flex;flex-direction:column;gap:18u}
.bht-ce .tg{font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.2em;text-transform:uppercase}
.bht-ce-claim{background:#1a1c1d;color:#f5f0e7;border-radius:10u;padding:22u 28u;display:flex;flex-direction:column;gap:8u;--b:#c9a46a}
.bht-ce-claim .tg{color:#c9a46a}
.bht-ce-claim p{font:800 28u/1.3 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-ce-claim p b{color:#c9a46a}
.bht-ce-ev{display:grid;column-gap:18u}
.bht-ce-ev .card{position:relative;background:#fffdf7;border:1u solid #ddd2be;border-radius:10u;padding:18u 20u;display:flex;flex-direction:column;gap:8u;color:#151718}
.bht-ce-ev .card::before{content:'';position:absolute;left:50%;bottom:100%;width:3u;height:18u;background:#8c5a2b}
.bht-ce-ev .tg{color:#6b3e1f}
.bht-ce-ev p{font-size:18u;line-height:1.42}
.bht-ce-ev span{font:600 13u/1.3 'Montserrat',Helvetica,sans-serif;color:#5a5f5c}
.bht-ce-why{border:2u solid #8c5a2b;border-radius:10u;padding:16u 24u;display:grid;grid-template-columns:130u minmax(0,1fr);column-gap:18u;align-items:center}
.bht-ce-why .tg{color:var(--acc)}
.bht-ce-why p{font-size:19u;line-height:1.45}

/* rank the causes */
.bht-rk{display:flex;flex-direction:column}
.bht-rk-row{display:grid;grid-template-columns:70u minmax(0,1fr) 300u;column-gap:26u;align-items:center;padding:14u 0;border-bottom:1u solid var(--rulec)}
.bht-rk-row .n{font:900 46u/1 'Cinzel',Georgia,serif;color:var(--acc)}
.bht-rk-row .w{display:flex;flex-direction:column;gap:2u}
.bht-rk-row .w b{font:800 26u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-rk-row .w span{font-size:17u;color:var(--soft)}
.bht-rk-track{height:16u;border-radius:8u;background:rgba(174,182,184,.18);overflow:hidden}
.paper .bht-rk-track{background:#ebe2d0}
.bht-rk-track i{display:block;height:100%;background:#c9a46a;border-radius:8u}
.paper .bht-rk-track i{background:#8c5a2b}
.bht-rk-track.open{background:transparent;border:2u dashed var(--soft)}
.bht-rk-ask{padding-top:22u;font-size:24u;line-height:1.45}

/* myth and evidence */
.bht-my-head,.bht-my-row{display:grid;grid-template-columns:minmax(0,1fr) 60u minmax(0,1.25fr);column-gap:18u;align-items:center}
.bht-my-head div{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:var(--soft);padding-bottom:10u}
.bht-my-head div:last-child{color:var(--acc)}
.bht-my-row{border-top:1u solid var(--rulec);padding:18u 0}
.bht-my-row .m{position:relative;justify-self:start}
.bht-my-row .m span{font:700 23u/1.35 'Libre Baskerville',Georgia,serif;color:#8d8f8c;text-decoration:line-through;text-decoration-color:#a8652d;text-decoration-thickness:4u}
.bht-my-row .ar{font:400 34u/1 'Cinzel',Georgia,serif;color:var(--acc);text-align:center}
.bht-my-row .e p{font-size:20u;line-height:1.42;color:var(--head)}
.bht-my-row .e span{display:block;margin-top:6u;font:700 13u/1.3 'Montserrat',Helvetica,sans-serif;letter-spacing:.08em;color:var(--soft)}

/* BeReady: sort it */
.bht-so .chips{display:flex;flex-wrap:wrap;gap:10u}
.bht-so .chips span{font:700 19u/1.2 'Montserrat',Helvetica,sans-serif;color:#6b3e1f;background:#efe4d0;border:1u solid #ddd2be;border-radius:999u;padding:9u 18u}
.dark .bht-so .chips span{background:#1f2426;border-color:#364044;color:#d2b48c}
.bht-so .cols{display:grid;column-gap:14u;margin-top:26u}
.bht-so .cols div{display:flex;flex-direction:column;gap:10u}
.bht-so .cols b{font:800 20u/1.15 'Cinzel',Georgia,serif;color:var(--head);text-align:center}
.bht-so .cols i{display:block;height:150u;border:2u dashed var(--rulec);border-radius:10u}
.paper .bht-so .cols i{border-color:#c9b99c}

/* closers */
.bht-c3{display:grid;column-gap:24u}
.bht-c3-col{display:flex;flex-direction:column;gap:14u;border-top:5u solid #8c5a2b;padding-top:18u;min-width:0}
.bht-c3-col .big{font:900 110u/.9 'Cinzel',Georgia,serif;color:var(--acc)}
.bht-c3-col p{font-size:22u;line-height:1.42;color:var(--head)}
.bht-c3-col .lines i{display:block;height:44u;border-bottom:1.5u solid var(--rulec)}
.bht-rt{display:flex;flex-direction:column;gap:26u;border-left:6u solid #8c5a2b;padding-left:36u}
.bht-rt .f{font-size:34u;line-height:1.9;color:var(--head);max-width:44ch}
.bht-rt-blank{display:inline-block;width:170u;height:1em;border-bottom:3u solid #8c5a2b;vertical-align:baseline;margin:0 6u}
.bht-rt-bank{display:flex;align-items:center;gap:20u;flex-wrap:wrap}
.bht-rt-bank .chips{display:flex;flex-wrap:wrap;gap:10u}
.bht-rt-bank .chips span{font:700 18u/1.2 'Montserrat',Helvetica,sans-serif;color:#6b3e1f;background:#efe4d0;border:1u solid #ddd2be;border-radius:999u;padding:8u 16u}
.bht-rt .ask{font:700 18u/1.4 'Montserrat',Helvetica,sans-serif;color:var(--soft)}

/* frames: compare and route */
.bht-cm{display:grid;grid-template-columns:1fr 1fr;column-gap:24u;flex:1;min-height:0}
.bht-cm .c{display:flex;flex-direction:column;gap:12u;min-height:0}
.bht-cm-img{flex:1;min-height:0;border-radius:4u;background:#fffdf7;border:1u solid #ddd2be}
.bht-cm .k{display:flex;flex-direction:column;gap:4u}
.bht-cm .k>b{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#6b3e1f}
.bht-cm .k span{font-size:17u;line-height:1.4}
.bht-cm-q{font-size:21u;line-height:1.45;color:var(--head)}
.bht-frame-compare .bht-h{font-size:36u;max-width:34ch}
.bht-ro-map{position:relative;flex:none;height:100%;overflow:hidden;border-radius:6u;background:#0b0d0e}
.bht-ro-map svg{position:absolute;inset:0;width:100%;height:100%;z-index:1}
.bht-ro-map polyline{fill:none;stroke:#fffdf7;stroke-width:3;stroke-dasharray:8 7;vector-effect:non-scaling-stroke;filter:drop-shadow(0 1px 2px rgba(0,0,0,.8))}
.bht-ro-pin{position:absolute;z-index:2;width:32u;height:32u;transform:translate(-50%,-50%);border-radius:50%;background:#c9a46a;border:3u solid #101213;display:flex;align-items:center;justify-content:center;font:900 15u/1 'Montserrat',Helvetica,sans-serif;color:#101213}
.bht-ro-side{flex:1;padding-left:44u;min-height:0}
.bht-ro-side .bht-h{font-size:34u;max-width:18ch}
.bht-ro-legend{display:flex;flex-direction:column;gap:9u}
.bht-ro-leg{display:grid;grid-template-columns:34u minmax(0,1fr);column-gap:14u;align-items:start}
.bht-ro-leg .n{width:28u;height:28u;border-radius:50%;background:#c9a46a;color:#101213;display:flex;align-items:center;justify-content:center;font:900 13u/1 'Montserrat',Helvetica,sans-serif;margin-top:2u}
.bht-ro-leg b{display:block;font:800 19u/1.2 'Cinzel',Georgia,serif;color:var(--head)}
.bht-ro-leg span{display:block;font-size:15u;line-height:1.35;color:var(--soft)}
/* round 3: case file */
.bht-cf{display:grid;grid-template-columns:290u minmax(0,1fr);column-gap:44u;align-items:start;min-height:0}
.bht-cf-stamp{border:3u solid var(--acc);border-radius:8u;padding:20u 22u 22u;display:flex;flex-direction:column;gap:8u;min-width:0}
.bht-cf-stamp .tg{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--acc)}
.bht-cf-stamp .pl{font:800 30u/1.1 'Cinzel',Georgia,serif;color:var(--head)}
.bht-cf-stamp .pl.lg{font-size:23u}
.bht-cf-stamp .dt{font:900 52u/1 'Cinzel',Georgia,serif;color:var(--acc)}
.bht-cf-pic{height:140u;margin-top:8u;border-radius:4u}
.bht-cf-rows{display:flex;flex-direction:column;min-width:0}
.bht-cf-row{display:grid;grid-template-columns:150u minmax(0,1fr);column-gap:22u;padding:12u 0;border-top:1u solid var(--rulec)}
.bht-cf-row:first-child{border-top:0;padding-top:0}
.bht-cf-row .l{font:800 13u/1.5 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--acc);padding-top:4u}
.bht-cf-row p{font-size:20u;line-height:1.4}
.bht-cf-proves{background:#1a1c1d;color:#f5f0e7;border-radius:10u;padding:18u 28u;display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:26u;align-items:center}
.dark .bht-cf-proves{background:#f5f0e7;color:#151718}
.bht-cf-proves .tg{font:900 21u/1.15 'Cinzel',Georgia,serif;color:#c9a46a;max-width:9em}
.dark .bht-cf-proves .tg{color:#6b3e1f}
.bht-cf-proves p{font:700 20u/1.35 'Libre Baskerville',Georgia,serif}
.bht-cf-proves b{color:inherit}
/* Equal rows, except that a row never gets shorter than its own text: with minmax(0,1fr)
   a long step ran out of its box while its neighbors had room to spare (Topic 7.1). */
.bht-ss{flex:1 1 auto;min-height:0;display:grid;grid-auto-rows:minmax(min-content,1fr);row-gap:20u;list-style:none;margin:0;padding:0}
.bht-ss-row{position:relative;display:grid;grid-template-columns:250u minmax(0,1fr);column-gap:24u;align-items:center;border-radius:10u;background:#1a1d1f;border-left:6u solid #8c5a2b;padding:0 28u 0 0;min-height:0}
.paper .bht-ss-row{background:#fffdf7;border:1u solid #ddd2be;border-left:6u solid #8c5a2b}
.bht-ss-row .lb{font:800 28u/1.1 'Cinzel',Georgia,serif;color:var(--head);padding-left:22u;overflow-wrap:break-word}
.bht-ss-row p{line-height:1.3;color:var(--fg)}
.bht-ss-row:not(:last-child)::after{content:'';position:absolute;left:38u;bottom:-17u;border-left:9u solid transparent;border-right:9u solid transparent;border-top:12u solid var(--acc)}
.bht-ss-row.key{background:#c9a46a;border-left-color:#fffdf7}
.bht-ss-row.key .lb,.bht-ss-row.key p,.bht-ss-row.key b{color:#101213}
.bht-pr{position:absolute;inset:0;padding:44u 60u 40u;display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:44u;align-items:center}
.bht-pr-pics{display:flex;gap:18u;align-items:flex-start}
.bht-pr .c{display:flex;flex-direction:column;gap:10u;min-width:0}
.bht-pr-img{height:calc(var(--ph)*var(--u));border-radius:4u;border:1u solid var(--rulec);background:#fffdf7}
.bht-pr .k{display:flex;flex-direction:column;gap:3u}
.bht-pr .k>b{font:800 13u/1.25 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--acc)}
.bht-pr .k>span:not(.bht-tag){font-size:18u;line-height:1.35}
.bht-tag.bht-pr-cap{position:static;align-self:flex-start;max-width:100%;margin-top:2u}
.bht-pr-side{display:flex;flex-direction:column;gap:14u;min-width:0}
.bht-pr-side.full{height:100%}
.bht-pr-side .bht-h{font-size:40u;max-width:14ch}
.bht-pr-rows{display:flex;flex-direction:column;margin-top:6u}
.bht-pr-rows .r{padding:12u 0;border-top:1u solid var(--rulec)}
.bht-pr-rows .l{font:800 13u/1.3 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--acc);margin-bottom:4u}
.bht-pr-rows p{font-size:24u;line-height:1.35}
.bht-pr-pics.grid{display:grid;grid-template-columns:repeat(2,auto);gap:12u 16u;align-items:start}
.bht-pr-pics.grid .k{gap:2u}
.bht-pr-pics.grid .bht-tag.bht-pr-cap{font-size:9u;padding:2u 5u}
.bht-pr.many{padding:36u 56u 32u;column-gap:36u}
.bht-pr.many .bht-pr-side{gap:10u}
.bht-pr.many .bht-pr-side .bht-h{font-size:34u;max-width:20ch}
.bht-pr.many .bht-pr-rows{margin-top:2u}
.bht-pr.many .bht-pr-rows .r{padding:7u 0}
.bht-pr.many .bht-pr-rows p{font-size:21u;line-height:1.28}
.bht-pr.many .bht-pr-proves{padding:12u 20u}
.bht-pr.many .bht-pr-proves p{font-size:20u}
.bht-pr-proves{margin-top:auto;background:#1a1c1d;color:#f5f0e7;border-radius:10u;padding:16u 22u;display:flex;flex-direction:column;gap:4u}
.dark .bht-pr-proves{background:#f5f0e7;color:#151718}
.bht-pr-proves .tg{font:900 18u/1.15 'Cinzel',Georgia,serif;color:#c9a46a}
.dark .bht-pr-proves .tg{color:#6b3e1f}
.bht-pr-proves p{font:700 22u/1.35 'Libre Baskerville',Georgia,serif}
.bht-pr-proves b{color:inherit}

/* round 3: branch tree */
.bht-bt{display:grid;grid-template-columns:330u 70u minmax(0,1fr);align-items:stretch;min-height:0}
.bht-bt-claim{align-self:center;background:#c9a46a;color:#101213;border-radius:10u;padding:26u 26u 30u;display:flex;flex-direction:column;gap:12u}
.paper .bht-bt-claim{background:#1a1c1d;color:#f5f0e7}
.bht-bt-claim .tg{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.2em;text-transform:uppercase;opacity:.8}
.bht-bt-claim p{font:800 27u/1.25 'Cinzel',Georgia,serif}
.bht-bt-claim b{color:inherit}
.bht-bt-lines svg{width:100%;height:100%;display:block}
.bht-bt-lines path{fill:none;stroke:var(--acc);stroke-width:3;vector-effect:non-scaling-stroke}
.bht-bt-brs{display:grid;row-gap:12u;min-width:0}
.bht-bt-br{display:grid;grid-template-columns:50u minmax(0,1fr);column-gap:16u;align-items:center;background:#181b1c;border:1u solid #2b3134;border-left:5u solid #c9a46a;border-radius:8u;padding:12u 20u;min-height:0}
.paper .bht-bt-br{background:#fffdf7;border:1u solid #ddd2be;border-left:5u solid #8c5a2b}
.bht-bt-br .n{font:900 28u/1 'Cinzel',Georgia,serif;color:var(--acc);text-align:center}
.bht-bt-br .w{display:flex;flex-direction:column;gap:4u;min-width:0}
.bht-bt-br b{font:800 24u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-bt-br span{font-size:16u;line-height:1.35;color:var(--soft)}
.bht-bt-br .chips{display:flex;flex-wrap:wrap;gap:8u;margin-top:2u}
.bht-bt-br .chips i{font:700 13u/1 'Montserrat',Helvetica,sans-serif;font-style:normal;letter-spacing:.04em;color:var(--head);border:1.5u solid var(--acc);border-radius:999u;padding:6u 12u}

/* round 3: face off */
.bht-fo{display:flex;flex-direction:column;gap:26u;min-height:0}
.bht-fo-top{display:grid;grid-template-columns:minmax(0,1fr) 300u minmax(0,1fr);align-items:center;position:relative}
.bht-fo-top::before{content:'';position:absolute;left:10%;right:10%;top:50%;height:3u;background:var(--acc);opacity:.55}
.bht-fo-side{position:relative;display:flex;flex-direction:column;gap:8u;padding:30u 28u;border-radius:10u;background:#181b1c;border:1u solid #2b3134;border-top:5u solid #8c5a2b;min-width:0}
.paper .bht-fo-side{background:#fffdf7;border:1u solid #ddd2be;border-top:5u solid #8c5a2b}
.bht-fo-side.r{border-top-color:#c9a46a}
.bht-fo-side b{font:800 38u/1.1 'Cinzel',Georgia,serif;color:var(--head);overflow-wrap:break-word}
.bht-fo-side span{font-size:19u;line-height:1.4;color:var(--soft)}
.bht-fo-mid{position:relative;display:flex;justify-content:center;padding:0 14u}
.bht-fo-mid .pt{position:relative;display:flex;flex-direction:column;align-items:center;gap:3u;text-align:center;background:#c9a46a;color:#101213;border-radius:14u;padding:14u 18u;min-width:0;max-width:100%}
.bht-fo-mid em{font:800 11u/1.2 'Montserrat',Helvetica,sans-serif;font-style:normal;letter-spacing:.2em;text-transform:uppercase}
.bht-fo-mid b{font:900 26u/1.1 'Cinzel',Georgia,serif;color:#101213;overflow-wrap:break-word}
.bht-fo-mid span{font:600 14u/1.3 'Montserrat',Helvetica,sans-serif}
.bht-fo-ds{display:grid;gap:18u}
.bht-fo-d{border-top:4u solid var(--acc);padding:12u 4u 0;min-width:0}
.bht-fo-d .tg{font:800 15u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--acc);margin-bottom:6u}
.bht-fo-d p{font-size:22u;line-height:1.4}

/* round 3: sentence frame */
.bht-sf{display:flex;flex-direction:column;gap:30u}
.bht-sf-line{font:600 36u/2 'Libre Baskerville',Georgia,serif;color:var(--head);max-width:30em}
.bht-sf-line b{color:var(--acc)}
.bht-sf-slot{display:inline-block;vertical-align:baseline;min-width:150u;margin:0 4u;border-bottom:4u solid var(--acc);text-align:center;line-height:1.1;padding:0 8u 3u}
.bht-sf-slot i{font:800 13u/1 'Montserrat',Helvetica,sans-serif;font-style:normal;letter-spacing:.16em;text-transform:uppercase;color:var(--sub)}
/* largeLabels: true, for a frame short enough to carry blank labels the back row can read. */
.bht-sf.lg .bht-sf-slot i{font-size:18u;letter-spacing:.06em}
.bht-sf.lg .bht-sf-ex .tg{font-size:16u}
.bht-sf-ex{background:#1a1c1d;color:#f5f0e7;border-radius:10u;padding:20u 28u;display:flex;flex-direction:column;gap:8u}
.dark .bht-sf-ex{background:#f5f0e7;color:#151718}
.bht-sf-ex .tg{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#c9a46a}
.dark .bht-sf-ex .tg{color:#6b3e1f}
.bht-sf-ex p{font-size:21u;line-height:1.45}
.bht-sf-ex b{color:#c9a46a}
.dark .bht-sf-ex b{color:#6b3e1f}

/* round 5: story scene */
.bht-sn{position:absolute;inset:0;display:grid;grid-template-columns:minmax(0,1fr) 540u}
.bht-sn.flip{grid-template-columns:540u minmax(0,1fr)}
.bht-sn-copy{display:flex;flex-direction:column;gap:16u;padding:56u 44u 52u 64u;min-width:0;min-height:0}
.bht-sn.flip .bht-sn-copy{padding:56u 64u 52u 44u}
.bht-sn-copy .bht-h{font-size:36u;max-width:none}
.bht-sn .bht-ss{row-gap:16u}
.bht-sn .bht-ss-row{grid-template-columns:190u minmax(0,1fr);column-gap:18u;padding-right:20u}
.bht-sn .bht-ss-row .lb{padding-left:18u}
.bht-sn .bht-ss-row:not(:last-child)::after{bottom:-14u;border-top-width:10u;border-left-width:8u;border-right-width:8u}
.bht-sn-pics{display:flex;flex-direction:column;gap:6u;background:#050606;min-height:0}
.bht-sn-pic{position:relative;flex:1 1 0;min-height:0}
.bht-sn-img{position:absolute;inset:0}
.bht-sn-pic .cap{position:absolute;left:0;right:0;bottom:0;z-index:3;padding:28u 18u 12u;background:linear-gradient(180deg,rgba(5,6,6,0),rgba(5,6,6,.86) 55%);font:800 13u/1.3 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#f5f0e7}

/* round 5: split scenes */
.bht-sx{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:28u}
.bht-sx-col{display:flex;flex-direction:column;gap:8u;min-height:0;min-width:0}
.bht-sx-img{flex:1 1 auto;min-height:0;border-radius:6u;border:1u solid var(--rulec);background:#1d2123}
.paper .bht-sx-img{background:#e9e1d2}
.bht-sx-col.l .bht-sx-img{border-bottom:5u solid #8c5a2b}
.bht-sx-col.r .bht-sx-img{border-bottom:5u solid #c9a46a}
.bht-sx-name{font:800 26u/1.15 'Cinzel',Georgia,serif;color:var(--head);margin-top:4u;overflow-wrap:break-word}
.bht-sx-col ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:2u}
.bht-sx-col li{position:relative;padding-left:20u;font-size:18u;line-height:1.35;color:var(--fg)}
.bht-sx-col li::before{content:'';position:absolute;left:2u;top:9u;width:8u;height:8u;border-radius:50%;background:var(--acc)}
.bht-sx-both{display:flex;align-items:center;gap:18u;border-top:2u solid var(--rulec);padding-top:12u}
.bht-sx-both .tg{flex:none;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--acc)}
.bht-sx-both .chips{display:flex;flex-wrap:wrap;gap:10u}
.bht-sx-both .chips span{font:700 16u/1.2 'Montserrat',Helvetica,sans-serif;color:#101213;background:#c9a46a;border-radius:999u;padding:7u 14u}
.paper .bht-sx-both .chips span{background:#1a1c1d;color:#f5f0e7}
.bht-split-scenes .bht-h{font-size:36u;max-width:none}

/* round 6: verdict */
.bht-verdict .bht-h{font-size:40u;max-width:none}
.bht-vd{display:grid;column-gap:28u;flex:1 1 auto;min-height:0}
.bht-vd-case{position:relative;display:flex;flex-direction:column;justify-content:flex-start;gap:16u;padding:24u 30u 26u;border-radius:12u;background:#1a1d1f;border:1u solid #2a3134;border-top:8u solid var(--vc);min-height:0;--vc:#7fa879}
.bht-vd-case.bad{--vc:#d38a80}
.paper .bht-vd-case{background:#fffdf7;border-color:#ddd2be;border-top-color:var(--vc)}
.paper .bht-vd-case.good{--vc:#3f6b39}
.paper .bht-vd-case.bad{--vc:#9a3f35}
.bht-vd-case .vh{display:flex;align-items:center;gap:14u}
.bht-vd-case .sym{width:46u;height:46u;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--vc);color:#101213;font:900 28u/1 'Montserrat',Helvetica,sans-serif}
.paper .bht-vd-case .sym{color:#fffdf7}
.bht-vd-case .vw{font:800 17u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:var(--vc)}
.bht-vd-case .pair{display:flex;flex-direction:column;gap:2u;font:800 34u/1.12 'Cinzel',Georgia,serif;color:var(--head)}
.bht-vd-case .pair i{font:italic 400 22u/1.2 'Libre Baskerville',Georgia,serif;color:var(--soft)}
.bht-vd-case .why{font-size:25u;line-height:1.35;color:var(--fg)}
.dark .bht-vd-case .why{color:#ddd6ca}
.bht-vd-case .stamp{align-self:flex-start;transform:rotate(-3deg);border:3u solid var(--vc);border-radius:6u;padding:6u 14u;font:900 18u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--vc)}
.bht-vd-q{display:flex;flex-direction:column;gap:10u;border-top:2u solid var(--rulec);padding-top:14u}
.bht-vd-q .qs{display:grid;column-gap:28u}
.bht-vd-q .q{display:flex;align-items:baseline;gap:14u}
.bht-vd-q .q b{flex:none;font:900 15u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#101213;background:#c9a46a;border-radius:4u;padding:5u 9u}
.paper .bht-vd-q .q b{background:#1a1c1d;color:#f5f0e7}
.bht-vd-q .q p{font-size:24u;line-height:1.3;color:var(--head)}
/* round 6: balance */
.bht-balance .bht-h{font-size:40u;max-width:none}
.bht-bl{position:relative;flex:1 1 auto;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) 210u minmax(0,1fr);align-items:center}
.bht-bl .beam{position:absolute;left:4%;right:4%;top:50%;height:6u;margin-top:-3u;background:#c9a46a;border-radius:3u}
.paper .bht-bl .beam{background:#8c5a2b}
.bht-bl-pan{position:relative;z-index:1;display:flex;flex-direction:column;gap:10u;padding:26u 30u;border-radius:12u;background:#1a1d1f;border:2u solid #c9a46a;min-width:0}
.paper .bht-bl-pan{background:#fffdf7;border-color:#8c5a2b}
.bht-bl-pan .nm{font:800 36u/1.1 'Cinzel',Georgia,serif;color:var(--head);overflow-wrap:break-word}
.bht-bl-pan .wh{font:800 22u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.08em;color:var(--acc)}
.bht-bl-pan p{font-size:26u;line-height:1.35;color:var(--fg)}
.dark .bht-bl-pan p{color:#ddd6ca}
.bht-bl-pivot{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center}
.bht-bl-pivot .seal{width:178u;height:178u;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4u;background:#c9a46a;color:#101213;box-shadow:0 0 0 6u #101213,0 0 0 9u #c9a46a;text-align:center;padding:0 10u}
.paper .bht-bl-pivot .seal{background:#6b3e1f;color:#fffdf7;box-shadow:0 0 0 6u #f5f0e7,0 0 0 9u #6b3e1f}
.bht-bl-pivot .seal span{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.18em;text-transform:uppercase}
.bht-bl-pivot .seal b{font:800 30u/1.05 'Cinzel',Georgia,serif;color:inherit;text-transform:uppercase;overflow-wrap:break-word}
.bht-bl-pivot .tri{width:0;height:0;margin-top:14u;border-left:34u solid transparent;border-right:34u solid transparent;border-bottom:44u solid #c9a46a}
.paper .bht-bl-pivot .tri{border-bottom-color:#6b3e1f}
.bht-bl-claim{display:flex;align-items:baseline;gap:16u;border-left:6u solid #c9a46a;background:#1a1d1f;border-radius:0 10u 10u 0;padding:14u 22u}
.paper .bht-bl-claim{background:#fffdf7;border-left-color:#8c5a2b}
.bht-bl-claim .tg{flex:none;font:900 14u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:var(--acc)}
.bht-bl-claim p{font-size:25u;line-height:1.35;color:var(--head)}
/* round 6: ledger */
.bht-ledger .bht-h{font-size:40u;max-width:none}
.bht-lg{flex:1 1 auto;display:grid;grid-template-columns:minmax(0,1fr);column-gap:26u;min-height:0}
.bht-lg.has-pay{grid-template-columns:minmax(0,1fr) 190u}
.bht-lg ol{display:grid;grid-auto-rows:minmax(0,1fr);row-gap:14u;list-style:none;margin:0;padding:0;min-height:0}
.bht-lg-row{position:relative;display:grid;grid-template-columns:76u 230u minmax(0,1fr);column-gap:22u;align-items:center;min-height:0;padding:0 34u 0 16u;border-radius:12u;background:#1a1d1f;border:1u solid #2a3134}
.paper .bht-lg-row{background:#fffdf7;border-color:#ddd2be}
.bht-lg-row .seal{width:76u;height:76u;border-radius:50%;display:flex;align-items:center;justify-content:center;font:800 40u/1 'Cinzel',Georgia,serif;color:#101213;background:#c9a46a;box-shadow:0 0 0 4u #101213,0 0 0 6u #c9a46a}
.paper .bht-lg-row .seal{color:#fffdf7;background:#6b3e1f;box-shadow:0 0 0 4u #fffdf7,0 0 0 6u #6b3e1f}
.bht-lg-row .nm{font-weight:800;font-family:'Cinzel',Georgia,serif;line-height:1.05;letter-spacing:.04em;text-transform:uppercase;color:var(--acc);overflow-wrap:break-word}
.bht-lg-row .tx{display:flex;flex-direction:column;gap:4u;min-width:0;line-height:1.22}
.bht-lg-row .tool{font-weight:700;color:var(--head)}
.bht-lg-row .res{color:var(--fg)}
.dark .bht-lg-row .res{color:#ddd6ca}
.bht-lg-row .res i{font-style:normal;color:var(--acc);font-weight:700}
.bht-lg.has-pay .bht-lg-row::after{content:'';position:absolute;right:-27u;top:50%;transform:translateY(-50%);border-top:11u solid transparent;border-bottom:11u solid transparent;border-left:14u solid var(--acc)}
.bht-lg-pay{position:relative;display:flex;align-items:center;min-height:0}
.bht-lg-pay .br{position:absolute;left:0;top:4u;bottom:4u;width:22u;border:4u solid var(--acc);border-left:0;border-radius:0 14u 14u 0}
.bht-lg-pay .pt{position:relative;margin-left:38u;display:flex;flex-direction:column;gap:10u}
.bht-lg-pay .pt p{font:800 30u/1.12 'Cinzel',Georgia,serif;color:var(--head);overflow-wrap:break-word}
.bht-lg-pay .pt p b{color:var(--acc)}
.bht-lg.open ol{row-gap:0}
.bht-lg.open .bht-lg-row{grid-template-columns:250u minmax(0,1fr);padding:12u 0;column-gap:30u;background:none;border:0;border-radius:0;border-bottom:2u solid var(--acc)}
.bht-lg.open .bht-lg-row:last-child{border-bottom:0}
.bht-lg.open .bht-lg-row .nm{letter-spacing:0}
.bht-ledger .ledger-open .bht-foot p{font-size:28u;line-height:1.3}

.bht-scene-case .bht-h{max-width:none;font-size:38u}
.bht-scase{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:30u;height:100%;min-height:0}
.bht-scase-media{display:grid;grid-template-rows:minmax(0,1fr);gap:12u;min-height:0}
.bht-scase-media.with-sources{grid-template-rows:minmax(0,1fr) 142u}
/* sourcesSide: one tall source (a portrait) stands beside the scene instead of in the short strip under it, which cropped it. Opt-in, so every other deck is unchanged. */
.bht-scase-media.with-sources.side{grid-template-rows:minmax(0,1fr);grid-template-columns:minmax(0,1fr) 205u}
.bht-scase-scene,.bht-scase-object{position:relative;overflow:hidden;background:#050606;min-height:0}
.bht-scase-sources{display:grid;gap:12u;min-height:0}
.bht-scase-source{display:flex;flex-direction:column;gap:5u;min-height:0}
.bht-scase-object{flex:1}
.bht-scase-object .bht-tag{white-space:normal;left:5u;right:5u;bottom:5u;font-size:8u;letter-spacing:0;line-height:1.2}
.bht-scase-caption{font:600 11u/1.2 'Montserrat',Helvetica,sans-serif;color:var(--fg)}
.bht-scase-copy{display:flex;flex-direction:column;justify-content:space-around;gap:12u;min-height:0}
.bht-scase-row{padding:0 0 10u;border-bottom:1u solid #65513a;min-width:0}
.bht-scase-row:last-child{border:0}
.bht-scase-row>b{display:block;font:800 17u/1.2 'Montserrat',Helvetica,sans-serif;color:var(--acc);margin-bottom:6u}
.bht-scase-row>p{font:400 calc(var(--sc-text)*var(--u))/1.28 'Libre Baskerville',Georgia,serif;color:var(--fg)}
.bht-scase-row.key>b{color:#f1ce8f}

/* round 10: lesson flow */
.bht-rm-q{font-style:italic;font-size:22u;line-height:1.4;color:var(--sub);max-width:62ch}
.bht-rm{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
/* The equation-remove template also uses .bht-rm, with a 14u gap between its
   cards; without this the gap lands between every road-map stop too, and a
   six- or seven-stop road map runs off the board (found 2026-11-08). */
ol.bht-rm{gap:0}
.bht-rm-stop{display:grid;grid-template-columns:64u minmax(0,1fr);column-gap:22u;align-items:baseline;padding:9u 0;border-bottom:1u solid var(--rulec)}
.bht-rm-stop:last-child{border-bottom:0}
.bht-rm-stop .n{font:700 26u/1.2 'Cinzel',Georgia,serif;color:var(--acc);text-align:right}
.bht-rm-stop p{line-height:1.25;font-weight:700;color:var(--head)}
.bht-rm-stop.key p{color:var(--acc)}
.bht-rm-then{display:flex;gap:16u;align-items:baseline;border-top:2u solid var(--acc);padding-top:14u}
.bht-rm-then .tg{font:800 13u/1.3 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--acc);flex:none}
.bht-rm-then p{font-size:20u;line-height:1.35;color:var(--soft)}
.bht-lp{display:grid;gap:22u}
.bht-lp-mod{display:flex;flex-direction:column;gap:8u;padding:22u 26u;border:2u solid var(--acc);border-radius:10u;text-decoration:none;color:var(--fg);min-width:0}
a.bht-lp-mod:hover,a.bht-lp-mod:focus-visible{background:rgba(201,164,106,.16);outline:none}
.bht-lp-mod .cd{font:800 14u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--acc)}
.bht-lp-mod .nm{font:800 32u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-lp-mod .nt{font-size:20u;line-height:1.35;color:var(--soft)}
/* round 11: spectrum */
.bht-spx{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));grid-template-rows:auto auto auto auto 1fr;column-gap:14u;height:100%;min-height:0}
.bht-spx .band{grid-column:1 / -1;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));column-gap:14u;background:linear-gradient(90deg,#6b3e1f,#1a1c1d 50%,#6b3e1f);clip-path:polygon(0 50%,22u 0,calc(100% - 22u) 0,100% 50%,calc(100% - 22u) 100%,22u 100%);padding:11u 22u;margin-bottom:12u}
.bht-spx .band span{font:800 15u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#f5f0e7;text-align:center}
.bht-spx .nm{font:900 25u/1.15 'Cinzel',Georgia,serif;color:var(--head);text-align:center;background:#fffdf7;border:1u solid #ddd2be;border-top:5u solid #8c5a2b;border-radius:8u;padding:9u 6u;overflow-wrap:break-word}
.dark .bht-spx .nm{background:#181b1c;border-color:#2b3134;border-top-color:#c9a46a}
.bht-spx .wt{font-size:16u;line-height:1.3;color:var(--fg);margin:10u 2u 0;overflow-wrap:break-word}
.bht-spx .vl{grid-column:1 / -1;display:flex;align-items:center;gap:16u;margin:12u 0 8u}
.bht-spx .vl:before,.bht-spx .vl:after{content:'';flex:1;height:2u;background:var(--acc)}
.bht-spx .vl span{font:800 14u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--acc)}
.bht-spx ul{list-style:none;margin:0;padding:0 2u;display:flex;flex-direction:column;gap:3u;min-height:0}
.bht-spx li{font-size:16u;line-height:1.25;color:var(--fg);padding-left:16u;position:relative;overflow-wrap:break-word}
.bht-spx-note{font-size:17u;line-height:1.35;color:var(--sub);margin:8u 0 0;padding-top:8u;border-top:1u solid var(--rulec)}
.bht-spx li:before{content:'';position:absolute;left:0;top:.5em;width:7u;height:7u;background:var(--acc)}
/* round 12: shared line icons, journey, cause funnel */
.bht-ico{display:block;width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round;overflow:visible}
.bht-ico .f{fill:currentColor;stroke:none}
.bht-ico .f.h{opacity:.28}
.bht-ico .g{stroke-width:2;opacity:.45}
.bht-jy{position:relative;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));column-gap:40u;align-items:start;min-height:0}
.bht-jy:before{content:'';position:absolute;left:-60u;right:-60u;top:66u;height:22u;transform:translateY(-50%);background:repeating-linear-gradient(90deg,var(--acc) 0 26u,transparent 26u 40u);opacity:.22;border-top:2u solid var(--acc);border-bottom:2u solid var(--acc)}
.bht-jy .st{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;min-width:0}
.bht-jy .ic{position:relative;z-index:1;width:132u;height:132u;border-radius:50%;background:#181b1c;border:3u solid var(--acc);color:var(--acc);padding:15u;display:grid;place-items:center;box-shadow:0 0 0 8u var(--bg)}
.paper .bht-jy .ic{background:#fffdf7;border-color:#8c5a2b;color:#6b3e1f}
.bht-jy .key .ic{background:#c9a46a;color:#101213}
.bht-jy .ic .no{font:900 48u/1 'Cinzel',Georgia,serif}
.bht-jy .st:not(:last-child):after{content:'';position:absolute;z-index:2;top:66u;right:calc(-1*(20u + 23u));width:46u;height:40u;transform:translateY(-50%);background:var(--acc);clip-path:polygon(0 28%,52% 28%,52% 0,100% 50%,52% 100%,52% 72%,0 72%)}
.bht-jy .sp{margin-top:16u;font:800 14u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--acc)}
.bht-jy .nm{margin-top:6u;font:800 24u/1.15 'Cinzel',Georgia,serif;color:var(--head);overflow-wrap:break-word}
.bht-jy .st p{margin-top:8u;font-size:19u;line-height:1.35;color:var(--fg);overflow-wrap:break-word}
.bht-jy-res{display:flex;align-items:center;gap:22u;background:#c9a46a;color:#101213;border-radius:10u;padding:14u 26u}
.paper .bht-jy-res{background:#1a1c1d;color:#f5f0e7}
.bht-jy-res .tg{flex:none;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.2em;text-transform:uppercase;opacity:.8}
.bht-jy-res p{font:800 25u/1.25 'Cinzel',Georgia,serif}
.bht-jy-res b{color:inherit}
.bht-cfn-src{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--acc);margin:0 0 8u 150u}
.bht-cfn{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) 70u 250u;align-items:stretch}
.bht-cfn-list{display:grid;grid-template-columns:150u minmax(0,1fr);min-height:0}
.bht-cfn-list .gl{grid-column:1;display:flex;flex-direction:column;justify-content:center;gap:6u;padding:0 16u 0 0;margin:4u 14u 4u 0;border-right:3u solid var(--acc)}
.bht-cfn-list .gl b{font:800 20u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-cfn-list .gl span{font-size:14u;line-height:1.3;color:var(--soft)}
.bht-cfn-list .fx{grid-column:2;min-height:0;display:flex}
.bht-cfn-list .in{flex:1;min-width:0;margin:3u 0;display:grid;grid-template-columns:34u 38u minmax(0,1fr);column-gap:14u;align-items:center;background:#181b1c;border:1u solid #2b3134;border-left:5u solid #c9a46a;border-radius:8u;padding:0 16u 0 12u}
.paper .bht-cfn-list .in{background:#fffdf7;border:1u solid #ddd2be;border-left:5u solid #8c5a2b}
.bht-cfn-list .n{font:900 26u/1 'Cinzel',Georgia,serif;color:var(--acc);text-align:center}
.bht-cfn-list .bht-ico{width:38u;height:38u;color:var(--acc);stroke-width:5}
.bht-cfn-list .w{display:flex;flex-direction:column;gap:2u;min-width:0}
.bht-cfn-list .w b{font:700 18u/1.2 'Libre Baskerville',Georgia,serif;color:var(--head)}
.bht-cfn-list .w span{font-size:15u;line-height:1.25;color:var(--soft)}
.bht-cfn-lines svg{width:100%;height:100%;display:block}
.bht-cfn-lines path{fill:none;stroke:var(--acc);stroke-width:2;opacity:.85;vector-effect:non-scaling-stroke}
.bht-cfn-res{align-self:center;background:#c9a46a;color:#101213;border-radius:10u;padding:24u 24u 26u;display:flex;flex-direction:column;gap:12u}
.paper .bht-cfn-res{background:#1a1c1d;color:#f5f0e7}
.bht-cfn-res .tg{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.2em;text-transform:uppercase;opacity:.8}
.bht-cfn-res p{font:800 22u/1.25 'Cinzel',Georgia,serif}
.bht-cfn-res b{color:inherit}
.bht-cfn-res i{font-size:16u;line-height:1.35;border-top:1u solid rgba(16,18,19,.3);padding-top:10u}
.paper .bht-cfn-res i{border-top-color:rgba(245,240,231,.3)}
/* Round 13: the cause family. Sizes chosen for the back of the room: every
   cause's own words at 23u or more (the funnel used 18u), numbers at 30u or
   more. Group colours: g0 sea-steel (what nature gave, in the 5.3 example),
   g1 gold, g2 bronze; colour is never the only cue, since every group is also
   named in a key, a label or its position. */
.bht-cause-head{display:flex;align-items:flex-end;justify-content:space-between;gap:24u}
.bht-cause-head .bht-h{font-size:38u;max-width:none}
.bht-cause-pillars .bht-h,.bht-cause-wheel .bht-h,.bht-cause-gallery .bht-h{font-size:38u;max-width:none}
.bht-cause-src{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--acc)}
.bht-cause-head>.bht-eb,.bht-cause-head>.bht-h{flex:none}
.bht-cause-head{flex-wrap:wrap}
.bht-cause-head>.bht-eb{flex-basis:100%}
.bht-ck{margin-left:auto;display:flex;gap:22u;padding-bottom:6u}
.bht-ck span{display:flex;align-items:center;gap:10u;font:800 15u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--fg)}
.bht-ck i{width:26u;height:14u;border-radius:4u;background:var(--gc)}
.bht .g0{--gc:#9fbcc4;--gk:#101213}
.bht .g1{--gc:#c9a46a;--gk:#101213}
.bht .g2{--gc:#c08552;--gk:#101213}
.paper .g0{--gc:#3e5878;--gk:#fffdf7}
.paper .g1{--gc:#8c5a2b;--gk:#fffdf7}
.paper .g2{--gc:#6b3e1f;--gk:#fffdf7}
.bht-ccd .n,.bht-pl .n,.bht-wh .n,.bht-gl .n,.bht-cm-list .n{display:inline-grid;place-items:center;flex:none;border-radius:50%;background:var(--gc);color:var(--gk);font:900 30u/1 'Cinzel',Georgia,serif}

.bht-ccd{display:flex;flex-wrap:wrap;justify-content:center;align-content:stretch;gap:12u 16u;min-height:0;flex:1 1 auto}
.bht-ccd .st{align-self:stretch;width:calc((100% - (var(--cols) - 1)*16u)/var(--cols));display:flex;flex-direction:column;gap:6u;background:#181b1c;border:1u solid #2b3134;border-top:7u solid var(--gc);border-radius:10u;padding:10u 18u 12u}
.paper .bht-ccd .st{background:#fffdf7;border-color:#ddd2be;border-top-color:var(--gc)}
.bht-ccd .top{display:flex;align-items:center;justify-content:space-between}
.bht-ccd .n{width:40u;height:40u;font-size:24u}
.bht-ccd .bht-ico{width:40u;height:40u;color:var(--gc);stroke-width:4.5}
.bht-ccd .st b{font:700 28u/1.12 'Libre Baskerville',Georgia,serif;color:var(--head)}
.bht-ccd .st span:not(.n){font-size:18u;line-height:1.3;color:var(--soft)}
.bht-ccd .res{width:calc((100% - (var(--cols) - 1)*16u)/var(--cols));display:flex;flex-direction:column;justify-content:center;gap:10u;background:#c9a46a;color:#101213;border-radius:10u;padding:14u 20u}
.paper .bht-ccd .res{background:#1a1c1d;color:#f5f0e7}
.bht-ccd .res p{font:800 22u/1.16 'Cinzel',Georgia,serif}
.bht-ccd .res i{display:block;margin-top:10u;font-size:17u;line-height:1.3;border-top:1u solid rgba(16,18,19,.3);padding-top:8u}
.bht-ccd .res .tg,.bht-cm-res .tg,.bht-wh .hub .tg,.bht-gl .res .tg{flex:none;font:800 14u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.2em;text-transform:uppercase;opacity:.8}
.bht-ccd .res b,.bht-cm-res b,.bht-wh .hub b,.bht-gl .res b,.bht-pl .ent b{color:inherit}

.bht-pl{display:flex;flex-direction:column;min-height:0;flex:1 1 auto;align-items:stretch}
.bht-pl .roof{display:flex;flex-direction:column;align-items:center}
.bht-pl .ped{width:100%;height:44u;background:#c9a46a;clip-path:polygon(50% 0,100% 100%,0 100%);display:flex;align-items:flex-end;justify-content:center;padding-bottom:6u}
.bht-pl .ped span{font:800 14u/1 'Montserrat',Helvetica,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#101213}
.bht-pl .ent{width:100%;background:#c9a46a;color:#101213;padding:6u 30u 10u;display:flex;align-items:baseline;justify-content:center;gap:24u;border-bottom:6u solid #8c5a2b}
.paper .bht-pl .ped,.paper .bht-pl .ent{background:#1a1c1d;color:#f5f0e7}.paper .bht-pl .ped span{color:#f5f0e7}
.bht-pl .ent p{font:800 27u/1.2 'Cinzel',Georgia,serif;text-align:center}
.bht-pl .ent i{font-size:18u;flex:none}
.bht-pl .lbl{align-self:center;margin:8u 0 0;font:800 14u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--acc)}
.bht-pl .cols{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));column-gap:26u;padding:8u 34u 0}
.bht-pl .col{display:flex;flex-direction:column;min-height:0}
.bht-pl .cap,.bht-pl .col .foot{height:12u;margin:0 -10u;background:var(--gc);border-radius:3u}
.bht-pl .shaft{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;text-align:center;gap:8u;padding:12u 12u;background:repeating-linear-gradient(90deg,#1c2022 0 14u,#22272a 14u 18u);border-left:2u solid #2f383b;border-right:2u solid #2f383b}
.paper .bht-pl .shaft{background:repeating-linear-gradient(90deg,#fffdf7 0 14u,#f1e7d5 14u 18u);border-color:#ddd2be}
.bht-pl .shaft .hd{display:flex;align-items:center;gap:12u}
.bht-pl .shaft .n{width:46u;height:46u;font-size:27u}
.bht-pl .shaft .bht-ico{width:44u;height:44u;color:var(--gc);stroke-width:4.5}
.bht-pl .shaft b{font:700 23u/1.2 'Libre Baskerville',Georgia,serif;color:var(--head)}
.bht-pl .shaft span:not(.n){font-size:16u;line-height:1.3;color:var(--soft)}
.bht-pl .base{margin-top:0;display:grid;grid-template-columns:auto minmax(0,1fr);background:#24292b;border-top:6u solid var(--gc);border-radius:0 0 10u 10u}
.paper .bht-pl .base{background:#e9e0cf}
.bht-pl .bl{display:flex;flex-direction:column;justify-content:center;gap:4u;padding:10u 22u;border-right:3u solid var(--gc);max-width:210u}
.bht-pl .bl b{font:800 21u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-pl .bl span{font-size:15u;line-height:1.3;color:var(--soft)}
.bht-pl .slabs{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr))}
.bht-pl .sl{display:flex;align-items:center;gap:14u;padding:12u 20u}
.bht-pl .sl+.sl{border-left:2u solid #3a4246}
.bht-pl .sl .n{width:46u;height:46u;font-size:27u}
.bht-pl .sl .bht-ico{flex:none;width:44u;height:44u;color:var(--gc);stroke-width:4.5}
.bht-pl .sl b{display:block;font:700 23u/1.2 'Libre Baskerville',Georgia,serif;color:var(--head)}
.bht-pl .sl span:not(.n){display:block;margin-top:3u;font-size:16u;line-height:1.3;color:var(--soft)}

.bht-wh{position:relative;flex:1 1 auto;min-height:0}
.bht-wh svg{position:absolute;inset:0;width:100%;height:100%}
.bht-wh .bht-ck{position:absolute;left:0;bottom:0;flex-direction:column;gap:10u;margin:0;padding:0}
.bht-wh line{stroke:var(--acc);stroke-width:2.5;stroke-dasharray:6 6;opacity:.75;vector-effect:non-scaling-stroke}
.bht-wh .hub{position:absolute;left:50%;top:50%;width:236u;height:236u;transform:translate(-50%,-50%);border-radius:50%;background:#c9a46a;color:#101213;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:8u;padding:30u;box-shadow:0 0 0 10u var(--bg),0 0 0 13u #c9a46a}
.paper .bht-wh .hub{background:#1a1c1d;color:#f5f0e7;box-shadow:0 0 0 10u var(--bg),0 0 0 13u #1a1c1d}
.bht-wh .hub p{font:800 22u/1.2 'Cinzel',Georgia,serif}
.bht-wh .hub i{font-size:16u;line-height:1.3}
.bht-wh .nd{position:absolute;transform:translate(-50%,-50%);width:350u;display:flex;align-items:center;gap:14u;background:#181b1c;border:2u solid var(--gc);border-radius:999u;padding:9u 24u 9u 9u}
.paper .bht-wh .nd{background:#fffdf7}
.bht-wh .nd .n{width:50u;height:50u;font-size:28u}
.bht-wh .nd b{font:700 23u/1.18 'Libre Baskerville',Georgia,serif;color:var(--head)}

.bht-gl{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));grid-auto-rows:minmax(0,1fr);gap:14u}
.bht-gl .tl{position:relative;overflow:hidden;border-radius:10u;background:#0b0d0e;border:1u solid #2b3134;min-height:0}
.bht-gl .tl>.bht-frame{position:absolute;inset:0}
.bht-gl .noimg{position:absolute;inset:0;display:grid;place-items:start center;padding-top:26u;background:#181b1c}
.paper .bht-gl .noimg{background:#ece3d2}
.bht-gl .noimg .bht-ico{width:96u;height:96u;color:var(--gc);stroke-width:3.5}
.bht-gl .cap{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:flex-end;gap:12u;padding:46u 14u 13u;background:linear-gradient(180deg,rgba(7,9,10,0) 0,rgba(7,9,10,.86) 34%,rgba(7,9,10,.95) 100%);color:#fffdf7}
.bht-gl .cap .n{width:44u;height:44u;font-size:26u}
.bht-gl .cap b{display:block;font:700 22u/1.18 'Libre Baskerville',Georgia,serif;color:#fffdf7}
.bht-gl .cap span:not(.n){display:block;margin-top:4u;font-size:16u;line-height:1.28;color:#d8d2c6}
.bht-gl .res{background:#c9a46a;color:#101213;display:flex;flex-direction:column;justify-content:center;gap:10u;padding:20u 22u;border:0}
.paper .bht-gl .res{background:#1a1c1d;color:#f5f0e7}
.bht-gl .res p{font:800 25u/1.2 'Cinzel',Georgia,serif}
.bht-gl .res i{font-size:16u;line-height:1.3;border-top:1u solid rgba(16,18,19,.3);padding-top:8u}
.bht-gl .bht-tag{font-size:9.5u;max-width:calc(100% - 16u);line-height:1.25}

.bht-cm{position:absolute;inset:0;display:flex}
.bht-cm .map{position:relative;flex:none;height:100%;background:#d7e2e1;overflow:hidden}
.bht-cm .map svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.bht-cm .map line{stroke:#1a1c1d;stroke-width:2.5;vector-effect:non-scaling-stroke}
.bht-cm .dt{position:absolute;width:14u;height:14u;margin:-7u 0 0 -7u;border-radius:50%;background:#1a1c1d;border:3u solid #fffdf7}
.bht-cm .pn{position:absolute;width:50u;height:50u;margin:-25u 0 0 -25u;border-radius:50%;display:grid;place-items:center;background:var(--gc);color:#101213;border:4u solid #1a1c1d;font:900 28u/1 'Cinzel',Georgia,serif;box-shadow:0 3u 10u rgba(0,0,0,.35)}
.bht-cm>.bht-pad.side{position:relative;inset:auto;flex:1 1 auto;min-width:0;padding:40u 44u 34u 40u;gap:12u}
.bht-cm .side .bht-h{font-size:32u;max-width:none}
.bht-cm-list{display:flex;flex-direction:column;justify-content:center;gap:8u;min-height:0}
.bht-cm-list .rw{display:flex;align-items:center;gap:14u}
.bht-cm-list .n{width:44u;height:44u;font-size:26u}
.bht-cm-list b{display:block;font:700 23u/1.15 'Libre Baskerville',Georgia,serif;color:var(--head)}
.bht-cm-list span:not(.n){display:block;margin-top:1u;font-size:17u;line-height:1.25;color:var(--sub)}
.bht-cm-res{display:flex;align-items:center;gap:20u;background:#c9a46a;color:#101213;border-radius:10u;padding:12u 20u}
.paper .bht-cm-res{background:#1a1c1d;color:#f5f0e7}
.bht-cm-res p{font:800 22u/1.25 'Cinzel',Georgia,serif}
.bht-cm-res i{display:block;margin-top:4u;font-size:16u;line-height:1.3}
/* round 14: cinematic scenes */
.bht-cl-veil{position:absolute;left:0;right:0;bottom:0;height:440u;background:linear-gradient(180deg,rgba(5,6,6,0),rgba(5,6,6,.8) 36%,rgba(5,6,6,.95))}
.bht-cl-band{position:absolute;left:60u;right:60u;bottom:36u;display:flex;flex-direction:column;gap:12u}
.bht-cl-band .bht-h{font-size:40u;max-width:none;text-shadow:0 2u 14u rgba(0,0,0,.85)}
.bht-cl-band .bht-eb{text-shadow:0 2u 10u rgba(0,0,0,.9)}
.bht-cl-beats{display:grid;gap:18u;margin-top:2u}
.bht-cl-beat{border-top:3u solid rgba(201,164,106,.55);padding-top:10u;min-width:0}
.bht-cl-beat span{display:block;font:800 13u/1.25 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--acc);margin-bottom:6u}
.bht-cl-beat p{font-size:calc(var(--cl)*var(--u));line-height:1.32;color:#f5f0e7}
.bht-cl-beat.key{border-top-color:#f1ce8f}
.bht-cl-beat.key span,.bht-cl-beat.key b{color:#f1ce8f}
.bht-cl-band .bht-foot p{font-size:17u;color:#e6d3b3}
.bht-cl-inset{position:absolute;right:40u;top:36u;width:330u;display:flex;flex-direction:column;gap:6u;z-index:3}
.bht-cl-in{height:220u;border:3u solid #f5f0e7;box-shadow:0 10u 30u rgba(0,0,0,.6)}
.bht-cl-in .bht-tag{font-size:9.5u;line-height:1.25}
.bht-cl-inset p{font:600 12u/1.35 'Montserrat',Helvetica,sans-serif;color:#f5f0e7;background:rgba(5,6,6,.78);padding:5u 9u;border-radius:3u}

.bht-ch{position:absolute;inset:0;display:flex;flex-direction:column}
.bht-ch-pic{position:relative;flex:1 1 auto;min-height:250u;overflow:hidden}
.bht-ch-veil{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,6,6,0) 40%,rgba(16,18,19,.92) 92%,#101213)}
.bht-ch-head{position:absolute;left:60u;right:60u;bottom:14u;display:flex;flex-direction:column;gap:8u}
.bht-ch-head .bht-h{font-size:38u;max-width:none;text-shadow:0 2u 14u rgba(0,0,0,.85)}
.bht-ch-head .bht-eb{text-shadow:0 2u 10u rgba(0,0,0,.9)}
.bht-ch-bar{flex:none;margin:14u 60u 0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr) minmax(0,1fr);gap:22u;align-items:start}
.bht-ch-side{background:#1a1d1f;border-radius:10u;padding:14u 18u;border-top:4u solid #8c5a2b;min-width:0}
.bht-ch-side.to{border-top-color:#c9a46a}
.bht-ch-side .tg,.bht-ch-act .dt{display:block;font:800 13u/1.25 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--acc)}
.bht-ch-side .nm{display:block;margin:6u 0 6u;font:700 23u/1.2 'Cinzel',Georgia,serif;color:var(--head)}
.bht-ch-side p,.bht-ch-act p{font-size:17u;line-height:1.35;color:var(--fg)}
.bht-ch-act{padding:4u 4u 0;min-width:0;text-align:center}
.bht-ch-act .dt{font-size:20u;color:#f1ce8f}
.bht-ch-act .ln{display:block;position:relative;height:3u;margin:12u 14u 12u 0;background:var(--acc)}
.bht-ch-act .ln::after{content:'';position:absolute;right:-14u;top:-8u;border-top:9.5u solid transparent;border-bottom:9.5u solid transparent;border-left:16u solid var(--acc)}
.bht-ch-proves{flex:none;margin:18u 60u 32u;display:flex;align-items:center;gap:18u;background:#c9a46a;border-radius:10u;padding:12u 20u}
.bht-ch-proves span{flex:none;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#101213}
.bht-ch-proves p{font:700 21u/1.3 'Libre Baskerville',Georgia,serif;color:#101213}
.bht-ch-proves p b{color:#101213}

.bht-cine-mirror .bht-h{font-size:34u;max-width:none}
.bht-cmr-pics{flex:1 1 auto;min-height:170u;display:grid;grid-template-columns:1fr 1fr;gap:16u}
.bht-cmr-pic{position:relative;overflow:hidden;border-radius:8u;background:#0b0d0e}
.bht-cmr-pic::after{content:'';position:absolute;left:0;right:0;bottom:0;height:60%;background:linear-gradient(180deg,rgba(5,6,6,0),rgba(5,6,6,.85));pointer-events:none}
.bht-cmr-name{position:absolute;left:18u;bottom:12u;z-index:2;font:800 26u/1.1 'Cinzel',Georgia,serif;color:#fffdf7;text-shadow:0 2u 10u rgba(0,0,0,.9)}
.bht-cmr-pic.r .bht-cmr-name{left:auto;right:18u;text-align:right}
.bht-cmr-rows{flex:none;display:flex;flex-direction:column}
.bht-cmr-row{display:grid;grid-template-columns:minmax(0,1fr) 150u minmax(0,1fr);gap:18u;align-items:center;padding:9u 0;border-bottom:1u solid var(--rulec)}
.bht-cmr-row:last-child{border-bottom:0}
.bht-cmr-row p{font-size:18u;line-height:1.32;color:var(--fg);min-width:0}
.bht-cmr-row p.l{text-align:right}
.bht-cmr-row .m{justify-self:center;text-align:center;font:800 13u/1.25 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#101213;background:#c9a46a;border-radius:999u;padding:6u 12u}

.bht-cine-trio .bht-h{font-size:36u;max-width:none}
.bht-ct-claim{display:flex;align-items:baseline;gap:16u;border-left:4u solid var(--acc);padding:4u 0 4u 16u}
.bht-ct-claim span{flex:none;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--acc)}
.bht-ct-claim p{font-size:21u;line-height:1.35;color:var(--fg)}
.bht-ct{flex:1 1 auto;min-height:0;display:grid;gap:14u}
.bht-ct-p{position:relative;overflow:hidden;border-radius:8u;min-height:0;background:#0b0d0e}
.bht-ct-veil{position:absolute;left:0;right:0;bottom:0;height:68%;background:linear-gradient(180deg,rgba(5,6,6,0),rgba(5,6,6,.86) 45%,rgba(5,6,6,.95))}
.bht-ct-copy{position:absolute;left:20u;right:20u;bottom:16u;display:flex;flex-direction:column;gap:4u}
.bht-ct-copy b{font:800 28u/1.1 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-ct-copy>span{font:800 13u/1.25 'Montserrat',Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#f1ce8f}
.bht-ct-copy ul{list-style:none;margin:6u 0 0;padding:0;display:flex;flex-direction:column;gap:3u}
.bht-ct-copy li{position:relative;padding-left:16u;font-size:18u;line-height:1.3;color:#f5f0e7}
.bht-ct-copy li::before{content:'';position:absolute;left:0;top:.55em;width:7u;height:7u;border-radius:50%;background:#c9a46a}

.bht-cc-top{position:absolute;left:0;right:0;top:0;height:220u;background:linear-gradient(180deg,rgba(5,6,6,.82),rgba(5,6,6,0))}
.bht-cc-head{position:absolute;left:60u;top:44u;max-width:760u;display:flex;flex-direction:column;gap:8u}
.bht-cc-head .bht-h{font-size:40u;max-width:none;text-shadow:0 2u 14u rgba(0,0,0,.85)}
.bht-cc-head .bht-eb{text-shadow:0 2u 10u rgba(0,0,0,.9)}
.bht-cc-veil{position:absolute;left:0;right:0;bottom:0;height:330u;background:linear-gradient(180deg,rgba(5,6,6,0),rgba(5,6,6,.78) 40%,rgba(5,6,6,.92))}
.bht-cc-band{position:absolute;left:44u;right:44u;bottom:30u;display:flex;flex-direction:column;gap:12u}
.bht-cc{display:grid;align-items:stretch}
.bht-cc-card{background:rgba(16,18,19,.88);border-top:3u solid #8c5a2b;border-radius:8u;padding:11u 13u 12u;min-width:0}
.bht-cc-card span{display:block;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--acc);margin-bottom:6u}
.bht-cc-card p{font-size:17u;line-height:1.3;color:#f5f0e7}
.bht-cc-card.key{background:#c9a46a;border-top-color:#fffdf7}
.bht-cc-card.key span,.bht-cc-card.key p,.bht-cc-card.key b{color:#101213}
.bht-cc-link{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6u;min-width:0}
.bht-cc-link i{position:relative;display:block;width:44u;height:3u;background:#c9a46a}
.bht-cc-link i::after{content:'';position:absolute;right:-10u;top:-6.5u;border-top:8u solid transparent;border-bottom:8u solid transparent;border-left:12u solid #c9a46a}
.bht-cc-link em{font:800 11u/1.2 'Montserrat',Helvetica,sans-serif;font-style:normal;letter-spacing:.06em;text-transform:uppercase;color:#f1ce8f;text-align:center;text-shadow:0 1u 6u rgba(0,0,0,.9)}
.bht-cc-band .bht-foot p{font-size:18u;color:#e6d3b3}

.bht-cine-matrix .bht-h{font-size:38u;max-width:none}
.bht-cmx{position:relative;display:flex;flex-direction:column;padding-bottom:22u}
.bht-cmx-row{display:grid;grid-template-columns:330u repeat(var(--n),minmax(0,1fr));gap:18u;align-items:center;padding:6u 0;border-bottom:1u solid var(--rulec)}
.bht-cmx-row.hd{border-bottom:2u solid var(--acc);padding:0 0 8u}
.bht-cmx-row.hd .c{font:800 14u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--acc)}
.bht-cmx-row .lab{display:flex;align-items:center;gap:14u;min-width:0}
.bht-cmx-th{flex:none;width:124u;height:70u;border-radius:5u}
.bht-cmx-row .lab b{font:800 21u/1.15 'Cinzel',Georgia,serif;color:var(--head);min-width:0}
.bht-cmx-row p.c{font-size:19u;line-height:1.3;color:var(--fg);min-width:0}
.bht-tag.bht-cmx-tag{right:0;bottom:0}
.bht-cmx-res{display:flex;align-items:center;gap:20u;background:#c9a46a;border-radius:10u;padding:12u 20u}
.bht-cmx-res span{flex:none;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#101213}
.bht-cmx-res p{font:700 21u/1.3 'Libre Baskerville',Georgia,serif;color:#101213}
.bht-cmx-res p b{color:#101213}

.bht-cq-veil{position:absolute;inset:0;background:linear-gradient(90deg,rgba(5,6,6,.94),rgba(5,6,6,.86) 42%,rgba(5,6,6,.25) 72%,rgba(5,6,6,0))}
.bht-cq{position:absolute;left:76u;top:0;bottom:0;width:640u;display:flex;flex-direction:column;justify-content:center;gap:14u}
.bht-cq .bht-h{font-size:32u;max-width:none}
.bht-cq-mk{font:700 88u/.62 'Cinzel',Georgia,serif;color:var(--acc);margin:6u 0 0}
.bht-cq-veil.r{background:linear-gradient(270deg,rgba(5,6,6,.94),rgba(5,6,6,.86) 42%,rgba(5,6,6,.25) 72%,rgba(5,6,6,0))}
.bht-cq.r{left:auto;right:76u}
.bht-cq blockquote{margin:0}
.bht-cq blockquote p{font-style:italic;font-size:27u;line-height:1.45;color:#fffdf7}
.bht-cq-who{display:flex;flex-direction:column;gap:3u;border-left:3u solid var(--acc);padding-left:14u}
.bht-cq-who b{font:800 15u/1.3 'Montserrat',Helvetica,sans-serif;letter-spacing:.06em;color:#f1ce8f}
.bht-cq-who span{font:600 14u/1.3 'Montserrat',Helvetica,sans-serif;color:#d2c6b2}
.bht-cq-q{font-size:20u;line-height:1.4;color:#e6d3b3;border-top:1u solid #4a4f50;padding-top:12u}

.bht-cb-pic{position:absolute;left:0;right:0;top:0;height:318u;overflow:hidden}
.bht-cb-veil{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,6,6,0) 35%,rgba(16,18,19,.9) 88%,#101213)}
.bht-cb-head{position:absolute;left:60u;right:60u;bottom:10u;display:flex;flex-direction:column;gap:8u}
.bht-cb-head .bht-h{font-size:38u;max-width:none;text-shadow:0 2u 14u rgba(0,0,0,.85)}
.bht-cb-head .bht-eb{text-shadow:0 2u 10u rgba(0,0,0,.9)}
.bht-cb-body{position:absolute;left:60u;right:60u;top:326u;bottom:32u;display:flex;flex-direction:column;gap:12u}
.bht-cb{display:flex;flex-direction:column}
.bht-cb-row{display:grid;grid-template-columns:130u minmax(0,1fr) minmax(0,1fr);gap:22u;align-items:center;padding:9u 0;border-bottom:1u solid var(--rulec)}
.bht-cb-row:last-child{border-bottom:0}
.bht-cb-row.hd{border-bottom:2u solid var(--acc);padding:0 0 8u}
.bht-cb-row.hd p{font:800 14u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--acc)}
.bht-cb-row .m{font:800 21u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-cb-row p{font-size:18u;line-height:1.32;color:var(--fg);min-width:0}
.bht-cb-row p.l{color:#cfc6b6}

.bht-cmo{position:absolute;inset:0;display:grid;grid-template-columns:470u minmax(0,1fr)}
.bht-cmo-card{display:flex;flex-direction:column;justify-content:center;gap:14u;padding:44u 38u 40u 56u;background:#101213;min-width:0}
.bht-cmo-card .bht-h{font-size:34u;max-width:none}
.bht-cmo-card ol{list-style:none;margin:6u 0 0;padding:0;display:flex;flex-direction:column;gap:12u}
.bht-cmo-card li{display:grid;grid-template-columns:96u minmax(0,1fr);gap:14u;align-items:baseline;border-top:1u solid var(--rulec);padding-top:10u}
.bht-cmo-card li span{font:800 13u/1.25 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--acc)}
.bht-cmo-card li p{font-size:19u;line-height:1.35;color:var(--fg)}
.bht-cmo-card li.key span,.bht-cmo-card li.key b{color:#f1ce8f}
.bht-cmo-card .bht-foot p{font-size:17u}
.bht-cmo-grid{position:relative;display:grid;gap:4u;background:#050606;min-height:0}
.bht-cmo-tile{position:relative;overflow:hidden;min-height:0}
.bht-cmo-tile .lb{position:absolute;left:10u;bottom:10u;z-index:2;max-width:calc(100% - 20u);font:800 13u/1.25 'Montserrat',Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#fffdf7;background:rgba(5,6,6,.74);border-left:3u solid #c9a46a;padding:5u 9u}

.bht-cine-context .bht-h{font-size:34u;max-width:none}
.bht-cxt{display:grid;grid-template-columns:minmax(0,1fr) 330u;gap:22u;align-items:stretch;min-height:0;height:100%}
.bht-cxt-outer{display:flex;flex-direction:column;gap:12u;border:2u dashed #c9a46a;border-radius:14u;padding:14u 18u 18u;min-width:0;min-height:0}
.bht-cxt-big span,.bht-cxt-ev span,.bht-cxt-link .card span{display:block;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--acc);margin-bottom:5u}
.bht-cxt-big p{font-size:20u;line-height:1.35;color:var(--fg)}
.bht-cxt-inner{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:18u;align-items:center;background:#1a1d1f;border:2u solid #8c5a2b;border-radius:10u;padding:12u}
.bht-cxt-pic{height:100%;min-height:220u;border-radius:6u}
.bht-cxt-pic .bht-tag{font-size:9.5u;line-height:1.25}
.bht-cxt-fig{height:100%;min-height:0;display:flex;flex-direction:column;gap:8u}
.bht-cxt-fig .bht-cxt-pic{flex:1 1 auto;height:auto}
.bht-cxt-fig p{margin:0;font:600 11u/1.3 'Montserrat',Helvetica,sans-serif;color:#d8cfc0}
.bht-cxt-ev p{font-size:20u;line-height:1.35;color:var(--fg)}
.bht-cxt-link{display:flex;flex-direction:column;justify-content:center;gap:10u;min-width:0}
.bht-cxt-link .card{background:#1a1d1f;border-left:5u solid #8c5a2b;border-radius:10u;padding:14u 16u}
.bht-cxt-link .card p{font-size:19u;line-height:1.35;color:var(--fg)}
.bht-cxt-link .card.key{background:#c9a46a;border-left-color:#fffdf7}
.bht-cxt-link .card.key span,.bht-cxt-link .card.key p,.bht-cxt-link .card.key b{color:#101213}
.bht-cxt-link .dn{align-self:center;width:0;height:0;border-left:12u solid transparent;border-right:12u solid transparent;border-top:16u solid var(--acc)}

/* round 15: who moved, and why */
.bht-flow-ribbons .bht-h,.bht-push-pull .bht-h,.bht-round-trip .bht-h,.bht-fine-print .bht-h,.bht-departure-board .bht-h{font-size:34u;max-width:none}
.bht-fr{position:relative;flex:none;height:410u}
.bht-fr svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.bht-fr svg .rb{fill:none;stroke-opacity:.8}
.bht-fr svg .rb.chose{stroke:#6fa8d6}.bht-fr svg .rb.contract{stroke:#c98a4b}.bht-fr svg .rb.enslaved{stroke:#a07ab5}.bht-fr svg .rb.sentenced{stroke:#8f9ba3}
.bht-fr svg .rb.mixed{stroke:#e3d6b8}
.bht-fr svg .nd.chose{fill:#6fa8d6}.bht-fr svg .nd.contract{fill:#c98a4b}.bht-fr svg .nd.enslaved{fill:#a07ab5}.bht-fr svg .nd.sentenced{fill:#8f9ba3}
.bht-fr svg .nd.mixed{fill:#e3d6b8}
.bht-fr svg .dn{fill:#fffdf7}
.bht-fr-o,.bht-fr-d{position:absolute;height:60u;display:flex;flex-direction:column;justify-content:center;gap:2u;min-width:0}
.bht-fr-o{left:0;width:250u;align-items:flex-end;text-align:right}
.bht-fr-d{left:904u;width:256u;align-items:flex-start}
.bht-fr-o b,.bht-fr-d b{font:800 19u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-fr-d b{font-size:22u}
.bht-fr-o span,.bht-fr-d span{font:600 13u/1.3 'Montserrat',Helvetica,sans-serif;color:#d2c6b2}
.bht-fr-key{flex:none;display:flex;align-items:center;flex-wrap:wrap;gap:8u 22u}
.bht-fr-key span{display:flex;align-items:center;gap:8u;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--fg)}
.bht-fr-key i{display:block;width:28u;height:9u;border-radius:5u}
.bht-fr-key .chose i{background:#6fa8d6}.bht-fr-key .contract i{background:#c98a4b}.bht-fr-key .enslaved i{background:#a07ab5}.bht-fr-key .sentenced i{background:#8f9ba3}
.bht-fr-key .mixed i{background:#e3d6b8}
.bht-fr-key em{margin-left:auto;font:italic 14u/1.3 'Libre Baskerville',Georgia,serif;color:var(--soft)}
.bht-flow-ribbons .bht-foot p{font-size:18u}

.bht-pp-veil{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,11,12,.9),rgba(10,11,12,.8) 45%,rgba(10,11,12,.9))}
.bht-pp{display:grid;grid-template-columns:minmax(0,1fr) 290u minmax(0,1fr);gap:20u;align-items:center}
.bht-pp-col{background:rgba(26,29,31,.94);border-radius:10u;padding:16u 20u 18u;border-top:5u solid #b5673a;min-width:0}
.bht-pp-col.pull{border-top-color:#6fa8d6}
.bht-pp-hd{display:flex;flex-direction:column;gap:2u;margin-bottom:10u}
.bht-pp-hd span{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#e0915f}
.bht-pp-col.pull .bht-pp-hd span{color:#8fc0e6}
.bht-pp-hd b{font:800 25u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-pp-col ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:9u}
.bht-pp-col li{position:relative;padding-left:20u}
.bht-pp-col li::before{content:'';position:absolute;left:0;top:.5em;width:9u;height:9u;border-radius:2u;background:#b5673a}
.bht-pp-col li.pull::before{background:#6fa8d6}
.bht-pp-col li p{font-size:18u;line-height:1.35;color:var(--fg)}
.bht-pp-way{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6u;min-width:0}
.bht-pp-way .lab{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--acc)}
.bht-pp-way>b{font:800 22u/1.25 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-pp-way .ar{position:relative;display:block;align-self:stretch;height:4u;margin:8u 16u 8u 0;background:linear-gradient(90deg,#b5673a,#c9a46a 50%,#6fa8d6)}
.bht-pp-way .ar::after{content:'';position:absolute;right:-16u;top:-8u;border-top:10u solid transparent;border-bottom:10u solid transparent;border-left:16u solid #6fa8d6}
.bht-pp-way .ch{display:flex;flex-wrap:wrap;justify-content:center;gap:6u}
.bht-pp-way .ch span{font:700 12u/1.25 'Montserrat',Helvetica,sans-serif;color:#f5f0e7;background:#2a2e30;border:1u solid #4a4f50;border-radius:999u;padding:4u 10u}
.bht-pp-who{flex:none;display:flex;align-items:center;gap:18u;background:#c9a46a;border-radius:10u;padding:11u 20u}
.bht-pp-who span{flex:none;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#101213}
.bht-pp-who p{font:700 19u/1.3 'Libre Baskerville',Georgia,serif;color:#101213}
.bht-pp-who p b{color:#101213}

.bht-rtp{position:relative;flex:none;height:360u}
.bht-rtp svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.bht-rtp svg path.o,.bht-rtp svg path.r{fill:none;stroke:#c9a46a;stroke-width:4}
.bht-rtp svg path.r{stroke-dasharray:14 9}
.bht-rtp-node{position:absolute;top:105u;width:226u;height:150u;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:4u;background:#1a1d1f;border:2u solid #c9a46a;border-radius:14u;padding:12u 14u}
.bht-rtp-node.a{left:0}.bht-rtp-node.b{right:0}
.bht-rtp-node span{font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--acc)}
.bht-rtp-node b{font:800 24u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-rtp-node p{font-size:14u;line-height:1.35;color:#d2c6b2}
.bht-rtp-leg{position:absolute;left:390u;width:380u;display:flex;flex-direction:column;align-items:center;text-align:center;gap:4u}
.bht-rtp-leg.o{top:84u}.bht-rtp-leg.r{top:188u}
.bht-rtp-leg span{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#f1ce8f}
.bht-rtp-leg p{font-size:17u;line-height:1.35;color:var(--fg)}
.bht-rtp-also{flex:none;display:flex;align-items:center;flex-wrap:wrap;gap:8u 10u}
.bht-rtp-also span{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--acc);margin-right:6u}
.bht-rtp-also>b{font:600 15u/1.3 'Libre Baskerville',Georgia,serif;color:var(--fg);background:#1a1d1f;border:1u solid #4a4f50;border-radius:999u;padding:5u 14u}
.bht-rtp-also>b b{color:var(--acc)}

.bht-fp{display:flex;flex-direction:column}
.bht-fp-row{display:grid;grid-template-columns:600u 48u minmax(0,1fr);align-items:stretch}
.bht-fp-row .doc{display:grid;grid-template-columns:34u minmax(0,1fr);gap:10u;align-items:baseline;background:#efe6d2;padding:7u 20u;min-width:0}
.bht-fp-row .doc em{font:800 15u/1.3 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#6b3e1f}
.bht-fp.wide-n .bht-fp-row .doc{grid-template-columns:86u minmax(0,1fr)}
.bht-fp-row .doc p{font-size:16.5u;line-height:1.4;color:#1f1a14}
.bht-fp-row .doc b{color:#6b3e1f}
.bht-fp-row.hd .doc{display:flex;justify-content:space-between;align-items:baseline;gap:14u;border-radius:8u 8u 0 0;padding:13u 20u 8u;border-bottom:1u solid #cdbf9f}
.bht-fp-row.hd .doc b{font:800 14u/1.25 'Montserrat',Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#1f1a14}
.bht-fp-row.hd .doc span{flex:none;font:800 11u/1.25 'Montserrat',Helvetica,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#6b3e1f}
.bht-fp-row>i{position:relative;display:block}
.bht-fp-row>i::before{content:'';position:absolute;left:6u;right:8u;top:50%;height:2u;background:#c9a46a}
.bht-fp-row>i::after{content:'';position:absolute;right:4u;top:calc(50% - 4u);width:10u;height:10u;border-radius:50%;background:#c9a46a}
.bht-fp-row.hd>i::before,.bht-fp-row.hd>i::after,.bht-fp-row.src>i::before,.bht-fp-row.src>i::after{display:none}
.bht-fp-row .nt{align-self:center;border-left:3u solid #8c5a2b;padding:6u 0 6u 14u;min-width:0}
.bht-fp-row .nt p{font-size:17u;line-height:1.35;color:var(--fg)}
.bht-fp-row .nt.hd{align-self:end;border-left:0;padding:0 0 6u;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--acc)}
.bht-fp-row.key .doc{background:#f3dfae}
.bht-fp-row.key .nt{border-left-color:#f1ce8f}
.bht-fp-row.miss .doc{padding-top:9u;padding-bottom:11u}
.bht-fp-row.miss .doc p{border:2u dashed #8c5a2b;border-radius:4u;padding:5u 10u;font-style:italic;color:#6b3e1f}
.bht-fp-row.miss .nt{background:#c9a46a;border-left:0;border-radius:8u;padding:9u 14u}
.bht-fp-row.miss .nt span{display:block;font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#101213;margin-bottom:3u}
.bht-fp-row.miss .nt p{font-weight:700;color:#101213}
.bht-fp-row.miss .nt p b{color:#101213}
.bht-fp-row.src .doc{display:block;border-radius:0 0 8u 8u;padding:6u 20u 11u;border-top:1u solid #cdbf9f}
.bht-fp-row.src .doc p{font:600 11u/1.35 'Montserrat',Helvetica,sans-serif;color:#5a5049}
.bht-fp.roomy .bht-fp-row.src .doc p{font-size:14u}
.bht-fp.large .bht-fp-row .doc p{font-size:20u}
.bht-fp.large .bht-fp-row .nt p{font-size:20u}
.bht-fp.large .bht-fp-row .doc{padding-top:11u;padding-bottom:11u}
.bht-fp.large .bht-fp-row.src .doc p{font-size:15u}
.bht-fp.large .bht-fp-row.hd .doc span{font-size:13u}
.bht-fp-row:not(.src):nth-last-child(1) .doc{border-radius:0 0 8u 8u}

.bht-db{background:#0b0c0d;border:2u solid #2b2e30;border-radius:12u;padding:12u 14u 14u;box-shadow:inset 0 0 40u rgba(0,0,0,.6)}
.bht-db-top{display:flex;align-items:center;gap:14u;margin-bottom:4u}
.bht-db-top span{font:800 14u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#f3c969}
.bht-db-top i{flex:1 1 auto;height:2u;background:repeating-linear-gradient(90deg,rgba(243,201,105,.55) 0 6u,transparent 6u 12u)}
.bht-db-row{display:grid;grid-template-columns:150u 212u minmax(0,1fr) minmax(0,1fr) 132u 100u;gap:6u;margin-top:6u}
.bht-db-row.hd{margin-top:2u}
.bht-db-row .h{font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#f3c969;padding:4u 9u}
.bht-db-row .c{position:relative;display:flex;align-items:center;min-width:0;border-radius:5u;padding:8u 12u;background:linear-gradient(180deg,#26292b 0,#1d1f21 50%,#151718 50%,#111314 100%);font:700 14.5u/1.3 'Montserrat',Helvetica,sans-serif;color:#f6eedd}
.bht-db-row .c::before,.bht-db-row .c::after{content:'';position:absolute;top:calc(50% - 1.5u);width:5u;height:3u;background:#000}
.bht-db-row .c::before{left:0}.bht-db-row .c::after{right:0}
.bht-db-row .c b{color:#f3c969}
.bht-db-row .c.who{color:#f3c969;text-transform:uppercase;letter-spacing:.04em}
.bht-db-row .c.rt i{font-style:normal;color:#f3c969;margin:0 5u}
.bht-db-row .c.st{justify-content:center}
.bht-db-row .c.st em{font:800 11.5u/1.2 'Montserrat',Helvetica,sans-serif;font-style:normal;letter-spacing:.06em;text-transform:uppercase;border-radius:999u;padding:5u 9u;text-align:center}
.bht-db-row .c.st em.chose{background:#6fa8d6;color:#08121a}
.bht-db-row .c.st em.contract{background:#c98a4b;color:#140b03}
.bht-db-row .c.st em.enslaved{background:#a07ab5;color:#120a17}
.bht-db-row .c.st em.sentenced{background:#8f9ba3;color:#0c0f11}
.bht-db-row .c.st em.mixed{background:#e3d6b8;color:#14110a}
.bht-db-row .c.hm{justify-content:center;text-align:center;color:#f3c969}

/* round 16: both ends of the journey */
.bht-role-swap .bht-h,.bht-main-street .bht-h,.bht-brick-wall .bht-h,.bht-feedback-loop .bht-h,.bht-both-ends .bht-h{font-size:34u;max-width:none}

.bht-rs{display:flex;flex-direction:column;gap:7u}
.bht-rs-place{align-self:center;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--acc)}
.bht-rs-row{display:grid;grid-template-columns:minmax(0,1fr) 250u minmax(0,1fr);gap:12u;align-items:stretch}
.bht-rs-row .b,.bht-rs-row .a{display:flex;flex-direction:column;justify-content:center;border-radius:9u;padding:9u 16u;min-width:0}
.bht-rs-row .b{background:#1a1d1f;border-left:4u solid #5c6266}
.bht-rs-row .b p{font-size:17u;line-height:1.35;color:#b9b2a6}
.bht-rs-row .a{background:#2a2418;border-right:4u solid #c9a46a}
.bht-rs-row .a p{font-size:17.5u;line-height:1.35;color:#fffdf7}
.bht-rs-row .j{position:relative;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:4u 10u}
.bht-rs-row .j b{font:800 19u/1.2 'Cinzel',Georgia,serif;color:var(--head)}
.bht-rs-row .j i{display:block;width:150u;height:3u;margin-top:7u;background:linear-gradient(90deg,#5c6266,#c9a46a);position:relative}
.bht-rs-row .j i::after{content:'';position:absolute;right:-10u;top:-6u;border-top:7.5u solid transparent;border-bottom:7.5u solid transparent;border-left:11u solid #c9a46a}
.bht-rs-row.hd .b,.bht-rs-row.hd .a{background:none;border:0;padding:0 16u 2u}
.bht-rs-row.hd .a{align-items:flex-end;text-align:right}
.bht-rs-row.hd span{font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#9aa0a3}
.bht-rs-row.hd .a span{color:var(--acc)}
.bht-rs-row.hd b{font:800 24u/1.15 'Cinzel',Georgia,serif;color:#b9b2a6}
.bht-rs-row.hd .a b{color:var(--head)}
.bht-rs-row.hd .j span{font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#9aa0a3}
.bht-rs-kept{flex:none;display:flex;align-items:center;gap:18u;border:2u dashed #8c5a2b;border-radius:10u;padding:10u 18u}
.bht-rs-kept span{flex:none;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#e0915f}
.bht-rs-kept p{font-size:18u;line-height:1.35;color:var(--fg)}

.bht-ms{display:flex;flex-direction:column}
.bht-ms-row{display:grid;gap:10u;align-items:end}
.bht-ms-front{position:relative;display:flex;flex-direction:column;background:#ddd0b4;border-radius:6u 6u 0 0;min-width:0;box-shadow:inset 0 -6u 0 rgba(0,0,0,.08)}
.bht-ms-front .aw{height:24u;border-radius:6u 6u 0 0;background:repeating-linear-gradient(90deg,#8c2f22 0 18u,#efe6d2 18u 36u)}
.bht-ms-front.t1 .aw{background:repeating-linear-gradient(90deg,#2f5c4a 0 18u,#efe6d2 18u 36u)}
.bht-ms-front.t2 .aw{background:repeating-linear-gradient(90deg,#8c5a2b 0 18u,#efe6d2 18u 36u)}
.bht-ms-front.t3 .aw{background:repeating-linear-gradient(90deg,#2d4a6b 0 18u,#efe6d2 18u 36u)}
.bht-ms-front .sg{margin:10u 12u 6u;background:#101213;border-radius:4u;padding:8u 10u;text-align:center}
.bht-ms-front .sg b{font:800 17u/1.2 'Cinzel',Georgia,serif;color:#f3c969}
.bht-ms-front .bd{display:flex;flex-direction:column;gap:8u;padding:4u 14u 10u}
.bht-ms-front .ln span{display:block;font:800 11u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#6b3e1f;margin-bottom:2u}
.bht-ms-front .ln p{font-size:15.5u;line-height:1.35;color:#1f1a14}
.bht-ms-front .ln.c span{color:#2f5c4a}
.bht-ms-front .dr{align-self:center;width:46u;height:40u;margin-top:auto;background:#5a3a22;border-radius:23u 23u 0 0;border:3u solid #3d2716;border-bottom:0}
.bht-ms-curb{display:flex;align-items:center;justify-content:space-between;gap:16u;background:#3b3f41;border-top:5u solid #8f9ba3;padding:9u 18u;border-radius:0 0 8u 8u}
.bht-ms-curb b{font:800 15u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#fffdf7}
.bht-ms-curb span{font:italic 15u/1.3 'Libre Baskerville',Georgia,serif;color:#d2c6b2}

.bht-bw{display:grid;grid-template-columns:minmax(0,1fr) 250u;gap:22u;align-items:end}
.bht-bw-wall{display:flex;flex-direction:column;gap:6u}
.bht-bw-course{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6u;padding-right:60u}
.bht-bw-course.off{padding-right:0;padding-left:60u}
.bht-bw-brick{display:grid;grid-template-columns:70u minmax(0,1fr);gap:10u;align-items:center;background:linear-gradient(180deg,#9a4a33,#7d3826);border-radius:4u;padding:8u 12u;box-shadow:inset 0 2u 0 rgba(255,255,255,.12),inset 0 -3u 0 rgba(0,0,0,.25);min-width:0}
.bht-bw-brick em{font:800 22u/1 'Cinzel',Georgia,serif;font-style:normal;color:#ffe7c7;text-align:center}
.bht-bw-brick span{display:block;font:800 11u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#f3c9a3}
.bht-bw-brick>div>b{display:block;font:800 16u/1.2 'Montserrat',Helvetica,sans-serif;color:#fffdf7;margin:1u 0 2u}
.bht-bw-brick p{font-size:14.5u;line-height:1.3;color:#fbeee0}
.bht-bw-brick.key{background:linear-gradient(180deg,#c9a46a,#b08a52)}
.bht-bw-brick.key em,.bht-bw-brick.key>div>b,.bht-bw-brick.key p{color:#101213}
.bht-bw-brick.key span{color:#4a2c12}
.bht-bw-brick.key p b{color:#7a2a12}
.bht-bw-ground{margin-top:2u;border-top:4u solid #5c6266;padding-top:5u;font:800 11u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#9aa0a3}
.bht-bw-side{align-self:stretch;display:flex;flex-direction:column;justify-content:center;gap:8u;background:#1a1d1f;border-left:5u solid #c9a46a;border-radius:10u;padding:16u 18u}
.bht-bw-side span{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--acc)}
.bht-bw-side p{font-size:18u;line-height:1.35;color:var(--fg)}
.bht-bw-side p.up{font-size:16u;color:#d2c6b2;border-top:1u solid rgba(201,164,106,.45);padding-top:8u}

.bht-fb{position:relative;flex:none;height:440u}
.bht-fb svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.bht-fb svg path{fill:none;stroke:#c9a46a;stroke-width:3.5;stroke-dasharray:10 7}
.bht-fb svg marker path{stroke:none;stroke-dasharray:none;fill:#c9a46a}
.bht-fb-node{position:absolute;width:300u;height:116u;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:3u;background:#1a1d1f;border:2u solid #c9a46a;border-radius:14u;padding:8u 14u}
.bht-fb-node span{font:800 11u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--acc)}
.bht-fb-node b{font:800 19u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-fb-node p{font-size:14.5u;line-height:1.3;color:#d2c6b2}
.bht-fb-node.key{background:#c9a46a;border-color:#fffdf7}
.bht-fb-node.key span,.bht-fb-node.key b,.bht-fb-node.key p{color:#101213}
.bht-fb-mid{position:absolute;left:400u;top:170u;width:360u;height:100u;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:4u}
.bht-fb-mid span{font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#f1ce8f}
.bht-fb-mid p{font:italic 17u/1.35 'Libre Baskerville',Georgia,serif;color:var(--fg)}

.bht-be{display:grid;grid-template-columns:minmax(0,1fr) 300u minmax(0,1fr);gap:0;align-items:stretch;min-height:0}
.bht-be-shore{display:flex;flex-direction:column;gap:10u;background:#2a2418;padding:16u 20u;min-width:0}
.bht-be-shore.l{border-radius:12u 0 0 12u;border-left:6u solid #b5673a}
.bht-be-shore.r{border-radius:0 12u 12u 0;border-right:6u solid #6fa8d6;background:#1b2229}
.bht-be-shore .hd span{display:block;font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#e0915f}
.bht-be-shore.r .hd span{color:#8fc0e6}
.bht-be-shore .hd b{font:800 23u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-be-shore ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:9u}
.bht-be-shore li{position:relative;padding-left:18u}
.bht-be-shore li::before{content:'';position:absolute;left:0;top:.5em;width:8u;height:8u;border-radius:2u;background:#b5673a}
.bht-be-shore.r li::before{background:#6fa8d6}
.bht-be-shore li p{font-size:17u;line-height:1.35;color:var(--fg)}
.bht-be-sea{display:flex;flex-direction:column;justify-content:center;gap:12u;padding:14u 16u;background:repeating-linear-gradient(170deg,#0f1a22 0 14u,#12202a 14u 28u)}
.bht-be-sea>span{align-self:center;font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#9fb8c8}
.bht-be-x{display:flex;flex-direction:column;align-items:center;gap:5u;text-align:center}
.bht-be-x i{position:relative;display:block;width:200u;height:3u;background:#c9a46a}
.bht-be-x i::after{content:'';position:absolute;top:-6u;border-top:7.5u solid transparent;border-bottom:7.5u solid transparent}
.bht-be-x.out i::after{right:-10u;border-left:11u solid #c9a46a}
.bht-be-x.back i::after{left:-10u;border-right:11u solid #c9a46a}
.bht-be-x.blocked i{background:repeating-linear-gradient(90deg,#c9a46a 0 10u,transparent 10u 16u)}
.bht-be-x.blocked{gap:13u}
.bht-be-x.blocked i::after{left:calc(50% - 4u);top:-10u;width:8u;height:23u;background:#e0915f;border:0;border-radius:2u}
.bht-be-x p{font-size:15u;line-height:1.3;color:#e8eef2}
/* round 17: weighing the evidence */
.bht-yardstick .bht-h,.bht-ripple .bht-h,.bht-long-shadow .bht-h,.bht-redline .bht-h,.bht-podium .bht-h{font-size:34u;max-width:none}

.bht-ys{display:flex;flex-direction:column;gap:6u}
.bht-ys-row{display:grid;gap:8u;align-items:stretch}
.bht-ys-row .e{display:flex;flex-direction:column;justify-content:center;background:#1a1d1f;border-left:5u solid #c9a46a;border-radius:8u;padding:6u 14u;min-width:0}
.bht-ys-row .e>span{font:800 11u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--acc)}
.bht-ys-row .e>b{font:800 19u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-ys-row .c{display:flex;align-items:center;gap:12u;background:#202426;border-radius:8u;padding:7u 14u;min-width:0}
.bht-ys-row .c p{font-size:15.5u;line-height:1.3;color:var(--fg)}
.bht-ys-row .c.top{background:#3a2f1c;box-shadow:inset 0 0 0 2u #c9a46a}
.bht-ys-row .c.top p{color:#fffdf7}
.bht-ys-row .m{flex:none;display:flex;align-items:flex-end;gap:3u;height:26u}
.bht-ys-row .m i{display:block;width:8u;border-radius:2u;background:#3d4346}
.bht-ys-row .m i:nth-child(1){height:9u}.bht-ys-row .m i:nth-child(2){height:15u}.bht-ys-row .m i:nth-child(3){height:20u}.bht-ys-row .m i:nth-child(4){height:26u}
.bht-ys-row .m i.on{background:#c9a46a}
.bht-ys-row .c.top .m i.on{background:#f3c969}
.bht-ys-row.hd .e{background:none;border:0;padding:0 14u}
.bht-ys-row.hd .e>span{color:#9aa0a3}
.bht-ys-row.hd .y{display:flex;flex-direction:column;justify-content:flex-end;padding:0 14u 2u;min-width:0}
.bht-ys-row.hd .y>b{font:800 21u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-ys-row.hd .y>span{font:800 11u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--acc)}
.bht-ys-verdict{flex:none;display:flex;align-items:center;gap:18u;margin-top:8u;background:#c9a46a;border-radius:10u;padding:9u 18u}
.bht-ys-verdict>span{flex:none;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#3a2410}
.bht-ys-verdict p{font-size:17u;line-height:1.35;color:#101213}
.bht-ys-verdict p b{color:#5a1e0e}

.bht-rp{display:grid;grid-template-columns:400u minmax(0,1fr);gap:30u;align-items:center}
.bht-rp-fig{position:relative;width:400u;height:400u}
.bht-rp-fig svg{position:absolute;inset:0;width:100%;height:100%}
.bht-rp-fig em{position:absolute;transform:translate(-50%,-50%);width:32u;height:32u;border-radius:50%;display:flex;align-items:center;justify-content:center;font:800 16u/1 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#101213;box-shadow:0 0 0 3u #101213}
.bht-rp-mid{position:absolute;left:142u;top:142u;width:116u;height:116u;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:2u}
.bht-rp-mid>b{font:800 16u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-rp-mid>span{font:800 11u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--acc)}
.bht-rp-list{display:flex;flex-direction:column;gap:10u;min-width:0}
.bht-rp-list .lb{font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#9aa0a3}
.bht-rp-item{display:grid;grid-template-columns:36u minmax(0,1fr);gap:14u;align-items:center;background:#1a1d1f;border-radius:10u;padding:9u 16u}
.bht-rp-item em{width:34u;height:34u;border-radius:50%;display:flex;align-items:center;justify-content:center;font:800 16u/1 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#101213}
.bht-rp-item>div>b{display:block;font:800 18u/1.15 'Cinzel',Georgia,serif;color:var(--head);margin-bottom:2u}
.bht-rp-item p{font-size:16u;line-height:1.33;color:var(--fg)}
.bht-rp-item.key{background:#2a2418;box-shadow:inset 0 0 0 2u #c9a46a}

.bht-ls{display:flex;flex-direction:column;gap:7u}
.bht-ls-row{display:grid;grid-template-columns:200u minmax(0,1fr) 280u;gap:16u;align-items:center}
.bht-ls-row .n{display:flex;flex-direction:column;min-width:0}
.bht-ls-row .n>span{font:800 11u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--acc)}
.bht-ls-row .n>b{font:800 18u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-ls-row .tr{position:relative;height:44u;background:#16191b;border-radius:6u}
.bht-ls-row .tr i{position:absolute;top:10u;height:24u}
.bht-ls-row .tr i.sol{background:#c9a46a;border-radius:5u 0 0 5u}
.bht-ls-row .tr i.sh{background:linear-gradient(90deg,rgba(201,164,106,.55),rgba(201,164,106,.04));border-radius:0 5u 5u 0}
.bht-ls-row .tr i.sh.on{background:linear-gradient(90deg,rgba(201,164,106,.55),rgba(201,164,106,.22));border-radius:0}
.bht-ls-row .tr i.sh.on::after{content:'';position:absolute;right:-12u;top:-4u;border-top:16u solid transparent;border-bottom:16u solid transparent;border-left:12u solid rgba(201,164,106,.5)}
.bht-ls-row .tr i.mk{top:0;bottom:0;height:auto;width:0;border-left:2u dashed #6fa8d6;z-index:1}
.bht-ls-row .nt p{font-size:15u;line-height:1.3;color:var(--fg)}
.bht-ls-row.ax .tr{height:40u;background:none;border-top:2u solid #5c6266;border-radius:0}
.bht-ls-row.ax .tr em{position:absolute;top:6u;transform:translateX(-50%);font:800 13u/1 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#b9b2a6}
.bht-ls-row.ax .tr em:first-child{transform:none}
.bht-ls-row.ax .tr em:last-of-type{transform:translateX(-100%)}
.bht-ls-row.ax .tr strong{position:absolute;top:22u;transform:translateX(-50%);white-space:nowrap;font:800 11u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#8fc0e6}
.bht-ls-key{flex:none;display:flex;gap:28u;padding:4u 0 0 216u}
.bht-ls-key span{display:flex;align-items:center;gap:8u;font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#b9b2a6}
.bht-ls-key i{display:block;width:34u;height:14u;border-radius:3u}
.bht-ls-key i.sol{background:#c9a46a}
.bht-ls-key i.sh{background:linear-gradient(90deg,rgba(201,164,106,.55),rgba(201,164,106,.08))}

.bht-rd{display:grid;grid-template-columns:minmax(0,1fr) 360u;gap:22u;align-items:stretch}
.bht-rd-paper{display:flex;flex-direction:column;justify-content:center;gap:10u;background:#efe6d2;border-radius:6u;padding:20u 26u;box-shadow:inset 0 0 0 1u #c8b994;min-width:0}
.bht-rd-paper .lb{font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#6b3e1f}
.bht-rd-paper .cl{font:21u/1.6 'Libre Baskerville',Georgia,serif;color:#1f1a14}
.bht-rd-paper del{color:#9e2a1c;text-decoration:line-through;text-decoration-thickness:3u;text-decoration-color:#c0392b}
.bht-rd-paper ins{text-decoration:none;color:#123a66;background:rgba(111,168,214,.28);border-bottom:2u solid #2d6aa3;padding:0 2u}
.bht-rd-paper ins sup{font:800 12u/1 'Montserrat',Helvetica,sans-serif;color:#fffdf7;background:#2d6aa3;border-radius:999u;padding:2u 5u;margin-right:3u;vertical-align:4u}
.bht-rd-notes{display:flex;flex-direction:column;justify-content:center;gap:10u;min-width:0}
.bht-rd-note{display:grid;grid-template-columns:32u minmax(0,1fr);gap:12u;align-items:start;background:#1a1d1f;border-radius:10u;padding:10u 14u;border-left:5u solid #c9a46a}
.bht-rd-note em{width:30u;height:30u;border-radius:50%;display:flex;align-items:center;justify-content:center;font:800 14u/1 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#fffdf7;background:#2d6aa3}
.bht-rd-note>div>span{display:block;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--acc);margin-bottom:3u}
.bht-rd-note p{font-size:15.5u;line-height:1.33;color:var(--fg)}
.bht-rd-note.corroborate{border-left-color:#8fb38a}
.bht-rd-note.corroborate>div>span{color:#a9cfa3}
.bht-rd-note.qualify{border-left-color:#e0915f}
.bht-rd-note.qualify>div>span{color:#f0ad83}
.bht-rd-result{flex:none;display:flex;align-items:center;gap:18u;margin-top:10u;border:2u dashed #c9a46a;border-radius:10u;padding:9u 18u}
.bht-rd-result>span{flex:none;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--acc)}
.bht-rd-result p{font-size:17u;line-height:1.35;color:var(--fg)}

.bht-pd{display:grid;grid-template-columns:minmax(0,1fr) 300u;gap:26u;align-items:end;height:100%}
.bht-pd-main{display:flex;flex-direction:column;justify-content:space-between;gap:14u;min-width:0;height:100%}
.bht-pd-by{align-self:center;display:flex;align-items:center;gap:12u;background:#1a1d1f;border:2u solid #6fa8d6;border-radius:999u;padding:7u 20u}
.bht-pd-by>span{font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#8fc0e6}
.bht-pd-by>b{font:800 18u/1.2 'Cinzel',Georgia,serif;color:var(--head)}
.bht-pd-stand{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8u;align-items:end}
.bht-pd-step{display:flex;flex-direction:column;justify-content:flex-end;min-width:0}
.bht-pd-step .who{text-align:center;padding:0 8u 10u}
.bht-pd-step .who>b{display:block;font:800 21u/1.15 'Cinzel',Georgia,serif;color:var(--head);margin-bottom:4u}
.bht-pd-step .who p{font-size:15.5u;line-height:1.33;color:var(--fg)}
.bht-pd-step .blk{display:flex;align-items:flex-start;justify-content:center;padding-top:10u;border-radius:8u 8u 0 0;background:linear-gradient(180deg,#5c6266,#3b3f41)}
.bht-pd-step .blk em{font:800 40u/1 'Cinzel',Georgia,serif;font-style:normal;color:#fffdf7}
.bht-pd-step.r1 .blk{height:150u;background:linear-gradient(180deg,#d9b779,#a8834a)}
.bht-pd-step.r1 .blk em{color:#101213}
.bht-pd-step.r2 .blk{height:106u}
.bht-pd-step.r3 .blk{height:72u;background:linear-gradient(180deg,#9a6a45,#6e4a2e)}
.bht-pd-side{align-self:stretch;display:flex;flex-direction:column;justify-content:center;gap:10u;background:#1a1d1f;border-left:5u solid #8f9ba3;border-radius:10u;padding:14u 18u}
.bht-pd-side>span{font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#9aa0a3}
.bht-pd-side .o>b{display:block;font:800 17u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-pd-side .o p{font-size:15u;line-height:1.33;color:var(--fg)}
.bht-pd-side .nt{font:italic 15u/1.4 'Libre Baskerville',Georgia,serif;color:#d2c6b2;border-top:1u solid rgba(201,164,106,.45);padding-top:8u}
.bht-rp-item p b,.bht-pd-step .who p b,.bht-pd-side .o p b,.bht-rd-note p b,.bht-ls-row .nt p b,.bht-ys-row .c p b{font-weight:700;color:#f3c969}
.bht-rd-paper .cl b{font-weight:700}

/* round 18: old orders and new states */
.bht-century-bookends .bht-h,.bht-pressure-vise .bht-h,.bht-shockwave .bht-h,.bht-promise-check .bht-h,.bht-succession-board .bht-h{font-size:34u;max-width:none}

.bht-cbk{display:grid;grid-template-columns:300u minmax(0,1fr) 300u;gap:22u;align-items:stretch;height:100%;min-height:0}
.bht-cbk-end{display:flex;flex-direction:column;gap:9u;background:#1a1d1f;border:2u solid #c9a46a;border-radius:14u;padding:16u 20u;min-width:0}
.bht-cbk-end.b{border-color:#6fa8d6}
.bht-cbk-end em{font:700 54u/1 'Cinzel',Georgia,serif;font-style:normal;color:#c9a46a}
.bht-cbk-end.b em{color:#8fc0e6}
.bht-cbk-end>b{font:800 21u/1.2 'Cinzel',Georgia,serif;color:var(--head);padding-bottom:8u;border-bottom:1u solid var(--rulec)}
.bht-cbk-end p{font-size:17u;line-height:1.35;color:var(--fg)}
.bht-cbk-track{position:relative;display:flex;flex-direction:column;justify-content:center;gap:8u;min-width:0}
.bht-cbk-track .lab{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--acc);text-align:center}
.bht-cbk-track ol{position:relative;list-style:none;margin:0;padding:0 0 0 30u;display:flex;flex-direction:column;gap:9u}
.bht-cbk-track ol::before{content:'';position:absolute;left:9u;top:6u;bottom:6u;width:3u;background:linear-gradient(180deg,#c9a46a,#6fa8d6)}
.bht-cbk-track li{position:relative;display:grid;grid-template-columns:72u minmax(0,1fr);gap:12u;align-items:baseline}
.bht-cbk-track li::before{content:'';position:absolute;left:-27u;top:.45em;width:12u;height:12u;border-radius:50%;background:#101213;border:3u solid #c9a46a}
.bht-cbk-track li em{font:800 19u/1.2 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#f1ce8f}
.bht-cbk-track li p{font-size:18u;line-height:1.3;color:var(--fg)}
.bht-cbk-track li.key::before{background:#c9a46a}
.bht-cbk-track li.key p{color:#fffdf7;font-weight:700}
.bht-cbk-res{flex:none;display:flex;align-items:center;gap:20u;background:#c9a46a;border-radius:10u;padding:11u 20u}
.bht-cbk-res span{flex:none;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#101213}
.bht-cbk-res p{font:700 19u/1.3 'Libre Baskerville',Georgia,serif;color:#101213}
.bht-cbk-res p b{color:#101213}

.bht-pv-veil{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,11,12,.9),rgba(10,11,12,.8) 45%,rgba(10,11,12,.92))}
.bht-pv{display:grid;grid-template-columns:minmax(0,1fr) 300u minmax(0,1fr);gap:0;align-items:center}
.bht-pv-jaw{background:rgba(26,29,31,.94);padding:16u 20u 18u;min-width:0;border-top:5u solid #b5673a;border-radius:10u 0 0 10u}
.bht-pv-jaw.out{border-top-color:#6fa8d6;border-radius:0 10u 10u 0}
.bht-pv-hd{display:flex;align-items:center;gap:10u;margin-bottom:10u}
.bht-pv-hd span{font:800 14u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#e0915f}
.bht-pv-jaw.out .bht-pv-hd{flex-direction:row-reverse}
.bht-pv-jaw.out .bht-pv-hd span{color:#8fc0e6}
.bht-pv-hd i{position:relative;flex:1 1 auto;height:3u;background:#b5673a;margin-right:14u}
.bht-pv-hd i::after{content:'';position:absolute;right:-14u;top:-7.5u;border-top:9u solid transparent;border-bottom:9u solid transparent;border-left:14u solid #b5673a}
.bht-pv-jaw.out .bht-pv-hd i{background:#6fa8d6;margin:0 0 0 14u}
.bht-pv-jaw.out .bht-pv-hd i::after{right:auto;left:-14u;border-left:0;border-right:14u solid #6fa8d6}
.bht-pv-jaw ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:9u}
.bht-pv-jaw li{position:relative;padding-left:20u}
.bht-pv-jaw li::before{content:'';position:absolute;left:0;top:.5em;width:9u;height:9u;border-radius:2u;background:#b5673a}
.bht-pv-jaw.out li::before{background:#6fa8d6}
.bht-pv-jaw li p{font-size:18u;line-height:1.35;color:var(--fg)}
.bht-pv-state{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;text-align:center;gap:6u;background:#101213;border:3u solid #c9a46a;border-radius:14u;padding:16u 16u 14u;margin:0 -6u;box-shadow:0 0 30u rgba(0,0,0,.7)}
.bht-pv-state>span{font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--acc)}
.bht-pv-state>b{font:800 26u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-pv-state>p{font-size:15u;line-height:1.35;color:#d2c6b2}
.bht-pv-crack{display:block;width:100%;height:24u;margin:2u 0}
.bht-pv-crack path{fill:none;stroke:#e0915f;stroke-width:3;stroke-linejoin:bevel}
.bht-pv-state .fell{display:flex;flex-direction:column;gap:3u}
.bht-pv-state .fell em{font:800 22u/1.1 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#f1ce8f}
.bht-pv-state .fell p{font-size:15u;line-height:1.35;color:var(--fg)}
.bht-pv-alone{flex:none;display:flex;align-items:center;gap:18u;background:#c9a46a;border-radius:10u;padding:11u 20u}
.bht-pv-alone span{flex:none;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#101213}
.bht-pv-alone p{font:700 19u/1.3 'Libre Baskerville',Georgia,serif;color:#101213}
.bht-pv-alone p b{color:#101213}

.bht-sw{display:grid;grid-template-columns:330u minmax(0,1fr);gap:18u;align-items:center;height:100%;min-height:0}
.bht-sw-ev{position:relative;height:100%;min-height:300u;display:flex;align-items:center}
.bht-sw-rings{position:absolute;inset:0;width:100%;height:100%}
.bht-sw-rings path{fill:none;stroke:#c9a46a;stroke-width:3;stroke-opacity:.75}
.bht-sw-rings path:nth-child(2){stroke-opacity:.55}.bht-sw-rings path:nth-child(3){stroke-opacity:.38}.bht-sw-rings path:nth-child(4){stroke-opacity:.22}
.bht-sw-ev .core{position:relative;width:230u;display:flex;flex-direction:column;gap:5u;background:#8c3b22;border:3u solid #f1ce8f;border-radius:14u;padding:16u 18u;box-shadow:0 0 34u rgba(181,103,58,.45)}
.bht-sw-ev .core span{font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#f1ce8f}
.bht-sw-ev .core b{font:800 25u/1.15 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-sw-ev .core em{font:800 17u/1.2 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#f1ce8f}
.bht-sw-ev .core p{font-size:15u;line-height:1.35;color:#f5f0e7}
.bht-sw-hits{display:flex;flex-direction:column;gap:8u;min-width:0}
.bht-sw-row{display:grid;grid-template-columns:150u minmax(0,1fr) 150u;gap:14u;align-items:center;background:#1a1d1f;border-left:5u solid #b5673a;border-radius:8u;padding:9u 14u}
.bht-sw-row b{font:800 19u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-sw-row p{font-size:17u;line-height:1.3;color:var(--fg);min-width:0}
.bht-sw-row em{justify-self:end;font:800 12u/1.25 'Montserrat',Helvetica,sans-serif;font-style:normal;letter-spacing:.06em;text-transform:uppercase;color:#101213;background:#e0915f;border-radius:999u;padding:5u 10u;text-align:center}
.bht-sw-row.key{background:#2a2420;border-left-color:#f1ce8f}
.bht-sw-row.key em{background:#f1ce8f}
.bht-sw-so{flex:none;display:flex;align-items:center;gap:18u;background:#c9a46a;border-radius:10u;padding:11u 20u}
.bht-sw-so span{flex:none;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#101213}
.bht-sw-so p{font:700 19u/1.3 'Libre Baskerville',Georgia,serif;color:#101213}
.bht-sw-so p b{color:#101213}

.bht-pmc{display:flex;flex-direction:column;gap:12u}
.bht-pmc-promise{background:#efe6d2;border-radius:10u;padding:12u 22u 12u;border-left:8u solid #8c3b22}
.bht-pmc-promise .lab{display:flex;justify-content:space-between;align-items:baseline;gap:14u}
.bht-pmc-promise .lab span{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#8c3b22}
.bht-pmc-promise .lab em{font:800 11u/1.2 'Montserrat',Helvetica,sans-serif;font-style:normal;letter-spacing:.08em;text-transform:uppercase;color:#6b3e1f}
.bht-pmc-promise blockquote{margin:4u 0 0}
.bht-pmc-promise blockquote p{font:700 26u/1.3 'Libre Baskerville',Georgia,serif;color:#1f1a14}
.bht-pmc-promise blockquote p b{color:#8c3b22}
.bht-pmc-promise .who{display:flex;gap:12u;align-items:baseline;margin-top:4u}
.bht-pmc-promise .who b{font:800 13u/1.3 'Montserrat',Helvetica,sans-serif;color:#1f1a14}
.bht-pmc-promise .who span{font:600 13u/1.3 'Montserrat',Helvetica,sans-serif;color:#5a5049}
.bht-pmc-table{display:flex;flex-direction:column}
.bht-pmc-row{display:grid;grid-template-columns:250u 130u minmax(0,1fr);gap:16u;align-items:center;padding:7u 0;border-bottom:1u solid var(--rulec)}
.bht-pmc-row:last-child{border-bottom:0}
.bht-pmc-row.hd{padding:0 0 6u;border-bottom:2u solid var(--acc)}
.bht-pmc-row.hd div{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--acc)}
.bht-pmc-row .it{font:800 20u/1.2 'Cinzel',Georgia,serif;color:var(--head)}
.bht-pmc-row .st{display:flex;justify-content:center}
.bht-pmc-row .st em{font:800 12.5u/1.2 'Montserrat',Helvetica,sans-serif;font-style:normal;letter-spacing:.1em;text-transform:uppercase;border:2.5u solid;border-radius:4u;padding:5u 10u;transform:rotate(-4deg);text-align:center}
.bht-pmc-row .st em.kept{color:#8fd1a8;border-color:#8fd1a8}
.bht-pmc-row .st em.partly{color:#f1ce8f;border-color:#f1ce8f}
.bht-pmc-row .st em.broken{color:#ef8a64;border-color:#ef8a64}
.bht-pmc-row .tx p{font-size:17.5u;line-height:1.32;color:var(--fg)}
.bht-pmc-verdict{flex:none;display:flex;align-items:center;gap:18u;background:#c9a46a;border-radius:10u;padding:11u 20u}
.bht-pmc-verdict span{flex:none;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#101213}
.bht-pmc-verdict p{font:700 19u/1.3 'Libre Baskerville',Georgia,serif;color:#101213}
.bht-pmc-verdict p b{color:#101213}

.bht-scb{display:flex;flex-direction:column;gap:6u}
.bht-scb-row{display:grid;grid-template-columns:150u minmax(0,1fr) minmax(0,1fr) 92u minmax(0,1fr) minmax(0,1fr);gap:6u}
.bht-scb-row.grp .bf{grid-column:1 / 4}
.bht-scb-row.grp .af{grid-column:5 / 7}
.bht-scb-row.grp .g{font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.18em;text-transform:uppercase;text-align:center;padding:4u 0;border-radius:4u}
.bht-scb-row.grp .bf{color:#e0915f;border-bottom:2u solid #b5673a}
.bht-scb-row.grp .af{color:#8fc0e6;border-bottom:2u solid #6fa8d6}
.bht-scb-row.hd div{font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--acc);padding:2u 10u}
.bht-scb-row.hd div.f{text-align:center;padding:2u 0}
.bht-scb-row .c{display:flex;align-items:center;min-width:0;background:#1a1d1f;border-radius:6u;padding:8u 11u;font-size:15u;line-height:1.3;color:var(--fg)}
.bht-scb-row .c p{font-size:15u;line-height:1.3;color:var(--fg)}
.bht-scb-row .c b{color:var(--acc)}
.bht-scb-row .c.old{flex-direction:column;align-items:flex-start;justify-content:center;gap:2u;border-left:4u solid #c9a46a}
.bht-scb-row .c.old b{font:800 18u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-scb-row .c.old span{font:600 12u/1.3 'Montserrat',Helvetica,sans-serif;color:#d2c6b2}
.bht-scb-row .c.f{justify-content:center;background:#8c3b22;padding:8u 4u}
.bht-scb-row .c.f em{font:800 20u/1 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#fffdf7}
.bht-scb-row .c.nx{border-top:3u solid #6fa8d6}
.bht-scb-row .c.kp{border-top:3u dashed #c9a46a}
/* round 19: the road to war */
.bht-near-misses .bht-h,.bht-pact-web .bht-h,.bht-calendar-month .bht-h,.bht-telegram-stack .bht-h,.bht-fuse-and-powder .bht-h{font-size:34u;max-width:none}

.bht-nm{position:relative;display:grid;gap:16u;padding-top:28u}
.bht-nm:before{content:'';position:absolute;left:0;right:0;top:13u;height:3u;background:repeating-linear-gradient(90deg,#c9a46a 0 14u,transparent 14u 22u)}
.bht-nm-card{position:relative;display:flex;flex-direction:column;min-width:0}
.bht-nm-pin{position:absolute;top:-24u;left:0;right:0;display:flex;justify-content:center}
.bht-nm-pin i{display:block;width:18u;height:18u;transform:rotate(45deg);background:#c9a46a;border:3u solid #101213}
.bht-nm-card.war .bht-nm-pin i{background:#e06a4f;width:24u;height:24u;margin-top:-3u}
.bht-nm-body{flex:1 1 auto;display:flex;flex-direction:column;gap:6u;background:#1a1d1f;border-top:5u solid #7f9a78;border-radius:10u;padding:15u 16u 14u}
.bht-nm-card.war .bht-nm-body{border-top-color:#e06a4f;background:#2a1714;box-shadow:0 0 0 2u #e06a4f}
.bht-nm-body .dt{font:800 13.5u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--acc)}
.bht-nm-body>b{font:800 22u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-nm-body>p{font-size:17.5u;line-height:1.38;color:var(--fg)}
.bht-nm-body .end{margin-top:auto;border-top:1u solid #3a4042;padding-top:9u}
.bht-nm-body .eh{display:flex;align-items:center;justify-content:space-between;gap:8u;margin-bottom:4u}
.bht-nm-body .eh em{font:800 11.5u/1.2 'Montserrat',Helvetica,sans-serif;font-style:normal;letter-spacing:.12em;text-transform:uppercase;color:#b4ceac}
.bht-nm-card.war .eh em{color:#f4ab98}
.bht-nm-stamp{flex:none;transform:rotate(-6deg);font:800 11.5u/1 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#b4ceac;border:2u solid #b4ceac;border-radius:4u;padding:4u 7u}
.bht-nm-card.war .bht-nm-stamp{color:#101213;background:#f4ab98;border-color:#f4ab98}
.bht-nm-body .end p{font-size:16.5u;line-height:1.35;color:#e6dccb}
.bht-nm-q{flex:none;display:flex;align-items:center;gap:18u;background:#c9a46a;border-radius:10u;padding:11u 20u}
.bht-nm-q span{flex:none;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#101213}
.bht-nm-q p{font:700 19u/1.3 'Libre Baskerville',Georgia,serif;color:#101213}
.bht-nm-q p b{color:#101213}

.bht-pw{display:grid;grid-template-columns:680u minmax(0,1fr);gap:28u;align-items:center}
.bht-pw-net{position:relative;width:680u;height:400u}
.bht-pw-net svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.bht-pw-net line{stroke-linecap:round}
.bht-pw-net line.alliance{stroke-width:7}
.bht-pw-net line.alliance.a{stroke:#c98a4b}.bht-pw-net line.alliance.b{stroke:#6fa8d6}.bht-pw-net line.alliance.n{stroke:#8f9ba3}
.bht-pw-net line.understanding{stroke:#9fc6e6;stroke-width:4;stroke-dasharray:14 10}
.bht-pw-net line.guarantee{stroke:#fffdf7;stroke-width:6;stroke-dasharray:0 11}
.bht-pw-net line.protector{stroke:#aeb6b8;stroke-width:2.5;stroke-dasharray:6 6}
.bht-pw-ll{position:absolute;transform:translate(-50%,-50%);white-space:nowrap;font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.04em;color:#f5f0e7;background:#101213;border:1u solid #4a4f50;border-radius:999u;padding:3u 8u}
.bht-pw-node{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;text-align:center;gap:1u;min-width:118u;max-width:170u;background:#1a1d1f;border:3u solid #8f9ba3;border-radius:12u;padding:7u 12u 8u;box-shadow:0 4u 14u rgba(0,0,0,.5)}
.bht-pw-node.a{border-color:#c98a4b}.bht-pw-node.b{border-color:#6fa8d6}
.bht-pw-node b{font:800 18u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-pw-node span{font:700 11.5u/1.25 'Montserrat',Helvetica,sans-serif;color:#d2c6b2}
.bht-pw-node.key{background:#c9a46a;border-color:#fffdf7}
.bht-pw-node.key b,.bht-pw-node.key span{color:#101213}
.bht-pw-side{display:flex;flex-direction:column;gap:16u;min-width:0}
.bht-pw-key{display:flex;flex-direction:column;gap:7u}
.bht-pw-key span{display:flex;align-items:center;gap:10u;font:700 13.5u/1.25 'Montserrat',Helvetica,sans-serif;color:var(--fg)}
.bht-pw-key .bl i{flex:none;display:block;width:16u;height:16u;border-radius:4u;border:3u solid #8f9ba3;background:#1a1d1f}
.bht-pw-key .bl.a i{border-color:#c98a4b}.bht-pw-key .bl.b i{border-color:#6fa8d6}
.bht-pw-key svg{flex:none;width:40u;height:10u;overflow:visible}
.bht-pw-key svg line{stroke-linecap:round}
.bht-pw-key .alliance line{stroke-width:5}
.bht-pw-key .alliance line.a{stroke:#c98a4b}.bht-pw-key .alliance line.b{stroke:#6fa8d6}
.bht-pw-key .understanding line{stroke:#9fc6e6;stroke-width:3;stroke-dasharray:8 6}
.bht-pw-key .guarantee line{stroke:#fffdf7;stroke-width:4;stroke-dasharray:0 7}
.bht-pw-key .protector line{stroke:#aeb6b8;stroke-width:2;stroke-dasharray:4 4}
.bht-pw-fl{background:#1a1d1f;border-left:5u solid #e06a4f;border-radius:10u;padding:13u 16u}
.bht-pw-fl>span{display:block;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#f4ab98;margin-bottom:8u}
.bht-pw-fl ol{margin:0;padding:0 0 0 22u;display:flex;flex-direction:column;gap:7u}
.bht-pw-fl li{font:800 14u/1.3 'Montserrat',Helvetica,sans-serif;color:#f4ab98}
.bht-pw-fl li p{font:400 16.5u/1.35 'Libre Baskerville',Georgia,serif;color:var(--fg)}

.bht-cal{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5u}
.bht-cal-h{font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--acc);padding:0 8u 2u}
.bht-cal-d{position:relative;min-height:0;overflow:hidden;background:#1a1d1f;border-radius:6u;padding:5u 9u 6u;display:flex;flex-direction:column;gap:2u}
.bht-cal-d.out{background:transparent;border:1u dashed #2b2f31}
.bht-cal-d .n{font:700 14u/1.15 'Montserrat',Helvetica,sans-serif;color:#7e8789}
.bht-cal-d .n em{font-style:normal;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--acc);margin-right:5u}
.bht-cal-d p{font:700 14.5u/1.22 'Montserrat',Helvetica,sans-serif;color:#101213}
.bht-cal-d.ev .n{color:#101213}
.bht-cal-d.ev .n em{color:#101213}
.bht-cal-d.spark{background:#e06a4f}
.bht-cal-d.decision{background:#c9a46a}
.bht-cal-d.promise{background:#8fc0e6}
.bht-cal-d.war{background:#7a1c12;box-shadow:inset 0 0 0 2u #f4ab98}
.bht-cal-d.war p,.bht-cal-d.war .n,.bht-cal-d.war .n em{color:#fffdf7}
.bht-cal-d p b{color:inherit}
.bht-cal-key{flex:none;display:flex;align-items:center;flex-wrap:wrap;gap:8u 20u}
.bht-cal-key span{display:flex;align-items:center;gap:8u;font:800 12.5u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--fg)}
.bht-cal-key i{display:block;width:20u;height:14u;border-radius:3u}
.bht-cal-key .spark i{background:#e06a4f}.bht-cal-key .decision i{background:#c9a46a}.bht-cal-key .promise i{background:#8fc0e6}.bht-cal-key .war i{background:#7a1c12;box-shadow:inset 0 0 0 2u #f4ab98}
.bht-cal-key em{margin-left:auto;font:italic 15u/1.3 'Libre Baskerville',Georgia,serif;color:var(--sub)}
.bht-cal-key em b{color:var(--head)}

.bht-tg{display:flex;flex-direction:column;gap:11u}
.bht-tg-row{display:grid;grid-template-columns:650u 46u minmax(0,1fr);align-items:center}
.bht-tg-slip{background:#efe6d2;border-radius:3u;padding:0 0 9u;box-shadow:0 5u 14u rgba(0,0,0,.55);border-left:6u solid #c9b98f}
.bht-tg-slip .top{display:flex;align-items:center;gap:12u;background:#d9ccad;padding:5u 14u;margin-bottom:6u;border-bottom:1u dashed #9b8a66}
.bht-tg-slip .st{flex:none;font:800 12.5u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#6b3e1f}
.bht-tg-slip .rt{flex:1 1 auto;min-width:0;font:800 12.5u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#1f1a14}
.bht-tg-slip .rt i{font-style:normal;color:#6b3e1f;margin:0 3u}
.bht-tg-slip .how{flex:none;font:800 10.5u/1 'Montserrat',Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#6b3e1f;border:1.5u solid #6b3e1f;border-radius:3u;padding:3u 6u}
.bht-tg-slip p{padding:0 16u;font-size:16.5u;line-height:1.38;color:#1f1a14}
.bht-tg-slip p b{color:#6b3e1f}
.bht-tg-row.key .bht-tg-slip{background:#f3dfae;border-left-color:#e06a4f}
.bht-tg-row>.ar{position:relative;display:block;height:3u;margin:0 14u 0 8u;background:#c9a46a}
.bht-tg-row>.ar::after{content:'';position:absolute;right:-12u;top:-7u;border-top:8u solid transparent;border-bottom:8u solid transparent;border-left:13u solid #c9a46a}
.bht-tg-fx{border-left:3u solid #8c5a2b;padding:4u 0 4u 14u;min-width:0}
.bht-tg-fx span{display:block;font:800 11.5u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--acc);margin-bottom:3u}
.bht-tg-fx p{font-size:16.5u;line-height:1.35;color:var(--fg)}
.bht-tg-row.key .bht-tg-fx{border-left-color:#e06a4f}
.bht-tg-src{flex:none;font:600 14u/1.35 'Montserrat',Helvetica,sans-serif;color:var(--soft)}

.bht-fuse-and-powder .bht-grow{justify-content:center;gap:10u}
.bht-pf-lab{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--acc)}
.bht-pf-kegs{display:grid;gap:22u;margin-bottom:18u}
.bht-pf-keg{display:flex;flex-direction:column;gap:7u;min-width:0}
.bht-pf-keg .bar{position:relative;height:118u;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 18u 0 54u;border-radius:28u/59u;background:linear-gradient(90deg,#3d2614,#6e4526 22%,#8c5a2b 50%,#6e4526 78%,#3d2614)}
.bht-pf-keg .bar::before,.bht-pf-keg .bar::after{content:'';position:absolute;left:5u;right:5u;height:7u;background:#26292b;border-radius:3u}
.bht-pf-keg .bar::before{top:18u}.bht-pf-keg .bar::after{bottom:18u}
.bht-pf-keg .bar b{position:relative;z-index:1;font:800 21u/1.15 'Cinzel',Georgia,serif;color:#fffdf7;text-shadow:0 2u 6u rgba(0,0,0,.8)}
.bht-pf-keg .bar em{position:absolute;z-index:1;left:12u;top:calc(50% - 15u);width:30u;height:30u;border-radius:50%;display:flex;align-items:center;justify-content:center;font:900 16u/1 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#101213}
.bht-pf-keg p{font-size:17u;line-height:1.35;color:var(--fg)}
.bht-pf-keg.k1 .bar em,.bht-pf-fuse .ks em.k1{background:#e0a46b}
.bht-pf-keg.k2 .bar em,.bht-pf-fuse .ks em.k2{background:#b4ceac}
.bht-pf-keg.k3 .bar em,.bht-pf-fuse .ks em.k3{background:#8fc0e6}
.bht-pf-keg.k4 .bar em,.bht-pf-fuse .ks em.k4{background:#f4ab98}
.bht-pf-fuse{position:relative;display:grid;gap:10u;align-items:start}
.bht-pf-fuse::before{content:'';position:absolute;left:75u;right:100u;top:10u;height:5u;border-radius:3u;background:repeating-linear-gradient(135deg,#c9a46a 0 6u,#8c5a2b 6u 12u)}
.bht-pf-st{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:4u;min-width:0}
.bht-pf-st .dot{display:block;width:24u;height:24u;border-radius:50%;background:#101213;border:4u solid #c9a46a}
.bht-pf-st.spark .dot{background:#f3c969;border-color:#e06a4f;box-shadow:0 0 0 5u rgba(243,201,105,.25),0 0 18u #f3c969}
.bht-pf-st .dt{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--acc)}
.bht-pf-st p{font-size:16u;line-height:1.3;color:var(--fg)}
.bht-pf-st .ks,.bht-pf-end .ks{display:flex;gap:4u;justify-content:center}
.bht-pf-end .ks{justify-content:flex-start}
.bht-pf-st .ks em,.bht-pf-end .ks em{width:22u;height:22u;border-radius:50%;display:flex;align-items:center;justify-content:center;font:900 12.5u/1 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#101213}
.bht-pf-end{align-self:stretch;display:flex;flex-direction:column;justify-content:center;gap:4u;background:#7a1c12;border-radius:10u;padding:12u 14u;box-shadow:0 0 0 2u #f4ab98,0 0 24u rgba(224,106,79,.45)}
.bht-pf-end>b{font:800 22u/1.15 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-pf-end p{font-size:15u;line-height:1.32;color:#fde3da}
.bht-pf-end p b{font-weight:700;color:#fffdf7}

/* round 20: the first total war */
.bht-no-mans-land .bht-h,.bht-state-levers .bht-h,.bht-evidence-xray .bht-h,.bht-asked-promised .bht-h,.bht-rewired .bht-h{font-size:34u;max-width:none}

.bht-no-mans-land .bht-grow{justify-content:center;gap:14u}
.bht-nml{position:relative;height:300u}
.bht-nml-x{position:absolute;left:0;right:0;bottom:0;height:200u}
.bht-nml-x svg{position:absolute;inset:0;width:100%;height:100%}
.bht-nml-x .earth{fill:#3b2d20;stroke:#6e5135;stroke-width:2}
.bht-nml-x .cr{fill:#2a2018;stroke:#6e5135;stroke-width:2}
.bht-nml-x .wr{fill:none;stroke:#aeb6b8;stroke-width:2}
.bht-nml-x .fl{stroke:#e06a4f;stroke-width:2.5;stroke-dasharray:10 8;opacity:.9}
.bht-nml-x .sb{fill:#8c7a55}
.bht-nml-x .man{fill:none;stroke:#f5f0e7;stroke-width:3;stroke-linecap:round}
.bht-nml-x circle.man{fill:#f5f0e7}
.bht-nml-side{position:absolute;top:0;z-index:1;display:flex;flex-direction:column;gap:6u}
.bht-nml-side>span{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase}
.bht-nml-side.att{left:0;width:300u}
.bht-nml-side.att>span{color:#8fc0e6}
.bht-nml-side.att b{font:700 18u/1.3 'Libre Baskerville',Georgia,serif;color:var(--fg);border-left:4u solid #8fc0e6;padding:2u 0 2u 10u}
.bht-nml-side.def{right:0;width:560u;align-items:flex-end;text-align:right}
.bht-nml-side.def>span{color:#f4ab98}
.bht-nml-side.def .tl{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:7u}
.bht-nml-side.def b{font:800 15u/1.2 'Montserrat',Helvetica,sans-serif;color:#101213;background:#f4ab98;border-radius:999u;padding:6u 13u}
.bht-nml-gap{position:absolute;left:300u;right:300u;bottom:112u;z-index:1;text-align:center;font:italic 700 20u/1.2 'Libre Baskerville',Georgia,serif;color:#e6dccb;letter-spacing:.02em}
.bht-nml-st{flex:none;display:grid;gap:16u}
.bht-nml-st>div{display:flex;align-items:baseline;gap:12u;background:#1a1d1f;border-radius:10u;padding:10u 16u;border-top:4u solid #c9a46a}
.bht-nml-st b{flex:none;font:800 30u/1 'Cinzel',Georgia,serif;color:var(--head)}
.bht-nml-st p{font:600 15u/1.3 'Montserrat',Helvetica,sans-serif;color:var(--fg)}
.bht-nml-res{flex:none;display:flex;align-items:center;gap:18u;background:#7a1c12;border-radius:10u;padding:11u 20u;box-shadow:0 0 0 2u #f4ab98}
.bht-nml-res span{flex:none;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#f4ab98}
.bht-nml-res p{font:700 19u/1.3 'Libre Baskerville',Georgia,serif;color:#fffdf7}
.bht-nml-res p b{color:#fffdf7}

.bht-state-levers .bht-grow{justify-content:center}
.bht-sl{display:flex;flex-direction:column;gap:12u;background:linear-gradient(180deg,#24292b,#16191a);border:2u solid #3a4042;border-radius:16u;padding:14u 18u 18u;box-shadow:inset 0 2u 0 rgba(255,255,255,.05),0 8u 24u rgba(0,0,0,.5)}
.bht-sl-plate{display:flex;align-items:center;gap:14u;justify-content:center}
.bht-sl-plate i{flex:1 1 auto;height:2u;background:#4a4f50}
.bht-sl-plate b{font:800 14u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#101213;background:linear-gradient(180deg,#e2c48c,#b08a4f);border-radius:4u;padding:6u 16u}
.bht-sl-row{display:grid;gap:12u}
.bht-sl-lv{display:flex;flex-direction:column;align-items:center;gap:10u;min-width:0;background:#101213;border-radius:12u;padding:12u 10u 12u;border:2u solid #2b2f31}
.bht-sl-lv.key{border-color:#c9a46a;box-shadow:0 0 18u rgba(201,164,106,.35)}
.bht-sl-lv .nm{display:flex;flex-direction:column;align-items:center;text-align:center;gap:4u;min-height:56u;justify-content:flex-end}
.bht-sl-lv .nm b{font:800 18u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-sl-lv .nm em{font:800 12.5u/1 'Montserrat',Helvetica,sans-serif;font-style:normal;letter-spacing:.1em;color:#101213;background:var(--acc);border-radius:999u;padding:3u 9u}
.bht-sl-lv .slot{position:relative;width:64u;height:132u}
.bht-sl-lv .track{position:absolute;left:26u;top:0;width:12u;height:132u;border-radius:6u;background:#050606;box-shadow:inset 0 2u 4u rgba(0,0,0,.9),0 0 0 2u #3a4042}
.bht-sl-lv .hd{position:absolute;left:8u;width:48u;height:28u;border-radius:8u;background:linear-gradient(180deg,#f0d49c,#b08a4f);box-shadow:0 4u 8u rgba(0,0,0,.6)}
.bht-sl-lv.key .hd{background:linear-gradient(180deg,#f4ab98,#c4553c)}
.bht-sl-lv .slot span{position:absolute;right:-30u;font:800 9.5u/1 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#7e8789}
.bht-sl-lv .slot .off{top:2u}.bht-sl-lv .slot .on{bottom:2u;color:#c9a46a}
.bht-sl-lv .tx{align-self:stretch;display:flex;flex-direction:column;gap:2u;border-top:1u solid #2b2f31;padding-top:8u}
.bht-sl-lv .tx span{font:800 10.5u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--acc)}
.bht-sl-lv .tx p{font-size:15u;line-height:1.3;color:var(--fg);margin-bottom:4u}

.bht-ex{display:grid;grid-template-columns:420u minmax(0,1fr);gap:40u;align-items:center}
.bht-ex-src{position:relative;display:flex;flex-direction:column;gap:8u;background:#efe6d2;border-radius:4u;padding:16u 20u 18u;box-shadow:0 8u 22u rgba(0,0,0,.55);transform:rotate(-1deg)}
.bht-ex-src::after{content:'';position:absolute;right:-40u;top:50%;width:40u;height:3u;background:#c9a46a}
.bht-ex-src .hd{display:flex;justify-content:space-between;gap:10u;border-bottom:1u solid #9b8a66;padding-bottom:6u}
.bht-ex-src .hd span{font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#6b3e1f}
.bht-ex-src .hd em{font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;font-style:normal;letter-spacing:.1em;color:#6b3e1f}
.bht-ex-src>b{font:800 22u/1.2 'Cinzel',Georgia,serif;color:#1f1a14}
.bht-ex-src .by{font:600 14u/1.35 'Montserrat',Helvetica,sans-serif;color:#4a3d2c}
.bht-ex-src .cl{position:relative;background:#f7efdc;border-left:5u solid #e06a4f;padding:10u 12u 10u 14u;margin-top:4u}
.bht-ex-src .cl span{display:block;font:800 11u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#a13d27;margin-bottom:4u}
.bht-ex-src .cl p{font:700 18u/1.35 'Libre Baskerville',Georgia,serif;color:#1f1a14}
.bht-ex-src .cl em{position:absolute;right:8u;top:8u;font:800 9.5u/1 'Montserrat',Helvetica,sans-serif;font-style:normal;letter-spacing:.1em;text-transform:uppercase;color:#6b3e1f;border:1.5u solid #6b3e1f;border-radius:3u;padding:3u 5u}
.bht-ex-ps{position:relative;display:flex;flex-direction:column;gap:10u;border-left:3u solid #c9a46a;padding-left:0}
.bht-ex-ps .lab{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--acc);padding-left:22u}
.bht-ex-p{display:flex;align-items:center}
.bht-ex-p .ln{flex:none;width:22u;height:3u;background:#c9a46a}
.bht-ex-p .bx{flex:1 1 auto;min-width:0;background:#1a1d1f;border-radius:10u;padding:9u 14u 10u;border:1u solid #3a4042}
.bht-ex-p .tp{display:flex;align-items:center;gap:9u;margin-bottom:4u}
.bht-ex-p .tp em{flex:none;width:22u;height:22u;border-radius:50%;display:flex;align-items:center;justify-content:center;font:900 12.5u/1 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#101213;background:#8fc0e6}
.bht-ex-p .tp span{flex:1 1 auto;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#8fc0e6}
.bht-ex-p .tp small{flex:none;font:800 9.5u/1 'Montserrat',Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#aeb6b8;border:1.5u solid #5a6264;border-radius:3u;padding:3u 5u}
.bht-ex-p p{font-size:16.5u;line-height:1.35;color:var(--fg)}
.bht-ex-p p.fr{font:600 13.5u/1.3 'Montserrat',Helvetica,sans-serif;color:#b8c0c2;margin-top:3u}
.bht-ex-p p.fr b{color:#d2c6b2}
.bht-ex-lim{flex:none;display:flex;align-items:center;gap:18u;border:2u dashed #c9a46a;border-radius:10u;padding:10u 18u}
.bht-ex-lim span{flex:none;max-width:220u;font:800 12.5u/1.25 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--acc)}
.bht-ex-lim p{font:400 17u/1.35 'Libre Baskerville',Georgia,serif;color:var(--fg)}

.bht-ap{display:grid;grid-template-columns:200u minmax(0,1.25fr) 210u minmax(0,1fr) 128u;gap:6u 8u;align-items:stretch}
.bht-ap>.h{font:800 12u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--acc);padding:0 10u 3u;border-bottom:2u solid #3a4042}
.bht-ap>div:not(.h){background:#1a1d1f;border-radius:6u;padding:8u 12u;display:flex;flex-direction:column;justify-content:center;min-width:0}
.bht-ap>div.key{background:#24201a;box-shadow:inset 0 0 0 2u #c9a46a}
.bht-ap .pl b{font:800 18u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-ap .pl span{font:700 12u/1.25 'Montserrat',Helvetica,sans-serif;color:#d2c6b2;margin-top:2u}
.bht-ap p{font-size:15.5u;line-height:1.32;color:var(--fg)}
.bht-ap .hw{flex-direction:row !important;flex-wrap:wrap;align-content:center;justify-content:flex-start !important;gap:5u}
.bht-ap .hw i{font:800 11.5u/1 'Montserrat',Helvetica,sans-serif;font-style:normal;letter-spacing:.08em;text-transform:uppercase;color:#101213;border-radius:999u;padding:5u 9u}
.bht-ap .hw i.pay{background:#b4ceac}.bht-ap .hw i.force{background:#e06a4f;color:#fffdf7}.bht-ap .hw i.quota{background:#f4ab98}.bht-ap .hw i.promise{background:#8fc0e6}.bht-ap .hw i.nation{background:#c9a46a}
.bht-ap .af{align-items:center}
.bht-ap .af .stamp{transform:rotate(-8deg);font:800 13u/1 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#c9a46a;border:2.5u solid #c9a46a;border-radius:5u;padding:6u 9u}
.bht-ap-note{flex:none;font:italic 16u/1.35 'Libre Baskerville',Georgia,serif;color:var(--sub)}
.bht-ap-note b{color:var(--head)}

.bht-rewired .bht-grow{justify-content:center}
.bht-rw{display:flex;align-items:center;justify-content:space-between;gap:10u}
.bht-rw>.ar{flex:none;position:relative;width:52u;height:4u;background:#c9a46a}
.bht-rw>.ar::after{content:'';position:absolute;right:-12u;top:-8u;border-top:10u solid transparent;border-bottom:10u solid transparent;border-left:14u solid #c9a46a}
.bht-rw-p{flex:none;display:flex;flex-direction:column;gap:4u}
.bht-rw-p .hd{display:flex;align-items:baseline;gap:10u}
.bht-rw-p .hd span{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--acc)}
.bht-rw-p .hd em{font:700 13u/1.2 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#aeb6b8}
.bht-rw-p .net{position:relative}
.bht-rw-p svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.bht-rw-p.bf svg line{stroke:#7e8789;stroke-width:3}
.bht-rw-p.af svg line{stroke:#c9a46a;stroke-width:3.5}
.bht-rw-p .core{position:absolute;transform:translate(-50%,-50%);z-index:1;font:800 17u/1.1 'Cinzel',Georgia,serif;color:#101213;background:#c9a46a;border:3u solid #fffdf7;border-radius:999u;padding:9u 16u;white-space:nowrap}
.bht-rw-p.bf .core{background:#aeb6b8}
.bht-rw-p .nd{position:absolute;transform:translate(-50%,-50%);z-index:1;display:flex;flex-direction:column;align-items:center;text-align:center;background:#1a1d1f;border:2u solid #4a4f50;border-radius:10u;padding:5u 8u 6u}
.bht-rw-p.af .nd{border-color:#c9a46a}
.bht-rw-p .nd b{font:800 15u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-rw-p .nd span{font:600 11.5u/1.25 'Montserrat',Helvetica,sans-serif;color:#d2c6b2}
.bht-rw-bt{flex:none;display:flex;align-items:center;gap:16u}
.bht-rw-k{flex:1 1 auto;display:flex;align-items:center;flex-wrap:wrap;gap:7u}
.bht-rw-k span{font:800 12.5u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#b4ceac;margin-right:6u}
.bht-rw-k b{font:700 14u/1.2 'Montserrat',Helvetica,sans-serif;color:#101213;background:#b4ceac;border-radius:999u;padding:6u 12u}
.bht-rw-cost{flex:none;display:flex;align-items:center;gap:10u;background:#7a1c12;border-radius:10u;padding:8u 16u;box-shadow:0 0 0 2u #f4ab98;transform:rotate(-2deg)}
.bht-rw-cost b{font:800 26u/1 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-rw-cost span{max-width:200u;font:700 12.5u/1.25 'Montserrat',Helvetica,sans-serif;color:#fde3da}
/* round 21: the note-taker's set */
.bht-boil-down .bht-h,.bht-notebook-page .bht-h,.bht-growing-chart .bht-h,.bht-sketch-steps .bht-h,.bht-margin-codes .bht-h{font-size:34u;max-width:none}
.bht mark{background:#ffe066;color:#17130a;border-radius:3u;padding:0 4u;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.bht mark b{color:inherit}
.bht i.bk{display:inline-block;width:96u;height:0;border-bottom:3u solid currentColor;margin:0 3u;vertical-align:baseline}
.bht-nh{display:flex;align-items:flex-start;justify-content:space-between;gap:28u}
.bht-nh .hd{display:flex;flex-direction:column;gap:10u;min-width:0}
.bht-pen{flex:none;display:flex;align-items:center;gap:9u;border:1.5u solid #6d6440;border-radius:999u;padding:7u 15u 7u 12u;background:#1b1a13}
.bht-pen svg{width:19u;height:19u;fill:none;stroke:#ffe066;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
.bht-pen span{font:700 14u/1.2 'Montserrat',Helvetica,sans-serif;color:#f5f0e7;white-space:nowrap}

.bht-bd{display:grid;grid-template-columns:minmax(0,1fr) 236u;gap:30u;align-items:stretch}
.bht-bd.solo{grid-template-columns:minmax(0,1fr)}
.bht-bd-rows{display:flex;flex-direction:column;gap:14u}
.bht-bd-row{position:relative;display:flex;flex-direction:column;gap:8u;background:#1a1d1f;border-left:6u solid #59605f;border-radius:0 10u 10u 0;padding:15u 24u 17u}
.bht-bd-row.short{width:86%;border-left-color:#c9a46a;background:#211d16}
.bht-bd-row.core{width:72%;border-left-color:#ffe066;background:#26230f}
.bht-bd-row .lab{display:flex;align-items:center;gap:10u;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#d2c6b2}
.bht-bd-row .lab em{font-style:normal;width:24u;height:24u;border-radius:50%;display:grid;place-items:center;background:#f5f0e7;color:#101213;font-size:13u;letter-spacing:0}
.bht-bd-row.full p{font-size:22u;line-height:1.5;color:#e6dccb}
.bht-bd-row.short p{font:700 25u/1.4 'Libre Baskerville',Georgia,serif;color:#fffdf7}
.bht-bd-row.core p{font:800 34u/1.25 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-bd-keys{display:flex;flex-direction:column;justify-content:center;gap:11u;border:1.5u dashed #59605f;border-radius:10u;padding:16u 18u}
.bht-bd-keys>span{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--acc)}
.bht-bd-keys>div{display:grid;grid-template-columns:54u minmax(0,1fr);gap:10u;align-items:center}
.bht-bd-keys b{font:800 23u/1.1 'Montserrat',Helvetica,sans-serif;color:#ffe066}
.bht-bd-keys p{font-size:17.5u;line-height:1.3;color:var(--fg)}
.bht-bd-rows.steps .st:not(.on) .ink{visibility:hidden}

.bht-np{display:grid;grid-template-columns:minmax(0,1fr);gap:24u;align-items:stretch}
.bht-np.pic{grid-template-columns:minmax(0,1fr) 330u}
.bht-np-page{position:relative;background:#fbf7ec;color:#1f1a14;border-radius:8u;padding:12u 26u 14u 0;box-shadow:0 10u 30u rgba(0,0,0,.5);--head:#1f1a14;--fg:#1f1a14}
.bht-np-page:before{content:'';position:absolute;left:246u;top:0;bottom:0;width:2u;background:#cf5a4a}
.bht-np-rows{display:flex;flex-direction:column}
.bht-np-row{display:grid;grid-template-columns:246u minmax(0,1fr);border-bottom:1.5u solid #b9cbd8;min-height:80u}
.bht-np-row .cue{padding:12u 18u 11u 26u;font:700 18.5u/1.32 'Montserrat',Helvetica,sans-serif;color:#8c2f22;display:flex;align-items:center}
.bht-np-row .ink{padding:11u 0 11u 24u;display:flex;flex-direction:column;justify-content:center;gap:5u}
.bht-np-row .ink p{font:400 20u/1.42 'Libre Baskerville',Georgia,serif;color:#1f1a14}
.bht-np-row .ink p b{color:#1f1a14}
.bht-np-sum{position:relative;margin:13u 0 0 26u;padding:12u 20u 13u;background:#efe6d2;border-radius:6u}
.bht-np-sum span{font:800 12.5u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.13em;text-transform:uppercase;color:#6b3e1f}
.bht-np-sum p{margin-top:5u;font:700 20u/1.5 'Libre Baskerville',Georgia,serif;color:#1f1a14}
.bht-np-pic{display:flex;flex-direction:column;gap:10u;min-height:0}
.bht-np-pic .bht-frame{flex:1 1 auto;position:relative;min-height:260u;border-radius:8u;overflow:hidden}
.bht-np-pic p{font-size:15.5u;line-height:1.38;color:#d8ccb8}
.bht-np-rows.steps .st:not(.on) .ink{visibility:hidden}

.bht-gc{display:flex;flex-direction:column;gap:6u}
.bht-gc-row{display:grid;grid-template-columns:172u repeat(var(--cols),minmax(0,1fr));gap:6u}
.bht-gc-row.hd div{font:800 13u/1.25 'Montserrat',Helvetica,sans-serif;letter-spacing:.09em;text-transform:uppercase;color:var(--acc);padding:2u 12u 4u}
.bht-gc-row .c{display:flex;align-items:center;min-width:0;background:#1a1d1f;border-radius:6u;padding:9u 12u;min-height:56u}
.bht-gc-row .c p{font-size:16u;line-height:1.36;color:var(--fg)}
.bht-gc-row .c.nm{flex-direction:column;align-items:flex-start;justify-content:center;gap:2u;border-left:5u solid #c9a46a}
.bht-gc-row .c.nm b{font:800 19u/1.15 'Cinzel',Georgia,serif;color:var(--head)}
.bht-gc-row .c.nm span{font:600 12.5u/1.3 'Montserrat',Helvetica,sans-serif;color:#d2c6b2}
.bht-gc-row.now .c{background:#26230f;padding:13u 14u;min-height:84u;box-shadow:inset 0 0 0 1.5u #857839}
.bht-gc-row.now .c p{font-size:18.5u;line-height:1.4;color:#fffdf7}
.bht-gc-row.now .c.nm{border-left-color:#ffe066;padding-left:12u;padding-right:6u}
.bht-gc-row.next .c{background:transparent;box-shadow:inset 0 0 0 1.5u #3a4042}
.bht-gc-row.next .c.nm{border-left-color:#59605f}
.bht-gc-row.next .c.nm b,.bht-gc-row.next .c.nm span{color:#b4bbbd}
.bht-gc i.dot{display:block;width:100%;height:0;border-bottom:3u dotted #6b7375}
.bht-gc-band{display:grid;grid-template-columns:auto minmax(0,1fr);gap:20u;align-items:center;background:#5c1a12;border-radius:6u;padding:10u 16u;min-height:46u}
.bht-gc-band b{font:800 18u/1.2 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-gc-band p{font-size:16.5u;line-height:1.36;color:#fde3da}
.bht-gc-band.next{background:transparent;box-shadow:inset 0 0 0 1.5u #7a4a42}
.bht-gc-band.next b{color:#e8b9ae}

.bht-sk{display:grid;gap:16u;align-items:stretch}
.bht-sk-f{display:flex;flex-direction:column;gap:9u;min-width:0}
.bht-sk-f .nt{display:flex;align-items:center;gap:10u}
.bht-sk-f .nt em{font:900 15u/1 'Montserrat',Helvetica,sans-serif;font-style:normal;flex:none;width:28u;height:28u;border-radius:50%;display:grid;place-items:center;background:#ffe066;color:#17130a}
.bht-sk-f .nt b{font:800 18.5u/1.2 'Cinzel',Georgia,serif;color:var(--head)}
.bht-sk-f .draw{background:#fbf7ec;border-radius:8u;padding:6u}
.bht-sk-f .draw .ink{position:relative;width:100%;aspect-ratio:260/200}
.bht-sk-f .draw svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.bht-sk line{stroke:#6a6458;stroke-width:3.5;stroke-linecap:round}
.bht-sk line.new{stroke:#17130a;stroke-width:5}
.bht-sk line.loose{stroke-dasharray:9 8}
.bht-sk line.backs{stroke-width:2.2}
.bht-sk line.backs.new{stroke-width:3}
.bht-sk line.plan,.bht-sk line.plan.new{stroke:#b3261a;stroke-width:4.5}
.bht-sk polygon.plan{fill:#b3261a}
.bht-sk .nd{position:absolute;transform:translate(-50%,-50%);min-width:44u;text-align:center;font:800 14.5u/1 'Montserrat',Helvetica,sans-serif;color:#1f1a14;background:#fbf7ec;border:2.5u solid #6a6458;border-radius:999u;padding:7u 8u}
.bht-sk .nd.new{background:#ffe066;border-color:#17130a}
.bht-sk-f>p{font-size:17u;line-height:1.4;color:var(--fg)}
.bht-sk-key{margin-top:14u;display:flex;flex-direction:column;gap:7u;border-top:1u solid var(--rulec);padding-top:11u}
.bht-sk-key>div{display:flex;flex-wrap:wrap;gap:5u 22u}
.bht-sk-key span{display:inline-flex;align-items:center;gap:7u;font:600 13.5u/1.3 'Montserrat',Helvetica,sans-serif;color:#e6dccb}
.bht-sk-key b{color:#ffe066;font-weight:800}
.bht-sk-key svg{width:44u;height:12u;flex:none}
.bht-sk-key line{stroke:#f5f0e7;stroke-width:4;stroke-linecap:round}
.bht-sk-key line.loose{stroke-dasharray:7 7}
.bht-sk-key line.backs{stroke-width:2}
.bht-sk-key line.plan{stroke:#f08a75}
.bht-sk-key polygon.plan{fill:#f08a75}
.bht-sk.steps .st:not(.on) .ink{visibility:hidden}

.bht-mg-key{display:flex;flex-wrap:wrap;gap:8u 14u}
.bht-mg-key .k{display:flex;align-items:center;gap:9u;background:#1a1d1f;border-radius:999u;padding:5u 16u 5u 5u}
.bht-mg-key .k span{font:700 15u/1.2 'Montserrat',Helvetica,sans-serif;color:#f5f0e7}
.bht-mg-key em,.bht-mg-row em{font:900 16u/1 'Montserrat',Helvetica,sans-serif;font-style:normal;width:30u;height:30u;border-radius:50%;display:inline-grid;place-items:center;color:#101213;background:#c9a46a}
.bht-mg-key .c1 em,.bht-mg-row em.c1{background:#f0b45c}
.bht-mg-key .c2 em,.bht-mg-row em.c2{background:#9bd0a4}
.bht-mg-key .c3 em,.bht-mg-row em.c3{background:#93c4ea}
.bht-mg-key .c4 em,.bht-mg-row em.c4{background:#f29c86}
.bht-mg-key .c5 em,.bht-mg-row em.c5{background:#d3b6ea}
.bht-mg{display:flex;flex-direction:column;gap:6u}
.bht-mg-row{display:grid;grid-template-columns:84u 104u minmax(0,1.25fr) minmax(0,1fr);gap:16u;align-items:center;background:#1a1d1f;border-radius:8u;padding:6u 18u 6u 7u;min-height:56u}
/* Seven or eight rows: tighter, or the first row runs into the key above it. */
.bht-mg.many{gap:5u}
.bht-mg.many .bht-mg-row{min-height:50u;padding-top:4u;padding-bottom:4u}
.bht-mg-row .box{align-self:stretch;min-height:40u;border:2.5u solid #ffe066;border-radius:6u;display:grid;place-items:center;background:#101213}
.bht-mg-row .box .ans{display:flex;gap:5u}
.bht-mg-row .dt{font:800 15u/1.2 'Montserrat',Helvetica,sans-serif;color:var(--acc)}
.bht-mg-row p{font-size:19u;line-height:1.34;color:var(--fg)}
.bht-mg-row p.why{font-size:16u;color:#d8ccb8;font-style:italic}
.bht-mg-row p.why b{font-style:normal}
.bht-mg.steps .st:not(.on) .ans{visibility:hidden}
/* round 26: who holds the keys */
.bht-key-tag .bht-h,.bht-line-days .bht-h,.bht-share-bars .bht-h,.bht-both-ways .bht-h,.bht-argument-test .bht-h,.bht-key-ring .bht-h{font-size:34u;max-width:none}
.bht-kx{display:grid;grid-template-columns:372u minmax(0,1fr);gap:44u;align-items:center}
.bht-kx-t{position:relative;background:#f3ead8;border-radius:14u 14u 8u 8u;padding:56u 26u 22u;text-align:center;box-shadow:0 14u 34u rgba(0,0,0,.5);transform:rotate(-1.8deg)}
.bht-kx.pic{grid-template-columns:500u minmax(0,1fr);gap:40u}
.bht-kx.pic{margin-top:10u}
.bht-kx.pic .bht-kx-t{padding:48u 16u 14u;transform:rotate(-1.2deg)}
.bht-kx-img{height:280u;border-radius:4u}
.bht-kx-t .bht-kx-img .bht-ai{margin:0;font-size:16u;padding:5u 10u;background:rgba(16,18,19,.85);color:#f5f0e7}
.bht-kx-t .ho{position:absolute;left:50%;top:16u;width:24u;height:24u;margin-left:-12u;border-radius:50%;background:#101213;border:4u solid #8c5a2b}
.bht-kx-t svg{display:block;width:100%;height:auto}
.bht-kx-t .k{fill:#6b4d1f}
.bht-kx-t .w{fill:#8a5a2c;stroke:#4d3115;stroke-width:3}
.bht-kx-t .p{fill:none;stroke:#4d3115;stroke-width:9;stroke-linecap:round}
.bht-kx-t .h{fill:#f3ead8}
.bht-slide .bht-kx-t b{display:block;margin-top:14u;font:800 23u/1.2 'Cinzel',Georgia,serif;color:#1f1a14}
.bht-kx-t span{display:block;margin-top:6u;font:700 18u/1.3 'Montserrat',Helvetica,sans-serif;color:#3a2f22}
.bht-kx-t em{display:block;margin-top:3u;font:800 18u/1.3 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#6b3d12}
.bht-kx-s blockquote{border-left:6u solid #c9a46a;padding:2u 0 2u 22u;margin:0 0 20u;font:700 25u/1.42 'Libre Baskerville',Georgia,serif;color:#fffdf7}
.bht-kx-s blockquote b{color:#e6c78f}
.bht-kx-s cite{display:block;margin-top:8u;font:700 16u/1.3 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#c9a46a}
.bht-kx-s ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:11u}
.bht-kx-s li{font-size:22u;line-height:1.4;color:#f0e7d8;padding-left:28u;position:relative}
.bht-kx-s li:before{content:'';position:absolute;left:2u;top:10u;width:11u;height:11u;border-radius:50%;background:#c9a46a}
.bht-kx-o{margin-top:26u;display:grid;grid-template-columns:auto minmax(0,1fr);gap:24u;align-items:center;border:2.5u dashed #c9a46a;border-radius:8u;padding:13u 22u}
.bht-kx-o span{font:800 17u/1.25 'Montserrat',Helvetica,sans-serif;color:#e6c78f}
.bht-kx-o p{font-size:21u;line-height:1.38;color:#fffdf7}
.bht-ldy{display:grid;gap:0 14u}
.bht-ldy .br{grid-row:1;border:4u solid #f29c86;border-bottom:0;height:34u;margin-bottom:12u;position:relative;text-align:center}
.bht-slide .bht-ldy .br b{position:relative;top:-15u;display:inline-block;background:#101213;padding:0 14u;font:800 19u/1.3 'Montserrat',Helvetica,sans-serif;color:#f6b9a8}
.bht-ldy .dy{grid-row:2}
.bht-ldy .pg{background:#f3ead8;border-radius:7u;overflow:hidden;text-align:center;box-shadow:0 8u 22u rgba(0,0,0,.45)}
.bht-ldy .pg span{display:block;background:#8d2412;color:#fff;font:800 16u/1.2 'Montserrat',Helvetica,sans-serif;padding:7u 4u}
.bht-slide .bht-ldy .pg b{display:block;font:800 66u/1 'Cinzel',Georgia,serif;padding:17u 0 15u;color:#1f1a14}
.bht-ldy .gp .pg{background:repeating-linear-gradient(135deg,#f3ead8 0 12u,#dcc9b2 12u 20u)}
.bht-ldy .ky .pg{outline:5u solid #c9a46a;outline-offset:4u}
.bht-ldy p{margin-top:16u;font-size:19u;line-height:1.38;color:#f0e7d8;text-align:center}
.bht-ldy-n{display:flex;gap:30u;margin-top:28u}
.bht-ldy-n p{flex:1;border-left:5u solid #c9a46a;padding-left:16u;font-size:19.5u;line-height:1.42;color:#f0e7d8}
.bht-shb{display:flex;flex-direction:column;gap:22u}
.bht-shb .rw{display:grid;grid-template-columns:206u minmax(0,1fr);gap:24u;align-items:start}
.bht-slide .bht-shb .lb b{display:block;font:800 21u/1.2 'Montserrat',Helvetica,sans-serif;color:#fffdf7}
.bht-shb .lb{padding-top:8u}
.bht-shb .lb span{display:block;margin-top:4u;font:700 16.5u/1.3 'Montserrat',Helvetica,sans-serif;color:#c9a46a}
.bht-shb .ba{display:flex;height:74u;border:2u solid #f3ead8;border-radius:5u;overflow:hidden}
.bht-shb .ba>div{min-width:0;display:flex;flex-direction:column;justify-content:center;padding:0 14u;border-right:3u solid #f3ead8}
.bht-shb .ba>div:last-child{border-right:0}
.bht-shb .ba .a{background:#24506b}.bht-shb .ba .b{background:#3c5a35}
.bht-shb .ba .c{background:repeating-linear-gradient(135deg,#5b4a2c 0 9u,#6d5a38 9u 18u)}
.bht-slide .bht-shb .ba b{font:800 19u/1.2 'Montserrat',Helvetica,sans-serif;color:#fff}
.bht-shb .ba span{font:700 16.5u/1.25 'Montserrat',Helvetica,sans-serif;color:#f3ead8}
.bht-shb .rw p{margin-top:8u;font-size:18.5u;line-height:1.4;color:#f0e7d8}
.bht-bwy{display:grid;grid-template-columns:210u minmax(0,1fr) 210u;gap:20u;align-items:stretch}
.bht-bwy .sd{background:#f3ead8;border-radius:8u;display:flex;flex-direction:column;justify-content:center;text-align:center;padding:16u 14u}
.bht-slide .bht-bwy .sd b{font:800 29u/1.15 'Cinzel',Georgia,serif;color:#1f1a14}
.bht-bwy .sd span{margin-top:8u;font-size:17u;line-height:1.35;color:#3a2f22}
.bht-bwy .md{position:relative;display:flex;flex-direction:column;gap:13u;padding-bottom:4u}
.bht-bwy .md:before{content:'';position:absolute;left:50%;top:30u;bottom:0;border-left:4u dashed #f29c86}
.bht-bwy .md em{align-self:center;position:relative;font:800 17u/1.3 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#f6b9a8;background:#101213;padding:2u 12u}
.bht-bwy .ar{position:relative;padding:14u 62u 15u 24u;color:#fff}
.bht-bwy .ar.r{background:#3c5a35;clip-path:polygon(0 0,calc(100% - 44u) 0,100% 50%,calc(100% - 44u) 100%,0 100%)}
.bht-bwy .ar.l{background:#7a4a1c;padding:14u 24u 15u 62u;clip-path:polygon(44u 0,100% 0,100% 100%,44u 100%,0 50%)}
.bht-slide .bht-bwy .ar b{display:block;font:800 22u/1.2 'Montserrat',Helvetica,sans-serif;color:#fff}
.bht-bwy .ar span{display:block;margin-top:3u;font-size:18.5u;line-height:1.36;color:#fff}
.bht-slide .bht-bwy .ar span b{display:inline;font:inherit;font-weight:700}
.bht-bwy-c{display:flex;gap:26u;margin-top:24u}
.bht-bwy-c>div{flex:1;border-top:4u solid #c9a46a;padding-top:11u}
.bht-slide .bht-bwy-c>div>b{display:block;font:800 31u/1.15 'Cinzel',Georgia,serif;color:#e6c78f}
.bht-bwy-c p{margin-top:5u;font-size:18.5u;line-height:1.4;color:#f0e7d8}
.bht-atx-q{background:#f3ead8;border-radius:7u;padding:18u 26u 17u}
.bht-atx-q p{font:700 25u/1.42 'Libre Baskerville',Georgia,serif;color:#1f1a14}
.bht-atx-q p b{color:#6b3d12}
.bht-atx-q cite{display:block;margin-top:8u;font:700 16.5u/1.3 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#5b4326}
.bht-atx{display:grid;gap:18u;margin-top:24u}
.bht-atx .cd{background:#1b2024;border-radius:8u;padding:0 20u 18u;border-top:7u solid #c9a46a}
.bht-atx .cd.supports{border-color:#8fb585}.bht-atx .cd.refutes{border-color:#f29c86}
.bht-atx .st{display:inline-flex;align-items:center;gap:9u;margin:15u 0 12u;padding:6u 15u 7u;border-radius:4u;font:800 19u/1 'Montserrat',Helvetica,sans-serif;background:#e6c78f;color:#2b1f0c;transform:rotate(-1.5deg)}
.bht-atx .supports .st{background:#b9d6b0;color:#14260f}.bht-atx .refutes .st{background:#f6b9a8;color:#3d0d04}
.bht-atx .st i{font-style:normal;font-size:22u}
.bht-slide .bht-atx .cd>b{display:block;font:800 21u/1.2 'Montserrat',Helvetica,sans-serif;color:#fffdf7}
.bht-atx .cd p{margin-top:7u;font-size:19u;line-height:1.42;color:#f0e7d8}
.bht-atx .cd .bc{border-top:1.5u solid #4a4335;margin-top:12u;padding-top:10u;color:#fffdf7}
.bht-atx .cd .bc span{font:800 15.5u/1 'Montserrat',Helvetica,sans-serif;letter-spacing:.06em;color:#c9a46a}
.bht-krg{display:flex;flex-direction:column}
.bht-krg .hd,.bht-krg .ln{display:grid;gap:0 16u}
.bht-krg .hd{position:relative;padding-top:30u}
.bht-krg .hd .rg{grid-column:1}
.bht-krg .hd:before{content:'';position:absolute;left:150u;right:20u;top:6u;height:40u;border:6u solid #c9a46a;border-bottom:0;border-radius:26u 26u 0 0}
.bht-krg .ky{position:relative;text-align:center;padding:4u 4u 12u}
.bht-krg .ky svg{display:block;width:118u;height:auto;margin:0 auto 8u}
.bht-krg .ky .k{fill:#e6c78f}
.bht-slide .bht-krg .ky b{display:block;font:800 21u/1.18 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-krg .ky em{display:block;margin-top:3u;font:700 15.5u/1.3 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#c9a46a}
.bht-krg .ln{padding:10u 0 11u 12u;border-top:2u solid #4a4335;align-items:center}
.bht-krg .ln>span{font:800 17u/1.25 'Montserrat',Helvetica,sans-serif;color:#e6c78f}
.bht-krg .ln p{font-size:18u;line-height:1.36;color:#f0e7d8}
.bht-krg .kp{background:#22331f;border-top:3u solid #8fb585;border-radius:0 0 7u 7u}
.bht-krg .kp>span{color:#cfe4c8}
/* round 26: a day torn from the calendar */
.bht-calendar-leaves .bht-h,.bht-no-good-choice .bht-h,.bht-conflict-grew .bht-h,.bht-per-hundred .bht-h,.bht-two-rooms .bht-h{font-size:34u;max-width:none}
.bht-cl.open{display:grid;gap:44u;align-items:start}
.bht-cl-leaf{background:#fbf8f0;border-radius:5u 5u 3u 3u;box-shadow:0 12u 28u rgba(0,0,0,.5);overflow:hidden;text-align:center;border-bottom:5u dashed #cfc4ae}
.bht-cl-leaf .tp{position:relative;background:#4d6b45;padding:12u 8u 9u;display:flex;justify-content:center}
.bht-cl-leaf.b .tp{background:#8d2412}.bht-cl-leaf.c .tp{background:#3f4a63}
.bht-cl-leaf .tp i{position:absolute;top:-7u;left:24%;width:9u;height:18u;border-radius:5u;background:#101213}
.bht-cl-leaf .tp i+i{left:auto;right:24%}
.bht-cl-leaf .tp span{font:800 19u/1.1 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#fff}
.bht-cl-leaf .dy{display:flex;align-items:center;justify-content:center;gap:20u;padding:12u 10u 6u}
.bht-cl-leaf .dy b{font:800 92u/1 'Cinzel',Georgia,serif;color:#1f1a14}
.bht-cl-leaf .dy em{font:800 42u/1 'Cinzel',Georgia,serif;font-style:normal;color:#6b3e1f}
.bht-cl-leaf small{display:block;padding-bottom:10u;font:700 16u/1.2 'Montserrat',Helvetica,sans-serif;color:#3a2f22}
.bht-cl-c .wr{display:block;margin-top:20u;font:800 16.5u/1.3 'Montserrat',Helvetica,sans-serif;letter-spacing:.06em;color:#e6c78f}
.bht-cl-c p{margin-top:8u;font-size:22u;line-height:1.42;color:#f0e7d8}
.bht-cl-w{display:inline-block;margin-top:14u;border-radius:4u;padding:5u 13u 6u;font:800 20u/1.2 'Cinzel',Georgia,serif;letter-spacing:.06em;color:#fff;background:#4d6b45}
.bht-cl-w.b{background:#8d2412}.bht-cl-w.c{background:#3f4a63}
.bht-cl.rows{display:flex;flex-direction:column;gap:12u}
.bht-cl.rows.full{gap:8u}
.bht-cl-r{display:grid;gap:16u;align-items:stretch}
.bht-cl-r .hd{display:grid;grid-template-columns:150u minmax(0,1fr);gap:14u;align-items:center}
.bht-cl-r .hd .bht-cl-leaf .tp{padding:7u 4u 5u}.bht-cl-r .hd .bht-cl-leaf .tp i{top:-9u;width:6u}
.bht-cl-r .hd .bht-cl-leaf .tp span{font-size:12u}
.bht-cl-r .hd .bht-cl-leaf .dy{gap:9u;padding:7u 4u 8u}
.bht-cl-r .hd .bht-cl-leaf .dy b{font-size:40u}.bht-cl-r .hd .bht-cl-leaf .dy em{font-size:25u}
.bht-cl-r .hd .bht-cl-w{margin-top:0;font-size:18u}
.bht-cl-r .hd span{display:block;margin-top:5u;font:700 15u/1.3 'Montserrat',Helvetica,sans-serif;color:#e6dccb}
.bht-cl-r .lb{display:flex;align-items:center;font:800 16u/1.28 'Montserrat',Helvetica,sans-serif;color:#e6c78f}
.bht-cl-r .cv{background:#1d2b1b;border-left:5u solid #7fa36f;border-radius:4u;padding:11u 15u;display:flex;align-items:center}
.bht-cl-r .cv.b{background:#2e1a16;border-left-color:#d8705a}.bht-cl-r .cv.c{background:#1c2230;border-left-color:#8fa3cc}
.bht-cl-r .cv p{font-size:20u;line-height:1.38;color:#f5eee1}
.bht-cl.full .cv{padding:7u 12u}.bht-cl.full .cv p{font-size:17u;line-height:1.32}
.bht-cl-r .cv.q{min-height:84u;justify-content:center;border:2.5u dashed #7fa36f;background:none;font:800 36u/1 'Cinzel',Georgia,serif;color:#e6c78f}
.bht-cl-r .cv.q.b{border-color:#d8705a}.bht-cl-r .cv.q.c{border-color:#8fa3cc}
.bht-cl-s{display:grid;grid-template-columns:150u repeat(3,minmax(0,1fr));gap:16u;margin-top:12u;border-top:3u dashed #c9a46a;padding-top:10u}
.bht-cl-s>b{align-self:center;font:800 16u/1.28 'Montserrat',Helvetica,sans-serif;color:#e6c78f}
.bht-cl-s div b{font:800 16.5u/1.2 'Montserrat',Helvetica,sans-serif;color:#fffdf7}
.bht-cl-s div p{margin-top:2u;font-size:16.5u;line-height:1.32;color:#f0e7d8}

.bht-ng{display:grid;grid-template-columns:440u minmax(0,1fr);gap:34u;align-items:stretch}
.bht-ng-l{display:flex;flex-direction:column;gap:10u}
.bht-ng-img{position:relative;overflow:hidden;border-radius:6u;min-height:330u;flex:1 1 auto}
.bht-ng-l .cap{font-size:17u;line-height:1.4;color:#e0d5c3}
.bht-ng-r{display:flex;flex-direction:column;gap:14u;justify-content:center}
.bht-ng-r .act{background:#f3ead8;border-radius:6u;padding:14u 20u}
.bht-ng-r span{font:800 14u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#c9a46a}
.bht-ng-r .act span{color:#6b3e1f}
.bht-ng-r .act p{margin-top:4u;font-size:23u;line-height:1.38;color:#1f1a14}
.bht-ng-r .act p b,.bht-ng-r .act p strong{color:#7a2d12}
.bht-ng-r .who{text-align:center;font:800 21u/1.3 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-ng-a{display:grid;grid-template-columns:200u 38u minmax(0,1fr);gap:12u;align-items:center}
.bht-ng-a .do{border:2.5u solid #c9a46a;border-radius:6u;padding:12u 15u}
.bht-ng-a .do b{display:block;margin-top:3u;font:800 22u/1.2 'Montserrat',Helvetica,sans-serif;color:#fffdf7}
.bht-ng-a .ar{justify-self:center;border:15u solid transparent;border-left:22u solid #d8705a;border-right:0}
.bht-ng-a .co{background:#2e1a16;border-left:5u solid #d8705a;border-radius:4u;padding:12u 17u}
.bht-ng-a .co span{color:#f0a795}
.bht-ng-a .co p{margin-top:3u;font-size:21u;line-height:1.38;color:#f5eee1}

.bht-cg{display:flex;flex-direction:column}
.bht-cg .rw{display:grid;grid-template-columns:170u minmax(0,.9fr) minmax(0,1fr) minmax(0,1.3fr);gap:0 22u;align-items:center;padding:15u 0;border-top:1.5u solid #4a4335}
.bht-cg .rw.hd{border-top:0;padding:0 0 10u;font:800 15u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#c9a46a}
.bht-cg .nm b{display:block;font:800 25u/1.15 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-cg .nm span{display:block;margin-top:3u;font:700 15.5u/1.3 'Montserrat',Helvetica,sans-serif;color:#e6c78f}
.bht-cg .rw>div[class^=c]{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12u;align-items:center}
.bht-cg svg{display:block;width:64u;height:64u}
.bht-cg .c1 svg{width:44u}.bht-cg .c3 svg{width:92u;height:92u}
.bht-cg circle{fill:#d8705a}
.bht-cg p{font-size:19.5u;line-height:1.38;color:#f5eee1}

.bht-ph2{display:grid;grid-template-columns:1fr 1fr;gap:48u}
.bht-ph2.one{grid-template-columns:minmax(0,760u);justify-content:center}
.bht-ph2-p{display:grid;grid-template-columns:270u minmax(0,1fr);gap:24u;align-items:center}
.bht-ph2-p svg{display:block;width:100%;height:auto}
.bht-ph2-p .on{fill:#d8705a}.bht-ph2-p .of{fill:none;stroke:#8d8474;stroke-width:1.6}
.bht-ph2-p b{display:block;font:800 84u/1 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-ph2-p span{font:800 16u/1.3 'Montserrat',Helvetica,sans-serif;color:#e6c78f}
.bht-ph2-p p{margin-top:12u;font-size:21u;line-height:1.4;color:#f5eee1}
.bht-ph2-p p b{display:inline;font:inherit;font-weight:700}
.bht-ph2-p small{display:block;margin-top:10u;font-size:16.5u;line-height:1.4;color:#d8ccb8}
.bht-slide .bht-ph2-s{margin-top:26u;font-size:17u;line-height:1.42;color:#d8ccb8}

.bht-rm2{display:flex;flex-direction:column;gap:14u}
.bht-rm2-s{display:flex;align-items:baseline;gap:18u}
.bht-rm2-s b{font:800 25u/1.2 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-rm2-s span{font-size:18u;color:#e0d5c3}
.bht-rm2-s em{margin-left:auto;font:800 17u/1.2 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#e6c78f}
.bht-rm2-g{display:grid;grid-template-columns:1fr 1fr;gap:26u}
.bht-rm2-r{background:#1b2024;border-radius:8u;border-top:7u solid #c9a46a;padding:15u 22u 17u;display:flex;flex-direction:column;gap:11u}
.bht-rm2-r.b{border-top-color:#8fa3cc}
.bht-rm2-r .hd{display:flex;align-items:baseline;justify-content:space-between;gap:12u}
.bht-rm2-r .hd b{font:800 20u/1.25 'Montserrat',Helvetica,sans-serif;color:#fffdf7;order:-1}
.bht-rm2-r .hd span{font:800 16u/1.2 'Montserrat',Helvetica,sans-serif;color:#e6c78f;white-space:nowrap}
.bht-rm2-r .au span{font:800 13.5u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#c9a46a}
.bht-rm2-r .au p{margin-top:2u;font-size:18.5u;line-height:1.36;color:#e6dccb}
.bht-rm2-r q{quotes:none;font:700 23u/1.42 'Libre Baskerville',Georgia,serif;color:#fffdf7}
.bht-rm2-r .im{position:relative;height:150u;background:#fff;border-radius:3u;overflow:hidden}
.bht-rm2-r small{font-size:15.5u;line-height:1.38;color:#d8ccb8}
.bht-rm2 .ask{font-size:21u;line-height:1.4;color:#f5eee1;border-left:5u solid #c9a46a;padding-left:16u}

/* round 25: a question put to a people */
.bht-ballot .bht-h,.bht-asking-ladder .bht-h,.bht-eight-answers .bht-h,.bht-fit-test .bht-h,.bht-whose-border .bht-h,.bht-two-roads .bht-h{font-size:34u;max-width:none}
.bht-bv{display:grid;grid-template-columns:380u minmax(0,1fr);gap:38u;align-items:center}
.bht-bv-q{border-left:6u solid #c9a46a;padding:6u 0 6u 24u}
.bht-bv-q span{font:800 16u/1.3 'Montserrat',Helvetica,sans-serif;letter-spacing:.06em;color:#c9a46a}
.bht-bv-q q{display:block;quotes:none;margin-top:14u;font:700 27u/1.42 'Libre Baskerville',Georgia,serif;color:#fffdf7}
.bht-bv-q p{margin-top:16u;font-size:19u;line-height:1.42;color:#e6dccb}
.bht-bv-s{display:grid;grid-template-columns:1fr 1fr;gap:30u;align-items:start}
.bht-bv-c .pp{background:#fbf8f0;border-radius:4u;padding:34u 20u 30u;text-align:center;box-shadow:0 12u 30u rgba(0,0,0,.5);transform:rotate(-1.6deg);border:1.5u solid #cfc4ae}
.bht-bv-c.n1 .pp{background:#d9b9ae;border-color:#a8786a;transform:rotate(1.4deg)}
.bht-bv-c .pp b{display:block;font:800 74u/1 'Cinzel',Georgia,serif;letter-spacing:.04em;color:#1f1a14}
.bht-bv-c .pp span{display:block;margin-top:12u;font:700 19u/1.3 'Montserrat',Helvetica,sans-serif;color:#3a2f22}
.bht-bv-c>p{margin-top:24u;font-size:20.5u;line-height:1.42;color:#f0e7d8;text-align:center}
.bht-bv-c .rs{margin-top:16u;height:40u;border:2u solid #c9a46a;border-radius:4u;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center}
.bht-bv-c .rs i{position:absolute;left:0;top:0;bottom:0;background:#6b4d1f}
.bht-bv-c .rs b{position:relative;font:800 20u/1 'Montserrat',Helvetica,sans-serif;color:#fffdf7}

.bht-al{flex:none;display:grid;gap:12u;align-items:end}
.bht-al-c{display:flex;flex-direction:column;justify-content:flex-end}
.bht-al-c .up{display:flex;flex-direction:column;gap:9u;padding-bottom:12u}
.bht-al-c .wh{background:#1b2024;border-radius:6u;border-left:5u solid #c9c1b2;padding:9u 13u 10u}
.bht-al-c .wh.mv{border-left-color:#c9a46a;border-left-style:double;border-left-width:9u}
.bht-al-c .wh span{font:800 14.5u/1.2 'Montserrat',Helvetica,sans-serif;color:#c9a46a}
.bht-al-c .wh b{display:block;margin-top:2u;font:800 18.5u/1.2 'Montserrat',Helvetica,sans-serif;color:#fffdf7}
.bht-al-c .wh p{margin-top:3u;font-size:17u;line-height:1.34;color:#f0e7d8}
.bht-al-c .wh p b{display:inline;margin:0;font:inherit;font-weight:700;color:#fffdf7}
.bht-al-c .st{box-sizing:border-box;background:#f3ead8;border-top:7u solid #c9a46a;padding:9u 13u;overflow:hidden}
.bht-al-c .st b{font:800 18u/1.2 'Montserrat',Helvetica,sans-serif;color:#1f1a14}
.bht-al-c .st p{margin-top:3u;font-size:16u;line-height:1.3;color:#3a2f22}
.bht-slide .bht-al-k{padding-top:14u;font:700 16u/1.3 'Montserrat',Helvetica,sans-serif;color:#e6dccb}
.bht-al-k i{display:inline-block;width:0;height:18u;border-left:9u double #c9a46a;margin-right:10u;vertical-align:-4u}

.bht-ea{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15u}
.bht-ea>div{background:#fbf8f0;border-radius:5u;padding:15u 16u 14u;color:#1f1a14}
.bht-ea>div.ap{background:#d9b9ae;outline:5u solid #f29c86;outline-offset:4u}
.bht-ea em{display:block;font:800 31u/1 'Cinzel',Georgia,serif;font-style:normal;color:#6b4d1f}
.bht-ea .ap em{color:#8d2412}
.bht-slide .bht-ea b{display:block;margin-top:10u;font:800 19u/1.2 'Montserrat',Helvetica,sans-serif;color:#1f1a14}
.bht-ea span{display:block;margin-top:4u;font-size:16.5u;line-height:1.3;color:#3a2f22}
.bht-ea-n{display:grid;grid-template-columns:1fr 1fr;gap:32u;margin-top:24u}
.bht-ea-n p{border-left:5u solid #c9a46a;padding-left:17u;font-size:20u;line-height:1.42;color:#f0e7d8}

.bht-fv{display:flex;flex-direction:column}
.bht-fv .rw{display:grid;gap:0 12u;align-items:stretch}
.bht-fv .rl{padding:13u 16u 13u 0;border-top:1.5u solid #4a4335;display:flex;flex-direction:column;justify-content:center}
.bht-fv .hd .rl{border-top:0;font:800 14.5u/1.3 'Montserrat',Helvetica,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#c9a46a}
.bht-fv .rl b{font:800 20u/1.25 'Montserrat',Helvetica,sans-serif;color:#fffdf7}
.bht-fv .rl span{margin-top:3u;font-size:16.5u;line-height:1.34;color:#d8ccb8}
.bht-fv .cs{padding:10u 4u;text-align:center}
.bht-fv .cs b{font:800 21u/1.15 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-fv .mk{border-top:1.5u solid #4a4335;display:flex;align-items:center;justify-content:center;gap:9u;font:800 18u/1.2 'Montserrat',Helvetica,sans-serif;color:#f0e7d8}
.bht-fv .mk i{font-style:normal;font-size:27u;line-height:1}
.bht-fv .mk .y{color:#f29c86}.bht-fv .mk .n{color:#b4ceac}.bht-fv .mk .p{color:#e6c78f}
.bht-fv .od{border-left:3u dashed #e6c78f;border-right:3u dashed #e6c78f}
.bht-fv .cs.od{border-top:3u dashed #e6c78f}.bht-fv .rd.od{border-bottom:3u dashed #e6c78f}
.bht-fv .rd{margin-top:0;padding:13u 6u;text-align:center;font:800 18u/1.25 'Montserrat',Helvetica,sans-serif}
.bht-fv .rd.t{background:#22331f;color:#dcebd6}.bht-fv .rd.w{background:#5a1c10;color:#fff}

.bht-wb{display:grid;gap:20u}
.bht-wb-c{background:#1b2024;border-radius:9u;overflow:hidden;display:flex;flex-direction:column}
.bht-wb-c .hd{background:#262019;padding:12u 16u;display:grid;grid-template-columns:148u minmax(0,1fr);gap:14u;align-items:center}
.bht-wb-c svg{display:block;width:100%;height:auto}
.bht-wb-c svg .a{fill:#4a5a4a;stroke:#f3ead8;stroke-width:4}
.bht-wb-c svg .b{fill:#8a6a34;stroke:#f3ead8;stroke-width:4}
.bht-wb-c svg .c{fill:#8d3a28;stroke:#f3ead8;stroke-width:4;stroke-dasharray:9 7}
.bht-wb-c svg .d{fill:#8a6a34;stroke:#f3ead8;stroke-width:4;stroke-dasharray:3 7;stroke-linecap:round}
.bht-wb-c svg .ar{fill:none;stroke:#f3ead8;stroke-width:6}
.bht-wb-c .hd span{font:800 13.5u/1.25 'Montserrat',Helvetica,sans-serif;color:#c9a46a}
.bht-wb-c .hd b{display:block;margin-top:3u;font:800 21u/1.15 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-wb-c .hd em{display:block;margin-top:4u;font:700 14.5u/1.25 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#e6dccb}
.bht-wb-c .rw{padding:10u 18u 11u;border-top:1.5u solid #3d4447}
.bht-wb-c .rw span{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#c9a46a}
.bht-wb-c .rw p{margin-top:3u;font-size:18u;line-height:1.37;color:#f0e7d8}

.bht-tr{display:flex;flex-direction:column;gap:9u}
.bht-tr-h{display:grid;grid-template-columns:234u minmax(0,1fr) minmax(0,1.12fr) minmax(0,1fr);gap:0 34u;font:800 14.5u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#c9a46a}
.bht-tr-g{display:grid;grid-template-columns:52u minmax(0,1fr);border-radius:8u;overflow:hidden}
.bht-tr-g .lb{display:grid;place-items:center;background:#4d6b45}
.bht-tr-g.w .lb{background:#8d2412}
.bht-tr-g .lb span{writing-mode:vertical-rl;transform:rotate(180deg);font:800 21u/1 'Cinzel',Georgia,serif;letter-spacing:.12em;color:#fff}
.bht-tr-g .rs{background:#1c261a}
.bht-tr-g.w .rs{background:#2b1a17}
.bht-tr-g .rw{display:grid;grid-template-columns:148u minmax(0,1fr) 16u minmax(0,1.12fr) 16u minmax(0,1fr);gap:0 9u;align-items:center;padding:7u 14u 7u 16u;min-height:47u;border-top:1.5u solid #46503f}
.bht-tr-g.w .rw{border-top-color:#5a3a32}
.bht-tr-g .rw:first-child{border-top:0}
.bht-tr-g .rw>b{font:800 18u/1.15 'Montserrat',Helvetica,sans-serif;color:#fffdf7}
.bht-tr-g .rw p{font-size:17u;line-height:1.3;color:#f0e7d8}
.bht-tr-g .rw i{border:8u solid transparent;border-left:12u solid #c9a46a;border-right:0;justify-self:center}
.bht-tr-o{display:grid;grid-template-columns:200u repeat(3,minmax(0,1fr));gap:14u;align-items:stretch;border-top:3u dashed #c9a46a;padding-top:11u}
.bht-tr-o>b{align-self:center;font:800 18u/1.3 'Montserrat',Helvetica,sans-serif;color:#e6c78f}
.bht-tr-o div b{font:800 17.5u/1.2 'Montserrat',Helvetica,sans-serif;color:#fffdf7}
.bht-tr-o div p{margin-top:2u;font-size:16.5u;line-height:1.32;color:#f0e7d8}
.bht-tr-o div p b{font:inherit;font-weight:700}
/* round 24: a promise and what became of it */
.bht-good-for .bht-h,.bht-one-field .bht-h,.bht-number-ladder .bht-h,.bht-claimed-grown .bht-h,.bht-land-file .bht-h,.bht-land-question .bht-h{font-size:34u;max-width:none}
.bht-gf{display:grid;grid-template-columns:430u minmax(0,1fr);gap:30u;align-items:stretch}
.bht-gf-s{background:#f3ead8;border-radius:6u;padding:26u 28u 22u;transform:rotate(-.8deg);box-shadow:0 10u 30u rgba(0,0,0,.45);display:flex;flex-direction:column;gap:14u}
.bht-gf-s q{quotes:none;font:700 28u/1.42 'Libre Baskerville',Georgia,serif;color:#1f1a14}
.bht-gf-s q b{color:#8d2412}
.bht-gf-s cite{font:700 15u/1.35 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#6b3e1f;border-top:2u solid #6b3e1f;padding-top:9u}
.bht-gf-s p{margin-top:auto;font-size:18.5u;line-height:1.4;color:#3a2f22}
.bht-gf-s p b{color:#1f1a14}
.bht-gf-r{display:flex;flex-direction:column;gap:16u}
.bht-gf-a{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14u}
.bht-gf-a div{border-top:4u solid #c9a46a;padding-top:9u}
.bht-gf-a span{font:800 13.5u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#c9a46a}
.bht-gf-a p{margin-top:4u;font-size:19u;line-height:1.36;color:#fffdf7}
.bht-gf-v{display:grid;grid-template-columns:1fr 1fr;gap:16u;flex:1 1 auto}
.bht-gf-c{background:#22331f;border-radius:8u;padding:16u 20u 18u;border-top:6u solid #b4ceac}
.bht-gf-c.n{background:#2b1a17;border-top-color:#f29c86}
.bht-gf-c>b{display:flex;align-items:center;gap:10u;font:800 19u/1.25 'Montserrat',Helvetica,sans-serif;color:#fffdf7}
.bht-gf-c>b i{font-style:normal;font-size:26u;line-height:1;color:#b4ceac}.bht-gf-c.n>b i{color:#f29c86}
.bht-gf-c ul{list-style:none;margin:11u 0 0;padding:0;display:flex;flex-direction:column;gap:11u}
.bht-gf-c li{font-size:21u;line-height:1.4;color:#f0e7d8}
.bht-gf-c .ask{margin-top:12u;font:italic 22u/1.4 'Libre Baskerville',Georgia,serif;color:#fffdf7}

.bht-of{display:grid;grid-template-columns:minmax(0,1fr) 136u minmax(0,1fr) 136u minmax(0,1fr);align-items:start}
.bht-of.k2{grid-template-columns:minmax(0,1fr) 150u minmax(0,1fr)}
.bht-of-c{display:flex;flex-direction:column}
.bht-of-c .yr{font:800 15u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.08em;color:#c9a46a;text-align:center}
.bht-of-c svg{display:block;width:100%;height:auto;margin-top:6u}
.bht-of-c .gd{fill:#6d5a2e}.bht-of-c .fw path{fill:none;stroke:#d9c179;stroke-width:4}
.bht-of-c .hs{fill:#f3ead8}.bht-of-c .hs rect{fill:#3a2f22}
.bht-of-c.n2 .hs{fill:#f29c86}.bht-of-c.n1 .hs{fill:#b4ceac}
.bht-of-c>b{margin-top:10u;text-align:center;font:800 26u/1.15 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-of-c dl{margin:12u 0 0;background:#1b2024;border-radius:8u;border-top:5u solid #f3ead8;padding:13u 18u 15u}
.bht-of-c.n1 dl{border-top-color:#b4ceac}.bht-of-c.n2 dl{border-top-color:#f29c86}
.bht-of-c dt{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#c9a46a}
.bht-of-c dd{margin:3u 0 11u;font-size:18u;line-height:1.36;color:#f0e7d8}.bht-of-c dd:last-child{margin-bottom:0}
.bht-of-l{padding:74u 12u 0;text-align:center}
.bht-of-l i{display:block;position:relative;border-top:5u solid #c9a46a;margin-right:14u}
.bht-of-l i:after{content:'';position:absolute;right:-15u;top:-12.5u;border:10u solid transparent;border-left:15u solid #c9a46a;border-right:0}
.bht-of-l p{margin-top:16u;font:700 15.5u/1.34 'Montserrat',Helvetica,sans-serif;color:#fffdf7}

.bht-nl{display:grid;grid-template-columns:minmax(0,1fr) 360u;gap:34u;align-items:stretch}
.bht-nl .hd{display:block;font:800 15u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#c9a46a}
.bht-nl-u{display:flex;flex-direction:column;gap:12u}
.bht-nl-r{display:grid;grid-template-columns:128u minmax(0,1fr);gap:4u 14u;align-items:center}
.bht-nl-r .of{font:800 19u/1.2 'Montserrat',Helvetica,sans-serif;color:#fffdf7;text-align:right}
.bht-nl-r .br{display:flex;align-items:center;gap:14u}
.bht-nl-r .br i{flex:none;height:36u;background:repeating-linear-gradient(90deg,#c9a46a 0 12u,#b38c50 12u 24u);border-radius:3u}
.bht-nl-r .br b{flex:none;font:800 28u/1 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-nl-r em{grid-column:2;font:italic 18u/1.34 'Libre Baskerville',Georgia,serif;color:#e6c78f}
.bht-nl small{margin-top:auto;font:600 14u/1.35 'Montserrat',Helvetica,sans-serif;color:#c9c1b2}
.bht-nl-d{display:flex;flex-direction:column;gap:12u;position:relative}
.bht-nl-d .ar{height:44u;width:44u;margin:0 auto;background:#f29c86;clip-path:polygon(32% 0,68% 0,68% 52%,100% 52%,50% 100%,0 52%,32% 52%)}
.bht-nl-d .od{background:#2b1a17;border-left:7u solid #f29c86;padding:16u 20u;font-size:20u;line-height:1.4;color:#fffdf7}
.bht-nl-d .rs{background:#f3ead8;border-radius:6u;padding:18u 20u;font:700 20u/1.42 'Libre Baskerville',Georgia,serif;color:#1f1a14}
.bht-nl-d .rs b{color:#8d2412}

.bht-cg{display:flex;flex-direction:column;gap:13u}
.bht-cg-k{display:flex;gap:28u;align-items:center;font:700 16u/1.25 'Montserrat',Helvetica,sans-serif;color:#fffdf7}
.bht-cg-k span:before{content:'';display:inline-block;width:30u;height:18u;margin-right:9u;vertical-align:-3u;box-sizing:border-box}
.bht-cg-k .cl:before{border:3u dashed #e6c78f}.bht-cg-k .gr:before{background:#7fa676}
.bht-cg-k .tn:before{background:repeating-linear-gradient(45deg,#f29c86 0 5u,#8d2412 5u 10u)}
.bht-cg-k u{margin-left:auto;text-decoration:none;color:#c9c1b2}
.bht-cg-r{display:grid;grid-template-columns:78u minmax(0,1fr);gap:14u;align-items:center}
.bht-cg-r>b{font:800 25u/1 'Cinzel',Georgia,serif;color:#fffdf7;text-align:right}
.bht-cg-r .tk{position:relative;height:56u;border-left:3u solid #c9c1b2}
.bht-cg-r .tk i{position:absolute;left:0;top:7u;height:42u;font-style:normal;box-sizing:border-box}
.bht-cg-r .cl{border:3u dashed #e6c78f;border-left:0;display:flex;align-items:center;justify-content:flex-end}
.bht-cg-r .cl span{padding-right:16u;font:800 19u/1.2 'Montserrat',Helvetica,sans-serif;color:#e6c78f}
.bht-cg-r .gr{background:#7fa676}
.bht-cg-r .tn{background:repeating-linear-gradient(45deg,#f29c86 0 5u,#8d2412 5u 10u);display:grid;place-items:center}
.bht-cg-r .tn span{background:#1f1a14;color:#fffdf7;font:800 18u/1 'Montserrat',Helvetica,sans-serif;padding:4u 7u;border-radius:3u}
.bht-cg-r em{position:absolute;top:0;height:56u;display:flex;align-items:center;padding-left:11u;font:800 21u/1 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#cfe3c8}
.bht-cg-n{display:flex;justify-content:space-between;align-items:baseline;gap:28u;margin-top:3u}
.bht-cg-n p{font-size:20u;line-height:1.4;color:#f0e7d8}
.bht-cg-n small{flex:none;max-width:330u;text-align:right;font:600 13u/1.35 'Montserrat',Helvetica,sans-serif;color:#b9b0a0}

.bht-lf{display:grid;grid-template-columns:1fr 1fr;gap:26u}
.bht-lf.k1{grid-template-columns:minmax(0,1fr);max-width:900u;margin:0 auto;width:100%}
.bht-lf-f{display:flex;flex-direction:column;background:#1b2024;border-radius:10u;overflow:hidden}
.bht-lf-f .hd{display:grid;grid-template-columns:56% minmax(0,1fr);height:178u}
.bht-lf.k1{max-width:1060u}
.bht-lf.k1 .bht-lf-f{display:grid;grid-template-columns:262u minmax(0,1fr)}
.bht-lf.k1 .bht-lf-f .hd{display:contents}
.bht-lf.k1 .bht-lf-f .pc{grid-column:1;grid-row:1/span 4}
.bht-lf.k1 .bht-lf-f .nm{padding:18u}
.bht-lf.k1 .bht-lf-f .nm,.bht-lf.k1 .bht-lf-f .rw{grid-column:2}
.bht-lf-f .pc{position:relative;overflow:hidden;background:#101213}
.bht-lf-f .nm{display:flex;flex-direction:column;justify-content:center;gap:7u;padding:0 18u}
.bht-lf-f .nm span{font:800 15u/1.25 'Montserrat',Helvetica,sans-serif;color:#c9a46a}
.bht-lf-f .nm b{font:800 29u/1.1 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-lf-f .nm em{align-self:flex-start;font:800 14u/1.25 'Montserrat',Helvetica,sans-serif;font-style:normal;padding:5u 10u;border-radius:4u}
.bht-lf-f .nm em.c{background:#f29c86;color:#1f1a14}
.bht-lf-f .nm em.n{border:2u dashed #b4ceac;color:#cfe3c8}
.bht-lf-f .rw{padding:11u 20u 12u;border-top:1.5u solid #3d4447}
.bht-lf-f .rw span{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.09em;text-transform:uppercase;color:#c9a46a}
.bht-lf-f .rw p{margin-top:3u;font-size:18.5u;line-height:1.37;color:#f0e7d8}
.bht-lf-f .rw.r2{background:#262019}

.bht-lq{display:flex;flex-direction:column;gap:18u}
.bht-lq-m .wh{display:block;font:800 22u/1.2 'Cinzel',Georgia,serif;color:#fffdf7;margin-bottom:8u}
.bht-lq-m .ch{display:flex;align-items:stretch}
.bht-lq-m .st{flex:1 1 0;min-width:0;background:#3a2f1c;border-top:7u solid #c9a46a;border-radius:6u;padding:12u 15u 14u}
.bht-lq-m .st.tgreen{background:#22331f;border-top-color:#b4ceac}
.bht-lq-m .st.tred{background:#2b1a17;border-top-color:#f29c86}
.bht-lq-m .st.tblack{background:#f3ead8;border-top-color:#8d2412}
.bht-lq-m .st b{font:800 22u/1.2 'Montserrat',Helvetica,sans-serif;color:#fffdf7}
.bht-lq-m .st p{margin-top:6u;font-size:19u;line-height:1.38;color:#f0e7d8}
.bht-lq-m .st p b{font:inherit;font-weight:700}
.bht-lq-m .st.tblack b,.bht-lq-m .st.tblack p{color:#1f1a14}
.bht-lq-m .ar{flex:none;align-self:center;border:11u solid transparent;border-left:16u solid #c9a46a;border-right:0;margin:0 7u}
.bht-lq-b{display:flex;align-items:center;gap:16u;font:800 16u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#c9a46a}
.bht-lq-b:after{content:'';flex:1 1 auto;border-top:2u solid #6b5632}
.bht-lq-p{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12u}
.bht-lq-p>div{background:#1b2024;border-radius:6u;border-top:6u solid #f29c86;padding:11u 14u 13u}
.bht-lq-p>div.n{border-top-style:dashed;border-top-color:#b4ceac}
.bht-lq-p b{display:block;font:800 20u/1.2 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-lq-p span{display:block;margin-top:4u;font:800 15u/1.28 'Montserrat',Helvetica,sans-serif;color:#f4ab98}
.bht-lq-p .n span{color:#cfe3c8}
.bht-lq-p span b,.bht-lq-p p b{display:inline;font:inherit;font-weight:700;color:inherit}
.bht-lq-p p{margin-top:6u;font-size:18u;line-height:1.36;color:#f0e7d8}

/* round 23: a comparison of two powers */
.bht-standoff .bht-h,.bht-two-exits .bht-h,.bht-stockpiles .bht-h,.bht-supply-lines .bht-h,.bht-toolbox .bht-h{font-size:34u;max-width:none}
.bht-sdf{display:grid;grid-template-columns:minmax(0,1fr) 330u minmax(0,1fr);gap:0;align-items:start}
.bht-sdf-side{display:flex;flex-direction:column;gap:9u}
.bht-sdf-side .row{display:flex;gap:6u;padding:26u 10u 14u;background:#17222b;border-bottom:8u solid #8fc0e6}
.bht-sdf-side.r .row{background:#2b1a17;border-bottom-color:#f29c86;flex-direction:row-reverse}
.bht-sdf-side .tk{width:0;flex:1 1 0;max-width:104u;fill:#8fc0e6}
.bht-sdf-side.r .tk{fill:#f29c86;transform:scaleX(-1)}
.bht-sdf-side>b{font:800 27u/1.15 'Cinzel',Georgia,serif;color:#fffdf7;margin-top:8u}
.bht-sdf-side.r>b,.bht-sdf-side.r>span{text-align:right}
.bht-sdf-side>span{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#c9a46a}
.bht-sdf-side ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8u}
.bht-sdf-side li{background:#17222b;border-left:6u solid #8fc0e6;padding:10u 16u;font-size:19u;line-height:1.36;color:#f0e7d8}
.bht-sdf-side.r li{background:#2b1a17;border-left:0;border-right:6u solid #f29c86}
.bht-sdf-gap{display:flex;flex-direction:column;align-items:center;gap:20u;padding:58u 16u 0;text-align:center}
.bht-sdf-gap .m{display:flex;align-items:center;gap:10u;width:100%}
.bht-sdf-gap .m i{flex:1 1 auto;border-top:3u dashed #c9a46a}
.bht-sdf-gap .m em{font:800 18u/1.2 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#c9a46a;max-width:180u}
.bht-sdf-gap .ns{display:flex;gap:26u;justify-content:center}
.bht-sdf-gap .ns b{display:block;font:800 58u/1 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-sdf-gap .ns span{display:block;margin-top:5u;font:700 16u/1.25 'Montserrat',Helvetica,sans-serif;color:#d2c6b2}
.bht-sdf-gap p{font:italic 21u/1.4 'Libre Baskerville',Georgia,serif;color:#fffdf7}

.bht-txt2{display:grid;grid-template-columns:1fr 1fr;gap:26u;align-items:stretch}
.bht-txt2-d{display:flex;flex-direction:column;gap:14u;background:#2b1a17;border-top:7u solid #f29c86;border-radius:10u;padding:14u 20u 18u}
.bht-txt2-d.r{background:#17222b;border-top-color:#8fc0e6}
.bht-txt2-d .hd span{display:block;font:800 13.5u/1.25 'Montserrat',Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#f4ab98}
.bht-txt2-d.r .hd span{color:#8fc0e6}
.bht-txt2-d .hd b{font:800 28u/1.15 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-txt2-d .mid{display:grid;grid-template-columns:138u minmax(0,1fr);gap:20u;align-items:start}
.bht-txt2-d .dr{display:flex;flex-direction:column;align-items:center;gap:9u}
.bht-txt2-d svg{width:138u;height:auto}
.bht-txt2-d .fr{fill:#c9a46a}.bht-txt2-d .dk{fill:#101213}.bht-txt2-d .lt{fill:#f7ecd0}
.bht-txt2-d .lf{fill:#6b4a26}.bht-txt2-d .aw{fill:none;stroke:#1f5a3a;stroke-width:6;stroke-linecap:round;stroke-linejoin:round}
.bht-txt2-d .br{fill:none;stroke:#f29c86;stroke-width:9;stroke-linecap:round}
.bht-txt2-d .dr em{font:800 16u/1.2 'Montserrat',Helvetica,sans-serif;font-style:normal;letter-spacing:.08em;text-transform:uppercase;color:#fffdf7}
.bht-txt2-d .tx{display:flex;flex-direction:column;gap:13u}
.bht-txt2-d .tx i{font:800 12.5u/1.2 'Montserrat',Helvetica,sans-serif;font-style:normal;letter-spacing:.14em;text-transform:uppercase;color:#c9a46a}
.bht-txt2-d .tx p{font-size:19u;line-height:1.38;color:#f0e7d8;margin-top:3u}
.bht-txt2-c{display:flex;gap:18u;align-items:baseline;margin-top:16u;background:#f3ead8;border-radius:8u;padding:12u 20u}
.bht-txt2-c b{flex:none;font:800 14u/1.3 'Montserrat',Helvetica,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#6b3e1f}
.bht-txt2-c p{font:400 18u/1.4 'Libre Baskerville',Georgia,serif;color:#1f1a14}
.bht-txt2-c p b{color:#1f1a14;font:inherit;font-weight:700;letter-spacing:0;text-transform:none}

.bht-skp svg{display:block;width:100%;height:auto}
.bht-skp .g{stroke:#3d4447;stroke-width:1.5}
.bht-skp .ax{font:600 17px 'Montserrat',Helvetica,sans-serif;fill:#c9c1b2}
.bht-skp .ln{fill:none;stroke-width:5.5;stroke-linejoin:round;stroke-linecap:round}
.bht-skp .ln.l{stroke:#8fc0e6}.bht-skp .ln.r{stroke:#f29c86;stroke-dasharray:14 9}
.bht-skp .nm{font:800 20px 'Montserrat',Helvetica,sans-serif}
.bht-skp .nm.l{fill:#8fc0e6}.bht-skp .nm.r{fill:#f4ab98}
.bht-skp .pt{stroke:#101213;stroke-width:3}.bht-skp .pt.l{fill:#8fc0e6}.bht-skp .pt.r{fill:#f29c86}
.bht-skp .pv{font:800 19px 'Montserrat',Helvetica,sans-serif;fill:#fffdf7}
.bht-skp .jn{stroke:#b4ceac;stroke-width:3}.bht-skp .jc{fill:#b4ceac}
.bht-skp .jt{font:800 18px 'Montserrat',Helvetica,sans-serif;fill:#b4ceac}
.bht-skp .jy{font:600 16px 'Montserrat',Helvetica,sans-serif;fill:#d5e3cf}
.bht-skp .nt{display:flex;justify-content:space-between;align-items:baseline;gap:26u;margin-top:8u}
.bht-skp .nt p{font-size:19u;line-height:1.38;color:#f0e7d8}
.bht-skp .nt small{flex:none;max-width:360u;text-align:right;font:600 13u/1.35 'Montserrat',Helvetica,sans-serif;color:#b9b0a0}

.bht-sup{display:grid;grid-template-columns:320u minmax(0,1fr) 320u;gap:0;align-items:stretch}
.bht-sup-p{display:flex;flex-direction:column;gap:12u}
.bht-sup-p>b{font:800 23u/1.15 'Cinzel',Georgia,serif;color:#fffdf7;border-bottom:5u solid #8fc0e6;padding-bottom:6u;margin-right:16u}
.bht-sup-p.r>b{border-bottom-color:#f29c86;margin:0 0 0 16u;text-align:right}
.bht-sup-p .ln{position:relative;padding:0 16u 0 0}
.bht-sup-p.r .ln{padding:0 0 0 16u;text-align:right}
.bht-sup-p .ln p{font-size:19u;line-height:1.32;color:#fffdf7}
.bht-sup-p .ln i{display:block;position:relative;height:0;margin:9u -16u 5u 0;border-top:5u solid #8fc0e6}
.bht-sup-p .ln i:after{content:'';position:absolute;right:-2u;top:-12.5u;border:10u solid transparent;border-left:15u solid #8fc0e6;border-right:0}
.bht-sup-p.r .ln i{margin:9u 0 5u -16u;border-top-color:#f29c86}
.bht-sup-p.r .ln i:after{right:auto;left:-2u;border:10u solid transparent;border-right:15u solid #f29c86;border-left:0}
.bht-sup-p .ln.sec i{border-top-style:dashed}
.bht-sup-p .ln em{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;font-style:normal;letter-spacing:.08em;text-transform:uppercase;color:#8fc0e6}
.bht-sup-p.r .ln em{color:#f4ab98}
.bht-sup-p .ot{margin:auto 16u 0 0;background:#22331f;border-left:5u solid #b4ceac;padding:9u 13u;font-size:17u;line-height:1.36;color:#eef4ea}
.bht-sup-p.r .ot{margin:auto 0 0 16u}
.bht-sup-w{display:flex;flex-direction:column;gap:12u;background:#f3ead8;border-radius:10u;padding:14u 20u 15u;margin:0 6u}
.bht-sup-w .tp{text-align:center}
.bht-sup-w .tp span{display:block;font:800 13.5u/1.25 'Montserrat',Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#6b3e1f}
.bht-sup-w .tp b{display:block;font:800 34u/1.1 'Cinzel',Georgia,serif;color:#1f1a14}
.bht-sup-w .tp em{font:700 16u/1.25 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#4a3a28}
.bht-sup-w .lc{display:flex;flex-direction:column;gap:6u}
.bht-sup-w .lc u{align-self:center;text-decoration:none;font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#6b3e1f}
.bht-sup-w .sd{background:#fffdf7;border-left:7u solid #2c6a9b;padding:9u 14u}
.bht-sup-w .sd.r{border-left:0;border-right:7u solid #b23a22}
.bht-sup-w .sd b{font:800 18u/1.25 'Montserrat',Helvetica,sans-serif;color:#1f1a14}
.bht-sup-w .sd p{font-size:17.5u;line-height:1.36;color:#2b241b;margin-top:2u}
.bht-sup-w .sd p b{font:inherit;font-weight:700}
.bht-sup-w .ct{margin-top:auto;border-top:2u solid #6b3e1f;padding-top:9u;text-align:center;font:700 18u/1.36 'Libre Baskerville',Georgia,serif;color:#1f1a14}
.bht-sup-w .ct b{color:#8d2412}

.bht-tbx{display:flex;flex-direction:column;gap:10u}
.bht-tbx-r,.bht-tbx-n{display:grid;grid-template-columns:minmax(0,1fr) 300u minmax(0,1fr);gap:12u;align-items:stretch}
.bht-tbx-r.hd b{font:800 21u/1.2 'Cinzel',Georgia,serif;text-align:center;color:#fffdf7;border-bottom:5u solid #c9a46a;padding-bottom:4u}
.bht-tbx-r.hd b.l{border-color:#8fc0e6}.bht-tbx-r.hd b.r{border-color:#f29c86}
.bht-tbx-r>p{display:flex;align-items:center;font-size:18.5u;line-height:1.36;color:#f0e7d8;padding:11u 18u;border-radius:8u}
.bht-tbx-r>p.l{background:#17222b}.bht-tbx-r>p.r{background:#2b1a17}
.bht-tbx p.l,.bht-tbx p.r{display:block;align-content:center}
.bht-tbx-r>div.t{background:#f3ead8;border-radius:8u;padding:11u 14u;text-align:center;display:flex;flex-direction:column;justify-content:center;gap:3u}
.bht-tbx-r>div.t b{font:800 20u/1.2 'Montserrat',Helvetica,sans-serif;color:#1f1a14}
.bht-tbx-r>div.t span{font-size:16u;line-height:1.32;color:#3a2f22}
.bht-tbx-r>div.t span b{font:inherit;font-weight:700}
.bht-tbx-n{margin-top:6u;border:3u solid #c9a46a;border-radius:10u;padding:12u 8u}
.bht-tbx-n p{font-size:19u;line-height:1.38;color:#fffdf7;padding:0 12u}
.bht-tbx-n .t{display:grid;place-items:center;text-align:center}
.bht-tbx-n .t b{font:800 24u/1.2 'Cinzel',Georgia,serif;color:#e6c78f}
.bht-tbx-c{margin-top:2u;text-align:center;font:italic 19u/1.4 'Libre Baskerville',Georgia,serif;color:#fffdf7}

/* round 22: an argument with a third side */
.bht-rival-offers .bht-h,.bht-mirror-moves .bht-h,.bht-two-captions .bht-h,.bht-roll-call .bht-h,.bht-third-answer .bht-h,.bht-fault-line .bht-h{font-size:34u;max-width:none}
.bht-ro-q{align-self:center;border-top:1.5u solid #c9a46a;border-bottom:1.5u solid #c9a46a;padding:7u 26u}
.bht-ro-q p{font:700 22u/1.3 'Libre Baskerville',Georgia,serif;color:#fffdf7;text-align:center}
.bht-ro{display:grid;grid-template-columns:1fr 1fr;gap:26u;align-items:stretch}
.bht-ro-card{display:flex;flex-direction:column;gap:10u;background:#1a1d1f;border-radius:10u;border-top:7u solid #8fc0e6;padding:14u 22u 0;overflow:hidden}
.bht-ro-card.r{border-top-color:#f29c86}
.bht-ro-card .top{display:flex;flex-direction:column;gap:2u}
.bht-ro-card .top span{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#8fc0e6}
.bht-ro-card.r .top span{color:#f4ab98}
.bht-ro-card .top b{font:800 29u/1.12 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-ro-card em{font:800 12.5u/1.2 'Montserrat',Helvetica,sans-serif;font-style:normal;letter-spacing:.14em;text-transform:uppercase;color:#c9a46a}
.bht-ro-card .pr p{font:700 21u/1.34 'Libre Baskerville',Georgia,serif;color:#fffdf7;margin-top:3u}
.bht-ro-card ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6u;flex:1 1 auto}
.bht-ro-card li{position:relative;padding-left:18u;font-size:17.5u;line-height:1.36;color:#e6dccb}
.bht-ro-card li:before{content:'';position:absolute;left:0;top:9u;width:8u;height:8u;border-radius:50%;background:#8fc0e6}
.bht-ro-card.r li:before{background:#f29c86}
.bht-ro-card .fine{margin:4u -22u 0;padding:11u 22u 13u;background:#f3ead8;border-top:3u dashed #101213}
.bht-ro-card .fine em{color:#6b3e1f}
.bht-ro-card .fine p{font:400 16.5u/1.38 'Libre Baskerville',Georgia,serif;color:#1f1a14;margin-top:3u}
.bht-ro-card .fine p b{color:#1f1a14}

.bht-mm{display:flex;flex-direction:column;gap:12u}
.bht-mm-row{display:grid;grid-template-columns:1fr 1.02fr 1fr;gap:12u;align-items:stretch}
.bht-mm-row.hd b{font:800 21u/1.2 'Cinzel',Georgia,serif;text-align:center;padding-bottom:4u;border-bottom:4u solid #c9a46a;color:#fffdf7}
.bht-mm-row.hd b.l{border-color:#8fc0e6}
.bht-mm-row.hd b.r{border-color:#f29c86}
.bht-mm .mv{position:relative;background:#f3ead8;border-radius:8u;padding:12u 18u;display:flex;flex-direction:column;justify-content:center;gap:3u;text-align:center}
.bht-mm .mv:before,.bht-mm .mv:after{content:'';position:absolute;top:50%;margin-top:-10u;border:10u solid transparent}
.bht-mm .mv:before{left:-19u;border-right-color:#f3ead8}
.bht-mm .mv:after{right:-19u;border-left-color:#f3ead8}
.bht-mm .mv em{font:800 13u/1.2 'Montserrat',Helvetica,sans-serif;font-style:normal;letter-spacing:.1em;text-transform:uppercase;color:#6b3e1f}
.bht-mm .mv p{font:700 18.5u/1.34 'Libre Baskerville',Georgia,serif;color:#1f1a14}
.bht-mm .mv p b{color:#1f1a14}
.bht-mm .see{background:#17222b;border-radius:8u;padding:12u 26u 13u 20u;display:flex;flex-direction:column;justify-content:center;gap:5u;min-height:112u}
.bht-mm .see.r{background:#2b1a17;padding:12u 18u 13u 28u}
.bht-mm .see span{font:800 20u/1.15 'Montserrat',Helvetica,sans-serif;letter-spacing:.03em;color:#8fc0e6}
.bht-mm .see.r span{color:#f4ab98}
.bht-mm .see p{font-size:17u;line-height:1.38;color:#f0e7d8}

.bht-tc{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);gap:26u;align-items:center}
.bht-tc-pic{position:relative;overflow:hidden;background:#030404;border:1.5u solid #59605f;border-radius:6u;width:100%}
.bht-tc-cards{display:flex;flex-direction:column;gap:13u}
.bht-tc-card{background:#17222b;border-left:6u solid #8fc0e6;border-radius:0 8u 8u 0;padding:12u 18u 13u}
.bht-tc-card.r{background:#2b1a17;border-left-color:#f29c86}
.bht-tc-card span{font:800 13.5u/1.25 'Montserrat',Helvetica,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#8fc0e6}
.bht-tc-card.r span{color:#f4ab98}
.bht-tc-card p{font:400 18.5u/1.4 'Libre Baskerville',Georgia,serif;color:#fffdf7;margin-top:5u}
.bht-tc-card em{font:700 12u/1 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#aeb6b8}
.bht-tc-card small{display:block;margin-top:6u;font:600 14u/1.35 'Montserrat',Helvetica,sans-serif;color:#d2c6b2}
.bht-tc .ask{font:italic 19u/1.38 'Libre Baskerville',Georgia,serif;color:#fffdf7;border-top:1.5u solid #c9a46a;padding-top:10u}
.bht-tc .ask b{color:#c9a46a}

.bht-rcl{display:flex;flex-direction:column;gap:14u}
.bht-rcl-g{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:9u}
.bht-rcl-g .c{position:relative;display:flex;align-items:center;justify-content:center;gap:7u;min-height:56u;background:#23282a;border-radius:6u 6u 2u 2u;border-bottom:6u solid #aeb6b8;padding:6u 8u;text-align:center}
.bht-rcl-g .c b{font:700 16.5u/1.18 'Montserrat',Helvetica,sans-serif;color:#fffdf7}
.bht-rcl i{flex:none;font:900 13u/1 'Montserrat',Helvetica,sans-serif;font-style:normal;color:#101213;background:#aeb6b8;border-radius:3u;padding:3u 5u}
.bht-rcl-g .c.blue{background:#1b3345;border-bottom-color:#8fc0e6}
.bht-rcl-g .c.red{background:#45201a;border-bottom-color:#f29c86}
.bht-rcl-g .c.green{background:#22331f;border-bottom-color:#b4ceac}
.bht-rcl-g .c.gold{background:#33291a;border-bottom-color:#c9a46a}
.bht-rcl .blue i{background:#8fc0e6}.bht-rcl .red i{background:#f29c86}.bht-rcl .green i{background:#b4ceac}.bht-rcl .gold i{background:#c9a46a}
.bht-rcl-k{display:flex;gap:16u;align-items:stretch}
.bht-rcl-k .k{flex:1 1 0;display:flex;align-items:center;gap:13u;border-left:5u solid #aeb6b8;padding:4u 0 4u 13u}
.bht-rcl-k .k.blue{border-color:#8fc0e6}.bht-rcl-k .k.red{border-color:#f29c86}.bht-rcl-k .k.green{border-color:#b4ceac}.bht-rcl-k .k.gold{border-color:#c9a46a}
.bht-rcl-k em{font:800 34u/1 'Cinzel',Georgia,serif;font-style:normal;color:#fffdf7}
.bht-rcl-k p{font-size:16.5u;line-height:1.36;color:#e6dccb}
.bht-rcl-k p i{margin-right:7u}

.bht-ta{display:grid;grid-template-columns:250u minmax(0,1fr) 250u;gap:24u;align-items:center}
.bht-ta-side{display:flex;flex-direction:column;justify-content:center;gap:8u;min-height:250u;background:#17222b;border:2u solid #8fc0e6;border-radius:120u 120u 6u 6u;padding:44u 22u 22u;text-align:center}
.bht-ta-side.r{background:#2b1a17;border-color:#f29c86}
.bht-ta-side span{font:800 13u/1.25 'Montserrat',Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#8fc0e6}
.bht-ta-side.r span{color:#f4ab98}
.bht-ta-side b{font:800 22u/1.2 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-ta-side p{font-size:15.5u;line-height:1.38;color:#d8ccb8}
.bht-ta-mid{display:flex;flex-direction:column;justify-content:center;gap:10u;min-height:370u;background:#22331f;border:3u solid #b4ceac;border-radius:200u 200u 8u 8u;padding:54u 40u 26u;text-align:center}
.bht-ta-mid .q{font:italic 24u/1.36 'Libre Baskerville',Georgia,serif;color:#fffdf7}
.bht-ta-mid b{font:800 54u/1.02 'Cinzel',Georgia,serif;color:#cfe4c8}
.bht-ta-mid span{font:800 17u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#cfe4c8}
.bht-ta-mid>p:last-child:not(.q){font-size:19u;line-height:1.4;color:#f0e7d8}
.bht-ta-mid p b{font:inherit;font-weight:700;color:#fffdf7}
.bht-ta-src{font:600 13.5u/1.35 'Montserrat',Helvetica,sans-serif;color:#aeb6b8;text-align:center;padding-top:18u}

.bht-fl2{display:grid;grid-template-columns:282u 24u minmax(0,1fr) 24u 342u;gap:9u;align-items:center}
.bht-fl2 .h{display:block;font:800 15u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#c9a46a}
.bht-fl2-col{display:flex;flex-direction:column;gap:9u}
.bht-fl2-col .it{background:#1a1d1f;border-left:5u solid #c9a46a;border-radius:0 7u 7u 0;padding:9u 14u 10u}
.bht-fl2-col.ef .it{padding:7u 14u 8u}
.bht-fl2-col .it b{font:800 21u/1.15 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-fl2-col.ef .it b{font-size:19u}
.bht-fl2-col .it p{font-size:18.5u;line-height:1.3;color:#e6dccb;margin-top:2u}
.bht-fl2>.ar{position:relative;height:4u;background:#c9a46a}
.bht-fl2>.ar:after{content:'';position:absolute;right:-8u;top:-8u;border-top:10u solid transparent;border-bottom:10u solid transparent;border-left:14u solid #c9a46a}
.bht-fl2-mid{display:flex;flex-direction:column;gap:9u;text-align:center;padding:0 4u 0 8u}
.bht-fl2-mid .bd{position:relative;display:grid;grid-template-columns:1fr 1fr;min-height:226u}
.bht-fl2-mid .camp{display:flex;flex-direction:column;justify-content:center;gap:7u;padding:14u 30u 14u 14u;background:#1b3345;border-radius:8u 0 0 8u}
.bht-fl2-mid .camp.r{background:#45201a;border-radius:0 8u 8u 0;padding:14u 14u 14u 30u}
.bht-fl2-mid .camp b{font:800 20u/1.15 'Cinzel',Georgia,serif;color:#fffdf7}
.bht-fl2-mid .camp p{font-size:18.5u;line-height:1.36;color:#f0e7d8}
.bht-fl2-mid svg{position:absolute;left:50%;top:0;width:44u;height:100%;margin-left:-22u;z-index:1}
.bht-fl2-mid polyline{fill:none;stroke:#101213;stroke-width:13;stroke-linejoin:miter}
.bht-fl2-mid .both{font:700 20u/1.3 'Libre Baskerville',Georgia,serif;color:#fffdf7}
.bht-fl2-path{position:relative;margin:16u 40u 0 100u;border:3u dashed #b4ceac;border-top:0;border-radius:0 0 46u 46u;padding:9u 54u 13u;display:flex;align-items:center;gap:20u;background:#22331f}
.bht-fl2-path b{flex:none;max-width:250u;font:800 20u/1.15 'Cinzel',Georgia,serif;color:#cfe4c8}
.bht-fl2-path p{font-size:19.5u;line-height:1.36;color:#f0e7d8}
.bht-fl2-path p b{font:inherit;font-weight:700;color:#fffdf7}
.bht-fl2-path i{position:absolute;right:-11u;top:-13u;border-left:10u solid transparent;border-right:10u solid transparent;border-bottom:15u solid #b4ceac}
`.replace(/(-?)(\d+(?:\.\d+)?)u\b/g,'calc($1$2*var(--u))')
 /* The sign goes inside calc(): -7u used to become -calc(7*var(--u)), which
    is invalid CSS, so the browser dropped the whole declaration. That is how
    the Sharpen strike-through, the porthole rivets' centering and the
    storyboard's AI label position silently stopped working. */
 /* Every rule is scoped under .bht-slide, so a host page's own h2, p or b
    rule cannot outrank a template: the Unit 2 pages and the catalog all style
    bare h2 elements, and without this their titles win and a template's
    headline comes out tiny and gold. */
 .replace(/\/\*[\s\S]*?\*\//g,'')
 .replace(/([^{}]+)\{/g,(m,sel)=>sel.split(',').map(x=>{const t=x.trim();return t.startsWith('.bht-slide')?t:'.bht-slide '+t;}).join(',')+'{');



/* Round 12's motion: the journey builds itself (animate: true). Kept out of
   CSS above because that string's scoping step prefixes every block with
   .bht-slide, which would turn a keyframe's "from" into ".bht-slide from" and
   silently stop the animation. Selectors here are scoped by hand; keyframes
   stay bare. */
const MOTION_CSS=`
.bht-slide .bht-jy.anim:before{animation:bhtJyRoad .9s ease-out both}
.bht-slide .bht-jy.anim .ic{z-index:2;animation:bhtJyPop .6s cubic-bezier(.2,.9,.3,1.3) both;animation-delay:calc(.6s + var(--i)*1.1s)}
.bht-slide .bht-jy.anim .sp,.bht-slide .bht-jy.anim .nm{animation:bhtJyUp .5s ease-out both;animation-delay:calc(.85s + var(--i)*1.1s)}
.bht-slide .bht-jy.anim .st p{animation:bhtJyUp .5s ease-out both;animation-delay:calc(1s + var(--i)*1.1s)}
.bht-slide .bht-jy.anim .st:not(:last-child):after{z-index:3;animation:bhtJyArrow .4s ease-out both;animation-delay:calc(1.5s + var(--i)*1.1s)}
.bht-slide .bht-jy.anim .trav{position:absolute;z-index:1;top:66u;width:62u;height:62u;margin:-44u 0 0 -31u;color:var(--acc);pointer-events:none;animation:bhtJyTrav calc((var(--n) - 1)*1.1s) linear .6s both}
.bht-slide .bht-jy.anim .trav .spin{animation:bhtJySpin 1.1s linear infinite}
.bht-slide .bht-jy.anim .ic .spin{animation:bhtJySpin 9s linear infinite;animation-delay:calc(1.2s + var(--i)*1.1s)}
.bht-slide .bht-jy.anim .ic .shuttle{animation:bhtJyShuttle 1.8s ease-in-out infinite alternate;animation-delay:calc(1.2s + var(--i)*1.1s)}
.bht-slide .bht-ico .spin{transform-box:fill-box;transform-origin:center}
.bht-slide .bht-jy-res.anim{animation:bhtJyUp .6s ease-out both;animation-delay:calc(.6s + var(--n)*1.1s)}
@keyframes bhtJyRoad{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
@keyframes bhtJyPop{from{opacity:0;transform:scale(.55)}to{opacity:1;transform:none}}
@keyframes bhtJyUp{from{opacity:0;filter:blur(3px)}to{opacity:1;filter:none}}
@keyframes bhtJyArrow{from{opacity:0;translate:-18u 0}to{opacity:1;translate:0 0}}
@keyframes bhtJyTrav{0%{opacity:0;left:calc(100%/(2*var(--n)))}8%{opacity:1}92%{opacity:1}100%{opacity:0;left:calc(100% - 100%/(2*var(--n)))}}
@keyframes bhtJySpin{to{transform:rotate(360deg)}}
@keyframes bhtJyShuttle{from{transform:translateX(-9px)}to{transform:translateX(9px)}}
.bht-slide .bht-jy.steps:before{animation:bhtJyRoad .9s ease-out both}
.bht-slide .bht-jy.steps .ic{z-index:2}
.bht-slide .bht-jy.steps .st:not(.on),.bht-slide .bht-jy.steps .st:not(.go):after,.bht-slide .bht-jy-res.steps:not(.on){visibility:hidden}
.bht-slide .bht-jy.steps .st.go:after{z-index:3;animation:bhtJyArrow .4s ease-out .5s both}
.bht-slide .bht-jy.steps .st.on .ic{animation:bhtJyPop .6s cubic-bezier(.2,.9,.3,1.3) .5s both}
.bht-slide .bht-jy.steps .st.on .sp,.bht-slide .bht-jy.steps .st.on .nm{animation:bhtJyUp .5s ease-out .75s both}
.bht-slide .bht-jy.steps .st.on p{animation:bhtJyUp .5s ease-out .9s both}
.bht-slide .bht-jy.steps .st.on .ic .spin{animation:bhtJySpin 9s linear 1.1s infinite}
.bht-slide .bht-jy.steps .st.on .ic .shuttle{animation:bhtJyShuttle 1.8s ease-in-out 1.1s infinite alternate}
.bht-slide .bht-jy.steps .trav{position:absolute;z-index:1;top:66u;width:62u;height:62u;margin:-44u 0 0 -31u;color:var(--acc);pointer-events:none;left:calc((2*var(--at) - 1)*100%/(2*var(--n)));transition:left .9s ease-in-out}
.bht-slide .bht-jy.steps .trav .spin{animation:bhtJySpin 1.1s linear infinite}
.bht-slide .bht-jy-res.steps.on{animation:bhtJyUp .6s ease-out both}
.bht-slide .bht-ccd.steps .st:not(.on),.bht-slide .bht-steps-res.steps:not(.on){visibility:hidden}
.bht-slide .bht-ccd.steps .st.on{animation:bhtJyPop .5s cubic-bezier(.2,.9,.3,1.3) both}
.bht-slide .bht-steps-res.steps.on{animation:bhtJyUp .6s ease-out both}
@media (prefers-reduced-motion:reduce){.bht-slide .bht-ccd.steps .st,.bht-slide .bht-steps-res.steps{animation:none!important}}
@media (prefers-reduced-motion:reduce){.bht-slide .bht-jy.anim:before,.bht-slide .bht-jy.anim *,.bht-slide .bht-jy.anim .st:after,.bht-slide .bht-jy-res.anim,.bht-slide .bht-jy.steps:before,.bht-slide .bht-jy.steps *,.bht-slide .bht-jy.steps .st:after,.bht-slide .bht-jy-res.steps{animation:none!important;transition:none!important}.bht-slide .bht-jy.anim .trav,.bht-slide .bht-jy.steps .trav{display:none}}
`.replace(/(-?)(\d+(?:\.\d+)?)u\b/g,'calc($1$2*var(--u))');

/* The band's own styles. Not scoped under .bht-slide: the band wraps every
   kind of slide, template or not. Sizes are design pixels on the 1280x720
   board, like the templates'. The look follows the Essential Question strip:
   a gold Montserrat label and the question in Libre Baskerville, on the
   near-black of the cockpit, over one hairline rule. */
const KC_CSS=`
.bhkc{--u:calc(min(100cqw,177.7778cqh)/1280);--bhkc-h:64u;--bhkc-k:.91111;position:absolute;inset:0;container-type:size;background:#030404;overflow:hidden}
.bhkc.bhkc-l3{--bhkc-h:88u;--bhkc-k:.87778}
.bhkc.bhkc-l5{--bhkc-h:120u;--bhkc-k:.83333}
.bhkc-band{position:absolute;left:0;right:0;top:0;height:var(--bhkc-h);display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:20u;align-items:center;padding:0 max(40u,calc((100cqw - 1280*var(--u))/2 + 40u));background:#07090a;border-bottom:1.5u solid #364044;text-align:left}
.bhkc-code{font:900 13u/1.2 'Montserrat',Helvetica,sans-serif;letter-spacing:.16em;text-transform:none;color:#c9a46a;white-space:nowrap}
.bhkc-text{font:400 16u/1.36 'Libre Baskerville',Georgia,serif;color:#ddd6ca;letter-spacing:0;text-shadow:none;overflow-wrap:break-word}
.bhkc-slide{position:absolute;left:0;right:0;bottom:0;top:var(--bhkc-h);overflow:hidden;background:#030404}
.bhkc-slide>.bht-slide{position:absolute!important;inset:0!important}
.bhkc-slide>:not(.bht-slide){position:absolute!important;left:0!important;top:0!important;right:auto!important;bottom:auto!important;width:100cqw!important;height:100cqh!important;max-width:none!important;max-height:none!important;margin:0!important;transform:scale(var(--bhkc-k));transform-origin:50% 0}
`.replace(/(-?)(\d+(?:\.\d+)?)u\b/g,'calc($1$2*var(--u))');

function installCss(){
  if(typeof document==='undefined'||document.getElementById('behistorical-slide-templates'))return;
  const el=document.createElement('style');
  el.id='behistorical-slide-templates';
  el.textContent=CSS+KC_CSS+MOTION_CSS;
  (document.head||document.documentElement).appendChild(el);
}

const api={
  LABEL,
  css:CSS,
  kcCss:KC_CSS,
  motionCss:MOTION_CSS,
  withKeyConcept,
  keyConcept,
  kinds:Object.keys(KINDS),
  has:kind=>Object.prototype.hasOwnProperty.call(KINDS,kind),
  render:slide=>{installCss();return KINDS[slide.kind](slide||{});}
};
/* The stepper, for slides that build one piece per click (journey with
   animate: 'click', cause cards with reveal: 'click'). A slide holds its own build state in the page, so it
   needs no help from the renderer that drew it: on a forward press it shows
   the next piece and swallows the press; once everything is showing it lets
   the press through and the deck moves on. Back works the same way in
   reverse. It listens in the capture phase so it runs before every deck's own
   keys and its #next and #prev buttons, which is also how the iPad remote
   reaches it: the remote presses #next inside the teacher page.
   The projector is a second window that follows the teacher by slide number
   alone, so each step is also written to localStorage, and the other window
   applies it when it is showing the same slide. */
const STEP_KEY='behistorical-slide-step';
function stepBoard(){
  if(typeof document==='undefined')return null;
  const stage=document.getElementById('stage');
  return (stage||document).querySelector('.bht-jy.steps,.bht-steps.steps');
}
function stepSig(j){const b=j.closest('.bht-slide')||j;const t=(b.textContent||'').replace(/\s+/g,' ').trim();return t.length+'|'+t.slice(0,160);}
function stepParts(j){
  const stops=[...j.querySelectorAll(':scope > .st')];
  const b=j.closest('.bht-slide');
  const res=b?b.querySelector('.bht-jy-res.steps,.bht-steps-res.steps'):null;
  return {stops,res,max:stops.length+(res?1:0)};
}
function stepNow(j){const p=stepParts(j);return p.stops.filter(x=>x.classList.contains('on')).length+(p.res&&p.res.classList.contains('on')?1:0);}
function stepTo(j,k){
  const p=stepParts(j),n=p.stops.length;k=Math.max(1,Math.min(p.max,k));
  const at=Math.min(n,k);
  p.stops.forEach((x,i)=>{x.classList.toggle('on',i<at);x.classList.toggle('go',i<at-1);});
  if(p.res)p.res.classList.toggle('on',k>n);
  j.dataset.at=String(at);j.style.setProperty('--at',String(at));
  return k;
}
function stepMove(d){
  const j=stepBoard();if(!j)return false;
  const p=stepParts(j),cur=stepNow(j),next=cur+d;
  if(next<1||next>p.max)return false;
  stepTo(j,next);
  try{localStorage.setItem(STEP_KEY,JSON.stringify({sig:stepSig(j),k:next,t:Date.now()}));}catch(e){}
  return true;
}
function installStepper(){
  if(typeof window==='undefined'||window.__bhtStepper)return;
  window.__bhtStepper=true;
  const blocked=e=>{
    const el=e.target;
    return /^(INPUT|TEXTAREA|SELECT)$/.test((el&&el.tagName)||'')||(el&&el.isContentEditable)||
      e.ctrlKey||e.metaKey||e.altKey||!!document.querySelector('#drawer.open,#bhbDrawer.open');
  };
  const take=e=>{e.preventDefault();e.stopImmediatePropagation();};
  window.addEventListener('keydown',e=>{
    if(blocked(e))return;
    const d=e.key==='ArrowRight'||e.key===' '?1:e.key==='ArrowLeft'?-1:0;
    if(d&&stepMove(d))take(e);
  },true);
  window.addEventListener('click',e=>{
    const b=e.target&&e.target.closest&&e.target.closest('#next,#prev');
    if(b&&!b.disabled&&stepMove(b.id==='next'?1:-1))take(e);
  },true);
  window.addEventListener('storage',e=>{
    if(e.key!==STEP_KEY||!e.newValue)return;
    let m;try{m=JSON.parse(e.newValue);}catch(err){return;}
    const j=stepBoard();
    if(j&&m&&stepSig(j)===m.sig)stepTo(j,Number(m.k)||1);
  });
}
api.stepKey=STEP_KEY;
if(typeof window!=='undefined'){window.BHSlideTemplates=api;installCss();installStepper();}
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})();

