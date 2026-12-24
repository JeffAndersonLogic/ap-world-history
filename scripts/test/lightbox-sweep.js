#!/usr/bin/env node
/**
 * lightbox-sweep.js
 *
 * Opens the Map and Evidence Lab modules on every lesson page, Unit and
 * Foundations, and asserts that every image ALREADY MARKED as a button really
 * opens the lightbox, in front of the module window. Prints only failures; silence is a pass.
 *
 * Read that limit precisely, because it is easy to over-claim from a green run.
 * The selector below is `#pop-body img[role="button"]`, so an image that lost
 * its role is not a failure here, it is invisible: the module reports zero
 * enlargeable images, and zero is accepted, because a module with no pictures
 * is a real and correct state on several topics (Topic 1.1 carries no Evidence
 * Lab images, Topic 1.3's map is an embedded iframe). A page that silently
 * stopped marking its images would pass this sweep 77 times.
 *
 * The other half is offline, in validate.js under "Enlargeable images are
 * operable buttons": the five renderer templates that produce every enlargeable
 * picture in the course must each carry role, tabindex, an aria-label and a key
 * handler. Together they cover the contract; neither does alone.
 *
 * Why a sweep and not a single-page test: the two spot-checked topics turned out
 * not to be representative. Topic 1.1 carries no Evidence Lab images at all, and
 * Topic 1.3 is the only topic in the course whose Map module is an embedded
 * iframe rather than a static picture, so it has no map image to enlarge. Both
 * are legitimate, and both would have been read as breakage by a test that
 * assumed every topic looks the same.
 *
 * Needs playwright-core. See scripts/test/modal-focus.unit.js.
 *
 *   npm i playwright-core
 *   node scripts/test/lightbox-sweep.js
 */
'use strict';
let chromium;
try { ({ chromium } = require('playwright-core')); }
catch (e) {
  console.error('This test needs playwright-core. Install it first:\n  npm i playwright-core');
  process.exit(2);
}
const http = require('http'); const fs = require('fs'); const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const T = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.jpeg':'image/jpeg','.jpg':'image/jpeg','.png':'image/png'};
const srv = http.createServer((q,r)=>{const rel=decodeURIComponent(q.url.split('?')[0]).replace(/^\/+/,'');const f=path.join(ROOT,rel);
  if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);r.end();return;}
  r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});r.end(fs.readFileSync(f));});
(async () => {
  await new Promise(r=>srv.listen(0,r));
  const port = srv.address().port;
  const EXE = process.env.PW_CHROME || (function () {
    const base = process.env.PLAYWRIGHT_BROWSERS_PATH || '/opt/pw-browsers';
    const dir = (fs.existsSync(base) ? fs.readdirSync(base) : [])
      .filter(d => /^chromium-\d+$/.test(d)).sort().pop();
    return dir ? path.join(base, dir, 'chrome-linux', 'chrome') : 'chromium';
  })();
  const b = await chromium.launch({executablePath: EXE, args: ['--no-sandbox']});
  const pages = [];
  fs.readdirSync(ROOT).filter(d=>/^unit-\d+$/.test(d)).sort().forEach(d=>{
    fs.readdirSync(path.join(ROOT,d)).filter(f=>/^lesson-\d+-\d+-.*\.html$/.test(f)).sort()
      .forEach(f=>pages.push(d+'/'+f));
  });
  fs.readdirSync(path.join(ROOT,'foundations')).filter(f=>/^foundations-\d.*\.html$/.test(f)).sort()
    .forEach(f=>pages.push('foundations/'+f));
  let bad = 0, controlled = false;
  const onTop = () => {
    const box = document.getElementById('lightbox');
    const top = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
    return box.classList.contains('show') && !!top && box.contains(top);
  };
  for (const f of pages) {
    const pg = await b.newPage();
    const errs = []; pg.on('pageerror', e => errs.push(e.message));
    // Abort anything the local fixture server does not serve. The lessons link
    // Google Fonts and Wikimedia images, which in a sandbox hang rather than
    // fail fast, so a page can sit in "loading" past the navigation timeout.
    // Both renderers already degrade to local artwork on a dead image, so this
    // removes a test artefact rather than hiding a defect.
    await pg.route('**/*', r =>
      r.request().url().startsWith(`http://127.0.0.1:${port}/`) ? r.continue() : r.abort());
    await pg.goto(`http://127.0.0.1:${port}/${f}`, {waitUntil:'domcontentloaded'});
    await pg.waitForSelector('#module-grid .module-card, .command-center .module-card');
    const out = {};
    for (const mod of ['map','evidence']) {
      await pg.evaluate(m => openModule(m), mod);
      await pg.waitForTimeout(80);
      const n = await pg.evaluate(() => document.querySelectorAll('#pop-body img[role="button"]').length);
      // Every image, not just the first. Foundations 3's Map module carries five
      // pictures, a world map and four close-ups, and a first-image-only check
      // would have gone on reporting that module green with four dead maps in
      // it: the failure this sweep exists to catch, one card further down.
      let opened = n > 0;
      for (let i = 0; i < n && opened; i++) {
        await pg.evaluate(k => document.querySelectorAll('#pop-body img[role="button"]')[k].click(), i);
        await pg.waitForTimeout(60);
        // Open is not enough: until 2026-12-24 the enlarged picture opened BEHIND
        // the module window on every page, and this sweep was green throughout.
        // What is on top at the center of the screen has to be the lightbox.
        opened = await pg.evaluate(onTop);
        if (!controlled && opened) {
          controlled = true;
          const caught = await pg.evaluate(() => {
            const box = document.getElementById('lightbox'); box.style.zIndex = '100'; return true;
          }) && !(await pg.evaluate(onTop));
          await pg.evaluate(() => { document.getElementById('lightbox').style.zIndex = ''; });
          console.log(`  ${caught ? 'ok   ' : 'FAIL '} control: a lightbox behind the module window is caught`);
          if (!caught) bad++;
        }
        await pg.evaluate(() => closeLightbox());
        await pg.waitForTimeout(40);
      }
      out[mod] = { imgs: n, opened };
      await pg.evaluate(() => closeModule());
      await pg.waitForTimeout(40);
    }
    // An image-free module is legitimate: Topic 1.3's map is an embedded iframe and
    // some topics carry no Evidence Lab pictures. The defect is an image that is
    // present but not an operable button, so only assert when images exist.
    const ok = (out.map.imgs === 0 || out.map.opened)
      && (out.evidence.imgs === 0 || out.evidence.opened) && !errs.length;
    if (!ok) bad++;
    if (!ok) console.log(`  FAIL  ${f.padEnd(56)} map:${out.map.imgs}/${out.map.opened?'opens':'DEAD'}  evidence:${out.evidence.imgs}/${out.evidence.opened?'opens':'DEAD'}${errs.length?'  errors: '+errs.join(' | '):''}`);
    await pg.close();
  }
  await b.close(); srv.close();
  console.log(`\n  ${pages.length-bad}/${pages.length} lesson pages OK`);
  process.exit(bad?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
