# The AP Exam Guide

Read before changing anything under `ap-guide/`, `scripts/lib/ap-guide-content/`,
`scripts/lib/ap-guide-page.js`, `scripts/lib/ap-guide-deck.js` or the guide's teacher decks.

## What it is

The eBook's sibling, added 2026-12-01: one page per AP exam question type (short-answer,
document-based, long essay, stimulus-based multiple choice) behind a hub at
`ap-guide/index.html`. The front door links the hub (nav and its own section), and every unit
hub's top nav links it. Each page has the same parts: what it is, how it is read, the moves,
a time plan, weak-and-strong models, common mistakes, and links to the College Board's real
scored samples. Multiple choice swaps the rubric, moves and models for what the questions
test, a four-question stimulus routine and one worked question.

Each page also has a teacher projector deck, `teacher/ap-guide-<id>-os.html`, listed on the
command center under "AP Exam Guide". The guide page is the student version; there is no
student deck.

## Where the words come from

Three sources, each the only place its words live. Never retype one into another.

| Source | Holds |
|---|---|
| `scripts/lib/ced-source/free-response.js` | the College Board's wording: exam overview, section descriptions, rubrics and decision rules, task verbs, what multiple choice tests |
| `scripts/lib/writing-moves.js` | the plain-language moves, the same text as the lessons' Writing Move boxes and Yukichi |
| `scripts/lib/ap-guide-content/<id>.js` | what only the guide says: time plans, practice prompts and models, mistakes |

`hub.js` declares the page list (`pages`) and the College Board links. Nothing scans the folder.
Build with `npm run build:ap-guide`; `--check` is in the reproducibility suite. Never
hand-edit a generated page, deck or deck data file.

## Rules

- **Point values print here and nowhere else a student sees** (Jeff, 2026-12-01). The guide
  shows the rubric as the College Board publishes it so students can plan their time; lessons
  stay point-free under the writing spine rule of 2026-11-22.
- **A model is never an answer key.** Practice prompts are written for the guide and never
  used for a grade. `scripts/test/ap-guide.test.js` fails if any prompt or model shares eight
  words in a row with a graded prompt in `assets/data/skills-map.js`. A practice passage is
  always labeled as written for this guide and is never attributed to a real person.
- **Check new practice items against the private assessments by hand, and never describe
  them here.** The overlap test sees only graded prompts in this repository; the exams and
  quizzes in AndersonLogic-OS are invisible to it. Before adding or changing a practice
  passage, model or worked question, compare it with them and keep it off any source they
  use. Record what was found in AndersonLogic-OS, never in this public repository, because a
  note saying what an unreleased exam contains is itself a leak.
- **No question bank and no full practice DBQ.** A bank would be an assessment (those live in
  AndersonLogic-OS); a seven-document set is class or AP Classroom work.
- **No answer boxes, no capture, no script.** The guide is reference, like the eBook.
- **Outbound links go to collegeboard.org only**, or to a clip a content module declares in
  `videos`. The video slot is hidden until a real clip is supplied; never invent one.
- **The CED wins.** If the College Board publishes a new edition, update `free-response.js`
  from the PDF (never from memory), say which edition, and rebuild.
- File and folder names avoid "exam", "quiz" and the other words `no-answer-keys.test.js`
  refuses. That gate reads file names.

## Checks

- `scripts/test/ap-guide.test.js` (offline): CED rubric rows and totals, shared moves, the
  graded-prompt overlap check, links, the page shell, no em or en dashes, labeled practice
  sources, hub and front-door links, and the decks' MUST LAND keys, preflight and run of show.
  Every check has a negative control.
- `validate.js`, "AP Exam Guide is generated and linked".
- `scripts/test/ebook-a11y.test.js` (browser) runs its full WCAG pass over the guide pages too.
