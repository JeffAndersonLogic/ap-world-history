#!/usr/bin/env node
/*
 * Build teacher/day-plans.html, the teacher-only plans for the paired-lesson
 * days of the January 2027 pilot, from scripts/lib/day-plans.js.
 *
 * A teacher surface, like the Run of Show pages: linked from the command
 * center (and from its Today panel on the day itself), never from a student
 * page, and rebuilt rather than hand-edited (`--check` is in the offline
 * suite through scripts/test/readings-reproducible.test.js).
 *
 * The opener's slides are named by phase id. This script reads each one's
 * slide number, title and Key Concept out of the deck's own data file, so a
 * deck edit can never leave the plan pointing at the wrong slide: a phase that
 * is gone fails the build.
 *
 * Exports `planProblems` (scripts/test/day-plans.test.js runs it against
 * broken plans) and `todayEntries` (scripts/build-teacher-index.js embeds them
 * so the Today panel can link the plan), and guards the run with
 * `require.main`, the same reason build-run-of-show.js does.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { DAY_PLANS } = require('./lib/day-plans');
const { dayDisplay } = require('./lib/combined-lessons');
const { COHORTS } = require('./lib/cohorts');

const ROOT = path.join(__dirname, '..');
const OUT = 'day-plans.html';

function loadSchedule() {
  const box = { window: {} };
  vm.createContext(box);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets', 'data', 'announcements-schedule.js'), 'utf8'), box);
  return box.window.BEHISTORICAL_SCHEDULE;
}

// A Teaching OS deck's slides: its asset files first, then its base, the
// order the deck pages load them in.
function loadDeck(baseRel) {
  const box = { window: {}, console: { log() {}, warn() {}, error() {} }, encodeURIComponent, decodeURIComponent };
  vm.createContext(box);
  const prefix = baseRel.replace(/-teaching-base\.js$/, '');
  for (const rel of [`${prefix}-visual-assets.js`, `${prefix}-presentation-assets.js`, baseRel]) {
    const file = path.join(ROOT, rel);
    if (fs.existsSync(file)) vm.runInContext(fs.readFileSync(file, 'utf8'), box, { filename: rel });
  }
  return box.window.BEHISTORICAL_TEACHING;
}

/* Everything the plan can get wrong without a page looking wrong. `ctx` holds
   the schedule days and the decks, so the test can hand it broken ones. */
function planProblems(plan, ctx) {
  const out = [];
  const say = m => out.push(`${plan.id}: ${m}`);
  const cohorts = Object.keys(plan.days || {});
  if (!cohorts.length) say('names no schedule days');
  for (const c of cohorts) {
    const day = (ctx.days || []).find(d => d.date === plan.days[c]);
    if (!day) { say(`the schedule has no class day on ${plan.days[c]}`); continue; }
    if (day.cohort !== c) say(`${plan.days[c]} is a ${day.cohort} day in the schedule, not ${c}`);
    if (String(day.topic) !== plan.lesson.topic || String(day.opensWith || '') !== String(plan.lesson.opensWith || '')) {
      say(`${plan.days[c]} teaches ${day.topic}${day.opensWith ? ` opened by ${day.opensWith}` : ''} in the schedule, not what this plan says`);
    }
    const p = plan.plans && plan.plans[c];
    if (!p) { say(`no ${c} plan`); continue; }
    const sum = p.steps.reduce((n, s) => n + s.minutes, 0);
    if (sum !== p.minutes) say(`the ${c} steps add up to ${sum} minutes, not its ${p.minutes}`);
    const work = p.steps.find(s => s.activity === 'worktime');
    const required = (day.modules || []).map(m => String(m).padStart(2, '0')).filter(m => m !== '02');
    if (!work) say(`the ${c} plan has no Work Time`);
    else for (const m of required) if (!work.label.includes(m)) say(`the ${c} Work Time does not name Module ${m}, which the schedule requires`);
    if (required.length && (day.modules || []).includes('02') && !p.steps.some(s => s.activity === 'first10')) say(`the ${c} plan has no First & 10`);
  }
  const acts = c => ((plan.plans[c] || {}).steps || []).map(s => s.activity).join(',');
  if (cohorts.length > 1 && cohorts.some(c => acts(c) !== acts(cohorts[0]))) {
    say(`the rooms do not run the same activities (${cohorts.map(c => `${c}: ${acts(c)}`).join('; ')})`);
  }
  if (plan.plans.green && plan.plans.silver) {
    const w = c => (plan.plans[c].steps.find(s => s.activity === 'worktime') || {}).minutes || 0;
    const r = c => (plan.plans[c].steps.find(s => s.activity === 'first10') || {}).minutes || 0;
    if (w('silver') < w('green')) say(`Silver's Work Time (${w('silver')}) is shorter than Green's (${w('green')}); students' writing time is protected`);
    if (r('silver') < r('green')) say(`Silver's First & 10 (${r('silver')}) is shorter than Green's (${r('green')}); students' reading time is protected`);
  }
  if (plan.opener) {
    const deck = ctx.decks[plan.opener.deck.base];
    if (!deck) say(`the opener's deck ${plan.opener.deck.base} did not load`);
    else for (const s of plan.opener.slides) {
      if (!deck.slides.some(x => x.phase === s.phase)) say(`the ${plan.opener.deck.topic} deck has no slide with phase "${s.phase}"`);
    }
  }
  for (const text of planText(plan)) {
    if (/[–—]/.test(text)) say(`a dash in "${text.slice(0, 50)}"; the house style uses commas`);
  }
  return out;
}

function planText(plan) {
  const out = [plan.summary].concat(plan.notes || []);
  if (plan.opener) out.push(plan.opener.how, plan.opener.bridge, ...plan.opener.slides.flatMap(s => [s.prompt, s.listenFor, s.show, s.backup || '']));
  for (const p of Object.values(plan.plans || {})) for (const s of p.steps) out.push(s.label, s.what, s.slides);
  return out.filter(Boolean);
}

function context() {
  const schedule = loadSchedule();
  const decks = {};
  for (const plan of DAY_PLANS) if (plan.opener) decks[plan.opener.deck.base] = loadDeck(plan.opener.deck.base);
  return { days: schedule.days || [], decks };
}

/* The Today panel's lookup, by date: which plan, and how the day names its
   topics. Read by scripts/build-teacher-index.js. */
function todayEntries(ctx = context()) {
  const out = {};
  for (const plan of DAY_PLANS) {
    for (const [cohort, date] of Object.entries(plan.days)) {
      const day = ctx.days.find(d => d.date === date) || { topic: plan.lesson.topic, opensWith: plan.lesson.opensWith };
      out[date] = { cohort, label: dayDisplay(day).label, href: `${OUT}#${plan.id}` };
    }
  }
  return out;
}

// ── Render ───────────────────────────────────────────────────────────────────
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function longDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d, 12);
  return `${WEEKDAYS[dt.getDay()]}, ${MONTHS[m - 1]} ${d}`;
}

function renderPlan(plan, ctx) {
  const day = ctx.days.find(d => d.date === Object.values(plan.days)[0]) || {};
  const display = dayDisplay(day);
  const deck = plan.opener ? ctx.decks[plan.opener.deck.base] : null;
  const opener = plan.opener ? `
    <section class="dp-block">
      <h3>The opener: a short check on Topic ${esc(plan.opener.deck.topic)}</h3>
      <p>${esc(plan.opener.how)} <a href="${esc(plan.opener.deck.href)}">Open the Topic ${esc(plan.opener.deck.topic)} deck</a>.</p>
      <ol class="dp-opener">
        ${plan.opener.slides.map(s => {
          const n = deck.slides.findIndex(x => x.phase === s.phase);
          const slide = deck.slides[n];
          return `<li>
          <div class="dp-slide">Slide ${n + 1}: <strong>${esc(slide.title)}</strong>${slide.kc ? ` <span class="dp-kc">${esc(slide.kc)}</span>` : ''}</div>
          ${s.prompt ? `<p class="dp-prompt">Ask: &ldquo;${esc(s.prompt)}&rdquo;</p>
          <p><span class="dp-k">Listen for</span> ${esc(s.listenFor)}</p>` : `<p><span class="dp-k">Show</span> ${esc(s.show)}</p>`}
          ${s.backup ? `<p><span class="dp-k">If needed</span> ${esc(s.backup)}</p>` : ''}
        </li>`;
        }).join('\n        ')}
      </ol>
      <p><span class="dp-k">Bridge to ${esc(plan.deck.topic)}</span> ${esc(plan.opener.bridge)}</p>
    </section>` : '';
  const plans = Object.entries(plan.plans).map(([c, p]) => {
    const co = COHORTS[c] || { label: c };
    let at = 0;
    const rows = p.steps.map(s => {
      const from = at; at += s.minutes;
      return `<tr><td class="dp-range">${from} to ${at}</td><td class="dp-min">${s.minutes}</td><td><strong>${esc(s.label)}</strong><br><span class="dp-where">${esc(s.slides)}</span><br>${esc(s.what)}</td></tr>`;
    }).join('\n          ');
    return `
    <section class="dp-block dp-cohort dp-${esc(c)}">
      <h3>${esc(co.label)}, ${esc(longDate(plan.days[c]))}: ${p.minutes} minutes</h3>
      <table>
        <thead><tr><th>Minutes</th><th>Length</th><th>What happens</th></tr></thead>
        <tbody>
          ${rows}
        </tbody>
      </table>
    </section>`;
  }).join('');
  return `
  <article class="dp-plan" id="${esc(plan.id)}">
    <header>
      <div class="dp-eyebrow">${esc(display.label)}</div>
      <h2>${esc(day.topicTitle || display.label)}</h2>
      <p>${esc(plan.summary)} <a href="${esc(plan.deck.href)}">Open the Topic ${esc(plan.deck.topic)} Teaching OS</a>.</p>
    </header>${opener}
    <section class="dp-block">
      <h3>Both rooms</h3>
      <ul>${(plan.notes || []).map(n => `<li>${esc(n)}</li>`).join('')}</ul>
    </section>
    <div class="dp-cohorts">${plans}
    </div>
  </article>`;
}

function renderPage(ctx) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>Paired-Day Plans | BeHistorical Teacher Tools</title>
<style>
:root{--steel:#1A1C1D;--charcoal:#2B2F31;--iron:#5A5F5C;--sand:#D2B48C;--bronze:#8C5A2B;--gold:#C9A46A;--paper:#F5F0E7;--ink:#151718;
--title:'Cinzel','Trajan Pro','Times New Roman',Georgia,serif;--body:'Libre Baskerville',Georgia,serif;--ui:'Montserrat','Segoe UI',system-ui,Arial,sans-serif}
*{box-sizing:border-box}
body{margin:0;background:var(--charcoal);color:var(--paper);font-family:var(--body);font-size:15px;line-height:1.55}
a{color:var(--gold)}
.dp-top{padding:.9rem 1.4rem;background:var(--steel);border-bottom:2px solid var(--bronze);font-family:var(--ui);font-size:.8rem}
.dp-top a{margin-right:1rem}
main{max-width:1100px;margin:0 auto;padding:1.2rem}
h1{font-family:var(--title);color:var(--gold);margin:.4rem 0 .2rem}
.dp-lede{color:var(--sand);font-family:var(--ui);font-size:.85rem;margin:0 0 1rem}
.dp-plan{background:var(--steel);border:1px solid var(--iron);border-radius:8px;padding:1rem 1.2rem;margin:0 0 1.4rem}
.dp-eyebrow{font-family:var(--ui);font-size:.7rem;letter-spacing:.16em;text-transform:uppercase;color:var(--sand)}
h2{font-family:var(--title);margin:.15rem 0 .4rem}
h3{font-family:var(--ui);font-size:.95rem;letter-spacing:.04em;color:var(--gold);margin:0 0 .5rem}
.dp-block{border-top:1px solid var(--iron);padding:.8rem 0}
.dp-opener li{margin:0 0 .8rem}
.dp-slide{font-family:var(--ui);font-size:.85rem}
.dp-kc{font-family:var(--ui);font-size:.7rem;border:1px solid var(--gold);color:var(--gold);border-radius:3px;padding:0 .3rem;margin-left:.3rem}
.dp-prompt{font-size:1.05rem;margin:.3rem 0}
.dp-k{font-family:var(--ui);font-size:.68rem;letter-spacing:.12em;text-transform:uppercase;color:var(--sand);margin-right:.35rem}
.dp-cohorts{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:1rem}
table{width:100%;border-collapse:collapse;font-size:.88rem}
th{font-family:var(--ui);font-size:.68rem;letter-spacing:.1em;text-transform:uppercase;color:var(--sand);text-align:left;border-bottom:1px solid var(--iron);padding:.3rem}
td{vertical-align:top;border-bottom:1px solid #3E4447;padding:.45rem .3rem}
.dp-range,.dp-min{font-family:var(--ui);white-space:nowrap}
.dp-where{font-family:var(--ui);font-size:.75rem;color:var(--sand)}
.dp-green h3::before{content:'\\25CF  G  '}
.dp-silver h3::before{content:'\\25CB  S  '}
@media print{body{background:#fff;color:#000}.dp-plan{background:#fff;border-color:#999}a{color:#000}.dp-top{display:none}h1,h3,.dp-eyebrow,.dp-k,th,.dp-where,.dp-lede{color:#000}}
</style>
</head>
<body>
<nav class="dp-top" aria-label="Teacher tools"><a href="index.html">Teacher command center</a></nav>
<main>
  <h1>Paired-Day Plans</h1>
  <p class="dp-lede">Teacher only. The January 2027 pilot pairs related topics inside the usual routine. Each plan gives the day's opener and a timed plan for each room: Green meets for 90 minutes, Silver for 80. Both rooms do every activity and the same Checkpoint 2.</p>
${DAY_PLANS.map(p => renderPlan(p, ctx)).join('\n')}
</main>
</body>
</html>
`;
}

module.exports = { planProblems, todayEntries, context, OUT, DAY_PLANS };
if (require.main !== module) return;

const ctx = context();
const problems = DAY_PLANS.flatMap(p => planProblems(p, ctx));
if (problems.length) {
  console.error('Day plans not built:');
  for (const p of problems) console.error('  ! ' + p);
  process.exit(1);
}
const html = renderPage(ctx);
const outPath = path.join(ROOT, 'teacher', OUT);
if (process.argv.includes('--check')) {
  const existing = fs.existsSync(outPath) ? fs.readFileSync(outPath, 'utf8') : null;
  if (existing !== html) {
    console.error(`DRIFT: teacher/${OUT} does not match scripts/lib/day-plans.js. Run: node scripts/build-day-plans.js`);
    process.exit(1);
  }
  console.log(`OK: teacher/${OUT}`);
} else {
  fs.writeFileSync(outPath, html);
  console.log(`Wrote teacher/${OUT} (${DAY_PLANS.length} plan${DAY_PLANS.length === 1 ? '' : 's'})`);
}
