# BeHistorical

BeHistorical is a static AP World History: Modern lesson platform built around a consistent ten-module learning path, evidence-based writing, interactive First & 10 readings, and BeInTheRoom historical decision simulations.

## Current build

Every count below carries an HTML comment marker, and `scripts/validate.js`
fails the push if one of them stops matching what that run actually counted.
This list said 35 scenarios and five Foundations stacks until 2026-09-14, when
the real figures were 61 and six: the repository had grown and the front page
had not, and nothing existed that could tell a current figure from a remembered
one. Update the number, not the marker.

- All <!--count:unit-topics-->71 AP topic lesson stacks are present on disk.
- <!--count:combined-lessons-->5 combined lesson stacks are built, each one page teaching two CED topics together for spring 2027 (one closes with a third topic). They are registered in `scripts/lib/combined-lessons.js`, which lists the ones still to build.
- Unit 9 Topics 9.4–9.9 are built, CED-aligned, and linked.
- <!--count:linked-scenarios-->63 BeInTheRoom scenarios are linked from a lesson module. That is the denominator to quote: scenario *files* on disk is a larger number, because a few sit unlinked on purpose, and "non-capstone" was a third count used in an earlier version of this list.
- Foundations includes <!--count:foundations-->6 complete pre-course topic stacks.
- The repository validator currently reports zero deployment-blocking errors.

A count is not a quality claim. "Linked" means a lesson module points at it and
the link resolves; whether the history in it is any good is a separate judgment
that no check in this repository makes.

Open `index.html` through a local static server to explore the student site. Open `docs/command-center.html` for the generated project inventory.

Unit 2 has a visual [Network Atlas](unit-2/network-atlas.html), embedded on the unit hub. Students click routes or places to read information and switch topic or seasonal views. It is a reference graphic, not a module or assignment: no questions, writing, grading, or submission. See [the atlas guide](docs/UNIT-2-NETWORK-ATLAS.md).

## Architecture

Each standard lesson uses:

1. A thin shell in `unit-N/lesson-N-N-slug.html`
2. Topic content in `assets/data/lesson-N-N-slug.js`
3. Runtime amendments in `assets/data/lesson-N-N-renderer-config.js`
4. The shared renderer in `assets/js/behistorical-topic-renderer-v1.js`
5. A standalone First & 10 reading plus a `-capture.html` iframe wrapper
6. An optional BeInTheRoom scenario in `beintheroom/unit-N/`

The required module order and authoring rules are documented in `CLAUDE.md`.

For AI-assisted presentation work, `docs/PRESENTATION-AUTHORING.md` is the canonical instructional-design standard and `docs/TEACHING-OS.md` is the implementation contract. Cross-model entry instructions live in `AGENTS.md`, with provider-specific pointers in `CLAUDE.md` and `.github/copilot-instructions.md`. The locked workflow starts from the College Board framework, runs a course-constraint check, develops and approves the ninth-grade story and spine, names the retelling slide, then moves into assets, code, separate instructional and technical verification, adjacent findings, and shipping.

## Local commands

```bash
npm test                  # the gate: validate.js + offline tests, ~5s
npm run test:browser      # seven Chromium tests (needs: npm i playwright-core)
npm run test:all          # both suites
npm run hooks:install     # run the gate before every push
```

`npm test` is what CI and the pre-push hook run. Every underlying script is still
callable directly and has an `npm run` alias in `package.json`:

```bash
node scripts/validate.js
node scripts/generate-status-manifest.js
node scripts/build-unit6.js
node scripts/build-unit9.js
node scripts/normalize-student-facing-language.js
node scripts/build-foundations-readings.js
```

Checks run on every push via `.github/workflows/validate.yml`. The checks that
need the network, notably `check-image-urls.js`, run nightly instead, so a
Wikimedia outage can never fail a commit.

- `validate.js` checks lesson contracts, form keys, First & 10 wiring, and shell structure.
- `generate-status-manifest.js` refreshes the data used by `docs/command-center.html`.
- `build-unit6.js` deterministically rebuilds Topics 6.1–6.8 and the Unit 6 simulations.
- `build-unit9.js` deterministically rebuilds Topics 9.4–9.9 and the five associated Unit 9 simulations.
- `normalize-student-facing-language.js` keeps Canvas guidance and the classroom MagicSchool link consistent.

## Student response flow

BeHistorical is the thinking and drafting space; students submit assessed work through Canvas. The Gather All My Work panel assembles every response into one labelled document with a machine-readable record footer, and `scripts/parse-canvas-submissions.js` turns the downloaded submissions into an analysis table plus an exceptions report. See `docs/CANVAS-CAPTURE.md`. The AI Coach is for questioning, verification, and revision, not answer generation.

The Google Form and the Teacher Hub dashboard that read its response sheet were both retired on 2026-08-07. `docs/FORM-CONTRACT.md` and `docs/TEACHER-HUB.md` record why, and what the replacements have to guarantee that those did not.

## License

All rights reserved. The repository is public only because GitHub Pages serves
the course site from it; see `LICENSE` for the terms and the third-party
material it does not cover.

## Source alignment

Lesson standards are aligned to the AP World History: Modern Course and Exam Description. Units 6 and 9 were checked against the edition effective Fall 2026. Historical claims and source adaptations should be verified during each topic's content-quality pass before classroom release.
