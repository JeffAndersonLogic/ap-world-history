# Combined Lessons and Paired Days

Added 2026-12-19, when Jeff decided Spring 2027 condenses Units 5 to 9 by pairing related
topics inside the routine students already know (02 First & 10, 05 Skill Builder, 06
Checkpoint 1, 08 Primary Source, 10 Checkpoint 2, gathered with Gather All My Work into one
Canvas submission). Read this before building a combined lesson, scheduling a paired day, or
changing anything that reads a topic number.

## Two kinds of paired day

- **A paired day on an existing page.** The class works on one existing topic page and opens
  with a short check on another topic. The schedule day carries `opensWith`: Day 1 of the
  January pilot is `topic: '5.6', opensWith: '5.4'`. The page is untouched.
- **A combined lesson.** One new, standard ten-module lesson page whose story covers two CED
  topics, and sometimes closes with the unit's synthesis topic. Day 2 (5.5 and 5.7) and Day 3
  (5.8 and 5.9, closing with 5.10) are combined lessons.

Either way, students see **every topic number** wherever they look: the board, Canvas, and,
for a combined lesson, the page header, footer, page title, the First & 10 reading, the
Gather All My Work heading and the coach prompt.

## The registry

`scripts/lib/combined-lessons.js` is the one place a combined lesson is declared:

```js
{ id: '5.57', topics: ['5.5', '5.7'] },
{ id: '5.89', topics: ['5.8', '5.9'], closing: '5.10' }
```

The label ("Topics 5.5 and 5.7", "Topics 5.8 and 5.9, with 5.10") and the short form
("5.5 + 5.7", "5.8 + 5.9 + 5.10") are **derived**, never typed. The renderer, the reading
template, the board, Canvas, the coach spine and the tests all read them from here. The
lesson's title is its data file's `meta.title`, as for any lesson.

## The internal id

The site assumes one topic per page: `meta.topic` is the page's identity, every saved draft's
key derives from it, data files pair with renderer configs by the prefix `lesson-N-M-`, the
response backup's key must match `^[a-z0-9]{1,4}-?[0-9]{0,2}$` in `firestore/firestore.rules`,
and card art is keyed on the first `N.M`. So a combined lesson gets an internal id in `N.M`
form: the unit, a point, then the topic numbers run together (`5.57`, `5.89`). Two topic
numbers run together are at least 12, so the id can never be a real topic, and it needs no
rules deploy. Its files are `lesson-5-57-<slug>.js`, `lesson-5-57-renderer-config.js`,
`unit-5/lesson-5-57-<slug>.html`, and the First & 10 pair
`unit-5/first-and-10-topic-5-57-<slug>.html` and `...-capture.html`.

**Never change an id once students have used the page**: their drafts and backup are keyed on
it. `scripts/test/combined-lessons.test.js` fails an id that breaks the rule, collides with a
CED topic, or that the Firestore rules would refuse (5.1 with 5.10 would be `5.110`, which
they refuse: such a pairing needs a different scheme, not a rules change made in passing).

## Building a combined lesson

1. The entry is already in the registry for Days 2 and 3. Read the CED pages of every topic
   it names in `scripts/lib/ced-source/unit-N.js`; the story starts there (CLAUDE.md, the CED
   rule).
2. Data: `meta.topic: 'Topic 5.57'`. `collegeBoardKeyConcepts` must be exactly the union of
   its topics' CED pages, closing topic included (5.10's page lists its "Review: Unit 5 Key
   Concepts" as its Key Concepts): every learning objective, every Key Concept quoted as the
   CED prints it, every illustrative example, nothing from any other topic. Write the topic
   number into no display field; the renderer supplies the label.
3. Reading: a new content module `scripts/lib/reading-content/combined.js` (any file in that
   folder is read; a separate file keeps the Unit 5 module's Git blob, which
   `readings-golden.js` pins, untouched). Set `topicKey: '5.57'` and `title`, and **leave
   out** `topicLabel`, `docTitle`, `headerSubtitle` and `footerNote`: the template fills them
   with the label. Build with `npm run build:readings`. Write the capture wrapper with
   `captureWrapper()` from `scripts/lib/first10-capture-wrapper.js`, titled with the label.
4. Story draft, if written: `docs/TOPIC-5-57-STORY-DRAFT.md`. `ced-source.test.js` requires it
   to quote every learning objective, name every Key Concept, cite the CED source file, and
   name each combined topic's reasoning process on its `**Reasoning move:**` line.
5. Rebuild what every new lesson needs (key concepts, module art, Socrates, skills map, status
   manifest; `docs/claude/repository-commands.md`), then bump
   `<!--count:combined-lessons-->` in `README.md`; validate.js says the number.
6. Schedule the day with `topic: '5.57'`. The board prints "5.5 + 5.7 · <title>", Canvas
   titles the event "APW - 5.5 + 5.7 - <title>" and heads it "Topics 5.5 and 5.7: <title>".
   Write its Canvas `OVERVIEWS` entry under its short form, `'5.5 + 5.7'`, or under `'5.57'`.
   Delete the temporary `homeworkDue` on the day before it (the schedule test says when).
7. Map: add a spec to `scripts/lib/instructional-map-specs.js` with `id: 'topic-5-57'` (the
   file name) and `code` and `subtitle` naming the label, never the id; `npm run build:maps`.
8. Deck (Jeff, 2026-12-19: every combined lesson has its own deck covering every Key Concept
   of its topics). Files `teacher/data/topic-5-57-{teaching-base,presentation-assets,
   visual-assets,teaching}.js`, `teacher/topic-5-57-os.html`, `teacher/topic-5-57-story-os.html`,
   `teacher/present-topic-5-57.html`, `unit-5/presentation-topic-5-57-student.html`; register
   it in `DECKS` (and the converter map) in `scripts/build-teaching-os-student-decks.js` and in
   `TOOLS` in `scripts/build-teacher-index.js` without `undated`, so Today routes to it.
   `meta.topic` is the id (it keys the Key Concept band); add `meta.label: 'Topics 5.5 and
   5.7'`, which the projector's hold screen and the briefing print. The story-os page copied
   from another topic prints `'Topic '+T.meta.topic` on its hold screen: replace it with
   `T.meta.label||('Topic '+T.meta.topic)`, as `topic-5-57-story-os.html` does. With two
   learning objectives, give each its own synthesis slide (`kc` is one code per slide).
9. Unit hub (Jeff, 2026-12-19): a standard two-layer `a.unit-card` in a separate "Combined
   Lessons" section after the topic grid of `unit-N/index.html` (5.57's is there), with the
   short form in its number line ("TOPICS 5.5 + 5.7"). The topic cards stay as they are.
10. Review packets: `node scripts/capture-topic-for-review.js 5.57 <dir>` works; it tells the
    reviewer which CED entries and picture folders to read and finds the Canvas text by label.
11. Model answers for the checkpoints go to AndersonLogic-OS
    (`04_PRODUCTS/BeHistorical/Assessments/`), never here.

**Places the internal id reached a student, all now named by the label:** the AI coach's
reference file and a reading's title (found by session 1); the module artwork's SVG titles
(`build-module-art.js`) and the student deck's top bar and browser tab
(`build-teaching-os-student-decks.js`), found while building 5.57; and the projector hold
screen. The one place it stays is the `#BHV|...|topic=5.57|...` record line at the foot of a
Gather All My Work paste, which the teacher's Skills Lens parses; it is a data contract, not a
heading, and changing it would break the parser.

**Two things found building 5.89, the first lesson with a closing topic.** Its Socrates spine
entry quoted the union of three CED pages and came to 8,218 characters, over the 6,000-character
paste bound in `socrates-contract.test.js`; `build-socrates.js` now names the closing topic's
review Key Concepts by code (its own entry quotes them in full), and the checkpoint terms and
prompts were tightened. And the last day on the schedule has no later meeting, so no due date is
derived and none may be invented: Canvas now says "no later meeting" in both the assignment and
the event (the event used to say "nothing assigned", which is false when homework is set), and
`schedule-cohorts.test.js` expects that row. Add the next day, or a `homeworkDue`, once its date
is known.

**The original topic pages and their data are never edited.**

## What checks it

- `ced-source.test.js`: the union rule above, with negative controls (a missing Key Concept,
  a one-character change, a Key Concept from an unrelated topic, a dropped learning
  objective). A registered lesson with no page prints `NOT BUILT YET` by name.
- `combined-lessons.test.js`: the id rule and backup key shape, the registry's copy of the
  rules' pattern, the labels, the renderer's inlined table (`npm run build:combined-lessons`
  after any registry change; `--check` is in the suite), and that a built lesson's pages, its
  generated module art and map, and its generated student deck never print its internal id
  (the art and deck checks were added with 5.57 and shown failing before their fixes).
- `readings-golden.js` names a combined reading as new writing with no original, rather than
  failing on it or skipping it in silence.
- Lesson counts in `readings-parse.test.js`, `socrates-contract.test.js` and
  `besurreal-render.test.js` come from `scripts/lib/course-inventory.js`, so a new lesson moves
  them; only the README count is typed.

## Paired-day plans (teacher only)

`scripts/lib/day-plans.js`, built into `teacher/day-plans.html` by `npm run build:day-plans`
and linked from the command center's Today panel on the day itself, holds each paired day's
opener and a timed plan per room. Block length is set per day, not per room: most days are
90 minutes, and Silver's Wednesday, 2027-01-06 (Day 1), is 80. Day 2 is 90 minutes in both
rooms. Both rooms run every activity and the same Checkpoint 2; on a shorter day the lecture
examples shorten, and the First & 10 and Work Time keep the longer day's minutes. An opener reuses existing deck slides by
`phase` id, so the build reads their numbers and titles from the deck and fails on a phase
that is gone. `scripts/test/day-plans.test.js` refuses a plan whose minutes do not fill the
block, whose Silver reading or writing time is shorter than Green's, whose rooms run different
activities, whose Work Time misses a required module, or whose schedule day has moved. The
minutes never reach a student surface.
