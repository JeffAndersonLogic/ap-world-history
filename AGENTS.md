# BeHistorical Agent Instructions

These instructions apply to Codex, ChatGPT coding agents, Claude Code, Copilot, and any other AI model modifying this repository.

## Read before changing presentation code

For any request involving a BeHistorical class presentation, Teaching OS, Teach Mode deck, teacher projection surface, or generated student deck:

1. Read `CLAUDE.md` for repository-wide architecture and shipping rules.
2. Read `docs/PRESENTATION-AUTHORING.md` for the canonical instructional-design process.
3. Read `docs/TEACHING-OS.md` for the canonical implementation contract.
4. Inspect the current implementation before using another topic as a model.

If an older file, skill, comment, or existing deck conflicts with the presentation authoring standard, follow `docs/PRESENTATION-AUTHORING.md` unless Jeff explicitly changes the standard. The CED rule in `CLAUDE.md` outranks every document, this standard included.

## Locked presentation production line

**CED (the College Board's own document) -> existing-course constraint check -> ninth-grade story -> memorable spine -> must-have evidence -> narrative beats -> story approval gate -> First & 10 written from the approved story -> retelling slide -> asset and capability inventory -> visual plan -> canonical teacher build from the approved story -> generated student deck -> ecosystem and registry sync -> instructional verification -> technical verification -> adjacent findings -> ship**

Do not skip the story stage.

The CED determines what students must learn. The ninth-grade story determines how they encounter it. Slides, images, vocabulary lists, and existing deck structure come afterward.

## Non-negotiable presentation behavior

- Start from the topic's College Board learning objective, essential knowledge or key concepts, illustrative examples, and reasoning verb.
- Run the existing-course constraint check before story approval so the deck does not contradict learning targets, success criteria, AP skill declarations, or encoded CED contracts.
- Explain the topic first as a coherent story for a 14- or 15-year-old.
- Derive one memorable spine from that story.
- Attach every required example to the claim, mechanism, or consequence it proves.
- Build narrative beats from the story. Slide count follows the story.
- Organizing claims follow the history. Big Rocks are optional and never require a fixed count.
- The story approval gate is satisfied by the independent reviewer loop, not by Jeff (his standing rule of 2026-10-12, in `CLAUDE.md`). Jeff approves a story himself only when he asks to see it first.
- Name one student-visible retelling slide that captures the whole topic.
- Inspect assets and renderer capabilities only after the story gate, then make the visual plan.
- Never write a Commons filename from memory. New remote assets are staged and verified before production use.
- Keep projected slides lean. Put depth in Teacher Intelligence: LAND, STORY, ASK, LISTEN FOR, AP CONNECTION, and AVOID.
- Maintain one canonical teacher source. Generate the student deck from it and never hand-maintain generated Teaching OS student data.
- Sync every affected surface and registry. Derive membership checks where possible, preserve genuinely editorial declarations, and check declared registries in both directions.
- Verify instruction and software separately.
- Fact-check analogies, comparisons, counterfactuals, hooks, and framing statements at the same standard as the core historical content.
- Any new or materially changed check used as completion evidence, committed or disposable, must be shown capable of failing before its green result is trusted.
- Report out-of-scope defects as adjacent findings instead of silently fixing or dropping them. The one exception (Jeff, 2026-12-14) is a small fix to a shared slide template whose defect shows on the topic's own slides, under the conditions in rule 5 of `.claude/skills/build-topic/SKILL.md`.
- Verify the actual result before saying it is done, live, synced, or shipped.

## Peer-review rule

When the user supplies another AI model's recommendation, critique, or draft, evaluate it independently against the CED, historical evidence, the authoring standard, and current repository state. Agreement is not the objective. Preserve useful disagreement and distinguish what should be kept, modified, rejected, or verified.

## Execution language

- "Plan it" or "show me" normally means stop after story, spine, evidence, narrative beats, retelling slide, and visual requirements.
- "Build it", "run it", or "fix it" means execute the full relevant pipeline through verification on a working branch, without stopping to ask Jeff anything. Anything only he can decide goes in the final report. Shipping to `main` waits for Jeff to say "ship it".
- Never stop to ask for story approval. The final build report says: **Story and reading approval were delegated to the independent reviewer loop (Jeff's standing rule of 2026-10-12).**
- Never infer completion from a commit or pull request alone.

For implementation details, generation rules, and the exact shipping contract, follow `docs/TEACHING-OS.md` and `CLAUDE.md`.
