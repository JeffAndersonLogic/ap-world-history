// Screenshot student-deck slides, whole, for the lecture video.
//
//   (cd <repo> && python3 -m http.server 8765 &)
//   node shoot-slides.js <unit> <X-Y> <firstSlide> <lastSlide> <outDir>
//
// Writes <outDir>/slide-N.png in STUDENT deck numbering (the counter students see).
// Shoots the #stage element at 1600x1060: at 900 high the bottom of a slide is cut
// off, and a full-window shot carries the deck's own header and nav buttons.
// Fonts come from Google, as on the live deck, so the session needs that network.
const { chromium } = require('playwright');
const [unit, topic, first, last, outDir] = process.argv.slice(2);
(async () => {
  require('fs').mkdirSync(outDir, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1600, height: 1060 }, deviceScaleFactor: 1.25 });
  await p.goto(`http://localhost:8765/unit-${unit}/presentation-topic-${topic}-student.html`, { waitUntil: 'networkidle' });
  await p.keyboard.press('Home');
  for (let n = 1; n <= +last; n++) {
    if (n > 1) await p.keyboard.press('ArrowRight');
    await p.waitForTimeout(800);
    if (n < +first) continue;
    const [sh, ch] = await p.evaluate(() => { const s = document.getElementById('stage'); return [s.scrollHeight, s.clientHeight]; });
    if (sh > ch + 1) console.log(`slide ${n}: content taller than the stage (${sh} > ${ch}); enlarge the viewport`);
    await p.locator('#stage').screenshot({ path: `${outDir}/slide-${n}.png` });
  }
  await b.close();
  console.log('shot slides', first, 'to', last);
})();
