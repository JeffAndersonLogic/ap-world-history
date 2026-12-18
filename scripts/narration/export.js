// Export the same visible chunks the Listen button reads, including its filename.
'use strict';

const { chromium } = require('playwright-core');
const { VOLUMES } = require('../build-ebook');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

(async () => {
  const volume = VOLUMES.find(item => item.id === process.argv[2]);
  if (!volume) throw Error('Unknown eBook volume');
  const browser = await chromium.launch({ executablePath: process.env.PW_CHROME });
  try {
    const page = await browser.newPage();
    await page.route(/^https?:/, route => route.abort());
    await page.goto(pathToFileURL(path.resolve(__dirname, '../..', volume.outputFile)).href);
    const sections = await page.locator('[data-listenable]').evaluateAll(nodes => nodes.map(node => {
      const chunks = window.BeHistoricalRecording.transcript(node);
      return { name: window.BeHistoricalRecording.filename(node, chunks), chunks };
    }));
    if (!sections.length || sections.some(s => !s.chunks.length) ||
        new Set(sections.map(s => s.name)).size !== sections.length) throw Error('Incomplete transcript');
    console.log(JSON.stringify(sections));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
