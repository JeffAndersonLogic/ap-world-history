# BeHistorical Presentation Authoring Standard

This is the canonical instructional-design process for BeHistorical class presentations.

It governs the thinking that happens before and during a Teaching OS build. For implementation architecture, generated student decks, teacher surfaces, tests, and shipping, read `docs/TEACHING-OS.md`.

AI agents must read both documents before planning, building, revising, or auditing a presentation.

## Core principle

The College Board CED determines **what students must learn**.

The ninth-grade story determines **how students should encounter it**.

Existing slides, available images, vocabulary lists, old lesson organization, and preferred slide counts do not get to reverse that order.

The locked production line is:

**CED (the College Board's own document) -> existing-course constraint check -> ninth-grade story -> memorable spine -> must-have evidence -> narrative beats -> story approval gate -> First & 10 written from the approved story -> retelling slide -> asset and capability inventory -> visual plan -> canonical teacher build from the approved story -> generated student deck -> ecosystem and registry sync -> instructional verification -> technical verification -> adjacent findings -> ship**

## 1. Start with the CED, and never drift from it

**This is the iron-clad rule of topic development (Jeff, 2026-10-06).** Every story is built
from the course CED, and nothing downstream may drift from it.

"The CED" means the College Board's own document, the Fall 2026 Course and Exam Description,
transcribed per unit into `scripts/lib/ced-source/unit-N.js` with page numbers. Read the topic
from that file and isolate:

- the learning objective, quoted verbatim
- every Key Concept (historical development) sentence: this is the required content
- the CED's **reasoning process** for the topic, which becomes the story's reasoning move
- the CED's **suggested skill**
- the illustrative examples, marked **optional**: the CED says they "do not in any way
  constitute additional, preferred, or required information." Choose the fewest that tell
  the story well; never treat the list as a checklist.

Never take any of this from a copy: the lesson data, a unit story map, a
`ced-unitN-contract.js`, an audit, a Socrates spine or memory. When a copy disagrees with the
CED, the copy is wrong; name it and correct it. On 2026-10-06 the approved Unit 3 story map
gave 3.2 the reasoning move "causation" where the CED says Comparison, and a 3.2 story drafted
from the copies inherited it with every check green. If a unit has no source file yet,
transcribe it from the PDF before its first story is drafted.

`scripts/test/ced-source.test.js` enforces this in the offline suite: the lesson data, the
unit contract, the story map and every story draft must match the source file, and each story
draft must quote the learning objective verbatim, name every Key Concept, give the CED's
reasoning process as its reasoning move, and cite the source file.

The CED is the content authority. Do not start from an old presentation and retrofit the CED afterward.

## 2. Run the existing-course constraint check

Before the story is approved, inspect the current BeHistorical topic only for constraints that students may already see elsewhere:

- learning targets
- success criteria
- declared AP skill or reasoning focus
- encoded CED contract
- closely related lesson framing that would create a contradiction if ignored

This is a constraint check, not the source of the historical story.

If the existing course surface conflicts with the CED, stop and identify the conflict. Do not silently inherit it and do not silently rewrite another surface while building the presentation.

Images, renderer capabilities, and visual assets are intentionally inspected later so they do not shape the story too early.

## 3. Tell the ninth-grade story

Explain the topic as if speaking to a 14- or 15-year-old who already knows the preceding topics.

The story should make these questions easy to answer:

- What was already true?
- What changed?
- What problem, pressure, opportunity, or interaction drove the change?
- How did the mechanism work?
- What consequence or twist followed?
- Why does College Board care about this development?

This stage is narrative, not slide design.

Do not code, count slides, or hunt for images while the story is still unclear.

A useful failure test: if the topic still sounds like "students need to know A, B, C, and D," the story is not finished.

## 4. Find the memorable spine

Reduce the story to one durable idea students can carry through the lesson and recall later.

The spine is an argument, causal idea, or interpretive frame, not a vocabulary list.

Examples:

- Topic 2.5: connectivity changes what societies know and what they become.
- Topic 2.6: the same network could feed you and kill you.

The spine should recur naturally in the opening, transitions, synthesis, and landing without becoming a slogan pasted onto every slide.

## 5. Attach every must-have example to a "so what"

Identify the evidence students actually need from the CED and the course.

For every named example, state:

- what claim it proves
- what mechanism it illustrates
- what consequence it helps explain

A named example does not automatically earn its own slide.

Bad structure:

- banana slide
- rice slide
- citrus slide

Better structure:

- crop diffusion changed agricultural possibilities
- bananas, new rice varieties, and citrus serve as evidence inside that claim

Vocabulary and illustrative examples serve the argument. The argument does not serve the vocabulary list.

## 6. Convert the story into narrative beats

Storyboard the order in which a ninth grader needs to discover the argument.

A beat should do at least one of these jobs:

- establish context
- advance the historical story
- explain a mechanism
- introduce evidence that proves the argument
- create a meaningful turn
- make students reason, write, or synthesize

**Slide count follows the story.**

There is no target range and no quota.

Do not add a slide because a template expects one. Do not split examples into separate slides unless the story needs the separation.

One projected slide should usually carry one argument.

## 7. Reconcile required functions with flexible structure

A finished BeHistorical presentation should contain these instructional functions:

- Teacher Preflight
- BeReady retrieval that activates prior learning and bridges into the new topic
- a visible topic question or problem
- organizing claims that help students sort the evidence
- historical story
- mechanism or causation where the topic requires it
- repeated return to the spine
- AP synthesis that answers the learning objective

These are required functions, **not a fixed number of sections and not a fixed order**.

The story decides the order.

"Big Rocks" are an optional organizing device. Use two, three, four, or none if that is what the history supports. Never invent a third claim because an older template once said "Three Big Rocks."

If a build intentionally omits one of the functions above, the teacher source must explain why.

Three of these are checked by machine, because each is easy to lose without anything looking wrong: Teacher Preflight (a slide with `phase: 'preflight'`), BeReady (a slide with `phase: 'beready'`, first after any preflight), and the retelling slide (exactly one student-visible slide with `retelling: true`, see section 9). A deck that leaves one out records the reason in `meta.omits`, for example `omits: { beready: 'Built and taught before the BeReady standard.' }`. `scripts/test/teaching-os-architecture.test.js` fails a deck that has neither.

**Which decks this applies to.** Every deck built or revised on or after 2026-09-22. Decks already taught before then (Topics 2.1 and 2.2) carry their omissions in `meta.omits` and gain the missing functions the next time they are revised. Topics 2.5 and 2.6 were not yet taught and received BeReady on 2026-09-22.

### The lesson shape: outline, road map, story, Work Time

**The Topic 4.4 outline is the standard for every topic** (Jeff, 2026-11-08: "use the outlines used in 4.4 as a reference for how all future topics are to be created," and "we are cutting slides that simply point to the modules and the focus is on telling the story during lecture"). Jeff teaches by telling the story from a glanceable outline, then sends students to the modules. He skipped almost every module slide and the Myth and Evidence slide, and never taught to the minute counts. The functions above still apply; this is the order they take in class.

1. **The teacher's outline comes first.** The teacher source carries `outline`: the story's sections (three to seven) in the order the deck tells them, each a few short points a teacher can read at a glance; a wrap table whose columns follow the reasoning process (what changed and what kept going; the push, the pushback and what came next); the First & 10 vocabulary with a short definition each; the myths to watch for, each with its fix; and the schedule's required modules. Every point comes from the approved story, the First & 10 or the deck's own notes: the outline adds nothing new.
2. **Students see the same map.** A road-map slide before the First & 10 shows the outline's section headers, a final "put it together" stop, and a Then line naming the Work Time modules. Every story slide's eyebrow begins with its section (`III · At the Edges · New Mexico, 1598 to 1680`), so the room can see where it is all period.
3. **The lecture is the story.** After the First & 10 come the story slides, then the retelling slide. **Never trim a story slide to shorten the deck** (Jeff, 2026-11-06 and 2026-11-08); a long deck is fine when every slide carries the story. Model the skill inside the story, on the section it belongs to (4.4 sources the 1635 orders in section III).
4. **One Work Time slide, and no slide that only points to a module.** A single launch pad after the retelling slide carries one button for each of the schedule's required modules after the First & 10, in the order to do them. Its notes say what each module asks, give any claim frame aloud, and name the early-finisher option. The First & 10 keeps its own slide, because it is read in class before the story.
5. **Myths go in the outline, not on a slide.** The Watch for list carries them, and the retelling slide's notes say how to correct each one, naming the opposite mistake, if it comes up.
6. **Minutes are for planning, not projection.** The run of show (`flow`) keeps the minute plan and folds away under the outline in the briefing. No projected slide carries a minute count.
7. **A Sharpen or thesis slide stays only when it carries something no other slide can**: a learning objective (4.5's Objective J), or the CED's sample activity and the thesis move a topic builds toward (4.8's Build a Thesis). Otherwise its frame moves into the Work Time notes, given aloud.

**The reference model is Topic 4.4** (`teacher/data/topic-4-4-teaching-base.js`), built new in this shape. Topics 4.5 to 4.8 and 5.1 to 5.8 were converted from the older shape without changing a story slide, and show how. `scripts/test/teaching-os-architecture.test.js` enforces the shape for every deck not on `OUTLINE_OWED`, the list of decks built before the standard; `docs/TEACHING-OS.md`, The Briefing, says what it checks.

### BeReady retrieval standard

BeReady is the first student-facing phase after any teacher-only preflight. Its job is retrieval and transition, not new instruction.

Default BeReady pattern:

- 3-5 minutes
- no notes at first
- two or three short retrieval prompts students should be able to answer from memory
- prompts drawn mainly from the immediately preceding topic, with earlier course themes used only when they sharpen the connection
- one explicit bridge that turns the retrieved idea into the problem, contrast, or question of the new topic

BeReady should feel fast. Take answers, surface the pattern, and move on. Do not let it become a mini-review lecture, a vocabulary dump, or a preview that teaches today's content before the story begins.

The bridge is required. Retrieval without a bridge is review; BeReady exists to make prior learning useful for the lesson students are about to enter.

At the opening of a course or unit where there is no meaningful prior topic to retrieve, the teacher source may substitute a short baseline prompt or explain why BeReady is intentionally omitted.

### Topic 2.6 proof case

Topic 2.6 helped expose the old-template problem. Its historical logic is two branches of one system: crop diffusion and pathogen diffusion. Forcing a third historical branch would add structure that the CED and the story do not need.

The lesson therefore establishes the general rule: **organizing claims follow the history rather than a fixed count.**

## 8. Story approval gate

Nothing downstream should multiply an unreviewed story by default.

The gate is satisfied in one of two ways:

1. **Reviewed approval:** Jeff approves the story and memorable spine, either explicitly or through the normal collaborative review that produced the final version.
2. **Explicit waiver:** Jeff directly instructs the system to proceed without story approval.
3. **Standing delegation (since 2026-10-12):** for a topic build Jeff starts with "update topic X.Y" or "build X.Y", the independent reviewer loop stands in for his approval of the story and of the First & 10 prose. The reviewers check the story against the CED source file and the scholarship before anything is shipped, and the final build report says: **Story and reading approval were delegated to the independent reviewer loop (Jeff's standing rule of 2026-10-12).** The loop is two passes at most, and the finished build then comes with files for an outside review by a different AI (Jeff, 2026-12-26; build-topic skill, 9C and 9E). Jeff can still ask to see any story first, and then the gate is his again for that topic.

"Run it" after the story has already been reviewed does not require a redundant approval question.

A blanket instruction to proceed before anyone has reviewed the story is a waiver, not approval.

If the gate was waived, the final build report must say:

> Story approval was explicitly waived for this build.

This keeps an unreviewed story from later being mistaken for an approved interpretation.

## 9. Name the retelling slide

Every presentation must identify one student-visible slide as the **retelling slide**.

The retelling slide is the slide a student should be able to reconstruct from memory and then use to explain the whole topic.

It may be:

- a causal chain
- a comparison
- a before-and-after model
- a map plus mechanism
- a synthesis diagram
- another form that fits the story

It does not need to display the words "Retelling Slide" to students.

Mark it in the teacher source with `retelling: true` on that slide, so the choice is recorded where the next author will see it and the gate can confirm there is exactly one.

If the team cannot name the retelling slide, the deck probably has not found its conceptual center yet.

For Topic 2.6, the twin causal chains are the retelling slide.

## 10. Run the asset and capability inventory

Only after the story gate is satisfied should existing visual and technical assets shape implementation.

Inspect:

- visuals the topic already uses successfully
- repo-local images and instructional maps
- already verified remote assets
- renderer slide kinds and layout capabilities
- topic-specific composition rules
- whether the desired visual treatment is actually supported

Default visual sourcing order:

1. a strong repo-local asset already in use
2. an already verified visual the topic or course already ships
3. a newly sourced public-domain or licensed asset that is staged and verified before it reaches a slide
4. a clearly labeled reconstruction when appropriate

### AI-generated images

An AI-generated illustration may be used on a projected slide or a concept card to set a scene, **only when it is labeled on screen** as `Historical Reconstruction - AI Generated` in its credit or caption. The label is exactly that text, nothing added, and it stays small: one quiet caption in the corner of the image, never a second badge on top of it. The description of what the picture shows belongs in its alt text, not in the label. It is never presented as a historical source, and it never appears in the Evidence Lab, whose whole method is observing a real object. Check an image's C2PA metadata when its origin is unclear; Google and other generators mark their output.

The wording was settled on 2026-09-23, replacing three variants that had grown up across Topics 2.1 to 2.3 (`HISTORICAL RECONSTRUCTION — AI GENERATED`, `Historical reconstruction · AI generated` and `Illustration (AI-generated)`). If an image has a label printed into the picture itself, prefer a clean copy of the file, because the on-screen label then appears twice.

Topic 2.3 is the case: its slide illustrations are AI-generated and labeled, and its Evidence Lab uses the Borobudur ship relief and a Song celadon bowl instead.

**No repeated people** (Jeff, 2026-12-25). In an AI picture with several people, no two may look alike in face, clothes or pose. Prompt for a few people and describe each one, rather than asking for a crowd, and reject or remake a picture with look-alikes. The method and the rejected versions are in `docs/TOPIC-7-12-IMAGE-PROMPTS.md`.

**Never write a Commons filename from memory.** A plausible filename is not evidence that the asset exists.

A genuinely new remote visual must be fetched or otherwise verified before it becomes production slide data.

Do not design a composition the renderer cannot support and then silently downgrade it during implementation. Change the renderer intentionally or change the plan intentionally.

## 11. Make the visual plan

For every narrative beat, decide whether it deserves:

- a historical image
- a map
- a manuscript, artifact, or primary-source visual
- a comparison, diptych, or triptych
- a simple mechanism graphic
- or no image

Standing rule:

> **Do not let an available image determine the lesson. Determine the lesson first, then find or create the visual the story deserves.**

### Cinematic question and landing slides

**Standing rule since 2026-10-14 (Jeff): every deck opens and closes on a cinematic picture.** The question slide (the first slide after BeReady, slide 3 in most decks) and the landing slide (the last) each carry a photorealistic cinematic historical reconstruction, or a real historical scene, under their words. Never words alone and never a map: the map belongs on a slide of its own. A multi-case topic may open on a triptych of pictures the deck already has, one per case.

Draw them with `frame-subtitle`, as Topic 3.4 does. Compose each picture so its words do not cover its subject: the caption sits along the bottom, or in the sky with `place: 'top'` when the subject sits low (the Topic 4.1 caravel was hidden under its own caption until this option existed). Ask the generator for a calm band where the words will go, and keep the subject out of the bottom-right corner, which is trimmed off Gemini files to remove its mark.

`scripts/test/teaching-os-architecture.test.js` enforces this. Slides that predate the rule are listed in its `OWED` set, a ratchet that only shrinks, and `docs/QUESTION-AND-LANDING-IMAGE-PROMPTS.md` has a prompt for each one.

Projected slides should feel closer to museum exhibits than textbook pages: a clear argument, purposeful visual evidence, and only enough text to orient the room.

Teacher Intelligence carries the depth.

The slide templates in `teacher/slide-templates.html` are the visual vocabulary for this step. Match the template to the shape of the idea: parts that add up are an equation, a two-way trade is an exchange, one-against-many is a split, gains that build are compounding, and only a true sequence is a timeline. Round two added more shapes: a cause that sets off the next is a cause chain, one thing changing as it travels is a diffusion path, places whose fortunes differ are rise and fall, two things with overlap are a Venn, a turning point with things that carried on is continuity and change, a journey is a route on a map, and a source to question is HIPP. Four numbered boxes were the default for all of these in Unit 2, and most of them were not sequences. The implementation contract is "Slide templates" in `docs/TEACHING-OS.md`.

**No box slides (Jeff, 2026-10-21).** The `grid` kind, a 2x2 grid of small cards, is retired: it was the default for ideas that had a shape of their own, and it is hard to read from the back of the room. Topic 3.4 lost its three on 2026-10-14 (ledger, verdict, balance) and Topic 3.3 its four on 2026-10-21 (split mirror, hub, ledger, matrix). `scripts/test/teaching-os-architecture.test.js` fails any new `grid` slide; `GRID_OWED` lists the older ones, which come off as each deck is revised.

## 12. Build the canonical teacher presentation

Implementation begins only after the story, evidence, beats, gate, retelling slide, and visual plan are settled. **The First & 10 is written first, from the approved story, and the teacher presentation is built from that same story** (Jeff, 2026-10-06). The deck deepens the story the reading has already told; it never tells a different one.

The teacher source carries:

- the teaching outline (`outline`), which the briefing opens on (section 7, The lesson shape)
- projected slide content
- pacing and run-of-show information
- Teacher Preflight
- MUST LAND keys (`notes.keys`): two to seven phrases per slide, a few words each, the points of the story that slide must land
- LAND, the full notes behind the keys (sources, numbers, cautions)
- STORY
- ASK
- LISTEN FOR
- AP CONNECTION
- AVOID or misconception warnings

The canonical teacher source is the authored presentation.

The student deck is a derivative artifact, never a second authored source.

### Key Concept bands

Every slide that teaches one of the topic's CED Key Concepts names it with `kc: 'KC-3.1.IV'`, and the deck draws that code and its CED wording in a band across the top of the projected slide, in the look of the Essential Question strip. This is standard for every deck from Topic 2.1 on, as of 2026-09-28.

Tagging is an instructional decision, made slide by slide from the step 1 inventory:

- Tag a slide when its claim, evidence, or mechanism is that Key Concept. The crop and plague slides of Topic 2.6 carry KC-3.1.IV; the module handoff that says "open First & 10" does not.
- One Key Concept per slide. A summary or retelling slide that spans several of the topic's Key Concepts carries none, because a band naming one of them would misdescribe it.
- Never on Teacher Preflight or BeReady. Neither is the topic's CED content.
- Every one of the topic's Key Concepts must be on at least one projected slide. If one cannot be tagged anywhere, that is a coverage finding about the deck, not a tagging problem.
- Write the code only. The wording comes from the lesson's `collegeBoardKeyConcepts`, so a Key Concept is never retyped into a deck.

The implementation contract is "The Key Concept band" in `docs/TEACHING-OS.md`.

See `docs/TEACHING-OS.md` for the file architecture.

## 13. Generate the student deck

Generate the student companion from the canonical teacher data.

Teacher notes, controls, and preflight content must be absent from the student bytes rather than merely hidden with CSS.

Never hand-maintain generated Teaching OS student data.

## 14. Sync the ecosystem and registries

A presentation is not complete because its files exist.

Check every relevant surface, including:

- Teacher Command Center routing
- Teaching OS entry surface
- lesson `classPresentation`
- student presentation HTML
- generated student presentation data
- presentation generator declarations
- topic-specific visual assets
- indexes and routes
- any declared topic lists that sibling presentations use

### Registry rule

Prefer derived membership checks where the repository can determine membership mechanically.

Preserve declared editorial content where humans intentionally control wording, grouping, or order.

Examples:

- derive a test's topic membership from the canonical deck registry when possible
- keep a teacher-tool description manually authored if it is editorial copy
- keep an intentionally curated volume order declared when order itself is a teaching decision

For declared registries, check both directions:

- every expected presentation has an entry
- every entry points to a real presentation

This catches both orphaned files and stale registry entries.

A declared list checked only against itself can fall behind the repository and stay green forever, so the Teaching OS registry is also checked against the disk: every `teacher/topic-X-X-os.html` must be either in `DECKS` or in `NOT_YET_MIGRATED` (with a reason) in `scripts/build-teaching-os-student-decks.js`. Topic 2.3 was built outside the pipeline, with a "student" page that redirected to the teacher surface, and every check stayed green until this was added. No page under `unit-N/` may redirect into `teacher/`.

## 15. Instructional verification

Technical correctness is not instructional correctness.

Before shipping, confirm:

- the deck answers the actual CED learning objective
- the story remains historically accurate
- required examples are present and attached to consequences
- examples prove claims rather than float as trivia
- the mechanism is explicit where needed
- the deck does not drift into adjacent topics
- the final synthesis answers the topic question
- the AP reasoning move is visible without turning the lesson into test-prep jargon
- the retelling slide still captures the whole argument
- a ninth grader could retell the topic from the deck's structure
- every Key Concept band sits on a slide that actually teaches that Key Concept, and every Key Concept of the topic is banded somewhere

### Fact-check the teaching devices too

Every analogy, comparison, counterfactual, dramatic shorthand, hook, and framing sentence is a factual claim for review purposes.

A teaching device does not get a lower evidence standard because it is memorable.

The Topic 2.6 "year 900" counterfactual is the proof case: the underlying mechanism was useful, but the framing was too absolute and had to be corrected before it multiplied through the deck.

## 16. Technical verification

Confirm:

- canonical teacher data loads
- generated student data matches the canonical teacher source
- teacher-only notes do not leak into student bytes
- images load or degrade safely
- Teacher Command Center routing works
- lesson presentation links work
- projection controls actually traverse the intended slides
- relevant registries include the topic
- required CI gates pass on the exact commit

### A green check must be meaningful

Any check used as evidence that work is complete must be shown capable of failing, whether the check is permanent or disposable.

This includes:

- committed automated tests
- one-off browser scripts
- temporary DOM checks
- ad-hoc verification code
- throwaway scripts written only for that build

Before trusting the green result of a new or materially changed check, create a known-bad condition or fixture and confirm the check goes red. Restore the correct condition before shipping.

Do not intentionally break production on every topic build. This rule applies when developing or relying on a check whose ability to detect failure has not yet been demonstrated.

A check that cannot distinguish the right behavior from the wrong behavior is not verification.

## 17. Adjacent findings

Verification often reveals a real defect outside the topic being changed.

Do not silently fix it inside the current topic change.

Do not silently drop it.

Report it with:

- affected file or surface
- observed defect
- likely impact
- proposed fix
- why it was left out of the current scope

Jeff decides whether it becomes a separate fix.

This keeps topic commits narrow while preserving what the verification process discovered.

One exception (Jeff, 2026-12-14): a defect in a shared slide template that shows on the topic's
own slides may be fixed in the template during the build, when the fix is small, the slide
template browser test passes with the brand fonts across every deck afterwards, and the report
names it as a shared change. The full condition is rule 5 of the build-topic skill.

## 18. Ship

Follow the repository shipping contract in `CLAUDE.md` and `docs/TEACHING-OS.md`.

Do not call a presentation "done," "live," "synced," or "shipped" from:

- intention
- a commit existing
- a pull request existing
- one passing test
- a page looking correct locally
- a deployment attempt that has not been verified

The exact commit being shipped must pass the required gates before it lands on `main`.

## Independent AI review rule

When the user supplies another AI model's recommendation, critique, or draft, evaluate it independently against:

- the CED
- historical evidence
- this authoring standard
- the current repository state

Agreement is not the objective.

When useful, distinguish what to:

- keep
- modify
- reject
- verify

Do not fold another model's ideas in merely because they arrived later.

## Execution language

- "Plan it" or "show me" normally means stop after story, spine, evidence, narrative beats, retelling slide, and visual requirements.
- "Build it", "run it", or "fix it" means execute the full relevant pipeline through verification and shipping when repository access permits.
- If the story approval gate has already been satisfied, do not ask for approval again.
- If Jeff explicitly waives the story approval gate, proceed and disclose the waiver in the final build report.

## Compressed version

When this standard must be reduced to a few lines, preserve these ideas:

1. CED decides what must be learned.
2. Tell the ninth-grade story and find the spine before designing slides.
3. Every example needs a "so what"; examples serve claims rather than becoming trivia slides.
4. Start the student-facing sequence with a fast BeReady retrieval + bridge when prior learning exists.
5. The story decides the order and slide count.
6. Approve the story, name the retelling slide, then let assets and code enter.
7. One canonical teacher source generates the student deck.
8. Verify instruction and software separately, prove new checks can fail, report adjacent findings, then ship.
