#!/usr/bin/env node
'use strict';
const assert = require('assert/strict');
const fs = require('fs');
const path = require('path');
const http = require('http');
let chromium;
try { ({ chromium } = require('playwright-core')); }
catch (_) { console.error('Install playwright-core for module reading checks.'); process.exit(2); }
const ROOT = path.resolve(__dirname, '../..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' };
const server = http.createServer((req, res) => {
  const file = path.resolve(ROOT, '.' + decodeURIComponent(req.url.split('?')[0]));
  if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

(async () => {
  let browser;
  try {
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    const base = 'http://127.0.0.1:' + server.address().port;
    browser = await chromium.launch({ ...(process.env.PW_CHROME ? { executablePath: process.env.PW_CHROME } : {}), args: ['--no-sandbox'] });
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('**/*', route => route.request().url().startsWith(base + '/') ? route.continue() : route.abort());
    // The content guard must reject changed wording before trusting its green.
    const normalized = text => text.replace(/\s+/g, ' ').trim();
    assert.notEqual(normalized('Choose TWO sources.'), normalized('Choose ONE source.'));
    const cases = [
      'unit-5/lesson-5-1-enlightenment.html',
      ...['unit-1', 'unit-4', 'unit-6', 'unit-9'].map(dir => dir + '/' + fs.readdirSync(path.join(ROOT, dir)).find(f => /^lesson-\d-\d+-.*\.html$/.test(f) && !/capture|reading|presentation/.test(f))),
      'foundations/foundations-3-states-power.html'
    ];
    for (const width of [1366, 390, 320]) {
      await page.setViewportSize({ width, height: 950 });
      for (const file of cases) {
        await page.goto(base + '/' + file, { waitUntil: 'domcontentloaded' });
        await page.waitForSelector('#module-grid .module-card');
        for (const module of ['skill', 'checkpoint1', file.startsWith('foundations/') ? 'coach' : 'source', 'checkpoint2']) {
          const exists = await page.evaluate(id => {
            const all = window.BEHISTORICAL_MODULES;
            if (all) return all.some(item => item.id === id);
            return true;
          }, module);
          if (!exists) continue;
          await page.evaluate(id => window.openModule(id), module);
          // Foundations calls its Module 08 'coach'; a non-existent module
          // leaves the current one open, so only inspect valid controls.
          const result = await page.evaluate(() => {
            const root = document.getElementById('pop-body');
            const before = root.textContent.replace(/\s+/g, ' ').trim();
            const html = root.innerHTML;
            window.BH_MODULE_READING.enhance(root);
            return {
              textStable: before === root.textContent.replace(/\s+/g, ' ').trim(),
              idempotent: html === root.innerHTML,
              labels: [...root.querySelectorAll('textarea.response-area')].every(el => !!root.querySelector('label[for="' + el.id + '"]')),
              overflow: root.scrollWidth > root.clientWidth + 2,
              bodyOverflow: document.documentElement.scrollWidth > innerWidth + 2,
              wide: [...root.querySelectorAll('*')].filter(el => el.getBoundingClientRect().right > root.getBoundingClientRect().right + 2).slice(0,6).map(el => ({tag:el.tagName,cls:el.className,width:el.getBoundingClientRect().width,text:el.textContent.slice(0,70)}))
            };
          });
          assert.ok(result.textStable && result.idempotent, file + ' ' + module + ' is idempotent');
          assert.ok(result.labels, file + ' ' + module + ' response has an associated label');
          assert.equal(result.overflow, false, file + ' ' + module + ' reflows at ' + width + ': ' + JSON.stringify(result.wide));
        }
        console.log('PASS ' + file + ': task labels, stable content and reflow at ' + width);
      }
    }

    await page.setViewportSize({ width: 1366, height: 1050 });
    await page.goto(base + '/unit-5/lesson-5-1-enlightenment.html', { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#module-grid .module-card');
    await page.evaluate(() => window.openModule('skill'));
    assert.equal(await page.locator('.prompt-box .module-reading-choices > li').count(), 3);
    const content = await page.evaluate(() => {
      const box = document.getElementById('skill-builder-response').closest('.prompt-box');
      const original = document.createElement('div');
      original.innerHTML = window.BEHISTORICAL_LESSON.skillBuilder.prompt;
      return {
        actual: box.querySelector('.module-reading-text').textContent,
        original: original.textContent,
        choices: [...box.querySelectorAll('.module-reading-choices > li')].map(el => el.textContent),
        paragraphs: [...box.querySelectorAll('.module-reading-text > p')].map(el => el.textContent)
      };
    });
    assert.equal(normalized(content.actual), normalized(content.original), 'all assignment words survive');
    assert.ok(content.choices.every(text => !text.includes('For EACH') && !text.includes('Then make')));
    assert.ok(content.paragraphs.some(text => text.trim().startsWith('For EACH')));
    assert.equal(await page.locator('.question', { hasText: 'Now do it yourself' }).count(), 0, 'assignment is no longer repeated');
    await page.locator('label[for="skill-builder-response"]').click();
    assert.equal(await page.locator('#skill-builder-response').evaluate(el => el === document.activeElement), true);
    const rich = await page.evaluate(() => {
      const host = document.createElement('div');
      host.innerHTML = '<article class="card"><p>Choose TWO sources. (1) A <strong>carefully emphasized claim</strong> supports the argument. (2) A <a href="https://example.org/source">source link</a> offers a different perspective. For EACH source, explain what its words show.</p></article>';
      const before = host.textContent;
      window.BH_MODULE_READING.enhance(host);
      return { before, after: host.textContent, emphasis: host.querySelector('strong').textContent, href: host.querySelector('a').getAttribute('href') };
    });
    assert.equal(rich.after, rich.before, 'inline-rich text survives range cloning');
    assert.equal(rich.emphasis, 'carefully emphasized claim');
    assert.equal(rich.href, 'https://example.org/source');
    await page.locator('#skill-builder-response').fill('My saved draft is unchanged by the reading layout.');
    await page.evaluate(() => window.openModule('source'));
    await page.evaluate(() => window.openModule('skill'));
    assert.equal(await page.locator('#skill-builder-response').inputValue(), 'My saved draft is unchanged by the reading layout.');
    if (process.env.BH_READING_SHOTS) {
      fs.mkdirSync(process.env.BH_READING_SHOTS, { recursive: true });
      const showTask = () => {
        const panel = document.querySelector('#pop-modal .pop-panel');
        const task = document.querySelector('.prompt-box');
        const header = document.querySelector('#pop-modal .pop-header');
        panel.scrollTop += task.getBoundingClientRect().top - header.getBoundingClientRect().bottom - 16;
      };
      await page.evaluate(showTask);
      await page.screenshot({ path: path.join(process.env.BH_READING_SHOTS, 'module-5-1-desktop.png') });
      await page.setViewportSize({ width: 390, height: 950 });
      await page.evaluate(showTask);
      await page.screenshot({ path: path.join(process.env.BH_READING_SHOTS, 'module-5-1-mobile.png') });
    }
    assert.deepEqual(errors, [], 'no new page errors');
    console.log('PASS Topic 5.1: three source cards, separate analysis/thesis directions, exact wording and saved draft');
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
