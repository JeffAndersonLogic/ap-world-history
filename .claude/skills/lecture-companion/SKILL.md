---
name: lecture-companion
description: "Turn a recorded BeHistorical class lecture into a slide-by-slide catch-up guide for students who missed class, paired with the topic's student slide deck and delivered as a Google Doc in Jeff's Drive. Reads the lecture from Granola (transcript, or its AI summary on the free plan), an audio file, or a pasted transcript; matches it to the slides Jeff names; checks every claim against the deck, the CED source and the history; strips anything students said; and adds audio timestamps when a real recording exists. Use whenever Jeff says 'I recorded my lecture', 'make a catch-up for the kids who were absent', 'lecture companion', 'turn my Granola notes into something for absent students', 'pair my lecture with the slides', or '/lecture-companion'. Not for building or changing a deck (build-topic, presentation-images) and never a route for lecture audio or student voices into this public repository."
---

# Lecture Companion

First built for Topic 5.2 on 2026-12-03 (Google Doc "Topic 5.2 Lecture Companion: Slides 6
to 11 (December 3)"), written down so every absent-student guide gets the same care.

**What it is:** a page an absent student reads beside the student slide deck. For each
slide: what is on it, what was taught about it in class, and one "Check yourself"
question. Slides that were rushed or skipped are labelled honestly and explained from the
deck. It supplements the lesson; it never replaces or rewrites the approved story.

## Arguments

`/lecture-companion <topic> <slides A-B> [source] [notes]`

Collect these before starting; ask only for what is missing:

1. **Topic** (e.g. 5.2) and **slide range** as Jeff gave it.
2. **Which slides were barely covered or skipped.** Jeff usually says so ("10 and 11 are
   barely referenced"). Believe him over the notes.
3. **Source:** a Granola note title, an audio file (Drive or uploaded), or a transcript.
4. **Class date** (default today) and **what comes next class**, if he said.
5. **Version:** A (written guide) or B (guide plus audio timestamps). B needs real audio.

## Step 1: Get the lecture

Work down this list and record which source you used and whether it is **verbatim**
(transcript) or **a summary** (AI notes). That difference changes step 5.

**Granola** (Jeff's usual route):

- `search_meetings` with the title as `query` and `from_date` about a week back. Titles
  drift ("impact" vs "impacts"), so search by meaning, not exact match.
- Try `get_meeting_transcript` once. **Jeff's Granola is on the free plan (as of
  2026-12-03): it returns a paid-plan error.** Do not retry; tell Jeff in one line.
- Fall back to `get_meetings`, which returns Granola's AI summary. The summary was enough
  to build 5.2's guide, but it is the summarizer's paraphrase, not Jeff's words.
- **Granola keeps no audio file**, as far as is known, so it can never support version B.
  Say so if Jeff asked for B, build A, and give him the version-B route below.

**An audio file** (phone recording in Drive, or uploaded):

- Download it into its own new directory in the scratchpad. Never into the repo.
- Transcribe it with timestamps (e.g. `pip install faster-whisper`). **Untested in this
  environment as of 2026-12-03:** if the install or the model download is blocked, say
  so and ask for the phone's own transcript instead. Do not invent timestamps.
- Transcription garbles names (Ibn Battuta, Zheng He, Tenochtitlan): correct spellings
  from the deck.

**A pasted or Drive transcript:** use it as is, treated as verbatim.

## Step 2: Map Jeff's slide numbers to the student deck

**Jeff numbers slides from the teacher projector; students see the student deck, and the
two are offset.** The teacher deck's first slide is a Teacher Preflight that the student
deck strips (`scripts/build-teaching-os-student-decks.js` drops `phase: 'preflight'` and
`teacherOnly`). For 5.2, teacher slide 7 is student slide 6. Map with the builder's own
filter rule, not by title (titles repeat: 5.2's preflight shares its title with the last
slide, and each day opens with the same recall title). Then use **student deck numbers**
in the guide, because that is the counter students see.

```bash
T=5-2
node -e '
global.window={};
require("./teacher/data/topic-'$T'-teaching-base.js");
require("./assets/data/presentations/topic-'$T'-student.js");
const t=window.BEHISTORICAL_TEACHING.slides, s=window.BEHISTORICAL_STUDENT_DECK.slides;
let n=0;
t.forEach((x,i)=>{const kept=x.phase!=="preflight"&&!x.teacherOnly; if(kept) n++;
  const ok=kept&&s[n-1]&&s[n-1].title===x.title;
  console.log("teacher",i+1,"| student",kept?n:"-",kept&&!ok?"MISMATCH":"","|",x.title)});'
```

A `MISMATCH` line means the student deck is out of date with the teacher deck; stop and
tell Jeff rather than guess which numbering students see.

Then dump the student slides in range (`JSON.stringify(s[i], null, 1)`) and read each
one's text, footer, quote and `kc`. If the range Jeff named under teacher numbering and
under student numbering cover different slides, compare both against the lecture content
and say which reading you used in the final report.

Confirm the student deck is live, since the guide links to it:
`git fetch -q origin main && git ls-tree origin/main --name-only unit-N/presentation-topic-X-Y-student.html`.
The link is `https://behistorical.com/unit-N/presentation-topic-X-Y-student.html`.

## Step 3: Read the CED for those slides

Per CLAUDE.md, the CED means `scripts/lib/ced-source/unit-N.js`, never a copy. Read the
topic's entry and every Key Concept sentence whose code appears in a slide's `kc`. If a
slide teaches something the CED names and the lecture skipped it (5.2: the Declaration of
the Rights of Man), the guide includes it, briefly, from the slide.

## Step 4: Match the lecture to the slides

Classify each slide in range: **covered**, **brief**, or **not reached**. Jeff's notes
win. Material taught just before the range (5.2: the "recipe" opening) becomes a short
"Before you start" section. Anything taught that belongs to a later lesson becomes the
"Coming next class" line, not new content.

## Step 5: Check every claim

Check each statement from the lecture against the slide, the CED and the historical
record. AI summaries flatten history; in 5.2 the summary held five problems:

| Summary said | Accurate version used |
|---|---|
| Soldiers quartered in colonists' homes | Colonies had to house and supply soldiers (mostly inns, barracks, empty buildings) |
| Tennis Court Oath: commitment to democratic government | Vowed not to disband until France had a constitution |
| King's tax plan voted down 2-1 every time | The fight was over voting by estate; the two privileged estates could outvote the Third two to one |
| Taxes on luxury goods | Taxes on imported goods such as glass, paper, paint and tea |
| Haiti 80% enslaved | The slide's wording: more than five enslaved people for every free person |

Rules:

- **Write the accurate version in the guide and list every change for Jeff**, with the
  reason. Never silently copy an error, and never silently drop something he taught.
- When the source was a summary, say you cannot tell whether a problem was his words or
  the summarizer's, and suggest a quick correction in class if it was his.
- When the slide and the history disagree, use the history, report the slide as an
  adjacent finding, and do not edit the deck from this skill.

## Step 6: Strip students out

- No student names, questions, comments or voices in the guide. Teach only what Jeff
  taught.
- **The recording and the transcript never enter this repository.** It is public and
  every tracked file is served at behistorical.com. They stay in the scratchpad, Granola
  or Jeff's Drive.
- No answer key. "Check yourself" questions are fine; a separate answer sheet is an
  assessment and belongs in AndersonLogic-OS, not here.

## Step 7: Write the guide

Voice: a ninth grader reading alone at home. Plain words, every term defined the first
time, "we" for the class. **No em or en dashes in sentences** (Jeff's global rule).
Never put a paraphrase of Jeff in quotation marks; only quote primary sources exactly as
the slide gives them.

Structure (HTML, converted to a Google Doc on upload):

```
h1  Topic X.Y Catch-Up: Slides A to B
p   For students who missed class on <weekday, Month D>. ...
h2  How to use this page        (ol: open the deck link, go to slide A; slide first, then
                                 read; answer each Check yourself before moving on)
h2  Before you start: <opening idea>      (only if taught before slide A)
h2  Slide N: <short title> (<place, dates>)   one per slide in range
      [version B only]  p  Listen: this slide starts at mm:ss in the recording.
      [brief/not reached]  p i  We only touched on this slide in class... /
                                We did not get to this slide in class...
      p   On the slide: <what the student is looking at>
      p   What we covered in class:   ul of 2 to 5 bolded-lead bullets
      p   Why it matters / Notice / Compare: <one line tying to the topic question>
      p   Check yourself: <one question that makes them use the slide>
h2  Put it together    (the topic's one-sentence formula, a Try it prompt,
                        Coming next class: ...)
```

Tables (like 5.2's three estates) are fine where the lecture used one.

## Step 8: Deliver

- `mcp__Google_Drive__create_file` with `contentMimeType: text/html` and the HTML as
  `textContent`; it converts to a Google Doc. Title:
  `Topic X.Y Lecture Companion: Slides A to B (Month D)`.
- Read it back with `read_file_content` and check every section arrived.
- **Do not share it.** Jeff shares it and posts the link in Canvas.
- For version B, Jeff posts the audio inside Canvas (class-only), never publicly; the
  guide's timestamps point to that recording.

## Step 9: Report to Jeff

1. The Doc link, and that only he can see it until he shares it.
2. The source used and its limits (summary vs transcript, no audio from Granola).
3. Which slide numbering you used, if his and the student deck's differed.
4. The accuracy changes, as a short list with reasons.
5. Sharing steps: open, skim, Share → anyone with the link can view, post in Canvas.
6. For next time, if he wants version B: run the phone's voice recorder alongside
   Granola and drop the file in Drive, and say slide numbers aloud while presenting.
