# Topic 6.8 Story Draft: Causation in the Imperial Age

**Status: Delegated to the independent reviewer loop (Jeff's standing rule of 2026-10-12).**

**Revised after review (2026-12-16):** the reviewer loop changed the built surfaces in three ways this draft predates. (1) Fashoda is cut: Topic 7.2 teaches it, so the hand-off is the one line "the empires were built in competition, and by 1914 that competition helped push the powers toward war", and the closing slide uses the real Berlin Conference engraving. (2) Argentina is "independent since 1816", never "never a colony", and China "kept its own government", not "no foreign flag". (3) The class argues the world economy as its worked example, and First & 10 question 03 and Checkpoint 2 ask students to argue one of the other three effects. The claim ledger's Review findings section has each change.

**Resume here (2026-12-16):** Phases 0 to 8 done (no Unit 6 class dates). Phase 9 review passes 1 (12 defects) and 2 (10 defects) fixed and logged in the claim ledger; next: review pass 3 on a fresh packet, then the topic-audit record and `npm run build:audit-index`. Model answers are on the same branch name in AndersonLogic-OS.

Drafted 2026-12-15 from the CED source file, for the build Jeff started with "Build BeHistorical 6.8.
Create 5-6 photorealistic cinematic historical recreations that minimize repetition and are historically
accurate, or since this is a capstone topic reuse images from throughout the unit. Also come up with 5
new templates for the presentation. Be creative and tell me if any of my rules are limiting you in the
quality of your output for the entire topic. Run it." The Phase 9 reviewers check this story against
the CED source file and the scholarship; the record of what they found is in
`docs/TOPIC-6-8-CLAIM-LEDGER.md`, under "Review findings". Nothing ships until Jeff says "ship it".

**Taught:** no dates yet. The schedule ends with the Semester 1 Final (18 December 2026) and names no
Unit 6 day; 6.1 to 6.7 have none either. The build adds no schedule entries; the dates are an open item
in the report.

**Branch baseline:** the session branch `claude/compassionate-turing-ffz1fw`, cut from `main` at
`3ae99924`, with the finished Topic 6.7 build merged in (`claude/focused-lovelace-ll4398`, final commit
`ad2263c6`, "Topic 6.7: Phase 9, targeted pass 4 fixes, audit record, loop closed"). 6.7 is not on
`main` yet, and 6.7 and 6.8 share `scripts/lib/f10-content.js` and `scripts/build-unit6.js`, so this
build starts from 6.7's finished work, not from `main`. No other remote branch has commits touching 6.8
or the shared Unit 6 files.

**CED source: `scripts/lib/ced-source/unit-6.js`**, transcribed 2026-12-08 from the Fall 2026 CED,
Course Framework V.1, p. 124 (topic page), pp. 113 and 114 (Unit at a Glance) and p. 115 (the sample
activity). This draft quotes that file and nothing else for what the CED requires. The Unit 6 story map
(`docs/UNIT-6-STORY-MAP.md`) section for 6.8 agrees with the source file; section 8 says where this story
follows it.

---

## 1. What the CED requires (p. 124)

One learning objective, with no thematic focus printed.

- **Learning objective I:** Explain the relative significance of the effects of imperialism from 1750 to 1900.

Key Concepts. The CED prints these on the 6.8 page as "Review: Unit 6 Key Concepts"; they are not new
content, they are the unit's big statements, gathered for the argument:

- **KC-5.1**: The development of industrial capitalism led to increased standards of living for some, and to continued improvement in manufacturing methods that increased the availability, affordability, and variety of consumer goods.
- **KC-5.2**: As states industrialized, they also expanded existing overseas empires and established new colonies and transoceanic relationships.
- **KC-5.3**: The 18th century marked the beginning of an intense period of revolution and rebellion against existing governments, leading to the establishment of new nation-states around the world.
- **KC-5.4**: As a result of the emergence of transoceanic empires and a global capitalist economy, migration patterns changed dramatically, and the numbers of migrants increased significantly.

- **Reasoning move:** Causation, the CED's reasoning process for 6.8 (Unit at a Glance, pp. 113 and 114).
  The objective asks for the **relative significance of the effects** of imperialism: not a list of what
  empire caused, but a judgment about which effects mattered **more** and which **less**, and why. A
  significance judgment needs a measure, so the story gives three: **How many people did it reach? How
  long did it last? How deep did it go?** (how much it changed daily life, and who made the decisions).
- **Suggested skill:** 6.D Argumentation, "Corroborate, qualify, or modify an argument using diverse and
  alternative evidence in order to develop a complex argument." The deck models the move on one claim,
  in the open: it **corroborates** it with evidence from other continents, **qualifies** it with the
  evidence that argues back, and **modifies** the sentence into a more complex claim. Students then do
  the same to a claim of their own (Skill Builder, Checkpoint 2). The CED's four bullets under 6.D are
  carried this way: multiple variables (the three yardsticks), connections across the unit (one effect
  helped set off another), and why a claim is or is not effective (the qualified claim is stronger than the
  first one).
- **Thematic focus:** none printed on the topic page.
- **Illustrative examples:** none. The CED gives 6.8 no illustrative examples; its evidence is the
  unit's. Every case in this story was taught in Topics 6.1 to 6.7, and every number comes from those
  topics' verified ledgers, except the hand-off scene at Fashoda (1898), which is named in one line and
  not taught, as the unit story map asks.
- **Sample activity (optional, p. 115, Activity 3):** "Guided Discussion: Have students work in groups to
  list four effects of imperialism across the top of a sheet of paper. Under each effect, have students
  list as many things that they can think of that changed as a result. Ask them to rank the effects from
  most significant to least based on the amount of change each caused. Then, have the groups circle the
  three changes that they believe are most important and then revise their ranking to take this into
  account. Individually, have students complete the following sentence frame: While imperialism in the
  19th century had many effects, including ____, the most significant was ____ because ____." **This
  build uses it**, as the spine of the lesson: the four effects are the four sections of the story, the
  "list what changed" is the evidence under each, the ranking is section VI, and the sentence frame is
  section VII and Checkpoint 2.

**Four things in these sentences that are easy to drop.**
1. **"Relative."** The objective does not ask what imperialism caused. It asks how the effects compare.
   A 6.8 answer that lists four effects and ranks none of them has not answered it.
2. **"For some."** KC-5.1's standards of living rose "for some." The goods that got cheaper in industrial
   cities (soap, cloth) were made from raw materials that other people grew, gathered or dug, often under
   terms they did not set. A judgment about the economy has to say for whom.
3. **"Existing ... and new."** KC-5.2 names both kinds of expansion: old empires grown (India, the Dutch
   East Indies) and new colonies made (most of Africa after 1880), and "transoceanic relationships" that
   were not colonies at all (China, Argentina). The effect called "new rulers" is narrower than "the
   economy" for exactly this reason.
4. **"Revolution and rebellion ... new nation-states."** KC-5.3 makes pushback an effect with results of
   its own: states built (the Sokoto Caliphate, the Mahdist state), a state kept (Ethiopia after Adwa), a
   question asked (the Indian National Congress). Resistance that failed still changed something (India
   after 1857).

## 2. Constraint check (what students already see, and what is out of line)

Read only for contradictions, not as the source of the story. Surfaces read: the lesson data and renderer
config (both written by `scripts/build-unit6.js` from a shared template), the 6.8 entry in
`scripts/lib/f10-content.js`, the deep reading `scripts/lib/deep-reading-content/topic-6-8.js`, the
Evidence Lab cards in the generator's `MODULE07_EVIDENCE`, the map in the lesson data, the unit story map,
and the 6.1 to 6.7 readings and story drafts (what students were taught, and what 6.7 handed forward).

**Consistent with the CED:**
- The lesson data's `collegeBoardKeyConcepts` carries learning objective I and all four review Key
  Concepts in the CED's wording.
- 6.7 hands forward: "In Topic 6.8: ideas, conquest, resistance, trade and migration. Which change
  mattered most?" That sentence is the BeReady bridge.

**Out of line, each fixed inside this build:**
1. **Templated architecture** (story map conflict 5): the targets ("I can use specific evidence from
   Economic extraction and infrastructure and State expansion and resistance"), the criteria, the lecture
   title ("Causation in the Imperial Age: Power, Process, and Consequence"), its three lecture cards
   ("Comparison across regions", which is not this topic's reasoning move), the map caption, Primary
   Source, BeSurreal, Skill Builder and both checkpoints name no content a student could learn from.
   **Fix:** 6.8's lesson data becomes hand-owned, as 6.1's to 6.7's are, and the generator stops writing it.
2. **Key Concept paraphrases** (story map conflict 3): the generator's `kc` strings rewrite all four
   review Key Concepts ("Industrial capitalism expanded manufacturing, commodity demand, and uneven gains";
   "Revolution and rebellion contributed to new states and challenges to authority"), and a lecture bullet
   prints the first one as if it were the CED. **Fix:** the CED sentences everywhere; no surface quotes a
   paraphrase.
3. **The Evidence Lab ranks causes, not effects.** Its prompt is "Rank the causes of imperial expansion
   after 1750"; its cards are "Industrial demand for raw materials" and "Technology lowers the cost of
   conquest", author's summaries standing in for documents (the Evidence Lab standard forbids them), and
   a Yaa Asantewaa card that says "no verified photograph of her could be sourced". Learning objective I
   is about **effects**. **Fix:** rebuilt from real objects already verified in Units 5 and 6, each read
   as evidence of an effect.
4. **The First & 10** is written in exam language ("A strong causation argument does not list
   everything"), names no example, and teaches nothing a ninth grader could retell. Rewritten from this
   story.
5. **The deep reading** ("Which One Mattered Most") argues about the **causes** of imperialism (Hobson and
   Lenin, "the causes sorted into necessary, permissive and accelerating"). Causes belong to 6.1 and 6.5.
   **Fix:** rewritten from this story, about effects; Hobson's argument may appear only as a period voice
   on the economic effect, if it is verified.
6. **The map** is the Commons world map of 1898 with a caption that names the template's categories.
   **Fix:** a BeHistorical map of the four effects, built from places the unit taught.
7. **BeInTheRoom.** The generator gives 6.8 `scenario: null`, and Jeff's rule of 2026-11-11 says a unit's
   summary topic never gets a scenario and its placeholder says so. Kept; checked on the page.
8. **Title.** The page reads "Causation in the Imperial Age", as the CED does. Kept. The reading's title
   is its own (section 11).
9. **Leftovers:** `first10.note` and the lesson's other template lines are replaced with the hand-owned
   file.

## 3. The ninth-grade story

Topic 6.7 ended with a question: ideas, conquest, resistance, trade and migration, so which change
mattered most? **Today you are the judge.** This topic gives you no new empire and no new war. It gives you
the College Board's question, and you already have the evidence from Topics 6.1 to 6.7: **of all the
things imperialism changed between 1750 and 1900, which mattered most?**

"Mattered most" needs a measure, the way "tallest" needs a ruler. A historian uses three yardsticks.
**How many people did it reach?** **How long did it last?** **How deep did it go**: how much did it
change people's everyday lives, and who got to make the decisions? And because the College Board wants
an argument, not a list, the last step is to test your answer against the evidence that argues back.

Here are the four effects, one for each of the unit's big ideas.

**I. New rulers (KC-5.2).** By 1900 a map of the world showed most of Africa, all of India, and the
islands of Indonesia and the Philippines painted the color of another country (6.2). In British India,
about a thousand British men at the top of the civil service, with Indian clerks and an army of mostly
Indian soldiers, ruled about 230 million people directly, and Indian princes under British oversight
ruled about 60 million more. In 1870 European states held mostly trading posts on Africa's coasts, apart
from French Algeria and Britain's Cape Colony and Natal in the south; by 1914 only Ethiopia and Liberia were
independent. Japan took Taiwan (1895) and the United States took the Philippines (1898). New rulers
decided the laws, the taxes and the borders, and the people who lived there were not asked: no African
state was invited to Berlin. **How many?** Hundreds of millions. **How deep?** Deepest where conquest came:
in Leopold's Congo, agents forced villages to bring in rubber, with beatings, hostage-taking and killing
(6.2, 6.4). **But not everywhere:** China, the world's most populous country, kept its emperor, and
Argentina was never a colony.

**II. A world economy built around the factories (KC-5.1, and KC-5.2's "transoceanic relationships").**
Factories that needed raw materials and cities that needed food turned whole regions into export
economies: Egyptian cotton, West African palm oil (Britain's imports rose from under 200 tons a year in the
late 1790s to more than 30,000 by the early 1850s), Congo rubber (exports worth about £6,000 in 1886 and
over £1,100,000 in 1900), Peruvian guano, South African diamonds, Argentine beef (6.4). The profits bought
finished goods: raw goods out, finished goods back. And whoever set the terms kept the advantage (6.5):
India, once the world's great maker of cotton cloth, sent raw cotton to Britain and bought back British
cloth; China kept its emperor but lost control of its own tariffs after the Opium Wars; British money
built Argentina's docks and, by the early 1900s, owned most of its railways; Egypt's debt ended in British
occupation in 1882. In the industrial countries, KC-5.1's gains were real **for some**: palm oil made soap
and candles, and cotton cloth was cheap. **How many?** The most of any effect: it reached even lands no
empire ruled. **How deep?** It changed what people grew, gathered and dug, and what they bought, and the
most profitable steps (making the goods, shipping them, lending the money) stayed in Europe and the United
States. **How long?** The pattern lasted; single booms did not. The richest guano islands were dug out by
the 1870s, and Asian plantations ended the Amazon's rubber boom by the 1910s.

**III. Pushback, and new states (KC-5.3).** Empires pushed, and people pushed back (6.3). Some fought:
the rising of 1857 in India failed, and still changed who governed India (Parliament ended Company rule in
1858); at Adwa on 1 March 1896, Menelik II's army defeated an Italian army, and Ethiopia stayed
independent. Some built states on the edges of empires: the Sokoto Caliphate, the Zulu Kingdom, the
Cherokee Nation's written constitution of 1827, the Mahdist state in Sudan (1885 to 1898). Some followed
religious hope, and some movements broke the people who tried them (the Xhosa Cattle-Killing, 1856 and
1857). And some asked who had the right to rule: in December 1885, 72 delegates met in Bombay as the
Indian National Congress, which in the next century would lead India's movement for independence. **How
many?** Many places, many forms, and most armed resistance was defeated. **How deep?** Every response
built, changed or broke a state. **How long?** Ethiopia kept its independence, and the question the
Congress asked outlasted the empire.

**IV. People on the move (KC-5.4).** Steamships, railways and a world economy that wanted workers moved
more people, farther, than ever before (6.6). A historian who added up long-distance migrations from 1846
to 1940 found three great streams of roughly fifty million journeys each: Europeans to the Americas;
Indians and southern Chinese to Southeast Asia, the shores of the Indian Ocean and the South Pacific; and
northern Chinese, Russians, Koreans and Japanese to Manchuria, Siberia and Central Asia. Those counts run to
1940, the two Asian streams grew most after 1900, and some people made the trip more than once. Many chose; many did not: more than a million Indians went as indentured workers between 1834 and
1917. Migration changed both ends (6.7): women at home in Sicily and Taishan took on roles men had held;
migrants built enclaves from San Francisco to Singapore; and many receiving societies built walls of law,
from the Chinese Exclusion Act (1882) to Australia's dictation test (1901). **How many?** Tens of millions of
journeys by 1900, and more after: fewer people than the hundreds of millions who got new rulers, though a
migration also changed the village a migrant left. **How deep?** It changed families at both ends.
**How long?** San Francisco's Chinatown is still there.

**V. Weigh it.** Put the four on the three yardsticks and the ranking changes with the yardstick. By
**how many people**, the world economy comes first: it reached lands with no foreign flag. By **how deep**,
new rulers come first where conquest came: people lost the right to make their own laws. By **how long**,
it is close: the pattern of trade, the Congress's question and the enclaves all outlasted 1900. And the
effects were tied together: factories wanted raw materials and buyers; states and companies took land and
set terms to get them; people pushed back; and plantations and mines that needed workers pulled millions
of migrants, many of them indentured after slavery ended. **One effect helped set off the others.** That is a
reason to rank it higher.

**VI. Make the argument (6.D).** Here is one claim, tested in the open.
- **Claim:** "The most significant effect of imperialism was a new world economy built around the
  factories, because it reached the most people."
- **Corroborate** (other evidence that agrees, from other places): it reached China and Argentina, which
  no empire ruled; it reached Egypt, the Niger Delta and the Congo, on another continent.
- **Qualify** (the evidence that argues back): reaching people is not the same as ruling them. Where
  conquest came, as in the Congo and India, new rulers went deeper: they decided the laws and the taxes,
  and in the Congo forced the work. And the gains went "to some."
- **Modify** (the claim rewritten to fit all the evidence): "While imperialism had many effects, including
  new rulers and new migrations, the most significant was a new world economy built around the factories,
  because it reached even lands no empire ruled and helped set off the conquests and migrations; where it came
  with conquest, as in the Congo, it went deepest."

The modified claim is longer, and it is **stronger**: it says what the evidence says, including the part
that argued back. Other rankings can be defended. A student can argue that new rulers mattered most (the
deepest change, where it came), or that migration did (both ends, and still there), or pushback (Ethiopia
kept its independence; the Congress's question led to independence). A ranking is defended by the
yardstick and the evidence, not by being the "right answer."

**Landing.** The empires were built in competition. In 1898 a small French expedition and a British army
came face to face at Fashoda, on the upper Nile, both claiming it, and France backed down. By 1914 the
competitors turned on each other. That is Unit 7.

## 4. The spine

**Every effect of imperialism was real; which mattered most depends on how you measure it. Measure it with
three yardsticks (how many people it reached, how long it lasted, how deep it went), then let the evidence
argue back: corroborate, qualify, modify.**

Wall version: **Weigh it, don't list it. How many? How long? How deep? Then let the evidence argue back.**

Why this spine: the objective's word is "relative significance", and the spine is the method for
measuring it; the reasoning move is Causation (effects and their weight, and one effect causing the next);
the suggested skill is 6.D, and "let the evidence argue back" is corroborate, qualify, modify in a ninth
grader's words. It guards against the topic's myths: that there is one right answer (rankings depend on
the yardstick); that a list is an argument; that the effects happened separately (they set each other off);
that imperialism meant only new flags (the economy reached lands with none); that colonized people were
passive (pushback built and broke states); and that imperialism's gains went to everyone ("for some").

## 5. Must-have evidence and what each one proves

Every item was taught in 6.1 to 6.7 and is verified in that topic's ledger; the 6.8 ledger records each
again with its source.

| Evidence | Effect | What it proves | So what |
|---|---|---|---|
| India: about 230 million ruled directly and about 60 million under princes, by about a thousand British men at the top of the civil service, around 1900 (6.2) | New rulers | How many people a new ruler could reach | The "how many" yardstick for rule |
| Africa: trading posts on the coasts in 1870 (apart from Algeria and the south); only Ethiopia and Liberia independent by 1914; no African state at Berlin (6.2) | New rulers | How fast and how far conquest went, and who was not asked | The "how deep" yardstick: who made the decisions |
| China kept its emperor; Argentina was never a colony (6.5) | Economy | Economic reach without a flag | Why the economy can rank first by "how many" |
| Palm oil imports, under 200 tons to over 30,000 a year; Congo rubber £6,000 to over £1,100,000 (6.4) | Economy | The scale of the new export economies | The economy changed what people grew and gathered |
| India sent raw cotton and bought British cloth; Egypt's debt and 1882 (6.5) | Economy | Whoever set the terms kept the advantage | "For some": the gains were unequal |
| Soap and candles from palm oil; cheap cotton cloth (6.4, 5.7) | Economy (KC-5.1) | Gains for some, in industrial countries | KC-5.1's "increased standards of living for some" |
| Guano dug out by the 1870s; Amazon rubber boom ended by the 1910s (6.4) | Economy | Single booms were short | Qualifies "how long" for the economy |
| 1857 and 1858; Adwa, 1896; Sokoto, Zulu, Cherokee, Mahdist state; the Xhosa Cattle-Killing; Indian National Congress, 1885 (6.3) | Pushback (KC-5.3) | Resistance built, changed or broke states | Pushback is an effect with results of its own |
| Three streams of roughly fifty million journeys each, 1846 to 1940; more than a million Indian indentured workers, 1834 to 1917 (6.6) | Migration (KC-5.4) | The scale of migration, free and not | The "how many" yardstick for migration |
| Sicily and Taishan; enclaves; the Exclusion Act (1882) and the dictation test (1901) (6.7) | Migration | Both ends of the journey changed | The "how deep" yardstick for migration |
| The Congo: forced rubber collection (6.2, 6.4) | New rulers and economy | Where the economy came with conquest, it went deepest | The qualification in the modeled argument |
| Fashoda, 1898 | Hand-off | The competitors faced each other | Unit 7 |

## 6. Narrative beats

1. **Teacher Preflight.**
2. **BeReady** (6.7 and the unit): name one effect of migration at home and one where migrants arrived;
   name one road to empire (6.2) and one form of pushback (6.3); finish "Raw goods out, ___ back" (6.4).
   Bridge: you have seen four kinds of change; which mattered most?
3. **The question** (cinematic): the Liverpool quay, about 1895, with the goods of four continents on one
   stone edge. Which change mattered most, and how would you prove it?
4. **Road map**: I The Question and the Yardsticks; II New Rulers; III A World Economy; IV Pushback; V
   People on the Move; VI Weigh It; VII Make the Argument.
5. **First & 10.**
6. **I · The yardsticks**: how many, how long, how deep (and the CED's own measure, "the amount of change").
7. **II · New rulers**: the district office (picture), India's numbers; the map of 1900 for Africa; who was
   not asked (KC-5.2 band).
8. **III · A world economy**: the bazaar cloth shop (picture): India's cloth reversed; the ripple of one
   export, Congo rubber, from the village to the world (KC-5.1 band); for some.
9. **IV · Pushback**: pictures the unit already made (Adwa, Bombay 1885, Sokoto): what each built or broke
   (KC-5.3 band).
10. **V · People on the move**: the streams and both ends, with the unit's pictures (KC-5.4 band).
11. **VI · Weigh it**: the long shadow (how long each lasted); the yardstick board (retelling slide); one
    effect helped set off the others (loop).
12. **VII · Make the argument**: the claim redlined (corroborate, qualify, modify); the Congo weighing post
    (picture) as the evidence that argues back; the podium (one defensible ranking, and others); the
    CED's sentence frame.
13. **Work Time** launch pad.
14. **Landing** (cinematic): Fashoda, 1898; to Unit 7.

## 7. Retelling slide

**The yardstick board**: the four effects as rows, the three yardsticks as columns, each cell a short
measured answer from the unit's evidence, and one verdict line underneath ("By how many, the economy; by
how deep, new rulers where conquest came; one effect helped set off the others"). A student who can rebuild this
board from memory can answer the learning objective. Marked `retelling: true`.

## 8. Owns / bridge-only (from the unit story map)

- **Owns:** the argument about relative significance, using Unit 6 evidence already taught; the four
  review Key Concepts (KC-5.1 to KC-5.4); the CED's sample activity.
- **Bridge only:** every case is retrieved from 6.1 to 6.7 and retold in a sentence or two, never re-taught
  at length. The causes of imperialism (6.1's ideologies, 6.5's economic motives) are not this topic's
  question; the story names "one effect helped set off the others" but does not rank causes.
- **Hands to Unit 7:** "The empires were built in competition. By 1914, the competitors turned on each
  other." Fashoda is named in one line and not taught.
- **No BeInTheRoom scenario** (Jeff's rule of 2026-11-11); the placeholder says the unit's summary topic
  has none.

The story map's 6.8 section agrees with the CED source file (Causation; 6.D; LO I; KC-5.1 to KC-5.4). No
correction to the map is needed.

## 9. Fact-check list (the full claim ledger is `docs/TOPIC-6-8-CLAIM-LEDGER.md`)

The claims most likely to be wrong, by the defect classes Units 2 to 6.7 kept finding:

- **Numbers carried from earlier topics**, each checked against that topic's ledger and its source, not
  copied from its reading: India's 230 and 60 million and about a thousand civil servants; Africa in 1870
  and 1914; palm oil tons; Congo rubber pounds; three streams of fifty million; more than a million Indian
  indentured workers; 72 delegates; Adwa's date.
- **Superlatives and absolutes:** "the most people", "the world's most populous country" (China in 1900),
  "every response built or broke a state", "no African state was invited".
- **Claims about later times** (the "how long" yardstick): the Congress leading independence; Chinatown
  still there; Ethiopia's independence (and the Italian occupation of 1936 to 1941, which the slides must
  not deny).
- **Fashoda, 1898:** who, when, and that France withdrew.
- **The modeled argument:** a claim being tested is not a fact, and the slides must say "claim". Every
  fact inside it is a ledger row.

## 10. Visual requirements per beat

Jeff asked for five or six photorealistic cinematic reconstructions that minimize repetition and are
historically accurate, **or**, since this is a capstone topic, pictures reused from throughout the unit.
This build does both: the unit's own pictures carry the retrieval (each section's evidence is shown in the
picture students saw when they learned it), and the new reconstructions carry only scenes the unit never
showed, each a different place, light and kind of shot. Pictures are checked in Phase 6.

| Beat | Visual | Why it carries the claim | Watch for |
|---|---|---|---|
| 3 | **New**: the Liverpool docks, about 1895, cotton bales, palm-oil casks, rubber and tea chests on one quay | The question: the goods of four continents arrive at one industrial port | No lettering; steamships with tall funnels; no cars, forklifts, containers |
| 7 | **New**: a district collector's office in northern India, about 1890: one British official, many Indian clerks and petitioners | New rulers, and how few of them there were | No electric fans or lights; punkah; Indian clerks outnumber the official |
| 8 | **New**: a cloth shop in an Indian bazaar, about 1880s, bolts of machine-made cloth, a handloom weaver nearby | Finished goods back: India's cloth trade reversed | No lettering; no modern fabrics or synthetic colors |
| 9 | **Reused**: 6.3's Adwa, Bombay 1885 and Sokoto reconstructions | Pushback built, kept and asked | Already checked in the 6.3 build |
| 10 | **Reused**: 6.6's and 6.7's departure and enclave reconstructions | People on the move, both ends | Already checked |
| 12 | **New**: a rubber collection post in the Congo Free State, about 1900: villagers with baskets of rubber at a scale, a European agent with a ledger, an armed African sentry | The qualification: where the economy came with conquest it went deepest | No violence pictured; no lettering; period uniforms |
| 14 | **New**: Fashoda on the White Nile, September 1898: a mud-brick fort with a French flag, a British steam gunboat at the bank | The landing: the competitors face each other | Tricolour and Union Jack only as flags; no lettering; papyrus and flat river country |
| 6, 8, 11, 12 | **Five new templates** (yardstick board, ripple, long shadow, redline, podium) | Diagrams, no picture | Numbers only from the ledger |

A real object outranks an AI scene, and no AI picture appears in the Evidence Lab.

## 11. Calls made in this build (reported for Jeff to overrule)

Under the standing rule, nothing here waits for Jeff. Each call is listed with its reason in the final
report.

1. **Title:** the page keeps "Causation in the Imperial Age". The reading's title is "Which Change
   Mattered Most?", on the reading, both lesson files, the deck and Canvas.
2. **Lesson data becomes hand-owned**, as 6.1's to 6.7's are: `scripts/build-unit6.js` stops writing
   `assets/data/lesson-6-8-causation-in-the-imperial-age.js` and still writes 6.8's renderer config,
   reading and shell.
3. **Skill Builder skill:** the CED's suggested skill, 6.D: corroborate, qualify and modify, modeled on a
   claim from everyday life, then practiced on a claim about imperialism.
4. **Learning targets:** four. (1) The four effects, each with evidence from the unit (KC-5.1 to KC-5.4).
   (2) Measuring an effect with the three yardsticks. (3) Corroborating, qualifying and modifying a claim
   (6.D). (4) The learning objective itself. Checkpoint 1 assesses Targets 1 and 2; Checkpoint 2 assesses
   Targets 3 and 4 and declares Causation.
5. **Primary Source:** a period voice weighing an effect of imperialism, verified against its original
   text (chosen in Phase 7).
6. **Map module:** the four effects on one world map, from places the unit taught.
7. **Evidence Lab:** real objects already verified in Units 5 and 6, each read as evidence of an effect.
   No AI picture, no BeHistorical summary card.
8. **BeSurreal:** a constructed scene, said so on the page.
9. **BeInTheRoom:** none (the summary topic rule).
10. **Deep reading:** rewritten from this story, about effects, not causes.
11. **Required modules** (Phase 8): 02 First & 10, 05 Skill Builder (6.D), 06 Checkpoint 1, 07 Evidence
    Lab, 10 Checkpoint 2. The Primary Source is optional.
12. **Five new slide templates** (Jeff's request): the yardstick board, the ripple, the long shadow, the
    redline and the podium. Each is built for a shape the catalog did not have (measuring, reach, lasting,
    revising a claim, ranking), added to the catalog with an example, and covered by the slide-template
    tests.
