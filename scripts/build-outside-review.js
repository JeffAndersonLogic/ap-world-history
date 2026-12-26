#!/usr/bin/env node
/**
 * build-outside-review.js
 *
 * Builds the three files Jeff takes to a different AI (ChatGPT, Gemini, or a
 * fresh Claude chat) for the outside review that follows the two inside passes
 * (build-topic skill, 9E; Jeff, 2026-12-26).
 *
 *   node scripts/build-outside-review.js 7.2 <out-dir>
 *
 * Writes to <out-dir>:
 *   1-PASTE-THIS-PROMPT.md          the message to paste
 *   2-topic-7-2-text.md             the CED, the unit plan, every surface's text
 *   3-topic-7-2-slides-pictures.pdf every teacher slide, then every page picture
 *   packet/                         the capture they were built from (not for upload)
 *
 * WHY THREE FILES. A chat assistant cannot read this repository or a folder of
 * 24 screenshots, and Jeff should not have to assemble anything. One prompt and
 * two uploads is the whole job.
 *
 * It always recaptures the topic first, so the outside reviewer can never be
 * handed the pages as they were before the last fixes.
 *
 * The outside reviewer gets no story draft, claim ledger or list of earlier
 * findings, for the reason the inside reviewers do not: a reviewer who is told
 * what was found looks there instead of everywhere.
 *
 * Write the output outside the repository: it is review material, never
 * committed. Set BHT_FONT_DIR for the brand fonts, as for the capture script.
 * Not in any suite. Exits 1 if anything a reviewer needs is missing, 2 without
 * playwright-core.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { pathToFileURL } = require('url');

let chromium;
try { ({ chromium } = require('playwright-core')); }
catch (e) { console.error('Needs playwright-core: npm i --no-save playwright-core'); process.exit(2); }

const ROOT = path.resolve(__dirname, '..');
const [topic, outArg] = process.argv.slice(2);
if (!/^\d+\.\d+$/.test(topic || '') || !outArg) {
  console.error('Usage: node scripts/build-outside-review.js <unit.topic> <out-dir>');
  process.exit(1);
}
const OUT = path.resolve(outArg);
if (OUT === ROOT || OUT.startsWith(ROOT + path.sep)) {
  console.error('Write the outside review outside the repository: it is never committed.');
  process.exit(1);
}
const die = msg => { console.error(`Outside review not built: ${msg}`); process.exit(1); };
const read = f => fs.readFileSync(f, 'utf8');
const key = topic.replace('.', '-');
const unit = topic.split('.')[0];
const PACKET = path.join(OUT, 'packet');

const { combinedLesson, allTopics } = require('./lib/combined-lessons');
const comb = combinedLesson(topic);
const topics = comb ? allTopics(comb) : [topic];
const label = comb ? comb.label : `Topic ${topic}`;

fs.mkdirSync(OUT, { recursive: true });
fs.rmSync(PACKET, { recursive: true, force: true });
execFileSync('node', [path.join(__dirname, 'capture-topic-for-review.js'), topic, PACKET], { stdio: 'inherit' });
const packet = name => read(path.join(PACKET, name));

// ---- The CED, from the transcription and nothing else.
const cedFile = path.join(__dirname, 'lib', 'ced-source', `unit-${unit}.js`);
if (!fs.existsSync(cedFile)) die(`no CED source file for Unit ${unit} (scripts/lib/ced-source/unit-${unit}.js)`);
const ced = require(cedFile);
const cedText = topics.map(t => {
  const c = ced.topics[t];
  if (!c) die(`the CED source file has no entry for ${t}`);
  const examples = Object.entries(c.illustrativeExamples || {}).map(([h, v]) => `- ${h}: ${[].concat(v).join('; ')}`);
  return [`### Topic ${t}: ${c.title} (CED p. ${c.page})`, '',
    `- Reasoning process: ${c.reasoningProcess}`,
    `- Suggested skill: ${c.suggestedSkill.code} ${c.suggestedSkill.name}. ${c.suggestedSkill.text}`,
    ...c.learningObjectives.map(l => `- Learning objective (${l.code}): ${l.text}`),
    ...c.keyConcepts.map(k => `- Required Key Concept ${k.code}: ${k.text}`),
    ...(examples.length ? ['', 'Illustrative examples (optional, never required):', ...examples] : [])].join('\n');
}).join('\n\n');

// ---- The unit plan: who teaches what. Its drafting notes are left out.
const section = (text, heading, where) => {
  const at = text.indexOf(`\n## ${heading}`);
  if (at < 0) die(`${where} has no "## ${heading}" section`);
  const end = text.indexOf('\n## ', at + 4);
  return text.slice(at + 1, end < 0 ? undefined : end).trim();
};
const mapFile = path.join(ROOT, 'docs', `UNIT-${unit}-STORY-MAP.md`);
const plan = fs.existsSync(mapFile)
  ? ['Topic by topic', 'Where the truth lives for each module'].map(h => section(read(mapFile), h, path.basename(mapFile)).replace(/^#/gm, '##')).join('\n\n')
  : '(this unit has no story map)';

// ---- The page text. The capture holds visible text, then all text again; keep
// the visible half plus only those lines a student has to open something to see.
// The capture's "all text" also holds the page's scripts, so any line that comes
// from a script or style block in the page's own source is dropped, except a
// sentence stored as data (a scenario keeps its later steps that way).
const squash = s => s.replace(/\s+/g, '').toLowerCase();
const codeLines = files => new Set(files.flatMap(f => [...read(f).matchAll(/<(script|style)\b[^>]*>([\s\S]*?)<\/\1>/g)]
  .flatMap(m => m[2].split('\n').map(squash))));
const pagesNamed = start => fs.readdirSync(path.join(ROOT, `unit-${unit}`)).filter(f => f.startsWith(start) && f.endsWith('.html'))
  .map(f => path.join(ROOT, `unit-${unit}`, f));
const once = (name, files) => {
  const [visible, rest] = packet(name).split(/\n----- ALL TEXT[^\n]*\n/);
  if (rest === undefined) return visible;
  const seen = squash(visible);
  const code = codeLines(files);
  const lines = rest.split('\n');
  const hidden = [...new Set(lines.filter(l => !l.startsWith('[IMG')).map(l => {
    if (!code.has(squash(l))) return l.trim();
    const data = l.match(/^\s*(?:"\w+":\s*)?"((?:[^"\\]|\\.)*)",?\s*$/);
    return data && / .* /.test(data[1]) ? data[1].replace(/\\"/g, '"').replace(/<[^>]+>/g, '') : '';
  }))].filter(l => squash(l).length > 12 && !seen.includes(squash(l)));
  return visible.trim() + (hidden.length ? `\n\n(Text a student sees only after opening or choosing something:)\n${hidden.join('\n')}` : '')
    + '\n' + lines.filter(l => l.startsWith('[IMG')).join('\n');
};

const data = fs.readdirSync(path.join(ROOT, 'assets', 'data')).filter(f => f.startsWith(`lesson-${key}-`) && f.endsWith('.js'))
  .map(f => read(path.join(ROOT, 'assets', 'data', f))).join('\n');
const room = (data.match(/beintheroom\/[^'"?#]+\.html/) || [])[0];

// ---- The slides: projected text, then the notes and credits in plain words.
const slidesFile = path.join(PACKET, 'deck-slides-data.json');
if (!fs.existsSync(slidesFile)) die(`no teacher deck for ${topic}`);
const slides = JSON.parse(read(slidesFile));
const projected = packet('deck-teacher-text.txt').split(/--- teacher slide \d+ ---\n/).slice(1);
const NOTE = { keys: 'Key points', land: 'Say', story: 'Story', ask: 'Ask', listenFor: 'Listen for', ap: 'AP connection', avoid: 'Avoid' };
const flat = v => (Array.isArray(v) ? v.map(flat).join('\n  ') : v && typeof v === 'object' ? Object.values(v).map(flat).join(' | ') : String(v));
const credits = (o, found = []) => {
  if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) {
    if (typeof v === 'string' && /^(credit|caption|alt|source|sourceNote)$/.test(k)) found.push(`${k}: ${v}`);
    else credits(v, found);
  }
  return found;
};
const slideText = slides.map((s, i) => {
  const { notes = {}, ...face } = s;
  return [`### Slide ${i + 1}`, '', '**On the screen:**', (projected[i] || '').trim(),
    '', '**Speaker notes:**', ...Object.entries(notes).filter(([k]) => k !== 'minutes').map(([k, v]) => `- ${NOTE[k] || k}: ${flat(v)}`),
    ...[...new Set(credits(face))].map(c => `- Picture ${c}`)].join('\n');
}).join('\n\n');
const shots = slides.map((_, i) => path.join(PACKET, 'slides', `teacher-${String(i + 1).padStart(2, '0')}.png`));
for (const f of shots) if (!fs.existsSync(f)) die(`missing slide screenshot ${path.basename(f)}`);

// ---- Every local picture on the student pages, once each. Module artwork and
// the logo are decoration, not evidence, so they are left out.
const pictures = new Map();
for (const [file, base] of [['lesson-page.txt', `unit-${unit}`], ['first-and-10.txt', `unit-${unit}`], ['deep-reading.txt', `unit-${unit}`], ['beintheroom.txt', `beintheroom/unit-${unit}`]]) {
  for (const m of packet(file).matchAll(/\[IMG (?:src=)?(\S+?)(?: alt="([^"]*)")?\](?:\nCAPTION: (.*))?/g)) {
    const src = m[1].split(/[?#]/)[0];
    if (!src || /^(https?:|data:)/.test(src) || /module-art|\/brand\/|logo/i.test(src)) continue;
    const abs = src.startsWith('/') ? path.join(ROOT, src) : path.resolve(ROOT, base, src);
    const p = pictures.get(abs) || { alt: '', where: new Set() };
    p.alt = p.alt || m[2] || m[3] || '';
    p.where.add(file.replace('.txt', ''));
    pictures.set(abs, p);
  }
}
const missing = [...pictures.keys()].filter(f => !fs.existsSync(f));
if (missing.length) die(`pictures named on the page are not in the repository:\n  ${missing.join('\n  ')}`);
const pics = [...pictures].map(([file, p], i) => ({ file, id: `P${i + 1}`, alt: p.alt, where: [...p.where].join(', ') }));

const names = { TEXT_FILE: `2-topic-${key}-text.md`, PDF_FILE: `3-topic-${key}-slides-pictures.pdf` };
fs.writeFileSync(path.join(OUT, names.TEXT_FILE), [
  `# ${label}: everything students read and the teacher projects`,
  `## A. What the College Board requires\n\nFrom the ${ced.edition}, quoted exactly.\n\n${cedText}`,
  `## B. The unit plan: which topic teaches what\n\n${plan}`,
  `## C. The lesson page and its ten modules\n\n${packet('lesson-page.txt').trim()}`,
  `## D. The First & 10 reading (every student reads this in class)\n\n${once('first-and-10.txt', pagesNamed(`first-and-10-topic-${key}-`))}`,
  `## E. The deep reading (optional)\n\n${once('deep-reading.txt', pagesNamed(`deep-reading-topic-${key}-`))}`,
  `## F. BeInTheRoom, the role-play scenario\n\n${once('beintheroom.txt', room ? [path.join(ROOT, room)] : [])}`,
  `## G. The slides, with speaker notes\n\n${slideText}`,
  `## H. The Canvas text\n\n${packet('canvas-text.txt').trim()}`,
  `## I. Pictures on the student pages\n\nEach is in the PDF after the slides, under the same number.\n\n${pics.map(p => `- ${p.id}: ${p.alt || '(no description)'} (${path.basename(p.file)}; used in ${p.where})`).join('\n')}`
].join('\n\n') + '\n');

const brief = read(path.join(ROOT, 'docs', 'review-brief-template.md'));
const git = args => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim();
const fill = {
  ...names, LABEL: label, SLIDES: String(slides.length), PICTURES: String(pics.length),
  COMMIT: git(['rev-parse', '--short', 'HEAD']) + (git(['status', '--porcelain', '--untracked-files=no']) ? ' plus uncommitted changes' : ''),
  COMBINED: comb ? `- **This lesson teaches ${topics.join(', ')} together.** A checkpoint a student could finish using only\n  one of them is a defect, and so is the internal number ${topic} shown to a student.\n` : '',
  DEFECTS: section(brief, 'What counts as a defect', 'review-brief-template.md'),
  REPORT: section(brief, 'What to report', 'review-brief-template.md')
};
const prompt = read(path.join(ROOT, 'docs', 'outside-review-prompt-template.md'))
  .replace(/^<!--[\s\S]*?-->\n/, '')
  .replace(/\{\{(\w+)\}\}/g, (_, k) => { if (!(k in fill)) die(`the prompt template asks for an unknown {{${k}}}`); return fill[k]; });
fs.writeFileSync(path.join(OUT, '1-PASTE-THIS-PROMPT.md'), prompt);

// ---- The PDF. Each image is redrawn at reading size first, so the file stays
// small enough for any assistant's upload limit.
(async () => {
  const exe = process.env.PW_CHROME || (fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined);
  const browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const shell = path.join(PACKET, 'pdf.html');
  fs.writeFileSync(shell, '<!DOCTYPE html><meta charset="utf-8"><style>@page{size:13.333in 7.9in;margin:0}body{margin:0;font:15px Arial,sans-serif}'
    + 'section{height:7.9in;width:13.333in;overflow:hidden;break-after:page;display:flex;flex-direction:column}section:last-child{break-after:auto}'
    + 'p{margin:0;padding:.08in .2in;height:.24in;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}img{flex:1;min-height:0;object-fit:contain}</style><body>');
  const page = await browser.newPage();
  await page.goto(pathToFileURL(shell).href);
  const items = [...shots.map((f, i) => ({ url: pathToFileURL(f).href, label: `Slide ${i + 1}` })),
    ...pics.map(p => ({ url: pathToFileURL(p.file).href, label: `Picture ${p.id}: ${p.alt}` }))];
  const failed = await page.evaluate(async items => {
    const bad = [];
    for (const it of items) {
      const img = new Image();
      img.src = it.url;
      try { await img.decode(); } catch (e) { bad.push(it.label); continue; }
      const k = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      const s = document.createElement('section'), p = document.createElement('p'), o = new Image();
      p.textContent = it.label; o.src = c.toDataURL('image/jpeg', 0.85); await o.decode();
      s.append(p, o); document.body.append(s);
    }
    return bad;
  }, items);
  if (failed.length) { await browser.close(); die(`these pictures would not open: ${failed.join('; ')}`); }
  const pdf = path.join(OUT, names.PDF_FILE);
  await page.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true });
  await browser.close();
  const pages = (fs.readFileSync(pdf, 'latin1').match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
  if (pages !== items.length) die(`the PDF has ${pages} pages for ${items.length} slides and pictures`);
  const size = f => `${(fs.statSync(path.join(OUT, f)).size / 1048576).toFixed(1)} MB`;
  console.log(`${label}: outside review ready in ${OUT}\n  1-PASTE-THIS-PROMPT.md\n  ${names.TEXT_FILE} (${size(names.TEXT_FILE)})\n  ${names.PDF_FILE} (${slides.length} slides, ${pics.length} pictures, ${size(names.PDF_FILE)})`);
})().catch(e => { console.error(e); process.exit(1); });
