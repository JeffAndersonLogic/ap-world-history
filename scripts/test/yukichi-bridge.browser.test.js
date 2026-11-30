#!/usr/bin/env node
'use strict';

// Exercise the actual lesson buttons. Never contact MagicSchool or send test
// drafts to a vendor: clipboard and new-tab operations are controlled locally.
const assert = require('assert/strict');
const fs = require('fs');
const path = require('path');
const http = require('http');
let chromium;
try { ({ chromium } = require('playwright-core')); }
catch (_) { console.error('Install playwright-core to run the Yukichi browser contract.'); process.exit(2); }

const ROOT = path.resolve(__dirname, '../..');
const ROOM = 'https://student.magicschool.ai/s/login?joinCode=SHUfAQ';
const DRAFT = 'My first claim needs a clearer reason.\nI will choose the evidence myself. </textarea><script>window.injected = true</script>';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' };
const server = http.createServer((req, res) => {
  const file = path.resolve(ROOT, '.' + decodeURIComponent(req.url.split('?')[0]));
  if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.writeHead(404); res.end(); return;
  }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

function verifyMessage(message, expected, draft) {
  assert.ok(message.includes('Writing move: ' + expected.move), 'writing move is present');
  assert.ok(message.includes(expected.question), 'complete assignment is present');
  assert.ok(message.includes('My draft:\n' + draft), 'current draft is preserved verbatim');
  if (expected.passage) {
    assert.ok(message.includes(expected.passage), 'source passage is present');
    assert.ok(message.includes(expected.attribution), 'source attribution is present');
  }
}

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
    await page.addInitScript(() => {
      window.copiedMessages = [];
      window.openedTabs = [];
      window.copyMode = 'ok';
      window.popupBlocked = false;
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: {
        writeText(text) {
          if (window.copyMode === 'throw') throw new Error('Clipboard unavailable');
          if (window.copyMode === 'reject') return Promise.reject(new Error('Clipboard denied'));
          window.copiedMessages.push(text);
          return Promise.resolve();
        }
      } });
      window.open = (url, target) => {
        const record = { url, target, navigatedTo: '', closed: false };
        window.openedTabs.push(record);
        if (window.popupBlocked) return null;
        return {
          closed: false, opener: window,
          location: { replace: next => { record.navigatedTo = next; } },
          close: () => { record.closed = true; }
        };
      };
    });

    for (const topic of ['5-1', '5-2', '5-3']) {
      const file = fs.readdirSync(path.join(ROOT, 'unit-5')).find(f => f.startsWith('lesson-' + topic + '-') && f.endsWith('.html'));
      await page.goto(base + '/unit-5/' + file, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('#module-grid .module-card');
      for (const [module, id] of [['skill', 'skill-builder-response'], ['source', 'primary-source-response']]) {
        await page.evaluate(m => window.openModule(m), module);
        const button = page.locator('#' + id + '-yukichi-button');
        await button.waitFor({ state: 'visible' });
        const before = await page.evaluate(() => window.openedTabs.length);
        await button.click();
        assert.equal(await page.evaluate(() => window.openedTabs.length), before, 'blank draft never opens a room');
        assert.equal(await page.locator('#' + id).evaluate(el => el === document.activeElement), true);

        const expected = await page.evaluate(slot => {
          const source = slot === 'primary-source-response';
          const task = source ? window.BEHISTORICAL_LESSON.primarySource : window.BEHISTORICAL_LESSON.skillBuilder;
          const text = value => {
            const el = document.createElement('div');
            el.innerHTML = String(value || '').replace(/<br\s*\/?\s*>|<\/p>/gi, '\n');
            return el.textContent.replace(/\*\*(.*?)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1').trim();
          };
          return {
            move: window.BEHISTORICAL_WRITING_MOVES[task.writingMove.id].name,
            question: text(task.responsePrompt || (source ? task.questions.join('\n') : task.prompt)),
            passage: source ? text(task.text) : '',
            attribution: source ? text(task.attribution) : '',
            model: (task.writingMove.example || {}).strong || ''
          };
        }, id);
        await page.locator('#' + id).fill(DRAFT);
        await button.click();
        await page.waitForFunction(slot => document.getElementById(slot + '-yukichi-status').textContent.startsWith('Message copied.'), id);
        const message = await page.evaluate(() => window.copiedMessages.at(-1));
        // Negative controls show these assertions reject missing draft/source
        // context, rather than trusting a guard that has only ever passed.
        assert.throws(() => verifyMessage(message.replace(DRAFT, ''), expected, DRAFT));
        if (expected.passage) assert.throws(() => verifyMessage(message.replace(expected.passage, ''), expected, DRAFT));
        verifyMessage(message, expected, DRAFT);
        if (expected.model) assert.ok(!message.includes(expected.model), 'authored model answer stays out of coaching message');
        assert.equal(await page.evaluate(() => window.openedTabs.at(-1).navigatedTo), ROOM);
        assert.equal(await page.evaluate(() => window.injected), undefined, 'draft markup is never executed');
        assert.equal(await page.locator('a', { hasText: 'Open Yukichi' }).getAttribute('href'), ROOM);

        // Leaving immediately must preserve the draft, before autosave fires.
        await page.evaluate(() => window.openModule('checkpoint1'));
        assert.equal(await page.locator('[id$="-yukichi-button"]').count(), 0);
        assert.equal(await page.locator('button', { hasText: 'Build My AI Coach Prompt' }).count(), 0);
        await page.evaluate(m => window.openModule(m), module);
        assert.equal(await page.locator('#' + id).inputValue(), DRAFT);
        const revised = 'My revised answer connects a specific example to my claim.';
        await page.locator('#' + id).fill(revised);
        const work = await page.evaluate(() => window.collectLessonWork());
        assert.equal(work.find(row => row.id === id).text, revised);
        assert.ok(!work.some(row => /yukichi/.test(row.id)), 'coaching message never becomes a Canvas response');
        console.log('PASS ' + topic + ' ' + module + ': complete message, safe copy/open, draft return and revised Canvas capture');
      }
    }

    const id = 'primary-source-response';
    for (const mode of ['reject', 'throw', 'missing']) {
      await page.evaluate(m => {
        window.copyMode = m;
        if (m === 'missing') Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined });
        window.openedTabs = [];
      }, mode);
      await page.locator('#' + id + '-yukichi-button').click();
      await page.waitForFunction(slot => document.getElementById(slot + '-yukichi-details').open, id);
      assert.ok((await page.locator('#' + id + '-yukichi-preview').inputValue()).includes('My revised answer'));
      assert.ok((await page.evaluate(() => window.openedTabs)).every(tab => tab.closed), 'clipboard failure leaves no blank tab');
      assert.equal(await page.locator('#' + id + '-yukichi-button').isEnabled(), true);
      await page.evaluate(slot => { document.getElementById(slot + '-yukichi-details').open = false; }, id);
      console.log('PASS clipboard ' + mode + ': selectable message and normal room link remain');
    }

    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#module-grid .module-card');
    await page.evaluate(() => { window.openModule('source'); window.popupBlocked = true; });
    await page.locator('#' + id + '-yukichi-button').click();
    await page.waitForFunction(slot => document.getElementById(slot + '-yukichi-status').textContent.startsWith('Message copied. Click Open Yukichi'), id);
    assert.ok((await page.evaluate(() => window.copiedMessages.at(-1))).includes('My revised answer'));
    console.log('PASS blocked popup: message copied and normal room link offered');

    await page.evaluate(() => window.openModule('checkpoint2'));
    assert.equal(await page.locator('[id$="-yukichi-button"]').count(), 0);
    assert.ok((await page.locator('a', { hasText: 'Open AI Coach' }).getAttribute('href')).includes('czwb9Q'));
    await page.evaluate(() => { window.BHClassroom.currentClassroom = () => 'kelly'; window.openModule('source'); });
    assert.equal(await page.locator('[id$="-yukichi-button"]').count(), 0, 'Kelly is not sent to Jeff\'s room');
    await page.evaluate(() => { window.BHClassroom.currentClassroom = () => ''; delete window.BEHISTORICAL_LESSON.primarySource.writingMove; window.openModule('source'); });
    assert.equal(await page.locator('[id$="-yukichi-button"]').count(), 0, 'un-authored moves do not get a generic coaching task');
    assert.deepEqual(errors, [], 'no page errors');
    console.log('PASS checkpoint routing and named-classroom boundaries');

    // Also exercise the browser's real clipboard and popup APIs once, with the
    // destination fulfilled locally. No draft or request reaches MagicSchool.
    const real = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
    await real.route('**/*', route => {
      const url = route.request().url();
      if (url.startsWith(base + '/')) return route.continue();
      if (url === ROOM) return route.fulfill({ contentType: 'text/html', body: '<title>Local room stand-in</title>' });
      return route.abort();
    });
    const realPage = await real.newPage();
    const file = fs.readdirSync(path.join(ROOT, 'unit-5')).find(f => f.startsWith('lesson-5-1-') && f.endsWith('.html'));
    await realPage.goto(base + '/unit-5/' + file, { waitUntil: 'domcontentloaded' });
    await realPage.waitForSelector('#module-grid .module-card');
    await realPage.evaluate(() => window.openModule('skill'));
    await realPage.locator('#skill-builder-response').fill('My independent draft before feedback.');
    const popupPromise = realPage.waitForEvent('popup');
    await realPage.locator('#skill-builder-response-yukichi-button').click();
    const popup = await popupPromise;
    await popup.waitForURL(ROOM);
    assert.equal(await popup.evaluate(() => window.opener), null);
    await realPage.bringToFront();
    assert.ok((await realPage.evaluate(() => navigator.clipboard.readText())).includes('My independent draft before feedback.'));
    await real.close();
    console.log('PASS real browser clipboard and new tab, with vendor request intercepted locally');
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
