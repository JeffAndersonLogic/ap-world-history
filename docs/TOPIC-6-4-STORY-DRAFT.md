# Topic 6.4 Story Draft: Global Economic Development

**Status: Delegated to the independent reviewer loop (Jeff's standing rule of 2026-10-12).**

**Corrected by the review loop (2026-12-13):** the three review passes changed some facts below,
and the built surfaces carry the corrections; the claim ledger's "Review findings" is the record.
Read this draft with them: palm oil imports rose from under 200 tons a year in the late 1790s (not
"a few hundred"); De Beers controlled all the Kimberley mines by 1889 (formed 1888); the guano share
is "well over half" (two measures, two figures); Chile took the Atacama guano and nitrates in the War
of the Pacific (1879 to 1884); who controlled each trade, the brokers' power and the compounds are
left to 6.5 and 6.6 as bridges.

Drafted 2026-12-13 from the CED source file, for the build Jeff started with "Build 6.4 run it". The
Phase 9 reviewers check this story against the CED source file and the scholarship; the record of what
they found is in `docs/TOPIC-6-4-CLAIM-LEDGER.md`, under "Review findings". Nothing ships until Jeff says
"ship it".

**Taught:** no dates yet. The schedule ends with the Semester 1 Final (18 December 2026) and names no
Unit 6 day; 6.1 to 6.3 have none either. The build adds no schedule entries; the dates are an open item
in the report.

**Branch baseline:** `claude/loving-gates-tbfw4c` (the branch this session was given), fast-forwarded to
`main` at `191132c8` (Topic 6.3, audit record, on `main`). One unshipped branch touches Unit 6 lesson
data, `claude/practical-hawking-c09li6` (2026-12-09, "Heimler's History clip on every topic", including
`lesson-6-4-global-economic-development.js` and `scripts/build-unit6.js`); it is not on `main` and is
reported as an adjacent finding, because this build makes the 6.4 lesson data hand-owned and that
branch's 6.4 hunk will conflict.

**CED source: `scripts/lib/ced-source/unit-6.js`**, transcribed 2026-12-08 from the Fall 2026 CED,
Course Framework V.1, p. 119 (topic page) and pp. 113 and 114 (Unit at a Glance). This draft quotes that
file and nothing else for what the CED requires. The Unit 6 story map (`docs/UNIT-6-STORY-MAP.md`)
section for 6.4 is a proposal for Jeff; section 8 says where this story follows it.

---

## 1. What the CED requires (p. 119)

- **Learning objective D** (Humans and the Environments): Explain how various environmental factors contributed to the development of the global economy from 1750 to 1900.

Key Concept, the only one:

- **KC-5.1.II.A**: The need for raw materials for factories and increased food supplies for the growing population in urban centers led to the growth of export economies around the world that specialized in commercial extraction of natural resources and the production of food and industrial crops. The profits from these raw materials were used to purchase finished goods.

- **Reasoning move:** Continuity and Change, the CED's reasoning process for 6.4 (Unit at a Glance,
  pp. 113 and 114). Raw goods had flowed from the Americas, Africa and Asia to Europe since Unit 4
  (silver, sugar): that pattern **continued**. What **changed** was what the goods were for (inputs for
  factories and food for city workers), how much moved and how fast (steamships, railways,
  refrigeration), and which places were drawn in (rainforests, desert islands, grasslands, mines, many of
  them in countries that were not colonies). So the story asks the same three questions of every export,
  **What did the land give? Who wanted it, and why? What came back?**, and then the continuity question
  of the whole: **what was old, and what was new?**
- **Suggested skill:** 2.B Sourcing and Situation, "Explain the point of view, purpose, historical
  situation, and/or audience of a source." (The topic page's wording; the Unit at a Glance prints it
  differently, see the source file's header.) The deck models the move on President Millard Fillmore's
  message to Congress of 2 December 1850 about Peruvian guano; the Skill Builder asks students to do it on
  Mary Kingsley's *Travels in West Africa* (1897), from the chapter on trade and labour that she chose to
  keep in the shorter edition, about palm oil.
- **Thematic focus:** Humans and the Environments (ENV).
- **Illustrative examples (optional):** Resource export economies: cotton production in Egypt; rubber
  extraction in the Amazon and the Congo basin; the palm oil trade in West Africa; the guano industries in
  Peru and Chile; meat from Argentina and Uruguay; diamonds from Africa. The story uses all six, briefly,
  because the objective asks about *various* environmental factors and each example is a different
  environment (river water and sun, the forest belt, the rainforest, a rainless coast, grassland, volcanic
  rock). Chile appears only as the other rainless coast; its nitrate war (1879 to 1884) stays in the
  teacher notes.
- **Sample activity:** the CED prints none for 6.4.

**Three things in these sentences that are easy to drop.**
1. **"Various environmental factors."** The objective is about the environment, not about empire. A
   story that tells only who forced whom (6.2, 6.5) has not answered it. Each example has to name what the
   land, the water or the climate made possible: you cannot dig guano where rain washes it away, or tap
   wild rubber where no rubber grows.
2. **"Food supplies for the growing population in urban centers."** The Key Concept names two kinds of
   demand, factories *and* city food. Meat and guano (fertilizer for farms that fed cities) answer the
   second half; a story of cotton and rubber alone answers only the first.
3. **"The profits from these raw materials were used to purchase finished goods."** The last sentence of
   the Key Concept is the hinge to 6.5. It belongs in the story as the return half of the trade (raw goods
   out, finished goods back), and it stops there: who set the terms of that trade is 6.5's.

## 2. Constraint check (what students already see, and what is out of line)

Read only for contradictions, not as the source of the story. Surfaces read: the lesson data and renderer
config (both written by `scripts/build-unit6.js` from a shared template), the First & 10 entry in
`scripts/lib/f10-content.js`, the deep reading `scripts/lib/deep-reading-content/topic-6-4.js`, the
BeInTheRoom scenario `beintheroom/unit-6/the-rubber-quota.html`, the map spec in
`scripts/lib/instructional-map-specs.js`, the unit story map, and the 6.3 story, reading and audit (what
students were last taught, and what 6.3 handed forward).

**Consistent with the CED:**
- The lesson data's `collegeBoardKeyConcepts` carries learning objective D and KC-5.1.II.A in the CED's
  wording, with all six illustrative examples (finished from the source file by `alignTopicConcepts`).
- 6.3 hands forward: "Even where people kept their land, the world economy reached them. In Topic 6.4:
  what did the factories want from them?" That sentence is the BeReady bridge.

**Out of line, each fixed inside this build:**
1. **Templated architecture** (story map conflict 5): targets ("I can use specific evidence from Cotton
   production in Egypt and Rubber extraction..."), criteria, lecture title ("Power, Process, and
   Consequence"), lecture cards ("Case one ... reveals the role of policy, bargaining, and coercion"), map
   key ("Use Cotton production in Egypt to connect a specific place..."), Primary Source ("Adapted period
   claim: Supporters described..."), BeSurreal ("a machine labeled progress"), Skill Builder
   ("Comparison and causation practice") and both checkpoints name no content a student could learn from.
   **Fix:** 6.4's lesson data becomes hand-owned, as 6.1's to 6.3's are, and the generator stops writing
   it.
2. **The learning objective is paraphrased** (story map conflict 2): the generator's `lo`, which the
   reading prints, drops "various". Fixed to the CED's words.
3. **A Key Concept paraphrase on a lecture card** (story map conflict 3): the first card prints "Demand
   for raw materials and food created export economies ...; profits were used to purchase finished goods."
   Removed with the template, and the generator's `kc` string is replaced with the CED sentence.
4. **The reasoning move and skill on the page.** The reading's badges read "Causation, Continuity and
   Change"; its callouts are labeled Causation, Comparison and Argumentation; its questions are badged
   Evidence Usage, Causation, Argumentation; Checkpoint 2 "checks comparison, qualification, and
   significance"; nothing teaches 2.B. **Fix:** the reading's callouts carry Continuity and Change and
   Sourcing; Checkpoint 2 declares Continuity and Change; the Skill Builder teaches 2.B.
5. **The First & 10** is written above a ninth grader and carries teacher and exam language ("according
   to the CED", "On the exam ... earns a point", "the reasoning graders reward", "A top-scoring
   argument"). It **drifts into 6.5**: the Egyptian debt, the sale of the Suez Canal shares, the Urabi
   revolt and the 1882 occupation, "economic dependence" and "unequal exchange" as key terms, "who kept
   the returns". It carries claims to check or narrow: cotton prices "roughly quadrupled"; Peru "financed
   its entire national government on guano exports for decades"; Peru "imported tens of thousands of
   indentured Chinese laborers to dig the stinking cliffs" (most Chinese indentured workers in Peru worked
   on coastal plantations); "refrigerated shipping" invented "in the 1870s and 1880s"; Argentina's "one of
   the highest standards of living in the world" (a claim about the years just after 1900); Wickham
   "smuggled" the seeds (contested); the severed hand as an "emblem" (accurate, and too graphic for a
   ninth-grade opening reading). Rewritten from this story.
6. **The Evidence Lab** carries four author's summaries in the quoted-source plate ("Disruption from the
   U.S. Civil War raised demand for Egyptian cotton.", "Rubber demand produced coercive collection
   quotas."), which the Evidence Lab standard forbids, and captions that hand students the inference ("The
   card that complicates the others"). Its one photograph is captioned as if it showed the period, but it
   is a modern plantation with plastic rain guards. **Fix:** documents in their own words (Fillmore 1850,
   Kingsley 1897, the 1911 *Encyclopaedia Britannica* on Congo rubber), the photograph captioned for what
   it is, and the map rebuilt.
7. **BeInTheRoom, "The Rubber Quota" (Upper Congo, 1895):** its choices include "Build a regional refusal
   network and document abuses" and "Negotiate a lower quota tied to harvest conditions", invented options
   the record does not show a Congo village had; its evidence is four general statements; its reflection is
   the shared template line. **Fix:** rebuilt from documented facts of the Congo Free State's rubber
   system, with its own reflection question.
8. **The deep reading** ("One Crop, and What It Costs") spends a whole section on the Egyptian debt and
   the 1882 occupation (6.5's), and ends on "Building an Answer That Scores". Rewritten to this story,
   with the debt chain cut to one bridge sentence (Phase 7).
9. **The map** (`topic-6-4.svg`) is to be checked against this story's six places and rebuilt if it
   lacks them (Phase 7).
10. **Title.** The page reads "Global Economic Development"; the CED adds "from 1750 to 1900" (story map
    conflict 4). Kept, as 6.1 to 6.3 kept theirs (call 1).
11. **Leftovers:** `first10.note` says "build your feedback prompt" (the reading's coach builder was
    retired 2026-08-31). Removed.

## 3. The ninth-grade story

Topic 6.3 ended with a question: even where people kept their land, the world economy reached them, so
what did the factories want from them? The answer is: what their land could give. **Today's question: how
did the land, water and climate of places around the world decide what they sold to the industrial world
between 1750 and 1900, and what was new about it?** For any export, ask three questions: **What did the
land give? Who wanted it, and why? What came back?**

**I. Hungry factories, hungry cities.** By the 1800s Britain's factories turned out cloth, soap, machines
and rails, and every factory needed raw materials it could not grow or dig at home: cotton to spin,
oils to make soap and grease machines, and later rubber. At the same time, the people who worked in the
factories lived in growing cities. By 1851 more than half the people of England and Wales lived in towns,
and townspeople buy their food rather than grow it. So the industrial countries needed two things from
the rest of the world: **raw materials for factories and food for city workers.** Around the world, whole
regions came to specialize in one or two of those things, for sale abroad. Historians call that an
**export economy**. Where each one grew up depended on the land.

**II. What the land could grow.** In **Egypt**, the Nile gave water and the sun gave heat. From the 1820s
the ruler, Muhammad Ali, made farmers grow a new long-fibered cotton that British spinners prized, and
had canals dug so the cotton fields got water in summer, when the Nile ran low. Then, from 1861 to 1865,
the American Civil War cut off cotton from the United States South, where most of Britain's cotton had
come from. British mills turned to Egypt, prices soared, and Egyptian farmers planted far more cotton.
When the war ended, American cotton came back and prices fell. In **West Africa**, oil palms grew in the
forest belt near the coast. After Britain ended its own slave trade in 1807, British merchants bought
**palm oil** instead, to make soap and candles and to grease machines. Britain's imports rose from a few
hundred tons a year in the 1790s to more than 30,000 tons a year by the 1850s. African producers gathered
and pressed the fruit, and African traders, the brokers who carried the oil to the coast, controlled much of
the trade and grew rich on it.

**III. What the land held.** Some exports were not planted at all. They were taken from what was already
there. **Rubber** trees grew wild in the **Amazon** rainforest, scattered among other trees, so tappers
walked long trails from tree to tree to collect the milky sap. In the **Congo basin**, rubber came from wild
vines. Factories wanted rubber once it could be made tough and stretchy (Charles Goodyear's process, 1839)
and wanted far more of it once the air-filled tire arrived, for bicycles in 1888 and later for cars. In
the Congo, King Leopold II of Belgium ruled the land as his own state. From 1891 his state claimed the
rubber of the forests, and his agents and soldiers forced villages to bring in rubber, and punished those
who brought too little with beatings, hostage-taking and killing. The value of Congo rubber exports rose
from about £6,000 in 1886 to over £1,100,000 in 1900. On the dry coast of **Peru** it almost never rains,
and millions of seabirds nested on islands just offshore. For centuries their droppings, called **guano**,
piled up and dried, rich in nitrogen, a fertilizer that makes crops grow. From the 1840s Peru dug guano and
sold it to farmers in Britain and the United States, whose worn-out fields fed growing cities, and
Peru's government took about two-thirds of the profits. Chile's rainless coast held guano and nitrates
too. In South Africa, diamonds lay in pipes of old volcanic rock. After a diamond was found near the Orange
River in 1867, miners rushed to **Kimberley** in 1871 and dug the "Big Hole". By 1888 one company, Cecil
Rhodes's **De Beers**, controlled the Kimberley mines, and from 1885 the companies housed their African
workers in fenced, guarded compounds.

**IV. Food for the cities.** The **pampas** of Argentina and Uruguay are flat grasslands where cattle could
graze all year. At first the cattle were worth their hides and salted beef, much of it shipped to feed
enslaved workers in Brazil and Cuba. Then new ways to move meat opened a bigger market. In the 1860s, at
Fray Bentos in Uruguay, a company boiled beef down into **meat extract** for European kitchens. From 1877
ships with freezing machines carried **frozen meat** across the Atlantic, and from the 1880s freezing
plants in Buenos Aires province sent frozen mutton and beef to Britain's cities. The grass was old; the cold
ship was new.

**V. Raw goods out, finished goods back.** The money did not stay still. Exporters spent what they earned
on **finished goods** from the industrial countries: cotton cloth, tools, guns, rails and locomotives.
European traders on the Niger Delta handed African brokers cloth, salt, cooking pots and guns on credit,
and the brokers paid them back in palm oil. This was an
**old pattern**: since the 1500s, silver and sugar had flowed from the Americas to Europe (Unit 4). What
was **new** was what the goods were for (factories and city food, not mostly silver coins and luxuries),
how much moved and how fast (steamships, railways, refrigeration), and the places drawn in, from
rainforests to desert islands, many of them in countries that were not colonies, like Argentina and Peru.
And a place that sold one thing depended on it. The guano islands were dug out by the 1870s. In 1876
Henry Wickham carried about 70,000 rubber seeds from Brazil to London, and from them planters grew rubber
in British colonies in Asia that, by the 1910s, ended the Amazon's boom. **The land decided what a place
could sell. The factories and the cities decided how much the world wanted.** **Next, in 6.5: selling raw
goods and buying finished ones sounds like a fair trade. Who set the terms?**

*Read the source (2.B):* in December 1850 President Millard Fillmore told Congress: "Peruvian guano has
become so desirable an article to the agricultural interest of the United States that it is the duty of
the Government to employ all the means properly in its power for the purpose of causing that article to be
imported into the country at a reasonable price." **Point of view:** an American president speaking for
American farmers. **Audience:** Congress, and through it Peru's government. **Purpose:** to make guano
cheaper for Americans. **Situation:** Peru's government controlled the sale of its guano. Who said it, to
whom and why tells you what the source can show: how much the farmers of an industrial country wanted what
Peru's dry coast held.

## 4. The spine

**The land decided what a place could sell. The factories and the cities decided how much the world
wanted.** Between 1750 and 1900, factories that needed raw materials and cities that needed food turned
regions around the world into export economies, each one shaped by its environment: river water and sun
(Egyptian cotton), the forest belt (West African palm oil), the rainforest (Amazon and Congo rubber), a
rainless coast (Peruvian and Chilean guano), volcanic rock (South African diamonds), grassland (meat from
Argentina and Uruguay). The profits bought finished goods. Raw goods out, finished goods back was an old
pattern; the scale, the speed and the purpose were new.

Wall version: **The land picked the export. The factories made the demand. Raw goods out, finished goods
back: an old pattern at a new scale.**

Why this spine: the objective asks how *environmental factors* contributed, and the spine's first sentence
is that answer; the Key Concept names the demand (factories and cities) and the return (finished goods),
and the spine's second sentence and wall version carry both; the reasoning move is Continuity and Change,
and "an old pattern at a new scale" is the continuity-and-change claim. It guards against the topic's two
myths, that geography alone made a place an exporter (the demand came from elsewhere) and that export
economies were all run by Europeans on the ground (West African brokers, Peru's own government).

## 5. Must-have evidence and what each one proves

| Evidence | CED anchor | What it proves |
|---|---|---|
| Britain's growing towns: more than half of England and Wales urban by 1851 | KC-5.1.II.A ("increased food supplies for the growing population in urban centers") | The **second kind of demand**: food for city workers. |
| Egyptian cotton: the Nile, the sun, summer canals; Muhammad Ali from the 1820s; the Civil War boom of 1861 to 1865 and the fall after | KC-5.1.II.A (CED example) | An **industrial crop** shaped by water and climate, and how far away demand could make or break it. |
| West African palm oil: the forest belt; soap, candles, grease; imports from a few hundred tons to over 30,000 tons a year; African producers and brokers | KC-5.1.II.A (CED example) | An industrial crop **run by Africans** for decades: export economies were not all European-run. |
| Amazon and Congo rubber: wild trees and wild vines; Goodyear 1839, tires 1888; Leopold's 1891 claim and forced quotas; £6,000 (1886) to £1,158,000 (1900) | KC-5.1.II.A (CED example) | **Extraction** from what grew wild, and how a resource that cannot be planted on demand pushed toward forced labor. |
| Peruvian guano: rainless coast, seabirds; fertilizer for British and American farms; the state took about two-thirds; Fillmore 1850 | KC-5.1.II.A (CED example); 2.B | **Extraction** made possible by a climate, feeding the farms that fed cities, and **a source read for its point of view**. |
| Kimberley diamonds: 1867, 1871; volcanic pipes; De Beers 1888; closed compounds from 1885 | KC-5.1.II.A (CED example) | **Extraction** of a mineral: geology decided where; a company decided how. |
| Meat from Argentina and Uruguay: the pampas; salted beef for enslaved workers in Brazil and Cuba; meat extract at Fray Bentos (1860s); frozen meat from 1877 | KC-5.1.II.A (CED example) | **Food for cities**, and continuity and change inside one export: the grass was old, the cold ship new. |
| Finished goods back: cloth, tools, guns, rails | KC-5.1.II.A (last sentence) | **The profits bought finished goods**, the hinge to 6.5. |
| Unit 4's silver and sugar against 1750 to 1900 | Continuity and Change | The **old pattern** and what was **new** about it. |
| Guano dug out by the 1870s; Wickham's seeds, 1876; Asian plantation rubber by the 1910s | KC-5.1.II.A; ENV | A one-export economy **depended on its environment**, which could run out or be copied. |
| Mary Kingsley, *Travels in West Africa* (1897), "Trade and Labour in West Africa" | 2.B | The skill, practiced: a British writer arguing for traders, on what palm oil meant to the Niger Delta. |

Named examples are evidence inside a claim. None earns its own slide unless the story needs it.

## 6. Narrative beats

1. **Teacher Preflight.**
2. **BeReady.** No notes. Three prompts from memory:
   (a) From 6.3: name one way people pushed back against an expanding empire, and one example.
   (b) From Unit 5: what raw material did Britain's first textile factories need most, and where did most
       of it come from? (Cotton, from the United States South.)
   (c) From Unit 4: name one good that flowed from the Americas to Europe between 1450 and 1750. (Silver,
       sugar.)
   **Bridge:** 6.3's hand-off: "Even where people kept their land, the world economy reached them. What did
   the factories want from them?"
3. **Topic question on screen, over a cinematic scene:** How did the land, water and climate of places
   around the world decide what they sold to the industrial world, and what was new about it?
4. **Road map** (the outline's section headers).
5. **First & 10.**
6. **Hungry factories, hungry cities** (section I, KC-5.1.II.A): the two kinds of demand and the three
   questions.
7. **Egyptian cotton** (section II, KC-5.1.II.A): water, sun, and a war on another continent.
8. **West African palm oil** (section II, KC-5.1.II.A): the forest belt and the African brokers.
9. **Rubber** (section III, KC-5.1.II.A): wild trees, wild vines, and forced quotas in the Congo.
10. **Guano** (section III, KC-5.1.II.A), and **read the source** (2.B modeled on Fillmore, 1850).
11. **Diamonds** (section III, KC-5.1.II.A): volcanic rock and a company town.
12. **Meat** (section IV, KC-5.1.II.A): grassland, salted beef, the cold ship.
13. **Raw goods out, finished goods back** (section V, KC-5.1.II.A).
14. **An old pattern at a new scale** (section V): what continued from Unit 4 and what changed.
15. **When the land is the whole economy** (section V): guano dug out, rubber planted elsewhere.
16. **Retelling slide** (section 7).
17. **Work Time launch pad.**
18. **Landing, over a cinematic scene.**

## 7. Retelling slide

A table a student can redraw from memory: the six exports as rows; for each, what the land gave, who
wanted it, and what came back; under it, the continuity-and-change line.

| Export | Where | What the land gave | Who wanted it |
|---|---|---|---|
| Cotton | Egypt | Nile water, sun, summer canals | Textile mills |
| Palm oil | West Africa | Oil palms of the forest belt | Soap, candle and machine makers |
| Rubber | Amazon, Congo | Wild trees and vines | Factories; tire makers |
| Guano | Peru, Chile | A rainless coast and seabirds | Farms that fed cities |
| Diamonds | South Africa | Volcanic rock | Buyers in Europe and America |
| Meat | Argentina, Uruguay | Grassland all year | City workers |

Under it: **What came back: finished goods (cloth, tools, rails). Kept going: raw goods out to the
industrial world, as since Unit 4. Changed: what for, how much, how fast, and where.**

Result line: **The land picked the export. The factories made the demand.**

Why this shape: the objective asks about environmental factors, so the environment is its own column; the
Key Concept names the demand and the return, so they are the other two; the reasoning move is Continuity
and Change, so the line under the table states what kept going and what changed. The cells stay short
labels; Checkpoint 2 asks students to explain the links, which the table does not do for them. The
retelling slide's notes name the myths and how to correct each from the table.

## 8. Owns / bridge-only (from the unit story map)

- **6.4 owns:** KC-5.1.II.A, the whole sentence, including its last clause (the profits bought finished
  goods).
- **Bridge only:** who set the terms of the trade, loans, unequal treaties, the Egyptian debt and the 1882
  occupation (6.5): named in one sentence at most, in the deep reading and the teacher notes, never on a
  projected slide. The Congo as a state takeover (6.2): Leopold's state is named as who ran the rubber
  economy; the 1908 transfer is not retaught. Muhammad Ali's mills (5.6): not retaught; his cotton is.
  Indentured Chinese workers on the guano islands (6.6): named only in teacher notes. Abolition of the
  slave trade (5.1, 4.x): named as the turn to palm oil.
- **Story map change:** none to the spine ("factories needed raw materials and cities needed food, so whole
  regions came to specialize in one or two exports ... where a crop grew or a mineral lay decided what a
  region sold; the money earned bought finished goods"), which this story keeps; the three questions and
  the continuity-and-change line are added because the CED's reasoning move is Continuity and Change. The
  map's contested split is followed: Egyptian cotton is told here for its land and water; who profited
  from how the trade was organized is 6.5's.
- **Hands to 6.5:** "Selling raw goods and buying finished ones sounds like a fair trade. Who set the
  terms?" (the story map's line).

## 9. Fact-check list (the full claim ledger is `docs/TOPIC-6-4-CLAIM-LEDGER.md`)

The claims most likely to be wrong, by the defect classes Units 2 to 6.3 kept finding:

- **Quotations,** each against the original text: Fillmore's First Annual Message, 2 December 1850 (the
  American Presidency Project text); Mary Kingsley, *Travels in West Africa* (1897), "Trade and Labour in West
  Africa", chapter 21 of the abridged edition (preface dated October 1897; Project Gutenberg eBook 5891); the *Encyclopaedia Britannica*, 11th edition (1910 to 1911), "Congo Free State"
  (Wikisource transcription).
- **Dates and numbers:** urban majority 1851; Muhammad Ali's cotton from the 1820s; the Civil War 1861 to
  1865; Britain's slave trade ended 1807; palm oil imports, a few hundred tons (1790s) to more than 30,000
  (1850s); Goodyear 1839; Dunlop 1888; Leopold's 1891 decree; Congo rubber £6,000 (1886) and £1,158,000
  (1900); guano from the 1840s, the state's two-thirds; Eureka diamond 1867, Kimberley 1871, compounds
  1885, De Beers 1888; Fray Bentos meat extract in the 1860s; frozen meat from 1877; Wickham's 70,000 seeds,
  1876; Asian plantation rubber overtaking the Amazon in the 1910s.
- **Superlatives, myths and single causes to keep out:** "geography caused export economies" (the demand
  came from elsewhere); "export economies were all run by Europeans" (palm oil brokers; Peru's state);
  "the Congo was a Belgian colony" (it was Leopold's own state until 1908); "refrigeration was invented
  for meat in the 1870s" (refrigerated ships were new then, not refrigeration); "Wickham smuggled the
  seeds" (contested: say "carried"); "Egypt's cotton boom lasted" (it fell after 1865); any "first" or
  "largest".
- **Claims about meaning,** stated with care: what Fillmore wanted (cheaper guano for American farmers);
  what Kingsley argued for (trade, against officials and missionaries); what "export economy" means
  (specializing in one or a few goods sold abroad).

## 10. Visual requirements per beat

Pictures are checked in Phase 6. The Wikimedia Commons API refuses this container (HTTP 429, as in the 6.2
and 6.3 builds), so no new real picture can be verified through `scripts/source-evidence-images.js`. The
deck follows 6.2 and 6.3: photorealistic reconstructions through the Canva connector, each checked against
a written "check before use" list and labeled. The beats whose point is a document (Fillmore, Kingsley, the
1911 *Britannica* figures) carry the document's own words on the slide.

| Beat | Visual | Why it carries the claim | Watch for |
|---|---|---|---|
| 3, 18 | Reconstruction: sailing ships crowded off a guano island, Peru, 1850s | Opens on the land itself being shipped away | Bare rock islands, no vegetation, cliffs of pale guano; sailing ships of the 1850s, not steamers; no workers in close-up |
| 7 | Reconstruction: Nile Delta cotton field in summer, a canal and a waterwheel, 1860s | Water and sun made the crop | Egyptian dress of the 1860s; no modern pumps; a *saqiya* or *shaduf*, not a windmill |
| 8 | Reconstruction: palm oil casks at a river trading station in the Niger Delta, 1860s, African traders in canoes | The forest belt and the African brokers | Oil palms, mangroves; no plantation rows; African traders as traders, not as laborers only |
| 9 | Reconstruction: a tapper cutting a wild rubber tree in the Amazon forest, 1890s | Wild trees scattered in the forest | One tree among many kinds, not plantation rows; no modern plastic cups |
| 10 | Text plate: Fillmore 1850 | The source is the evidence | Quote only verified words |
| 11 | Reconstruction: the Kimberley mine in the 1870s, the open pit with its web of cables | Volcanic rock dug out, a company town | No modern machinery; claims and cables as in period photographs |
| 12 | Reconstruction: cattle on the open pampas, 1870s | Grassland all year | Flat treeless grassland, not mountains; gauchos in period dress |
| 13 | Exchange template: raw goods out, finished goods back | | |
| 14 | Continuity and change template: Unit 4 to 1750 to 1900 | | |
| 15 | Rise and fall template: guano, Amazon rubber, Egyptian cotton | | |
| 16 | The table (template) | | |

## 11. Calls made in this build (reported for Jeff to overrule)

Under the standing rule, nothing here waits for Jeff. Each call is listed with its reason in the final
report.

1. **Title:** the page keeps "Global Economic Development". The reading's title is "Raw Goods Out,
   Finished Goods Back," on the reading, both lesson files, the deck and Canvas.
2. **Lesson data becomes hand-owned**, as 6.1's to 6.3's are: `scripts/build-unit6.js` stops writing
   `assets/data/lesson-6-4-global-economic-development.js` and still writes 6.4's renderer config, reading,
   shell and BeInTheRoom room.
3. **Skill Builder skill:** moves to the CED's suggested skill, 2.B Sourcing and Situation, practiced on
   Mary Kingsley's *Travels in West Africa* (1897).
4. **Learning targets:** three. (1) How factories' need for raw materials and cities' need for food led
   regions around the world to specialize in exports, and how the profits bought finished goods
   (KC-5.1.II.A). (2) Export economies built on different environments, crops, extraction and food, with
   what the land, water or climate gave each (KC-5.1.II.A). (3) Explain how various environmental factors
   contributed to the development of the global economy from 1750 to 1900, and what continued and what
   changed from the older pattern (learning objective D, Continuity and Change). Checkpoint 1 assesses
   Targets 1 and 2; Checkpoint 2 assesses Target 3 and declares Continuity and Change.
5. **Primary Source:** Fillmore's paragraph on guano (1850), whole, with three questions that go past what
   the deck models.
6. **Map module:** the six export economies of the story, each marked with what its land gave.
7. **Evidence Lab:** Fillmore 1850; Kingsley 1897 on palm oil and wild rubber; the 1911 *Britannica* on
   Congo rubber (the 1891 claim and the export values); the modern rubber photograph, captioned as modern;
   the rebuilt map.
8. **BeSurreal:** a bar of soap in a London shop, 1880s, tracing its palm oil back up the Niger.
9. **BeInTheRoom:** "The Rubber Quota" rebuilt from documented facts of the Congo Free State's rubber
   system, with its own reflection question.
10. **Deep reading:** rewritten to this story, keeping its strongest material (why wild rubber pushed
    toward force, why seeds in London ended the Amazon boom, the palm oil brokers), with the Egyptian debt
    chain cut to a bridge sentence.
11. **Required modules** (Phase 8): 02 First & 10, 05 Skill Builder (2.B on Kingsley), 06 Checkpoint 1,
    07 Evidence Lab, 10 Checkpoint 2. The Primary Source and BeInTheRoom are optional.
