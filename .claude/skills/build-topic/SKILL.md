---
name: build-topic
description: "Run the full BeHistorical production line for one topic, one fresh session per topic, starting, always, from the College Board CED itself (scripts/lib/ced-source/unit-N.js, never a copy of it): CED, existing-course check, ninth-grade story, spine, approval gate, First & 10 written from the approved story, then the Teaching OS deck from the same story, the other module surfaces, schedule and required-module choice, Canvas event and assignment, a claim-ledger accuracy loop with two passes of independent reviewers, audit, verification, and a ready-to-paste outside review for a different AI. Runs end to end without stopping for Jeff (his standing rule of 2026-10-12): the independent reviewer loop stands in for his story and reading approvals, and the build stops once, finished, before shipping. Use whenever Jeff says 'update topic 4.2', 'plan Topic 3.1', 'build 3.2', 'mirror Unit 2 for Unit 3', 'start the next topic', 'what does this topic still need', pastes back an outside review ('outside review for 4.2'), or '/build-topic'. This is the conductor: it sequences the other skills and points at the two authoring documents rather than restating them. Not for auditing an already-built topic (topic-audit), choosing pictures (presentation-images), or shipping (ship-to-main)."
---

# Build Topic

This is the order of work that produced Topics 2.5, 2.6, 2.7 and 3.1, written as one checklist
so a new unit does not depend on anyone remembering it. **It restates nothing.** The rules live in
two documents, and a second copy here would drift from them with nothing to say which one is
right (the failure the whole repo is built to refuse):

- `docs/PRESENTATION-AUTHORING.md`: the instructional-design process (story, spine, gate)
- `docs/TEACHING-OS.md`: the implementation contract (files, generators, tests)

Read both before Phase 1. Also read `CLAUDE.md` for the git rules and the module-role contract,
and, from its reference table, the three files every topic build touches:
`docs/claude/module-07-evidence-lab.md`, `docs/claude/socrates.md` and
`docs/claude/schedule-board-and-canvas.md`. They were part of `CLAUDE.md` until 2026-10-16 and
moved out so every session and every reviewer stops paying to load them (Jeff's decision on
usage, recorded in AndersonLogic-OS `04_PRODUCTS/BeHistorical/Decisions.md`).

## The CED rule: iron-clad, above every other rule here

**The story is built from the course CED, and nothing ever drifts from it** (Jeff,
2026-10-06). It is the foundation of topic development in BeHistorical. The full rule is "The
CED rule" in `CLAUDE.md` and section 1 of `docs/PRESENTATION-AUTHORING.md`; in short:

- **The CED is the College Board's own document**, transcribed per unit into
  `scripts/lib/ced-source/unit-N.js` with page numbers. Never the lesson data, the story map,
  `ced-unitN-contract.js`, an audit, a spine or memory: those are copies.
- **The story takes from that file**: the learning objective verbatim, every Key Concept
  sentence, the CED's reasoning process as the story's reasoning move, the suggested skill,
  and the illustrative examples as optional (choose the fewest that tell the story well).
- **When a copy disagrees with the CED, the copy is wrong**, the approved unit story map
  included. Name it, correct it, never inherit it.
- **No source file for the unit yet? Transcribe one from the PDF first.**
- **Order after the gate: First & 10 from the approved story, then the teacher presentation
  from the same story**, then everything else.
- `scripts/test/ced-source.test.js` fails the push when the lesson data, the contract, the
  story map or a story draft drifts from the source file.

On 2026-10-06 the first 3.2 draft broke this: it took the CED from the repo's copies, so it
inherited the story map's "causation" where the CED says Comparison, and dropped an example the
CED names. Every check was green.

**Model decks on Topic 4.4, the lesson shape in Phase 7, never on Unit 2 or 3.1.** Topics 2.1
to 2.3 were built before BeReady, the retelling slide and the Key Concept band were standard,
and carry `meta.omits` for it; 2.6, 2.7 and 3.1 have no `outline` or road map, which the
architecture test now checks. The best story draft to copy is
`docs/TOPIC-3-1-STORY-DRAFT.md`; the best audit record is
`docs/topic-audits/topic-2-6-2026-09-28.md`.

**Why this skill has an accuracy loop (Phase 9).** Unit 2 was "certified" by coverage gates on
2026-09-19, and the 2.4 hand audit six days later found Evidence Lab prompts about cards that
were not on the page and eight factual errors in one BeInTheRoom scenario. Every topic from 2.4
to 3.1 then repeated the same four defects after it was declared built: prompts naming things
students cannot see, prompts above a ninth grader, checkpoints displaying a target they do not
assess, and factual slips (myths, anachronisms, superlatives). 2.4 took nine fixes after "done",
2.5 twelve, and 2.7's three landed on its Green teaching day. No machine check catches any of
the four. Green tests prove plumbing, not history.

## Arguments

`/build-topic <topic> [plan|build]`

- **Default, and what "update topic X.Y" or "build X.Y" means: run Phases 0 to 10 without
  stopping** (Jeff, 2026-10-12). The independent reviewer loop in Phase 9 stands in for Jeff's
  approval of the story (Phase 4) and of the First & 10 prose (Phase 5). The build stops once,
  finished and committed on a working branch, with the Phase 10 report. Never ships: shipping
  is **ship-to-main**, and only when Jeff says "ship it".
- `plan` (only when Jeff says "plan it", "show me the story first" or similar): stop after
  Phase 4 for his review. Nothing is written except the story draft. That topic's gate is then
  his again.
- **Ask Jeff nothing mid-build.** Every default he would otherwise be asked for is set below:
  dates (Phase 8), required modules (Phase 8), pictures (Phase 6), approvals (Phases 4 and 5).
  The only thing that may stop a build is a missing credential for an external service. The
  review loop never does: it ends after two passes (Phase 9C), and the outside review (9E)
  happens after the build is finished.
- `/build-topic X.Y outside`, or Jeff pasting findings that begin `OUTSIDE REVIEW`: go straight
  to "When the findings come back" in Phase 9E, on that topic's working branch.
- **One fresh session per topic** is the default (Jeff, 2026-10-05). See "A unit, one topic per
  session" below.

## A unit, one topic per session

Each topic gets **its own fresh session**, run strictly in order. A fresh session starts with
the full rules in view; a long session gets summarized and loses detail, which is the wrong
trade for the accuracy loop. So nothing may depend on conversation memory:

- **Everything lives in committed, pushed files**: the story draft with its status line, the
  claim ledger, the picture list, the audit record. Commit and push after each gate.
- **Start from the previous topic's work, not from a stale `main`.** A unit's topics share
  files (Unit 3's First & 10 is one file for all four topics). If the previous topic has
  reached `main`, branch from `main`. If it has not, branch from the previous topic's working
  branch, say so in the report, and never start from a `main` that lacks it, or the two
  readings will collide when both ship.
- **Do not start the next topic's session until the previous topic's build has finished**
  (its two review passes are closed and its reading fingerprint moved), because a correction to one
  reading can change what the next one bridges from.
- **Carry lessons forward through the files.** The previous topic's audit record and claim
  ledger say which defect classes turned up. Read them in Phase 0 and search this topic for
  the same classes before its reviewers run.

## Two Claude accounts, one build line

Jeff runs builds from two Claude accounts and switches between them when one runs low on
usage (2026-10-14). The other account has no memory of this conversation, so **a build
must be resumable from GitHub alone, at any moment.** The porting prompt the other account
starts from is `05_PROMPTS/BeHistorical-Build-Handoff-Prompt.md` in AndersonLogic-OS.

- **Push after every phase, not only after each gate.** A phase that ends with work only
  in the container is lost the moment Jeff switches accounts. Commit message titles start
  with the topic and phase (`Topic 4.3: Phase 5, First & 10 from the story`), so the git
  log alone says how far a build got.
- **Name the working branch by topic**, `claude/topic-X-Y-build`, so the other account
  finds it without being told. One working branch per topic, reused across sessions and
  accounts; never start a second branch for a topic that already has one.
- **The story draft's status line and the claim ledger are the resume point.** When a
  session stops mid-build, it adds a dated `**Resume here:**` line under the story draft's
  status line naming the last finished phase, the next step, and anything half done (for
  example "review pass 2 findings 1 to 9 fixed, 10 to 14 not yet"). The next session
  deletes the line when it picks the work up. Never leave the resume point only in chat.
  Reviewer findings follow the same rule: they go into the claim ledger, marked `PENDING`,
  the moment a pass ends and before any fix (Phase 9C), so a stopped session loses nothing
  a reviewer found.
- **Starting a session, on either account:** `git fetch origin`, then list remote branches
  with commits not on `main` (Phase 0 step 0). A `claude/topic-*` branch ahead of `main` is
  either a finished build waiting for "ship it" or a build to resume; its last commit and
  any `Resume here` line say which. Then read the Notion task "Finish BeHistorical Units 3
  and 4 and update Canvas" (Master Tasks, Area AP World) for what Jeff has asked for since.
- **Both accounts follow the same rules**, and nothing a session decides with Jeff is real
  until it is in a committed file or Notion. A decision Jeff makes in chat goes into the
  nearest `Decisions.md` in AndersonLogic-OS or the topic's story draft before the session
  ends, or the other account will act without it.

## Rules that hold in every phase

1. **One topic at a time within a unit.** Unit 3's First & 10 lives in one shared file
   (`scripts/lib/reading-content/unit-3.js`) and its BeInTheRoom scenarios come from one
   generator (`scripts/build-unit3-rooms.js`). Two parallel sessions overwrite each other.
2. **Edit sources, never generated files.** Each source and its generator is in the table below.
3. **The story decides the slide count, the order and the number of organizing claims.**
   No quota, no "three Big Rocks" by default.
4. **A check used as evidence must be shown able to fail** before its green is trusted
   (`docs/PRESENTATION-AUTHORING.md` section 16).
5. **Anything outside this topic that verification turns up is an adjacent finding.** Report it
   with file, defect, impact, proposed fix and why it was left out. Do not fix it silently and
   do not drop it. **One exception (Jeff, 2026-12-14): a shared slide template.** When a defect
   in a shared template (`assets/js/behistorical-slide-templates.js` and its CSS) shows on this
   topic's own slides, the build may fix the template itself instead of designing around it, if
   the fix is small, `scripts/test/slide-templates.browser.test.js` passes with the brand fonts
   across every deck afterwards, and the report names it as a shared change with the decks it
   touches. Anything larger stays an adjacent finding. 6.5 and 6.6 each wrote around the action
   template's tight title spacing because this exception did not exist.
6. **Never invent dates.** Class dates, exam dates and due dates come from Jeff or from
   `assets/data/announcements-schedule.js`.
7. **Make the teaching calls, then report them; flagged facts do not stop the build.**
   Required modules, pictures and slide cuts are decided in the build, each with its reason
   in the final report, so Jeff can overrule any of them after. A claim you cannot verify or
   settle is marked NEEDS JEFF in the claim ledger, left in its safest narrow form, and
   **listed in the final report**; the build carries on around it.
8. **No mid-build questions.** Anything Jeff must answer goes in the Phase 10 report. The
   exception is a missing credential for an external service, which is stated once, worked
   around, and listed in the report.

## Phase 0: Situation

0. **Nobody else is on this topic.** `git fetch origin main`, then look at recent commits and
   remote branches touching this topic or the unit's shared files (for Unit 3,
   `scripts/lib/reading-content/unit-3.js` and `scripts/build-unit3-rooms.js`). If they changed
   since the baseline you expected, read the diff. **Stop only** if the changes overlap this
   topic, leave a conflict you cannot resolve, or cannot be confidently attributed to an
   already finished topic; otherwise record the baseline change in the report and carry on.
   2.5 was rebuilt on a branch and on `main` on consecutive days and one version was thrown
   away (`795dc4dc`); nothing warned either session.
1. **Calendar.** Use the snippet in step 0 of the **topic-audit** skill to print the topic's
   Green and Silver dates. If it prints "not on the schedule", also grep the schedule for
   comments: Jeff's dates are sometimes recorded there before the topic has entries (3.2's
   were, as the `homeworkDue` comment on 3.1's days). If there are truly no dates, say so and
   continue: everything except Phase 8 can proceed.
2. **Unit story map.** Look for `docs/UNIT-N-STORY-MAP.md`. If it exists and is approved, the
   unit spine, the topic spine, the "owns / bridge only" split and the hand-offs are already
   decided; do not ask for them again, **except where the map disagrees with the CED source
   file**: then the CED wins, the map is corrected, and the correction is reported. If it does
   not exist, the unit needs one before any topic (a unit-level story gate, drafted from
   `scripts/lib/ced-source/unit-N.js`).
3. **What already exists.** Check the topic against the surface table below and list what is
   built and what is missing. Also read `docs/UNIT-N-DEEP-AUDIT.md`, and the
   `ced-unitN-contract` and `unitN-coherence-contract` files in `scripts/lib/` if they exist.
4. **Previous topic's hand-off.** Read the previous topic's story for the sentence it hands
   forward. That sentence is the BeReady bridge.
5. **Previous topic's open decisions.** Read every `docs/topic-audits/` record for the previous
   topic and list each "Needs Jeff's decision" item that crosses into this one (3.1's
   devshirme lecture card and Moroccan motive both touch 3.2). Put them in front of Jeff at the
   Phase 4 gate. Do not resolve them quietly in either direction.
6. **Known conflicts for this topic.** The unit story map and deep audit often name a
   conflict to fix inside this topic's build (for example 3.3's eBook chapter opening on 3.2's
   material). List them now so Phase 7 cannot forget them.

## Phase 1: CED

**Source: `scripts/lib/ced-source/unit-N.js`, the College Board's own wording. Nothing else.**
If the file does not exist, transcribe the unit from the CED PDF (the URL is in the Unit 3
file) before anything else, with page numbers, and add it to the check.

From it, take for the topic: the learning objective (verbatim), every Key Concept sentence,
the **reasoning process** the CED assigns (this is the story's reasoning move, not one inferred
from a verb or taken from the story map), the **suggested skill**, the thematic focus, and the
illustrative examples, which the CED says are optional. Note any sample activity the CED gives
for the topic. Then compare the lesson data, the unit contract and the story map against it;
every disagreement is a Phase 2 conflict, and the copy is what gets corrected.

## Phase 2: Existing-course constraint check

Read only what students already see: learning targets, success criteria, declared skill, the
encoded CED contract. This is a constraint check, not the source of the story. **A conflict with
the CED stops the work**: name it, do not inherit it, do not rewrite another surface to hide it.
Do not look at images or renderer capabilities yet.

## Phase 3: Story, spine, evidence, beats

Follow sections 3 to 6 and 9 of `docs/PRESENTATION-AUTHORING.md`. Write the result to
`docs/TOPIC-X-Y-STORY-DRAFT.md`, shaped like `docs/TOPIC-3-1-STORY-DRAFT.md` and
`docs/TOPIC-2-7-STORY-DRAFT.md`:

1. What the CED requires, quoted from `scripts/lib/ced-source/unit-N.js` with its page: the
   learning objective verbatim, every Key Concept code and sentence, the reasoning process
   (written as the `**Reasoning move:**` line), the suggested skill, and the illustrative
   examples marked optional. `ced-source.test.js` checks the draft for all of this.
2. Constraint check (what students already see, and what is out of line)
3. The ninth-grade story
4. The spine
5. Must-have evidence, each with a "so what"
6. Narrative beats
7. The retelling slide, named
8. Owns / bridge-only (from the unit story map)
9. Visuals each beat needs (what kind of historical object would carry it, not yet a file)
10. Questions for Jeff: the previous topic's open decisions, required modules, pictures, and
    anything else the whole build will need, in one list

Fact-check every hook, analogy and counterfactual as a claim (section 15). Start the claim
ledger now (`docs/TOPIC-X-Y-CLAIM-LEDGER.md`, see Phase 9) with every date, number and causal
claim in the story, so the story Jeff approves has already been checked.

## Phase 4: Approval gate

**Default (Jeff's standing rule, 2026-10-12): commit the draft and keep going.** Set its status
line to `Delegated to the independent reviewer loop (Jeff's standing rule of 2026-10-12)`. The
Phase 9 reviewers check the story against the CED source file and the scholarship, and the
final report says: **Story and reading approval were delegated to the independent reviewer
loop (Jeff's standing rule of 2026-10-12).**

**In `plan` mode only, commit the draft, then stop** and show Jeff the draft. The gate is then
satisfied by his review or by an explicit waiver. A blanket "go ahead" before he has seen the
story is a waiver, and the final report must then say: **Story approval was explicitly waived
for this build.**

Approving the story is the whole gate: Jeff does not need to see a slide outline first. When
he approves, set the draft's status line to `Approved by Jeff, <date>` and commit it. 2.4 to
2.6 were approved in chat only, so there is no record of what he approved, and 2.5's draft
gives two different approval dates.

In `plan` mode, end here with the visual requirements listed per beat.

## Phase 5: Write the First & 10 from the approved story

**The reading comes first after the gate, and the teacher presentation is built after it from
the same story** (Jeff, 2026-10-06). The First & 10 is the common story every student reads;
the deck deepens it and never tells a different one.

It is rewritten to the approved story, not checked against it. The reading gets the story-first
rewrite that Topics 2.4 to 2.7 got (commits `ac4ac321`, `7d1a1d18`, `11809ec3`, `72b7d752`),
written to the "First & 10 Reading Standard" in `CLAUDE.md`, which is the rule:

1. **Rewrite it from the Phase 4 story**, which was built from the CED. An old reading that roughly agrees is not done.
   One section per beat (2.4, 2.5 and 2.6 each used four), the spine stated up front, every
   vocabulary chip used in context, and the callouts carrying the chain.
2. **Strip teacher language** from student text ("These examples help students see...").
3. **One title everywhere**: the reading and both lesson files. Rebuild Canvas
   (`npm run build:canvas-events`) so the assignment carries it too.
4. **Keep three questions and the answer capture** in the same shape.
5. **Keep the unit's contract terms.** Where `scripts/lib/unitN-coherence-contract.js` exists,
   it requires term clusters in the First & 10 and the other surfaces (3.2's reading must keep
   devshirme, mansabdar, divine right or Versailles, tax farming or zamindar, and so on). A
   story-first rewrite that drops one fails CI. Read the contract before writing, not after.
6. **Clear leftovers while you are in the entry**: a stray `builderBody` about building an AI
   Coach prompt (the builder was retired 2026-08-31), and a `docTitle` module number that
   disagrees with its siblings.
7. **The prose is approved by the Phase 9 review loop** (Jeff's standing rule, 2026-10-12),
   not by Jeff. Build the deck from the same story, and fold every reviewer correction into
   both the reading and the deck.
8. **Mind the shared fingerprint.** `readings-golden.js` pins the **whole**
   `reading-content/unit-N.js` file to one approved hash (`APPROVED_UNIT3_REWRITE_BLOB` for
   Unit 3), so a new hash also re-approves every other topic's text in that file. Before moving
   it, prove with `git diff` that only this topic's entry changed since the last approved
   commit, then update the hash with a dated comment naming the topic, the review passes it
   went through, and "approved under Jeff's standing rule of 2026-10-12", and fix the comment's
   description if it still names an older approval. Move it **after** the Phase 9 loop, so the
   fingerprint records the reviewed prose rather than the first draft.

## Phase 6: Assets and visual plan

Now, and not earlier, look at pictures and renderer capability. Use the **presentation-images**
skill for uploaded pictures and to stage any new Commons candidates for verification. Pick the
slide template by the shape of the idea (`teacher/slide-templates.html`). AI pictures carry
exactly `Historical Reconstruction - AI Generated` and never appear in the Evidence Lab.

**Pictures are sourced in the build, not waited for** (Jeff, 2026-10-12). For each beat that
needs one, in this order: (1) a picture already verified in the repo; (2) a real historical
object, painting or map from Wikimedia Commons, staged and verified with
`scripts/source-evidence-images.js` and read against its caption with `--describe`;
(3) **if an image generator is available to the session**, an AI reconstruction generated from
a prompt written to the standard in `docs/TOPIC-4-1-IMAGE-PROMPTS.md`, checked by eye against its
"check before use" list, saved to `assets/images/topics/X-Y/`, and labeled
`Historical Reconstruction - AI Generated`. Any generator counts (Jeff, 2026-12-14): a Gemini key
in `GEMINI_API_KEY`, or the Canva connector's image generation, which made the AI pictures in the
recent Unit 6 builds (it allows about one image every few minutes and refuses weapon wording). Record the
generator in `docs/TOPIC-X-Y-IMAGE-PROMPTS.md`, and trim or paint out any generator mark the
same way on every picture. With no generator at all, AI pictures are skipped, the prompts are
saved to that file, and the report says so. A real object outranks
an AI scene wherever one exists. **Vary the slide templates** across the deck by the shape of
each idea, and reuse a template only where the shape repeats.

If no picture can be verified for a beat, do not block and do not guess filenames. Leave
`url` empty so the local artwork shows, and list the beat in the report as a shopping-list
row: what the object is, its date and maker, where it is held,
which beat and claim it carries, and anything to watch for (a modern photograph of an old
building, a later copy, a European imagining of an Asian ruler). Build with pictures already
verified in the repo, or leave `url` empty so the local artwork shows, and wire his uploads in
with **presentation-images** when they arrive. Commons can rate-limit a session for hours
(3.1's image plan hit HTTP 429 throughout); use the batched API in
`scripts/source-evidence-images.js`, and never fill the gap with a filename from memory or a
scan of a printed book (`4a20e483`).

**A document students are asked to read must be legible where they read it** (Jeff,
2026-12-14). When the verified copy of a register, letter or page is too small to read on the
card or slide (6.6's 1845 ship register arrived at 280 by 180 pixels), look first for the
full-resolution Commons file or a larger Commons scan of the same page, verified through
`scripts/source-evidence-images.js` like any other. If there is none, add a shopping-list row
for the holder's own scan, for Jeff to upload and wire in with **presentation-images**, and
until it arrives write the prompt only about what the small copy shows (6.6's card asks about
the register's columns, not its names).

## Phase 7: Build the teacher deck from the approved story, then the other surfaces

The deck is built from the approved story and the First & 10 written from it: same spine, same
beats, same reasoning move, same examples. If the deck needs a fact the reading does not carry,
that is fine; if it needs a different argument, the story is wrong and goes back to Jeff.

**Build in the lesson shape, with Topic 4.4 as the model** (Jeff, 2026-11-08;
`docs/PRESENTATION-AUTHORING.md`, section 7, The lesson shape): an `outline` the briefing opens on
(sections, short points, a wrap table, the First & 10 vocabulary with definitions, the myths to
watch for, the required modules); a road map before the First & 10 with the same headers; every
story slide's eyebrow naming its section; the story slides, never trimmed to shorten the deck;
the retelling slide; then one Work Time launch pad with the schedule's required modules. No
slide that only points to a module, no Myth and Evidence slide, no minute count on a projected
slide. The architecture test fails a new deck that breaks any of it.

Files for topic `X-Y` (copy the shape of `topic-4-4`):

- `teacher/data/topic-X-Y-teaching-base.js`, `teacher/data/topic-X-Y-presentation-assets.js`,
  `teacher/data/topic-X-Y-visual-assets.js`, `teacher/data/topic-X-Y-teaching.js`
- `teacher/topic-X-Y-os.html`
- Register in `DECKS` in `scripts/build-teaching-os-student-decks.js`
- Register in `TOOLS` in `scripts/build-teacher-index.js` (both directions are checked)
- `unit-N/presentation-topic-X-Y-student.html`, and `lesson.classPresentation` in
  **`assets/data/lesson-X-Y-renderer-config.js`** (Unit 2 sets it there, not in the lesson data)
- Required content: Teacher Preflight, BeReady with a bridge, visible topic question, organizing
  claims as the history requires, mechanism where needed, return to the spine, exactly one
  `retelling: true` slide, `kc:` tags per the Key Concept band rules
- Omit a required function only with a reason in `meta.omits`

Then generate: `npm run build:key-concepts && npm run build:student-os-decks`.
Never edit `assets/data/presentations/topic-X-Y-student.js`.

### The other module surfaces

Edit the source for each, then rebuild. Confirm each still tells this topic's spine and that
nothing has been added from an adjacent topic.

| Surface | Source of truth | Rebuild |
|---|---|---|
| Targets, criteria, map, lecture cards, videos, deep-reading card | `assets/data/lesson-X-Y-<slug>.js` | none |
| Checkpoints, Skill Builder, Evidence Lab pictures, BeSurreal, BeInTheRoom link, `classPresentation` | `assets/data/lesson-X-Y-renderer-config.js` | none |
| Skill Builder / Evidence Lab / Primary Source prompts, Units 1 and 2 only | `assets/data/ap-practice-units-1-2.js` | none |
| First & 10 reading (written in Phase 5) | `scripts/lib/reading-content/unit-N.js` | `npm run build:readings` |
| Deep reading and eBook chapter | `scripts/lib/deep-reading-content/topic-X-Y.js` | `npm run build:deep-readings && npm run build:ebook` |
| BeInTheRoom | Unit 3: `scripts/build-unit3-rooms.js` (3.1 to 3.3), scenario file (3.4); Units 6 and 9: their generators | run the generator |
| Skills map (checkpoint terms, skill labels) | lesson data | `node scripts/build-skills-map.js` |
| Socrates kit | lesson data | `npm run build:socrates` |

BeInTheRoom must pass the theme-alignment gate in `docs/beintheroom-scenario-blueprint.md`
before it is linked. Evidence Lab cards are a real picture or declared `sourceText`, never a
summary standing in for an available object.

If a Phase 3 constraint check found something out of line (a mis-titled card, an off-spine
opening section), it is fixed here, inside this topic's build, as the unit story map decides.

### Class Pulse model answers (in AndersonLogic-OS, never here)

Every topic build writes a model answer for both checkpoints (Jeff, 2026-11-07), for the
Class Pulse **Class view** a teacher projects in a feedback session. They hold answers, so
they go in AndersonLogic-OS, `04_PRODUCTS/BeHistorical/Assessments/Class-Pulse-Model-Answers/Topic-X-Y.md`,
never in this public repository (`scripts/test/no-answer-keys.test.js`). Follow the README
in that folder and the shape of `Topic-4-4.md`:

- Written from `scripts/lib/ced-source/unit-N.js` and the approved story, after the
  checkpoints are final. Quote each checkpoint prompt exactly as it stands in the renderer
  config.
- **One paragraph per criterion, in criterion order, separated by a blank line**, inside a
  `text` code block. Class view highlights a paragraph by its position, so the count must
  match the criteria.
- Each paragraph meets the Class Pulse rubric at Demonstrating: it does what its criterion
  asks, uses the course's key term, and says how or why. Ninth-grade language, at the length
  a strong student could write in class.
- Under each block, the Key Concepts it rests on and the other answers that earn full credit,
  so the model never reads as the only answer.
- Its factual claims go into the Phase 9 claim ledger like any other student-facing sentence,
  and the independent reviewers read it.

Commit it in AndersonLogic-OS on the same working branch name, in the same phase.

## Phase 8: Schedule, required modules and Canvas

**Dates default to the next class pair** (Jeff, 2026-10-12): the next Green day and the next
Silver day after the last scheduled topic. A school day is known only when Jeff has named it
or it is already in `assets/data/announcements-schedule.js` (topic days, `homeworkDue` lines,
assessment dates); 4.1's homework lines name Green Friday 2026-10-30 and Silver Monday
2026-11-02. If the next class pair is not known that way, build without schedule entries and
list the dates as the one open item in the report. Never invent a school day.

1. **Schedule.** Add the topic's Green and Silver days to `assets/data/announcements-schedule.js`.
   - Required modules are chosen in the build (Jeff, 2026-10-12): pick the set this topic's
     story needs in one 90-minute block, give the reason for each in the report, and account
     for anything else on that day (a quiz in the same block argues for fewer). Both days carry the same `modules` list. With the
     proposal, report the authored minutes against the 80-minute budget (plus a 5-minute
     reserve) and the count of teacher-launched activities against 5 to 7, from the
     2026-09-15 decision in AndersonLogic-OS. Report them; do not enforce them: Jeff declined
     the budget checks on purpose.
   - The `modules` list, the deck's Work Time launch pad and `outline.required` are one list
     in three places, and the architecture test fails the deck when they disagree. Change the
     schedule and the deck together. A deck built before its topic is on the schedule is
     checked once the schedule lists it, so a later module review that changes the list also
     changes the deck (4.5 to 4.8 had drifted this way before 2026-11-08).
   - If Jeff's dates were parked in a schedule comment (for example the `homeworkDue` lines on
     3.1's days), delete that comment and those lines when this topic's entries go in.
   - The previous topic's days carry a `reading` block for this topic. Adding this topic
     means adding that block to the previous topic's days (the 2.7 entry has a comment waiting
     for exactly this with 3.1).
   - Quizzes and exams go in `assessments`, with Green and Silver dates, only when Jeff
     supplies them.
2. **Canvas text.** In `scripts/build-canvas-events.js`, author the topic's `OVERVIEWS` entry
   (student voice, second person, 2 to 4 sentences), an `ASSIGNMENT_OVERVIEWS` entry if the
   assignment needs different opening words (edit both or neither), and `MODULE_NOTES` only
   for a module whose card wording is wrong for Canvas. If a card wording is simply wrong, fix
   the lesson data instead.
3. **Generate.** `npm run build:announcements && npm run build:canvas-events`. Review the
   output in `docs/canvas/calendar-events.md` and `docs/canvas/assignments.md`. Targets and
   criteria are copied from the lesson data, verbatim.
4. **Jeff's manual Canvas steps** (state them; nothing in the repo can do them):
   create the assignment first (Text Entry, unlimited attempts, ASCII-only name identical in
   Canvas and PowerSchool); paste the event through the `</>` HTML editor; insert the
   assignment link from the course-links panel, never typed; add the module text header;
   set Assign to per section; walk it on a Chromebook before publishing.
   Section 2 of `docs/canvas/CANVAS-BUILD-GUIDE.md` gives the naming pattern for Foundations
   only, so ask Jeff which pattern the unit's assignments use.

## Phase 9: Accuracy loop, then verify

**The standard:** every sentence a student reads or Jeff projects is historically accurate, on
this topic's spine, readable by a ninth grader, and about something actually on the page.
"Done" means proven, not believed. Run the two passes below, then the technical checks, then make
the outside review files.

### 9A. The claim ledger

`docs/TOPIC-X-Y-CLAIM-LEDGER.md`, started in Phase 3, committed with the topic. One row per
**material** historical claim, across every student- and teacher-facing surface: the First &
10, the deep reading and eBook chapter, every slide with its speaker notes and picture credits,
lecture cards, checkpoints, Skill Builder, Evidence Lab, Primary Source, BeSurreal, BeInTheRoom
and the Canvas text. A claim that repeats across surfaces is **one row** listing every place
it appears. Directions such as "look at the map" are not claims.

**A claim is material if a student would learn something false were it wrong**: about
chronology, cause, comparison, what a piece of evidence is, or what the CED requires. **Always
material, whatever they look like:** every date, number and name-to-place pairing; every
picture caption and credit; every superlative or "first"; and every claim inside a hook,
analogy, counterfactual, BeInTheRoom role or slide note. Unit 2's errors hid in exactly the
places that sound minor (a celadon bowl captioned "at Kilwa", Taghaza misplaced in a role), so
"minor" is never a reason to leave a row out.

| Claim | Where it appears | Source and what it actually says | Status |
|---|---|---|---|

Status is exactly one of:

- **VERIFIED**: checked against sources, not memory.
- **NARROWED**: say what it now says. The fix for an overreach is a narrower concrete claim,
  never a vaguer one (`docs/STYLE.md`).
- **REMOVED**.
- **NEEDS JEFF**: say why, and leave the claim in its safest narrow form. This does not stop
  the build (rule 7); it goes in the report.

**Verify against sources, with each source in its role.** Use web search.

- **The CED decides scope; scholarship decides truth.** The CED is the authority for what must
  be taught, which examples are required and which skill is assessed. University, museum and
  standard scholarly sources are the authority for whether a claim is true. The CED's silence
  is not evidence that something did not happen, and an outside source never expands required
  content beyond the approved story map.
- **Source to claim fit.** A citation verifies a sentence only if the source says what the
  sentence says. A general history of the Ottomans does not verify a specific number, motive,
  cause or superlative unless it states it. Record the source's actual words in the ledger;
  when they fall short of the sentence, narrow the sentence or mark it NEEDS JEFF rather than
  stretching the source.
- **Quality over count.** One authoritative scholarly or institutional source is enough for
  routine chronology. Require **two independent sources** for a date or number that is
  disputed, surprising, approximate, consequential or easily mythologized, and whenever
  sources conflict. Two weak websites do not outweigh one specialist source.
- A figure that comes from a later chronicle says so on the page and is never stated as fact.
- If you are not sure a claim is wrong, it is NEEDS JEFF, not a rewrite of history you are
  unsure of.

**Where to hunt.** The topic-audit skill, Step 2C, lists where errors have actually hidden;
read it rather than relying on a summary. The four recurring classes since 2.4 are dates and
chronology, popular myths, superlatives and sole causes ("for the first time",
"impregnable", "all states recruited conquered peoples" in 3.1), and the course contradicting
itself across surfaces. Pictures add anachronism: 3.1's AI siege picture showed minarets on a
pre-1453 Hagia Sophia.

### 9B. Read the rendered page, not the data file

Open the real lesson page and the teacher deck in a browser and check, module by module. The
student deck is the teacher deck minus Teacher Preflight and the notes, generated from it; the
browser suite checks its layout, so open it only to look at a slide the suite flagged.
`node scripts/capture-topic-for-review.js X.Y <dir>` captures all of it as text and slide
screenshots, which is the same packet the reviewers read:

1. **Page truth.** Every prompt, direction, question, caption and reference points at
   something the student can actually see or has explicitly been given. (Explanatory prose
   need not point at anything; this is about telling a student to look at or use something.)
   This failed in every topic from 2.4 to 2.7.
2. **Targets.** Every checkpoint displays the target it really assesses.
3. **Captions.** Each one describes the picture above it, and says when a picture is a modern
   photograph, a later copy, a map or AI. An AI picture carries exactly
   `Historical Reconstruction - AI Generated`, never appears in the Evidence Lab, and is never
   called evidence anywhere, slide notes included.
4. **Ninth-grade read.** Rewrite any prompt a fourteen-year-old would have to decode before
   answering it. Keep the same demand and the AP skill names.
5. **Ownership.** Grep every surface for material the unit story map gives to another topic.
   Bridge-only material stays a bridge.
6. **One claim, one wording.** After fixing any claim, grep every surface for it, the eBook
   and BeInTheRoom included (topic-audit Step 4). The only acceptable leftover hits are the
   lesson's own warnings against a myth.

### 9C. Independent review, two passes at most

The builder shares the build's blind spots, and a checker that shares a failure mode with the
thing it checks confirms the bug. So launch a **fresh subagent that has not seen your
reasoning**. Give it only the rendered surfaces, the CED contract, the unit story map and the
defect definition below, and tell it to find errors, not to confirm the work.

**How to run a pass, at the least usage that keeps the review independent** (Jeff, 2026-10-16;
4.5's six reviewers used about two million tokens between them, most of a build's usage):

1. **One packet per pass.** `node scripts/capture-topic-for-review.js X.Y <scratch-dir>/reviewN`
   (with `BHT_FONT_DIR` set, so slides render in the brand fonts) writes the captures, the teacher
   slide screenshots and `REVIEW-BRIEF.md`, the brief from `docs/review-brief-template.md` with
   the paths filled in. Recapture after each round of fixes; never hand a reviewer an old packet.
   **Teacher slides only:** the student deck is generated from the teacher deck and adds nothing
   a reviewer can find, and screenshots are the costliest thing a reviewer reads.
2. **Two reviewers per pass, launched together in the background**, each told to read
   `REVIEW-BRIEF.md` and nothing about the build:
   - **Page truth, readability, CED alignment, ownership** on the cheaper model: launch it with
     `model: "sonnet"`. This is reading the page against the brief, which the cheaper model does
     well.
   - **History** on the session's default (top) model, with no `model` override: source-to-claim
     fit, quotations against the original texts, and captions against holders' catalogues are
     where a weaker reviewer misses errors that reach students.
     **A topic that rests on one historian's case study** (Jeff, 2026-12-15): when a claim on the
     student's page rests on one scholar's study of one place, and no second source says the same
     thing (6.7's Sicilian wives rest on Linda Reeder's study of one town, Sutera), the builder
     names that source in the pass 1 history reviewer's launch prompt, with a link, and tells the
     reviewer to read it in full (the article or chapter itself, not an abstract, a review or
     a summary) and to check every claim built on it against its pages. Name the source only,
     never the builder's reading of it. 6.7's third and fourth passes each found an error in the
     same Sicily paragraph (wives "ran the farm"; managing money was a "new" role), both of which
     the article contradicts on its own pages, because until then the story and the reviewers had
     worked from summaries of it.
   If Jeff ever wants the history reviewer on the cheaper model too, it is the same one-word
   change; record it in the Decisions file first.
3. **A reviewer cut off by a usage limit is resumed, not relaunched.** Its work is saved; send
   it a message (SendMessage to its id) once the limit resets, and log the interruption in the
   ledger. A fresh launch pays for everything the first one already read.

**A defect is a demonstrable failure** of accuracy, chronology, sourcing or source to claim
fit, CED alignment, story-map ownership, page truth, ninth-grade readability, accessibility, or
a technical check. A preference about wording or design, or a reviewer's unsupported
speculation, is not a defect.

**The reviewer does not have the last word.** Evaluate every finding independently: fix the
supported ones, reject the unsupported ones with a one-line reason, and log both in the ledger
(a "Review findings" section with each finding and its disposition). A reviewer that sounds
confident is not thereby right, and a fix made only because a reviewer asked is a second way to
put an error in.

**Write the findings down the moment a pass ends, before fixing anything** (Jeff, standing rule
of 2026-11-16). As soon as each reviewer reports, copy every finding into the ledger's "Review
findings" section under its pass and reviewer (where, what is wrong, the evidence and source,
the proposed fix), each marked `PENDING`, then commit and push the ledger. Only then start
fixing, and replace each `PENDING` with its disposition as the fix lands. A finding that lives
only in a reviewer's report or in chat dies with the session: on 2026-11-13 the Unit 4 by
Region build stopped in the middle of pass 2, and the next session could recover every fix from
the commits but not one reviewer's reasoning, so a whole extra pass was spent re-finding what
the lost passes had already found. A `PENDING` row is also the exact resume point for a
session that picks the work up.

**Then run pass 2, with fresh reviewers and a fresh packet**: a full pass, never only a check of
the corrected spots, since a fix can break something nearby.

**Stop rule: two passes at most, then the topic goes outside** (Jeff, 2026-12-26). If pass 1 finds
no supported defect, skip pass 2. Otherwise fix what pass 2 found and stop, whatever it found.
There is no third pass and no targeted fourth. This replaces the 2026-12-14 rule (three passes and a
targeted fourth). Through 7.12, nearly every topic still had supported defects at pass 3, so more
passes were not reaching a clean one. The inside reviewers never see the builder's reasoning, but
they run on the same family of model as the builder, and the builder judges every finding and
writes every fix. The third look now comes from outside that loop (9E).

Before leaving the loop:

- **Every ledger row has a status** and no finding is still `PENDING`. Green tests, fatigue and
  "probably fine" do not close a row, and neither does hedging until a report goes quiet.
- **Check pass 2's fixes yourself, one at a time**, because no inside reviewer will read them:
  reopen the source, compare it with the new sentence, and grep every surface for the old wording.
  One of 7.12's defects was an error that a pass 3 fix had put in.
- **Say plainly how the passes went**: the counts, and whether pass 2 was down to small items or
  still finding big ones (a wrong claim repeated across surfaces, a misread source). If it was
  still finding big ones, lead the report with that and say the topic should not ship before the
  outside review.

### 9D. Technical verification

1. `npm test`. It names every generated file that drifted. A First & 10 edit fails
   `readings-golden.js` **by design** until the fingerprint moves (Phase 5, step 8), which
   happens after the review loop.
2. `npm i --no-save playwright-core && npm run test:browser` if a slide or template changed.
   A SKIP is not a pass. **The brand-font pass skips in the cloud sandbox and fails in CI**:
   download the woff2 files with `curl`, set `BHT_FONT_DIR`, and get a real result. 2.6 shipped
   a 9px overflow that only CI caught.
3. **Screenshot every teacher and student slide and look at each one** for overflow, labels
   over route lines, hidden map keys and low contrast (all found on 2.7 on its teaching day).
4. **Instructional verification** (section 15): the deck answers the actual learning objective;
   every example is attached to a claim; the retelling slide captures the argument; every Key
   Concept is banded on some projected slide; a ninth grader could retell the topic.
5. Any **new automated check** written during this build is shown to fail on a known bad
   fixture or a temporary controlled mutation before its green is trusted, and the source is
   restored afterwards. Established checks that have already been shown to fail do not need
   re-proving.
6. Run the **topic-audit** skill in fix mode. It writes its dated record in
   `docs/topic-audits/`; then run `npm run build:audit-index`, or `npm test` fails on drift
   (3.1's 10-05 CI run did).

### 9E. The outside review: a different AI reads it cold

Two inside passes, then a reviewer that is not part of this build at all (Jeff, 2026-12-26). It
takes the place of the old third and fourth passes, so a topic that skips it has had less review
than earlier topics did. **It does not hold up the build:** finish 9D, commit, make the files, and
report. Jeff runs it before he says "ship it".

**Make the files last, after the final fix is committed:**
`node scripts/build-outside-review.js X.Y <scratch-dir>/outside` (with `BHT_FONT_DIR` set). It
recaptures the topic and writes three files: `1-PASTE-THIS-PROMPT.md`, the text file and the PDF of
slides and pictures. Read the prompt and open the PDF once. **Send Jeff all three** (the
SendUserFile tool), since he cannot reach this container's folders, and never commit them. If a
later fix changes the topic, make and send them again. Never add the story draft, the claim ledger
or a list of what the inside passes found: a reviewer who is told where the errors were looks there.

**Which AI, in this order:**

1. **ChatGPT**, on its strongest reasoning model with web search on. A different company's model has
   different blind spots, which is the point.
2. **Gemini**, on the same terms, if ChatGPT will not take the files or Jeff prefers it. Use both
   for a topic where pass 2 was still finding big errors.
3. **A fresh Claude chat** only when neither is available. It is new to the material but is the same
   family of model as the builder and the inside reviewers, so it is the weakest of the three.

**When the findings come back** (Jeff pastes them here, or into a new session as "outside review
for X.Y"):

1. Check the `build` commit on the first line against the branch. If the topic has changed since,
   check whether each finding still applies.
2. Write every finding into the ledger under "Outside review", with the reviewer's name, each
   marked `PENDING`, then commit and push before fixing anything (9C).
3. **The outside reviewer does not have the last word either.** Judge each finding by 9C's rule and
   defect definition. Open every source it cites yourself: a chat assistant can cite a page that
   does not say what it claims, or does not exist. Fix the supported ones, reject the rest with a
   one-line reason.
4. Check each fix as in 9C, rebuild, and rerun 9D's steps 1 to 3 on what changed. If the First & 10
   changed, move the reading fingerprint again (Phase 5, step 8).
5. **Then stop.** One outside round, whatever it found, and no new inside pass. Report what it
   found, what was fixed, what was rejected and why, and whether anything was big enough that Jeff
   should take the corrected topic to a second outside reviewer.

## Phase 10: Report

Tell Jeff, in plain language (he is a teacher, not a programmer):

1. What was built, by surface
2. How the story gate was satisfied: by the reviewer loop under Jeff's standing rule (with
   the exact sentence from Phase 4), by his approval, or by an explicit waiver
3. The claim ledger in totals (VERIFIED, NARROWED, REMOVED, NEEDS JEFF), then **every NEEDS
   JEFF item listed** with a recommendation
4. What each independent reviewer found in the two passes, and whether pass 2 was down to small
   items or still finding big ones
5. **The outside review, as the next thing for him to do:** the three files, which AI to use (9E),
   and these steps: open a new chat there, turn on web search, attach files 2 and 3, paste file 1,
   then paste the whole answer back here. Say plainly that it has not happened yet
6. The required modules and dates chosen, each with its reason, plus the minutes and launch
   count, so Jeff can overrule them
7. Which checks ran, which skipped, and which were shown able to fail
8. Adjacent findings
9. Where the topic's Class Pulse model answers are (AndersonLogic-OS path)
10. What is left for him: Canvas steps, dates still needed, pictures to upload, decisions

Keep the states separate: built, committed, tested, verified, reviewed
outside, shipped. Never call something
done or live without the evidence for that state.

Commit on a working branch with the house message shape (see `96c5837`). Do not push to `main`.
Shipping is the **ship-to-main** skill, when Jeff says to ship. Then offer to log the day with
the **daily-summary** skill, so the build has a record outside git.
