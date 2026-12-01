# AP Exam Guide Claim Ledger

The practice models, passages and worked question in `scripts/lib/ap-guide-content/` are held to
the same standard as a topic build: independent reviewers, findings written here as `PENDING`
the moment a pass ends, then each one marked with its disposition as the fix lands (the rule of
2026-11-16). Exam-format facts are not in this ledger: they come from
`scripts/lib/ced-source/free-response.js`, transcribed from the Fall 2026 CED and checked against
the PDF's text sentence by sentence.

## Review findings

### Round 1, reviewer A: historical fact-check (2026-12-01)

Verdict: sound overall; B is an unambiguous best answer. Fix the Baghdad answer and the two
overclaims in the DBQ sourcing model before students imitate them. No dashes found.

| # | Where | Finding | Proposed fix | Status |
|---|---|---|---|---|
| A3 | short-answer (b) strong | "the Mongols controlled and protected most of the route": by 1271 the empire had split into rival khanates and Kaidu's war made Central Asia dangerous | "because Mongol rulers controlled most of the lands along his route" | Fixed as proposed |
| A4 | short-answer (c) strong | "destroyed Baghdad": the city was sacked, not erased; it went on as an Ilkhanid provincial city | "sacked Baghdad" | Fixed as proposed |
| A5 | short-answer (c) strong | "killed much of its population": tolls are uncertain; larger figures doubted | "killed tens of thousands of its people" | Fixed as proposed |
| A6 | short-answer (c) strong | "wiped out the scholars and libraries": overstated (al-Tusi served Hülegü; Maragheh drew on Baghdad's books) | "killed scholars and destroyed libraries" | Fixed as proposed |
| A13 | document-based sourcing strong | "every reason": overstated | "strong reasons" | Fixed as proposed |
| A14 | document-based sourcing strong | "the silver ... was produced through coerced Indigenous labor": Potosí also used paid mingas; Mexican mines mostly wage labor | "much of the silver" | Fixed as proposed |
| A17 | long-essay evidence strong | "they made an army and a bureaucracy loyal to the ruler alone": the Janissaries later became a political force (Osman II, 1622) | "they were meant to form" | Fixed as proposed |
| A19 | long-essay complexity strong | "a Muslim ruling class": Akbar brought Hindu Rajput nobles into the ruling class, which is the point | "a Muslim dynasty" | Fixed as proposed |
| A21 | multiple-choice A note | "more than a thousand years before": roughly 900 to 1,150 years | "about a thousand years before" | Fixed as proposed |
| A22 | multiple-choice B | much of the westward movement was knowledge of gunpowder, then weapons | "The spread of gunpowder and gunpowder weapons from China ..." | Fixed as proposed |
| A23 | multiple-choice B note | "across the empire": Europe was never in it, and it had split by the 1300s | "along routes the Mongols controlled" | Fixed as proposed |
| A25 | multiple-choice C note | "the wrong ocean": the passage is about overland Eurasia | "across the Atlantic, not Eurasia, and long after the Mongol Empire broke apart" | Fixed as proposed |
| A26 | multiple-choice D note | "a region the Mongols did not rule": they raided Punjab, sacked Lahore (1241), held lands west of the Indus | "a state the Mongols raided but never conquered" | Fixed as proposed |
| A27 | multiple-choice D | optional: add the date | "founded in 1206" | Fixed as proposed |

### Round 1, reviewer B: AP rubric fidelity, time plans, readability (2026-12-01)

Judged against the decision rules in `free-response.js`. Each finding was evaluated on its own
merits before acting; where the proposed rewrite itself overreached, the disposition says so.

| # | Where | Finding | Proposed fix | Status |
|---|---|---|---|---|
| B1 | multiple-choice takeaway | "Three of the four choices are true statements": all four are true, B included | "All four choices are true statements." | Fixed as proposed |
| B2 | document-based blurb | "The single largest share of the exam": multiple choice is 40%, the DBQ 25% | "worth more than any other single question" | Fixed as proposed |
| B3 | document-based thesis why; writing-moves complexity step 2 | a qualified thesis alone rarely earns complexity; the rubric needs more than a phrase or reference | why note: the limit is a start, it counts only when explained with evidence; move step: set it up in the thesis, develop it with evidence | Fixed: why note rewritten; the shared complexity move now reads "Set it up in your thesis, then develop it with evidence in a full paragraph or across the essay." Rebuilt the lesson data and Yukichi files; no taught lesson uses this move yet |
| B4 | document-based thesis strong | one 70-word sentence; its reasons explain why silver moved, not how it transformed the economy | two sentences, reasons about transformation | Fixed in two sentences with reasons about transformation. The reviewer's own rewrite ("first currency traded on every inhabited continent", Spain building the Manila route) was not used: both overclaim |
| B5 | document-based sourcing | ties the letter to coerced labor, which is not the modeled thesis; "mita" never explained | explain the mita in the prompt; tie the purpose back to the thesis | Fixed as proposed: the mita explained in the prompt; the purpose now tied to the modeled thesis |
| B6 | long-essay evidence | one Ottoman example cannot show a shared method | add Safavid ghulams, or soften and tell students to do it at least twice | Fixed without new claims: "one example of the method", and the why note asks for a second example from another empire |
| B7 | long-essay complexity | tolerance and forced Shia Islam are opposite methods, not similar ones; borderline for a reader | rewrite around "same goal, opposite methods" | Fixed as proposed, with the jizya named |
| B8 | multiple-choice clock | steps add up to 75 seconds, not about a minute; rereads the source per question against the page's own advice; nothing says to answer every question | per-set and per-question steps; never leave one blank | Fixed: one minute a set, 45 seconds a question, never leave one blank. "A wrong answer costs nothing" not used: scoring of wrong answers is not in the CED file |
| B9 | document-based, long-essay clock | per-step times are suggestions; LEQ "add or sharpen your complex point" invites the tacked-on sentence | say the step times are suggestions; decide the complex point while planning; check it is explained with evidence | Fixed: step times called suggestions, complex point decided while planning and checked at the end. The reviewer's "one shared 100-minute section" not stated: the CED gives per-question times |
| B10 | long-essay rubric link and move card | "Evidence Beyond the Documents" on a page with no documents | name it "Specific Evidence" on the long essay page | Fixed: page-level moveNames renames the heading and link on the long essay page only; the move text is unchanged |
| B11 | multiple-choice intro | "Most wrong choices are not false": overclaim | "Many wrong choices are not false." | Fixed as proposed |
| B12 | short-answer (c) | population claim | already fixed as A5 | Already fixed as A5 |
| B13 | long-essay samplesNote | "with the choice now inside the question" is opaque | "you choose which developments in the prompt to write about" | Fixed as proposed |
| B14 | short-answer clock | for a historian, the date is when they wrote | add it to the first step | Fixed as proposed |
| B-gapA | short-answer | Question 3's non-text source has no routine | one sentence: read title, labels, dates; say what it shows | Fixed: third intro paragraph on the short-answer page |
| B-gapB | document-based | the two-point document-evidence row has no model | a quote-versus-describe pair on a described document | Fixed: a fourth DBQ model, quote versus describe, on a described (not quoted) document |
| B-gapC | long-essay mistakes | the new introduction is not addressed | do not copy the introduction as contextualization | Fixed as proposed |

### Round 2, reviewer C: fresh combined review (2026-12-01)

Clean on exam format, timings, the short-answer models, the worked question, the DBQ thesis and
contextualization, and the LEQ thesis and evidence. The dashes on the rendered DBQ page are inside
the College Board's quoted decision rules and stay.

| # | Where | Finding | Proposed fix | Status |
|---|---|---|---|---|
| C1 | long-essay complexity | closing line says the methods differed, contradicting the modeled thesis | "The empires shared most of their methods, but on religion the same goal led them to opposite choices." | Fixed as proposed |
| C2 | long-essay complexity | Rajput service came from marriage alliances and mansabdari ranks, not from ending the jizya | "and bringing Hindu Rajput nobles into his army and government" | Fixed as proposed |
| C3 | document-based Document 5 | much of China's late 1500s silver came from Japan; "foreign ships" does not license "American silver" | name the Americas and Manila in the described document | Fixed: Document 5 now names silver from the Americas traded through Manila; the weak and strong models follow it |
| C4 | document-based sourcing prompt | the Spanish adapted the mita from the Inca mit'a | "a labor system the Spanish adapted from the Inca" | Fixed as proposed |
| C5 | writing-moves thesis step 4 | "at the start of your answer" conflicts with the clocks (context first); the rubric allows introduction or conclusion | "in your introduction" | Fixed as proposed |
| C6 | short-answer masthead | "3 points" beside the section's weight reads as the whole section | "3 points a question" | Fixed as proposed |
| C7 | hub howTo | says every page shows a rubric; multiple choice has none | "Every free-response page's" | Fixed as proposed |

### Round 3, reviewer D: fresh combined review (2026-12-01)

No must-fix. History, rubric fit, May 2027 format and the free-response time plans all clean.
This is the third round, the limit of the loop; both findings are fixed below.

| # | Where | Finding | Proposed fix | Status |
|---|---|---|---|---|
| D1 | multiple-choice clock | 1 min a set plus 45 sec a question comes to 55 to 59 minutes for 14 to 18 sets, over the 55 allowed | 40 sec a question (51 to 55 minutes) | Fixed as proposed |
| D2 | writing-moves contextualization avoid[2] | states a DBQ-only rule (p. 219) as if general, and brings back "evidence beyond the documents" on the long essay page | prefix "In a document-based answer," | Fixed as proposed |

### Check against the private assessments (2026-12-01)

The overlap test sees only graded prompts in this repository, so the practice items were also
compared by hand with the private assessments in AndersonLogic-OS. One practice passage came too
close to an unreleased assessment; at Jeff's choice, the short-answer passage and the
multiple-choice worked question were moved to a practice passage on Meiji Japan (Topic 5.6,
KC-5.2.II.A). The details are recorded privately in AndersonLogic-OS, not here.

| # | Where | Disposition | Status |
|---|---|---|---|
| P1 | short-answer passage, multiple-choice worked question | moved to Meiji Japan; rescanned against the private assessments | Fixed |

### Review of the Meiji Japan practice content, reviewer E (2026-12-01)

History clean (telegraph 1869, Tokyo to Yokohama railroad 1872, Iwakura Mission, Tomioka,
factory sales from the 1880s, hired foreign experts, Buddhism from Korea, British steam mills).

| # | Where | Finding | Proposed fix | Status |
|---|---|---|---|---|
| E1 | multiple-choice choice D | Mitsubishi grew on state assets and contracts (it bought the Nagasaki shipyard in 1887), so D can be read as supporting the passage | private growth not seeded by the state: the Osaka Spinning Company (1882) | Fixed as proposed |
| E2 | short-answer (c) strong | repeats the passage's factory sales; Mitsubishi and Mitsui carry the same problem; "ran much of Japan's new industry" overstates | private cotton spinning, the Osaka Spinning Company | Fixed as proposed |
| E3 | short-answer passage | "engine" is an unexplained metaphor for a struggling reader | "the engine, the main driving force," | Fixed as proposed |
