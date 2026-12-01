# Module reading layout

Student instructions must visibly separate the task, numbered source choices,
and the place to write. The shared module layout applies to Unit and Foundations
pop-outs, using the existing BeHistorical fonts and paper/bronze palette.

- Keep reading paragraphs to a comfortable line length, with 1.8 line spacing
  and visible space between paragraphs.
- Render a consecutive inline list such as (1), (2), (3) as semantic list items.
  Source choices receive separate cards, with one column on small screens.
- Keep a follow-up direction such as "For EACH source" or "Then..." outside
  the last source card. Longer prose separates at complete sentence boundaries.
- Keep all authored words and inline emphasis. Source quotations in blockquotes
  keep their authored paragraph structure.
- Put an explicit, associated "Write your response" label and a visible divider
  before the response field. Confidence and coaching follow the student's draft.
- Skill Builder displays its assignment once, beside the response area. Its
  tutorial and Writing Move remain above. Do not repeat the full assignment in
  a separate Skill Practice panel.

`assets/js/behistorical-module-reading.js` owns the layout logic.
`npm run build:module-reading` generates the checked inline copies in both
renderers. Do not edit their generated blocks. New module patterns should use
paragraphs and semantic lists directly when their data already has structure.

This is display formatting. Original lesson prompts, response IDs, saved drafts,
confidence, coach payloads and Canvas record manifests remain unchanged.

The offline contract checks lossless segmentation, false-number cases and
generated copies; the browser contract checks real module content, source cards,
labels, mobile reflow, idempotence and draft persistence. A check is exercised
against damaged input before its passing result is trusted.
