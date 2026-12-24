#!/usr/bin/env node
/**
 * evidence-text-card.test.js
 *
 * An Evidence Lab card whose evidence is words draws them as a plate
 * (assets/js/behistorical-evidence-text-card.js). The plate holds a fixed number
 * of lines and drops the rest, and until 2026-12-24 it dropped them without a
 * mark: eleven cards on seven lessons lost the end of the quotation students
 * were asked about.
 *
 * This runs the real module on every lesson and compares the words it drew with
 * the words the author wrote. Offline, no dependencies.
 */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..', '..');
const DATA = path.join(ROOT, 'assets', 'data');
const MODULE = fs.readFileSync(path.join(ROOT, 'assets/js/behistorical-evidence-text-card.js'), 'utf8');
const squash = v => String(v).replace(/\s+/g, '');
const unesc = v => v.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');

let failed = 0, drawn = 0;
const check = (name, ok, detail) => { if (!ok) { failed++; console.log(`  FAIL  ${name}${detail ? `: ${detail}` : ''}`); } return ok; };

/** What the plate dropped, or '' when it drew every word. */
function lost(card) {
  const window = { BEHISTORICAL_LESSON: { images: [card] } };
  vm.runInNewContext(MODULE, { window, encodeURIComponent });
  const svg = decodeURIComponent(String(card.url || '').replace(/^data:image\/svg\+xml;charset=UTF-8,/, ''));
  const body = (svg.match(/<text font-family="Georgia[^>]*fill="#2B2F31">([\s\S]*?)<\/text>/) || [])[1];
  if (body === undefined) return 'no plate drawn';
  const got = squash(unesc(body.replace(/<[^>]+>/g, ''))), want = squash(card.sourceText0.join(' '));
  return got === want ? '' : `drew ${got.length} of ${want.length} letters, ending "${got.slice(-30)}"`;
}
const cardOf = sourceText => ({ title: 'T', label: 'L', sourceText, sourceText0: sourceText });

console.log('Evidence Lab text cards');
check('control: an excerpt too long for the plate is caught', lost(cardOf([Array(400).fill('empire').join(' ')])) !== '');
check('control: an excerpt that fits passes', lost(cardOf(['A short line.'])) === '');

for (const f of fs.readdirSync(DATA).filter(n => /^lesson-\d+-\d+-renderer-config\.js$/.test(n)).sort()) {
  const id = f.replace('-renderer-config.js', '');
  const data = fs.readdirSync(DATA).find(n => n.startsWith(`${id}-`) && !/renderer-config|standards-addon/.test(n));
  const el = () => ({ style: {}, setAttribute() {}, appendChild() {} });
  const ctx = { window: {}, document: { addEventListener() {}, getElementById: () => null, querySelectorAll: () => [], querySelector: () => null,
    createElement: el, head: { appendChild() {} }, body: { appendChild() {} } } };
  for (const n of [data, f].filter(Boolean)) vm.runInNewContext(fs.readFileSync(path.join(DATA, n), 'utf8'), ctx);
  const lesson = Object.values(ctx.window).find(v => v && v.meta && v.meta.topic) || {};
  for (const c of lesson.images || []) {
    if (c.url || !(c.sourceText || []).length) continue;
    drawn++;
    const problem = lost({ ...c, sourceText0: Array.from(c.sourceText) });
    check(`${id}, "${c.title}"`, !problem, problem);
  }
}
check('the check found text cards to look at', drawn > 0);
console.log(failed ? `  ${failed} failed` : `  PASS  ${drawn} text cards draw every word they were given`);
process.exit(failed ? 1 : 0);
