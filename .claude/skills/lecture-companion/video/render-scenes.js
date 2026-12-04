// Render each scene of a lecture-video scene file to a 1920x1080 PNG.
//
//   node render-scenes.js <scenes.json> <slidesDir> <outDir>
//
// The scene file is described in SKILL.md (Version C); examples/ holds 5.2's.
// A lecture scene: the slide on the left, the "matters" line under it, the notes
// on the right (with an optional Clarification box). A check scene: the same with
// the Check yourself card in place of the notes. A card scene: full-width HTML.
// Prints OVERFLOW for any notes panel that spills; split that scene in two.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const [scenesFile, slidesDir, outDir] = process.argv.slice(2);
const doc = JSON.parse(fs.readFileSync(scenesFile, 'utf8'));
const scenes = doc.scenes;
const LOGO = 'file://' + path.resolve(__dirname, '../../../../assets/logos/behistorical-wordmark-light.png');

const css = `
*{box-sizing:border-box;margin:0;padding:0}
body{width:1920px;height:1080px;background:#111314;color:#f5f0e7;font-family:'Libre Baskerville',Georgia,serif;overflow:hidden}
.top{height:84px;display:flex;align-items:center;gap:28px;padding:0 44px;background:#1a1c1d;border-bottom:4px solid #c9a46a}
.top img{height:34px}
.top .lab{font-family:Montserrat,Arial,sans-serif;font-weight:800;font-size:17px;letter-spacing:.18em;text-transform:uppercase;color:#c9a46a}
.top .ttl{font-family:Cinzel,Georgia,serif;font-weight:700;font-size:28px;color:#f5f0e7}
.top .chip{margin-left:auto;font-family:Montserrat,Arial,sans-serif;font-weight:700;font-size:15px;letter-spacing:.1em;text-transform:uppercase;padding:8px 16px;border-radius:20px;border:2px solid #c9a46a;color:#c9a46a}
.top .chip.read{background:#c9a46a;color:#151718}
.main{display:flex;gap:34px;padding:34px 44px 0 44px;height:996px}
.left{width:1130px;display:flex;flex-direction:column;gap:22px}
.left img.slide{width:1130px;height:636px;object-fit:contain;border:2px solid #3a3a36;background:#0b0c0d}
.matters{background:#f5f0e7;color:#151718;border-left:8px solid #c9a46a;padding:20px 26px;font-size:25px;line-height:1.5}
.matters b{font-family:Montserrat,Arial,sans-serif;font-size:17px;letter-spacing:.14em;text-transform:uppercase;color:#6b3e1f;display:block;margin-bottom:6px}
.right{flex:1;background:#fffdf7;color:#151718;border-top:8px solid #6b3e1f;padding:28px 32px;display:flex;flex-direction:column;height:928px}
.right h3{font-family:Montserrat,Arial,sans-serif;font-weight:800;font-size:17px;letter-spacing:.16em;text-transform:uppercase;color:#6b3e1f;margin-bottom:18px}
.right ul{list-style:none}
.right li{font-size:23px;line-height:1.5;margin-bottom:20px;padding-left:22px;position:relative}
.right li:before{content:'';position:absolute;left:0;top:13px;width:9px;height:9px;background:#c9a46a}
.right li strong{color:#6b3e1f}
.right .page{margin-top:auto;font-family:Montserrat,Arial,sans-serif;font-size:14px;letter-spacing:.12em;text-transform:uppercase;color:#8a8579}
.fix{background:#f3e6d6;border:2px dashed #6b3e1f;padding:14px 18px;font-size:20px;line-height:1.45;margin-bottom:18px}
.fix b{font-family:Montserrat,Arial,sans-serif;font-size:14px;letter-spacing:.14em;text-transform:uppercase;color:#6b3e1f;display:block;margin-bottom:4px}
table{border-collapse:collapse;width:100%;margin:2px 0 20px 0;font-size:20px}
td,th{border:1px solid #ddd2be;padding:9px 11px;text-align:left;vertical-align:top}
th{background:#1a1c1d;color:#f5f0e7;font-family:Montserrat,Arial,sans-serif;font-size:14px;letter-spacing:.08em;text-transform:uppercase}
.check{margin:auto 0;background:#1a1c1d;color:#f5f0e7;border-top:6px solid #c9a46a;padding:34px 34px}
.check .k{font-family:Montserrat,Arial,sans-serif;font-weight:800;font-size:19px;letter-spacing:.18em;text-transform:uppercase;color:#c9a46a;margin-bottom:16px}
.check .q{font-size:31px;line-height:1.45}
.check .p{margin-top:24px;font-family:Montserrat,Arial,sans-serif;font-weight:700;font-size:18px;letter-spacing:.06em;color:#c9a46a}
.card{position:absolute;inset:84px 0 0 0;display:flex;flex-direction:column;justify-content:center;padding:0 170px}
.card .eye{font-family:Montserrat,Arial,sans-serif;font-weight:800;font-size:22px;letter-spacing:.2em;text-transform:uppercase;color:#c9a46a;margin-bottom:22px}
.card h1{font-family:Cinzel,Georgia,serif;font-size:74px;line-height:1.15;margin-bottom:26px}
.card .sub{font-size:30px;line-height:1.55;color:#e8e1d3;margin-bottom:18px;max-width:1500px}
.card ol{margin-top:18px;padding-left:40px}
.card li{font-size:28px;line-height:1.5;margin-bottom:14px;color:#f5f0e7}
.card .gold{color:#c9a46a}
.card .box{margin-top:26px;border-left:8px solid #c9a46a;background:#1a1c1d;padding:22px 30px;font-size:28px;line-height:1.5;max-width:1500px}
`;

// Scene text is authored HTML: write it in the scene file, never paste student text into it.

function sceneHtml(sc) {
  const head = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Montserrat:wght@600;700;800;900&display=swap" rel="stylesheet">
<style>${css}</style></head><body>`;
  const chip = sc.chip ? `<div class="chip ${sc.chipRead ? 'read' : ''}">${sc.chip}</div>` : '';
  const top = `<div class="top"><img src="${LOGO}"><div class="lab">${sc.label || doc.label}</div><div class="ttl">${sc.heading || ''}</div>${chip}</div>`;
  if (sc.type === 'card') {
    return head + top + `<div class="card">${sc.html}</div></body></html>`;
  }
  const slide = `file://${path.resolve(slidesDir)}/slide-${sc.slide}.png`;
  const left = `<div class="left"><img class="slide" src="${slide}">${sc.matters ? `<div class="matters"><b>${sc.mattersLabel || 'Why it matters'}</b>${sc.matters}</div>` : ''}</div>`;
  let right;
  if (sc.check) {
    right = `<div class="right"><div class="check"><div class="k">Check yourself</div><div class="q">${sc.check}</div><div class="p">Pause the video and answer on paper or in your head.</div></div></div>`;
  } else {
    right = `<div class="right"><h3>${sc.notesTitle || 'What we covered in class'}</h3>${sc.fix ? `<div class="fix"><b>Clarification</b>${sc.fix}</div>` : ''}${sc.notes || ''}${sc.page ? `<div class="page">${sc.page}</div>` : ''}</div>`;
  }
  return head + top + `<div class="main">${left}${right}</div></body></html>`;
}

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  for (const sc of scenes) {
    const f = path.join(outDir, 'tmp.html');
    fs.writeFileSync(f, sceneHtml(sc));
    await p.goto('file://' + f, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    // overflow guard: the notes panel must not spill
    const over = await p.evaluate(() => { const r = document.querySelector('.right'); return r ? r.scrollHeight > r.clientHeight + 1 : false; });
    if (over) console.log('OVERFLOW in scene', sc.id);
    await p.screenshot({ path: path.join(outDir, sc.id + '.png') });
  }
  await b.close();
  console.log('rendered', scenes.length);
})();
