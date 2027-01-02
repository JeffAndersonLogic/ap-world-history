#!/usr/bin/env node
'use strict';

/*
 * Generate the student-facing companions for the data-driven Teaching OS.
 * Teacher base + presentation-assets files are the source of truth.
 * Teacher-only notes and preflight slides are stripped; authored projected content is preserved.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { combinedLesson } = require('./lib/combined-lessons');

const ROOT = path.join(__dirname, '..');

const DECKS = [
  {
    key: '2.1',
    sources: [
      'teacher/data/topic-2-1-teaching-base.js',
      'teacher/data/topic-2-1-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-2-1-student.js',
    backUrl: 'lesson-2-1-silk-roads.html#lecture'
  },
  {
    key: '2.2',
    sources: [
      'teacher/data/topic-2-2-teaching-base.js',
      'teacher/data/topic-2-2-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-2-2-student.js',
    backUrl: 'lesson-2-2-mongol-empire.html#lecture'
  },
  {
    key: '2.3',
    sources: [
      'teacher/data/topic-2-3-teaching-base.js',
      'teacher/data/topic-2-3-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-2-3-student.js',
    backUrl: 'lesson-2-3-indian-ocean.html#lecture'
  },
  {
    key: '2.4',
    sources: [
      'teacher/data/topic-2-4-teaching-base.js',
      'teacher/data/topic-2-4-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-2-4-student.js',
    backUrl: 'lesson-2-4-trans-saharan.html#lecture'
  },
  {
    key: '2.5',
    sources: [
      'teacher/data/topic-2-5-teaching-base.js',
      'teacher/data/topic-2-5-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-2-5-student.js',
    backUrl: 'lesson-2-5-cultural-consequences.html#lecture'
  },
  {
    key: '2.6',
    sources: [
      'teacher/data/topic-2-6-teaching-base.js',
      'teacher/data/topic-2-6-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-2-6-student.js',
    backUrl: 'lesson-2-6-environmental-consequences.html#lecture'
  },
  {
    key: '2.7',
    sources: [
      'teacher/data/topic-2-7-teaching-base.js',
      'teacher/data/topic-2-7-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-2-7-student.js',
    backUrl: 'lesson-2-7-comparison.html#lecture'
  },
  {
    key: '3.1',
    sources: [
      'teacher/data/topic-3-1-teaching-base.js',
      'teacher/data/topic-3-1-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-3-1-student.js',
    backUrl: 'lesson-3-1-empires-expand.html#lecture'
  },
  {
    key: '3.2',
    sources: [
      'teacher/data/topic-3-2-teaching-base.js',
      'teacher/data/topic-3-2-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-3-2-student.js',
    backUrl: 'lesson-3-2-empires-administration.html#lecture'
  },
  {
    key: '3.3',
    sources: [
      'teacher/data/topic-3-3-teaching-base.js',
      'teacher/data/topic-3-3-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-3-3-student.js',
    backUrl: 'lesson-3-3-belief-systems.html#lecture'
  },
  {
    key: '3.4',
    sources: [
      'teacher/data/topic-3-4-teaching-base.js',
      'teacher/data/topic-3-4-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-3-4-student.js',
    backUrl: 'lesson-3-4-comparison.html#lecture'
  },
  {
    key: '4.1',
    sources: [
      'teacher/data/topic-4-1-teaching-base.js',
      'teacher/data/topic-4-1-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-4-1-student.js',
    backUrl: 'lesson-4-1-technological-innovations.html#lecture'
  },
  {
    key: '4.2',
    sources: [
      'teacher/data/topic-4-2-teaching-base.js',
      'teacher/data/topic-4-2-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-4-2-student.js',
    backUrl: 'lesson-4-2-exploration.html#lecture'
  },
  {
    key: '4.3',
    sources: [
      'teacher/data/topic-4-3-teaching-base.js',
      'teacher/data/topic-4-3-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-4-3-student.js',
    backUrl: 'lesson-4-3-columbian-exchange.html#lecture'
  },
  {
    key: '4.4',
    sources: [
      'teacher/data/topic-4-4-teaching-base.js',
      'teacher/data/topic-4-4-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-4-4-student.js',
    backUrl: 'lesson-4-4-maritime-empires-established.html#lecture'
  },
  {
    key: '4.5',
    sources: [
      'teacher/data/topic-4-5-teaching-base.js',
      'teacher/data/topic-4-5-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-4-5-student.js',
    backUrl: 'lesson-4-5-maritime-empires-maintained.html#lecture'
  },
  {
    key: '4.6',
    sources: [
      'teacher/data/topic-4-6-teaching-base.js',
      'teacher/data/topic-4-6-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-4-6-student.js',
    backUrl: 'lesson-4-6-internal-external-challenges.html#lecture'
  },
  {
    key: '4.7',
    sources: [
      'teacher/data/topic-4-7-teaching-base.js',
      'teacher/data/topic-4-7-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-4-7-student.js',
    backUrl: 'lesson-4-7-changing-social-hierarchies.html#lecture'
  },
  {
    key: '4.8',
    sources: [
      'teacher/data/topic-4-8-teaching-base.js',
      'teacher/data/topic-4-8-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-4-8-student.js',
    backUrl: 'lesson-4-8-continuity-and-change.html#lecture'
  },
  {
    key: '5.1',
    sources: [
      'teacher/data/topic-5-1-teaching-base.js',
      'teacher/data/topic-5-1-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-5-1-student.js',
    backUrl: 'lesson-5-1-enlightenment.html#lecture'
  },
  {
    key: '5.2',
    sources: [
      'teacher/data/topic-5-2-teaching-base.js',
      'teacher/data/topic-5-2-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-5-2-student.js',
    backUrl: 'lesson-5-2-nationalism-and-revolutions.html#lecture'
  },
  {
    key: '5.3',
    sources: [
      'teacher/data/topic-5-3-teaching-base.js',
      'teacher/data/topic-5-3-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-5-3-student.js',
    backUrl: 'lesson-5-3-industrial-revolution-begins.html#lecture'
  },
  {
    key: '5.4',
    sources: [
      'teacher/data/topic-5-4-teaching-base.js',
      'teacher/data/topic-5-4-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-5-4-student.js',
    backUrl: 'lesson-5-4-industrialization-spreads.html#lecture'
  },
  {
    key: '5.5',
    sources: [
      'teacher/data/topic-5-5-teaching-base.js',
      'teacher/data/topic-5-5-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-5-5-student.js',
    backUrl: 'lesson-5-5-technology-of-industrialization.html#lecture'
  },
  {
    key: '5.6',
    sources: [
      'teacher/data/topic-5-6-teaching-base.js',
      'teacher/data/topic-5-6-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-5-6-student.js',
    backUrl: 'lesson-5-6-industrialization-government-and-society.html#lecture'
  },
  {
    key: '5.7',
    sources: [
      'teacher/data/topic-5-7-teaching-base.js',
      'teacher/data/topic-5-7-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-5-7-student.js',
    backUrl: 'lesson-5-7-economic-developments-and-innovations.html#lecture'
  },
  {
    // Combined lesson: Topics 5.5 and 5.7 (docs/claude/combined-lessons.md).
    key: '5.57',
    sources: [
      'teacher/data/topic-5-57-teaching-base.js',
      'teacher/data/topic-5-57-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-5-57-student.js',
    backUrl: 'lesson-5-57-power-money-and-markets.html#lecture'
  },
  {
    key: '5.8',
    sources: [
      'teacher/data/topic-5-8-teaching-base.js',
      'teacher/data/topic-5-8-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-5-8-student.js',
    backUrl: 'lesson-5-8-reactions-to-industrial-economy.html#lecture'
  },
  {
    key: '5.9',
    sources: [
      'teacher/data/topic-5-9-teaching-base.js',
      'teacher/data/topic-5-9-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-5-9-student.js',
    backUrl: 'lesson-5-9-society-and-the-industrial-age.html#lecture'
  },
  {
    key: '5.10',
    sources: [
      'teacher/data/topic-5-10-teaching-base.js',
      'teacher/data/topic-5-10-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-5-10-student.js',
    backUrl: 'lesson-5-10-continuity-and-change-in-the-industrial-age.html#lecture'
  },
  {
    // Combined lesson: Topics 5.8 and 5.9, with 5.10 (docs/claude/combined-lessons.md).
    key: '5.89',
    sources: [
      'teacher/data/topic-5-89-teaching-base.js',
      'teacher/data/topic-5-89-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-5-89-student.js',
    backUrl: 'lesson-5-89-industrial-society-and-calls-for-change.html#lecture'
  },
  {
    key: '6.1',
    sources: [
      'teacher/data/topic-6-1-teaching-base.js',
      'teacher/data/topic-6-1-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-6-1-student.js',
    backUrl: 'lesson-6-1-rationales-for-imperialism.html#lecture'
  },
  {
    key: '6.2',
    sources: [
      'teacher/data/topic-6-2-teaching-base.js',
      'teacher/data/topic-6-2-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-6-2-student.js',
    backUrl: 'lesson-6-2-state-expansion.html#lecture'
  },
  {
    // Combined lesson: Topics 6.1 and 6.2 (docs/claude/combined-lessons.md).
    key: '6.12',
    sources: [
      'teacher/data/topic-6-12-teaching-base.js',
      'teacher/data/topic-6-12-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-6-12-student.js',
    backUrl: 'lesson-6-12-reasons-and-roads-to-empire.html#lecture'
  },
  {
    // Combined lesson: Topics 6.4 and 6.5 (docs/claude/combined-lessons.md).
    key: '6.45',
    sources: [
      'teacher/data/topic-6-45-teaching-base.js',
      'teacher/data/topic-6-45-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-6-45-student.js',
    backUrl: 'lesson-6-45-what-the-land-gave-who-set-the-terms.html#lecture'
  },
  {
    // Combined lesson: Topics 6.6 and 6.7, with 6.8 (docs/claude/combined-lessons.md).
    key: '6.67',
    sources: [
      'teacher/data/topic-6-67-teaching-base.js',
      'teacher/data/topic-6-67-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-6-67-student.js',
    backUrl: 'lesson-6-67-people-on-the-move.html#lecture'
  },
  {
    key: '6.3',
    sources: [
      'teacher/data/topic-6-3-teaching-base.js',
      'teacher/data/topic-6-3-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-6-3-student.js',
    backUrl: 'lesson-6-3-indigenous-responses-to-state-expansion.html#lecture'
  },
  {
    key: '6.4',
    sources: [
      'teacher/data/topic-6-4-teaching-base.js',
      'teacher/data/topic-6-4-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-6-4-student.js',
    backUrl: 'lesson-6-4-global-economic-development.html#lecture'
  },
  {
    key: '6.5',
    sources: [
      'teacher/data/topic-6-5-teaching-base.js',
      'teacher/data/topic-6-5-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-6-5-student.js',
    backUrl: 'lesson-6-5-economic-imperialism.html#lecture'
  },
  {
    key: '6.6',
    sources: [
      'teacher/data/topic-6-6-teaching-base.js',
      'teacher/data/topic-6-6-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-6-6-student.js',
    backUrl: 'lesson-6-6-causes-of-migration.html#lecture'
  },
  {
    key: '6.7',
    sources: [
      'teacher/data/topic-6-7-teaching-base.js',
      'teacher/data/topic-6-7-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-6-7-student.js',
    backUrl: 'lesson-6-7-effects-of-migration.html#lecture'
  },
  {
    key: '6.8',
    sources: [
      'teacher/data/topic-6-8-teaching-base.js',
      'teacher/data/topic-6-8-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-6-8-student.js',
    backUrl: 'lesson-6-8-causation-in-the-imperial-age.html#lecture'
  },
  {
    key: '7.1',
    sources: [
      'teacher/data/topic-7-1-teaching-base.js',
      'teacher/data/topic-7-1-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-7-1-student.js',
    backUrl: 'lesson-7-1-shifting-power.html#lecture'
  },
  {
    key: '7.2',
    sources: [
      'teacher/data/topic-7-2-teaching-base.js',
      'teacher/data/topic-7-2-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-7-2-student.js',
    backUrl: 'lesson-7-2-causes-wwi.html#lecture'
  },
  {
    key: '7.3',
    sources: [
      'teacher/data/topic-7-3-teaching-base.js',
      'teacher/data/topic-7-3-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-7-3-student.js',
    backUrl: 'lesson-7-3-conducting-wwi.html#lecture'
  },
  {
    key: '7.4',
    sources: [
      'teacher/data/topic-7-4-teaching-base.js',
      'teacher/data/topic-7-4-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-7-4-student.js',
    backUrl: 'lesson-7-4-interwar-economy.html#lecture'
  },
  {
    key: '7.5',
    sources: [
      'teacher/data/topic-7-5-teaching-base.js',
      'teacher/data/topic-7-5-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-7-5-student.js',
    backUrl: 'lesson-7-5-unresolved-tensions.html#lecture'
  },
  {
    key: '7.8',
    sources: [
      'teacher/data/topic-7-8-teaching-base.js',
      'teacher/data/topic-7-8-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-7-8-student.js',
    backUrl: 'lesson-7-8-mass-atrocities.html#lecture'
  },
  {
    key: '7.9',
    sources: [
      'teacher/data/topic-7-9-teaching-base.js',
      'teacher/data/topic-7-9-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-7-9-student.js',
    backUrl: 'lesson-7-9-causation-global-conflict.html#lecture'
    },
    {
    key: '8.1',
    sources: [
      'teacher/data/topic-8-1-teaching-base.js',
      'teacher/data/topic-8-1-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-8-1-student.js',
    backUrl: 'lesson-8-1-cold-war-stage.html#lecture'
  },
  {
    key: '8.2',
    sources: [
      'teacher/data/topic-8-2-teaching-base.js',
      'teacher/data/topic-8-2-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-8-2-student.js',
    backUrl: 'lesson-8-2-the-cold-war.html#lecture'
  },
  {
    key: '8.3',
    sources: [
      'teacher/data/topic-8-3-teaching-base.js',
      'teacher/data/topic-8-3-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-8-3-student.js',
    backUrl: 'lesson-8-3-effects-cold-war.html#lecture'
  },
  {
    key: '8.4',
    sources: [
      'teacher/data/topic-8-4-teaching-base.js',
      'teacher/data/topic-8-4-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-8-4-student.js',
    backUrl: 'lesson-8-4-spread-of-communism.html#lecture'
  },
  {
    key: '8.5',
    sources: [
      'teacher/data/topic-8-5-teaching-base.js',
      'teacher/data/topic-8-5-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-8-5-student.js',
    backUrl: 'lesson-8-5-decolonization.html#lecture'
  },
  {
    key: '8.6',
    sources: [
      'teacher/data/topic-8-6-teaching-base.js',
      'teacher/data/topic-8-6-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-8-6-student.js',
    backUrl: 'lesson-8-6-newly-independent-states.html#lecture'
  },
  {
    key: '8.7',
    sources: [
      'teacher/data/topic-8-7-teaching-base.js',
      'teacher/data/topic-8-7-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-8-7-student.js',
    backUrl: 'lesson-8-7-global-resistance.html#lecture'
  },
  {
    // Combined lesson: Topics 7.1 and 7.2 (docs/claude/combined-lessons.md).
    key: '7.12',
    sources: [
      'teacher/data/topic-7-12-teaching-base.js',
      'teacher/data/topic-7-12-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-7-12-student.js',
    backUrl: 'lesson-7-12-old-orders-and-rival-powers.html#lecture'
  },
  {
    // Combined lesson: Topics 7.4 and 7.5 (docs/claude/combined-lessons.md).
    key: '7.45',
    sources: [
      'teacher/data/topic-7-45-teaching-base.js',
      'teacher/data/topic-7-45-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-7-45-student.js',
    backUrl: 'lesson-7-45-crisis-and-control-between-the-wars.html#lecture'
  },
  {
    // Combined lesson: Topics 7.6 and 7.7 (docs/claude/combined-lessons.md).
    key: '7.67',
    sources: [
      'teacher/data/topic-7-67-teaching-base.js',
      'teacher/data/topic-7-67-presentation-assets.js'
    ],
    student: 'assets/data/presentations/topic-7-67-student.js',
    backUrl: 'lesson-7-67-a-broken-peace-and-a-total-war.html#lecture'
  }
];

// Teacher decks that exist on disk but are not yet on this pipeline, each with
// the reason. The architecture contract fails on any teacher/topic-X-X-os.html
// that is in neither DECKS nor this list, so a new deck cannot quietly skip the
// student-copy generator the way Topic 2.3 did until 2026-09-22.
const NOT_YET_MIGRATED = [];

function clone(value) {
  return value == null ? value : JSON.parse(JSON.stringify(value));
}

function loadTeaching(deck) {
  const sandbox = { window: {}, console, encodeURIComponent, decodeURIComponent };
  vm.createContext(sandbox);
  for (const rel of deck.sources) {
    const file = path.join(ROOT, rel);
    vm.runInContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: rel });
  }
  const teaching = sandbox.window.BEHISTORICAL_TEACHING;
  if (!teaching || !Array.isArray(teaching.slides)) {
    throw new Error(`${deck.key}: canonical Teaching OS data did not produce slides`);
  }
  return teaching;
}

function publicUrl(url) {
  if (!url) return url;
  // A deck's student shell sits beside its lesson in unit-N/, so a link to a
  // sibling lesson page is made relative to that folder.
  return url.replace(/^\.\.\/unit-\d+\//, '');
}

function publicVisual(v) {
  if (!v || !v.url) return undefined;
  const out = { url: v.url };
  if (v.alt) out.alt = v.alt;
  if (v.credit) out.credit = v.credit;
  return out;
}

function baseStudentSlide(s) {
  const out = {
    kind: s.kind,
    eyebrow: s.eyebrow || '',
    title: s.title || ''
  };
  if (s.subtitle) out.subtitle = s.subtitle;
  if (s.position) out.position = s.position;
  if (s.visual && s.visual.url) out.visual = publicVisual(s.visual);
  if (s.footer) out.footer = s.footer;
  // The CED Key Concept the slide teaches, by code. Projected content: the
  // band is on the board, and its wording comes from assets/data/key-concepts.js.
  if (s.kc) out.kc = s.kc;
  if (Array.isArray(s.steps)) out.steps = clone(s.steps);
  if (Array.isArray(s.cards)) out.cards = clone(s.cards);
  if (Array.isArray(s.nodes)) out.nodes = clone(s.nodes);
  if (s.video) out.video = clone(s.video);
  if (s.action) out.action = { ...clone(s.action), url: publicUrl(s.action.url) };
  // A slide template's own data (assets/js/behistorical-slide-templates.js).
  // It is projected content, like steps and cards, so it passes through whole;
  // teacher notes live in `notes` beside it and never inside it.
  if (s.template && typeof s.template === 'object') out.template = clone(s.template);
  return out;
}

// A slide marked `teacherOnly: true` is taught from the teacher deck but left out
// of the student copy (Jeff, 2026-11-13: the 4.7 casta video is for class only;
// students get the clip from the lesson page's video list instead).
function projectedSlides(teaching) {
  return teaching.slides.filter(src => src.phase !== 'preflight' && !src.teacherOnly);
}

function ensureWhy(slide, text) {
  if (slide.kind !== 'process' || !Array.isArray(slide.steps) || slide.steps.length !== 3) return;
  slide.steps.push({ label: 'WHY', text });
}

function topic21Slides(teaching) {
  return projectedSlides(teaching).map(src => {
    const s = baseStudentSlide(src);
    if (src.kind === 'reconstruction') s.kind = 'hero';
    if (src.kind === 'image') s.kind = 'map';
    if (src.kind === 'prompt' || src.kind === 'question') s.kind = 'prompt';
    ensureWhy(s, 'State why the mechanism changes exchange');
    return s;
  });
}

function topic22Slides(teaching) {
  return projectedSlides(teaching).map(src => {
    const s = baseStudentSlide(src);
    if (src.kind === 'reconstruction') s.kind = 'hero';
    if (src.kind === 'prompt' || src.kind === 'question') s.kind = 'prompt';

    // Remote imagery is intentionally omitted from the public student companion.
    // Local, audited classroom assets remain available.
    if ((s.kind === 'hero' || s.kind === 'map') && s.visual && /^https?:/.test(s.visual.url)) {
      s.kind = 'prompt';
      delete s.visual;
      delete s.position;
    }

    if (src.kind === 'mapCompare') {
      s.kind = 'process';
      delete s.visual;
      s.steps = [
        { label: 'BASELINE', text: 'Long-distance Silk Road exchange already existed' },
        { label: 'CONTINUITY', text: 'Older routes + luxury exchange persisted' },
        { label: 'CHANGE', text: 'Political control + protection increased connectivity' },
        { label: 'WHY', text: 'Shared systems lowered some barriers to movement' }
      ];
    }

    ensureWhy(s, 'Explain why the pattern changed or persisted');
    return s;
  });
}

function topic23Slides(teaching) {
  return projectedSlides(teaching).map(src => {
    const s = baseStudentSlide(src);
    // The teacher page draws a two-column "split" slide the student renderer
    // does not have. Keep what carries the teaching: the steps when there are
    // steps, otherwise the picture with its header and takeaway.
    if (src.kind === 'split') {
      if (Array.isArray(src.steps) && src.steps.length) {
        s.kind = 'process';
        delete s.visual;
      } else {
        s.kind = 'map';
      }
    }
    return s;
  });
}

function topic24Slides(teaching) {
  return projectedSlides(teaching).map(src => baseStudentSlide(src));
}

// Rebuilt on the slide templates 2026-09-25, like 2.4: every projected slide is
// a template or a kind the student renderer draws, so nothing is remapped.
function topic25Slides(teaching) {
  return projectedSlides(teaching).map(src => baseStudentSlide(src));
}

function topic26Slides(teaching) {
  return projectedSlides(teaching).map(src => {
    const s = baseStudentSlide(src);
    if (src.kind === 'image') s.kind = 'map';
    if (src.kind === 'prompt' || src.kind === 'question') s.kind = 'prompt';
    ensureWhy(s, 'Explain how a network moves living things and produces environmental effects');
    return s;
  });
}

function topic27Slides(teaching) {
  return projectedSlides(teaching).map(src => {
    const s = baseStudentSlide(src);
    if (src.kind === 'image') s.kind = 'map';
    if (src.kind === 'prompt' || src.kind === 'question') s.kind = 'prompt';
    return s;
  });
}

function topic31Slides(teaching) {
  return projectedSlides(teaching).map(src => {
    const s = baseStudentSlide(src);
    if (src.kind === 'image') s.kind = 'map';
    if (src.kind === 'prompt' || src.kind === 'question') s.kind = 'prompt';
    return s;
  });
}

function buildDeck(deck) {
  const teaching = loadTeaching(deck);
  const builders = {
    '2.1': topic21Slides,
    '2.2': topic22Slides,
    '2.3': topic23Slides,
    '2.4': topic24Slides,
    '2.5': topic25Slides,
    '2.6': topic26Slides,
    '2.7': topic27Slides,
    '3.1': topic31Slides,
    '3.2': topic31Slides,
    '3.3': topic31Slides,
    '3.4': topic31Slides,
    '4.1': topic31Slides,
    '4.2': topic31Slides,
    '4.3': topic31Slides,
    '4.4': topic31Slides,
    '4.5': topic31Slides,
    '4.6': topic31Slides,
    '4.7': topic31Slides,
    '4.8': topic31Slides,
    '5.1': topic31Slides,
    '5.2': topic31Slides,
    '5.3': topic31Slides,
    '5.4': topic31Slides,
    '5.5': topic31Slides,
    '5.6': topic31Slides,
    '5.7': topic31Slides,
    '5.57': topic31Slides,
    '5.8': topic31Slides,
    '5.9': topic31Slides,
    '5.10': topic31Slides,
    '5.89': topic31Slides,
    '6.1': topic31Slides,
    '6.2': topic31Slides,
    '6.12': topic31Slides,
    '6.45': topic31Slides,
    '7.12': topic31Slides,
    '7.45': topic31Slides,
    '7.67': topic31Slides,
    '6.67': topic31Slides,
    '6.3': topic31Slides,
    '6.4': topic31Slides,
    '6.5': topic31Slides,
    '6.6': topic31Slides,
    '6.7': topic31Slides,
    '6.8': topic31Slides,
    '7.1': topic31Slides,
    '7.2': topic31Slides,
    '7.3': topic31Slides,
    '7.4': topic31Slides,
    '7.5': topic31Slides,
    '7.8': topic31Slides,
    '7.9': topic31Slides,
    '8.1': topic31Slides,
    '8.2': topic31Slides,
    '8.3': topic31Slides,
    '8.4': topic31Slides,
    '8.5': topic31Slides,
    '8.6': topic31Slides,
    '8.7': topic31Slides
  };
  return {
    meta: {
      // meta.topic keys the Key Concept band; a combined lesson also carries
      // its label, which the student renderer prints instead of the internal
      // id (docs/claude/combined-lessons.md).
      topic: `Topic ${deck.key}`,
      ...(combinedLesson(deck.key) ? { label: combinedLesson(deck.key).label } : {}),
      title: teaching.meta.title,
      backUrl: deck.backUrl
    },
    slides: builders[deck.key](teaching)
  };
}

function readExisting(file) {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: file });
  return sandbox.window.BEHISTORICAL_STUDENT_DECK;
}

function diffValues(actual, expected, at = '$', out = []) {
  if (out.length >= 80) return out;
  if (Object.is(actual, expected)) return out;
  const aObj = actual && typeof actual === 'object';
  const eObj = expected && typeof expected === 'object';
  if (!aObj || !eObj || Array.isArray(actual) !== Array.isArray(expected)) {
    out.push(`${at}: actual=${JSON.stringify(actual)} expected=${JSON.stringify(expected)}`);
    return out;
  }
  const keys = new Set([...Object.keys(actual), ...Object.keys(expected)]);
  for (const key of keys) {
    if (out.length >= 80) break;
    const child = Array.isArray(expected) || Array.isArray(actual) ? `${at}[${key}]` : `${at}.${key}`;
    if (!(key in actual)) out.push(`${child}: missing in actual; expected=${JSON.stringify(expected[key])}`);
    else if (!(key in expected)) out.push(`${child}: extra in actual=${JSON.stringify(actual[key])}`);
    else diffValues(actual[key], expected[key], child, out);
  }
  return out;
}

function serialize(deck) {
  return `/* GENERATED by scripts/build-teaching-os-student-decks.js. Do not hand-edit. */\nwindow.BEHISTORICAL_STUDENT_DECK = ${JSON.stringify(deck, null, 2)};\n`;
}

function buildOne(deck, check) {
  const expected = buildDeck(deck);
  const out = path.join(ROOT, deck.student);
  if (check) {
    if (!fs.existsSync(out)) {
      console.log(`  DRIFT  ${deck.student} is missing`);
      return false;
    }
    const actual = readExisting(out);
    const diffs = diffValues(actual, expected);
    if (diffs.length) {
      console.log(`  DRIFT  ${deck.student} does not match canonical Teaching OS data`);
      for (const line of diffs) console.log(`         ${line}`);
      return false;
    }
    console.log(`  ok     ${deck.student} matches canonical Teaching OS data`);
    return true;
  }
  fs.writeFileSync(out, serialize(expected));
  console.log(`  wrote  ${deck.student}`);
  return true;
}

function main() {
  const check = process.argv.includes('--check');
  let ok = true;
  for (const deck of DECKS) {
    try { if (!buildOne(deck, check)) ok = false; }
    catch (err) { console.error(`  FAIL   ${deck.key}: ${err.message}`); ok = false; }
  }
  console.log(ok
    ? `\n${DECKS.length} Teaching OS student deck(s) ${check ? 'match canonical data' : 'built'}.`
    : `\nSome Teaching OS student decks ${check ? 'have drifted' : 'failed to build'}.`);
  if (!ok) process.exit(1);
}

if (require.main === module) main();
module.exports = { DECKS, NOT_YET_MIGRATED, buildDeck };
