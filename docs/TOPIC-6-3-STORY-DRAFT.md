# Topic 6.3 Story Draft: Indigenous Responses to State Expansion

**Status: Delegated to the independent reviewer loop (Jeff's standing rule of 2026-10-12).**

Drafted 2026-12-12 from the CED source file, for the build Jeff started with "Build 6.3 using the
same process as 6.2. Learn from any of the mistakes in that build so you don't repeat them. Be
creative but follow framework." The Phase 9 reviewers check this story against the CED source file
and the scholarship; the record of what they found is in `docs/TOPIC-6-3-CLAIM-LEDGER.md`, under
"Review findings". Nothing ships until Jeff says "ship it".

**Taught:** no dates yet. The schedule ends with the Semester 1 Final (18 December 2026) and names
no Unit 6 day; 6.1 and 6.2 have none either. The build adds no schedule entries; the dates are an
open item in the report.

**Branch baseline:** `claude/upbeat-cerf-zx2q18` (the branch this session was given), branched from
`main` at `fd3ef08f` (Topic 6.2, Phase 9 finished and on `main`). No other branch touches
`scripts/build-unit6.js` or `scripts/lib/f10-content.js` since then.

**CED source: `scripts/lib/ced-source/unit-6.js`**, transcribed 2026-12-08 from the Fall 2026 CED,
Course Framework V.1, p. 118 (topic page), pp. 113 and 114 (Unit at a Glance) and p. 115 (sample
activity). This draft quotes that file and nothing else for what the CED requires. The Unit 6 story
map (`docs/UNIT-6-STORY-MAP.md`) section for 6.3 is a proposal for Jeff; section 8 says where this
story follows it.

---

## 1. What the CED requires (p. 118)

- **Learning objective C** (Governance): Explain how and why internal and external factors have influenced the process of state building from 1750 to 1900.

Key Concepts, all three:

- **KC-5.3.III.D**: Increasing questions about political authority and growing nationalism contributed to anticolonial movements.
- **KC-5.2.II.C**: Anti-imperial resistance took various forms, including direct resistance within empires and the creation of new states on the peripheries.
- **KC-5.3.III.E**: Increasing discontent with imperial rule led to rebellions, some of which were influenced by religious ideas.

- **Reasoning move:** Causation, the CED's reasoning process for 6.3 (Unit at a Glance, pp. 113 and
  114). The objective asks **how and why** factors **influenced** state building: that is cause and
  effect, with two kinds of cause named. So the story asks the same three questions of every case:
  **What pushed from outside? What did people have inside? What did it build or break?** The first
  is the external factor, the second the internal factor, the third the effect on state building.
- **Suggested skill:** 2.C Sourcing and Situation, "Explain the significance of a source's point of
  view, purpose, historical situation, and/or audience, including how these might limit the use(s) of
  a source." Much of what we know about these movements was written down by outsiders or written for
  outsiders, so who wrote a source and for whom changes what it can prove. The deck models the move on
  Wovoka's message of 1891 as printed by James Mooney; the Skill Builder asks students to do it on the
  Cherokee Constitution of 1827.
- **Thematic focus:** Governance (GOV).
- **Illustrative examples (optional):** Direct resistance: Túpac Amaru II's rebellion in Peru; Samory
  Touré's military battles in West Africa; the Yaa Asantewaa War in West Africa; the 1857 rebellion in
  India. New states: the establishment of independent states in the Balkans; the Sokoto Caliphate in
  modern-day Nigeria; the Cherokee Nation; the Zulu Kingdom. Rebellions: the Ghost Dance in the U.S.;
  the Xhosa Cattle-Killing Movement in Southern Africa; the Mahdist wars in Sudan. The story uses ten
  of the eleven, briefly, because each kind of response needs more than one case to show that the same
  kind could end differently; the Balkan states are a bridge to Topic 5.2 only (section 8). It adds the
  Indian National Congress (1885), the clearest case inside the period of growing nationalism feeding an
  anticolonial movement, and Adwa (1896), the case where direct resistance won.
- **Sample activity (p. 115, optional):** discussion groups on the documents of the 2009 AP Exam DBQ on
  imperialism in Africa, each student explaining the significance of one document's point of view,
  purpose, situation or audience. The build does not use the 2009 documents (they are not in the
  repository and are not ours to reprint); the Skill Builder and the Evidence Lab do the same move on
  this topic's own sources.

**Three things in these sentences that are easy to drop.**
1. **"State building."** The objective is not "resistance." It asks what built or broke *states*:
   new states made by the resisters (Sokoto, the Zulu kingdom, the Cherokee Nation, the Mahdist state,
   Samory's state), states rebuilt by empires because of resistance (Crown rule in India after 1857),
   and states broken (the Xhosa chiefdoms after 1857, the Lakota after 1890).
2. **"Internal and external factors."** Both kinds, in every case. A story that tells only what empires
   did (external) has answered half the question. What people already had (leaders, faith, armies,
   writing, ideas about who should rule) decided which response they could choose.
3. **"Some of which were influenced by religious ideas"** and **"growing nationalism."** Religion
   shaped some rebellions, not all; and nationalism in this period is "growing," mostly a late-century
   idea. A story that calls 1857 a nationalist war, or every rebellion religious, overreaches.

## 2. Constraint check (what students already see, and what is out of line)

Read only for contradictions, not as the source of the story. Surfaces read: the lesson data and
renderer config (both written by `scripts/build-unit6.js` from a shared template), the First & 10
entry in `scripts/lib/f10-content.js`, the deep reading `scripts/lib/deep-reading-content/topic-6-3.js`,
the BeInTheRoom scenario `beintheroom/unit-6/the-golden-stool-council.html`, the map spec in
`scripts/lib/instructional-map-specs.js`, the unit story map, and the 6.2 story, reading and audit
(what students were last taught, and what 6.2 handed forward).

**Consistent with the CED:**
- The lesson data's `collegeBoardKeyConcepts` carries learning objective C and all three Key Concepts
  in the CED's wording (finished from the source file by `alignTopicConcepts`).
- 6.2 hands forward: "Every one of those maps was drawn over people who were already there. In Topic
  6.3: what did they do?" That sentence is the BeReady bridge. 6.2's reading also promises that 6.3
  "tells that side" of the 1857 rebellion and "his side" of Samory Touré: both are in this story.

**Out of line, each fixed inside this build:**
1. **Templated architecture** (story map conflict 5): targets ("I can use specific evidence from Yaa
   Asantewaa and the War of the Golden Stool and The Indian Rebellion of 1857..."), criteria, lecture
   title ("Power, Process, and Consequence"), lecture cards ("Case one... reveals the role of policy,
   bargaining, and coercion"), map key, Primary Source ("Adapted period claim..."), BeSurreal ("a
   machine labeled progress"), Skill Builder ("Comparison and causation practice") and both checkpoints
   name no content a student could learn from. **Fix:** 6.3's lesson data becomes hand-owned, as 6.1's
   and 6.2's are, and the generator stops writing it.
2. **The learning objective is paraphrased** (story map conflict 2): the subtitle and first target read
   "influenced state building" for the CED's "have influenced the process of state building". Fixed to
   the CED's words, in the lesson data and in the generator's `lo` (which the reading prints).
3. **A Key Concept paraphrase on a lecture card** (story map conflict 3): the first card prints
   "Nationalism and challenges to imperial authority contributed to anticolonial movements." Removed
   with the template.
4. **The reasoning move and skill on the page.** The reading's badges read "Causation, Comparison,
   Continuity and Change"; its callouts are labeled "Continuity and Change" and "Argumentation"; its
   questions are badged Evidence Usage, Causation, Argumentation; Checkpoint 2 "checks comparison,
   qualification, and significance"; nothing teaches 2.C. **Fix:** the reading's callouts carry
   Causation and Sourcing; Checkpoint 2 declares Causation; the Skill Builder teaches 2.C.
5. **The First & 10** is written above a ninth grader and carries teacher and exam language ("As the
   CED notes", "On the exam... earns the causation point", "the exam rewards"). It carries claims to
   check or narrow: the Golden Stool "descended from the sky through the priest Okomfo Anokye" stated
   as tradition but placed beside fact; "some forty thousand Xhosa starved" as a settled figure; Samory
   "nearly two decades" (1882 to 1898 is about sixteen years); "longer than almost any other West African
   leader" (a superlative); "Omdurman... in a matter of hours" with "Maxim machine guns"; "a stronger
   empire, not a weaker one" (a judgment); "the map of 1900 was written by the conquered as much as by
   the conquerors" (an overclaim). It files Samory under "new states" and the Mahdists under both, where
   the CED lists Samory as direct resistance and the Mahdist wars as a rebellion. It uses no source, so
   it never practices 2.C. Rewritten from this story.
6. **The map** (`topic-6-3.svg`) is to be checked against this story's cases in Phase 7 and rebuilt if it
   lacks them.
7. **The Evidence Lab** carries five author's summaries in the quoted-source plate ("Ethiopian forces
   defeated an invading Italian army.", "A cartridge controversy helped trigger mutiny among sepoys."),
   which the Evidence Lab standard forbids, and captions that hand students the inference ("Sustained,
   organized, modern-armed resistance that still ended in defeat, which is what makes it useful beside
   Adwa"). Replaced with documents in their own words: the Cherokee Constitution, Wovoka's message, the
   1885 Congress resolutions, the official and later counts of the dead at Wounded Knee, and James
   Mooney's own account (1896, p. 780) of how he came to hold Wovoka's letter. (Built, Phase 7: the
   1858 proclamation, planned here at first, stayed in 6.2, where it is already taught; Mooney's page
   takes its place because it is the provenance students need to source Wovoka's message.)
8. **BeInTheRoom, "The Golden Stool Council" (Kumasi, 1900):** the setting is a real decision (the
   Asante leaders' answer to Hodgson's demand of 28 March 1900), but its choices include a "regional
   coalition" and "accept limited administrative demands" that are invented policies, its evidence is
   four general statements rather than facts of the case, and its reflection is the shared template line
   the 6.1 audit found above a ninth grader. **Fix:** rebuilt from the documented facts of March and April
   1900, with its own reflection question.
9. **The deep reading** ("Five Kinds of No") is kept and read against this story; corrections are made
   where it disagrees (Phase 7).
10. **Title.** The page reads "Indigenous Responses to State Expansion"; the CED adds "from 1750 to 1900"
    (story map conflict 4). Kept, as 6.1 and 6.2 kept theirs (call 1).
11. **Leftovers:** `first10.note` says "build your feedback prompt" (the reading's coach builder was
    retired 2026-08-31). Removed.

## 3. The ninth-grade story

Topic 6.2 ended with a question: every one of those maps was drawn over people who were already
there, so what did they do? They did not wait to be ruled. Between 1750 and 1900 people in the
Andes, India, West Africa, southern Africa, Sudan and North America pushed back against expanding
empires, and they did it in very different ways. **Today's question: how and why did people push
back against expanding empires, and how did their pushback build or break states?** To explain any
case, ask three questions: **What pushed from outside? What did people have inside? What did it
build or break?**

**I. Fight inside the empire.** Some people rose up against an empire that already ruled them. In
1780, in the Andes of Peru, a Native leader named José Gabriel Condorcanqui took the name **Túpac
Amaru II**, after the last Inca ruler, who had been executed by the Spanish in 1572. *Outside push:*
Spanish officials forced Native villages to buy goods at high prices and sent men to work in the
mines, and new taxes made life harder. *Inside:* he was a local Native leader with Inca ancestry,
followers who shared the grievances, and a claim that the officials, not the king, were the problem.
In November 1780 his followers seized and hanged a hated Spanish official. The rebellion spread
across the southern Andes, but in 1781 Spanish forces captured Túpac Amaru II and executed him in
Cuzco. **In India in 1857**, soldiers of the British East India Company's army, called sepoys, rose
up at Meerut on 10 May. *Outside push:* the Company had taken over Indian kingdoms, such as Awadh in
1856, and a rumor spread that the cartridges for a new rifle were greased with cow and pig
fat, an insult to Hindu and Muslim soldiers alike. *Inside:* trained soldiers, princes who had lost
their thrones, and an old symbol of who should rule: the rebels went to Delhi and declared the aged
Mughal emperor, Bahadur Shah II, their leader. The British crushed the rising by 1858. What did it
build? **A new British state in India.** Parliament ended Company rule, and the British government
ruled India directly (Topic 6.2's Road 1). The rebellion failed, and it still changed who governed.

**II. Fight the conquest.** Others fought armies that were coming to conquer them. In West Africa,
**Samory Touré** built a large Muslim state and an army, bought modern rifles, and had blacksmiths
repair them and copy parts. *Outside push:* French armies advancing inland from Senegal. *Inside:* a
state that could tax, feed an army and move. He fought France from 1882 until he was captured in
1898. In the **Asante** kingdom (today's Ghana), Britain had already sent the king, Prempeh I, into
exile in 1896. In March 1900 the British governor demanded the **Golden Stool**, the sacred symbol of
the Asante nation, which the Asante believed held the nation's soul. **Yaa Asantewaa**, the queen
mother of Ejisu, led the war that followed. The British won, exiled her to the Seychelles, and made
Asante part of their Gold Coast colony. But they never took the Golden Stool. And once, the fighters
won outright: at **Adwa**, on 1 March 1896, the Ethiopian army of Emperor Menelik II defeated an
invading Italian army, and Italy recognized Ethiopia's independence later that year. *Inside*,
Ethiopia had a strong central state that had bought modern rifles and artillery for years. Ethiopia
stayed independent.

**III. Build a state.** Some people answered by building new states, or new kinds of states, at the
edges of empires. In what is now northern Nigeria, a Muslim scholar and preacher, **Usman dan Fodio**,
began a holy war against the Hausa kings in 1804 and founded the **Sokoto Caliphate**, which became
one of the largest states in 19th-century Africa. *Inside* is the main cause here: a movement to
reform Islam, with its own scholars and laws. In southern Africa, **Shaka** built the **Zulu
Kingdom** in the 1810s and 1820s around a powerful army. In 1879 the Zulu destroyed a British army
at Isandlwana, before Britain won the war that July and broke the kingdom up. In North America the
**Cherokee Nation** faced settlers and the state of Georgia pushing onto its land. *Outside push:* the
demand for their land. *Inside:* a syllabary for writing Cherokee (Sequoyah's, 1821) and
leaders who knew American law. In 1827 the Cherokee wrote a **constitution**, with a preamble that
echoes the United States Constitution and a first article declaring their borders "shall forever
hereafter remain unalterably the same." They built a state in a form the United States would
recognize, to keep their land. In 1832 the U.S. Supreme Court ruled that Georgia's laws had no force
in the Cherokee Nation. The United States removed them anyway, in 1838 and 1839, on the Trail of
Tears, on which thousands died. **Building a state did not protect it from a stronger one.**

**IV. Believe.** Some rebellions were shaped by religious hope: a promise that faith would undo the
conquest. In southern Africa in 1856, after decades of wars and lost land and a disease that was
killing their cattle, a young Xhosa woman named **Nongqawuse** said the ancestors had told her: if
the people killed their cattle and destroyed their grain, the dead would rise and the British would
be swept into the sea. Many believed, and in 1856 and 1857 hundreds of thousands of cattle were
killed. The dead did not rise. Tens of thousands of Xhosa starved, tens of thousands more left to work
in the Cape Colony, and the colony took much of their land. **The movement broke the Xhosa states it
was meant to save.** In Sudan, **Muhammad Ahmad** declared in 1881 that he was the **Mahdi**, a
redeemer many Muslims expected at the end of time, and led a rebellion against Egyptian rule. His army took
Khartoum in 1885, and his followers ruled a **Mahdist state** until a British and Egyptian army
destroyed it at Omdurman in 1898. **This movement built a state.** In the American West, a Paiute
prophet named **Wovoka** taught after a vision in 1889 that if people danced the **Ghost Dance**,
the dead would return and the old world would be renewed. Lakota people, recently forced onto smaller
reservations, took up the dance. U.S. officials saw a threat. In December 1890 soldiers killed about
250 to 300 Lakota men, women and children at Wounded Knee.

*Read the source (2.C):* much of what we know about the Ghost Dance comes from a government
ethnologist, James Mooney, who printed Wovoka's message in 1896. Cheyenne and Arapaho delegates had
written it down in 1891 and handed it to him, Mooney says, so that Washington would see their
religion "was all good and contained nothing bad or hostile." The message tells believers: "You must
not hurt anybody or do harm to anyone. You must not fight." It also says: "Do not tell the white
people about this," a line someone had tried to erase before giving it to him. **Who wrote it down,
for whom and why changes what the source can prove.**

**V. Who has the right to rule?** Under all of these ran a question: who had the right to rule?
Túpac Amaru II claimed Inca descent; the rebels of 1857 turned to the Mughal emperor; the Mahdi
claimed God's authority. By the late 1800s a newer answer was growing: **nationalism**, the idea
that a people who share a language, history or homeland should govern themselves (Topic 5.2's
Balkan states had already broken away from the Ottoman Empire this way). In December 1885, 72
delegates met in Bombay as the **Indian National Congress**. They did not ask for independence. They
asked for Indians to be "adequately represented" on a commission reviewing how India was governed, and
for elected members on the councils that made laws. But it was a national organization asking who
should govern India, and in the next century it would lead the movement for independence.

**VI. Put it together.** Ask the three questions of every case. *What pushed from outside?* Taxes and
forced labor, annexations, invading armies, settlers, lost land. *What did people have inside?* Leaders,
armies, faith, writing, and ideas about who should rule. Those inside things decided what people
*could* do: Samory could fight for sixteen years because he had built a state; the Cherokee could write
a constitution because they had a written language and leaders trained in American law. *What did it
build or break?* Most armed resistance was defeated. But pushback built states (Sokoto, the Zulu kingdom,
the Cherokee constitution, the Mahdist state), made empires rebuild theirs (India after 1858), and
sometimes broke the people who tried it (the Xhosa). **Pushed from outside, shaped from inside.**
**Next, in 6.4: even where people kept their land, the world economy reached them. What did the
factories want from them?**

## 4. The spine

**Pushed from outside, shaped from inside.** Between 1750 and 1900, empires pushed on the people they
reached, and people pushed back: they fought inside empires and against conquest, they built new
states, they turned to religious hope, and they began to ask who had the right to rule them. The push
came from outside; what people *could* do came from what they had inside. And every response built,
rebuilt or broke a state.

Wall version: **Pushed from outside, shaped from inside. Fight, build, believe, or claim the right to
rule, and every one built or broke a state.**

Why this spine: the objective names two kinds of cause (internal and external) and one effect (state
building). The spine names the two causes in five words, and the four responses are the CED's three Key
Concepts (direct resistance and new states in KC-5.2.II.C, religious rebellions in KC-5.3.III.E, questions
of authority and nationalism in KC-5.3.III.D). It guards against the topic's two myths, that resistance
was hopeless and that it was all one thing.

## 5. Must-have evidence and what each one proves

| Evidence | CED anchor | What it proves |
|---|---|---|
| Túpac Amaru II, 1780 to 1781: forced sales and mine labor; Inca descent; executed in Cuzco, 1781 | KC-5.2.II.C (CED example); KC-5.3.III.D | **Direct resistance inside an empire**, driven by an outside push and led by someone whose authority came from inside. |
| 1857 in India: annexations (such as Awadh, 1856), the cartridge rumor, Meerut 10 May, Bahadur Shah II; Crown rule from 1858 | KC-5.2.II.C (CED example); KC-5.3.III.E (discontent) | A rebellion that failed **and rebuilt the state that defeated it**. |
| Samory Touré, 1882 to 1898: a state, an army, rifles bought and repaired | KC-5.2.II.C (CED example) | What it took **inside** to fight a conquest for sixteen years. |
| Yaa Asantewaa, 1900: Prempeh I exiled 1896; the demand for the Golden Stool; defeat, exile, annexation; the Stool kept | KC-5.2.II.C (CED example) | Resistance that lost the war and **kept the symbol of the nation**. |
| Adwa, 1 March 1896; Italy recognizes Ethiopia's independence, October 1896 | KC-5.2.II.C | Resistance **could win** where a state had the inside resources. |
| Sokoto Caliphate, from 1804 | KC-5.2.II.C (CED example, new states) | A new state built mainly by an **internal** cause, religious reform. |
| Zulu Kingdom, 1810s to 1879; Isandlwana and Ulundi, 1879 | KC-5.2.II.C (CED example, new states) | A state built inside that **beat a British army** and was then broken. |
| Cherokee Constitution, 1827; Worcester v. Georgia, 1832; removal, 1838 to 1839 | KC-5.2.II.C (CED example, new states); 2.C | A state built in response to an **external** push, in a form meant for an outside audience, and broken anyway. |
| Xhosa Cattle-Killing, 1856 to 1857 | KC-5.3.III.E (CED example) | A religious rebellion that **broke** the people who tried it. |
| The Mahdist state, 1881 to 1898 | KC-5.3.III.E (CED example) | A religious rebellion that **built** a state. |
| The Ghost Dance, 1889 to 1890; Wounded Knee; Wovoka's message (Mooney, 1896) | KC-5.3.III.E (CED example); 2.C | Religious hope under reservation life, and **how a source's audience shapes what it can prove**. |
| Indian National Congress, December 1885: resolutions 1 and 3 | KC-5.3.III.D | **Growing nationalism** feeding an anticolonial movement, which began by asking for a share of power. |

Named examples are evidence inside a claim. None earns its own slide unless the story needs it.

## 6. Narrative beats

1. **Teacher Preflight.**
2. **BeReady.** No notes. Three prompts from memory:
   (a) From 6.2: name two of the five roads by which states took land. (A government took over from a
       company or king; new powers in Asia and the Pacific; war and diplomacy in Africa; settler
       colonies; growing next door.)
   (b) From 6.2: in 1858, who took over the government of India from the East India Company, and why
       then? (The British government, the Crown, after the rebellion of 1857.)
   (c) From 6.1 or 5.2: what is nationalism? (Loyalty to a nation, a people who share a language,
       history or homeland, and the belief that they should govern themselves.)
   **Bridge:** 6.2's hand-off: "Every one of those maps was drawn over people who were already there.
   What did they do?"
3. **Topic question on screen, over a cinematic scene:** How and why did people push back against
   expanding empires, and how did their pushback build or break states?
4. **Road map** (the outline's section headers).
5. **First & 10.**
6. **The three questions** (section I opens): what pushed from outside, what did people have inside,
   what did it build or break.
7. **Fight inside the empire** (section I, KC-5.2.II.C): Túpac Amaru II, 1780.
8. **1857** (section I, KC-5.3.III.E): from the cartridge to Crown rule.
9. **Fight the conquest** (section II, KC-5.2.II.C): Samory Touré and Yaa Asantewaa.
10. **Adwa** (section II, KC-5.2.II.C): when resistance won, and why.
11. **Build a state** (section III, KC-5.2.II.C): Sokoto, the Zulu kingdom.
12. **The Cherokee Constitution** (section III, KC-5.2.II.C): a state built for an outside audience.
13. **Believe** (section IV, KC-5.3.III.E): the Xhosa and the Mahdi, one broke and one built.
14. **The Ghost Dance** (section IV, KC-5.3.III.E), and **read the source** (2.C modeled on Wovoka's
    message).
15. **Who has the right to rule?** (section V, KC-5.3.III.D): the Indian National Congress, 1885.
16. **Retelling slide** (section 7).
17. **Work Time launch pad.**
18. **Landing, over a cinematic scene.**

## 7. Retelling slide

A cause table a student can redraw from memory: the four kinds of pushback as rows, and for each the
outside push, what people had inside, and what it built or broke.

| Pushback | Example | Push from outside | What they had inside | Built or broke |
|---|---|---|---|---|
| Fight | 1857; Samory; Adwa | Annexation; invading armies | Soldiers, states, rifles | Crown rule in India; Ethiopia stays free |
| Build | Sokoto; Zulu; Cherokee | Rival kings; settlers | Faith, an army, writing | New states, some later broken |
| Believe | Xhosa; Mahdi; Ghost Dance | Lost land and cattle; reservations | Prophets and hope | Xhosa broken; Mahdist state built |
| Claim the right to rule | Túpac Amaru II; Congress, 1885 | Officials and laws from outside | Inca descent; a nation | The question who governs |

Result line: **Pushed from outside, shaped from inside.**

Why this shape: the reasoning move is Causation and the objective names two kinds of cause. The
columns are the causes (external, internal) and the effect (state building), so a student who can redraw
the table can answer the objective. The cells stay short labels; Checkpoint 2 asks students to explain
the links, which the table does not do for them. The retelling slide's notes name the myths and how to
correct each from the table.

## 8. Owns / bridge-only (from the unit story map)

- **6.3 owns:** KC-5.3.III.D, KC-5.2.II.C (direct resistance and new states), KC-5.3.III.E (rebellions,
  some religious).
- **Bridge only:** the conquests (6.2): Samory and the Asante are told from their own side here, as 6.2
  promised; 1857 is told from the rebels' side, and Crown rule is named only as its result. The reasons
  given for empire (6.1): not retaught. Nationalism as an idea and the Balkan states (5.1, 5.2): retrieved
  in BeReady and named in one sentence. Indian Removal (6.2, Road 5): named as what happened to the
  Cherokee after they built a state. The economies (6.4, 6.5): the hand-off only.
- **Story map change:** the map's spine ("some fought armies directly, some built new states at the
  edges of empires, some rose in rebellions shaped by religious hope, and growing nationalism and
  questions about who had the right to rule fed movements against colonial rule") is kept, with the
  three causal questions added because the CED's reasoning move is Causation and the objective names
  internal and external factors. The map names the Balkans as a bridge and the Sokoto Caliphate, the
  Cherokee Nation and the Zulu Kingdom as the new states; this story does the same.
- **Hands to 6.4:** "Even where people kept their land, the world economy reached them. What did the
  factories want from them?" (the story map's line).

## 9. Fact-check list (the full claim ledger is `docs/TOPIC-6-3-CLAIM-LEDGER.md`)

The claims most likely to be wrong, by the defect classes Units 2 to 6.2 kept finding:

- **Quotations,** each against the original text: the Cherokee Constitution (preamble and Article I,
  Cherokee Phoenix, 21 February 1828); Wovoka's message, free rendering (Mooney 1896, p. 781) and
  Mooney's account of how he got it (p. 780); the Indian National Congress resolutions of 1885 (Natesan,
  1909 reprint). Queen Victoria's proclamation of 1858 is taught in 6.2 and is not quoted in 6.3.
- **Dates and numbers:** Túpac Amaru II (1780 to 1781; the official hanged November 1780; executed May
  1781); the last Inca Túpac Amaru executed 1572; Awadh 1856, Meerut 10 May 1857; Samory
  1882 to 1898; Prempeh I exiled 1896; Hodgson's demand March 1900; Yaa Asantewaa exiled; Adwa 1 March
  1896; Treaty of Addis Ababa October 1896; Sokoto 1804; Shaka 1810s to 1820s; Isandlwana 22 January 1879,
  Ulundi 4 July 1879; Sequoyah's syllabary 1821; the Constitution 1827; Worcester v. Georgia 1832; removal
  1838 to 1839; Nongqawuse 1856, cattle killed "hundreds of thousands", deaths "tens of thousands";
  Mahdi 1881, Khartoum 1885, Omdurman 1898; Wovoka's vision 1889; Wounded Knee 29 December 1890, "about
  250 to 300"; the Congress, December 1885, 72 delegates.
- **Superlatives, myths and single causes to keep out:** "the cartridges caused 1857" (a trigger, not
  the cause); "1857 was India's first war of independence" (a later, nationalist name, and a claim about
  meaning); "resistance was hopeless" and "resistance always lost" (Adwa); "the Ghost Dance was a war
  dance" (the message says do not fight); "the Golden Stool was a throne someone sat on"; "the largest
  state in Africa" for Sokoto (use "one of the largest"); "the Cherokee were saved by the Supreme Court."
- **Claims about meaning,** stated with care: what the Golden Stool meant to the Asante ("held the soul
  of the nation" as the Asante's belief); what Túpac Amaru II claimed at first (to act against bad
  officials, in the king's name); what the early Congress wanted (representation, not independence).

## 10. Visual requirements per beat

Pictures are checked in Phase 6. The shell cannot reach Wikimedia Commons in this session (HTTP 429
and 403, as in the 6.2 build), so no new real picture can be verified here. Jeff asked in the 6.2 build
for photorealistic reconstructions in the Unit 4 style; 6.3 follows that, through the Canva connector,
with every picture checked against a written "check before use" list and labeled. The beats that need a
real object to make their point are drawn as **text plates of real documents** instead (the Constitution,
Wovoka's message, the Congress resolutions), which are evidence; the AI scenes only set the scene.

| Beat | Visual | Why it carries the claim | Watch for |
|---|---|---|---|
| 3, 18 | Reconstruction: Asante leaders at Kumasi, 1900, the Golden Stool not shown | Opens on a decision people faced, not on an empire | No one sitting on a stool; Asante kente and regalia of the period, not modern; no Golden Stool shown at all (it was hidden) |
| 7 | Reconstruction: the Andes, 1780, a crowd before a highland town | Túpac Amaru's rising | 18th-century Andean dress; no Inca imperial costume |
| 8 | Reconstruction: sepoys at Meerut, May 1857 | The rising begins inside the Company's army | Uniforms of the 1850s (shakos or forage caps, not peaked caps); no medals of later wars |
| 9 | Reconstruction: Samory's army on the savanna | A state that could fight for sixteen years | Savanna vegetation of the upper Niger, not Madagascar baobabs (6.2's error) |
| 10 | Reconstruction: Adwa, 1896 | The case where resistance won | Ethiopian dress and rifles of the 1890s |
| 12 | Text plate: the Cherokee Constitution, Article I | The document is the evidence | Quote only verified words |
| 13 | Reconstruction: Xhosa homestead with empty cattle kraal, 1857 | The cost of the prophecy | No graphic suffering on a projected slide |
| 14 | Text plate: Wovoka's message | 2.C modeled on the real words | Quote Mooney's free rendering exactly |
| 15 | Text plate: the 1885 resolutions | The words of the first Congress | Quote the 1909 reprint exactly |
| 16 | The cause table (template) | | |

## 11. Calls made in this build (reported for Jeff to overrule)

Under the standing rule, nothing here waits for Jeff. Each call is listed with its reason in the final
report.

1. **Title:** the page keeps "Indigenous Responses to State Expansion". The reading's title is "Pushed
   from Outside, Shaped from Inside," on the reading, both lesson files, the deck and Canvas.
2. **Lesson data becomes hand-owned**, as 6.1's and 6.2's are: `scripts/build-unit6.js` stops writing
   `assets/data/lesson-6-3-indigenous-responses-to-state-expansion.js` and still writes 6.3's renderer
   config, reading, shell and BeInTheRoom room.
3. **Skill Builder skill:** moves to the CED's suggested skill, 2.C Sourcing and Situation, practiced on
   the Cherokee Constitution of 1827.
4. **Learning targets:** three. (1) The forms anti-imperial resistance took: direct resistance inside
   empires and against conquest, and new states at the edges of empires (KC-5.2.II.C). (2) Rebellions
   shaped by discontent and some by religious ideas, and questions about who had the right to rule and
   growing nationalism feeding anticolonial movements (KC-5.3.III.E, KC-5.3.III.D). (3) Explain how and
   why an internal factor and an external factor shaped a response, and how it built, rebuilt or broke a
   state (learning objective C, Causation). Checkpoint 1 assesses Targets 1 and 2; Checkpoint 2 assesses
   Target 3 and declares Causation.
5. **Primary Source:** Wovoka's message (Mooney, 1896), the free rendering, with three questions that go
   past what the deck models.
6. **Map module:** the places of the story, each marked by the kind of pushback.
7. **Evidence Lab:** the documents of the pushback, each quoting only the source: the Cherokee
   Constitution, Wovoka's message, Mooney's account of how he got it (p. 780), the counts of the dead at
   Wounded Knee, and the 1885 Congress resolutions. (The 1858 proclamation stays in 6.2.)
8. **BeSurreal:** a Cherokee printer setting the constitution into type for the Cherokee Phoenix in
   February 1828, in two alphabets.
9. **BeInTheRoom:** rebuilt as the Asante leaders' answer to the governor's demand for the Golden Stool,
   Kumasi, 28 March 1900, from documented facts, with its own reflection question.
10. **Deep reading:** kept, checked against this story and the ledger, and corrected where it disagrees.
11. **Required modules** (Phase 8): 02 First & 10, 05 Skill Builder (2.C on the Cherokee Constitution),
    06 Checkpoint 1, 07 Evidence Lab (the documents, read for who wrote them and why), 10 Checkpoint 2.
    The Primary Source and BeInTheRoom are optional.
