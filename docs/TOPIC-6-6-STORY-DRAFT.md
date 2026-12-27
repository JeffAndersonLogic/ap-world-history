# Topic 6.6 Story Draft: Causes of Migration in an Interconnected World

**Status: Delegated to the independent reviewer loop (Jeff's standing rule of 2026-10-12).**

Drafted 2026-12-14 from the CED source file, for the build Jeff started with "Build BeHistorical 6.6.
Create 5-6 photorealistic cinematic historical recreations that minimize repetition and are historically
accurate. Also come up with 5 new templates for the presentation ... Run it." The Phase 9 reviewers
check this story against the CED source file and the scholarship; the record of what they found is in
`docs/TOPIC-6-6-CLAIM-LEDGER.md`, under "Review findings". Nothing ships until Jeff says "ship it".

**Taught:** no dates yet. The schedule ends with the Semester 1 Final (18 December 2026) and names no
Unit 6 day; 6.1 to 6.5 have none either. The build adds no schedule entries; the dates are an open item
in the report.

**Branch baseline:** `claude/pensive-planck-yoo0lk` (the branch this session was given) at `b1263ca8`,
which is `main` (Topic 6.5, the Alexandria picture remade). 6.5 is on `main`, so this build starts from
it. No remote branch has commits touching 6.6 or the shared Unit 6 files that `main` lacks.

**CED source: `scripts/lib/ced-source/unit-6.js`**, transcribed 2026-12-08 from the Fall 2026 CED,
Course Framework V.1, pp. 121 and 122 (topic pages), p. 115 (sample activity) and pp. 113 and 114 (Unit at
a Glance). This draft quotes that file and nothing else for what the CED requires. The Unit 6 story map
(`docs/UNIT-6-STORY-MAP.md`) section for 6.6 is a proposal for Jeff; section 8 says where this story
follows it.

---

## 1. What the CED requires (pp. 121 and 122)

6.6 has **two learning objectives**, and the story must answer both:

- **Learning objective F** (Humans and the Environments): Explain how various environmental factors contributed to the development of varied patterns of migration from 1750 to 1900.
- **Learning objective G** (Economics Systems): Explain how various economic factors contributed to the development of varied patterns of migration from 1750 to 1900.

Key Concepts, all four of them (the CED files the first two under F and the last two under G):

- **KC-5.4.I**: Migration in many cases was influenced by changes in demographics in both industrialized and unindustrialized societies that presented challenges to existing patterns of living.
- **KC-5.4.I.B**: Because of the nature of new modes of transportation, both internal and external migrants increasingly relocated to cities. This pattern contributed to the significant global urbanization of the 19th century. The new methods of transportation also allowed for many migrants to return, periodically or permanently, to their home societies.
- **KC-5.4.II.A**: Many individuals chose freely to relocate, often in search of work.
- **KC-5.4.II.B**: The new global capitalist economy continued to rely on coerced and semicoerced labor migration, including enslavement Chinese and Indian indentured servitude, and convict labor.

(The CED prints "enslavement Chinese" with no comma; the source file keeps it as printed. Every student
surface reads it as three things plus convict labor: enslavement, Chinese and Indian indentured servitude.)

- **Reasoning move:** Causation, the CED's reasoning process for 6.6 (Unit at a Glance, pp. 113 and 114).
  Both objectives ask how **factors contributed to varied patterns of migration**, so the story is a
  causal argument with three kinds of cause and one variable that sorts the results: **the push** (the
  environment and the number of people the land had to feed: population growth, shrinking farms, crop
  failure and famine), **the way** (steamships and railways that made the trip faster and
  two-way, and carried migrants to cities), **the pull** (an industrial and export economy that wanted
  workers), and **who decided** (whether the migrant chose, signed a contract with penalties, or was
  sentenced or enslaved). The causal question for every migration is **Why did they leave, how did
  they go, what pulled them, and who decided?** The *varied patterns* the objectives name are the
  answers: to cities or to farms and plantations, for good or there and back, freely or not.
- **Suggested skill:** 5.B Making Connections, "Explain how a historical development or process relates
  to another historical development or process." The deck models the move on one connection the CED
  puts inside its own Key Concept: **the end of slavery in Britain's colonies (Topic 5.1) and the growth
  of Indian indentured labor** (planters who had lost enslaved workers looked for new ones). The Skill
  Builder asks students to make a connection of their own between two developments: **the steamship
  and return migration** (Italian workers in Argentina), or **the export economies of Topic 6.4 and
  coerced labor** (Chinese workers digging Peru's guano).
- **Thematic focus:** Humans and the Environments (ENV); Economics Systems (ECN), as the CED prints them.
- **Illustrative examples (optional):** *Return of migrants:* Japanese agricultural workers in the
  Pacific; Lebanese merchants in the Americas; Italian industrial workers in Argentina. *Migrants:* Irish
  to the United States; British engineers and geologists to South Asia and Africa. **The story uses all
  five**, each as evidence inside a claim: the Irish for the push (famine), the Italians and Japanese for
  return, the Lebanese and the British engineers to show that people who chose to go for work were not
  only the poor. Chinese and Indian indenture and convict labor are not illustrative examples; they are
  in the Key Concept itself, so they are required.
- **Sample activity (p. 115, Activity 2, optional):** a quickwrite on "How do economic, environmental,
  and technological factors converge to cause migration?", with peer review. The deck's last story slide
  is that convergence, and Checkpoint 2 asks it.

**Four things in these sentences that are easy to drop.**
1. **"Both industrialized and unindustrialized societies."** Population pressure was not only a story
   about factory countries. Ireland (barely industrial), southern China, southern Italy, Mount Lebanon,
   rural Japan and rural India all sent migrants. The story takes its pushes from both kinds.
2. **"Relocated to cities" and "return."** KC-5.4.I.B is about *where* migrants went and *whether they
   came back*, not only about how they traveled. Steam made cities the destination and made a round trip
   possible. Both are taught, with Buenos Aires for the city and Italian and Japanese workers for return.
3. **"Chose freely" and "often in search of work."** The CED does not say most migrants were forced; it
   says many chose. It does not say all went for work; it says *often*. Merchants and engineers chose to
   go too.
4. **"Continued to rely."** Coerced labor was not new in 1800, and it did not end with abolition: the
   word is *continued*. Enslavement went on in Brazil, Cuba and the United States, indenture grew to
   replace it in Britain's colonies, and convicts were shipped across oceans. The story keeps the word.

## 2. Constraint check (what students already see, and what is out of line)

Read only for contradictions, not as the source of the story. Surfaces read: the lesson data and renderer
config (both written by `scripts/build-unit6.js` from a shared template), the First & 10 entry in
`scripts/lib/f10-content.js`, the deep reading `scripts/lib/deep-reading-content/topic-6-6.js`, the
BeInTheRoom scenario `beintheroom/unit-6/the-passage-contract.html`, the map spec in
`scripts/lib/instructional-map-specs.js`, the unit story map, and the 6.5 story, reading and audit (what
students were last taught, and what 6.5 handed forward).

**Consistent with the CED:**
- The lesson data's `collegeBoardKeyConcepts` carries both learning objectives and all four Key Concepts
  in the CED's wording, with all five illustrative examples (finished from the source file by
  `alignTopicConcepts`).
- 6.5 hands forward: "Goods were not the only thing the new steamships carried. In Topic 6.6: people."
  That sentence is the BeReady bridge.

**Out of line, each fixed inside this build:**
1. **Templated architecture** (story map conflict 5): the targets ("I can use specific evidence from
   Irish and Italian migration to the Americas and Chinese and Indian indentured labor to support a
   defensible historical claim"), criteria, lecture title ("Power, Process, and Consequence"), lecture
   cards, map key, Primary Source, BeSurreal, Skill Builder and both checkpoints name no content a student
   could learn from. **Fix:** 6.6's lesson data becomes hand-owned, as 6.1's to 6.5's are, and the
   generator stops writing it.
2. **The learning objectives are merged and paraphrased** (story map conflict 2): the generator's `lo`
   ("Explain how environmental and economic factors contributed to varied patterns of migration from 1750
   to 1900") folds F and G into one sentence and drops "various" and "the development of". **Fix:** the
   lesson subtitle carries LO F and LO G in the CED's words, and the third and fourth targets are the two
   objectives.
3. **Key Concept paraphrases** (story map conflict 3): the generator's `kc` strings ("Demographic changes
   challenged established living patterns"; "New transportation encouraged internal, external, urban, and
   return migration"; "Global capitalism relied on coerced and semicoerced migration") drop "both
   industrialized and unindustrialized societies", "relocated to cities", "urbanization", "continued to"
   and "Chinese and Indian". The old First & 10 quotes them as if they were the CED ("The CED is precise
   on this point: new methods of transportation encouraged internal and external migration"; "the CED is
   blunt about this: global capitalism relied on ..."). **Fix:** the CED sentences everywhere; no surface
   quotes the paraphrases.
4. **The reasoning move and skill on the page.** The reading's badges read "Causation, Continuity and
   Change"; its three callouts are labeled Causation, Continuity and Change, and Argumentation; Checkpoint
   2 "checks comparison, qualification, and significance"; nothing teaches 5.B. **Fix:** the reading's
   callouts carry Causation and Making Connections; Checkpoint 2 declares Causation; the Skill Builder
   teaches 5.B.
5. **The First & 10** is written above a ninth grader and in exam language ("the AP exam consistently
   rewards", "will out-score", "top-scoring argument", "scorable evidence"). It carries claims to check or
   narrow: "a sailing voyage across the Atlantic once took two months" (Hatton's average for 1853 is about
   40 days); "harvest the South American wheat and grape crops" (grapes: no source); "mortality sometimes
   rivaled that of the earlier Atlantic slave ships"; "Sugar, coffee, and rubber still had to be
   produced" (rubber was gathered from wild trees, not plantation work, in this period); "Rather than raise
   wages ... planters and colonial states invented new systems that manufactured docile, low-cost
   workforces" (a motive and a word, "docile", no source supports as written); "Lebanese merchant networks
   ... across West Africa" (true, but the CED example is the Americas). It drifts into 6.7, which owns
   what migrants built and met: the Chinese Exclusion Act of 1882, "Chinatowns, Little Italies, and
   Lebanese trading colonies". Rewritten from this story.
6. **The Evidence Lab** carries two author's summaries in the source plate ("Crop failure combined with
   poverty and insecure land tenure. Mass death and mass emigration followed."), which the Evidence Lab
   standard forbids, and one card that is about another topic: **"Technology lowers the cost of
   conquest"** (steam, quinine, telegraphs and firearms giving states military advantages) is 6.2's
   material, not migration. Its captions hand students the inference ("the blight was natural, the
   vulnerability was not"). **Fix:** documents and objects in their own words, each with a prompt a
   ninth grader can answer from what is on the card; the Fatel Razack register (a real object, kept) is
   recaptioned from its catalogue record; the map is rebuilt.
7. **BeInTheRoom, "The Passage Contract" (Calcutta emigration depot, 1870):** its choices ("Demand
   translated terms, wage guarantees, and return passage first"; "Organize a group contract to reduce
   recruiter power") give a recruit in 1870 powers no source records, and its evidence lines are
   generalizations. **Fix:** rebuilt from documented facts (the depot, the recruiter, the magistrate who
   had to explain the terms before a recruit could be registered, the five-year term and the return
   passage after ten years), with its own reflection question. The file name is kept so no link breaks.
8. **The deep reading** ("Why People Could Go") is thoughtful and mostly on the spine, and is checked
   against this story in Phase 7: its exam framing ("Building an Answer That Scores") is rewritten, and
   anything that belongs to 6.7 is cut to a bridge.
9. **The map** (`topic-6-6.svg`, "Global migration flows after 1750") is checked against this story's
   places and rebuilt if it lacks them (Phase 7).
10. **Title.** The page reads "Causes of Migration"; the CED adds "in an Interconnected World" (story map
    conflict 4). Kept, as 6.1 to 6.5 kept theirs (call 1).
11. **Leftovers:** `first10.note` and the lesson's other template lines are replaced with the hand-owned
    file; the reading's coach builder line, if present, is removed.

## 3. The ninth-grade story

Topic 6.5 ended with a line: goods were not the only thing the new steamships carried. **Today's
question: why did more people move between 1750 and 1900 than ever before, and why did some of them have
no choice?** For every migration, ask four questions: **Why did they leave? How did they go? What pulled
them? Who decided?**

**I. More people on the move.** In the 1800s people crossed oceans and moved into cities in numbers the
world had never seen. A historian who added up the long-distance migrations from 1846 to 1940 found three
great streams of roughly the same size, each of about fifty million journeys (some people made several): Europeans to the Americas;
Indians and southern Chinese to Southeast Asia, the shores of the Indian Ocean and the South Pacific; and
northern Chinese, Russians, Koreans and Japanese to Manchuria, Siberia and Central Asia. **The Atlantic was
one stream of three, not the whole story.** (Those totals run past 1900, and the slide says so.)

**II. Too many people, not enough land.** Between 1750 and 1900 the number of people in the world grew
faster than ever before. Europe had about 190 million people in 1800 and over 400 million by 1900; China's
population about doubled in the 1700s, to about 300 million. In farming villages, more children meant the
family land was split into smaller and smaller pieces, until a piece could not feed a family. That
happened in factory countries and in countries with almost no factories. Then one bad harvest could turn
a hard life into a crisis.
- **Ireland, 1845 to 1852:** a disease of the potato, the blight, destroyed the crop that most poor Irish
  families lived on. About a million people died, and more than a million left, most of them for the
  United States, Britain and Canada. Ireland had 8.2 million people in 1841 and 6.6 million in 1851. The blight
  was the environment; the reason so many people had nothing else to eat was that they rented tiny plots
  and grew potatoes because a small plot of potatoes could feed a family. (Environmental push.)
- **Southern China:** too little land for too many people, and war (the Taiping Rebellion, Topic 5.8's
  bridge, and clan wars in Guangdong) pushed men from the coast of Guangdong and Fujian overseas.
- **Mount Lebanon** (then part of the Ottoman Empire): families lived by raising silk for French mills;
  when silk prices fell in the 1890s, people left.
- **Rural Japan** in the 1880s: falling crop prices and heavy land taxes cost many farmers their land.

**III. Steam and rails: faster and two-way.** On the Liverpool to New York crossing, an emigrant
voyage took about 40 days in the 1850s, under sail. By the late 1860s, on steamships, it took about 14
days, and the steamers sailed on a timetable. Railways carried people from villages to ports and from
ports to cities. Two things followed.
- **Migrants went to cities.** Buenos Aires grew from about 180,000 people in 1869 to well over 600,000 in
  1895, and nearly half of them had been born in Europe, most of them in Italy or Spain. Millions more
  moved inside their own countries, from farms to factory towns. Migration fed the great growth of the
  world's cities in the 1800s.
- **Migrants could come home.** A trip that took two weeks instead of six could be made more than
  once. Many Italians who worked in Argentina's cities, ports and wheat fields went home to Italy with
  their savings; some crossed every year, for Argentina's harvest, which comes in Italy's winter, and
  Argentines called them *golondrinas*, swallows. Many Japanese workers went home from Hawaii, and many
  Lebanese merchants went home from the Americas and built houses with what they had earned.

**IV. Going for work.** Many people chose to go, often for work. Irish men who survived the famine built
railways and worked on docks and in factories in the United States, Irish women worked as servants in
its cities, and relatives who had gone first often sent the money for the next ticket. Italians worked in the factories, workshops
and port of Buenos Aires. From 1885 to 1894, about 29,000 Japanese went to Hawaii's sugar plantations
under an agreement between Japan's and Hawaii's governments, on three-year contracts. Lebanese merchants
crossed to Brazil, Argentina, the United States and Mexico and peddled goods from town to town. And not
only the poor moved: British engineers went to India to build its railways and British geologists went to
map its coal and minerals, and others went to the mines of southern Africa. Most migrants were young men.

**V. Bound to go.** But the new world economy, the CED says, **continued** to rely on people who did not
choose.
- **Enslavement continued.** Britain banned its slave trade in 1807, and from 1808 the United States banned bringing enslaved people in from abroad (buying and selling them inside the country went on). But about 2.8 million more enslaved Africans were landed in the Americas before the trade ended in the
  1860s, most of them in Brazil and Cuba. Slavery itself lasted in Cuba until 1886 and Brazil until 1888.
- **Indenture grew where slavery ended.** Britain ended slavery in most of its colonies in 1834 (apprenticeship ended in
  1838; Topic 5.1). Sugar planters in Mauritius, British Guiana and Trinidad wanted workers to replace the
  people they had enslaved, and recruiters in India signed up poor men and women to go. An **indentured
  servant** signed a contract to work for one employer for a set number of years, usually five, in return
  for the passage, a wage, a place to live and, after ten years, the right to a free passage home. But the
  contract had teeth: a worker who left the estate without a pass or refused work could be fined or
  jailed. More than a million Indians went as indentured workers between 1834 and 1917; almost half a
  million landed in Mauritius alone. Some went home when they could; most stayed.
- **Chinese indenture.** From 1847 to 1874, roughly 125,000 Chinese indentured workers reached Cuba, and
  about 100,000 reached Peru from 1849 to 1874, on contracts of eight years, most of them shipped through
  Macao. Many were tricked or kidnapped, and many died on the voyage. In Peru some were sent to dig guano,
  the dried bird droppings Peru sold as fertilizer (Topic 6.4), on islands off its coast. The trade ended in
  1874, the year a Chinese government commission went to Cuba, questioned the workers and wrote down what
  had been done to them.
- **Convict labor.** Britain shipped more than 162,000 convicts to Australia between 1788 and 1868 to
  work and to settle a colony; India's British rulers sent convicts to the Andaman Islands from 1858;
  Russia sent exiles to Siberia.

**VI. Put it together.** Mass migration happened when three things came together: **a reason to leave**
(more people than the land could feed, and crop failure and war), **a way to go** (steamships and
railways that made the trip fast, regular and two-way), and **someone who wanted the worker** (factories,
mines, plantations and cities). That is how the College Board's sample question puts it: economic,
environmental and technological factors converged. What sorted the patterns was **who decided**: many
chose freely, many signed contracts that bound them, and many were sentenced or enslaved. **A reason to
leave, a way to go, and work at the other end. Many chose. Many did not.** **Next, in 6.7: millions
arrived somewhere new, and millions of families were left behind. What changed for both?**

*Make the connection (5.B):* **the end of slavery in Britain's colonies (1834 to 1838) relates to the
growth of Indian indenture**: planters who could no longer hold people as property still wanted cheap
labor, and the indenture contract was how they got it. One development made the other likely.

## 4. The spine

**Between 1750 and 1900 more people moved, and moved farther, than ever before, because three changes
came together: more people than the land at home could feed, with crop failure and war on top; steamships
and railways that made the trip fast, regular and two-way, and carried migrants to cities; and a world
economy that wanted workers. Who decided whether a migrant went was not the same for everyone: many chose
freely, often for work, and many others were bound by contracts, sentenced as convicts, or enslaved.**

Wall version: **A reason to leave, a way to go, and work at the other end. Many chose. Many did not.**

Why this spine: LO F asks for environmental factors, and the spine's first cause is the environment and
the number of people it had to feed (KC-5.4.I), with KC-5.4.I.B's transport, cities and return as the
second; LO G asks for economic factors, and the spine's third cause is the economy's demand for workers,
with KC-5.4.II.A (chose freely, for work) and KC-5.4.II.B (coerced and semicoerced labor) as the two ways
it was met. The reasoning move is Causation and the spine is a causal claim with a variable ("who
decided") that explains the *varied patterns* both objectives name. It guards against the topic's myths:
that migrants were all poor (the engineers and merchants), all forced (the CED says many chose), or all
free (indenture, convicts, slavery); that migration was one-way (return); that it was only an Atlantic
story (the three streams); that the potato blight alone caused the Irish migration (the land system); and
that indenture was slavery under another name, or free labor (it was neither: a contract with criminal
penalties).

## 5. Must-have evidence and what each one proves

| Evidence | CED anchor | What it proves |
|---|---|---|
| Three streams of about 50 million journeys each, 1846 to 1940 (McKeown 2004) | KC-5.4 (the unit's scale) | Migration was global, and **not only Atlantic**. |
| Europe about 190 million (1800) to over 400 million (1900); China about doubled in the 1700s, to about 300 million | KC-5.4.I | **Demographic change**, in industrial and unindustrial societies alike. |
| Ireland 1845 to 1852: blight, about a million dead, more than a million left; 8.2 million (1841) to 6.6 million (1851) | KC-5.4.I; LO F; CED example: Irish to the United States | An **environmental push**, made deadly by how people lived on the land. |
| Southern China (land and war), Mount Lebanon (silk prices), rural Japan (prices and taxes) | KC-5.4.I ("unindustrialized societies") | Pushes came from **societies without factories** too. |
| Liverpool to New York, about 40 days (1850s, sail) to about 14 (late 1860s, steam) | KC-5.4.I.B | The **way**: faster, on a timetable (the fare itself did not fall). |
| Buenos Aires, about 180,000 (1869) to well over 600,000 (1895), nearly half born in Europe | KC-5.4.I.B ("relocated to cities ... urbanization") | Migrants **went to cities**. |
| Italians returning from Argentina (the *golondrinas*); Japanese from Hawaii; Lebanese from the Americas | KC-5.4.I.B ("return"); CED examples: all three | Steam made migration **two-way**. |
| Irish railway, dock, factory and household work, tickets sent by relatives; Italians in Buenos Aires workshops; Japanese on three-year contracts, about 29,000 (1885 to 1894); Lebanese peddlers; British engineers and geologists | KC-5.4.II.A; CED examples | **Many chose**, often for work, and not only the poor. |
| About 2.8 million enslaved Africans landed after 1807 and 1808, mostly Brazil and Cuba; slavery to 1886 (Cuba) and 1888 (Brazil) | KC-5.4.II.B ("continued ... enslavement") | Coerced migration **continued**. |
| Abolition in Britain's colonies (1834 to 1838) and Indian indenture: Mauritius from 1834, British Guiana 1838, Trinidad 1845; more than a million by 1917; almost half a million to Mauritius | KC-5.4.II.B; skill 5.B | **One development made the other**: the connection. |
| The indenture agreement: five years, one employer, wages and rations, free return after ten years; penalties for leaving or refusing work | KC-5.4.II.B ("semicoerced") | **Semicoerced**: a contract, with criminal penalties. |
| Chinese indenture: about 125,000 to Cuba (1847 to 1874), about 100,000 to Peru (1849 to 1874), eight-year contracts, Macao; guano; the 1874 commission | KC-5.4.II.B | Contract labor that **slid toward force**. |
| Convicts: more than 162,000 to Australia (1788 to 1868); the Andamans from 1858; Siberia | KC-5.4.II.B ("convict labor") | **Sentenced**, not chosen. |

Named examples are evidence inside a claim. None earns its own slide unless the story needs it.

## 6. Narrative beats

1. **Teacher Preflight.**
2. **BeReady.** No notes. Three prompts from memory:
   (a) From 6.5: name one tool industrial countries used to set the terms of trade. (War and treaties,
       loans, control of ships and credit.)
   (b) From 6.4: name one export economy and what it needed a lot of. (Sugar, palm oil, guano, cotton:
       land and workers.)
   (c) From 5.1: what did Britain end in its colonies in the 1830s? (Slavery.)
   **Bridge:** 6.5's hand-off: "Goods were not the only thing the new steamships carried."
3. **Topic question on screen, over a cinematic scene** (Genoa, 1890s): Why did more people move between
   1750 and 1900 than ever before, and why did some of them have no choice?
4. **Road map** (the outline's section headers).
5. **First & 10.**
6. **Three great streams** (section I). New template: **flow ribbons**.
7. **Too many people, not enough land** (section II, KC-5.4.I): the chain from more people to a crisis.
8. **Ireland** (section II, KC-5.4.I): new template **push, path, pull**, over the Ireland reconstruction.
9. **Pushes without factories** (section II, KC-5.4.I): southern China, Mount Lebanon, rural Japan.
10. **Sail to steam** (section III, KC-5.4.I.B): the crossing, before and after.
11. **To the cities** (section III, KC-5.4.I.B): Buenos Aires.
12. **There and back** (section III, KC-5.4.I.B): new template **round trip**, Italy and Argentina.
13. **Hawaii's cane fields** (section IV, KC-5.4.II.A): over the Hawaii reconstruction.
14. **Who chose to go** (section IV, KC-5.4.II.A): laborers, merchants, engineers.
15. **Enslavement continued** (section V, KC-5.4.II.B).
16. **Make the connection: abolition and indenture** (section V, KC-5.4.II.B; 5.B modeled).
17. **The fine print** (section V, KC-5.4.II.B): new template **fine print**, the indenture agreement,
    beside the Aapravasi Ghat reconstruction.
18. **Chinese indenture: Cuba and Peru** (section V, KC-5.4.II.B): over the Chincha reconstruction.
19. **Convicts** (section V, KC-5.4.II.B).
20. **How free was the choice?** (section VI): the spectrum, from chose freely to enslaved.
21. **Three factors converge** (section VI): the CED's sample question as a slide.
22. **Retelling slide** (section 7): new template **departure board**.
23. **Work Time launch pad.**
24. **Landing, over a cinematic scene** (the Argentine wheat harvest).

## 7. Retelling slide

A departure board a student can redraw from memory: one row per migration, the four questions as
columns.

| Who | From, to | Why they left | What pulled them | Who decided | Came home? |
|---|---|---|---|---|---|
| Irish families | Ireland to the United States | Famine and tiny farms | Railway, dock and city work | Chose, under pressure | Few |
| Italian workers | Italy to Argentina | Poor land, low wages | City jobs and the harvest | Chose | Many |
| Japanese farmworkers | Japan to Hawaii | Prices and land taxes | Sugar plantations | Three-year contract | Many |
| Indian workers | India to Mauritius and the Caribbean | Debt and poverty | Sugar estates after slavery | Five-year contract | Some |
| Chinese workers | China to Cuba and Peru | Land and war | Sugar, guano and railways | Eight-year contract, often tricked | Few |
| Convicts | Britain to Australia | A sentence | A colony to build | Sentenced | Few |

Under it: **A reason to leave, a way to go, and work at the other end. Many chose. Many did not.**

Why this shape: the reasoning move is Causation, so the columns are the push, the pull and the one
variable that sorts the patterns (who decided); the last column is KC-5.4.I.B's return. A departure board
is how a nineteenth-century traveler read the network, and every row departs on the same three causes.
The cells stay short labels; Checkpoint 2 asks students to explain the links, which the board does not do
for them. The retelling slide's notes name the myths and how to correct each from the board.

## 8. Owns / bridge-only (from the unit story map)

- **6.6 owns:** KC-5.4.I, KC-5.4.I.B, KC-5.4.II.A and KC-5.4.II.B.
- **Bridge only:** urbanization as a fact of industrial society (5.9): one sentence; 6.6 tells migration
  as one of its causes. The abolition of slavery (5.1): one sentence, used only to explain why indenture
  grew. The Taiping Rebellion (5.8, 6.3): named as one push in southern China, not told. Export economies
  (6.4): guano and sugar named as what the workers were wanted for. Economic imperialism (6.5): the
  hand-off only. **What migrants built and met when they arrived (6.7): not taught** (no enclaves, no
  Chinatowns, no Chinese Exclusion Act, no White Australia, no women's new roles at home). The one fact
  6.6 states about who migrated, "most migrants were young men", is kept to a clause, because 6.7 owns
  its effects.
- **Story map change:** none to the spine ("populations grew and old ways of living came under strain;
  steamships and railways made moving faster and made going home possible; many people chose to go for
  work; and many others did not choose freely, because the new economy still ran on enslaved, indentured
  and convict labor"), which this story keeps and adds a third pull (an economy that wanted workers) and
  the sorting variable (who decided). The map's line "Far more people moved in the 1800s than before
  (KC-5.4: the numbers 'increased significantly')" cites the unit's KC-5.4, which 6.6 does not carry; the
  story keeps the claim and its evidence (the three streams) and bands no slide with KC-5.4.
- **Hands to 6.7:** "Millions arrived somewhere new, and millions of families were left behind. What
  changed for both?" (the story map's line).

## 9. Fact-check list (the full claim ledger is `docs/TOPIC-6-6-CLAIM-LEDGER.md`)

The claims most likely to be wrong, by the defect classes Units 2 to 6.5 kept finding:

- **Quotations,** each against the original text: the Fiji indenture agreement, "Form of Agreement for Intending Emigrants" (in force in Madras
  in 1912), read in K. L. Gillion, *A History of Indian Immigration and Settlement in Fiji* (PhD thesis,
  Australian National University, 1958), Appendix F, pp. 497 to 499; any other document an Evidence Lab card or slide quotes.
- **Dates and numbers:** McKeown's three streams (1846 to 1940); Europe 1800 and 1900; China 1700 and 1800;
  Ireland 1845 to 1852, about a million dead and more than a million gone, 8.2 and 6.6 million; Hatton's
  40 and 14 days; Buenos Aires 1869 and 1895 and its European-born share; Japanese 1885 to 1894, about
  29,000, three-year contracts; 2.8 million after 1807; Cuba 1886, Brazil 1888; Britain's abolition 1834
  and 1838; Indian indenture 1834 to 1917, more than a million, almost half a million to Mauritius;
  Chinese to Cuba 1847 to 1874 (about 125,000) and Peru 1849 to 1874 (about 100,000), eight-year
  contracts, Macao, the 1874 commission; convicts 162,000, 1788 to 1868; the Andamans 1858.
- **Superlatives, myths and single causes to keep out:** "the potato blight caused the Irish migration"
  alone; "migrants were all poor"; "migration was one-way"; "indenture was slavery" or "indenture was a
  free contract"; "Japanese workers were free" without the contract; "the Atlantic was the great
  migration"; "never seen before" (keep to numbers the sources give); any "first", "largest" or "worst".
- **Claims about meaning,** stated with care: indentured servitude (a contract to work for one employer
  for a set term, with criminal penalties for breaking it); push and pull; return migration;
  semicoerced; urbanization.

## 10. Visual requirements per beat

Pictures are checked in Phase 6. Jeff asked for five or six photorealistic cinematic reconstructions
that minimize repetition and are historically accurate. **Six, each a different place, landscape and
light, each used once:** a wet grey Irish road, a Mediterranean harbor in morning sun, green Hawaiian
cane fields, a stone depot on a tropical harbor, white guano cliffs on a desert coast, and a golden
Argentine plain at harvest. No two are of the same kind of scene: only one shows a ship at a quay.

| Beat | Visual | Why it carries the claim | Watch for |
|---|---|---|---|
| 3 | Reconstruction: Italian emigrants boarding a steamship at Genoa, 1890s | The question: people on the move, by steam | No ship's name or lettering; 1890s steamer with masts and one funnel; the Lanterna; no modern cranes |
| 8 | Reconstruction: an Irish family leaving past blighted potato ridges, 1847 | The environmental push | No corpses or starving bodies; blackened potato stalks in ridges; thatched stone cabin; no wire fences |
| 13 | Reconstruction: Japanese contract workers in a Hawaiian cane field, about 1890 | Chose to go, on contract | Japanese work dress of the 1890s (cotton jackets, straw hats, women's head cloths and arm covers); no whip; no lettering |
| 17 | Reconstruction: Indian indentured arrivals at the Aapravasi Ghat depot, Port Louis, Mauritius, 1850s | The contract's destination | Basalt stone depot and steps; sailing ships (steamers came later); Mauritian mountains; no chains |
| 18 | Reconstruction: Chinese indentured workers digging guano, Chincha Islands, Peru, 1860s | Contract labor sliding into force | Bare rock and guano, sailing ships below; queues and Qing-era dress; no violence on screen |
| 24 | Reconstruction: the wheat harvest on the Argentine pampa, 1890s, Italian harvest workers | The landing: chose, worked, could go home | Flat plain; horse-drawn reapers or a steam threshing machine of the 1890s; no combine harvesters, no tractors |
| 6, 12, 22 | The new templates (flow ribbons, round trip, departure board) | Diagrams, no picture | Numbers only from the ledger |
| 17 | The agreement's own words (fine print template) | The tool is a document | Quote only the verified text; say which colony's form it is |

Real objects are used where they exist: the Fatel Razack register (1845) in the Evidence Lab, and the
documents quoted there. A real object outranks an AI scene, and no AI picture appears in the Evidence Lab.

## 11. Calls made in this build (reported for Jeff to overrule)

Under the standing rule, nothing here waits for Jeff. Each call is listed with its reason in the final
report.

1. **Title:** the page keeps "Causes of Migration". The reading's title is "A Reason to Leave, a Way to
   Go", on the reading, both lesson files, the deck and Canvas.
2. **Lesson data becomes hand-owned**, as 6.1's to 6.5's are: `scripts/build-unit6.js` stops writing
   `assets/data/lesson-6-6-causes-of-migration.js` and still writes 6.6's renderer config, reading, shell
   and BeInTheRoom room.
3. **Skill Builder skill:** the CED's suggested skill, 5.B Making Connections, practiced on the steamship
   and return migration, or the export economies and coerced labor.
4. **Learning targets:** four. (1) How changes in population and the land pushed people to move, in
   industrial and unindustrial societies (KC-5.4.I). (2) How steamships and railways sent migrants to
   cities and let many return (KC-5.4.I.B). (3) Why many chose to go, often for work, and how the economy
   continued to rely on enslaved, indentured and convict labor (KC-5.4.II.A and B). (4) The two learning
   objectives together, environmental and economic factors (Causation). Checkpoint 1 assesses Targets 1
   to 3; Checkpoint 2 assesses Target 4 and declares Causation.
5. **Primary Source:** the Fiji indenture agreement, the form a recruiter offered intending emigrants
   in Madras in 1912 (verified in Gillion's thesis, Appendix F). Its clauses are the fine print; what it
   leaves out (the penalties, which Gillion shows the agreements did not mention) is the lesson.
6. **Map module:** the migrations of this story, coloured by who decided.
7. **Evidence Lab:** documents and objects only, from the ledger's verified list: the Fatel Razack
   register (1845), the indenture agreement, and the rebuilt map; others as verified.
8. **BeSurreal:** a letter with a ticket inside, from a brother in New York to his family in Ireland, the
   kind of letter that paid for the next crossing (a constructed scene, said so on the page).
9. **BeInTheRoom:** "The Passage Contract" is rebuilt from documented facts: the Calcutta depot, the
   recruiter, the magistrate who explained the terms, the term, the wage and the return passage. The file
   name is kept, so no link breaks.
10. **Deep reading:** kept where it agrees with this story; its exam framing rewritten; 6.7 material cut
    to a bridge.
11. **Required modules** (Phase 8): 02 First & 10, 05 Skill Builder (5.B), 06 Checkpoint 1, 07 Evidence
    Lab, 10 Checkpoint 2. The Primary Source and BeInTheRoom are optional.
12. **Five new slide templates** (Jeff's request): flow ribbons, push path pull, round trip, fine print,
    departure board. Each is built for a shape the catalog did not have, added to the catalog with an
    example, and covered by the slide-template tests.
