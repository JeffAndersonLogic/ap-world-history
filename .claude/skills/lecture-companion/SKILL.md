---
name: lecture-companion
description: "Turn a recorded BeHistorical class lecture into a slide-by-slide catch-up guide for students who missed class, paired with the topic's student slide deck and delivered as a Google Doc in Jeff's Drive. Reads the lecture from Granola (transcript, or its AI summary on the free plan), an audio file, or a pasted transcript; matches it to the slides Jeff names; checks every claim against the deck, the CED source and the history; strips anything students said; and adds audio timestamps when a real recording exists. With a real recording it can also make version C, a video: Jeff's own voice playing over each student slide with his notes beside it, Check yourself pauses, and on-screen Clarification boxes where the recording and the history differ. Use whenever Jeff says 'I recorded my lecture', 'make a catch-up for the kids who were absent', 'lecture companion', 'turn my Granola notes into something for absent students', 'pair my lecture with the slides', 'make a video of my lecture', 'combine my lecture audio with my notes', or '/lecture-companion'. Not for building or changing a deck (build-topic, presentation-images) and never a route for lecture audio or student voices into this public repository."
---

# Lecture Companion

First built for Topic 5.2 on 2026-12-03 (Google Doc "Topic 5.2 Lecture Companion: Slides 6
to 11 (December 3)"), written down so every absent-student guide gets the same care.

**What it is:** a page an absent student reads beside the student slide deck. For each
slide: what is on it, what was taught about it in class, and one "Check yourself"
question. Slides that were rushed or skipped are labelled honestly and explained from the
deck. It supplements the lesson; it never replaces or rewrites the approved story.

It comes in three versions. **A** is that page as a Google Doc. **B** is the same page with
audio timestamps. **C** is a video (first made for 5.2 on 2026-12-03): Jeff's recording
plays while the slide it is about shows on the left and his notes change on the right, with
a Check yourself pause at the end of each slide. C needs a real recording; Granola has none.

## Arguments

`/lecture-companion <topic> <slides A-B> [source] [notes]`

Collect these before starting; ask only for what is missing:

1. **Topic** (e.g. 5.2) and **slide range** as Jeff gave it.
2. **Which slides were barely covered or skipped.** Jeff usually says so ("10 and 11 are
   barely referenced"). Believe him over the notes.
3. **Source:** a Granola note title, an audio file (Drive or uploaded), or a transcript.
4. **Class date** (default today) and **what comes next class**, if he said.
5. **Version:** A (written guide), B (guide plus audio timestamps) or C (video). B and C
   need a real recording. "Combine my audio with my notes", "a video", "a presentation file
   with my lecture" all mean C.
6. **His notes, if he has written them** (5.2: a finished Canvas page, pasted as HTML).
   They become the text of the guide or the video's notes panel. They still go through
   step 5: his notes were accurate for 5.2, his spoken words in six places were not.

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
- Transcribe it with `video/transcribe.py` (works in a cloud session, tested
  2026-12-03; about 8 minutes for a 25-minute lecture on 4 CPUs, so run it in the
  background and do steps 2 and 3 meanwhile). Setup, in the scratchpad:

  ```bash
  python3 -m venv wv && ./wv/bin/pip install -q faster-whisper
  ffmpeg -loglevel error -i lecture.m4a -ac 1 -ar 16000 lecture16k.wav
  ./wv/bin/python -I <repo>/.claude/skills/lecture-companion/video/transcribe.py \
    lecture16k.wav . "Names in this lecture: Stamp Act, Estates-General, Toussaint Louverture"
  ```

  Always feed it the 16 kHz WAV: the PyAV that pip installs with faster-whisper refuses
  to open a file itself (`unexpected keyword argument 'metadata_errors'`). The quoted
  names help it spell the topic's people and places. If the install or the model
  download is blocked, say so and ask for the phone's own transcript. Never invent
  timestamps.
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
- **Version C publishes the recording itself, so a student's voice in it would reach
  every student who watches.** Reading the transcript is not enough: a quiet student
  across the room is often not transcribed at all, and sentence timestamps swallow the
  pauses where an answer would sit. Run `video/check-student-voices.py` (step 8C) and
  cut anything that is not Jeff.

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

## Step 8C: Version C, the lecture video

Steps 1 to 6 are the same for C; step 7 becomes the scene file and step 8 becomes the
build below. The scripts are in `video/`, and `video/examples/topic-5-2-slides-6-11.json`
is 5.2's complete scene file, the model for every later one. Work in the scratchpad: no
frame, soundtrack or video ever enters the repository.

**What the student sees** (1920x1080, one still frame per scene):

- a title card: what this is, that the notes change as the lecture moves on, pause at
  Check yourself, and trust a Clarification box over the recording;
- per slide, one or more **lecture scenes**: the student slide on the left (the student
  deck's numbering), its Why it matters / Notice / Compare line under it, and Jeff's notes
  on the right, with a Clarification box when needed and "part 2 of 7" at the foot;
- a **check scene** at the end of each slide: the Check yourself card and "Pause the video
  and answer", held about 9 seconds in silence;
- a slide that was **not reached** gets a silent reading scene (about 45 seconds, chip
  "No recording · pause and read") with its notes. **Never voice it with text to speech
  or any voice that is not Jeff's:** that puts words in his mouth;
- a closing card: the topic's formula, a Try it prompt, Coming next class.

**1. Shoot the slides.** From the repo root, serve it and shoot the student deck:

```bash
(cd <repo> && python3 -m http.server 8765 >/dev/null 2>&1 &)
node <skill>/video/shoot-slides.js <unit> <X-Y> <first> <last> <scratch>/slides
```

Include the slide shown during any opening taught before the range (5.2: slide 5, the
recipe). Look at one picture before going on: the whole slide must be in it.

**2. Time the lecture against the slides.** Read `transcript.txt` and write down the
recording second where each slide's talk starts, and inside a slide where each new point
starts. Two things 5.2 taught:

- **Follow what Jeff was saying, not his notes' slide headings.** He taught the
  Declaration's intended audience while slide 6 was still up, though his notes put it
  under slide 7, so that point is a notes page on slide 6 in the video.
- **Change the notes when he changes the point.** 5.2's slide 6 ran 12 minutes; split it
  into seven notes pages, each starting where he starts that point. A frame that does not
  change for twelve minutes loses a fourteen-year-old.

Trim talk that is not for absent students (how the rest of class will run, a video only
the room watched) from the ends, and say so in the report.

**3. Write the scene file** (`scenes.json`, after the example):

```json
{ "topic": "5.2", "unit": 5, "label": "Topic 5.2 · Lecture",
  "scenes": [
    { "id": "intro", "type": "card", "html": "<div class=\"eye\">...</div><h1>...</h1>", "dur": 14 },
    { "id": "s6c", "slide": 6, "label": "Slide 6", "heading": "A republic with no king",
      "chip": "Recorded in class", "audio": [388.5, 465.8],
      "notes": "<ul><li><strong>The grievance.</strong> ...</li></ul>",
      "fix": "The Stamp Act taxed printed paper ..., not personal letters.",
      "matters": "The American Revolution worked ...", "mattersLabel": "Why it matters",
      "page": "America, part 3 of 7" },
    { "id": "s6-check", "slide": 6, "label": "Slide 6", "heading": "A republic with no king",
      "chip": "Pause and answer", "chipRead": true, "check": "For the American Revolution, ...",
      "matters": "...", "dur": 9 }
  ] }
```

A scene with `audio` plays that stretch of the recording (seconds) and lasts as long as
it; a scene with `dur` is silent. `notesTitle` replaces "What we covered in class"
(5.2's slide 11: "Not reached in class: read this"). Back-to-back `audio` ranges should
meet exactly, so not a word is lost between two scenes. Text is HTML, and the writing
rules of step 7 apply to all of it.

**4. Clarification boxes.** A recording cannot be corrected, so every step 5 finding that
Jeff *said* goes on screen as a `fix` on the scene playing at that moment, in one or two
plain sentences giving the accurate version. 5.2 had six (the Stamp Act and letters,
"luxury" taxes, the king's spending, the 2-to-1 votes, the Tennis Court Oath, Haiti's
timing and share enslaved). The title card tells students to trust the box. Jeff's notes
give the accurate version in the notes panel too.

**5. Render**, then look at the busiest frames (a table, a box plus three bullets):

```bash
node <skill>/video/render-scenes.js scenes.json <scratch>/slides <scratch>/frames
```

`OVERFLOW in scene <id>` means that notes panel spills: split the scene at a point
where Jeff changes subject, never shrink the type.

**6. Check for students' voices** (step 6). Needs `words.json` from step 1:

```bash
./wv/bin/python -I <skill>/video/check-student-voices.py lecture16k.wav words.json
```

It measures every pause between Jeff's words and transcribes again, amplified, the
loudest pauses, every pause over 3 seconds and the pause after every question he asked
the room. Read each line:

- Jeff's own clipped words ("And", "So vote it") at his usual loudness: his voice.
- A sentence he did not say, an answer to his question, or a voice clearly quieter than
  his: a student. Put its `[start, end]` in `cuts.json`.
- Unsure: give Jeff the **video** time (recording time plus the title card) to hear it.

5.2 found no student; the one close call was "Tax." after "How do governments generate
money?", which loudness and timing showed was Jeff's own "Taxes, right?". Say in the
report that this is evidence, not hearing.

**7. Assemble** (absolute paths; `cuts.json` only if step 6 found something):

```bash
python3 -I <skill>/video/assemble.py $PWD/scenes.json $PWD/frames $PWD/lecture.m4a \
  $PWD/Topic-X.Y-Lecture-Slides-A-to-B.mp4 [$PWD/cuts.json]
```

It cuts the recording into the scenes' stretches with 40 ms fades, adds the silences,
normalises loudness to -16 LUFS, holds each frame for its stretch, and writes
`chapters.txt`. 5.2: 27 minutes, 1080p, 41 MB, about a minute to build.

**8. Prove it, before reporting it done.** A file existing proves nothing:

- `ffprobe` the duration against the sum of the scenes;
- at three scene changes spread through the video, cut 6 seconds of the finished file
  (`ffmpeg -ss <t> -t 6 ... -ac 1 -ar 16000 c.wav`), transcribe it, and check the words are
  the first words of that scene's `audio` range; grab the frame 2 seconds in and check it
  is that scene;
- `ffmpeg -i video.mp4 -af ebur128 -f null -` reports about -16 LUFS integrated.

The scripts were last proven on 2026-12-03: rebuilt from the 5.2 example they reproduced
that day's video to the tenth of a second, and a 2-second cut made it exactly 2 seconds
shorter, with only the chapters after the cut moving.

## Step 9: Report to Jeff

1. The Doc link, and that only he can see it until he shares it.
2. The source used and its limits (summary vs transcript, no audio from Granola).
3. Which slide numbering you used, if his and the student deck's differed.
4. The accuracy changes, as a short list with reasons.
5. Sharing steps: open, skim, Share → anyone with the link can view, post in Canvas.
6. For next time, if he wants version B or C: run the phone's voice recorder alongside
   Granola and drop the file in Drive, and say slide numbers aloud while presenting.

For version C, in place of 1 and 5: the video file (sent with `SendUserFile`, display
`render`, with its scratchpad path), its length and size; the chapter list from
`chapters.txt` with friendly names, for him to paste under the video in Canvas; what was
trimmed from the recording and why; every Clarification box, with its time in the
recording; what the student-voice check found, and the video times of any spot he should
hear for himself; and where to post it: **inside Canvas only** (Studio, or Upload Media
on the topic's overview page), never behistorical.com or anywhere public. The scratchpad
is temporary, so tell him to download the file the same day.
