#!/usr/bin/env node
'use strict';

/* The slide template contract, offline.
 *
 * assets/js/behistorical-slide-templates.js is the one implementation of the
 * Teaching OS slide templates. It only works if every renderer hands template
 * slides to it and every deck page loads it, and both of those fail silently:
 * a renderer without the hook draws a template slide as its generic fallback,
 * and a page that never loads the library does the same, with every other
 * check green. So this proves, for every deck in DECKS:
 *
 *   - its teacher renderer and the shared student renderer carry the hook
 *   - its teacher wrapper and its student shell load the library
 *   - the student generator passes template data through
 *
 * and, for the library itself:
 *
 *   - every template has a catalog example and every example names a template
 *   - every example renders, with no undefined, NaN or [object Object] leaking
 *   - authored text is escaped
 *   - an AI-generated visual always carries exactly the house label, and no
 *     other wording, however the slide's credit is written
 *   - every design-pixel size in the stylesheet was converted
 *
 * Each structural check is a function, and the negative controls at the end
 * run those same functions against a broken input and require them to fail,
 * so a green here is evidence rather than an assumption.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ROOT = path.resolve(__dirname, '..', '..');
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const exists = rel => fs.existsSync(path.join(ROOT, rel));

let failed = 0;
function check(name, pass, detail = '') {
  console.log(`  ${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
  if (!pass) failed++;
}

const HOOK = 'if(window.BHSlideTemplates&&window.BHSlideTemplates.has(s.kind))return window.BHSlideTemplates.render(s);';
const LIB = 'behistorical-slide-templates.js';
const LABEL = 'Historical Reconstruction - AI Generated';
const OLD_LABELS = ['Illustration (AI-generated)', 'AI GENERATED', 'AI generated', 'AI-Generated)'];

const T = require('../../assets/js/behistorical-slide-templates.js');

/* The checks, as functions of their inputs. */
const definesRenderer = src => /function (render|renderSlide)\(s\)\{/.test(src);
const hasHook = src => src.includes(HOOK);
const loadsLibraryBefore = (src, before) => {
  const i = src.indexOf(LIB);
  return i >= 0 && (!before || i < src.indexOf(before));
};
const leaks = html => ['undefined', 'NaN', '[object Object]'].filter(bad => html.includes(bad));
const aiLabelled = html => html.includes(LABEL) && !OLD_LABELS.some(l => html.includes(l));
const unconverted = css => (css.match(/\d(?:\.\d+)?u\b/g) || []);
// A negative size must become calc(-7*var(--u)). -calc(...) is invalid CSS, so
// the browser drops the declaration and nothing on the page says so.
const badNegatives = css => (css.match(/-calc\(/g) || []);

console.log('\nSlide template contract\n');

check('library exposes its templates', Array.isArray(T.kinds) && T.kinds.length > 0, `${T.kinds.length} kinds`);
check('library label is the house label', T.LABEL === LABEL);
check('PRESENTATION-AUTHORING.md names the same label', read('docs/PRESENTATION-AUTHORING.md').includes('`' + LABEL + '`'));
const stray = unconverted(T.css);
check('every design-pixel size in the stylesheet is converted', stray.length === 0, stray.slice(0, 5).join(' '));
const neg = badNegatives(T.css);
check('every negative design-pixel size is valid CSS', neg.length === 0, `${neg.length} invalid`);

/* Motion (round 12, 2026-12-06). The template stylesheet is scoped by a step
   that prefixes every block with .bht-slide, which turns a keyframe's "from"
   into ".bht-slide from": the animation silently never plays, and the slide
   simply appears whole. That happened to the journey build on its first
   try. So keyframes live only in the motion stylesheet, which is scoped by
   hand, and no keyframe there may carry a selector. */
const mangledKeyframes = css => (css.match(/@keyframes[^{]*\{[^@]*?\.bht-slide\s+(from|to|\d+%)/g) || []);
const keyframesIn = css => (css.match(/@keyframes/g) || []);
check('the scoped stylesheet holds no keyframes (its scoping would break them)', keyframesIn(T.css).length === 0, `${keyframesIn(T.css).length} found`);
check('the motion stylesheet has keyframes, none of them scoped', keyframesIn(T.motionCss || '').length > 0 && mangledKeyframes(T.motionCss).length === 0);
check('every design-pixel size in the motion stylesheet is converted', unconverted(T.motionCss || '').length === 0 && badNegatives(T.motionCss || '').length === 0);

/* Click-by-click (2026-12-06). animate: 'click' must open on the first stop
   alone, with the stepper's state in the markup, and animate: true must not
   pick up any of it. scripts/test/slide-steps.browser.test.js proves the
   pressing works; this proves the markup it presses on. */
const stepJourney = animate => T.render({ kind: 'journey', title: 'x', template: { animate, stops: [{ label: 'a' }, { label: 'b' }, { label: 'c' }], result: 'r' } });
const stepsShape = h => /class="bht-jy steps" data-at="1"[^>]*--at:1/.test(h) && (h.match(/class="st on"/g) || []).length === 1 && (h.match(/class="st"/g) || []).length === 2 && /class="bht-jy-res steps"/.test(h);
check('a click-by-click journey opens on its first stop, result hidden', stepsShape(stepJourney('click')));
check('an auto journey carries no step state', !/steps|data-at/.test(stepJourney(true)));
check('the motion stylesheet hides what is not yet shown', /\.bht-jy\.steps \.st:not\(\.on\)/.test(T.motionCss) && /\.bht-jy-res\.steps:not\(\.on\)/.test(T.motionCss));
check('control: the shape check fails on an auto journey', !stepsShape(stepJourney(true)));
check('control: the shape check fails when every stop shows', !stepsShape(stepJourney('click').replace(/class="st"/g, 'class="st on"')));

/* Examples: both directions. */
const sandbox = { window: {}, encodeURIComponent };
vm.createContext(sandbox);
vm.runInContext(read('teacher/data/slide-template-examples.js'), sandbox);
const EX = sandbox.window.BH_SLIDE_TEMPLATE_EXAMPLES || [];
const exKinds = new Set(EX.map(e => e.slide && e.slide.kind));
const noExample = T.kinds.filter(k => !exKinds.has(k));
const noTemplate = [...exKinds].filter(k => !T.has(k));
check('every template has a catalog example', noExample.length === 0, noExample.join(', '));
check('every catalog example names a real template', noTemplate.length === 0, noTemplate.join(', '));

console.log('\n  Rendering\n');
for (const e of EX) {
  if (!T.has(e.slide.kind)) continue;
  let html = '';
  try { html = T.render(e.slide); } catch (err) { html = ''; check(`${e.slide.kind} renders`, false, err.message); continue; }
  const bad = leaks(html);
  check(`${e.slide.kind} renders cleanly`, html.includes(`data-template="${e.slide.kind}"`) && bad.length === 0, bad.join(', '));
  const json = JSON.stringify(e.slide);
  if (json.includes('"ai":true')) check(`${e.slide.kind} labels its AI image`, aiLabelled(html));
}

/* An empty slide of every kind must still render: a half-written slide in a
   deck is a normal state while a teacher is building. */
const emptyBroken = T.kinds.filter(k => { try { return !T.render({ kind: k }).includes('bht-slide'); } catch (_) { return true; } });
check('every template tolerates a slide with no data yet', emptyBroken.length === 0, emptyBroken.join(', '));

const hostile = T.render({ kind: 'sharpen', eyebrow: '<img src=x onerror=alert(1)>', template: { weak: '<script>alert(1)</script>', strong: '"quoted" & **bold**' } });
check('authored text is escaped', !hostile.includes('<script>') && !hostile.includes('<img src=x') && hostile.includes('<b>bold</b>'));

const credited = T.render({ kind: 'frame-subtitle', template: { line: 'x', visual: { url: 'a.jpg', ai: true, credit: 'Illustration (AI-generated) · old wording' } } });
check('an AI visual shows the house label, never its own credit', aiLabelled(credited));
const source = T.render({ kind: 'frame-subtitle', template: { line: 'x', visual: { url: 'a.jpg', credit: 'Map · BeHistorical visual' } } });
check('a real source keeps its own credit and no AI label', source.includes('Map · BeHistorical visual') && !source.includes(LABEL));
const fitOf = v => (T.render({ kind: 'frame-question', title: 't', template: { visual: v } }).match(/object-fit:(\w+)/) || [])[1];
check('a visual that asks to be shown whole is not cropped', fitOf({ url: 'm.png', fit: 'contain' }) === 'contain');
check('control: a visual that does not ask is cropped to fill', fitOf({ url: 'm.png' }) === 'cover');

/* The note-taker's set (round 21, 2026-12-25). Its one promise is that the
   highlighted words are the notes, so the markup has to come out as a mark in
   every template that takes it, never as raw equals signs; and with
   reveal: 'click' a slide has to open on its first piece alone, with what the
   class is asked to answer already showing. */
const NOTE_KINDS = ['boil-down', 'notebook-page', 'growing-chart', 'sketch-steps', 'margin-codes'];
const REVEAL_KINDS = NOTE_KINDS.filter(k => k !== 'growing-chart');
const exampleOf = k => (EX.find(e => e.slide.kind === k) || {}).slide || { kind: k };
const highlights = h => /<mark>[^<]+<\/mark>/.test(h.replace(/<div class="bht-pen">.*?<\/div>/, '')) && !/==/.test(h);
const opensOnFirst = h => /bht-steps steps" data-at="1"/.test(h) && (h.match(/class="[^"]* st on"/g) || []).length === 1 && (h.match(/class="[^"]* st"/g) || []).length >= 1;
const withReveal = k => { const e = exampleOf(k); return T.render({ ...e, template: { ...e.template, reveal: 'click' } }); };
for (const k of NOTE_KINDS) check(`${k} prints ==words== in the highlighter`, highlights(T.render(exampleOf(k))));
for (const k of REVEAL_KINDS) {
  check(`${k} opens on its first piece when revealed by click`, opensOnFirst(withReveal(k)));
  check(`${k} shows everything when it is not`, !/bht-steps|data-at/.test(T.render({ ...exampleOf(k), template: { ...exampleOf(k).template, reveal: undefined } })));
}
check('a held-back piece is hidden by the stylesheet, its question or event is not', ['bht-bd-rows', 'bht-np-rows', 'bht-sk'].every(c => T.css.includes(`.${c}.steps .st:not(.on) .ink{visibility:hidden}`)) && T.css.includes('.bht-mg.steps .st:not(.on) .ans{visibility:hidden}'));
check('the notebook page prints ___ as a blank', /<i class="bk"/.test(T.render(exampleOf('notebook-page'))));
check('highlighted text is still escaped', T.render({ kind: 'boil-down', template: { core: '==<script>x</script>==' } }).includes('<mark>&lt;script&gt;'));
check('control: raw equals signs are caught', !highlights('<p>==not marked==</p><mark>x</mark>'));
check('control: a slide with no highlighted words is caught', !highlights(T.render({ kind: 'boil-down', template: { sentence: 'plain' } })));
check('control: a slide that shows every piece at once is caught', !opensOnFirst(withReveal('margin-codes').replace(/ st"/g, ' st on"')));

/* Wiring, for every deck. */
const { DECKS } = require('../build-teaching-os-student-decks.js');
console.log('\n  Wiring\n');
const studentRenderer = read('assets/js/behistorical-student-presentation-v1.js');
check('student renderer hands templates to the library', hasHook(studentRenderer));
check('student generator passes template data through', read('scripts/build-teaching-os-student-decks.js').includes('out.template = clone(s.template)'));
for (const deck of DECKS) {
  const key = deck.key.replace('.', '-');
  const pages = [`teacher/topic-${key}-os.html`, `teacher/topic-${key}-story-os.html`].filter(exists).filter(p => definesRenderer(read(p)));
  check(`${deck.key} has a teacher renderer`, pages.length > 0);
  for (const p of pages) check(`${deck.key} ${path.basename(p)} hands templates to the library`, hasHook(read(p)));
  const wrapper = `teacher/data/topic-${key}-teaching.js`;
  check(`${deck.key} teacher wrapper loads the library`, exists(wrapper) && loadsLibraryBefore(read(wrapper)));
  const shell = `unit-2/presentation-topic-${key}-student.html`;
  const shellPath = fs.readdirSync(ROOT).filter(d => /^unit-\d+$/.test(d)).map(d => `${d}/presentation-topic-${key}-student.html`).find(exists) || shell;
  check(`${deck.key} student shell loads the library before the renderer`, exists(shellPath) && loadsLibraryBefore(read(shellPath), 'behistorical-student-presentation-v1.js'));
}

const gallery = 'teacher/slide-templates.html';
check('the catalog page loads the library and its examples', exists(gallery) && read(gallery).includes(LIB) && read(gallery).includes('slide-template-examples.js'));

/* Negative controls: the same checks, fed a broken input, must fail. */
console.log('\n  Negative controls\n');
const sample = read('teacher/topic-2-3-os.html');
check('control: a renderer with the hook removed is caught', hasHook(sample) && !hasHook(sample.replace(HOOK, '')));
const shellSrc = read('unit-2/presentation-topic-2-3-student.html');
const swapped = shellSrc.replace(/<script src="\.\.\/assets\/js\/behistorical-slide-templates\.js"><\/script>/, '') + '<script src="../assets/js/behistorical-slide-templates.js"></script>';
check('control: a shell loading the library after the renderer is caught', loadsLibraryBefore(shellSrc, 'behistorical-student-presentation-v1.js') && !loadsLibraryBefore(swapped, 'behistorical-student-presentation-v1.js'));
check('control: an old AI label is caught', !aiLabelled('<span>Illustration (AI-generated)</span>') && !aiLabelled(`<span>${LABEL}</span><span>AI GENERATED</span>`));
check('control: an unconverted size is caught', unconverted('.x{padding:12u}').length === 1);
check('control: an invalid negative size is caught', badNegatives('.x{left:-calc(8*var(--u))}').length === 1 && badNegatives('.x{left:calc(-8*var(--u))}').length === 0);
check('control: a leak is caught', leaks('<b>undefined</b>').length === 1);
check('control: a scoped keyframe is caught', mangledKeyframes('@keyframes k{.bht-slide from{opacity:0}.bht-slide to{opacity:1}}').length === 1 && mangledKeyframes('@keyframes k{from{opacity:0}to{opacity:1}}').length === 0);
check('control: keyframes in the scoped stylesheet are caught', keyframesIn(T.css + '@keyframes k{to{opacity:1}}').length === 1);

console.log(failed ? `\n${failed} slide template check(s) failed.\n` : '\nSlide templates: all checks passed.\n');
process.exit(failed ? 1 : 0);
